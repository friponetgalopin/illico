# COLLABORATION

Journal de tout ce qui est fait sur le projet, en particulier les décisions techniques. Il sert à ne jamais se
poser deux fois la même question : le lire avant de commencer une session, ajouter une entrée à la fin.
La plus récente en haut. Une décision qui s'écarte d'un défaut de STACK.md (§5) est obligatoirement notée ici.

Format d'une entrée :

```
## AAAA-MM-JJ — sujet (qui)

- Fait : ce qui a changé, du point de vue de l'utilisateur puis des données (tables, routes, tâches).
- Décision : ce qui a été choisi — pourquoi — ce qui a été écarté.
- Question ouverte : ce qui reste à trancher, et par qui.
- À suivre : → TODO.md
```

<!-- entrées -->

## 2026-12-10 — Projet renommé illico, domaine illico.ebgn.fr (Claude)

- Contexte : Eliott a renommé le dépôt (friponetgalopin/illico) et changé nom et URLs de l'app côté Strava. Le
  nom du dépôt est le nom du projet sur le VPS (utilisateur, données, services, sous-domaine) : le déploiement
  suivant crée un projet `illico` neuf, base vide, `/home/illico/env` vide, à côté de `onetapcoach` qui tourne.
- Fait : préfixe des variables `ILLICO_`, base `illico.sqlite3`, commande `uv run illico`, paquet `illico`
  (uv.lock refait), docs et README. Domaine par défaut `illico.ebgn.fr` (DNS joker, rien à faire).
- Migration à faire une fois sur le VPS (commandes données dans la conversation) : arrêter les deux, copier la
  base `onetapcoach.sqlite3` → `/home/illico/data/illico.sqlite3` (sans les -wal/-shm de la base neuve), copier
  `/home/onetapcoach/env` en renommant le préfixe, relancer illico ; arrêter et désactiver les services et le
  timer `onetapcoach`, remplacer `/etc/caddy/sites/onetapcoach.caddy` par une redirection vers illico.ebgn.fr.
  `/home/onetapcoach` gardé en sauvegarde.
- Conséquences : cookies liés au domaine, donc code d'accès à retaper et Strava à reconnecter une fois (l'athlète
  et ses objectifs sont retrouvés). L'app installée sur l'écran d'accueil est à réinstaller depuis illico.ebgn.fr.

## 2026-12-10 — L'app s'appelle Illico (Claude)

- Décision (Eliott) : nom « Illico » (« tout de suite »), dépôt de marque vu plus tard. Changé : `config.TITLE`
  (onglet, manifeste, bulles qui citent le nom, en-tête OpenRouter), README, PITCH, CLAUDE.md, pyproject,
  docs/STRAVA.md. Gardé tel quel : identifiants techniques `onetapcoach` (dépôt, domaine, service systemd,
  préfixe `ONETAPCOACH_` des variables) — les changer demande une migration du VPS. À faire à la main : renommer
  l'application dans les réglages API de Strava.
- Fait : menu avec une icône par entrée (recommencer, objectifs, mentions, déconnexion), « Modifier mes
  objectifs » devient « Mes objectifs ». Exemple d'objectif : « Un premier semi au printemps, trois sorties par
  semaine. »
- Noté : pistes SEO et premier affichage dans TODO.md.

## 2026-12-09 — iPhone : l'app ne glisse plus quand on tire vers le bas (Claude)

- Cause (capture d'Eliott) : dans Safari, tirer vers le bas faisait rebondir toute la page ; l'écran glissait et
  laissait voir le fond de page uni au-dessus. Fait : `.ecran` en `position: fixed; inset: 0` sur téléphone (cadre
  centré inchangé sur ordinateur), `html, body { overflow: hidden; overscroll-behavior: none }`. Seule la
  conversation défile. `theme-color`, manifeste et fond de page passent à `--color-haut` #BDB6E2, la teinte
  réelle du haut de l'écran au centre, pour qu'il n'y ait plus de cassure avec la barre de Safari.
- Fait : bande verticale en haut du ciel (`--color-haut` → transparent sur 9 rem) : le raccord avec la barre
  d'état est le même au centre et sur les bords. Le message « téléphone couché » passe de bleu piste à
  `--color-haut` : Safari reprenait sa couleur pour la barre et la gardait au retour en portrait.
- Fait : fond de page (`body`) en blanc : Safari le montrait sous sa barre d'adresse en bas (capture d'Eliott).
  Le haut reste couvert par l'écran fixe et `theme-color`.
