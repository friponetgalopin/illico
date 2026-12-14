# TODO

Tailles (charge estimée, temps de travail effectif) :
**XS** < 1 h · **S** ≈ une demi-journée · **M** ≈ une journée · **L** 2 à 3 jours · **XL** plus de 3 jours (à découper).

Une ligne par tâche : `- [ ] [S] Verbe + objet — précision (origine : REVIEW 2026-12-11, raccourci, idée…)`.
Cocher quand c'est fait **et** en ligne. Dans chaque rubrique, du plus urgent au moins urgent.

## Bugs

- [ ] [XS] Console : « Undefined variable: peutInstaller / sansInstaller » pendant le parcours (Alpine évalue
  les x-show de la bulle d'installation hors de son composant, sans effet visible) (noté le 2026-12-11)

- [x] [XS] Réexporter avatar.riv sans le filigrane Rive (carré gris « R » puis noir au chargement) (origine : retour du 2026-12-08)

## Prototype en cours (jusqu'au critère « Fini quand » de PITCH.md)

- [ ] [S] Remplir PITCH.md (initialisation faite)
- [x] [S] Verrou par code d'accès
- [x] [M] Schéma de base : athlète, activités, blocs, records, demandes, séances proposées, quota préparé
- [x] [L] Contexte d'entraînement : PR, 10 dernières séances, découpage en blocs du flux de vitesse
- [x] [M] Faux Strava (mêmes formats que l'API) + doc docs/STRAVA.md
- [x] [M] Agent OpenRouter : sortie au format imposé (JSON schema), contexte + 3 séances
- [x] [L] Écran dialogue : avatar Rive, bulle qui s'écrit, formulaires dans les bulles
- [x] [XS] Poser ILLICO_OPENROUTER_KEY dans /home/illico/env sur le VPS (sans elle, Coach répond par une erreur)
- [ ] [S] Brancher le vrai Strava (docs/STRAVA.md) et vérifier les formats réels contre le faux
- [ ] [XS] Vérifier l'adresse de l'hébergeur dans les mentions légales

## Améliorations

- [ ] [S] Corriger un record à la main en attendant la fin du parcours de l'historique (proposé, pas fait)
- [x] [S] Bouton « C'est parti » et petit mot de départ (rien n'est enregistré : Strava seul fait foi)
- [ ] [S] Vérifier que duree_min = somme des étapes (le modèle se trompe parfois : 85 min annoncées pour 65)
- [ ] [S] Bouton officiel « Connect with Strava » et mention « Powered by Strava » (exigés avant la revue Strava)
- [ ] [M] Écran « quota atteint » et abonnement (app/quota.py prêt, ACTIF = False)
- [ ] [S] Découpage par paliers pour les sorties progressives, si elles sont mal décrites au modèle

## Lancement : Coach arrive après le premier message (mesuré le 2026-12-11, rien de fait)

En 4G simulée, sans cache : première bulle à 1,3 s, Coach à ~4 s. Les fichiers Rive se chargent l'un après l'autre :
rive.js (720 Ko) → après tout le reste, rive.wasm (2,6 Mo, ~1,1 Mo compressé) → seulement ensuite avatar.riv (7 Ko).

- [x] [S] Attendre Coach avant la première bulle : le dialogue démarre à l'événement « Coach prêt » (onLoad de Rive),
  ou au bout de 1,5 s au plus pour ne jamais bloquer (idée)
- [x] [XS] Charger en parallèle : `<link rel="preload">` de rive.wasm et avatar.riv dans le `<head>` des pages avec
  Coach ; le wasm partirait à ~0,15 s au lieu de 1,3 s (idée)
- [ ] [S] Moteur plus léger : `@rive-app/canvas-lite` (écarté pour l'instant : de mémoire, rendu flou et dégradés
  cassés) au lieu de `@rive-app/webgl2` (rendu Canvas 2D, suffisant pour
  un petit avatar) ; vérifier d'abord que le .riv n'utilise ni texte Rive, ni audio, ni layout, et que le data
  binding (IsTalking, triggerClick) y fonctionne (idée)
- [x] [S] Image de Coach affichée tout de suite (SVG ou PNG du premier état), remplacée par l'animation au onLoad,
  sans saut : même cadre, même position (idée, recoupe « Afficher quelque chose dès l'ouverture » ci-dessous)

## SEO et premier affichage (noté le 2026-12-10, rien de fait)

- [ ] [S] Afficher quelque chose dès l'ouverture (Lighthouse : FCP, LCP) — aujourd'hui la 1ʳᵉ bulle est dans le
  HTML mais invisible jusqu'à ce que app.js et Alpine tapent le texte, et Coach attend le wasm Rive (~1 Mo) :
  servir la 1ʳᵉ phrase déjà visible (la frappe repart dessus), et poser la tête de Coach en PNG (icône existante)
  à la place du canvas jusqu'au chargement de Rive (idée)
- [ ] [XS] Vraie meta description + Open Graph (titre, phrase, image = tête de Coach) pour les partages de lien (idée)
- [ ] [S] Page publique indexable : tout est derrière le code d'accès, un robot ne voit que /code. Le jour de
  l'ouverture : une page d'accueil lisible sans compte, `robots.txt`, `sitemap.xml` ; d'ici là `noindex` (idée)
- [ ] [XS] Mesurer : Lighthouse mobile sur /code et / avec un cookie d'accès, noter les scores ici (idée)

## Pistes long terme

- [x] [L] Traduire l'interface et les réponses du coach (fr, en, de, es) : catalogue `app/traductions.py`,
  langue du navigateur par défaut, changeable dans Réglages, demandée au modèle dans le prompt
- [ ] [S] Faire relire les traductions en, de, es par quelqu'un dont c'est la langue (noms d'énergie surtout) (idée)
- [ ] [XS] PITCH.md parle encore de course à pied seulement ; l'app couvre tous les sports depuis le 2026-12-14
  (à reprendre ensemble, pas modifié)

### Hevy pour la muscu (évalué le 2026-12-10, rien de fait)

API publique `api.hevyapp.com` : lire les séances (avec un flux des changements depuis une date), créer des
séances et des routines. Pas d'OAuth : chaque personne doit avoir Hevy Pro, créer une clé dans hevy.com
(Settings → Developer) et la coller chez nous. Même question que pour les montres : une deuxième source à côté de
Strava (les séances Hevy peuvent déjà remonter sur Strava en « WeightTraining »).

- [x] [S] Lire les séances de muscu depuis Strava (sport_type WeightTraining) pour que le coach en tienne compte,
  sans nouvel accès (fait avec le passage à tous les sports)
- [ ] [M] Envoyer une séance de renfo proposée par le coach comme routine Hevy (clé personnelle à stocker
  chiffrée, Pro obligatoire) (idée)

### Montres : lire et envoyer les séances (évalué le 2026-12-10, rien de fait)

À discuter d'abord : aujourd'hui Strava est l'unique source de ce qui a été fait. Lire une montre en direct en
ferait une deuxième. L'envoi vers la montre, lui, ne touche pas à cette règle.

| Marque | Lire les sorties | Envoyer une séance structurée | Accès |
|---|---|---|---|
| Garmin | oui (Activity API) | oui (Training API → calendrier Connect → montre) | programme pro gratuit, sur dossier (société, site, politique de confidentialité) ; fermé une partie de 2026, peut-être rouvert : vérifier le portail |
| Coros | oui | oui (course, vélo, natation, renfo) | Partner API sur dossier, doc privée ; accès libre via MCP mais sans envoi |
| Polar | oui (AccessLink, 30 derniers jours) | non trouvé | ouvert |
| Suunto | oui (partenaire) | envoi de sorties FIT terminées seulement | partenaire |

- [ ] [M] Envoyer la séance choisie vers Coros (Partner API, à demander) (idée)
- [ ] [M] Envoyer la séance choisie vers Garmin (Training API, quand le programme accepte les dossiers) (idée)
- [ ] [XS] Interface commune : Open Wearables (MIT, Python FastAPI, auto-hébergé) lit Garmin, Polar et Suunto,
  pas Coros, et n'envoie pas de séances ; chaque accès marque reste à obtenir. Terra (payant) couvre Coros et
  envoie des séances vers la montre : à chiffrer si on veut plusieurs marques d'un coup (idée)
- [ ] [S] Lire les sorties depuis une montre plutôt que Strava : seulement si on revient sur la décision
  « Strava unique source » (idée)
