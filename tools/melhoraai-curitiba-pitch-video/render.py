"""Renderiza o pitch animado a partir do roteiro YAML.

Exemplos (dentro desta pasta, com o Python do .venv):
  python render.py --folha
  python render.py --quadro p1-03@4
  python render.py --legenda-na-tela
  python render.py --rapido --legenda-na-tela
"""
import argparse
import bisect
import math
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
sys.stdout.reconfigure(encoding="utf-8")

import numpy as np  # noqa: E402
from PIL import Image, ImageDraw  # noqa: E402

from cenas import CENAS  # noqa: E402
from motor.anim import ease_in_out, progresso  # noqa: E402
from motor.desenho import Desenho, Fontes  # noqa: E402
from motor.roteiro import Ctx, carregar, ffmpeg, legendas, salvar_legendas  # noqa: E402

LARGURA, ALTURA = 1920, 1080
FADE = 0.32
TAXA_AUDIO = 48000


class Renderizador:
    def __init__(self, roteiro, largura=LARGURA, legenda_na_tela=False):
        self.r = roteiro
        self.w = largura
        self.h = round(largura * ALTURA / LARGURA)
        self.escala = largura / LARGURA
        self.fontes = Fontes()
        self.legenda_na_tela = legenda_na_tela
        self.legendas = legendas(roteiro)
        self.inicios = [c.inicio for c in roteiro.cenas]
        self.fundo = self._fundo()

    def _fundo(self):
        img = Image.new("RGBA", (self.w, self.h), (15, 23, 42, 255))
        overlay = Image.new("RGBA", (self.w, self.h), (0, 0, 0, 0))
        draw = ImageDraw.Draw(overlay, "RGBA")
        cx, cy = int(960 * self.escala), int(280 * self.escala)
        max_r = int(980 * self.escala)
        for i in range(18, 0, -1):
            r = int(max_r * i / 18)
            alpha = int(28 * (i / 18))
            draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(5, 150, 105, alpha))
        img.alpha_composite(overlay)
        return img

    def cena_em(self, t):
        i = max(bisect.bisect_right(self.inicios, t) - 1, 0)
        return self.r.cenas[i]

    def quadro(self, t, cena=None):
        cena = cena or self.cena_em(t)
        local = t - cena.inicio
        img = self.fundo.copy()
        d = Desenho(img, self.fontes, self.escala)
        CENAS[cena.tipo](d, Ctx(cena, local))

        fade = min(
            progresso(local, 0, FADE, ease_in_out),
            1 - progresso(local, cena.dur - FADE, FADE, ease_in_out),
        )
        if fade < 0.999:
            escuro = Image.new("RGBA", img.size, (15, 23, 42, int(255 * (1 - fade))))
            img = Image.alpha_composite(img, escuro)
            d = Desenho(img, self.fontes, self.escala)

        if self.legenda_na_tela:
            self._legenda(d, t)
        return img.convert("RGB")

    def _legenda(self, d, t):
        for ini, fim, txt in self.legendas:
            if ini <= t < fim:
                linhas = d.quebrar(txt, 32, "medio", 1500)[:2]
                alt = 46 * len(linhas) + 28
                larg = max(d.largura(lin, 32, "medio") for lin in linhas) + 56
                d.ret(960 - larg / 2, 1048 - alt, larg, alt, 14, fill="#000000", alpha=168)
                for k, lin in enumerate(linhas):
                    d.texto(lin, 960, 1048 - alt + 42 + k * 46, 32, "medio", "branco")
                break


