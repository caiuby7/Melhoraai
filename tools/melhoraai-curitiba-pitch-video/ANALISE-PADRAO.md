# Análise do padrão de vídeo do curso

Repositórios lidos (somente leitura): `caiuby7/danielnascimento` e `caiuby7/hackerdanielnascimento`.

## Qual repositório cria vídeos

- **`caiuby7/danielnascimento`** cria vídeos. O gerador fica em `tools/video-aula/`, com saídas em `midia/video-aula-ia/animada/` (`.mp4`, `.srt`, `.vtt`).
- **`caiuby7/hackerdanielnascimento`** está vazio: não há commits, árvore nem gerador de vídeo.

Nenhum valor de `.env` ou credencial foi lido. O gerador do curso não depende de chave de API no repositório.

## Stack

- Python 3.12
- `skia-python` para desenhar cada quadro em 1920×1080
- `numpy` para montar a trilha de áudio
- `PyYAML` para o roteiro
- `ffmpeg` / `ffprobe` para codificar H.264 e medir duração
- `edge-tts` para a voz guia (sem chave; o README do curso trata essa voz como provisória)
- Fontes locais em `tools/video-aula/fontes/` (Roboto)

## Estrutura de cenas e roteiro

Cada vídeo é um YAML em `roteiros/`:

- metadados: `aula`, `titulo`, `fps`, `palavras_por_segundo`, `audio_dir`, `saida_dir`
- lista de `cenas`, cada uma com `id`, `tipo`, `rotulo` opcional, `falas` e `params`
- cada fala vira um áudio `<id da cena>-<n>`
- o `tipo` aponta para uma função Python registrada com `@cena("nome")`
- animações usam `c.cue("palavra")` para aparecer no instante estimado da palavra
- a duração da cena segue o áudio: respiro de entrada, falas, pausas e respiro de saída

Há um roteiro longo (`aula-001.yaml`, cerca de 12 min) e roteiros curtos por módulo/aula (cerca de 2 a 2,5 min).

## Narração e legendas

1. `voz_guia.py` gera WAV por fala.
2. Gravação real em `falas/` tem prioridade sobre a guia.
3. Sem áudio, a duração é estimada pelo número de palavras.
4. `motor/roteiro.py` fatia o texto em legendas e grava `.srt` e `.vtt`.
5. `render.py --legenda-na-tela` queima a legenda na faixa inferior (y > 930).

## Assets

- paleta e fontes no motor de desenho
- ícones vetoriais desenhados no próprio código
- foto real do autor em algumas aulas (não reutilizada neste pitch)
- saída de revisão: `--folha` (miniaturas) e `--quadro cena@segundo` (PNG)

## Comandos de renderização

```bash
python voz_guia.py
python render.py --folha
python render.py --quadro b1-03@9
python render.py --cenas b1-03 --rapido
python render.py --legenda-na-tela
```

O render completo sai em 1080p, com cache por pedaços de 10 s e processos em paralelo.

## O que este pitch reaproveitou

Reaproveitado apenas o padrão técnico: roteiro YAML, falas com áudio, cues por palavra, legendas SRT/VTT, revisão por folha/quadro e codificação ffmpeg.

Não foram copiados roteiros, identidade visual, fontes, fotos nem textos do curso. O desenho deste projeto usa Pillow, a paleta e o logo do MelhoraAi, e o conteúdo do pitch sandbox de Curitiba.
