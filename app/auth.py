"""Qui est l'athlète : cookie signé « <id>.<hmac> » posé au retour de Strava, derrière le code d'accès."""

import hashlib
import hmac
import sqlite3

from fastapi import Request

from app import db

COOKIE = "athlete"


def signer(conn: sqlite3.Connection, athlete_id: int) -> str:
    key = db.setting(conn, "secret_key").encode()
    return f"{athlete_id}.{hmac.new(key, str(athlete_id).encode(), hashlib.sha256).hexdigest()}"


def athlete_courant(request: Request, conn: sqlite3.Connection) -> sqlite3.Row | None:
    valeur = request.cookies.get(COOKIE, "")
    ident, _, _ = valeur.partition(".")
    if not ident.isdigit() or not hmac.compare_digest(valeur, signer(conn, int(ident))):
        return None
    athlete = conn.execute("SELECT * FROM athlete WHERE id = ?", (int(ident),)).fetchone()
    if athlete and athlete["langue"]:
        request.state.langue = athlete["langue"]  # lue par i18n.langue pour toute la requête
    return athlete
