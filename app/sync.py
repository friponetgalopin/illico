"""Copie des activités Strava en base, tous sports : les 10 dernières (les courses avec leur flux, pour le
découpage), puis l'historique des courses pour les records."""

import json
import sqlite3

from app import blocs, db, strava

COURSES = {"Run", "TrailRun", "VirtualRun"}
NB_SEANCES = 10


def _inserer(conn: sqlite3.Connection, athlete_id: int, detail: dict, streams: dict | None) -> int:
    cur = conn.execute(
        """INSERT INTO activity(athlete_id, strava_id, date_locale, nom, sport_type, workout_type, distance_m,
               duree_s, vitesse_moy, vitesse_max, fc_moy, fc_max, d_plus, laps_json, streams_json)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
        (
            athlete_id,
            detail["id"],
            detail["start_date_local"][:19],  # Strava ajoute un « Z » trompeur : c'est l'heure locale
            detail.get("name", ""),
            detail["sport_type"],
            detail.get("workout_type"),
            detail["distance"],
            detail["elapsed_time"],
            detail.get("average_speed") or detail["distance"] / max(detail["elapsed_time"], 1),
            detail.get("max_speed"),
            detail.get("average_heartrate"),
            detail.get("max_heartrate"),
            detail.get("total_elevation_gain"),
            json.dumps(detail.get("laps") or []),
            json.dumps(streams) if streams else None,
        ),
    )
    activity_id = cur.lastrowid
    for pos, b in enumerate(blocs.decouper(detail.get("laps"), streams)):
        conn.execute(
            """INSERT INTO bloc(activity_id, position, debut_s, duree_s, distance_m, vitesse_moy, fc_moy, nature,
                   source) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (activity_id, pos, b.debut_s, b.duree_s, b.distance_m, b.vitesse_moy, b.fc_moy, b.nature, b.source),
        )
    _records(conn, athlete_id, activity_id, detail)
    return activity_id


def _records(conn: sqlite3.Connection, athlete_id: int, activity_id: int, detail: dict) -> None:
    """pr_rank = 1 : record au moment de la sortie. Le plus récent par distance est le record actuel."""
    date = detail["start_date_local"][:19]
    for e in detail.get("best_efforts") or []:
        if e.get("pr_rank") != 1:
            continue
        conn.execute(
            """INSERT INTO record(athlete_id, distance, distance_m, temps_s, activity_id, date)
               VALUES (?, ?, ?, ?, ?, ?)
               ON CONFLICT(athlete_id, distance) DO UPDATE SET distance_m = excluded.distance_m,
                   temps_s = excluded.temps_s, activity_id = excluded.activity_id, date = excluded.date,
                   source = 'strava'
               WHERE excluded.date > record.date""",
            (athlete_id, e["name"], e["distance"], e["elapsed_time"], activity_id, date),
        )


def _connue(conn: sqlite3.Connection, strava_id: int) -> bool:
    return conn.execute("SELECT 1 FROM activity WHERE strava_id = ?", (strava_id,)).fetchone() is not None


def synchroniser(conn: sqlite3.Connection, athlete: sqlite3.Row) -> int:
    """Lit les 10 dernières activités, tous sports. Une nouvelle course coûte deux appels (détail + flux) ; les
    autres sports n'en coûtent aucun : leur résumé suffit (ni tours, ni records, ni découpage). Renvoie leur nombre."""
    liste = strava.get(conn, athlete, "/athlete/activities", page=1, per_page=NB_SEANCES)
    nouvelles = 0
    for a in liste:
        if _connue(conn, a["id"]):
            continue
        if a["sport_type"] not in COURSES:
            with db.transaction(conn):
                _inserer(conn, athlete["id"], a, None)
            nouvelles += 1
            continue
        detail = strava.get(conn, athlete, f"/activities/{a['id']}")
        keys = "time,distance,velocity_smooth,heartrate,moving"
        # Saisie à la main : pas de flux, Strava renvoie une erreur ; durée, distance et allure suffisent.
        manuelle = detail.get("manual")
        streams = (
            None
            if manuelle
            else strava.get(conn, athlete, f"/activities/{a['id']}/streams", keys=keys, key_by_type="true")
        )
        with db.transaction(conn):
            _inserer(conn, athlete["id"], detail, streams)
        nouvelles += 1
    return nouvelles


def scanner_records(conn: sqlite3.Connection, athlete: sqlite3.Row, budget: int) -> int:
    """Remonte l'historique page par page pour trouver les records, sans dépasser `budget` appels.

    Reprend où il s'était arrêté (athlete.scan_page). Les anciennes sorties sont gardées sans flux.
    Renvoie le nombre d'appels faits.
    """
    row = conn.execute("SELECT scan_page, scan_fini FROM athlete WHERE id = ?", (athlete["id"],)).fetchone()
    page, appels = row["scan_page"], 0
    if row["scan_fini"]:
        return 0
    while appels < budget:
        liste = strava.get(conn, athlete, "/athlete/activities", page=page, per_page=30)
        appels += 1
        if not liste:
            conn.execute("UPDATE athlete SET scan_fini = 1 WHERE id = ?", (athlete["id"],))
            break
        a_lire = [a for a in liste if a["sport_type"] in COURSES and not _connue(conn, a["id"])]
        for a in a_lire:
            if appels >= budget:
                return appels  # la page sera relue la prochaine fois ; les sorties lues sont sautées
            detail = strava.get(conn, athlete, f"/activities/{a['id']}")
            appels += 1
            with db.transaction(conn):
                _inserer(conn, athlete["id"], detail, None)
        page += 1
        conn.execute("UPDATE athlete SET scan_page = ? WHERE id = ?", (page, athlete["id"]))
    return appels