- Fait : bande verticale en bas aussi (blanc → transparent sur 9 rem), même raccord que le haut.

## 2026-12-09 — Retouches : bas blanc, blocs à contour, fondu en calque (Claude)

- Fait : bas de l'écran blanc (blanc jusqu'à 16 % du rayon, puis horizon) ; pastille du menu décalée
  (1 rem du haut, 1,5 rem de la droite).
- Fait : étapes de la séance sans barre à gauche : contour 2 px et fond très légèrement teintés de la couleur
  d'intensité (`color-mix`). Échauffement, récupérations et retour au calme en vert (`is-calme`, posé dans le
  gabarit : première, dernière, ou nom commençant par « récup »), le reste à la couleur du type de séance.
- Fait : le fondu en haut n'est plus un masque sur `.defile` (il se voyait mal et Safari le perdait à l'ouverture
  du menu) mais un calque `.ecran::after` qui repeint le même ciel (`--ciel`, étoiles comprises), plein jusqu'à
  2,5 rem puis transparent à `--entete`.

## 2026-12-09 — Ciel de coucher de soleil, barre d'état iPhone (Claude)

- Fait : fond radial du bas vers le haut : horizon #FFF4E8, pêche #FFDCC8, rose #F4C4CF, lavande #C6BDE6,
  crépuscule #7F86C4 (tokens dans app.css, `--color-ciel` retiré). Sept étoiles en `radial-gradient` sur
  `.ecran::before`, dans la moitié haute, à 55 % d'opacité, immobiles.
- Fait : `apple-mobile-web-app-status-bar-style: black-translucent` : dans l'app installée sur iPhone, la page
  passe sous l'heure et la batterie (écrites en blanc) au lieu d'une barre blanche. `theme-color` et le
  manifeste passent au crépuscule ; `body` aussi, pour le rebond du défilement.
- Fait : le fondu de l'historique part du tout en haut et monte par paliers (0 → 35 % → 75 % → 100 % à 7 rem).

## 2026-12-09 — En-tête : une pastille, plus de titre (Claude)

- Décision (Eliott, proposition E parmi 6, planches dans shots/ non versionné) : plus de titre « One Tap Coach »
  ni de bandeau en haut. Seul le burger reste, blanc sur un rond bleu en relief (tranche comme les boutons).
  L'historique s'efface en fondu sous la pastille (`mask-image` sur `.defile`, de 3,75 rem à `--entete` = 7 rem).
  Le titre reste dans l'onglet et le manifeste. Pages code d'accès et erreur : plus de titre non plus.

## 2026-12-09 — Défilement sans à-coups : Coach reste en place (Claude)

- Fait : la zone défilante est en `flex-direction: column-reverse` autour d'un seul enfant `.fil` : la pile est
  ancrée en bas, ce qui grandit (nouvelle bulle, widgets qui apparaissent, points d'attente) pousse l'historique
  vers le haut au lieu de faire descendre Coach. `scrollTop` vaut 0 en bas et devient négatif en remontant.
- Fait : une nouvelle bulle grandit depuis 0 (ou depuis la hauteur des points « Coach écrit… ») en 320 ms ; une
  bulle qu'on quitte en revenant en arrière rétrécit avant d'être cachée. Plus de second défilement après coup.
- Vérifié image par image (Chromium, 390×640) : Coach à la même position au pixel près pendant chaque
  transition, l'historique monte en 12 à 35 images.

## 2026-12-09 — Historique de la conversation, fond ciel, en-tête blanc (Claude)

- Fait : les bulles déjà dites restent au-dessus de la bulle en cours, grisées (`grayscale` + 50 %) et inertes
  (`inert`). Dans un écran, elles restent en place ; quand HTMX remplace la scène, ses bulles visibles sont
  copiées dans `#historique` (attributs `x-`, `hx-`, `id`, `name`, `for` retirés), tout côté navigateur, rien en
  base. La bulle « Hello {prénom}, combien de temps… » porte `data-efface` : l'historique (connexion,
  installation, objectifs) est vidé là. Un rechargement de page repart aussi de zéro.
