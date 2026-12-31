"""Cenas do pitch MelhoraAi — piloto sandbox em Curitiba.

Todas as telas, mapas e números visuais são ilustrativos.
"""
from pathlib import Path

from motor.anim import lerp, pulso
from motor.desenho import PASTA_ASSETS

from . import cena

LOGO_DARK = PASTA_ASSETS / "logo-melhoraai-dark.png"
LOGO_LIGHT = PASTA_ASSETS / "logo-melhoraai.png"


def _selo(d, texto="SANDBOX · ILUSTRATIVO"):
    d.ret(1488, 42, 360, 40, 20, fill="#064E3B", alpha=230)
    d.texto(texto, 1668, 70, 18, "semi", "soft")


def _cartao(d, x, y, w, h, alpha=255):
    d.ret(x, y, w, h, 22, fill="#122033", outline="#1E3A4C", width=2, alpha=alpha)


@cena("abertura")
def abertura(d, c):
    a = c.p(0.15, 0.7)
    d.logo(LOGO_DARK, 960, 168, 92, alpha=int(255 * a))
    d.texto("PITCH  ·  PILOTO SANDBOX", 960, 330, 26, "semi", "teal", alpha=int(230 * c.p(0.45, 0.5)))
    d.texto("MelhoraAi em Curitiba", 960, 430, 72, "titulo", "branco", alpha=int(255 * c.p(0.7, 0.55)))
    d.bloco(
        "Registro de ocorrências urbanas com foto e localização,\npainel da prefeitura e apoio à priorização.",
        960, 510, 30, "texto", "texto", 1200, alpha=int(230 * c.p(1.05, 0.5)),
    )
    itens = [
        (0.0, "Problema urbano"),
        (0.18, "Foto e local"),
        (0.36, "Mapa de calor"),
        (0.54, "IA e servidor"),
        (0.72, "Piloto sandbox"),
    ]
    base = c.p(1.4, 0.4)
    for i, (atraso, rotulo) in enumerate(itens):
        p = c.p(1.55 + i * 0.18, 0.4) * base
        x = 210 + i * 310
        d.ret(x, 680, 280, 78, 16, fill="#122033", outline="#14B8A6", width=2, alpha=int(220 * p))
        d.texto(f"{i + 1:02d}", x + 28, 728, 22, "semi", "teal", "esq", alpha=int(255 * p))
        d.texto(rotulo, x + 78, 728, 22, "medio", "branco", "esq", alpha=int(255 * p))
    d.texto("Telas e dados desta apresentação são demonstrativos.", 960, 860, 22, "texto", "cinza",
            alpha=int(220 * c.p(2.4, 0.4)))
    _selo(d)