def montar_audio(roteiro, total, destino: Path):
    trilha = np.zeros(int(math.ceil(total * TAXA_AUDIO)) + TAXA_AUDIO, dtype=np.float32)
    algum = False
    for cena in roteiro.cenas:
        for f in cena.falas:
            if not f.audio:
                continue
            bruto = subprocess.run(
                [ffmpeg(), "-v", "error", "-i", str(f.audio), "-f", "f32le", "-ac", "1", "-ar", str(TAXA_AUDIO), "-"],
                capture_output=True, check=True,
            ).stdout
            amostras = np.frombuffer(bruto, dtype=np.float32)
            i0 = int((cena.inicio + f.inicio) * TAXA_AUDIO)
            trilha[i0:i0 + len(amostras)] += amostras[: max(len(trilha) - i0, 0)]
            algum = True
    if not algum:
        return False
    trilha = trilha[: int(total * TAXA_AUDIO)]
    pico = float(np.max(np.abs(trilha))) or 1.0
    trilha = trilha * min(1.0, 0.89 / pico)
    with wave.open(str(destino), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(TAXA_AUDIO)
        w.writeframes((trilha * 32767).astype("<i2").tobytes())
    return True


def renderizar_video(roteiro, saida: Path, largura, fps, rapido, legenda, com_audio):
    rend = Renderizador(roteiro, largura, legenda)
    total_quadros = max(1, math.ceil(roteiro.duracao * fps - 1e-9))
    saida.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / "narracao.wav"
        tem_audio = com_audio and montar_audio(roteiro, total_quadros / fps, wav)
        cmd = [
            ffmpeg(), "-y", "-v", "error",
            "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{rend.w}x{rend.h}", "-r", str(fps), "-i", "-",
        ]
        if tem_audio:
            cmd += ["-i", str(wav), "-map", "0:v", "-map", "1:a", "-c:a", "aac", "-b:a", "160k"]
        cmd += [
            "-c:v", "libx264", "-preset", "veryfast" if rapido else "medium",
            "-crf", "26" if rapido else "20", "-pix_fmt", "yuv420p",
            "-movflags", "+faststart", str(saida),
        ]
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        try:
            for i in range(total_quadros):
                if i % (fps * 5) == 0:
                    print(f"  quadro {i}/{total_quadros} ({i / fps:.1f}s)", flush=True)
                proc.stdin.write(rend.quadro(i / fps).tobytes())
        finally:
            proc.stdin.close()
            if proc.wait() != 0:
                raise RuntimeError("ffmpeg falhou ao codificar o vídeo")

    itens = legendas(roteiro)
    salvar_legendas(itens, saida)
    print(f"Pronto: {saida}  ({total_quadros / fps:.1f}s, áudio: {'sim' if tem_audio else 'não'})")


def folha(rend, cenas, saida: Path, colunas=4):
    mw, mh = 480, 270
    folha_img = Image.new("RGB", (mw * colunas, mh * len(cenas)), (0, 0, 0))
    for linha_i, cena in enumerate(cenas):
        for k, frac in enumerate((0.25, 0.5, 0.75, 0.93)[:colunas]):
            img = rend.quadro(cena.inicio + cena.dur * frac, cena).resize((mw, mh), Image.Resampling.LANCZOS)
            folha_img.paste(img, (k * mw, linha_i * mh))
    saida.parent.mkdir(parents=True, exist_ok=True)
    folha_img.save(saida)
    print(f"Folha: {saida}")


def _extrair_quadro(video: Path, t: float, destino: Path):
    destino.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [ffmpeg(), "-y", "-v", "error", "-ss", f"{t:.3f}", "-i", str(video), "-frames:v", "1", str(destino)],
        check=True,
    )


def thumbnail(rend, saida: Path, video: Path | None = None):
    saida.parent.mkdir(parents=True, exist_ok=True)
    if video and video.exists():
        cena = next(c for c in rend.r.cenas if c.id == "p1-04")
        tmp = saida.with_suffix(".src.png")
        _extrair_quadro(video, cena.inicio + cena.dur * 0.70, tmp)
        Image.open(tmp).convert("RGB").resize((1280, 720), Image.Resampling.LANCZOS).save(saida)
        tmp.unlink(missing_ok=True)
    else:
        img = rend.quadro(min(3.2, rend.r.cenas[0].dur * 0.55), rend.r.cenas[0])
        img.resize((1280, 720), Image.Resampling.LANCZOS).save(saida)
    print(f"Thumbnail: {saida}")


