"""Le dialogue avec Coach. Chaque écran est une « séquence » de bulles (partials/_<nom>.html), rendue dans la page
complète au premier chargement, seule ensuite (HTMX remplace #scene)."""

import json
import logging
import re
import sqlite3
from datetime import datetime

from fastapi import APIRouter, Depends, Form, HTTPException, Request
from fastapi.responses import PlainTextResponse

from app import auth, coach, config, contexte, db, i18n, quota, strava, sync
from app.web import is_htmx, render

router = APIRouter()
log = logging.getLogger(__name__)
MINUTES_MIN, MINUTES_MAX = 10, 300
OBJECTIFS_MAX = 1000
ENERGIES = {str(n) for n in contexte.ENERGIES}
STATE = "strava_state"  # cookie : le jeton de liaison de ce navigateur


def scene(request: Request, nom: str, conn: sqlite3.Connection, **ctx):
    """Une séquence de bulles : seule pour HTMX, dans la page sinon."""
    athlete = auth.athlete_courant(request, conn)
    ctx |= {"sequence": nom, "athlete": athlete, "energies": contexte.ENERGIES}
    ctx |= {"plateforme": plateforme(request.headers.get("user-agent", "")), "pleine_page": not is_htmx(request)}
    jeton = None
    if athlete is None and (nom in ("accueil", "strava_refus") or ctx.get("action") == "strava"):
        jeton = strava.creer_liaison(conn)  # le bouton mène droit à Strava, avec ce jeton
        ctx["lien_strava"] = strava.url_autorisation(jeton)
    if is_htmx(request):
        response = render(request, f"partials/_{nom}.html", **ctx)
    else:
        response = render(request, "index.html", **ctx)
    if jeton:
        response.set_cookie(STATE, jeton, max_age=3600, httponly=True, samesite="lax", secure=config.SECURE)
    return response


def plateforme(ua: str) -> str | None:
    """Pour expliquer l'installation de l'app. None : navigateur qui ne sait pas installer (Firefox ordinateur)."""
    if re.search(r"iPhone|iPad|iPod", ua):
        return "ios"
    if "Android" in ua:
        return "android"
    if "Firefox" in ua:
        return None
    if "Chrome" in ua or "Edg/" in ua:
        return "ordinateur"
    return "mac" if "Macintosh" in ua else None  # Safari sur Mac, et l'iPad qui se présente comme un Mac


def _depart(athlete: sqlite3.Row | None) -> str:
    if athlete is None:
        return "accueil"
    return "question" if athlete["objectifs"] else "objectifs"


def _minutes_habituelles(conn: sqlite3.Connection, athlete: sqlite3.Row) -> int:
    row = conn.execute(
        "SELECT minutes FROM demande WHERE athlete_id = ? ORDER BY id DESC LIMIT 1", (athlete["id"],)
    ).fetchone()
    return row["minutes"] if row else 60


def _exiger(request: Request, conn: sqlite3.Connection) -> sqlite3.Row:
    athlete = auth.athlete_courant(request, conn)
    if athlete is None:
        raise HTTPException(401, "Connecte d'abord ton compte Strava.")
    return athlete


@router.get("/")
@router.get("/partials/question")  # « Recommencer » du menu : on repart de la première question
def accueil(request: Request, conn=Depends(db.get_db)):
    athlete = auth.athlete_courant(request, conn)
    nom = _depart(athlete)
    minutes = _minutes_habituelles(conn, athlete) if nom == "question" else 60
    return scene(request, nom, conn, minutes=minutes, premiere=nom == "objectifs")


@router.get("/partials/objectifs")
def objectifs_page(request: Request, conn=Depends(db.get_db)):
    athlete = _exiger(request, conn)
    return scene(request, "objectifs", conn, texte=athlete["objectifs"] or "", premiere=not athlete["objectifs"])


