# TODO

Tailles (charge estimée, temps de travail effectif) :
**XS** < 1 h · **S** ≈ une demi-journée · **M** ≈ une journée · **L** 2 à 3 jours · **XL** plus de 3 jours (à découper).

Une ligne par tâche : `- [ ] [S] Verbe + objet — précision (origine : REVIEW 2026-12-11, raccourci, idée…)`.
Cocher quand c'est fait **et** en ligne. Dans chaque rubrique, du plus urgent au moins urgent.

## Bugs

- [x] [XS] Réexporter avatar.riv sans le filigrane Rive (carré gris « R » puis noir au chargement) (origine : retour du 2026-12-08)

## Prototype en cours (jusqu'au critère « Fini quand » de PITCH.md)

- [ ] [S] Remplir PITCH.md (initialisation faite)
- [x] [S] Verrou par code d'accès
- [x] [M] Schéma de base : athlète, activités, blocs, records, demandes, séances proposées, quota préparé
- [x] [L] Contexte d'entraînement : PR, 10 dernières séances, découpage en blocs du flux de vitesse
- [x] [M] Faux Strava (mêmes formats que l'API) + doc docs/STRAVA.md
- [x] [M] Agent OpenRouter : sortie au format imposé (JSON schema), contexte + 3 séances
- [x] [L] Écran dialogue : avatar Rive, bulle qui s'écrit, formulaires dans les bulles
- [x] [XS] Poser ONETAPCOACH_OPENROUTER_KEY dans /home/onetapcoach/env sur le VPS (sans elle, Coach répond par une erreur)
- [ ] [S] Brancher le vrai Strava (docs/STRAVA.md) et vérifier les formats réels contre le faux
- [ ] [XS] Vérifier l'adresse de l'hébergeur dans les mentions légales

## Améliorations

- [ ] [S] Corriger un record à la main en attendant la fin du parcours de l'historique (proposé, pas fait)
- [x] [S] Bouton « C'est parti » et petit mot de départ (rien n'est enregistré : Strava seul fait foi)
- [ ] [S] Vérifier que duree_min = somme des étapes (le modèle se trompe parfois : 85 min annoncées pour 65)
- [ ] [S] Bouton officiel « Connect with Strava » et mention « Powered by Strava » (exigés avant la revue Strava)
- [ ] [M] Écran « quota atteint » et abonnement (app/quota.py prêt, ACTIF = False)
- [ ] [S] Découpage par paliers pour les sorties progressives, si elles sont mal décrites au modèle

## Pistes long terme