@cena("problema")
def problema(d, c):
    d.texto("O problema urbano", 160, 168, 48, "titulo", "branco", "esq", alpha=int(255 * c.p(0.1, 0.4)))
    d.texto("Relatar e priorizar ainda é difícil.", 160, 222, 28, "texto", "cinza", "esq",
            alpha=int(230 * c.p(0.25, 0.4)))

    cards = [
        ("Iluminação", "Poste apagado na rua", "iluminação"),
        ("Pavimentação", "Buraco ou via danificada", "via"),
        ("Zeladoria", "Lixo, calçada, praça", "zeladoria"),
        ("Prioridade", "O que atender primeiro?", "priorizar"),
    ]
    for i, (titulo, sub, cue) in enumerate(cards):
        try:
            t0 = c.cue(cue) - 0.2
        except KeyError:
            t0 = 0.4 + i * 0.35
        p = c.p(t0, 0.45)
        x = 160 + (i % 2) * 820
        y = 260 + (i // 2) * 168
        _cartao(d, x, y, 780, 148, alpha=int(235 * p))
        d.circ(x + 48, y + 74, 22, fill="action", alpha=int(255 * p))
        d.texto(str(i + 1), x + 48, y + 82, 22, "titulo", "branco", alpha=int(255 * p))
        d.texto(titulo, x + 92, y + 64, 30, "titulo", "branco", "esq", alpha=int(255 * p))
        d.texto(sub, x + 92, y + 104, 22, "texto", "texto", "esq", alpha=int(230 * p))

    p2 = c.p(c.cue("prefeitura") - 0.15 if _tem(c, "prefeitura") else 6.5, 0.5)
    d.ret(160, 620, 1600, 230, 22, fill="#10261F", outline="#059669", width=2, alpha=int(230 * p2))
    d.texto("Dois lados do mesmo fluxo", 200, 668, 28, "semi", "teal", "esq", alpha=int(255 * p2))
    d.bloco(
        "O cidadão vê o problema no dia a dia, mas nem sempre encontra um canal claro, com evidência e local exato.",
        200, 716, 24, "texto", "branco", 1500, "esq", alpha=int(240 * p2),
    )
    d.bloco(
        "A prefeitura precisa organizar pedidos espalhados e decidir o que atender primeiro, com base no que foi realmente reportado.",
        200, 792, 24, "texto", "texto", 1500, "esq", alpha=int(240 * p2),
    )
    _selo(d)


def _tem(c, palavra):
    try:
        c.cue(palavra)
        return True
    except KeyError:
        return False


@cena("cidadao")
def cidadao(d, c):
    d.texto("O cidadão registra", 160, 168, 48, "titulo", "branco", "esq", alpha=int(255 * c.p(0.1, 0.4)))
    d.texto("Foto e localização no mesmo chamado.", 160, 222, 28, "texto", "cinza", "esq",
            alpha=int(230 * c.p(0.25, 0.4)))

    # celular
    p_phone = c.p(0.35, 0.55)
    x, y, w, h = 210, 250, 430, 640
    d.ret(x, y, w, h, 42, fill="#0B1220", outline="#94A3B8", width=6, alpha=int(255 * p_phone))
    d.ret(x + 18, y + 18, w - 36, h - 36, 32, fill="#F8FAFC", alpha=int(255 * p_phone))
    d.ret(x + 155, y + 32, 120, 16, 8, fill="#0F172A", alpha=int(255 * p_phone))
    d.texto("Nova ocorrência", x + 42, y + 92, 18, "semi", "action", "esq", alpha=int(255 * p_phone))
    d.texto("Iluminação pública", x + 42, y + 132, 28, "titulo", "navy", "esq", alpha=int(255 * p_phone))
    d.texto("Poste apagado — envie foto e localização.", x + 42, y + 168, 16, "texto", "navy800", "esq",
            alpha=int(220 * p_phone))

    p_foto = c.p(c.cue("foto") - 0.2, 0.5)
    d.ret(x + 42, y + 196, 346, 168, 16, fill="#ECFDF5", outline="#6EE7B7", width=2, alpha=int(255 * p_phone))
    # ilustração simples de poste
    d.ret(x + 198, y + 230, 18, 110, 4, fill="#334155", alpha=int(255 * p_foto))
    d.circ(x + 207, y + 228, 22, fill="#FBBF24", alpha=int(230 * p_foto * (0.55 + 0.45 * pulso(c.t, 1.4))))
    d.texto("Foto ilustrativa", x + 215, y + 348, 16, "medio", "navy", alpha=int(230 * p_foto))

    p_loc = c.p(c.cue("localização") - 0.2, 0.5)
    d.ret(x + 42, y + 384, 346, 92, 16, fill="#F1F5F9", alpha=int(255 * p_phone))
    d.circ(x + 74, y + 430, 14, fill="action", alpha=int(255 * p_loc))
    d.texto("Localização ilustrativa", x + 102, y + 422, 18, "semi", "navy", "esq", alpha=int(255 * p_loc))
    d.texto("Ponto no mapa · sandbox", x + 102, y + 450, 16, "texto", "navy800", "esq", alpha=int(230 * p_loc))

    d.ret(x + 42, y + 500, 346, 58, 14, fill="action", alpha=int(255 * c.p(c.cue("chamado") - 0.15, 0.4)))
    d.texto("Enviar chamado", x + 215, y + 538, 22, "semi", "branco",
            alpha=int(255 * c.p(c.cue("chamado") - 0.15, 0.4)))

    # lado direito
    passos = [
        ("1", "Tipo do problema", "O cidadão escolhe a categoria da ocorrência.", "tipo"),
        ("2", "Foto", "A imagem mostra o problema no local.", "foto"),
        ("3", "Localização", "O chamado nasce com o ponto no mapa.", "localização"),
        ("4", "Envio", "A prefeitura recebe um registro padronizado.", "chamado"),
    ]
    for i, (n, tit, sub, cue) in enumerate(passos):
        p = c.p(c.cue(cue) - 0.25, 0.45)
        yy = 260 + i * 140
        _cartao(d, 720, yy, 1040, 122, alpha=int(235 * p))
        d.circ(780, yy + 61, 26, fill="action", alpha=int(255 * p))
        d.texto(n, 780, yy + 70, 24, "titulo", "branco", alpha=int(255 * p))
        d.texto(tit, 830, yy + 50, 28, "titulo", "branco", "esq", alpha=int(255 * p))
        d.texto(sub, 830, yy + 88, 22, "texto", "texto", "esq", alpha=int(230 * p))
    _selo(d, "TELA DEMONSTRATIVA")


HEAT = [
    0.12, 0.22, 0.40, 0.62, 0.35, 0.18, 0.10, 0.08,
    0.18, 0.38, 0.70, 0.88, 0.55, 0.28, 0.16, 0.10,
    0.14, 0.42, 0.80, 0.95, 0.66, 0.32, 0.18, 0.12,
    0.10, 0.28, 0.58, 0.74, 0.48, 0.24, 0.14, 0.08,
    0.08, 0.16, 0.34, 0.46, 0.30, 0.16, 0.10, 0.06,
]


def _cor_calor(v):
    if v > 0.8:
        return "#F97316"
    if v > 0.55:
        return "#F59E0B"
    if v > 0.3:
        return "#34D399"
    return "#065F46"


@cena("painel")
def painel(d, c):
    d.texto("Painel da prefeitura", 160, 160, 46, "titulo", "branco", "esq", alpha=int(255 * c.p(0.1, 0.4)))
    d.texto("Mapa de calor das ocorrências  ·  dados ilustrativos", 160, 212, 26, "texto", "cinza", "esq",
            alpha=int(230 * c.p(0.2, 0.4)))

    p = c.p(0.3, 0.5)
    d.ret(140, 250, 1640, 620, 24, fill="#F8FAFC", alpha=int(255 * p))
    d.ret(140, 250, 92, 620, 24, fill="#0F172A", alpha=int(255 * p))
    d.ret(140, 560, 92, 310, 0, fill="#0F172A", alpha=int(255 * p))
    for i, yy in enumerate((290, 360, 430, 500)):
        d.ret(162, yy, 48, 48, 12, fill="#059669" if i == 0 else "#1E293B", alpha=int(255 * p))

    d.texto("Cockpit municipal", 270, 300, 16, "semi", "action", "esq", alpha=int(255 * p))
    d.texto("Painel do gestor  ·  sandbox", 270, 338, 28, "titulo", "navy", "esq", alpha=int(255 * p))
    d.ret(1480, 286, 250, 40, 20, fill="#ECFDF5", alpha=int(255 * p))
    d.texto("ILUSTRATIVO", 1605, 314, 16, "semi", "action", alpha=int(255 * p))

    chips = [("Fila", "organizada por região"), ("Mapa", "concentração visual"), ("Triagem", "apoio, sem números reais")]
    for i, (t, s) in enumerate(chips):
        x = 270 + i * 470
        d.ret(x, 370, 440, 88, 16, fill="#FFFFFF", outline="#E2E8F0", width=2, alpha=int(255 * p))
        d.texto(t, x + 24, 408, 22, "titulo", "navy", "esq", alpha=int(255 * p))
        d.texto(s, x + 24, 438, 18, "texto", "navy800", "esq", alpha=int(230 * p))

    d.texto("Mapa de calor ilustrativo", 270, 500, 20, "semi", "navy", "esq", alpha=int(255 * p))
    surge = c.p(c.cue("mapa") - 0.3, 1.1)
    cols = 8
    cell_w, cell_h, gap = 168, 46, 12
    ox, oy = 270, 524
    for i, v in enumerate(HEAT):
        col, row = i % cols, i // cols
        aparece = surge * (0.35 + 0.65 * ((i + 1) / len(HEAT)))
        if aparece <= 0:
            continue
        x = ox + col * (cell_w + gap)
        y = oy + row * (cell_h + gap)
        pul = 0.85 + 0.15 * pulso(c.t + i * 0.07, 2.2)
        d.ret(x, y, cell_w, cell_h, 10, fill=_cor_calor(v), alpha=int(255 * min(1, aparece) * pul * (0.45 + v * 0.55)))

    d.texto("Intensidade maior = mais registros na região  ·  exemplo de sandbox, sem dados oficiais de Curitiba",
            270, 830, 18, "texto", "navy800", "esq", alpha=int(230 * p))
    _selo(d)


@cena("ia_decisao")
def ia_decisao(d, c):
    d.texto("A IA ajuda. O servidor decide.", 160, 160, 46, "titulo", "branco", "esq",
            alpha=int(255 * c.p(0.1, 0.4)))
    d.texto("Priorização com apoio, decisão humana.", 160, 214, 26, "texto", "cinza", "esq",
            alpha=int(230 * c.p(0.22, 0.4)))

    p_ia = c.p(c.cue("inteligência") - 0.25 if _tem(c, "inteligência") else 0.4, 0.5)
    _cartao(d, 140, 260, 980, 600, alpha=int(235 * p_ia))
    d.texto("Sugestão ilustrativa de prioridade", 180, 320, 24, "semi", "teal", "esq", alpha=int(255 * p_ia))
    itens = [
        ("1", "Iluminação · via com vários registros", "Atenção sugerida"),
        ("2", "Pavimentação · ponto isolado", "Pode aguardar análise"),
        ("3", "Zeladoria · praça", "Pode aguardar análise"),
    ]
    for i, (n, tit, tag) in enumerate(itens):
        p = c.p((c.cue("priorização") if _tem(c, "priorização") else 1.2) + i * 0.25, 0.4)
        y = 360 + i * 140
        d.ret(180, y, 900, 120, 16, fill="#0B1728", outline="#1E3A4C", width=2, alpha=int(240 * p))
        d.circ(230, y + 60, 24, fill="action", alpha=int(255 * p))
        d.texto(n, 230, y + 69, 22, "titulo", "branco", alpha=int(255 * p))
        d.texto(tit, 274, y + 52, 24, "semi", "branco", "esq", alpha=int(255 * p))
        d.texto(tag, 274, y + 88, 18, "texto", "cinza", "esq", alpha=int(230 * p))

    p_srv = c.p(c.cue("servidor") - 0.25, 0.55)
    d.ret(1160, 260, 620, 600, 24, fill="#10261F", outline="#059669", width=3, alpha=int(240 * p_srv))
    d.texto("SERVIDOR PÚBLICO", 1470, 340, 22, "semi", "teal", alpha=int(255 * p_srv))
    d.bloco("A decisão final\né sempre do\nservidor público.", 1470, 430, 36, "titulo", "branco", 520,
            alpha=int(255 * p_srv), leading=1.25)
    d.bloco("Confere o contexto, ajusta a prioridade e define o encaminhamento.",
            1470, 640, 24, "texto", "texto", 500, alpha=int(240 * p_srv))
    d.ret(1280, 740, 380, 64, 16, fill="action", alpha=int(255 * c.p(c.cue("decisão") - 0.1, 0.4)))
    d.texto("Confirmar prioridade", 1470, 782, 22, "semi", "branco",
            alpha=int(255 * c.p(c.cue("decisão") - 0.1, 0.4)))
    _selo(d, "FLUXO ILUSTRATIVO")


@cena("gratuito")
def gratuito(d, c):
    d.texto("Após a adesão", 960, 180, 28, "semi", "teal", alpha=int(230 * c.p(0.1, 0.4)))
    d.texto("Gratuito para a prefeitura\ne para o cidadão", 960, 270, 52, "titulo", "branco",
            alpha=int(255 * c.p(0.25, 0.5)))

    p1 = c.p(c.cue("prefeitura") - 0.2, 0.5)
    p2 = c.p(c.cue("cidadão") - 0.2, 0.5)
    _cartao(d, 220, 430, 700, 340, alpha=int(235 * p1))
    d.texto("PREFEITURA", 570, 500, 22, "semi", "teal", alpha=int(255 * p1))
    d.bloco("Usa o painel para organizar o atendimento, depois da adesão do município.",
            570, 570, 28, "texto", "branco", 580, alpha=int(240 * p1))
    d.texto("Sem custo de uso após a adesão", 570, 700, 22, "semi", "soft", alpha=int(255 * p1))

    _cartao(d, 1000, 430, 700, 340, alpha=int(235 * p2))
    d.texto("CIDADÃO", 1350, 500, 22, "semi", "teal", alpha=int(255 * p2))
    d.bloco("Registra e acompanha a ocorrência pelo canal, sem pagar pelo uso.",
            1350, 570, 28, "texto", "branco", 580, alpha=int(240 * p2))
    d.texto("Acesso gratuito após a adesão", 1350, 700, 22, "semi", "soft", alpha=int(255 * p2))

    d.texto("Esta apresentação não afirma que a adesão já tenha ocorrido.", 960, 840, 22, "texto", "cinza",
            alpha=int(230 * c.p(c.cue("adesão", n=2) - 0.2 if _tem_n(c, "adesão", 2) else 8.0, 0.4)))
    _selo(d)


def _tem_n(c, palavra, n):
    try:
        c.cue(palavra, n=n)
        return True
    except KeyError:
        return False


@cena("piloto")
def piloto(d, c):
    a = c.p(0.1, 0.5)
    d.logo(LOGO_DARK, 960, 120, 78, alpha=int(255 * a))
    d.texto("PROPOSTA DE PILOTO", 960, 250, 22, "semi", "teal", alpha=int(230 * c.p(0.3, 0.4)))
    d.texto("Sandbox em Curitiba", 960, 320, 56, "titulo", "branco", alpha=int(255 * c.p(0.4, 0.5)))
    d.bloco("Ambiente controlado para apresentar o fluxo, sem tratar esta conversa como implantação já realizada.",
            960, 380, 24, "texto", "texto", 1300, alpha=int(230 * c.p(0.7, 0.45)))

    passos = [
        ("1", "Apresentar o sandbox", "Mostrar o registro, o painel e o apoio da IA."),
        ("2", "Alinhar o recorte", "Definir com a gestão o escopo do piloto."),
        ("3", "Avaliar o uso", "Combinar como o município observa o piloto."),
    ]
    for i, (n, tit, sub) in enumerate(passos):
        p = c.p(1.1 + i * 0.28, 0.45)
        x = 160 + i * 560
        _cartao(d, x, 470, 530, 230, alpha=int(235 * p))
        d.circ(x + 48, 530, 24, fill="action", alpha=int(255 * p))
        d.texto(n, x + 48, 539, 22, "titulo", "branco", alpha=int(255 * p))
        d.texto(tit, x + 88, 540, 26, "titulo", "branco", "esq", alpha=int(255 * p))
        d.bloco(sub, x + 36, 590, 22, "texto", "texto", 460, "esq", alpha=int(230 * p))

    p_cta = c.p(c.cue("convite") - 0.2 if _tem(c, "convite") else 8.0, 0.5)
    d.ret(460, 740, 1000, 88, 20, fill="action", alpha=int(255 * p_cta))
    d.texto("Próximo passo: conversar sobre o piloto em Curitiba", 960, 796, 26, "semi", "branco",
            alpha=int(255 * p_cta))
    _selo(d)
