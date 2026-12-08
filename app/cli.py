"""CLI de prod : `uv run onetapcoach serve|init|code`. stack-deploy lance `init` à chaque déploiement."""

import argparse
import sys

from app import acces, config, db, strava, sync


def main() -> None:
    parser = argparse.ArgumentParser(prog="onetapcoach")
    sub = parser.add_subparsers(dest="cmd", required=True)
    serve = sub.add_parser("serve", help="lance le serveur")
    serve.add_argument("--host", default=config.HOST)
    serve.add_argument("--port", type=int, default=config.PORT)
    sub.add_parser("init", help="crée ou met à jour la base (idempotent)")
    code = sub.add_parser("code", help="affiche le code d'accès (terminal interactif seulement)")
    code.add_argument("--nouveau", action="store_true", help="change le code : tout le monde est déconnecté")
    sub.add_parser("records", help="remonte l'historique Strava pour les records (timer toutes les 15 min)")
    args = parser.parse_args()

    if args.cmd == "init":
        db.init()
        print(f"✔ Base prête : {config.DB_PATH}")
    elif args.cmd == "code":
        if not sys.stdout.isatty():  # jamais dans un journal ou une sortie redirigée
            sys.exit("Le code ne s'affiche que dans un terminal interactif (ssh -t).")
        db.init()
        conn = db.connect()
        try:
            print(f"Code d'accès : {acces.ensure_secrets(conn, force=args.nouveau)}")
        finally:
            conn.close()
    elif args.cmd == "records":
        conn = db.connect()
        try:
            print(f"✔ {records(conn)} appels à Strava")
        finally:
            conn.close()
    elif args.cmd == "serve":
        import uvicorn

        uvicorn.run("app.main:app", host=args.host, port=args.port, proxy_headers=True, forwarded_allow_ips="127.0.0.1")


BUDGET_RECORDS = 60  # appels par passage ; Strava en accorde 100 par quart d'heure à toute l'application


def records(conn) -> int:
    """Pour chaque athlète dont l'historique n'est pas fini : ses dernières courses d'abord, puis les anciennes."""
    appels = 0
    for athlete in conn.execute("SELECT * FROM athlete WHERE scan_fini = 0").fetchall():
        if appels >= BUDGET_RECORDS:
            break
        try:
            sync.synchroniser(conn, athlete)  # les 10 dernières gardent leur flux, même si le timer passe en premier
            appels += sync.scanner_records(conn, athlete, BUDGET_RECORDS - appels)
        except strava.StravaErreur as e:
            print(f"Strava : {e}")
            break
    return appels
