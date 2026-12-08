"""Faux Strava : mêmes chemins, mêmes champs et mêmes unités que l'API v3, pour un seul athlète.

Utilisé tant que ONETAPCOACH_STRAVA_CLIENT_ID est vide. Les flux sont générés seconde par seconde à partir d'un
plan (durée, allure, FC visée), avec du bruit, pour que le découpage travaille sur des données réalistes.
"""

import random
import time
from datetime import datetime, timedelta
from functools import cache

ATHLETE = {
    "id": 4242424,
    "username": "eliott",
    "resource_state": 2,
    "firstname": "Eliott",
    "lastname": "B.",
    "city": "Nantes",
    "country": "France",
    "sex": "M",
    "premium": False,
    "summit": False,
    "created_at": "2019-03-02T09:12:44Z",
    "profile_medium": "",
    "profile": "",
}
FC_MAX, FC_REPOS = 195, 52


def _p(minutes: float, pace: str, fc: int) -> tuple[int, float, int]:
    """Morceau de plan : durée en secondes, vitesse en m/s, FC visée."""
    m, s = pace.split(":")
    return round(minutes * 60), 1000 / (int(m) * 60 + int(s)), fc


def _reps(n: int, effort: tuple, recup: tuple) -> list[tuple]:
    out = []
    for _ in range(n):
        out += [effort, recup]
    return out


def _km(km: float, pace: str, fc: int) -> tuple[int, float, int]:
    m, s = pace.split(":")
    return _p(km * (int(m) * 60 + int(s)) / 60, pace, fc)


def _course(metres: float, temps_s: int, fc: int) -> tuple[int, float, int]:
    return temps_s, metres / temps_s, fc


# (id, début local, nom, sport, workout_type, plan, tours manuels, records explicites {nom: (temps, pr_rank)})
ACTIVITES = [
    (
        16008,
        "2026-12-08T12:31:04",
        "Seuil 3 × 8 min",
        "Run",
        3,
        [_p(15, "6:00", 140)] + _reps(3, _p(8, "4:15", 176), _p(2, "6:40", 150))[:-1] + [_p(12, "6:10", 145)],
        False,
        {},
    ),
    (16007, "2026-12-07T18:42:10", "Footing", "Run", 0, [_km(11, "6:16", 143)], False, {}),
    (16006, "2026-12-05T10:05:51", "Footing du samedi", "Run", 0, [_km(7, "6:46", 138)], False, {}),
    (16005, "2026-12-04T07:30:00", "Vélotaf", "Ride", None, [_p(25, "2:00", 120)], False, {}),
    (
        16004,
        "2026-12-03T12:28:33",
        "30/30",
        "Run",
        3,
        [_p(15, "6:00", 142)]
        + _reps(10, _p(0.5, "3:30", 178), _p(0.5, "6:30", 160))[:-1]
        + [_p(3, "6:40", 150)]
        + _reps(10, _p(0.5, "3:30", 180), _p(0.5, "6:30", 162))[:-1]
        + [_p(10, "6:15", 145)],
        False,
        {},
    ),
    (16003, "2026-11-30T09:40:12", "Sortie longue", "Run", 2, [_km(18, "5:45", 150)], False, {}),
    (16002, "2026-11-28T18:55:40", "Footing", "Run", 0, [_km(8, "6:05", 142)], False, {}),
    (
        16001,
        "2026-11-26T12:30:02",
        "10 × 400",
        "Run",
        3,
        [_p(15, "6:00", 140)] + _reps(10, _course(400, 86, 182), _course(200, 75, 155))[:-1] + [_p(10, "6:15", 145)],
        True,
        {"400m": (84, 1)},
    ),
    (16000, "2026-11-23T10:00:05", "10 km du dimanche", "Run", 1, [_course(10000, 2462, 184)], False, {}),
    (
        15999,
        "2026-11-21T11:05:47",
        "Côtes 8 × 45 s",
        "Run",
        3,
        [_p(15, "6:05", 140)] + _reps(8, _p(0.75, "4:30", 178), _p(1.5, "7:30", 150))[:-1] + [_p(10, "6:20", 142)],
        False,
        {},
    ),
    (15998, "2026-11-19T19:02:31", "Footing", "Run", 0, [_km(10, "5:55", 146)], False, {}),
    (15997, "2026-11-16T18:30:00", "Récup", "Run", 0, [_km(6, "6:40", 132)], False, {}),
    (
        15990,
        "2026-09-20T09:30:00",
        "5 km",
        "Run",
        1,
        [_course(5000, 1184, 188)],
        False,
        {"5k": (1184, 1), "1k": (221, 1), "1 mile": (370, 1), "2 mile": (755, 1)},
    ),
    (
        15980,
        "2026-06-14T09:00:00",
        "10 km",
        "Run",
        1,
        [_course(10000, 2415, 186)],
        False,
        {"10k": (2415, 1), "5k": (1201, 1)},
    ),
    (
        15970,
        "2026-04-12T08:30:00",
        "Marathon",
        "Run",
        1,
        [_course(42195, 13560, 168)],
        False,
        {"Marathon": (13560, 1), "30k": (9420, 1), "20k": (6380, None), "Half-Marathon": (6735, None)},
    ),
    (
        15960,
        "2025-10-19T09:00:00",
        "Semi",
        "Run",
        1,
        [_course(21097.5, 5560, 178)],
        False,
        {"Half-Marathon": (5560, 1), "20k": (5268, 1), "15k": (3940, 1), "10 mile": (4225, 1)},
    ),
]
EFFORTS = [("400m", 400), ("1/2 mile", 804.7), ("1k", 1000), ("1 mile", 1609.3), ("2 mile", 3218.7),
           ("5k", 5000), ("10k", 10000), ("15k", 15000), ("10 mile", 16090), ("20k", 20000),
           ("Half-Marathon", 21097.5), ("30k", 30000), ("Marathon", 42195)]  # fmt: skip


