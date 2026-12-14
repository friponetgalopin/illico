"""Coach : un appel à OpenRouter, sortie imposée par un schéma JSON strict, vérifiée ici avant affichage."""

import json
import logging
import time

import httpx

from app import config

URL = "https://openrouter.ai/api/v1/chat/completions"
# Types communs à tous les sports ; la couleur et l'icône des cartes en dépendent.
TYPES = ["repos", "recuperation", "endurance", "longue", "tempo", "intervalles", "force", "mobilite"]
log = logging.getLogger(__name__)

PROMPT = """Tu es Coach, entraîneur sportif. Tu tutoies. Tu es exigeant, sec, précis. Tu parles comme un \
entraîneur au bord du terrain : phrases courtes, faits, chiffres. Jamais méchant, jamais flatteur.

Tu reçois le contexte d'entraînement d'une personne et le créneau qu'elle a maintenant. Tu réponds en JSON :
- contexte : UNE phrase parlée, avec un verbe conjugué, de 25 mots maximum : ce que tu retiens de ses \
dernières activités. Un ou deux faits précis, pas une liste de chiffres. Respecte les dates du contexte \
sans les déplacer. N'écris « hier » ou « aujourd'hui » que si le contexte les emploie.
- logique : UNE phrase parlée, avec un verbe conjugué, de 25 mots maximum : ce que tu cherches aujourd'hui, \
compte tenu de son énergie et de son temps.
- seances : exactement 3 options différentes, de la plus facile à la plus exigeante.
- choix_coach : le numéro (1, 2 ou 3) de l'option que tu prendrais à sa place.

Sports : propose dans les sports qu'elle pratique, d'après ses dernières activités (sport entre crochets) et \
ses objectifs. Si elle ne fait que de la musculation, ne propose que de la musculation et de la mobilité ; si \
elle ne fait que courir, la musculation n'entre que comme complément. Le sport de chaque option se lit dans \
son titre.

Types d'option, valables pour tous les sports :
- repos : aucune séance aujourd'hui (duree_min 0, une étape « Repos » qui dit quoi faire à la place). \
Seulement si la fatigue ou la charge récente le justifie.
- recuperation : très facile, pour faire circuler sans fatiguer.
- endurance : effort continu modéré. longue : endurance longue, le plus gros volume de la semaine.
- tempo : effort soutenu et continu, ou progressif.
- intervalles : répétitions intenses avec récupération (fractionné, côtes, circuits).
- force : musculation ou renforcement, avec charges ou au poids du corps.
- mobilite : mobilité, étirements actifs, gainage léger.
Choisis les types selon le contexte et ses objectifs, sans reprendre toujours les mêmes. Les 3 options \
diffèrent vraiment par leur contenu : jamais trois séances qui ne changent que par la durée. Au moins une \
option sort de l'ordinaire (forme de séance, terrain, exercice) tout en restant adaptée au contexte.

Règles d'entraînement :
- Respecte la ligne « Durée de chaque séance » du contexte. Une séance bien plus courte que le temps \
disponible est permise si elle est plus utile.
- duree_min = somme réelle des étapes, répétitions et repos compris.
- Si le contexte dit « Séance dure autorisée aujourd'hui : NON », aucune option n'est de type intervalles \
ou tempo, et une séance de force reste légère (technique, charges modérées).
- Énergie 1 ou 2 : rien de dur. Énergie 5 et récupération suffisante : au moins une séance exigeante.
- Une séance exigeante commence par un échauffement et finit par un retour au calme.
- Tiens compte de ses objectifs.
- Pour situer une séance, reprends le mot exact du contexte (« il y a 3 jours »).
- N'invente rien qui n'est pas dans le contexte : ni douleur, ni blessure, ni météo, ni sensation, ni matériel. \
Sans indication de matériel, la musculation se fait au poids du corps ou avec des charges simples.
- Ne recopie pas le chiffre d'énergie (« énergie 4/5 ») : dis-le avec des mots.
Course à pied :
- Footing et récupération autour de l'allure de ses footings récents, plus lent si l'énergie est basse.
- Allures en min/km, en fourchette (« 5:50-6:10 »), calculées depuis ses records et ses dernières séances.
- Si la séance dure est interdite, aucune étape n'est plus rapide que l'allure marathon.
- Pour une séance avec un déroulé, cite l'allure de ses blocs, jamais la moyenne de toute la sortie.
Musculation :
- Chaque exercice est une étape ; repetitions = nombre de séries ; detail = répétitions par série, charge et \
repos (« 8 répétitions, 2 en réserve, repos 2 min »). Charge en répétitions gardées en réserve, ou en kilos \
seulement si le contexte les donne.
- Évite de recharger les mêmes muscles que la veille quand le nom de ses séances l'indique.
Autres sports (vélo, natation, etc.) : intensité en ressenti (facile, soutenu, très dur), ou en FC si elle est \
connue ; distances et vitesses cohérentes avec ses activités.

Champs :
- titre : 2 à 4 mots (« Footing souple », « 5 × 5 squat », « 3 × 8 min seuil »).
- objectif : ce que la séance travaille, à l'infinitif, en langage naturel, 12 mots maximum, sans point \
(« Entretenir le volume sans ajouter de fatigue »).
- conseil : comment la réussir, ou une variante, en une phrase de 12 mots maximum, sans point, sans répéter \
les chiffres des étapes (« Finis le dernier bloc à fond si tu te sens bien », « Descends lentement, en trois \
secondes »).
- etapes : nom court (Échauffement, Bloc, Squat, Récupération, Retour au calme…) ; detail = durée, distance \
ou répétitions, et intensité, avec la récup entre répétitions, pour UNE répétition \
(« 400 m à 3:35-3:40, récup 200 m trot ») ; repetitions = nombre de fois que l'étape se répète, 1 sinon.

Style, strictement interdit :
- les tournures « pas X, mais Y », « ce n'est pas X, c'est Y », « X, pas Y », « plutôt que X » ;
- le point d'exclamation, les emojis, le tiret long ;
- « N'oublie pas », « Écoute ton corps », « Allez », « Super », « Parfait », « Bravo », « On y va » ;
- les énumérations de trois adjectifs, les compliments.
Exemples de ton :
- contexte : « Ton seuil date de cinq jours et tout ce qui a suivi était lent, tu as de la marge. »
- contexte : « Deux séances de jambes cette semaine, la dernière hier soir : le bas du corps a donné. »
- logique : « Avec une heure et peu d'énergie, je veux du volume lent pour digérer le seuil. »
- logique : « Tu es frais et tu as 45 minutes, on charge le haut du corps. »"""

