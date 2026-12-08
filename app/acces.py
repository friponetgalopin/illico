"""Verrou par code d'accès (STACK.md §8) : un code partagé de 6 caractères protège tout le site."""

import hashlib
import hmac
import secrets
import sqlite3
from datetime import UTC, datetime, timedelta

from app import db

ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"  # sans 0/O ni 1/I
MAX_ESSAIS = 5
BLOCAGE = timedelta(minutes=15)
COOKIE = "acces"
# Chemins ouverts sans code : rien de personnel n'y passe.
# /strava/retour : peut arriver dans Safari, sans le cookie du code ; protégé par le jeton de liaison.
OUVERTS = ("/code", "/healthz", "/healthz/lb", "/robots.txt", "/manifest.webmanifest", "/sw.js", "/strava/retour")


def nouveau_code() -> str:
    return "".join(secrets.choice(ALPHABET) for _ in range(6))


def ensure_secrets(conn: sqlite3.Connection, force: bool = False) -> str:
    """Crée le code et la clé au premier init ; force=True change le code (tout le monde est déconnecté)."""
    if not db.setting(conn, "secret_key"):
        db.set_setting(conn, "secret_key", secrets.token_hex(32))
    if force or not db.setting(conn, "access_code"):
        db.set_setting(conn, "access_code", nouveau_code())
    return db.setting(conn, "access_code")


def jeton(conn: sqlite3.Connection) -> str:
    key = db.setting(conn, "secret_key").encode()
    return hmac.new(key, db.setting(conn, "access_code").encode(), hashlib.sha256).hexdigest()


def cookie_valide(conn: sqlite3.Connection, valeur: str | None) -> bool:
    return bool(valeur) and hmac.compare_digest(valeur, jeton(conn))


def _depuis() -> str:
    return (datetime.now(UTC) - BLOCAGE).strftime("%Y-%m-%d %H:%M:%S")


def minutes_de_blocage(conn: sqlite3.Connection, ip: str) -> int:
    """0 si l'IP peut essayer, sinon le nombre de minutes à attendre."""
    conn.execute("DELETE FROM attempt WHERE at < ?", (_depuis(),))
    rows = conn.execute("SELECT at FROM attempt WHERE ip = ? ORDER BY at", (ip,)).fetchall()
    if len(rows) < MAX_ESSAIS:
        return 0
    premier = datetime.fromisoformat(rows[0]["at"]).replace(tzinfo=UTC)
    reste = premier + BLOCAGE - datetime.now(UTC)
    return max(1, int(reste.total_seconds() // 60) + 1)


def essayer(conn: sqlite3.Connection, ip: str, saisie: str) -> bool:
    code = "".join(saisie.split()).upper()
    if hmac.compare_digest(code, db.setting(conn, "access_code")):
        conn.execute("DELETE FROM attempt WHERE ip = ?", (ip,))
        return True
    conn.execute("INSERT INTO attempt(ip, at) VALUES (?, datetime('now'))", (ip,))
    return False
