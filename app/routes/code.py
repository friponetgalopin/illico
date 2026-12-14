"""Page du code d'accès : seul écran ouvert sans cookie (STACK.md §8)."""

from fastapi import APIRouter, Depends, Form, Request
from fastapi.responses import RedirectResponse

from app import acces, config, db, i18n
from app.web import render

router = APIRouter()
UN_AN = 365 * 24 * 3600


def _next_sur(next_: str) -> str:
    """Seulement un chemin local : « //exemple.fr » ou « https://… » renvoient à l'accueil."""
    return next_ if next_.startswith("/") and not next_.startswith("//") else "/"


@router.get("/code")
def code_page(request: Request, next: str = "/"):
    return render(request, "code.html", next=_next_sur(next))


@router.post("/code")
def code_submit(request: Request, code: str = Form(""), next: str = Form("/"), conn=Depends(db.get_db)):
    ip = request.client.host if request.client else "?"
    if minutes := acces.minutes_de_blocage(conn, ip):
        erreur = i18n.t(request, "Trop d'essais. Réessaie dans {minutes} min.", minutes=minutes)
        return render(request, "code.html", status_code=429, next=_next_sur(next), erreur=erreur)
    if not acces.essayer(conn, ip, code):
        erreur = i18n.t(request, "Ce code ne marche pas. Vérifie les 6 caractères.")
        return render(request, "code.html", status_code=400, next=_next_sur(next), erreur=erreur, code=code)
    response = RedirectResponse(_next_sur(next), status_code=303)
    response.set_cookie(
        acces.COOKIE, acces.jeton(conn), max_age=UN_AN, httponly=True, samesite="lax", secure=config.SECURE
    )
    return response
