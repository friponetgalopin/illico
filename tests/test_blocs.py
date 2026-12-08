"""Découpage des séances : flux synthétiques exacts, puis séances bruitées du faux Strava."""

from app import blocs, strava_faux


def _flux(morceaux, pas=1):
    """morceaux = [(secondes, allure « m:ss »)] → flux Strava (un point toutes les `pas` secondes)."""
    temps, vitesse, distance, d, t = [], [], [], 0.0, 0
    for duree, allure in morceaux:
        m, s = allure.split(":")
        v = 1000 / (int(m) * 60 + int(s))
        for _ in range(duree):
            d += v
            if t % pas == 0:
                temps.append(t)
                vitesse.append(v)
                distance.append(d)
            t += 1
    return {"time": {"data": temps}, "velocity_smooth": {"data": vitesse}, "distance": {"data": distance}}


def test_trente_trente():
    plan = [(900, "6:00")] + [(30, "3:30"), (30, "6:30")] * 10 + [(600, "6:15")]
    resume = blocs.resumer(blocs.decouper(None, _flux(plan)))
    assert resume.startswith("15 min à 6:00 ; 10 × (30 s à 3:3")
    assert resume.endswith("10 min à 6:16")  # la dernière récup de 30 s rejoint le retour au calme


def test_seuil_avec_points_espaces():
    plan = [(900, "6:00")] + [(480, "4:15"), (120, "6:40")] * 3 + [(600, "6:10")]
    resume = blocs.resumer(blocs.decouper(None, _flux(plan, pas=3)))
    assert "3 × (8 min à 4:1" in resume and "/ 2 min à 6:" in resume


def test_footing_continu():
    decoupage = blocs.decouper(None, _flux([(3600, "6:15")]))
    assert len(decoupage) == 1 and decoupage[0].nature == "lent"


def test_tours_automatiques_ignores():
    laps = [{"distance": 1000.0, "average_speed": 2.7, "elapsed_time": 370} for _ in range(5)]
    plan = [(900, "6:00")] + [(30, "3:30"), (30, "6:30")] * 5 + [(300, "6:15")]
    decoupage = blocs.decouper(laps, _flux(plan))
    assert decoupage[0].source == "flux" and any(b.nature == "rapide" for b in decoupage)


def test_seances_du_faux_strava():
    def resume(activity_id):
        d = strava_faux.get(f"/activities/{activity_id}", {})
        return blocs.resumer(blocs.decouper(d["laps"], strava_faux.get(f"/activities/{activity_id}/streams", {})))

    assert "10 × (400 m à" in resume(16001)  # tours manuels
    assert "8 × (45 s à" in resume(15999)  # récup marchée plus lente que l'échauffement
    assert resume(16004).count("10 × (30 s à") == 2


def test_formats():
    assert blocs.allure(1000 / 255) == "4:15"
    assert blocs.duree_txt(30) == "30 s"
    assert blocs.duree_txt(150) == "2 min 30"
    assert blocs.duree_txt(4500) == "1 h 15"