def _trouver(activity_id: int) -> tuple:
    for a in ACTIVITES:
        if a[0] == activity_id:
            return a
    raise KeyError(activity_id)


@cache
def _flux(activity_id: int) -> dict:
    """Flux seconde par seconde : la vitesse rejoint la cible en quelques secondes, la FC en vingt."""
    a = _trouver(activity_id)
    rng = random.Random(activity_id)
    temps, dist, vit, fc = [], [], [], []
    v, h, d, t = a[5][0][1] * 0.9, 95.0, 0.0, 0
    for duree, cible, fc_cible in a[5]:
        for _ in range(duree):
            v += (cible - v) / 4
            h += (fc_cible - h) / 20
            vv = max(0.0, v * (1 + rng.gauss(0, 0.025)))
            d += vv
            temps.append(t)
            dist.append(round(d, 1))
            vit.append(round(vv, 3))
            fc.append(round(h + rng.gauss(0, 1.5)))
            t += 1
    pas = 3 if activity_id == 16007 else 1  # une montre en enregistrement intelligent : un point toutes les 3 s
    garder = list(range(0, len(temps), pas))
    return {k: [s[i] for i in garder] for k, s in (("time", temps), ("distance", dist),
                                                    ("velocity_smooth", vit), ("heartrate", fc))}  # fmt: skip


def _dates(debut_local: str, decalage_s: int = 0) -> dict:
    local = datetime.fromisoformat(debut_local) + timedelta(seconds=decalage_s)
    utc = local - timedelta(hours=1)  # Paris en hiver ; suffisant pour des données d'exemple
    return {"start_date": utc.isoformat() + "Z", "start_date_local": local.isoformat() + "Z"}


def _resume(a: tuple) -> dict:
    f = _flux(a[0])
    duree, distance = f["time"][-1] + 1, f["distance"][-1]
    course = a[3] == "Run"
    return {
        "resource_state": 2,
        "athlete": {"id": ATHLETE["id"], "resource_state": 1},
        "name": a[2],
        "distance": distance,
        "moving_time": duree,
        "elapsed_time": duree,
        "total_elevation_gain": 42.0 if "Côtes" in a[2] else 18.0,
        "type": a[3],
        "sport_type": a[3],
        "workout_type": a[4],
        "id": a[0],
        **_dates(a[1]),
        "timezone": "(GMT+01:00) Europe/Paris",
        "utc_offset": 3600.0,
        "trainer": False,
        "manual": False,
        "average_speed": round(distance / duree, 3),
        "max_speed": max(f["velocity_smooth"]),
        "has_heartrate": course,
        "average_heartrate": round(sum(f["heartrate"]) / len(f["heartrate"]), 1) if course else None,
        "max_heartrate": float(max(f["heartrate"])) if course else None,
        "pr_count": sum(1 for _, rank in a[7].values() if rank == 1),
    }