@router.post("/objectifs")
def objectifs(request: Request, texte: str = Form(""), conn=Depends(db.get_db)):
    athlete = _exiger(request, conn)
    texte = texte.strip()
    if not texte or len(texte) > OBJECTIFS_MAX:
        erreur = (
            i18n.t(request, "Écris au moins une phrase.")
            if not texte
            else i18n.t(request, "{n} caractères au plus.", n=OBJECTIFS_MAX)
        )
        premiere = not athlete["objectifs"]
        return scene(request, "objectifs", conn, texte=texte, erreur=erreur, premiere=premiere)
    conn.execute("UPDATE athlete SET objectifs = ? WHERE id = ?", (texte, athlete["id"]))
    return scene(request, "question", conn, minutes=_minutes_habituelles(conn, athlete), note=i18n.t(request, "Noté."))


@router.post("/demande")
def demande(request: Request, minutes: str = Form(""), energie: str = Form(""), conn=Depends(db.get_db)):
    athlete = _exiger(request, conn)
    if not minutes.isdigit() or not MINUTES_MIN <= int(minutes) <= MINUTES_MAX or energie not in ENERGIES:
        msg = i18n.t(
            request,
            "Il me faut un temps entre {mini} min et {maxi} h, et ton énergie de 1 à 5.",
            mini=MINUTES_MIN,
            maxi=MINUTES_MAX // 60,
        )
        return scene(request, "question", conn, minutes=60, note=msg)
    minutes_i, energie_i = int(minutes), int(energie)
    maintenant = datetime.now(config.TZ)
    if quota.bloque(conn, athlete, maintenant):
        raise HTTPException(429, "Quota atteint")  # pas encore appliqué : écran à dessiner avec l'abonnement
    reessayer = {"minutes": minutes_i, "energie": energie_i}
    try:
        sync.synchroniser(conn, athlete)
        sync.scanner_records(conn, athlete, budget=10)
    except strava.StravaErreur as e:
        if not contexte.dernieres_seances(conn, athlete["id"]):
            return scene(request, "erreur", conn, message=i18n.t(request, str(e)), action="demande", **reessayer)
        log.warning("Strava indisponible, contexte en base utilisé : %s", e)
    texte = contexte.construire(conn, athlete, minutes_i, energie_i, maintenant)
    cur = conn.execute(
        "INSERT INTO demande(athlete_id, minutes, energie, modele, contexte_texte) VALUES (?, ?, ?, ?, ?)",
        (athlete["id"], minutes_i, energie_i, config.MODELE, texte),
    )
    demande_id = cur.lastrowid
    try:
        consigne = coach.consignes(athlete["attitude"], i18n.langue(request))
        reponse, duree_ms = coach.proposer(texte, minutes_i, consigne)
    except coach.CoachErreur:
        conn.execute("UPDATE demande SET statut = 'erreur' WHERE id = ?", (demande_id,))
        message = i18n.t(request, "Je n'arrive pas à préparer tes séances. Réessaie dans une minute.")
        return scene(request, "erreur", conn, message=message, action="demande", **reessayer)
    with db.transaction(conn):
        conn.execute(
            "UPDATE demande SET statut = 'ok', phrase_contexte = ?, phrase_logique = ?, duree_ms = ? WHERE id = ?",
            (reponse["contexte"].strip(), reponse["logique"].strip(), duree_ms, demande_id),
        )
        for pos, s in enumerate(reponse["seances"]):
            conn.execute(
                """INSERT INTO seance_proposee(demande_id, position, titre, type, duree_min, pourquoi, conseil,
                       etapes_json, choix_coach) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                (demande_id, pos, s["titre"].strip(), s["type"], s["duree_min"], s["objectif"].strip().rstrip("."),
                 str(s.get("conseil") or "").strip().rstrip(".") or None,
                 json.dumps(s["etapes"], ensure_ascii=False), pos + 1 == reponse["choix_coach"]),
            )  # fmt: skip
    return _propositions(request, conn, athlete, demande_id, retour=False)


def _demande_de(conn: sqlite3.Connection, athlete: sqlite3.Row, demande_id: int) -> sqlite3.Row:
    d = conn.execute(
        "SELECT * FROM demande WHERE id = ? AND athlete_id = ? AND statut = 'ok'", (demande_id, athlete["id"])
    ).fetchone()
    if d is None:
        raise HTTPException(404, "Ces séances n'existent plus.")
    return d


def _propositions(request: Request, conn: sqlite3.Connection, athlete: sqlite3.Row, demande_id: int, retour: bool):
    d = _demande_de(conn, athlete, demande_id)
    seances = conn.execute(
        "SELECT * FROM seance_proposee WHERE demande_id = ? ORDER BY position", (demande_id,)
    ).fetchall()
    return scene(request, "propositions", conn, demande=d, seances=seances, retour=retour)


@router.get("/partials/propositions/{demande_id}")
def propositions(request: Request, demande_id: int, conn=Depends(db.get_db)):
    return _propositions(request, conn, _exiger(request, conn), demande_id, retour=True)


def _seance_de(request: Request, conn: sqlite3.Connection, seance_id: int) -> sqlite3.Row:
    athlete = _exiger(request, conn)
    s = conn.execute(
        """SELECT s.* FROM seance_proposee s JOIN demande d ON d.id = s.demande_id
           WHERE s.id = ? AND d.athlete_id = ?""",
        (seance_id, athlete["id"]),
    ).fetchone()
    if s is None:
        raise HTTPException(404, "Cette séance n'existe plus.")
    return s


@router.get("/partials/seance/{seance_id}")
def seance(request: Request, seance_id: int, conn=Depends(db.get_db)):
    s = _seance_de(request, conn, seance_id)
    return scene(request, "seance", conn, seance=s, etapes=json.loads(s["etapes_json"]))


@router.get("/partials/partie/{seance_id}")
def partie(request: Request, seance_id: int, conn=Depends(db.get_db)):
    """Le mot de départ. Rien n'est enregistré : ce que le coureur fait vraiment, seul Strava le sait."""
    return scene(request, "partie", conn, seance=_seance_de(request, conn, seance_id))


NOTES_ATTITUDE = {
    "severe": "C'est noté, je serai plus dur.",
    "neutre": "C'est noté, je reste comme je suis.",
    "encourageant": "C'est noté, je serai plus encourageant.",
}


@router.get("/partials/reglages")
def reglages_page(request: Request, conn=Depends(db.get_db)):
    _exiger(request, conn)
    attitudes = [("severe", "Sévère"), ("neutre", "Neutre"), ("encourageant", "Encourageant")]
    return scene(request, "reglages", conn, langues=i18n.LANGUES, attitudes=attitudes)


@router.post("/reglages")
def reglages(request: Request, langue: str = Form(""), attitude: str = Form(""), conn=Depends(db.get_db)):
    """Une nouvelle langue recharge la page (menu compris) ; sinon Coach confirme le ton et repose la question."""
    athlete = _exiger(request, conn)
    if langue not in i18n.LANGUES or attitude not in coach.ATTITUDES:
        raise HTTPException(400, "Ce réglage n'existe pas.")
    ancienne = i18n.langue(request)
    conn.execute("UPDATE athlete SET langue = ?, attitude = ? WHERE id = ?", (langue, attitude, athlete["id"]))
    if langue != ancienne:
        return PlainTextResponse("", headers={"HX-Redirect": "/"})
    note = i18n.t(request, NOTES_ATTITUDE[attitude])
    return scene(request, "question", conn, minutes=_minutes_habituelles(conn, athlete), note=note)


@router.get("/partials/mentions")
def mentions(request: Request, conn=Depends(db.get_db)):
    return scene(request, "mentions", conn)


@router.get("/mentions")
def mentions_page(request: Request, conn=Depends(db.get_db)):
    return scene(request, "mentions", conn)


@router.get("/partials/deconnexion")
def deconnexion_page(request: Request, conn=Depends(db.get_db)):
    _exiger(request, conn)
    return scene(request, "deconnexion", conn)


@router.post("/deconnexion")
def deconnexion(request: Request, conn=Depends(db.get_db)):
    """Révoque l'accès Strava et supprime l'athlète ; ses activités, records et demandes suivent (CASCADE)."""
    athlete = _exiger(request, conn)
    strava.deconnecter(conn, athlete)
    conn.execute("DELETE FROM athlete WHERE id = ?", (athlete["id"],))
    response = PlainTextResponse("", headers={"HX-Redirect": "/"})
    response.delete_cookie(auth.COOKIE)
    return response
