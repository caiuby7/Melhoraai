"""Curvas de animação e utilitários de tempo."""
import math


def clamp(x, a=0.0, b=1.0):
    return a if x < a else b if x > b else x


def lerp(a, b, p):
    return a + (b - a) * p


def ease_out(p):
    return 1 - (1 - p) ** 3


def ease_in_out(p):
    return 4 * p ** 3 if p < 0.5 else 1 - (-2 * p + 2) ** 3 / 2


def pulso(t, periodo=1.6):
    return 0.5 - 0.5 * math.cos(2 * math.pi * t / periodo)


def progresso(t, inicio, dur=0.6, ease=ease_out):
    if dur <= 0:
        return 1.0 if t >= inicio else 0.0
    return ease(clamp((t - inicio) / dur))
