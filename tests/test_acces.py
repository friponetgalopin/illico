"""Verrou par code d'accès : tout est fermé sans cookie, sauf la santé, le statique et /code."""

from app import acces, db


def _code(conn):
    return db.setting(conn, "access_code")


def test_page_sans_cookie_renvoie_au_code(anon):
    r = anon.get("/", follow_redirects=False)
    assert r.status_code == 303 and r.headers["location"] == "/code?next=/"


def test_htmx_sans_cookie(anon):
    r = anon.get("/", headers={"HX-Request": "true"})
    assert r.headers["hx-redirect"] == "/code"


def test_api_sans_cookie(anon):
    assert anon.get("/api/rien").status_code == 401


def test_chemins_ouverts(anon):
    assert anon.get("/healthz").status_code == 200
    assert anon.get("/static/css/app.css").status_code == 200
    assert anon.get("/code").status_code == 200


def test_bon_code_pose_le_cookie(anon, conn):
    code = _code(conn)
    r = anon.post("/code", data={"code": f" {code.lower()} ", "next": "/"}, follow_redirects=False)
    assert r.status_code == 303 and r.headers["location"] == "/"
    assert anon.get("/").status_code == 200


def test_mauvais_code_puis_blocage(anon, conn):
    for _ in range(5):
        r = anon.post("/code", data={"code": "XXXXXX"})
        assert r.status_code == 400 and "ne marche pas" in r.text
    r = anon.post("/code", data={"code": _code(conn)})
    assert r.status_code == 429 and "Réessaie dans" in r.text


def test_next_externe_ignore(anon, conn):
    r = anon.post("/code", data={"code": _code(conn), "next": "//exemple.fr"}, follow_redirects=False)
    assert r.headers["location"] == "/"


def test_changer_le_code_invalide_les_cookies(client, conn):
    assert client.get("/").status_code == 200
    acces.ensure_secrets(conn, force=True)
    assert client.get("/", follow_redirects=False).status_code == 303