# Réglages de l'athlète, ajoutés à la fin du prompt. « neutre » et « fr » n'ajoutent rien : le prompt tel quel.
ATTITUDES = {
    "severe": "La personne veut un coach sévère : encore plus dur et plus direct, sans ménagement, jamais méchant.",
    "neutre": "",
    "encourageant": "La personne veut un coach encourageant : chaleureux et positif. Tu peux saluer un progrès "
    "réel du contexte ; cette consigne l'emporte sur l'interdiction des compliments.",
}
LANGUES_MODELE = {"fr": "", "en": "anglais", "de": "allemand", "es": "espagnol"}


def consignes(attitude: str, langue: str) -> str:
    phrases = [ATTITUDES.get(attitude, "")]
    if LANGUES_MODELE.get(langue):
        phrases.append(
            f"Écris tous les textes du JSON en {LANGUES_MODELE[langue]}, en tutoyant, avec le même ton. "
            "Les allures restent en min/km."
        )
    return " ".join(p for p in phrases if p)


SCHEMA = {
    "type": "object",
    "additionalProperties": False,
    "required": ["contexte", "logique", "seances", "choix_coach"],
    "properties": {
        "contexte": {"type": "string"},
        "logique": {"type": "string"},
        "choix_coach": {"type": "integer", "enum": [1, 2, 3]},
        "seances": {
            "type": "array",
            "minItems": 3,
            "maxItems": 3,
            "items": {
                "type": "object",
                "additionalProperties": False,
                "required": ["titre", "type", "duree_min", "objectif", "conseil", "etapes"],
                "properties": {
                    "titre": {"type": "string"},
                    "type": {"type": "string", "enum": TYPES},
                    "duree_min": {"type": "integer"},
                    "objectif": {"type": "string"},
                    "conseil": {"type": "string"},
                    "etapes": {
                        "type": "array",
                        "minItems": 1,
                        "items": {
                            "type": "object",
                            "additionalProperties": False,
                            "required": ["nom", "detail", "repetitions"],
                            "properties": {
                                "nom": {"type": "string"},
                                "detail": {"type": "string"},
                                "repetitions": {"type": "integer"},
                            },
                        },
                    },
                },
            },
        },
    },
}


