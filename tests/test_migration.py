"""Une migration ne perd jamais de données : on part de l'ancien schéma, on lance init(), on vérifie.
Ajouter un test ici pour chaque évolution de db._migrate()."""

import sqlite3

from app import config, db


def test_init_idempotent_sans_perte(tmp_path, monkeypatch):
    monkeypatch.setattr(config, "DATA_DIR", tmp_path)
    monkeypatch.setattr(config, "DB_PATH", tmp_path / "ancien.sqlite3")
    old = sqlite3.connect(config.DB_PATH)
    old.execute("CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)")
    old.execute("INSERT INTO settings VALUES ('code', 'ABC123')")
    old.commit()
    old.close()

    db.init()
    db.init()

    conn = db.connect()
    assert db.setting(conn, "code") == "ABC123"
    conn.close()


def test_choix_coach_ajoute(tmp_path, monkeypatch):
    monkeypatch.setattr(config, "DATA_DIR", tmp_path)
    monkeypatch.setattr(config, "DB_PATH", tmp_path / "v1.sqlite3")
    old = sqlite3.connect(config.DB_PATH)
    old.execute(
        "CREATE TABLE seance_proposee (id INTEGER PRIMARY KEY, demande_id INTEGER, titre TEXT, "
        "choisie INTEGER, partie_at TEXT)"
    )
    old.execute("INSERT INTO seance_proposee VALUES (1, 1, 'Footing', 1, '2026-12-08 10:00:00')")
    old.commit()
    old.close()

    db.init()

    conn = db.connect()
    assert dict(conn.execute("SELECT * FROM seance_proposee").fetchone()) == {
        "id": 1,
        "demande_id": 1,
        "titre": "Footing",
        "choix_coach": 0,
        "conseil": None,
    }
    conn.close()


def test_reglages_et_types_multisport(tmp_path, monkeypatch):
    monkeypatch.setattr(config, "DATA_DIR", tmp_path)
    monkeypatch.setattr(config, "DB_PATH", tmp_path / "v2.sqlite3")
    old = sqlite3.connect(config.DB_PATH)
    old.execute(
        "CREATE TABLE athlete (id INTEGER PRIMARY KEY, strava_id INTEGER, prenom TEXT, access_token TEXT, "
        "refresh_token TEXT, expires_at INTEGER, objectifs TEXT)"
    )
    old.execute("INSERT INTO athlete VALUES (1, 42, 'Eliott', 'a', 'r', 0, 'Semi')")
    old.execute("CREATE TABLE seance_proposee (id INTEGER PRIMARY KEY, demande_id INTEGER, titre TEXT, type TEXT)")
    old.executemany("INSERT INTO seance_proposee VALUES (?, 1, 'x', ?)", [(1, "footing"), (2, "seuil"), (3, "repos")])
    old.commit()
    old.close()

    db.init()

    conn = db.connect()
    a = conn.execute("SELECT prenom, objectifs, langue, attitude FROM athlete").fetchone()
    assert tuple(a) == ("Eliott", "Semi", None, "neutre")
    types = [r[0] for r in conn.execute("SELECT type FROM seance_proposee ORDER BY id")]
    assert types == ["endurance", "tempo", "repos"]
    conn.close()