- Fait : à chaque nouvelle bulle et quand sa suite apparaît, défilement doux vers le bas (ou vers le début de
  la bulle si elle dépasse l'écran). Pendant une requête, la bulle en cours passe au gris et les points
  apparaissent dessous, au lieu de la faire disparaître.
- Fait : fond en dégradé radial (centre en bas, 150 % × 120 %) du blanc vers `--color-ciel` #BFE0FF. En-tête
  blanc plein jusqu'à 1 rem sous le titre, puis fondu sur 1,5 rem.
- Pour revenir en arrière sur l'historique : `passer`, `descendre`, le `htmx:beforeSwap` dans app.js, et
  `#historique` dans index.html.

## 2026-12-08 — Aucune trace de la séance choisie (Claude)

- Décision (Eliott) : Strava est et restera la seule source sur ce que le coureur a fait. L'app n'enregistre ni la
  séance choisie ni la séance lancée. À ne pas rouvrir.
- Fait : colonnes `seance_proposee.partie_at` et `seance_proposee.choisie` supprimées (migration `DROP COLUMN`,
  les valeurs déjà écrites disparaissent). La ligne « Dernière séance lancée depuis l'app » sort du contexte et
  du prompt. Ouvrir une séance et « C'est parti » sont de simples lectures : `GET /partials/seance/{id}` et
  `GET /partials/partie/{id}` (remplacent `POST /seances/{id}/choisir` et `/partir`). La classe `is-choisie`,
  sans style, est retirée. Message : « {titre}, bonne séance. Je verrai ça sur Strava au retour. »
- Ce qui reste stocké : les 3 propositions de chaque demande (`seance_proposee`), pour réafficher la liste avec
  « Changer de séance ».

## 2026-12-08 — Menu toujours présent, ouverture animée (Claude)

- Fait : avant la connexion Strava, le menu existe aussi (une seule entrée « Mentions légales », chargée dans la
  scène comme les autres). Ouverture du menu : fondu + léger zoom depuis le bouton (`@starting-style`, 0,22 s).
  « Changer de séance » après « C'est parti » passe en lien discret (`.btn-discret`).

## 2026-12-08 — « C'est parti », défilement bulle + Coach, fondu sous l'en-tête (Claude)

- Fait : bouton « C'est parti » sous une séance → `POST /seances/{id}/partir` → colonne `seance_proposee.partie_at`
  (UTC, migration additive ; les autres séances de la demande repassent à NULL) → bulle « {titre}, c'est noté.
  Bonne séance, raconte-moi au retour. » (repos : « Repos noté… ») avec « Changer de séance ».
- Fait : le contexte envoyé au modèle gagne la ligne « Dernière séance qu'il a lancée depuis l'app : « … » (type,
  N min), lancée il y a N jours à HH:MM. » ; le prompt l'autorise à dire si elle a été faite comme prévu.
- Fait : bulle et Coach dans un seul conteneur défilant (`.defile`, index/code/erreur). Une bulle plus haute que
  l'écran s'affiche depuis son début ; on descend pour voir la fin et Coach. La bulle ne défile plus seule.
  Pour revenir en arrière : annuler ce commit côté CSS/HTML (`.defile`, `--entete`) et remettre `--bas-bulle`.
- Fait : fondu blanc → transparent sous le titre et le menu (`.ecran::after`). Même marge autour des cartes que
  autour des boutons de la séance (suppression du cas particulier `.bulle:has(.cartes)`).
- Décision : modèle passé à `z-ai/glm-5.4` par Eliott via `ONETAPCOACH_MODELE` sur le VPS (le code garde
  `openai/gpt-oss-120b` par défaut).

## 2026-12-08 — Allègement des cartes, icône Coach, comparaison de modèles (Claude)

- Fait : plus d'objectif sur les cartes (il reste sur l'écran de la séance) ; plus de tranche sous les bulles
  (la pointe passe à un trait de 2 px) ; titre à la taille du texte des bulles ; la bulle s'agrandit en douceur
  quand sa suite apparaît (Web Animations, dans `finirBulle`) ; icônes PWA = tête de Coach rendue depuis
  avatar.riv, sur fond blanc (icon-192/512 à 80 %, maskable à 62 %, apple-touch 180).
