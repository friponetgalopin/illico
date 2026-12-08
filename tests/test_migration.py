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
