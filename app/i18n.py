"""Langue de l'interface : celle choisie dans les réglages (athlete.langue), sinon celle du navigateur.

Les textes sont écrits en français dans le code et les gabarits ; app/traductions.py donne leur version anglaise,
allemande et espagnole. Un texte absent du catalogue reste en français (test : tests/test_i18n.py).
"""

from fastapi import Request
from jinja2 import pass_context

from app.traductions import CATALOGUE

LANGUES = {"fr": "Français", "en": "English", "de": "Deutsch", "es": "Español"}
_RANG = {"en": 0, "de": 1, "es": 2}


def depuis_entetes(accept: str) -> str:
    """« de-CH,de;q=0.9,en;q=0.8 » → de. Sans en-tête : français ; aucune langue connue : anglais."""
    if not accept.strip():
        return "fr"
    choix = []
    for i, morceau in enumerate(accept.split(",")):
        code, _, q = morceau.strip().partition(";q=")
        try:
            poids = float(q) if q else 1.0
        except ValueError:
            poids = 0.0
        choix.append((-poids, i, code.strip()[:2].lower()))
    return next((code for _, _, code in sorted(choix) if code in LANGUES), "en")


def langue(request: Request) -> str:
    """auth.athlete_courant range la langue choisie dans request.state ; sinon le navigateur décide."""
    return getattr(request.state, "langue", None) or depuis_entetes(request.headers.get("accept-language", ""))


def traduire(texte: str, code: str, **valeurs) -> str:
    if code in _RANG and texte in CATALOGUE:
        texte = CATALOGUE[texte][_RANG[code]]
    return texte.format(**valeurs) if valeurs else texte


def t(request: Request, texte: str, **valeurs) -> str:
    return traduire(texte, langue(request), **valeurs)


@pass_context
def gabarit(ctx, texte: str, **valeurs) -> str:
    """_() des gabarits : {{ _("Continuer") }}, {{ _("Salut {prenom}.", prenom=athlete.prenom) }}."""
    return traduire(texte, langue(ctx["request"]), **valeurs)


@pass_context
def langue_page(ctx) -> str:
    return langue(ctx["request"])
