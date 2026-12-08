"""Connexion Strava (OAuth) : départ vers Strava, retour avec le code, création ou mise à jour de l'athlète."""

import secrets

from fastapi import APIRouter, Depends, Request
from fastapi.responses import RedirectResponse

from app import auth, config, db, strava
from app.routes.coach import scene

router = APIRouter()
UN_AN = 365 * 24 * 3600


@router.get("/strava/connexion")
def connexion():
    state = secrets.token_urlsafe(16)  # protège le retour contre une connexion forcée par un autre site
    response = RedirectResponse(strava.url_autorisation(state), status_code=303)
    response.set_cookie("strava_state", state, max_age=900, httponly=True, samesite="lax", secure=config.SECURE)
    return response


@router.get("/strava/retour")
def retour(
    request: Request, code: str = "", scope: str = "", state: str = "", error: str = "", conn=Depends(db.get_db)
):
    attendu = request.cookies.get("strava_state", "")
    if error or not code or not attendu or not secrets.compare_digest(state, attendu):
        return scene(request, "strava_refus", conn)
    if "activity:read_all" not in scope.split(","):
        return scene(request, "strava_refus", conn, case=True)
    try:
        jeton = strava.echanger_code(code)
    except strava.StravaErreur as e:
        return scene(request, "erreur", conn, message=str(e), action="strava")
    a = jeton["athlete"]
    conn.execute(
        """INSERT INTO athlete(strava_id, prenom, access_token, refresh_token, expires_at, scope)
           VALUES (?, ?, ?, ?, ?, ?)
           ON CONFLICT(strava_id) DO UPDATE SET prenom = excluded.prenom, access_token = excluded.access_token,
               refresh_token = excluded.refresh_token, expires_at = excluded.expires_at, scope = excluded.scope""",
        (a["id"], a.get("firstname") or "", jeton["access_token"], jeton["refresh_token"], jeton["expires_at"], scope),
    )
    athlete_id = conn.execute("SELECT id FROM athlete WHERE strava_id = ?", (a["id"],)).fetchone()["id"]
    response = RedirectResponse("/", status_code=303)
    response.set_cookie(
        auth.COOKIE, auth.signer(conn, athlete_id), max_age=UN_AN, httponly=True, samesite="lax", secure=config.SECURE
    )
    response.delete_cookie("strava_state")
    return response
