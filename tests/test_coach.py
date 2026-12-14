"""Le dialogue : connexion Strava (faux), objectifs, demande, choix, déconnexion. Le modèle est remplacé."""

import html
import json
import re

import pytest

from app import coach, quota
from app.routes import coach as coach_routes

REPONSE = {
    "contexte": "Tu as fait ton seuil ce midi, tes jambes ont déjà travaillé.",
    "logique": "Avec une heure et peu d'énergie, je veux du volume lent.",
    "seances": [
        {"titre": "Footing souple", "type": "endurance", "duree_min": 45, "objectif": "Digérer le seuil",
         "etapes": [{"nom": "Footing", "detail": "45 min à 6:15-6:30", "repetitions": 1}]},
        {"titre": "Récupération", "type": "recuperation", "duree_min": 30, "objectif": "Tourner les jambes",
         "etapes": [{"nom": "Footing", "detail": "30 min à 6:40", "repetitions": 1}]},
        {"titre": "3 × 8 min seuil", "type": "tempo", "duree_min": 55, "objectif": "Travailler l'allure semi",
         "conseil": "Finis le dernier bloc à fond si tu te sens bien",
         "etapes": [{"nom": "Échauffement", "detail": "15 min à 6:00", "repetitions": 1},
                    {"nom": "Bloc", "detail": "8 min à 4:15, récup 2 min", "repetitions": 3},
                    {"nom": "Retour au calme", "detail": "10 min à 6:10", "repetitions": 1}]},
    ],
    "choix_coach": 1,
}  # fmt: skip


@pytest.fixture
def modele(monkeypatch):
    """Remplace l'appel réseau ; `appels` garde les contextes reçus."""
    appels = []

    def faux(contexte, consigne=""):
        appels.append(contexte)
        return json.dumps(REPONSE)

    monkeypatch.setattr(coach, "_appeler", faux)
    return appels


def lien_strava(client) -> str:
    """Le lien du bouton « Se connecter avec Strava » (faux Strava : il revient tout de suite sur /strava/retour)."""
    return html.unescape(re.search(r'href="(/strava/retour[^"]+)"', client.get("/").text).group(1))


@pytest.fixture
def connecte(client):
    r = client.get(lien_strava(client))
    assert r.status_code == 200
    return client


@pytest.fixture
def pret(connecte, conn):
    conn.execute("UPDATE athlete SET objectifs = 'Semi sous 1:30.'")
    return connecte


def test_accueil_sans_strava(client):
    r = client.get("/")
    assert "Se connecter avec Strava" in r.text and "Mentions légales" in r.text and "Déconnecter Strava" not in r.text


IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile Safari"
ANDROID = "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36"
FIREFOX = "Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0"


def test_installer_selon_appareil(client):
    assert [coach_routes.plateforme(ua) for ua in (IPHONE, ANDROID, FIREFOX)] == ["ios", "android", None]
    assert "Sur l'écran" in client.get("/", headers={"User-Agent": IPHONE}).text
    assert "data-installer" not in client.get("/", headers={"User-Agent": FIREFOX}).text
    # Seulement au chargement complet d'une page, pas quand HTMX remplace la scène.
    r = client.get("/", headers={"User-Agent": ANDROID, "HX-Request": "true"})
    assert "data-installer" not in r.text


def test_retour_strava_sans_state_refuse(client):
    r = client.get("/strava/retour?code=x&scope=read,activity:read_all&state=y")
    assert "pas allée au bout" in r.text


def test_retour_strava_sans_droit_activites(client):
    r = client.get(lien_strava(client).replace("activity%3Aread_all", ""))
    assert "Sans tes activités" in r.text


def test_retour_strava_dans_un_autre_navigateur(client, anon):
    """L'app installée sur iPhone : le retour s'ouvre dans Safari (autres cookies, pas de code d'accès)."""
    lien = lien_strava(client)
    assert client.get("/strava/attente").status_code == 204  # pas encore
    r = anon.get(lien)
    assert "Retourne dans" in r.text and "athlete" not in anon.cookies
    assert "pas allée au bout" in anon.get(lien).text  # jeton déjà servi
    r = client.get("/strava/attente")
    assert r.status_code == 200 and "athlete" in client.cookies
    assert "entraînes pour quoi" in client.get("/").text
    assert client.get("/strava/attente").status_code == 204  # le jeton ne sert qu'une fois


def test_premiere_connexion_demande_les_objectifs(connecte, conn):
    assert conn.execute("SELECT prenom FROM athlete").fetchone()["prenom"] == "Eliott"
    r = connecte.get("/")
    assert "entraînes pour quoi" in r.text and "Salut Eliott" in r.text


