"""Carrega o roteiro YAML, resolve áudios e calcula a linha do tempo.

Prioridade do áudio de cada fala:
  1. audio/falas/<id>.(wav|m4a|mp3|flac)  -> gravação real
  2. audio/guia/<id>.wav                  -> voz guia (voz_guia.py)
  3. nenhum                               -> duração estimada pelo número de palavras
"""
import re
import shutil
import subprocess
import unicodedata
from dataclasses import dataclass, field
from pathlib import Path

import yaml

from .anim import ease_out, progresso

AQUI = Path(__file__).resolve().parent.parent
ENTRADA = 0.45
SAIDA = 0.55
PAUSA = 0.32
EXTENSOES = (".wav", ".m4a", ".mp3", ".flac")


def ffprobe():
    return shutil.which("ffprobe") or "ffprobe"


def ffmpeg():
    return shutil.which("ffmpeg") or "ffmpeg"


def duracao_audio(caminho: Path) -> float:
    probe = ffprobe()
    if Path(probe).exists() or shutil.which(probe):
        saida = subprocess.run(
            [probe, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(caminho)],
            capture_output=True, text=True, check=True,
        )
        return float(saida.stdout.strip())
    saida = subprocess.run([ffmpeg(), "-i", str(caminho)], capture_output=True, text=True)
    m = re.search(r"Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)", saida.stderr)
    if not m:
        raise RuntimeError(f"Não consegui ler a duração de {caminho}")
    horas, minutos, segundos = m.groups()
    return int(horas) * 3600 + int(minutos) * 60 + float(segundos)


def normalizar(s):
    return unicodedata.normalize("NFC", s).lower()


@dataclass
class Fala:
    id: str
    texto: str
    pausa: float
    audio: Path | None = None
    origem: str = "estimada"
    dur_fala: float = 0.0
    inicio: float = 0.0


@dataclass
class Cena:
    id: str
    tipo: str
    rotulo: str
    params: dict
    falas: list
    dur: float = 0.0
    inicio: float = 0.0
    _cues: dict = field(default_factory=dict)


@dataclass
class Roteiro:
    aula: str
    titulo: str
    fps: int
    audio_dir: Path
    saida_dir: Path
    cenas: list

    @property
    def duracao(self):
        return sum(c.dur for c in self.cenas)


def estimar(texto, pps):
    palavras = len(texto.split())
    pausas = len(re.findall(r"[.!?:]", texto))
    return palavras / pps + 0.25 * pausas + 0.2


def carregar(caminho_yaml) -> Roteiro:
    dados = yaml.safe_load(Path(caminho_yaml).read_text(encoding="utf-8"))
    pps = float(dados.get("palavras_por_segundo", 2.35))
    audio_dir = AQUI / dados.get("audio_dir", "audio")
    cenas = []
    for bruta in dados["cenas"]:
        falas = []
        for i, f in enumerate(bruta.get("falas") or [], start=1):
            fid = f.get("id") or f"{bruta['id']}-{i}"
            fala = Fala(id=fid, texto=" ".join(f["texto"].split()), pausa=float(f.get("pausa", PAUSA)))
            for ext in EXTENSOES:
                gravada = audio_dir / "falas" / f"{fid}{ext}"
                if gravada.exists():
                    fala.audio, fala.origem = gravada, "gravada"
                    break
            else:
                guia = audio_dir / "guia" / f"{fid}.wav"
                if guia.exists():
                    fala.audio, fala.origem = guia, "guia"
            fala.dur_fala = duracao_audio(fala.audio) if fala.audio else estimar(fala.texto, pps)
            falas.append(fala)
        cena = Cena(
            id=bruta["id"], tipo=bruta["tipo"], rotulo=bruta.get("rotulo", ""),
            params=bruta.get("params") or {}, falas=falas,
        )
        if falas:
            t = ENTRADA
            for fala in falas:
                fala.inicio = t
                t += fala.dur_fala + fala.pausa
            cena.dur = t + SAIDA
        else:
            cena.dur = float(bruta.get("duracao", 4.0))
        cenas.append(cena)
    inicio = 0.0
    for cena in cenas:
        cena.inicio = inicio
        inicio += cena.dur
    return Roteiro(
        aula=dados["aula"], titulo=dados.get("titulo", ""), fps=int(dados.get("fps", 30)),
        audio_dir=audio_dir, saida_dir=AQUI / dados.get("saida_dir", "output"), cenas=cenas,
    )


