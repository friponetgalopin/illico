"""Langue : choix d'après l'en-tête Accept-Language, et catalogue complet pour chaque texte de l'interface."""

import inspect
import re
from pathlib import Path

from app import contexte, i18n, strava
from app.routes.coach import NOTES_ATTITUDE
from app.traductions import CATALOGUE

APP = Path(__file__).parent.parent / "app"


def test_langue_des_entetes():
    assert i18n.depuis_entetes("") == "fr"
    assert i18n.depuis_entetes("de-CH,de;q=0.9,en;q=0.8") == "de"
    assert i18n.depuis_entetes("it-IT,es;q=0.5,en;q=0.7") == "en"
    assert i18n.depuis_entetes("ja") == "en"
    assert i18n.depuis_entetes("es-MX, fr;q=0.2") == "es"


def test_chaque_texte_est_traduit():
    """Tous les _("…") des gabarits et i18n.t(request, "…") du code ont leurs trois traductions."""
    textes = set()
    for f in (APP / "templates").rglob("*.html"):
        textes |= set(re.findall(r"""_\(\s*(?:"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)')""", f.read_text()))
    for f in APP.rglob("*.py"):
        textes |= {(m, "") for m in re.findall(r'i18n\.t\(\s*request,\s*"([^"]+)"', f.read_text())}
    textes = {a or b for a, b in textes} - {""}
    textes |= set(contexte.ENERGIES.values()) | set(NOTES_ATTITUDE.values()) | {"Sévère", "Neutre", "Encourageant"}
    textes |= set(re.findall(r'StravaErreur\(\s*"([^"]+)"', inspect.getsource(strava)))
    manquants = sorted(t for t in textes if t not in CATALOGUE)
    assert not manquants
    assert all(len(v) == 3 and all(v) for v in CATALOGUE.values())


def test_page_en_allemand(client):
    r = client.get("/", headers={"Accept-Language": "de-DE,de;q=0.9"})
    assert '<html lang="de">' in r.text and "Mit Strava verbinden" in r.text
