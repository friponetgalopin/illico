# Brancher l'API Strava

Tant que `ONETAPCOACH_STRAVA_CLIENT_ID` n'est pas posé, l'application utilise un faux Strava qui renvoie les mêmes
formats JSON que la vraie API (mêmes champs, mêmes unités). Pour passer au vrai : les étapes ci-dessous, rien à
changer dans le code.

## 1. Créer l'application Strava (une fois)

Sur https://www.strava.com/settings/api, connecté avec ton compte :

| Champ | Valeur |
|---|---|
| Application Name | OneTapCoach (ne doit pas contenir « Strava ») |
| Category | Training |
| Club | vide |
| Website | `https://onetapcoach.ebgn.fr` |
| Application Description | Propose trois séances de course adaptées à tes dernières sorties. |
| **Authorization Callback Domain** | `onetapcoach.ebgn.fr` — le domaine seul : ni `https://`, ni chemin, ni `/` final |
| Icône | `app/static/icons/icon-512.png` |

Strava accepte aussi `localhost` comme domaine de retour, quel que soit le domaine déclaré : le même compte marche
en dev (`http://localhost:8000`).

Une fois créée, la page affiche :

- **Client ID** (un nombre) → `ONETAPCOACH_STRAVA_CLIENT_ID`
- **Client Secret** → `ONETAPCOACH_STRAVA_CLIENT_SECRET`
- « Your Access Token » / « Your Refresh Token » : inutiles ici (ils n'ont que le droit `read`, pas les activités).

Une nouvelle application est en « Single Player Mode » : seul ton compte peut s'y connecter (capacité d'un
athlète). Pour ouvrir à d'autres, il faut demander une revue à Strava (formulaire depuis la même page), avec les
captures de l'application et le respect de leurs règles de marque (bouton officiel « Connect with Strava »,
mention « Powered by Strava »).

## 2. Poser les secrets sur le VPS

Les secrets applicatifs ne passent jamais par GitHub (STACK.md §13). En PowerShell, une seule commande :

```powershell
ssh root@onetapcoach.ebgn.fr "printf 'ONETAPCOACH_STRAVA_CLIENT_ID=%s\nONETAPCOACH_STRAVA_CLIENT_SECRET=%s\n' 'TON_ID' 'TON_SECRET' >> /home/onetapcoach/env && systemctl restart 'onetapcoach@*'"
```

## 3. Le parcours de connexion (OAuth 2)

```
Bouton « Se connecter avec Strava »
  → le bouton mène droit à Strava (state = jeton de la table liaison, aussi posé en cookie strava_state)
  → https://www.strava.com/oauth/mobile/authorize   (ouvre l'app Strava sur téléphone, sinon le site)
        ?client_id=…&redirect_uri=https://onetapcoach.ebgn.fr/strava/retour
        &response_type=code&approval_prompt=auto&scope=read,activity:read_all&state=<jeton anti-CSRF>
  → l'athlète accepte
  → GET /strava/retour?code=…&scope=read,activity:read_all&state=…
  → POST https://www.strava.com/oauth/token  (client_id, client_secret, code, grant_type=authorization_code)
  ← { token_type, expires_at, expires_in, refresh_token, access_token, athlete: {id, firstname, …} }
  → table athlete : strava_id, access_token, refresh_token, expires_at, scope
```

- `activity:read_all` est nécessaire pour lire aussi les activités privées ou « Only you » ; `activity:read` ne
  voit que celles visibles par les abonnés. Si l'athlète décoche la case, `scope` revient sans : on lui
  redemande.
- Le jeton d'accès dure **6 heures**. Avant chaque appel, si `expires_at` est à moins d'une heure :
  `POST /oauth/token` avec `grant_type=refresh_token` ; Strava renvoie un nouveau `refresh_token` à stocker (l'ancien
  cesse de marcher).
- Déconnexion : `POST https://www.strava.com/oauth/deauthorize?access_token=…` puis suppression des données de
  l'athlète (exigé par l'accord API Strava).

## 4. Les appels utilisés

Tous sur `https://www.strava.com/api/v3`, en-tête `Authorization: Bearer <access_token>`. Unités Strava :
mètres, secondes, mètres par seconde, battements par minute.

| Besoin | Appel | Champs lus |
|---|---|---|
| 10 dernières courses | `GET /athlete/activities?per_page=30&page=1` (filtre `sport_type` ∈ Run, TrailRun, VirtualRun) | `id`, `name`, `sport_type`, `start_date_local`, `distance`, `moving_time`, `elapsed_time`, `average_speed`, `max_speed`, `has_heartrate`, `average_heartrate`, `max_heartrate`, `total_elevation_gain`, `workout_type` (0 normal, 1 course, 2 sortie longue, 3 séance) |
| Tours et records d'une séance | `GET /activities/{id}` | `laps[]` (`elapsed_time`, `distance`, `average_speed`, `average_heartrate`, `split`), `best_efforts[]` (`name`, `distance`, `elapsed_time`, `pr_rank`) |
| Flux seconde par seconde | `GET /activities/{id}/streams?keys=time,distance,velocity_smooth,heartrate,moving&key_by_type=true` | `time.data`, `velocity_smooth.data` (m/s), `heartrate.data`, `moving.data` |

Les records (PR) : l'API n'a **pas** d'appel « mes records ». Chaque activité détaillée porte des `best_efforts`
(400 m, 1 km, 1 mile, 5K, 10K, 15K, 10 mile, 20K, Half-Marathon, 30K, Marathon) avec `pr_rank = 1` si c'était le
record de l'athlète à ce moment-là. Le dernier `pr_rank = 1` trouvé pour une distance, en remontant le temps, est
donc le record actuel.

## 5. Limites

- 100 lectures par 15 minutes et 1 000 par jour pour l'application (en-têtes `X-ReadRateLimit-Limit` et
  `X-ReadRateLimit-Usage`). Au-delà : `429`. Une ouverture de l'app coûte 1 appel + 2 par nouvelle séance ; les
  séances déjà lues restent en base et ne sont jamais redemandées.
- L'accord API Strava interdit d'utiliser les données pour entraîner un modèle d'IA. Ici le modèle ne fait que
  lire le contexte à chaque demande ; on demande à OpenRouter de n'utiliser que des fournisseurs qui ne gardent
  pas les données (`provider.data_collection = "deny"`).
- Webhooks (être prévenu d'une nouvelle activité sans la demander) : pas nécessaires tant qu'on lit les activités
  à l'ouverture de l'app.