def _tours(a: tuple) -> list[dict]:
    """Tours manuels : un par morceau du plan ; sinon tours automatiques au kilomètre."""
    f = _flux(a[0])
    t, d, v, h = f["time"], f["distance"], f["velocity_smooth"], f["heartrate"]
    coupes, cumul = [], 0
    if a[6]:
        for duree, _, _ in a[5]:
            cumul += duree
            coupes.append(cumul)
    else:
        km = 1000
        for i, x in enumerate(d):
            if x >= km:
                coupes.append(t[i])
                km += 1000
        coupes.append(t[-1] + 1)
    tours, debut = [], 0
    for n, fin in enumerate(coupes):
        idx = [i for i, x in enumerate(t) if debut <= x < fin]
        if not idx:
            continue
        dist = d[idx[-1]] - (d[idx[0] - 1] if idx[0] else 0)
        tours.append({
            "id": a[0] * 100 + n, "resource_state": 2, "name": f"Lap {n + 1}",
            "activity": {"id": a[0], "resource_state": 1}, "athlete": {"id": ATHLETE["id"], "resource_state": 1},
            "elapsed_time": fin - debut, "moving_time": fin - debut, **_dates(a[1], debut),
            "distance": round(dist, 1), "start_index": idx[0], "end_index": idx[-1],
            "total_elevation_gain": 1.0, "average_speed": round(dist / (fin - debut), 3),
            "max_speed": max(v[i] for i in idx), "average_heartrate": round(sum(h[i] for i in idx) / len(idx), 1),
            "max_heartrate": float(max(h[i] for i in idx)), "lap_index": n + 1, "split": n + 1, "pace_zone": 0,
        })  # fmt: skip
        debut = fin
    return tours


def _meilleurs_efforts(a: tuple) -> list[dict]:
    """Records explicites du plan ; les autres distances sont mesurées sur le flux, sans rang."""
    f = _flux(a[0])
    total = f["distance"][-1]
    efforts = []
    for n, (nom, metres) in enumerate(EFFORTS):
        if nom in a[7]:
            temps, rang = a[7][nom]
        elif metres > total * 0.98:  # le flux bruité peut finir quelques mètres avant la distance ronde
            continue
        else:
            temps = round(metres / max(f["velocity_smooth"][len(f["velocity_smooth"]) // 2], 1) * 0.97)
            rang = None
        efforts.append({
            "id": a[0] * 100 + 50 + n, "resource_state": 2, "name": nom,
            "activity": {"id": a[0], "resource_state": 2}, "athlete": {"id": ATHLETE["id"], "resource_state": 1},
            "elapsed_time": temps, "moving_time": temps, **_dates(a[1]), "distance": metres,
            "start_index": 0, "end_index": 0, "pr_rank": rang, "achievements": [],
        })  # fmt: skip
    return efforts


def jeton() -> dict:
    """Réponse de POST /oauth/token (échange du code comme rafraîchissement)."""
    return {
        "token_type": "Bearer",
        "expires_at": int(time.time()) + 6 * 3600,
        "expires_in": 6 * 3600,
        "refresh_token": "faux-refresh",
        "access_token": "faux-access",
        "athlete": ATHLETE,
    }


def get(path: str, params: dict) -> dict | list:
    if path == "/athlete/activities":
        page, par_page = int(params.get("page", 1)), int(params.get("per_page", 30))
        return [_resume(a) for a in ACTIVITES[(page - 1) * par_page : page * par_page]]
    morceaux = path.strip("/").split("/")
    a = _trouver(int(morceaux[1]))
    if len(morceaux) == 3 and morceaux[2] == "streams":
        f = _flux(a[0])
        moving = [v > 0.5 for v in f["velocity_smooth"]]
        series = {**f, "moving": moving}
        return {k: {"data": v, "series_type": "distance", "original_size": len(v), "resolution": "high"}
                for k, v in series.items()}  # fmt: skip
    return _detail(a[0])


@cache
def _detail(activity_id: int) -> dict:
    a = _trouver(activity_id)
    detail = _resume(a) | {"resource_state": 3, "description": "", "device_name": "Coros PACE 3"}
    if a[3] != "Run":
        return detail
    return detail | {"laps": _tours(a), "best_efforts": _meilleurs_efforts(a)}