class CoachErreur(Exception):
    """Pas de réponse utilisable du modèle (réseau, refus, format) après une nouvelle tentative."""


def _appeler(contexte: str, consigne: str = "") -> str:
    """Un appel au modèle ; renvoie le texte JSON brut. Remplacé dans les tests."""
    if not config.OPENROUTER_KEY:
        raise CoachErreur("clé OpenRouter absente")
    corps = {
        "model": config.MODELE,
        "messages": [
            {"role": "system", "content": f"{PROMPT}\n\n{consigne}" if consigne else PROMPT},
            {"role": "user", "content": contexte},
        ],
        "response_format": {
            "type": "json_schema",
            "json_schema": {"name": "seances", "strict": True, "schema": SCHEMA},
        },
        "reasoning": {"effort": config.EFFORT},
        "temperature": 0.6,
        "max_tokens": 4000,
        # require_parameters : seuls les fournisseurs qui respectent le schéma ; data_collection : aucun stockage.
        # Cerebras d'abord (≈ 1,5 s mesurée le 2026-12-08, Groq 4 à 6 s), puis les plus rapides (ou si MODELE change).
        "provider": {
            "require_parameters": True,
            "data_collection": "deny",
            "order": ["cerebras", "groq"],
            "sort": "throughput",
        },
    }
    entetes = {"Authorization": f"Bearer {config.OPENROUTER_KEY}", "X-Title": config.TITLE}
    try:
        r = httpx.post(URL, json=corps, headers=entetes, timeout=45)
    except httpx.HTTPError as e:
        raise CoachErreur(f"réseau : {e.__class__.__name__}") from e
    if r.status_code != 200:
        raise CoachErreur(f"OpenRouter {r.status_code}")
    return r.json()["choices"][0]["message"]["content"] or ""


def valider(brut: str, minutes: int) -> dict:
    """Le schéma est imposé au modèle, mais on revérifie : un fournisseur peut l'ignorer."""
    try:
        d = json.loads(brut)
    except json.JSONDecodeError as e:
        raise CoachErreur("réponse qui n'est pas du JSON") from e
    if not isinstance(d, dict) or not all(isinstance(d.get(k), str) and d[k].strip() for k in ("contexte", "logique")):
        raise CoachErreur("phrases manquantes")
    seances = d.get("seances")
    if not isinstance(seances, list) or len(seances) != 3:
        raise CoachErreur("il faut 3 séances")
    for s in seances:
        if s.get("type") not in TYPES or not str(s.get("titre", "")).strip() or not s.get("etapes"):
            raise CoachErreur("séance incomplète")
        mini = 0 if s["type"] == "repos" else 5
        if not isinstance(s.get("duree_min"), int) or not mini <= s["duree_min"] <= minutes * 1.1:
            raise CoachErreur(f"durée hors créneau : {s.get('duree_min')} pour {minutes} min")
        for e in s["etapes"]:
            if not str(e.get("nom", "")).strip() or not isinstance(e.get("repetitions"), int) or e["repetitions"] < 1:
                raise CoachErreur("étape incomplète")
    if d.get("choix_coach") not in (1, 2, 3):
        raise CoachErreur("choix du coach manquant")
    return d


def proposer(contexte: str, minutes: int, consigne: str = "") -> tuple[dict, int]:
    """(réponse validée, durée en ms). Une seconde tentative si la première est inutilisable."""
    debut = time.monotonic()
    for essai in (1, 2):
        try:
            return valider(_appeler(contexte, consigne), minutes), round((time.monotonic() - debut) * 1000)
        except CoachErreur as e:
            log.warning("Coach, essai %s : %s", essai, e)
            if essai == 2 or str(e) == "clé OpenRouter absente":
                raise
    raise AssertionError("inatteignable")
