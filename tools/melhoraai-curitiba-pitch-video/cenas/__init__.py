"""Registro das cenas: cada tipo do YAML é uma função (desenho, ctx) -> None."""
CENAS = {}


def cena(nome):
    def registrar(funcao):
        if nome in CENAS:
            raise ValueError(f"Cena '{nome}' registrada duas vezes")
        CENAS[nome] = funcao
        return funcao
    return registrar


from . import pitch  # noqa: E402,F401