def exportar_quadros_chave(rend, destino: Path, video: Path | None = None):
    destino.mkdir(parents=True, exist_ok=True)
    alvos = [
        ("00-abertura", "p1-01", 0.62),
        ("01-abertura-problema", "p1-02", 0.72),
        ("02-foto-localizacao", "p1-03", 0.62),
        ("03-mapa-de-calor", "p1-04", 0.70),
        ("04-ia-decisao-servidor", "p1-05", 0.72),
        ("05-cta-piloto", "p1-07", 0.88),
    ]
    gerados = []
    for nome, cid, frac in alvos:
        cena = next(c for c in rend.r.cenas if c.id == cid)
        t = cena.inicio + cena.dur * frac
        caminho = destino / f"{nome}.png"
        if video and video.exists():
            _extrair_quadro(video, t, caminho)
        else:
            rend.quadro(t, cena).save(caminho)
        gerados.append(caminho)
        print(f"Quadro: {caminho}")
    return gerados


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--roteiro", default=str(AQUI / "roteiros" / "pitch-curitiba.yaml"))
    ap.add_argument("--rapido", action="store_true", help="960x540, 15 fps")
    ap.add_argument("--legenda-na-tela", action="store_true")
    ap.add_argument("--sem-audio", action="store_true")
    ap.add_argument("--quadro", help="cena@segundos, ex.: p1-03@4.2")
    ap.add_argument("--folha", action="store_true")
    ap.add_argument("--thumbnail", action="store_true")
    ap.add_argument("--quadros-chave", action="store_true")
    ap.add_argument("--saida")
    ap.add_argument("--video", help="MP4 de origem para thumbnail e quadros-chave")
    a = ap.parse_args()

    roteiro = carregar(a.roteiro)
    print(f"{roteiro.titulo}: {len(roteiro.cenas)} cenas, {roteiro.duracao:.1f}s")
    for c in roteiro.cenas:
        origens = ",".join(f.origem for f in c.falas) or "sem fala"
        print(f"  {c.id:6} {c.tipo:16} {c.dur:5.1f}s  [{origens}]")

    rapido = a.rapido
    largura = 960 if rapido else LARGURA
    fps = 15 if rapido else roteiro.fps
    base = roteiro.saida_dir

    if a.quadro or a.folha or a.thumbnail or a.quadros_chave:
        rend = Renderizador(roteiro, largura if not a.thumbnail else LARGURA, a.legenda_na_tela)
    if a.quadro:
        cid, seg = a.quadro.split("@")
        cena = next(c for c in roteiro.cenas if c.id == cid)
        destino = Path(a.saida) if a.saida else base / "frames" / f"{cid}@{seg}.png"
        destino.parent.mkdir(parents=True, exist_ok=True)
        rend.quadro(cena.inicio + float(seg), cena).save(destino)
        print(f"Quadro: {destino}")
        return
    if a.folha:
        folha(rend, roteiro.cenas, Path(a.saida) if a.saida else base / "folha.png")
        return
    video = Path(a.video) if a.video else base / "pitch-curitiba-sandbox.mp4"
    if a.thumbnail:
        thumbnail(Renderizador(roteiro, LARGURA, False), Path(a.saida) if a.saida else base / "thumbnail.png", video)
        return
    if a.quadros_chave:
        exportar_quadros_chave(Renderizador(roteiro, LARGURA, True), base / "frames", video)
        return

    nome = f"{roteiro.aula}{'-rapido' if rapido else ''}.mp4"
    destino = Path(a.saida) if a.saida else base / nome
    renderizar_video(roteiro, destino, largura, fps, rapido, a.legenda_na_tela, not a.sem_audio)


if __name__ == "__main__":
    main()