- Décision : `icon.svg` contient la tête en PNG intégré (favicon). Les PNG ont été faits à part (fond blanc) :
  ne pas relancer `uv run icons`, qui les referait sur fond transparent.
- Mesures de modèles (même contexte, même schéma strict, 2026-12-08) : gpt-oss-120b via Cerebras ≈ 1,5 s ;
  z-ai/glm-5.4 2 à 3,5 s, propositions plus variées et conseils plus concrets ; deepseek-v4.1-flash 4 à 19 s
  selon le fournisseur ; minimax-m3.1-flash ≈ 3 s mais fautes (« en.power ») ; qwen4-max, kimi-k3.1-pro
  15 à 25 s ; mistral-large-4 ne respecte pas le schéma. Changer de modèle : `ONETAPCOACH_MODELE` dans le
  fichier env du serveur, puis redémarrer.

## 2026-12-08 — Connexion Strava depuis l'app installée sur iPhone (Claude)

- Constat : dans l'app installée (iOS), le retour de Strava s'ouvre dans Safari, jamais dans l'app. Safari et
  l'app n'ont pas les mêmes cookies : ni le code d'accès ni le `state` n'y étaient, la connexion échouait.
- Fait : table `liaison(jeton, athlete_id, created_at)`. Chaque écran qui montre le bouton Strava (accueil, refus,
  erreur) crée un jeton, le pose en cookie `strava_state` et met le lien Strava direct dans le bouton (la route
  `/strava/connexion` disparaît). `/strava/retour` est ouvert sans code d'accès, protégé par le jeton (valable
  1 h, une seule fois). Retour avec le cookie (même navigateur) : connecté tout de suite, comme avant. Retour
  sans (Safari) : l'athlète est rangé dans la liaison et Safari affiche « C'est branché. Retourne dans
  One Tap Coach ». Dans l'app, le bouton ouvre Strava à part et interroge `/strava/attente` toutes les 2 s et au
  retour au premier plan ; dès que la liaison est remplie, le cookie athlète est posé et l'app recharge `/`.
- Décision : passage par le serveur plutôt qu'un retour direct dans l'app, impossible sur iOS (aucune adresse
  ne rouvre une app web installée).

## 2026-12-08 — Troisième série : jauge animée, conseil, installation de l'app (Claude)

- Fait, côté utilisateur :
  - L'énergie se règle sur une piste à 5 crans. Le curseur glisse jusqu'au cran touché (ou suit le doigt) et
    prend sa couleur en fondu. Les radios restent le vrai champ, donc les flèches du clavier marchent.
  - Une bulle propose d'installer l'app avant la connexion Strava, ou en tête de l'écran suivant si on est déjà
    connecté. Le texte dépend de l'appareil : iPhone, Android, Chrome ou Edge sur ordinateur, Safari sur Mac.
    Bouton « Installer » quand le navigateur le permet. « Pas maintenant » vaut pour la session,
    « Ne plus me demander » est gardé dans le navigateur.
  - Titre « One Tap Coach » en haut à gauche. Téléphone couché : un écran demande de le redresser.
  - Bulle : 1,5 rem de marge partout, plus la tranche du dernier bouton.
  - Un seul jaune pour la carte « Choix du coach ».
  - Écran de séance : « Objectif » plus long, et nouveau « Conseil ».
