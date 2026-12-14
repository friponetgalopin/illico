"""Connexion Strava (OAuth) : retour avec le code, création ou mise à jour de l'athlète.

Le bouton « Se connecter avec Strava » mène droit à Strava avec un jeton de liaison (state), aussi posé en cookie.
Retour dans le même navigateur (cookie présent) : connecté tout de suite. Retour ailleurs (l'app installée sur
iPhone, dont le retour s'ouvre dans Safari) : l'athlète est rangé dans la liaison, l'app le récupère par
/strava/attente, qu'elle interroge toutes les 2 s.
"""

import secrets

from fastapi import APIRouter, Depends, Request, Response
from fastapi.responses import RedirectResponse

from app import auth, config, db, i18n, strava
from app.routes.coach import STATE, scene

router = APIRouter()
UN_AN = 365 * 24 * 3600


def _connecter(response: Response, conn, athlete_id: int) -> Response:
    response.set_cookie(
        auth.COOKIE, auth.signer(conn, athlete_id), max_age=UN_AN, httponly=True, samesite="lax", secure=config.SECURE
    )
    response.delete_cookie(STATE)
    return response


@router.get("/strava/retour")
def retour(
    request: Request, code: str = "", scope: str = "", state: str = "", error: str = "", conn=Depends(db.get_db)
):
    valide = conn.execute(
        "SELECT 1 FROM liaison WHERE jeton = ? AND athlete_id IS NULL AND created_at > datetime('now', '-1 hour')",
        (state,),
    ).fetchone()
    if error or not code or not valide:
        return scene(request, "strava_refus", conn)
    if "activity:read_all" not in scope.split(","):
        return scene(request, "strava_refus", conn, case=True)
    try:
        jeton = strava.echanger_code(code)
    except strava.StravaErreur as e:
        return scene(request, "erreur", conn, message=i18n.t(request, str(e)), action="strava")
    a = jeton["athlete"]
    conn.execute(
        """INSERT INTO athlete(strava_id, prenom, access_token, refresh_token, expires_at, scope)
           VALUES (?, ?, ?, ?, ?, ?)
           ON CONFLICT(strava_id) DO UPDATE SET prenom = excluded.prenom, access_token = excluded.access_token,
               refresh_token = excluded.refresh_token, expires_at = excluded.expires_at, scope = excluded.scope""",
        (a["id"], a.get("firstname") or "", jeton["access_token"], jeton["refresh_token"], jeton["expires_at"], scope),
    )
    athlete_id = conn.execute("SELECT id FROM athlete WHERE strava_id = ?", (a["id"],)).fetchone()["id"]
    if secrets.compare_digest(request.cookies.get(STATE, ""), state):
        conn.execute("DELETE FROM liaison WHERE jeton = ?", (state,))
        return _connecter(RedirectResponse("/", status_code=303), conn, athlete_id)
    conn.execute("UPDATE liaison SET athlete_id = ? WHERE jeton = ?", (athlete_id, state))
    return scene(request, "strava_ailleurs", conn)


@router.get("/strava/attente")
def attente(request: Request, conn=Depends(db.get_db)):
    """Interrogée par l'app pendant la connexion : 204 tant que Strava n'a pas répondu, 200 et connecté ensuite."""
    jeton = request.cookies.get(STATE, "")
    row = conn.execute("SELECT athlete_id FROM liaison WHERE jeton = ? AND athlete_id IS NOT NULL", (jeton,)).fetchone()
    if row is None:
        return Response(status_code=204)
    conn.execute("DELETE FROM liaison WHERE jeton = ?", (jeton,))
    return _connecter(Response(status_code=200), conn, row["athlete_id"])
