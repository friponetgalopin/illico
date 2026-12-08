"""Découpage d'une séance en blocs d'allure, puis résumé en une ligne lisible par le modèle.

Tours de la montre s'ils ont été pris à la main (ou par une séance programmée), sinon le flux de vitesse :
lissage, seuil sous l'allure la plus rapide (lent / rapide), fusion des morceaux trop courts,
regroupement des répétitions.
"""

from bisect import bisect_left
from dataclasses import dataclass
from statistics import mean

ARRET = 0.8  # m/s : en dessous, l'athlète est arrêté
MIN_BLOC = 10  # s : un morceau plus court est du bruit GPS, absorbé par son voisin
ECART_MIN = 1.12  # rapport vitesse rapide / lente sous lequel la séance est continue
HYSTERESIS = 0.04  # marge autour du seuil pour ne pas basculer sur une oscillation
TOURS_AUTO = (1000, 1609.34)  # tours automatiques au km ou au mile : sans information sur la séance
DISTANCES_RONDES = (100, 150, 200, 300, 400, 500, 600, 800, 1000, 1200, 1500, 1600, 2000, 3000, 5000)


@dataclass
class Bloc:
    debut_s: int
    duree_s: int
    distance_m: float
    vitesse_moy: float
    fc_moy: float | None
    nature: str  # lent | rapide | arret
    source: str  # tours | flux


def decouper(laps: list[dict] | None, streams: dict | None) -> list[Bloc]:
    if laps and _tours_manuels(laps):
        return _depuis_tours(laps)
    if streams and streams.get("velocity_smooth") and streams.get("time"):
        return _depuis_flux(streams)
    return []


# ——— tours de la montre ———


def _tours_manuels(laps: list[dict]) -> bool:
    if len(laps) < 3:
        return False
    pleins = laps[:-1]  # le dernier tour est un reste
    auto = all(any(abs(lap["distance"] - d) < d * 0.02 for d in TOURS_AUTO) for lap in pleins)
    return not auto


def _depuis_tours(laps: list[dict]) -> list[Bloc]:
    vitesses = [lap["average_speed"] for lap in laps if lap["average_speed"] >= ARRET]
    lent, rapide = min(vitesses), max(vitesses)
    seuil = (lent + rapide) / 2 if rapide / lent >= ECART_MIN else None
    blocs, debut = [], 0
    for lap in laps:
        v = lap["average_speed"]
        nature = "arret" if v < ARRET else "rapide" if seuil and v >= seuil else "lent"
        duree = lap["elapsed_time"]
        blocs.append(Bloc(debut, duree, lap["distance"], v, lap.get("average_heartrate"), nature, "tours"))
        debut += duree
    return _regrouper_voisins(blocs)


# ——— flux de vitesse ———


def _par_seconde(temps: list[int], valeurs: list[float]) -> list[float]:
    """Strava espace parfois les points (enregistrement intelligent) : on ramène à un point par seconde."""
    out, j = [], 0
    for t in range(temps[-1] + 1):
        while j + 1 < len(temps) and temps[j + 1] <= t:
            j += 1
        if j + 1 < len(temps) and temps[j + 1] > temps[j]:
            a = (t - temps[j]) / (temps[j + 1] - temps[j])
            out.append(valeurs[j] + a * (valeurs[j + 1] - valeurs[j]))
        else:
            out.append(valeurs[j])
    return out


def _lisser(v: list[float], fenetre: int = 5) -> list[float]:
    demi, cumul = fenetre // 2, [0.0]
    for x in v:
        cumul.append(cumul[-1] + x)
    out = []
    for i in range(len(v)):
        a, b = max(0, i - demi), min(len(v), i + demi + 1)
        out.append((cumul[b] - cumul[a]) / (b - a))
    return out


