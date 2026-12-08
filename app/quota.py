"""Quota par athlète, préparé pour l'offre gratuite (1 demande par semaine) et l'abonnement. Pas encore appliqué."""

import sqlite3
from datetime import UTC, datetime, timedelta

ACTIF = False  # pas de quota tant que l'abonnement n'existe pas
GRATUIT_PAR_SEMAINE = 1


def debut_semaine(maintenant: datetime) -> datetime:
    """Lundi 0 h, heure locale de `maintenant` (Paris)."""
    lundi = maintenant - timedelta(days=maintenant.weekday())
    return lundi.replace(hour=0, minute=0, second=0, microsecond=0)


def utilisees(conn: sqlite3.Connection, athlete_id: int, maintenant: datetime) -> int:
    """Demandes réussies depuis lundi. created_at est en UTC (datetime('now') de SQLite)."""
    depuis = debut_semaine(maintenant).astimezone(UTC).strftime("%Y-%m-%d %H:%M:%S")
    return conn.execute(
        "SELECT COUNT(*) FROM demande WHERE athlete_id = ? AND statut = 'ok' AND created_at >= ?",
        (athlete_id, depuis),
    ).fetchone()[0]


def abonne(athlete: sqlite3.Row, maintenant: datetime) -> bool:
    return athlete["plan"] == "abonne" and (athlete["plan_jusqu_au"] or "") >= maintenant.date().isoformat()


def bloque(conn: sqlite3.Connection, athlete: sqlite3.Row, maintenant: datetime) -> bool:
    if not ACTIF or abonne(athlete, maintenant):
        return False
    return utilisees(conn, athlete["id"], maintenant) >= GRATUIT_PAR_SEMAINE
