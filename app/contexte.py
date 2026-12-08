"""Contexte d'entraînement envoyé au modèle : un texte court, chiffré, sans flux brut."""

import sqlite3
from datetime import UTC, datetime, timedelta

from app import blocs
from app.blocs import Bloc

ENERGIES = {1: "Grosse flemme", 2: "Mou du genou", 3: "Ça peut aller", 4: "Plutôt chaud", 5: "En pétard"}
# Ce que lit le modèle : « Mou du genou » pris au pied de la lettre lui faisait inventer une douleur au genou.
ENERGIES_MODELE = {1: "très fatigué", 2: "fatigué", 3: "normal", 4: "en forme", 5: "très en forme"}
JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"]
MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre",
        "novembre", "décembre"]  # fmt: skip
TYPES = {0: "", 1: "course", 2: "sortie longue", 3: "séance"}
RECORDS = ["400m", "1k", "1 mile", "5k", "10k", "Half-Marathon", "Marathon"]
NOMS_RECORDS = {"400m": "400 m", "1k": "1 km", "1 mile": "1 mile", "5k": "5 km", "10k": "10 km",
                "Half-Marathon": "semi", "Marathon": "marathon"}  # fmt: skip


def chrono(s: int) -> str:
    h, reste = divmod(round(s), 3600)
    m, s = divmod(reste, 60)
    return f"{h}:{m:02d}:{s:02d}" if h else f"{m}:{s:02d}"


def date_longue(d: datetime) -> str:
    return f"{JOURS[d.weekday()]} {d.day} {MOIS[d.month - 1]} {d.year}"


def _quand(d: datetime, maintenant: datetime) -> str:
    jours = (maintenant.date() - d.date()).days
    # Seulement l'écart en jours : avec « avant-hier » ou un jour de semaine, le modèle décale les dates.
    rel = {0: "aujourd'hui", 1: "hier"}.get(jours, f"il y a {jours} jours")
    return f"{rel} à {d:%H:%M}"


def dernieres_seances(conn: sqlite3.Connection, athlete_id: int, n: int = 10) -> list[sqlite3.Row]:
    return conn.execute(
        "SELECT * FROM activity WHERE athlete_id = ? ORDER BY date_locale DESC LIMIT ?", (athlete_id, n)
    ).fetchall()


def blocs_de(conn: sqlite3.Connection, activity_id: int) -> list[Bloc]:
    rows = conn.execute(
        "SELECT debut_s, duree_s, distance_m, vitesse_moy, fc_moy, nature, source FROM bloc "
        "WHERE activity_id = ? ORDER BY position",
        (activity_id,),
    ).fetchall()
    return [Bloc(*r) for r in rows]


def _ligne(conn: sqlite3.Connection, a: sqlite3.Row, maintenant: datetime) -> str:
    d = datetime.fromisoformat(a["date_locale"])
    genre = TYPES.get(a["workout_type"] or 0, "")
    nom = f"« {a['nom']} »" + (f" ({genre})" if genre else "")
    fc = f", FC moy {round(a['fc_moy'])} / max {round(a['fc_max'])}" if a["fc_moy"] else ""
    ligne = (
        f"- {_quand(d, maintenant)} {nom} : {a['distance_m'] / 1000:.1f} km en {chrono(a['duree_s'])}, "
        f"{blocs.allure(a['vitesse_moy'])}/km{fc}."
    )
    decoupage = blocs_de(conn, a["id"])
    if len(decoupage) > 1:
        ligne += f" Déroulé : {blocs.resumer(decoupage)}."
    return ligne


def _dure(conn: sqlite3.Connection, a: sqlite3.Row) -> bool:
    """Course, séance déclarée, ou au moins un bloc rapide de plus de 20 s dans le déroulé."""
    if a["workout_type"] in (1, 3):
        return True
    return any(b.nature == "rapide" and b.duree_s > 20 for b in blocs_de(conn, a["id"]))


def _derniere_dure(conn: sqlite3.Connection, seances: list[sqlite3.Row], maintenant: datetime) -> str:
    """Calculé ici plutôt que laissé au modèle, qui se trompe sur les écarts de dates."""
    for a in seances:
        if _dure(conn, a):
            d = datetime.fromisoformat(a["date_locale"]).replace(tzinfo=maintenant.tzinfo)
            heures = round((maintenant - d).total_seconds() / 3600)
            autorise = "oui" if heures >= 48 else "NON"
            dure = f"Dernière séance dure : « {a['nom']} », il y a {heures} h."
            return f"{dure} Séance dure autorisée aujourd'hui : {autorise}."
    return "Aucune séance dure parmi les dernières courses. Séance dure autorisée aujourd'hui : oui."


