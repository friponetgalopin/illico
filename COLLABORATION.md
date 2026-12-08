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

## 2026-12-08 — Création et verrou par code d'accès (Claude)

- Fait : projet initialisé (`onetapcoach`, titre provisoire « OneTapCoach ») ; tout le site est fermé derrière un
  code de 6 caractères (page `/code`, cookie `acces` 1 an, 5 essais ratés par IP → 15 min). Données : table
  `attempt(ip, at)`, `settings.access_code` et `settings.secret_key` créés au premier `init`. Afficher le code :
  `uv run onetapcoach code` en SSH (terminal interactif). `stack.toml` : `public = false`.
- Décision : publier avant le reste, comme demandé — le code d'accès protège dès le premier écran.
- Question ouverte : règles de gestion, base, design, agent → questions posées dans la conversation du 2026-12-08.

- Projet `onetapcoach` initialisé depuis friponetgalopin/boilerplate v1.6.1, domaine `onetapcoach.ebgn.fr`.

