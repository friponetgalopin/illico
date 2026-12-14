"""SQLite sans ORM : une connexion par requête, requêtes paramétrées, migrations additives."""

import sqlite3
from collections.abc import Iterator
from contextlib import contextmanager

from app import config

SCHEMA = """
CREATE TABLE IF NOT EXISTS settings (
    key   TEXT PRIMARY KEY,
    value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS attempt (
    ip TEXT NOT NULL,
    at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS attempt_ip ON attempt(ip, at);

-- Un athlète = un compte Strava. plan/plan_jusqu_au préparent l'abonnement (app/quota.py).
-- langue : fr, en, de ou es choisie dans les réglages ; NULL = celle du navigateur. attitude : severe, neutre,
-- encourageant (ton de Coach, app/coach.py).
CREATE TABLE IF NOT EXISTS athlete (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    strava_id     INTEGER NOT NULL UNIQUE,
    prenom        TEXT NOT NULL DEFAULT '',
    access_token  TEXT NOT NULL,
    refresh_token TEXT NOT NULL,
    expires_at    INTEGER NOT NULL,
    scope         TEXT NOT NULL DEFAULT '',
    objectifs     TEXT,
    langue        TEXT,
    attitude      TEXT NOT NULL DEFAULT 'neutre',
    plan          TEXT NOT NULL DEFAULT 'gratuit',
    plan_jusqu_au TEXT,
    scan_page     INTEGER NOT NULL DEFAULT 1,
    scan_fini     INTEGER NOT NULL DEFAULT 0,
    created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Copie des activités lues sur Strava, tous sports. streams_json : flux brut, gardé pour relancer le découpage,
-- jamais envoyé au modèle. NULL pour les anciennes sorties lues seulement pour leurs records.
CREATE TABLE IF NOT EXISTS activity (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    athlete_id   INTEGER NOT NULL REFERENCES athlete(id) ON DELETE CASCADE,
    strava_id    INTEGER NOT NULL UNIQUE,
    date_locale  TEXT NOT NULL,
    nom          TEXT NOT NULL DEFAULT '',
    sport_type   TEXT NOT NULL,
    workout_type INTEGER,
    distance_m   REAL NOT NULL,
    duree_s      INTEGER NOT NULL,
    vitesse_moy  REAL,
    vitesse_max  REAL,
    fc_moy       REAL,
    fc_max       REAL,
    d_plus       REAL,
    laps_json    TEXT,
    streams_json TEXT,
    created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS activity_athlete_date ON activity(athlete_id, date_locale);

-- Découpage d'une séance (app/blocs.py) : nature lent / rapide / arret ; source tours (montre) ou flux.
CREATE TABLE IF NOT EXISTS bloc (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    activity_id INTEGER NOT NULL REFERENCES activity(id) ON DELETE CASCADE,
    position    INTEGER NOT NULL,
    debut_s     INTEGER NOT NULL,
    duree_s     INTEGER NOT NULL,
    distance_m  REAL NOT NULL,
    vitesse_moy REAL NOT NULL,
    fc_moy      REAL,
    nature      TEXT NOT NULL,
    source      TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS bloc_activity ON bloc(activity_id, position);

-- Record actuel par distance : le dernier best_effort marqué pr_rank = 1 par Strava.
CREATE TABLE IF NOT EXISTS record (
    athlete_id  INTEGER NOT NULL REFERENCES athlete(id) ON DELETE CASCADE,
    distance    TEXT NOT NULL,
    distance_m  REAL NOT NULL,
    temps_s     INTEGER NOT NULL,
    activity_id INTEGER REFERENCES activity(id) ON DELETE SET NULL,
    date        TEXT NOT NULL,
    source      TEXT NOT NULL DEFAULT 'strava',
    PRIMARY KEY (athlete_id, distance)
);

-- Une ouverture de l'appli = une demande. Le quota compte les demandes « ok » de la semaine.
CREATE TABLE IF NOT EXISTS demande (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    athlete_id      INTEGER NOT NULL REFERENCES athlete(id) ON DELETE CASCADE,
    minutes         INTEGER NOT NULL,
    energie         INTEGER NOT NULL,
    phrase_contexte TEXT,
    phrase_logique  TEXT,
    modele          TEXT,
    duree_ms        INTEGER,
    statut          TEXT NOT NULL DEFAULT 'en_cours',
    contexte_texte  TEXT,
    created_at      TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS demande_athlete ON demande(athlete_id, created_at);

-- Connexion Strava : jeton de « state » OAuth. L'app installée sur iPhone ne reçoit pas le retour de Strava
-- (il s'ouvre dans Safari, qui a ses propres cookies) : Safari y range l'athlète, l'app vient le chercher.
CREATE TABLE IF NOT EXISTS liaison (
    jeton       TEXT PRIMARY KEY,
    athlete_id  INTEGER REFERENCES athlete(id) ON DELETE CASCADE,
    created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS seance_proposee (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    demande_id  INTEGER NOT NULL REFERENCES demande(id) ON DELETE CASCADE,
    position    INTEGER NOT NULL,
    titre       TEXT NOT NULL,
    type        TEXT NOT NULL,
    duree_min   INTEGER NOT NULL,
    pourquoi    TEXT NOT NULL,
    etapes_json TEXT NOT NULL,
    choix_coach INTEGER NOT NULL DEFAULT 0,
    conseil     TEXT
);
"""