def test_objectifs(connecte, conn):
    r = connecte.post("/objectifs", data={"texte": "  "}, headers={"HX-Request": "true"})
    assert "Écris au moins une phrase" in r.text and "<html" not in r.text
    r = connecte.post("/objectifs", data={"texte": "Semi sous 1:30."}, headers={"HX-Request": "true"})
    assert "Hello Eliott, combien de temps devant toi" in r.text
    assert conn.execute("SELECT objectifs FROM athlete").fetchone()[0] == "Semi sous 1:30."


def test_demande_complete(pret, conn, modele):
    r = pret.post("/demande", data={"minutes": "60", "energie": "2"}, headers={"HX-Request": "true"})
    assert "ton seuil ce midi" in r.text and "3 × 8 min seuil" in r.text
    contexte = modele[0]
    assert "Temps disponible maintenant : 60 min" in contexte and "fatigué" in contexte
    assert "Mou du genou" not in contexte  # le libellé humoristique n'est pas envoyé au modèle
    assert "velocity" not in contexte and "Déroulé : 15 min à 6:00" in contexte
    assert (
        "10 km 40:15" in contexte and "marathon 3:46:00" in contexte and "dernières activités (aucune hier" in contexte
    )
    d = conn.execute("SELECT statut, phrase_contexte FROM demande").fetchone()
    assert d["statut"] == "ok" and d["phrase_contexte"].startswith("Tu as fait")
    assert conn.execute("SELECT COUNT(*) FROM seance_proposee").fetchone()[0] == 3
    assert (
        conn.execute("SELECT COUNT(*) FROM activity WHERE streams_json IS NOT NULL").fetchone()[0] == 9
    )  # 10 dernières activités, dont un vélo sans flux


def test_demande_invalide(pret, modele):
    r = pret.post("/demande", data={"minutes": "5", "energie": "12"}, headers={"HX-Request": "true"})
    assert "entre 10 min et 5 h" in r.text and not modele


def test_modele_en_panne(pret, conn, monkeypatch):
    monkeypatch.setattr(coach, "_appeler", lambda contexte, consigne="": "pas du json")
    r = pret.post("/demande", data={"minutes": "60", "energie": "3"}, headers={"HX-Request": "true"})
    assert "Réessayer" in r.text and 'name="minutes" value="60"' in r.text
    assert conn.execute("SELECT statut FROM demande").fetchone()[0] == "erreur"


def test_choisir_puis_changer(pret, conn, modele):
    pret.post("/demande", data={"minutes": "60", "energie": "3"})
    s = conn.execute("SELECT id, demande_id FROM seance_proposee WHERE position = 2").fetchone()
    r = pret.get(f"/partials/seance/{s['id']}", headers={"HX-Request": "true"})
    assert "× 3" in r.text and "Retour au calme" in r.text and "Finis le dernier bloc à fond" in r.text
    r = pret.get(f"/partials/propositions/{s['demande_id']}", headers={"HX-Request": "true"})
    assert "Une autre, alors" in r.text
    assert pret.get("/partials/seance/9999").status_code == 404


def test_cest_parti_n_enregistre_rien(pret, conn, modele):
    pret.post("/demande", data={"minutes": "60", "energie": "3"})
    s = conn.execute("SELECT id FROM seance_proposee WHERE position = 2").fetchone()
    avant = [tuple(r) for r in conn.execute("SELECT * FROM seance_proposee")]
    r = pret.get(f"/partials/partie/{s['id']}", headers={"HX-Request": "true"})
    assert "bonne séance. Je verrai ça sur Strava" in r.text and "Changer de séance" in r.text
    assert [tuple(r) for r in conn.execute("SELECT * FROM seance_proposee")] == avant
    assert pret.get("/partials/partie/9999").status_code == 404


def test_sans_athlete_refuse(client):
    r = client.post("/demande", data={"minutes": "60", "energie": "3"}, headers={"HX-Request": "true"})
    assert r.status_code == 401


def test_mentions(client):
    assert "Eliott Bourrigan" in client.get("/mentions").text


def test_deconnexion_efface_tout(pret, conn, modele):
    pret.post("/demande", data={"minutes": "60", "energie": "3"})
    assert "Effacer mes données" in pret.get("/partials/deconnexion").text
    r = pret.post("/deconnexion", headers={"HX-Request": "true"})
    assert r.headers["hx-redirect"] == "/"
    for table in ("athlete", "activity", "bloc", "record", "demande", "seance_proposee"):
        assert conn.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0] == 0, table


