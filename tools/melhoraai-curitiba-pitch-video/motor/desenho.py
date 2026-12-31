"""Primitivas de desenho em Pillow. Coordenadas lógicas em 1920x1080."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

AQUI = Path(__file__).resolve().parent.parent
PASTA_FONTES = AQUI / "fontes"
PASTA_ASSETS = AQUI / "assets"

PALETA = {
    "navy": "#0F172A",
    "navy800": "#1E293B",
    "action": "#059669",
    "actionHover": "#047857",
    "soft": "#ECFDF5",
    "canvas": "#F8FAFC",
    "teal": "#14B8A6",
    "texto": "#E2E8F0",
    "branco": "#FFFFFF",
    "cinza": "#94A3B8",
    "linha": "#334155",
    "alerta": "#F59E0B",
    "quente": "#F97316",
    "frio": "#34D399",
}

ARQUIVOS_FONTES = {
    "texto": "Inter-Regular.ttf",
    "medio": "Inter-Medium.ttf",
    "semi": "Inter-SemiBold.ttf",
    "titulo": "Inter-Bold.ttf",
}


def rgb(c, alpha=255):
    if isinstance(c, tuple):
        return (*c[:3], alpha if len(c) < 4 else c[3])
    h = PALETA.get(c, c).lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return (r, g, b, int(alpha))


class Fontes:
    def __init__(self):
        self._cache = {}
        for nome, arq in ARQUIVOS_FONTES.items():
            caminho = PASTA_FONTES / arq
            if not caminho.exists():
                raise FileNotFoundError(f"Fonte não encontrada: {caminho}")

    def get(self, nome, tamanho):
        chave = (nome, int(round(tamanho)))
        if chave not in self._cache:
            self._cache[chave] = ImageFont.truetype(str(PASTA_FONTES / ARQUIVOS_FONTES[nome]), chave[1])
        return self._cache[chave]


class Desenho:
    def __init__(self, imagem: Image.Image, fontes: Fontes, escala=1.0):
        self.img = imagem
        self.d = ImageDraw.Draw(imagem, "RGBA")
        self.fontes = fontes
        self.escala = escala

    def _xy(self, x, y=None):
        if y is None:
            return x * self.escala
        return x * self.escala, y * self.escala

    def ret(self, x, y, w, h, r=0, fill=None, outline=None, width=2, alpha=255):
        if alpha <= 0:
            return
        box = [self._xy(x), self._xy(y), self._xy(x + w), self._xy(y + h)]
        rr = max(0, r * self.escala)
        kw = {}
        if fill is not None:
            kw["fill"] = rgb(fill, alpha)
        if outline is not None:
            kw["outline"] = rgb(outline, alpha)
            kw["width"] = max(1, int(width * self.escala))
        if rr:
            self.d.rounded_rectangle(box, radius=rr, **kw)
        else:
            self.d.rectangle(box, **kw)

    def circ(self, cx, cy, r, fill=None, outline=None, width=2, alpha=255):
        if alpha <= 0:
            return
        box = [self._xy(cx - r), self._xy(cy - r), self._xy(cx + r), self._xy(cy + r)]
        kw = {}
        if fill is not None:
            kw["fill"] = rgb(fill, alpha)
        if outline is not None:
            kw["outline"] = rgb(outline, alpha)
            kw["width"] = max(1, int(width * self.escala))
        self.d.ellipse(box, **kw)

    def linha(self, pts, cor="linha", w=3, alpha=255):
        if alpha <= 0 or len(pts) < 2:
            return
        xy = [self._xy(x, y) for x, y in pts]
        self.d.line(xy, fill=rgb(cor, alpha), width=max(1, int(w * self.escala)))

    def largura(self, s, tam, fonte="medio"):
        f = self.fontes.get(fonte, tam * self.escala)
        return f.getlength(s) / self.escala

    def texto(self, s, x, y, tam, fonte="medio", cor="branco", alinhar="centro", alpha=255):
        if alpha <= 0 or not s:
            return
        linhas = str(s).split("\n")
        if len(linhas) > 1:
            for i, lin in enumerate(linhas):
                self.texto(lin, x, y + i * tam * 1.22, tam, fonte, cor, alinhar, alpha)
            return
        f = self.fontes.get(fonte, tam * self.escala)
        tw = f.getlength(s)
        xx, yy = self._xy(x, y)
        if alinhar == "centro":
            xx -= tw / 2
        elif alinhar == "dir":
            xx -= tw
        self.d.text((xx, yy), s, font=f, fill=rgb(cor, alpha), anchor="ls")

    def quebrar(self, s, tam, fonte, largura_max):
        linhas, atual = [], ""
        for palavra in s.split():
            teste = f"{atual} {palavra}".strip()
            if atual and self.largura(teste, tam, fonte) > largura_max:
                linhas.append(atual)
                atual = palavra
            else:
                atual = teste
        if atual:
            linhas.append(atual)
        return linhas

    def bloco(self, s, x, y, tam, fonte, cor, largura_max, alinhar="centro", alpha=255, leading=1.28):
        linhas = self.quebrar(s, tam, fonte, largura_max)
        for i, lin in enumerate(linhas):
            self.texto(lin, x, y + i * tam * leading, tam, fonte, cor, alinhar, alpha)
        return len(linhas)

    def logo(self, caminho, x, y, altura, alpha=255, alinhar="centro"):
        im = Image.open(caminho).convert("RGBA")
        escala = (altura * self.escala) / im.height
        nw, nh = max(1, int(im.width * escala)), max(1, int(im.height * escala))
        im = im.resize((nw, nh), Image.Resampling.LANCZOS)
        if alpha < 255:
            a = im.getchannel("A").point(lambda v: int(v * alpha / 255))
            im.putalpha(a)
        xx, yy = self._xy(x, y)
        if alinhar == "centro":
            xx -= nw / 2
        elif alinhar == "dir":
            xx -= nw
        self.img.alpha_composite(im, (int(xx), int(yy)))
        return nw / self.escala, nh / self.escala
