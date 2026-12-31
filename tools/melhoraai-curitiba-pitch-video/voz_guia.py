"""Gera a narração guia de cada fala com TTS, sem chave de API.

Motores:
  edge     vozes neurais via edge-tts (rede; sem chave). Uso de rascunho/guia.
  espeak   espeak-ng local, se estiver instalado (offline, voz mais robótica).

  python voz_guia.py
  python voz_guia.py --voz pt-BR-AntonioNeural --velocidade -6
  python voz_guia.py --motor espeak
"""
import argparse
import asyncio
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
sys.stdout.reconfigure(encoding="utf-8")

from motor.roteiro import carregar, ffmpeg  # noqa: E402

VOZ_PADRAO = {"edge": "pt-BR-FranciscaNeural", "espeak": "pt-br"}
VELOCIDADE_PADRAO = {"edge": -8, "espeak": 140}


def para_fala(texto):
    texto = texto.replace("—", ",").replace("*", "")
    return re.sub(r"\s+", " ", texto).strip()


def gerar_espeak(pendentes, voz, velocidade):
    binario = shutil.which("espeak-ng") or shutil.which("espeak")
    if not binario:
        raise SystemExit("espeak-ng não está instalado. Use --motor edge ou grave as falas em audio/falas/.")
    for item in pendentes:
        wav = Path(item["saida"])
        subprocess.run(
            [binario, "-v", voz, "-s", str(velocidade), "-w", str(wav), item["texto"]],
            check=True,
        )
        print("  " + item["id"], flush=True)


def gerar_edge(pendentes, voz, velocidade, ao_terminar, simultaneas=2, tentativas=4):
    import edge_tts

    falhas = []

    async def uma(item, trava):
        async with trava:
            mp3 = Path(item["saida"]).with_suffix(".mp3")
            for n in range(1, tentativas + 1):
                try:
                    await edge_tts.Communicate(item["texto"], voz, rate=f"{velocidade:+d}%").save(str(mp3))
                    break
                except Exception as erro:  # noqa: BLE001
                    if n == tentativas:
                        print(f"  FALHOU {item['id']}: {type(erro).__name__}", flush=True)
                        falhas.append(item["id"])
                        return
                    await asyncio.sleep(2 * n)
            subprocess.run(
                [ffmpeg(), "-y", "-v", "error", "-i", str(mp3), "-ar", "48000", "-ac", "1", item["saida"]],
                check=True,
            )
            mp3.unlink(missing_ok=True)
            ao_terminar(item)
            print("  " + item["id"], flush=True)

    async def todas():
        trava = asyncio.Semaphore(simultaneas)
        await asyncio.gather(*(uma(item, trava) for item in pendentes))

    asyncio.run(todas())
    return falhas


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--roteiro", default=str(AQUI / "roteiros" / "pitch-curitiba.yaml"))
    ap.add_argument("--motor", choices=("edge", "espeak"), default="edge")
    ap.add_argument("--voz")
    ap.add_argument("--velocidade", type=int)
    ap.add_argument("--refazer", action="store_true")
    a = ap.parse_args()
    voz = a.voz or VOZ_PADRAO[a.motor]
    velocidade = VELOCIDADE_PADRAO[a.motor] if a.velocidade is None else a.velocidade

    roteiro = carregar(a.roteiro)
    pasta = roteiro.audio_dir / "guia"
    pasta.mkdir(parents=True, exist_ok=True)
    arq_assin = pasta / "_assinaturas.json"
    assinaturas = json.loads(arq_assin.read_text(encoding="utf-8")) if arq_assin.exists() else {}

    pendentes = []
    for cena in roteiro.cenas:
        for f in cena.falas:
            if f.origem == "gravada":
                continue
            destino = pasta / f"{f.id}.wav"
            texto = para_fala(f.texto)
            assinatura = f"{a.motor}|{voz}|{velocidade}|{texto}"
            if destino.exists() and assinaturas.get(f.id) == assinatura and not a.refazer:
                continue
            pendentes.append({"id": f.id, "texto": texto, "saida": str(destino), "assinatura": assinatura})
    if not pendentes:
        print("Nada a gerar: todas as falas já têm guia com essa voz e esse texto.")
        return

    def registrar(item):
        assinaturas[item["id"]] = item["assinatura"]
        arq_assin.write_text(json.dumps(assinaturas, ensure_ascii=False, indent=1), encoding="utf-8")

    print(f"Gerando {len(pendentes)} falas com {a.motor} / {voz} / velocidade {velocidade}...")
    if a.motor == "edge":
        falhas = gerar_edge(pendentes, voz, velocidade, registrar)
    else:
        gerar_espeak(pendentes, voz, velocidade)
        falhas = []
        for item in pendentes:
            registrar(item)
    if falhas:
        raise SystemExit(f"{len(falhas)} falas falharam ({', '.join(falhas)}). Rode de novo.")
    print(f"Pronto: {pasta}")


if __name__ == "__main__":
    main()
