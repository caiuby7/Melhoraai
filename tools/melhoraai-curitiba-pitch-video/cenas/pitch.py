"""Cenas do pitch MelhoraAi — piloto sandbox em Curitiba.

As cenas de sistema usam capturas reais da interface, em tela cheia,
com pan e zoom suaves. Moldura, título curto e legendas ficam por cima.
"""
from pathlib import Path

from PIL import Image

from motor.anim import ease_in_out, lerp
from motor.desenho import PASTA_ASSETS

from . import cena

LOGO_DARK = PASTA_ASSETS / "logo-melhoraai-dark.png"
PASTA_PRINTS = PASTA_ASSETS / "prints-reais"
_CACHE = {}
FADE_PRINT = 0.38


def _print(nome):
    if nome not in _CACHE:
        caminho = PASTA_PRINTS / nome
        if not caminho.exists():
            raise FileNotFoundError(f"Print real ausente: {caminho}")
        _CACHE[nome] = Image.open(caminho).convert("RGBA")
    return _CACHE[nome]


def _janela(src, progresso, zoom, foco, foco_fim):
    p = ease_in_out(max(0.0, min(1.0, progresso)))
    z = lerp(zoom[0], zoom[1], p)
    fx0, fy0 = foco
    fx1, fy1 = foco_fim or foco
    fx = lerp(fx0, fx1, p)
    fy = lerp(fy0, fy1, p)
    sw, sh = src.size
    vw, vh = sw / z, sh / z
    left = min(max(fx * sw - vw / 2, 0), sw - vw)
    top = min(max(fy * sh - vh / 2, 0), sh - vh)
    return left, top, vw, vh


def _colar(d, plano, progresso, alpha):
    if alpha <= 0:
        return
    src = _print(plano["arquivo"])
    left, top, vw, vh = _janela(
        src,
        progresso,
        plano.get("zoom", (1.0, 1.06)),
        plano.get("foco", (0.50, 0.48)),
        plano.get("foco_fim"),
    )
    faixa = 72
    alvo = (d.img.width, max(1, d.img.height - int(faixa * d.escala)))
    crop = src.crop((left, top, left + vw, top + vh)).resize(alvo, Image.Resampling.LANCZOS)
    if alpha < 255:
        canal = crop.getchannel("A").point(lambda v: int(v * alpha / 255))
        crop.putalpha(canal)
    d.img.alpha_composite(crop, (0, int(faixa * d.escala)))
    destaque = plano.get("destaque")
    if destaque and alpha > 40:
        x0, y0, x1, y1 = destaque
        sx0 = (x0 - left) / vw * 1920
        sy0 = faixa + (y0 - top) / vh * (1080 - faixa)
        sx1 = (x1 - left) / vw * 1920
        sy1 = faixa + (y1 - top) / vh * (1080 - faixa)
        d.ret(sx0, sy0, sx1 - sx0, sy1 - sy0, 14, outline="#059669", width=5, alpha=int(alpha * 0.92))


def _moldura(d, titulo):
    d.ret(0, 0, 1920, 1080, 0, outline="#059669", width=10)
    d.ret(0, 0, 1920, 72, 0, fill="#0F172A", alpha=214)
    d.texto(titulo, 36, 48, 26, "semi", "branco", "esq")
    d.ret(1588, 16, 296, 40, 18, fill="#064E3B", alpha=235)
    d.texto("CAPTURA REAL", 1736, 44, 16, "semi", "soft")


def sequencia(d, c, planos):
    dur = max(c.dur, 0.01)
    t = c.t
    idx = 0
    for i, plano in enumerate(planos):
        if t >= plano["em"] * dur:
            idx = i
    atual = planos[idx]
    t0 = atual["em"] * dur
    t1 = planos[idx + 1]["em"] * dur if idx + 1 < len(planos) else dur
    prog = (t - t0) / max(t1 - t0, 0.01)
    if idx + 1 < len(planos) and t > t1 - FADE_PRINT:
        mistura = (t - (t1 - FADE_PRINT)) / FADE_PRINT
        _colar(d, atual, prog, 255)
        _colar(d, planos[idx + 1], 0.0, int(255 * max(0.0, min(1.0, mistura))))
        titulo = planos[idx + 1]["titulo"] if mistura > 0.5 else atual["titulo"]
    else:
        _colar(d, atual, prog, 255)
        titulo = atual["titulo"]
    _moldura(d, titulo)