def _recentes(seances: list[sqlite3.Row], maintenant: datetime) -> str:
    """Dit en clair s'il y a eu une course hier ou aujourd'hui : sinon le modèle plaçait des sorties « hier »."""
    jours = {(maintenant.date() - datetime.fromisoformat(a["date_locale"]).date()).days for a in seances}
    if jours & {0, 1}:
        return ""
    return " (aucune hier ni aujourd'hui)"


def _prevue(conn: sqlite3.Connection, athlete_id: int, maintenant: datetime) -> str:
    """La dernière séance lancée avec « C'est parti », pour la comparer aux courses qui ont suivi."""
    s = conn.execute(
        """SELECT s.titre, s.type, s.duree_min, s.partie_at FROM seance_proposee s
           JOIN demande d ON d.id = s.demande_id
           WHERE d.athlete_id = ? AND s.partie_at IS NOT NULL ORDER BY s.partie_at DESC LIMIT 1""",
        (athlete_id,),
    ).fetchone()
    if s is None:
        return "Dernière séance qu'il a lancée depuis l'app : aucune."
    d = datetime.fromisoformat(s["partie_at"]).replace(tzinfo=UTC).astimezone(maintenant.tzinfo)
    return (
        f"Dernière séance qu'il a lancée depuis l'app : « {s['titre']} » ({s['type']}, {s['duree_min']} min), "
        f"lancée {_quand(d, maintenant)}."
    )


def _allure_footing(conn: sqlite3.Connection, seances: list[sqlite3.Row]) -> str:
    vitesses = sorted(a["vitesse_moy"] for a in seances if a["vitesse_moy"] and not _dure(conn, a))
    if not vitesses:
        return "Allure de ses footings : inconnue."
    mediane = vitesses[len(vitesses) // 2]
    return (
        f"Allure de ses footings récents : {blocs.allure(mediane)}/km en médiane "
        f"(de {blocs.allure(vitesses[-1])} à {blocs.allure(vitesses[0])})."
    )


def _volume(conn: sqlite3.Connection, athlete_id: int, maintenant: datetime, jours: int) -> str:
    depuis = (maintenant - timedelta(days=jours)).strftime("%Y-%m-%dT%H:%M:%S")
    row = conn.execute(
        "SELECT COUNT(*) n, COALESCE(SUM(distance_m), 0) d FROM activity WHERE athlete_id = ? AND date_locale >= ?",
        (athlete_id, depuis),
    ).fetchone()
    return f"{row['d'] / 1000:.0f} km en {row['n']} sorties"


def construire(conn: sqlite3.Connection, athlete: sqlite3.Row, minutes: int, energie: int, maintenant: datetime) -> str:
    seances = dernieres_seances(conn, athlete["id"])
    records = {
        r["distance"]: r for r in conn.execute("SELECT * FROM record WHERE athlete_id = ?", (athlete["id"],)).fetchall()
    }
    fc_max = conn.execute("SELECT MAX(fc_max) FROM activity WHERE athlete_id = ?", (athlete["id"],)).fetchone()[0]
    lignes = [
        f"Aujourd'hui : {date_longue(maintenant)}, {maintenant:%H:%M}.",
        f"Prénom : {athlete['prenom'] or 'inconnu'}.",
        f"Temps disponible maintenant : {minutes} min. Durée de chaque séance : {minutes} min au plus.",
        f"Énergie déclarée : {energie}/5 ({ENERGIES_MODELE[energie]}).",
        f"Objectifs (écrits par le coureur) : {athlete['objectifs'] or 'aucun'}",
        f"FC max observée : {round(fc_max) if fc_max else 'inconnue'}.",
        "Records : "
        + (
            " ; ".join(
                f"{NOMS_RECORDS[k]} {chrono(records[k]['temps_s'])} ({records[k]['date'][:10]})"
                for k in RECORDS
                if k in records
            )
            or "inconnus"
        )
        + ".",
        f"Volume : 7 derniers jours {_volume(conn, athlete['id'], maintenant, 7)} ; "
        f"28 derniers jours {_volume(conn, athlete['id'], maintenant, 28)}.",
        _allure_footing(conn, seances),
        _derniere_dure(conn, seances, maintenant),
        _prevue(conn, athlete["id"], maintenant),
        f"{len(seances)} dernières courses{_recentes(seances, maintenant)}, de la plus récente à la plus ancienne :",
    ]
    lignes += [_ligne(conn, a, maintenant) for a in seances] or ["- aucune course enregistrée."]
    return "\n".join(lignes)