def test_validation_du_modele():
    ok = json.dumps(REPONSE)
    assert coach.valider(ok, 60)["seances"][0]["titre"] == "Footing souple"
    repos = {
        "titre": "Repos",
        "type": "repos",
        "duree_min": 0,
        "objectif": "Laisser les jambes récupérer",
        "etapes": [{"nom": "Repos", "detail": "Marche 20 min si tu as envie de bouger", "repetitions": 1}],
    }
    assert coach.valider(json.dumps(REPONSE | {"seances": [repos, *REPONSE["seances"][::2]]}), 60)
    sans_choix = {k: v for k, v in REPONSE.items() if k != "choix_coach"}
    footing_vide = {**REPONSE["seances"][0], "duree_min": 0}
    for brut, minutes in (
        ("{}", 60),
        (ok, 40),
        (json.dumps(REPONSE | {"seances": REPONSE["seances"][:2]}), 60),
        (json.dumps(sans_choix), 60),
        (json.dumps(REPONSE | {"seances": [footing_vide, *REPONSE["seances"][::2]]}), 60),
    ):
        with pytest.raises(coach.CoachErreur):
            coach.valider(brut, minutes)


def test_seconde_tentative(monkeypatch):
    reponses = iter(["{}", json.dumps(REPONSE)])
    monkeypatch.setattr(coach, "_appeler", lambda contexte, consigne="": next(reponses))
    assert coach.proposer("contexte", 60)[0]["logique"]


def test_quota_prepare(pret, conn, modele, monkeypatch):
    from datetime import datetime

    from app import config

    athlete = conn.execute("SELECT * FROM athlete").fetchone()
    maintenant = datetime.now(config.TZ)
    assert not quota.bloque(conn, athlete, maintenant)  # pas appliqué aujourd'hui
    pret.post("/demande", data={"minutes": "60", "energie": "3"})
    assert quota.utilisees(conn, athlete["id"], maintenant) == 1
    monkeypatch.setattr(quota, "ACTIF", True)
    assert quota.bloque(conn, athlete, maintenant)


def test_tache_records(connecte, conn):
    from app import cli

    assert cli.records(conn) > 0
    assert conn.execute("SELECT scan_fini FROM athlete").fetchone()[0] == 1
    assert conn.execute("SELECT temps_s FROM record WHERE distance = 'Marathon'").fetchone()[0] == 13560
    assert (
        conn.execute("SELECT COUNT(*) FROM activity WHERE streams_json IS NOT NULL").fetchone()[0] == 9
    )  # 10 dernières activités, dont un vélo sans flux
    assert cli.records(conn) == 0  # idempotent : plus rien à lire


def test_course_saisie_a_la_main(connecte, conn, monkeypatch):
    """Strava refuse les flux d'une course manuelle : la synchro garde durée, distance et allure."""
    from app import strava, strava_faux, sync

    vraie = strava_faux.get
    premiere = vraie("/athlete/activities", {})[0]["id"]

    def faux(path, params):
        if path == f"/activities/{premiere}/streams":
            raise strava.StravaErreur("Strava a renvoyé une erreur.")
        r = vraie(path, params)
        if path == f"/activities/{premiere}":
            return {k: v for k, v in r.items() if k not in ("laps", "average_speed")} | {"manual": True}
        return r

    monkeypatch.setattr(strava_faux, "get", faux)
    conn.execute("DELETE FROM activity WHERE strava_id = ?", (premiere,))
    athlete = conn.execute("SELECT * FROM athlete").fetchone()
    sync.synchroniser(conn, athlete)  # ne lève pas
    a = conn.execute("SELECT * FROM activity WHERE strava_id = ?", (premiere,)).fetchone()
    assert a["streams_json"] is None and a["vitesse_moy"] == pytest.approx(a["distance_m"] / a["duree_s"])


def test_reglages(pret, conn, monkeypatch):
    consignes = []
    monkeypatch.setattr(
        coach, "_appeler", lambda contexte, consigne="": consignes.append(consigne) or json.dumps(REPONSE)
    )
    htmx = {"HX-Request": "true"}
    r = pret.get("/partials/reglages", headers=htmx)
    assert 'value="neutre" checked' in r.text and 'value="fr" checked' in r.text
    pret.post("/demande", data={"minutes": "60", "energie": "3"}, headers=htmx)
    assert consignes[-1] == ""  # neutre et français : rien ne change dans ce qu'on envoie au modèle
    r = pret.post("/reglages", data={"langue": "fr", "attitude": "severe"}, headers=htmx)
    assert "je serai plus dur" in r.text
    pret.post("/demande", data={"minutes": "60", "energie": "3"}, headers=htmx)
    assert "coach sévère" in consignes[-1] and "anglais" not in consignes[-1]
    r = pret.post("/reglages", data={"langue": "en", "attitude": "encourageant"}, headers=htmx)
    assert r.headers["HX-Redirect"] == "/"
    assert "Start over" in pret.get("/").text  # le menu passe en anglais
    pret.post("/demande", data={"minutes": "60", "energie": "3"}, headers=htmx)
    assert "encourageant" in consignes[-1] and "en anglais" in consignes[-1]
    r = pret.post("/reglages", data={"langue": "it", "attitude": "neutre"}, headers=htmx)
    assert r.status_code == 400 and r.text == "That setting doesn't exist."
    assert tuple(conn.execute("SELECT langue, attitude FROM athlete").fetchone()) == ("en", "encourageant")
