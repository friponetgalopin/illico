"""Configuration : uniquement des variables d'environnement ONETAPCOACH_*, avec des défauts pour le dev.

En prod, stack-deploy les pose dans l'unité systemd (DATA_DIR, PORT, BASE_URL) ;
les secrets applicatifs vont dans /home/onetapcoach/env (voir la référence deploy du skill).
"""

import os
from pathlib import Path
from zoneinfo import ZoneInfo

PREFIX = "ONETAPCOACH_"


def env(name: str, default: str = "") -> str:
    return os.environ.get(PREFIX + name, default)


TITLE = "One Tap Coach"
DATA_DIR = Path(env("DATA_DIR", "data"))
DB_PATH = DATA_DIR / "onetapcoach.sqlite3"
HOST = env("HOST", "127.0.0.1")
PORT = int(env("PORT", "8000"))
BASE_URL = env("BASE_URL", f"http://localhost:{PORT}")
SECURE = BASE_URL.startswith("https://")  # cookies Secure + HSTS seulement en HTTPS
TZ = ZoneInfo(env("TZ", "Europe/Paris"))
PUBLIC = env("PUBLIC", "1") == "1"  # 0 = interne : robots Disallow + X-Robots-Tag noindex

# Strava : sans client id, l'appli utilise le faux Strava (app/strava_faux.py). Voir docs/STRAVA.md.
STRAVA_CLIENT_ID = env("STRAVA_CLIENT_ID")
STRAVA_CLIENT_SECRET = env("STRAVA_CLIENT_SECRET")
# OpenRouter : sans clé, Coach répond avec des séances construites par règles (app/coach_regles.py).
OPENROUTER_KEY = env("OPENROUTER_KEY")
MODELE = env("MODELE", "openai/gpt-oss-120b")
EFFORT = env("EFFORT", "medium")  # raisonnement du modèle : low | medium | high