- Fait, côté données : colonne `seance_proposee.conseil` (migration additive). Le modèle renvoie `conseil`.
  Plus de durée minimale par séance (seulement 5 min hors repos, et pas plus que le temps disponible). Le
  contexte dit « (aucune hier ni aujourd'hui) » en tête de la liste des courses quand c'est le cas.
- Décision : orientation portrait dans le manifeste (respectée par l'app installée sur Android). Le navigateur ne
  permet pas de bloquer la rotation, d'où l'écran « redresse ton téléphone ».
- Décision : appareil deviné côté serveur (User-Agent). L'iPad qui se présente comme un Mac reçoit les
  consignes Mac, avec une mention pour l'iPad.

## 2026-12-08 — Deuxième série de retours : jauge, choix du coach, repos (Claude)

- Fait, côté utilisateur : énergie en jauge de 5 crans (seul le libellé choisi s'affiche, 3 par défaut, bouton
  « Voir mes séances ») ; Coach écrit deux fois plus vite (14 ms par caractère) ; pas de zoom (viewport +
  `touch-action: manipulation`) ni de sélection de texte hors champs ; plus de contour de focus sur écran tactile
  (gardé au clavier sur ordinateur) ; carte « Choix du coach » entourée de jaune ; objectif en une formule à
  l'infinitif, sur une ligne, repris sous les étapes de la séance choisie ; pointe de bulle isocèle, trait de
  6 px comme le bas de la bulle ; bulles plus hautes. Nouvel avatar.riv (sans filigrane).
- Fait, côté données : colonne `seance_proposee.choix_coach` (migration additive) ; le modèle renvoie
  `choix_coach` (1 à 3) et `objectif` (rangé dans la colonne `pourquoi`). Nouveaux types `repos` (durée 0,
  accepté par la validation) et `renforcement`. Faux Strava : toutes les sorties reculées de 5 jours.
- Décision : fournisseur Cerebras d'abord, Groq en secours (mesuré sur le même contexte, gpt-oss-120b : Cerebras
  1,3 à 1,8 s au total, Groq 4 à 6,5 s, premier jeton ≈ 0,5 s pour les deux).
- Décision : exemples de ton sans date (le modèle recopiait « 11 km hier »).

## 2026-12-08 — Retours sur l'avatar et la bulle (Claude)

- Fait : lecteur Rive passé à `@rive-app/webgl2` 2.58.0 (rive.js 720 ko + wasm 2,6 Mo, 1,1 Mo compressé) :
  canvas-lite ne dessine ni les maillages d'image (« No WebGL support. Image mesh will not be drawn ») ni
  certains dégradés. L'avatar est dessiné à 3 pixels par point au moins, recalculé au redimensionnement : net
  au zoom. Les bulles finissent plus haut (`--bas-bulle`), la pointe est un triangle bordé (deux
  `clip-path`) au lieu d'un carré tourné qui débordait dans la bulle, la bulle des séances a des marges égales
  et des arrondis concentriques.
- Décision : remplace la décision canvas-lite plus bas. WebGL2 devient obligatoire pour voir Coach (sans lui,
  la toile reste vide, le reste marche).
- Constat : l'écran gris avec un « R » puis noir au chargement venait du filigrane de l'export Rive gratuit
  dans `avatar.riv` (réexporté depuis, voir l'entrée suivante).

## 2026-12-08 — Première version complète : Coach, faux Strava, découpage des séances (Claude)

- Fait, côté utilisateur : tout se passe dans une bulle au-dessus de l'avatar Rive. Connexion Strava (simulée) →
  objectifs (une fois) → temps (compteur ± 10 min, heures et minutes modifiables) → énergie (5 boutons) → « Coach
  écrit… » → phrase de contexte → phrase de logique → 3 séances en cartes → détail en étapes avec badge de
  répétitions → « Changer de séance ». Menu : Recommencer, Modifier mes objectifs, Mentions légales, Déconnecter
  Strava (confirmation, puis tout est effacé).
- Fait, côté données : tables `athlete`, `activity` (flux brut dans `streams_json`), `bloc`, `record`, `demande`,
  `seance_proposee` (app/db.py). Trajet d'une demande :
  `POST /demande → sync.synchroniser (Strava : liste + détail + flux des nouvelles) → blocs.decouper →
  sync.scanner_records (10 appels) → contexte.construire (texte, jamais le flux) → coach.proposer (OpenRouter,
  schéma JSON strict, revérifié, 2 essais) → demande + seance_proposee → partials/_propositions.html`.
  Tâche de fond : timer `records` toutes les 15 min (60 appels Strava au plus) pour remonter l'historique.
- Décision : découpage = tours de montre s'ils ne sont pas automatiques (1 km / 1 mile), sinon flux de vitesse
  lissé + seuil entre l'allure la plus rapide et la suivante (k-moyennes à 3 groupes : avec 2, une récup marchée
  faisait passer l'échauffement en « rapide ») + fusion des morceaux < 10 s + regroupement des répétitions. Écarté
  pour l'instant : les paliers « l'allure ne bouge pas trop » (à reprendre si les progressifs sont mal décrits).
- Décision : records = dernier `best_effort` marqué `pr_rank = 1` par distance (l'API n'a pas d'appel « records »).
- Décision : modèle `openai/gpt-oss-120b` via OpenRouter, raisonnement « medium » (1 à 2,5 s, servi par Cerebras),
  fournisseurs sans conservation des données. Ce que le code calcule au lieu de le confier au modèle : l'écart en
  jours de chaque séance (avec des dates ou « avant-hier », il les décalait), le droit à une séance dure (48 h),
  l'allure des footings, les bornes de durée. Le modèle reçoit « fatigué », pas « Mou du genou » (il inventait
  une douleur au genou).
- Décision : lecteur Rive `@rive-app/canvas-lite` 2.58.0 (rive.js 560 ko + wasm 0,9 Mo, 380 ko compressé),
  au lieu du build complet (wasm 2,4 Mo) : la liaison de données (IsTalking) y est. Exige `'wasm-unsafe-eval'`
  dans `script-src`, seule entorse à la CSP stricte. Le wasm est servi par l'app, jamais par unpkg.
- Décision : police Nunito (remplace Inter). Dépendance `httpx` passée en production (appels Strava et OpenRouter).
- Design : bleu piste #1F6BFF (action, fond sur ordinateur), jaune chrono #FFC629 (répétitions), rouge tartan
  #EE4B33 (séances dures, danger), vert gazon #22B35E (séances faciles), encre #1A2333 sur blanc. Boutons et bulles
  « à tranche » (dessous plus sombre de 4 px). La couleur d'une séance dit son intensité.
- Question ouverte : quota prêt (app/quota.py, `ACTIF = False`) ; écran « quota atteint » à dessiner avec
  l'abonnement.
- À suivre : → TODO.md

## 2026-12-08 — Création et verrou par code d'accès (Claude)

- Fait : projet initialisé (`onetapcoach`, titre provisoire « OneTapCoach ») ; tout le site est fermé derrière un
  code de 6 caractères (page `/code`, cookie `acces` 1 an, 5 essais ratés par IP → 15 min). Données : table
  `attempt(ip, at)`, `settings.access_code` et `settings.secret_key` créés au premier `init`. Afficher le code :
  `uv run onetapcoach code` en SSH (terminal interactif). `stack.toml` : `public = false`.
- Décision : publier avant le reste, comme demandé — le code d'accès protège dès le premier écran.
- Question ouverte : règles de gestion, base, design, agent → questions posées dans la conversation du 2026-12-08.

- Projet `onetapcoach` initialisé depuis friponetgalopin/boilerplate v1.6.1, domaine `onetapcoach.ebgn.fr`.


## 2026-12-10 — Courses saisies à la main

- Strava renvoie une erreur sur les flux d'une course manuelle, ce qui faisait échouer toute la synchro.
  `sync.synchroniser` ne demande plus les flux quand le détail porte `manual: true` ; la course est gardée avec
  durée, distance et allure (calculée distance / durée si Strava ne la donne pas), sans déroulé.

## 2026-12-11 — Sons, texte tapé partout

- Bulle « Et côté énergie ? » (et toute bulle atteinte par un bouton) : le clic sur « Continuer » remontait jusqu'à
  l'ancienne bulle, dont `avancer` finissait d'un coup le texte de la nouvelle. `avancer` ignore désormais un clic
  venu d'une autre bulle que celle en cours.
- Sons dans `static/sounds/` : `pop.wav` à chaque nouvelle bulle (`montrer`), `boing.wav` au clic sur Coach. Deux
  `<audio>` dans `_avatar.html`, joués par `jouer(id)` ; si le navigateur refuse (pas encore de geste), silence.

## 2026-12-11 — Sons synthétisés

- Les `.wav` sont retirés. `static/js/sons.js` synthétise trois sons avec Web Audio, choisis à l'oreille sur des
  pages d'essai : tic (doigt posé sur tout `button`/`.btn`), bulle (doigt posé sur Coach), whou (fin d'écriture
  d'une bulle, dans `finirBulle`).
- Latence : contexte, réverbération et bruits préparés au chargement ; sons de geste au `pointerdown` ; le contexte
  est réveillé au premier geste (iOS : au doigt levé, donc le tout premier tic part ~100 ms plus tard). Le whou
  d'une bulle écrite avant tout geste est muet plutôt que joué en retard.

## 2026-12-11 — Lancement : Coach avant la première bulle

- Plus de son en fin de bulle (retiré de `sons.js` et de `finirBulle`).
- `partials/_rive.html` (inclus par index, code, erreur) : `<link rel="preload">` de rive.wasm et avatar.riv, qui
  partent dès le `<head>` au lieu d'attendre rive.js puis Alpine.
- `rive/coach.webp` (10 Ko) : première image de l'état de repos, rendue par Rive dans Playwright sur fond transparent
  (script dans le scratchpad, à refaire si avatar.riv change). Affichée tout de suite sous le canvas, masquée deux
  images après le onLoad de Rive.
- Le dialogue (`sequence.init`) attend l'événement `coach:pret`, au plus 1,5 s. Sans Rive ou en cas d'erreur de
  chargement, l'image fixe reste et le dialogue démarre.
- Mesure en 4G simulée, sans cache : image de Coach à 0,34 s ; le moteur part à 0,12 s au lieu de 1,2 s, mais le
  débit reste le goulot (2,6 Mo non compressé en local). canvas-lite écarté (rendu flou, dégradés).

## 2026-12-14 — Tous les sports, langues, réglages

- Tous les sports : la synchro lit les 10 dernières activités Strava quel que soit le sport (détail et flux pour la
  course seulement, le résumé pour les autres). Le contexte donne le sport de chaque activité et le volume par
  sport ; les records restent ceux de course. Types de séance communs : repos, recuperation, endurance, longue,
  tempo, intervalles, force, mobilite ; la migration convertit les anciens types (footing → endurance, etc.).
  Le prompt propose dans les sports pratiqués : quelqu'un qui ne fait que de la muscu reçoit muscu et mobilité.
- Langues fr, en, de, es : textes écrits en français dans le code, traductions dans `app/traductions.py`
  (`_()` dans les gabarits, `i18n.t()` en Python, y compris messages d'erreur et toasts). Langue : celle choisie
  (athlete.langue), sinon Accept-Language ; sans en-tête français, langue inconnue anglais. Le modèle reçoit
  « Écris tous les textes du JSON en … » quand la langue n'est pas le français.
- Réglages (menu, connecté seulement) : deux bulles, langue puis ton du coach sur la même jauge que l'énergie
  (3 crans). Colonnes athlete.langue (NULL = navigateur) et athlete.attitude (défaut neutre). Neutre n'ajoute rien
  au prompt ; sévère et encourageant ajoutent une phrase (`coach.ATTITUDES`). Changer de langue recharge la page.
- La jauge devient une macro (`jauge` dans macros.html) avec `--pas` pour la largeur d'un cran.
