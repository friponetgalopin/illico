"""Client Strava (OAuth et lectures). Sans ONETAPCOACH_STRAVA_CLIENT_ID, tout passe par app/strava_faux.py."""

import logging
import secrets
import sqlite3
import time
from urllib.parse import urlencode

import httpx

from app import config, strava_faux

API = "https://www.strava.com/api/v3"
AUTORISATION = "https://www.strava.com/oauth/mobile/authorize"  # ouvre l'app Strava sur téléphone
JETON = "https://www.strava.com/oauth/token"
SCOPE = "read,activity:read_all"
log = logging.getLogger(__name__)


class StravaErreur(Exception):
    """Strava injoignable, refus ou limite atteinte : le message est montré tel quel par Coach."""


def faux() -> bool:
    return not config.STRAVA_CLIENT_ID


def creer_liaison(conn: sqlite3.Connection) -> str:
    """Un jeton de connexion (le « state » OAuth), valable 1 h. Les vieux sont effacés au passage."""
    conn.execute("DELETE FROM liaison WHERE created_at < datetime('now', '-1 day')")
    jeton = secrets.token_urlsafe(24)
    conn.execute("INSERT INTO liaison(jeton) VALUES (?)", (jeton,))
    return jeton


def url_autorisation(state: str) -> str:
    if faux():  # chemin relatif : le faux Strava « accepte » tout de suite, sur le même site
        return f"/strava/retour?{urlencode({'code': 'faux', 'scope': SCOPE, 'state': state})}"
    retour = f"{config.BASE_URL}/strava/retour"
    params = {
        "client_id": config.STRAVA_CLIENT_ID,
        "redirect_uri": retour,
        "response_type": "code",
        "approval_prompt": "auto",
        "scope": SCOPE,
        "state": state,
    }
    return f"{AUTORISATION}?{urlencode(params)}"


def _post_jeton(data: dict) -> dict:
    if faux():
        return strava_faux.jeton()
    data = {"client_id": config.STRAVA_CLIENT_ID, "client_secret": config.STRAVA_CLIENT_SECRET, **data}
    try:
        r = httpx.post(JETON, data=data, timeout=15)
    except httpx.HTTPError as e:
        raise StravaErreur("Strava ne répond pas.") from e
    if r.status_code != 200:
        log.warning("Strava /oauth/token : %s", r.status_code)
        raise StravaErreur("Strava a refusé la connexion.")
    return r.json()


def echanger_code(code: str) -> dict:
    return _post_jeton({"code": code, "grant_type": "authorization_code"})


def _jeton_valide(conn: sqlite3.Connection, athlete: sqlite3.Row) -> str:
    """Le jeton dure 6 h : on le renouvelle s'il expire dans moins d'une heure. Strava change aussi le refresh."""
    row = conn.execute("SELECT access_token, refresh_token, expires_at FROM athlete WHERE id = ?", (athlete["id"],))
    jeton = row.fetchone()
    if jeton["expires_at"] > time.time() + 3600:
        return jeton["access_token"]
    neuf = _post_jeton({"grant_type": "refresh_token", "refresh_token": jeton["refresh_token"]})
    conn.execute(
        "UPDATE athlete SET access_token = ?, refresh_token = ?, expires_at = ? WHERE id = ?",
        (neuf["access_token"], neuf["refresh_token"], neuf["expires_at"], athlete["id"]),
    )
    return neuf["access_token"]


def get(conn: sqlite3.Connection, athlete: sqlite3.Row, path: str, **params) -> dict | list:
    if faux():
        return strava_faux.get(path, params)
    jeton = _jeton_valide(conn, athlete)
    try:
        r = httpx.get(API + path, params=params, headers={"Authorization": f"Bearer {jeton}"}, timeout=15)
    except httpx.HTTPError as e:
        raise StravaErreur("Strava ne répond pas.") from e
    if r.status_code == 429:
        raise StravaErreur("Strava limite les lectures pour le quart d'heure. Réessaie dans 15 minutes.")
    if r.status_code == 401:
        raise StravaErreur("Strava ne reconnaît plus la connexion. Reconnecte ton compte depuis le menu.")
    if r.status_code != 200:
        log.warning("Strava %s : %s", path, r.status_code)
        raise StravaErreur("Strava a renvoyé une erreur.")
    return r.json()


def deconnecter(conn: sqlite3.Connection, athlete: sqlite3.Row) -> None:
    """Révoque l'accès chez Strava ; une erreur réseau n'empêche pas la suppression locale."""
    if faux():
        return
    try:
        httpx.post("https://www.strava.com/oauth/deauthorize", data={"access_token": athlete["access_token"]})
    except httpx.HTTPError:
        log.warning("Strava deauthorize injoignable")