@cena("abertura")
def abertura(d, c):
    sequencia(d, c, [
        {
            "em": 0.0,
            "arquivo": "01-home.png",
            "titulo": "MelhoraAi em Curitiba",
            "zoom": (1.0, 1.08),
            "foco": (0.50, 0.38),
            "foco_fim": (0.50, 0.55),
        },
        {
            "em": 0.55,
            "arquivo": "18-dashboard-topo.png",
            "titulo": "Piloto sandbox",
            "zoom": (1.02, 1.10),
            "foco": (0.50, 0.42),
            "foco_fim": (0.50, 0.58),
        },
    ])
    d.ret(280, 300, 1360, 420, 28, fill="#0F172A", alpha=168)
    d.logo(LOGO_DARK, 960, 250, 86, alpha=int(255 * c.p(0.15, 0.6)))
    d.texto("PITCH  ·  PILOTO SANDBOX", 960, 400, 24, "semi", "teal", alpha=int(240 * c.p(0.4, 0.45)))
    d.texto("MelhoraAi em Curitiba", 960, 490, 64, "titulo", "branco", alpha=int(255 * c.p(0.55, 0.5)))
    d.bloco(
        "Telas reais do sistema: registro com foto e localização,\npainel da prefeitura e decisão do servidor.",
        960, 560, 28, "texto", "texto", 1200, alpha=int(235 * c.p(0.9, 0.45)),
    )


@cena("problema")
def problema(d, c):
    sequencia(d, c, [
        {
            "em": 0.0,
            "arquivo": "01-home.png",
            "titulo": "O problema urbano",
            "zoom": (1.0, 1.07),
            "foco": (0.50, 0.42),
            "foco_fim": (0.50, 0.62),
        },
        {
            "em": 0.28,
            "arquivo": "02-home-lista.png",
            "titulo": "Relatos espalhados",
            "zoom": (1.02, 1.10),
            "foco": (0.48, 0.45),
            "foco_fim": (0.50, 0.62),
        },
        {
            "em": 0.52,
            "arquivo": "03-home-lista-2.png",
            "titulo": "Zeladoria no dia a dia",
            "zoom": (1.04, 1.12),
            "foco": (0.52, 0.40),
            "foco_fim": (0.52, 0.70),
        },
        {
            "em": 0.76,
            "arquivo": "29-home-filtro-curitiba.png",
            "titulo": "Organizar o que priorizar",
            "zoom": (1.02, 1.09),
            "foco": (0.46, 0.42),
            "foco_fim": (0.55, 0.55),
        },
    ])


@cena("cidadao")
def cidadao(d, c):
    sequencia(d, c, [
        {
            "em": 0.0,
            "arquivo": "14-nova-reclamacao-preenchida.png",
            "titulo": "O cidadão registra",
            "zoom": (1.0, 1.08),
            "foco": (0.50, 0.40),
            "foco_fim": (0.50, 0.58),
        },
        {
            "em": 0.28,
            "arquivo": "30-form-foto-endereco.png",
            "titulo": "Foto e endereço",
            "zoom": (1.02, 1.12),
            "foco": (0.50, 0.48),
            "foco_fim": (0.42, 0.72),
            "destaque": (488, 818, 668, 968),
        },
        {
            "em": 0.52,
            "arquivo": "15-nova-reclamacao-foto-local.png",
            "titulo": "Prefeitura e categoria",
            "zoom": (1.03, 1.10),
            "foco": (0.50, 0.55),
            "foco_fim": (0.50, 0.72),
            "destaque": (500, 700, 1420, 860),
        },
        {
            "em": 0.74,
            "arquivo": "08-detalhe-12-curitiba.png",
            "titulo": "Chamado com foto e local",
            "zoom": (1.0, 1.08),
            "foco": (0.50, 0.42),
            "foco_fim": (0.50, 0.62),
            "destaque": (530, 500, 1390, 860),
        },
    ])