def connect() -> sqlite3.Connection:
    config.DATA_DIR.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(config.DB_PATH, timeout=10, isolation_level=None)  # transactions explicites
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL")
    conn.execute("PRAGMA foreign_keys=ON")
    conn.execute("PRAGMA busy_timeout=5000")
    conn.execute("PRAGMA synchronous=NORMAL")
    return conn


def get_db() -> Iterator[sqlite3.Connection]:
    """Dépendance FastAPI : conn=Depends(db.get_db)."""
    conn = connect()
    try:
        yield conn
    finally:
        conn.close()


@contextmanager
def transaction(conn: sqlite3.Connection) -> Iterator[sqlite3.Connection]:
    """Plusieurs écritures liées : with db.transaction(conn): ..."""
    conn.execute("BEGIN IMMEDIATE")
    try:
        yield conn
    except BaseException:
        conn.execute("ROLLBACK")
        raise
    conn.execute("COMMIT")


def columns(conn: sqlite3.Connection, table: str) -> set[str]:
    return {row["name"] for row in conn.execute(f"PRAGMA table_info({table})")}


def _migrate(conn: sqlite3.Connection) -> None:
    """Évolutions du schéma : uniquement ajouter (colonne absente, ligne absente). Jamais DROP ni RENAME.

    Exemple :
        if "photo" not in columns(conn, "item"):
            conn.execute("ALTER TABLE item ADD COLUMN photo TEXT")
    Chaque migration a son test dans tests/test_migration.py.
    """
    if "choix_coach" not in columns(conn, "seance_proposee"):
        conn.execute("ALTER TABLE seance_proposee ADD COLUMN choix_coach INTEGER NOT NULL DEFAULT 0")
    if "conseil" not in columns(conn, "seance_proposee"):
        conn.execute("ALTER TABLE seance_proposee ADD COLUMN conseil TEXT")
    for colonne, definition in (("langue", "TEXT"), ("attitude", "TEXT NOT NULL DEFAULT 'neutre'")):
        if colonne not in columns(conn, "athlete"):
            conn.execute(f"ALTER TABLE athlete ADD COLUMN {colonne} {definition}")
    # Types de séance communs à tous les sports (2026-12-14) : les séances déjà proposées suivent.
    anciens_types = (("footing", "endurance"), ("sortie_longue", "longue"), ("progressif", "tempo"),
                     ("seuil", "tempo"), ("fractionne", "intervalles"), ("cotes", "intervalles"),
                     ("renforcement", "force"))  # fmt: skip
    if "type" in columns(conn, "seance_proposee"):
        for ancien, nouveau in anciens_types:
            conn.execute("UPDATE seance_proposee SET type = ? WHERE type = ?", (nouveau, ancien))
    # On ne garde aucune trace de la séance choisie ou faite : Strava seul la connaît.
    for colonne in ("choisie", "partie_at"):
        if colonne in columns(conn, "seance_proposee"):
            conn.execute(f"ALTER TABLE seance_proposee DROP COLUMN {colonne}")


def init() -> None:
    """Crée ou met à jour la base. Idempotent : lancé à chaque déploiement."""
    conn = connect()
    try:
        conn.executescript(SCHEMA)
        _migrate(conn)
        from app import acces  # import local : acces importe db

        acces.ensure_secrets(conn)
    finally:
        conn.close()


def setting(conn: sqlite3.Connection, key: str, default: str | None = None) -> str | None:
    row = conn.execute("SELECT value FROM settings WHERE key = ?", (key,)).fetchone()
    return row["value"] if row else default


def set_setting(conn: sqlite3.Connection, key: str, value: str) -> None:
    conn.execute(
        "INSERT INTO settings(key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        (key, value),
    )