class Ctx:
    def __init__(self, cena: Cena, t: float):
        self.cena = cena
        self.t = t
        self.dur = cena.dur
        self.params = cena.params

    def p(self, inicio, dur=0.55, ease=ease_out):
        return progresso(self.t, inicio, dur, ease)

    def cue(self, palavra, n=1, desloc=0.0):
        chave = (palavra, n)
        if chave not in self.cena._cues:
            alvo = normalizar(palavra)
            vistos = 0
            achou = None
            for f in self.cena.falas:
                texto = normalizar(f.texto)
                pos = texto.find(alvo)
                while pos != -1:
                    vistos += 1
                    if vistos == n:
                        achou = f.inicio + (pos / max(len(texto), 1)) * f.dur_fala
                        break
                    pos = texto.find(alvo, pos + 1)
                if achou is not None:
                    break
            if achou is None:
                raise KeyError(f"Cena {self.cena.id}: palavra '{palavra}' (ocorrência {n}) não está nas falas")
            self.cena._cues[chave] = achou
        return self.cena._cues[chave] + desloc


def _pedacos(texto, max_chars=84):
    partes = [p for p in re.split(r"(?<=[.!?:])\s+", texto) if p.strip()]
    saida = []
    for parte in partes:
        parte = parte.strip()
        while len(parte) > max_chars:
            meio = len(parte) // 2
            virgulas = [m.end() for m in re.finditer(r",\s", parte)]
            if virgulas and min(abs(v - meio) for v in virgulas) < len(parte) * 0.3:
                corte = min(virgulas, key=lambda v: abs(v - meio))
            else:
                corte = parte.rfind(" ", 0, meio + 8)
                corte = corte if corte > 0 else meio
            saida.append(parte[:corte].strip())
            parte = parte[corte:].strip()
        saida.append(parte)
    return saida


def legendas(roteiro: Roteiro):
    itens = []
    for cena in roteiro.cenas:
        for f in cena.falas:
            texto = f.texto
            cursor = 0
            pedacos = _pedacos(texto)
            posicoes = []
            for pedaco in pedacos:
                pos = texto.find(pedaco, cursor)
                pos = cursor if pos == -1 else pos
                posicoes.append(pos)
                cursor = pos + len(pedaco)
            base = cena.inicio + f.inicio
            for i, pedaco in enumerate(pedacos):
                ini = base + posicoes[i] / max(len(texto), 1) * f.dur_fala
                fim = base + (
                    posicoes[i + 1] / max(len(texto), 1) * f.dur_fala
                    if i + 1 < len(pedacos) else f.dur_fala + min(f.pausa, 0.3)
                )
                itens.append((ini, fim, pedaco))
    return itens


def _ts(seg, sep):
    ms = int(round(seg * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d}{sep}{ms:03d}"


def salvar_legendas(itens, base: Path):
    srt, vtt = [], ["WEBVTT", ""]
    for i, (ini, fim, txt) in enumerate(itens, start=1):
        srt += [str(i), f"{_ts(ini, ',')} --> {_ts(fim, ',')}", txt, ""]
        vtt += [f"{_ts(ini, '.')} --> {_ts(fim, '.')}", txt, ""]
    base.with_suffix(".srt").write_text("\n".join(srt), encoding="utf-8")
    base.with_suffix(".vtt").write_text("\n".join(vtt), encoding="utf-8")