def _seuil_rapide(v: list[float]) -> float | None:
    """Seuil entre l'allure la plus rapide et la suivante, ou None si la séance est continue.

    Trois groupes (k-moyennes) plutôt que deux : une récup marchée est plus lente que l'échauffement, et avec deux
    groupes l'échauffement passerait du côté « rapide ».
    """
    pts = sorted(x for x in v if x >= ARRET)
    if len(pts) < 60:
        return None
    cumul = [0.0]
    for x in pts:
        cumul.append(cumul[-1] + x)
    centres = [pts[len(pts) // 10], pts[len(pts) // 2], pts[len(pts) * 9 // 10]]
    for _ in range(30):
        # points triés : les trois groupes sont des tranches, bornées à mi-chemin entre deux centres
        a = bisect_left(pts, (centres[0] + centres[1]) / 2)
        b = bisect_left(pts, (centres[1] + centres[2]) / 2)
        tranches = ((0, a), (a, b), (b, len(pts)))
        centres = [(cumul[j] - cumul[i]) / (j - i) if j > i else c for (i, j), c in zip(tranches, centres, strict=True)]
    rapide, suivant = centres[2], centres[1]
    return (rapide + suivant) / 2 if rapide / suivant >= ECART_MIN else None


def _etiqueter(v: list[float]) -> list[str]:
    seuil = _seuil_rapide(v)
    etat, out = "lent", []
    for x in v:
        if x < ARRET:
            out.append("arret")
            continue
        if seuil and x > seuil * (1 + HYSTERESIS):
            etat = "rapide"
        elif not seuil or x < seuil * (1 - HYSTERESIS):
            etat = "lent"
        out.append(etat)
    return out


def _morceaux(etiquettes: list[str]) -> list[list]:
    """[[nature, debut, fin], …] ; les morceaux de moins de MIN_BLOC secondes rejoignent leur plus long voisin."""
    morceaux = []
    for i, e in enumerate(etiquettes):
        if morceaux and morceaux[-1][0] == e:
            morceaux[-1][2] = i + 1
        else:
            morceaux.append([e, i, i + 1])
    while len(morceaux) > 1:
        k = min(range(len(morceaux)), key=lambda i: morceaux[i][2] - morceaux[i][1])
        if morceaux[k][2] - morceaux[k][1] >= MIN_BLOC:
            break
        voisins = [i for i in (k - 1, k + 1) if 0 <= i < len(morceaux)]
        cible = max(voisins, key=lambda i: morceaux[i][2] - morceaux[i][1])
        morceaux[cible][1] = min(morceaux[cible][1], morceaux[k][1])
        morceaux[cible][2] = max(morceaux[cible][2], morceaux[k][2])
        del morceaux[k]
        fusion = [morceaux[0]]
        for m in morceaux[1:]:
            if m[0] == fusion[-1][0]:
                fusion[-1][2] = m[2]
            else:
                fusion.append(m)
        morceaux = fusion
    return morceaux


def _depuis_flux(streams: dict) -> list[Bloc]:
    temps = streams["time"]["data"]
    v = _lisser(_par_seconde(temps, streams["velocity_smooth"]["data"]))
    fc = _par_seconde(temps, streams["heartrate"]["data"]) if streams.get("heartrate") else None
    dist = _par_seconde(temps, streams["distance"]["data"]) if streams.get("distance") else None
    blocs = []
    for nature, a, b in _morceaux(_etiqueter(v)):
        d = dist[b - 1] - dist[a] if dist else sum(v[a:b])
        duree = b - a
        fc_moy = mean(fc[a:b]) if fc else None
        blocs.append(Bloc(a, duree, d, d / duree if duree else 0, fc_moy, nature, "flux"))
    return blocs


def _regrouper_voisins(blocs: list[Bloc]) -> list[Bloc]:
    """Deux blocs voisins de même nature n'en font qu'un (ex. échauffement pris en deux tours)."""
    out: list[Bloc] = []
    for b in blocs:
        if out and out[-1].nature == b.nature:
            p = out[-1]
            duree, dist = p.duree_s + b.duree_s, p.distance_m + b.distance_m
            fc = (p.fc_moy * p.duree_s + b.fc_moy * b.duree_s) / duree if p.fc_moy and b.fc_moy else None
            out[-1] = Bloc(p.debut_s, duree, dist, dist / duree, fc, p.nature, p.source)
        else:
            out.append(b)
    return out


# ——— résumé lisible ———


def allure(vitesse: float) -> str:
    """m/s → « 4:15 » (min/km)."""
    s = round(1000 / vitesse) if vitesse > 0 else 0
    return f"{s // 60}:{s % 60:02d}"


def duree_txt(s: float) -> str:
    s = round(s)
    if s < 90:
        return f"{round(s / 5) * 5} s"
    if s < 600:
        q = round(s / 15) * 15
        return f"{q // 60} min" + (f" {q % 60:02d}" if q % 60 else "")
    if s < 3600:
        return f"{round(s / 60)} min"
    m = round(s / 60)
    return f"{m // 60} h {m % 60:02d}"


def _semblables(a: Bloc, b: Bloc, tolerance: float) -> bool:
    return abs(a.duree_s - b.duree_s) <= tolerance * max(a.duree_s, b.duree_s)


def _mesure(blocs: list[Bloc]) -> str:
    """Durée moyenne, ou distance ronde si les blocs viennent des tours et tombent juste."""
    d = mean(b.distance_m for b in blocs)
    if blocs[0].source == "tours":
        for r in DISTANCES_RONDES:
            if abs(d - r) <= r * 0.04:
                return f"{r} m" if r < 1000 else f"{r / 1000:g} km"
    return duree_txt(mean(b.duree_s for b in blocs))


def _decrire(blocs: list[Bloc]) -> str:
    if blocs[0].nature == "arret":
        return f"arrêt {duree_txt(sum(b.duree_s for b in blocs))}"
    vitesse = sum(b.distance_m for b in blocs) / sum(b.duree_s for b in blocs)
    fcs = [b.fc_moy for b in blocs if b.fc_moy]
    return f"{_mesure(blocs)} à {allure(vitesse)}" + (f" (FC {round(mean(fcs))})" if fcs else "")


def resumer(blocs: list[Bloc]) -> str:
    """« 15 min à 6:02 (FC 139) ; 3 × (8 min à 4:15 (FC 176) / 2 min à 6:40) ; 10 min à 6:10 »."""
    parties, i = [], 0
    while i < len(blocs):
        b = blocs[i]
        reps, recups, j = [b], [], i + 1
        while b.nature == "rapide" and j + 1 < len(blocs):
            recup, suivant = blocs[j], blocs[j + 1]
            if recup.nature == "rapide" or suivant.nature != "rapide" or not _semblables(suivant, b, 0.25):
                break
            if recups and not _semblables(recup, recups[0], 0.4):
                break
            recups.append(recup)
            reps.append(suivant)
            j += 2
        if len(reps) >= 2:
            parties.append(f"{len(reps)} × ({_decrire(reps)} / {_decrire(recups)})")
            i = j
        else:
            parties.append(_decrire([b]))
            i += 1
    return " ; ".join(parties)
