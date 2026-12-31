# Gerador do pitch MelhoraAi — sandbox Curitiba

Projeto autossuficiente para gerar o vídeo pitch de 3 a 5 minutos, 16:9, em português, sobre a proposta de piloto sandbox em Curitiba.

O fluxo segue o padrão técnico do gerador de aulas (roteiro YAML, falas com áudio, cenas animadas, legendas e ffmpeg), com código e conteúdo próprios. Telas, mapas e exemplos são ilustrativos.

## Requisitos

- Python 3.12
- ffmpeg e ffprobe no `PATH`

## Instalação

```bash
cd tools/melhoraai-curitiba-pitch-video
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
```

## Reproduzir o vídeo

```bash
.venv/bin/python voz_guia.py
.venv/bin/python render.py --legenda-na-tela --saida output/pitch-curitiba-sandbox.mp4
.venv/bin/python render.py --quadros-chave --legenda-na-tela
.venv/bin/python render.py --thumbnail
.venv/bin/python render.py --folha --saida output/folha.png
```

Revisão rápida, em 960×540 e 15 fps:

```bash
.venv/bin/python render.py --rapido --legenda-na-tela
```

Um quadro específico:

```bash
.venv/bin/python render.py --quadro p1-03@4 --legenda-na-tela
```

## Narração

`voz_guia.py` usa `edge-tts` (voz `pt-BR-FranciscaNeural`), sem chave de API. Essa voz é de guia. Para trocar por gravação real, salve o arquivo em:

```text
audio/falas/p1-03-2.wav
```

A gravação tem prioridade sobre a voz guia. Sem rede, `--motor espeak` usa `espeak-ng` se estiver instalado.

A voz guia via edge-tts não tem licença comercial declarada pelo serviço; use-a como rascunho e substitua por locução gravada antes de qualquer uso público.

## Saídas

| Arquivo | Conteúdo |
| --- | --- |
| `output/pitch-curitiba-sandbox.mp4` | vídeo 1920×1080 com narração e legendas na tela |
| `output/pitch-curitiba-sandbox.srt` / `.vtt` | legendas em pt-BR |
| `output/frames/*.png` | quadros-chave |
| `output/thumbnail.png` | thumbnail 1280×720 |
| `roteiro.md` | cenas cronometradas e texto de locução |

## Validar

```bash
ffprobe -v error -show_entries format=duration,size,bit_rate:stream=codec_name,width,height,avg_frame_rate -of default=noprint_wrappers=1 output/pitch-curitiba-sandbox.mp4
```

A duração precisa ficar entre 180 e 300 segundos.