@cena("painel")
def painel(d, c):
    sequencia(d, c, [
        {
            "em": 0.0,
            "arquivo": "18-dashboard-topo.png",
            "titulo": "Painel da prefeitura",
            "zoom": (1.0, 1.08),
            "foco": (0.50, 0.36),
            "foco_fim": (0.50, 0.55),
        },
        {
            "em": 0.30,
            "arquivo": "19-dashboard-mapa.png",
            "titulo": "Mapa das ocorrências",
            "zoom": (1.04, 1.14),
            "foco": (0.50, 0.48),
            "foco_fim": (0.58, 0.50),
            "destaque": (300, 250, 1620, 820),
        },
        {
            "em": 0.58,
            "arquivo": "20-dashboard-mapa-calor.png",
            "titulo": "Mapa de calor",
            "zoom": (1.06, 1.18),
            "foco": (0.52, 0.46),
            "foco_fim": (0.58, 0.44),
            "destaque": (860, 450, 1060, 640),
        },
        {
            "em": 0.82,
            "arquivo": "27-dashboard-filtros.png",
            "titulo": "Leitura da fila",
            "zoom": (1.02, 1.08),
            "foco": (0.50, 0.42),
            "foco_fim": (0.50, 0.62),
        },
    ])


@cena("ia_decisao")
def ia_decisao(d, c):
    sequencia(d, c, [
        {
            "em": 0.0,
            "arquivo": "26-dashboard-fila.png",
            "titulo": "Fila de atendimento",
            "zoom": (1.02, 1.08),
            "foco": (0.50, 0.42),
            "foco_fim": (0.50, 0.62),
        },
        {
            "em": 0.32,
            "arquivo": "23-decisao-detalhe-12.png",
            "titulo": "O servidor confere o chamado",
            "zoom": (1.0, 1.08),
            "foco": (0.50, 0.38),
            "foco_fim": (0.55, 0.28),
            "destaque": (1100, 175, 1410, 230),
        },
        {
            "em": 0.62,
            "arquivo": "24-decisao-status.png",
            "titulo": "A decisão é do servidor",
            "zoom": (1.0, 1.06),
            "foco": (0.50, 0.36),
            "foco_fim": (0.54, 0.28),
            "destaque": (1088, 28, 1410, 72),
        },
        {
            "em": 0.84,
            "arquivo": "25-decisao-detalhe-23.png",
            "titulo": "Encaminhamento na prefeitura",
            "zoom": (1.02, 1.08),
            "foco": (0.50, 0.40),
            "foco_fim": (0.50, 0.62),
            "destaque": (1100, 175, 1410, 230),
        },
    ])


@cena("gratuito")
def gratuito(d, c):
    sequencia(d, c, [
        {
            "em": 0.0,
            "arquivo": "01-home.png",
            "titulo": "Canal do cidadão",
            "zoom": (1.0, 1.07),
            "foco": (0.50, 0.36),
            "foco_fim": (0.50, 0.58),
        },
        {
            "em": 0.34,
            "arquivo": "14-nova-reclamacao-preenchida.png",
            "titulo": "Registro pelo cidadão",
            "zoom": (1.0, 1.08),
            "foco": (0.50, 0.40),
            "foco_fim": (0.50, 0.58),
        },
        {
            "em": 0.64,
            "arquivo": "12-login-prefeitura.png",
            "titulo": "Acesso da prefeitura",
            "zoom": (1.02, 1.10),
            "foco": (0.50, 0.50),
            "foco_fim": (0.50, 0.48),
        },
        {
            "em": 0.84,
            "arquivo": "18-dashboard-topo.png",
            "titulo": "Painel depois da adesão",
            "zoom": (1.0, 1.06),
            "foco": (0.50, 0.40),
            "foco_fim": (0.50, 0.52),
        },
    ])


@cena("piloto")
def piloto(d, c):
    sequencia(d, c, [
        {
            "em": 0.0,
            "arquivo": "18-dashboard-topo.png",
            "titulo": "Sandbox em Curitiba",
            "zoom": (1.0, 1.07),
            "foco": (0.50, 0.40),
            "foco_fim": (0.50, 0.55),
        },
        {
            "em": 0.28,
            "arquivo": "20-dashboard-mapa-calor.png",
            "titulo": "Recorte do piloto",
            "zoom": (1.04, 1.12),
            "foco": (0.52, 0.46),
            "foco_fim": (0.55, 0.44),
        },
        {
            "em": 0.52,
            "arquivo": "15-nova-reclamacao-foto-local.png",
            "titulo": "Registro no ambiente",
            "zoom": (1.02, 1.08),
            "foco": (0.50, 0.55),
            "foco_fim": (0.50, 0.68),
        },
        {
            "em": 0.74,
            "arquivo": "24-decisao-status.png",
            "titulo": "Conversar sobre o piloto",
            "zoom": (1.02, 1.08),
            "foco": (0.50, 0.36),
            "foco_fim": (0.50, 0.28),
        },
    ])
