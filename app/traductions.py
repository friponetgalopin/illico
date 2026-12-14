"""Textes de l'interface : français (la clé) → (anglais, allemand, espagnol). Tutoiement partout (du, tú).

Les accolades sont des valeurs insérées ({prenom}) ; certaines contiennent du HTML écrit ici (balises <strong>,
icônes) : jamais de texte saisi par quelqu'un.
"""

# fmt: off
CATALOGUE = {
    # ——— cadre, menu ———
    "Remets ton téléphone droit, Coach parle en vertical.": (
        "Turn your phone upright, Coach talks in portrait.",
        "Halte dein Handy hochkant, Coach spricht im Hochformat.",
        "Pon el móvil en vertical, Coach habla en vertical."),
    "Menu": ("Menu", "Menü", "Menú"),
    "Recommencer": ("Start over", "Neu starten", "Empezar de nuevo"),
    "Mes objectifs": ("My goals", "Meine Ziele", "Mis objetivos"),
    "Réglages": ("Settings", "Einstellungen", "Ajustes"),
    "Mentions légales": ("Legal notice", "Impressum", "Aviso legal"),
    "Déconnecter Strava": ("Disconnect Strava", "Strava trennen", "Desconectar Strava"),
    "Coach écrit": ("Coach is typing", "Coach schreibt", "Coach está escribiendo"),
    "Suite": ("Next", "Weiter", "Siguiente"),
    "Coach, ton entraîneur": ("Coach, your trainer", "Coach, dein Trainer", "Coach, tu entrenador"),
    "Une erreur est survenue.": ("Something went wrong.", "Etwas ist schiefgelaufen.", "Algo ha fallado."),
    "Connexion impossible. Vérifie ton réseau.": (
        "Can't connect. Check your network.",
        "Keine Verbindung. Prüf dein Netz.",
        "Sin conexión. Revisa tu red."),

    # ——— accueil, Strava ———
    "Salut. Moi, c'est Coach.": ("Hi. I'm Coach.", "Hallo. Ich bin Coach.", "Hola. Soy Coach."),
    "Tu me dis combien de temps tu as et dans quel état tu es. Je lis tes activités Strava et je te sors trois "
    "séances.": (
        "Tell me how much time you have and how you feel. I read your Strava activities and give you three "
        "workouts.",
        "Sag mir, wie viel Zeit du hast und wie du drauf bist. Ich lese deine Strava-Aktivitäten und schlage dir "
        "drei Einheiten vor.",
        "Dime cuánto tiempo tienes y cómo estás. Leo tus actividades de Strava y te propongo tres sesiones."),
    "Branche ton compte, on commence.": (
        "Connect your account and let's start.",
        "Verbinde dein Konto, dann legen wir los.",
        "Conecta tu cuenta y empezamos."),
    "Se connecter avec Strava": ("Connect with Strava", "Mit Strava verbinden", "Conectar con Strava"),
    "Reconnecter Strava": ("Reconnect Strava", "Strava neu verbinden", "Volver a conectar Strava"),
    "Réessayer la connexion": ("Try connecting again", "Verbindung erneut versuchen", "Volver a intentar la conexión"),
    "J'attends le feu vert de Strava. Reviens ici une fois connecté.": (
        "Waiting for Strava's go-ahead. Come back here once you're connected.",
        "Ich warte auf das Okay von Strava. Komm zurück, sobald du verbunden bist.",
        "Espero el visto bueno de Strava. Vuelve aquí cuando estés conectado."),
    "Sans tes activités, je n'ai rien à lire.": (
        "Without your activities, I have nothing to read.",
        "Ohne deine Aktivitäten habe ich nichts zu lesen.",
        "Sin tus actividades, no tengo nada que leer."),
    "Sur Strava, laisse cochée la case qui donne accès à tes activités.": (
        "On Strava, leave the box that gives access to your activities ticked.",
        "Lass auf Strava das Häkchen für den Zugriff auf deine Aktivitäten gesetzt.",
        "En Strava, deja marcada la casilla que da acceso a tus actividades."),
    "La connexion à Strava n'est pas allée au bout. On recommence ?": (
        "The Strava connection didn't go through. Try again?",
        "Die Verbindung mit Strava hat nicht geklappt. Nochmal?",
        "La conexión con Strava no se completó. ¿Lo intentamos otra vez?"),
    "C'est branché. Retourne dans {titre}, je t'y attends.": (
        "You're connected. Go back to {titre}, I'll be waiting.",
        "Verbunden. Geh zurück zu {titre}, ich warte dort auf dich.",
        "Conectado. Vuelve a {titre}, te espero allí."),
    "Strava ne répond pas.": ("Strava isn't responding.", "Strava antwortet nicht.", "Strava no responde."),
    "Strava a refusé la connexion.": (
        "Strava refused the connection.", "Strava hat die Verbindung abgelehnt.", "Strava rechazó la conexión."),
    "Strava limite les lectures pour le quart d'heure. Réessaie dans 15 minutes.": (
        "Strava limits reads for this quarter hour. Try again in 15 minutes.",
        "Strava begrenzt die Abrufe für diese Viertelstunde. Versuch es in 15 Minuten wieder.",
        "Strava limita las lecturas durante este cuarto de hora. Vuelve a intentarlo en 15 minutos."),
    "Strava ne reconnaît plus la connexion. Reconnecte ton compte depuis le menu.": (
        "Strava no longer recognises the connection. Reconnect your account from the menu.",
        "Strava erkennt die Verbindung nicht mehr. Verbinde dein Konto über das Menü neu.",
        "Strava ya no reconoce la conexión. Vuelve a conectar tu cuenta desde el menú."),
    "Strava a renvoyé une erreur.": ("Strava returned an error.", "Strava hat einen Fehler gemeldet.",
                                     "Strava ha devuelto un error."),
    "Connecte d'abord ton compte Strava.": (
        "Connect your Strava account first.", "Verbinde zuerst dein Strava-Konto.",
        "Conecta primero tu cuenta de Strava."),

    # ——— installer l'app ———
    "Mets-moi sur ton écran d'accueil, je m'ouvrirai comme une vraie app.": (
        "Put me on your home screen, I'll open like a real app.",
        "Leg mich auf deinen Home-Bildschirm, dann öffne ich mich wie eine echte App.",
        "Ponme en tu pantalla de inicio y me abriré como una app de verdad."),
    "Touche {partager} <strong>Partager</strong>, puis {ajouter} <strong>Sur l'écran d'accueil</strong>.": (
        "Tap {partager} <strong>Share</strong>, then {ajouter} <strong>Add to Home Screen</strong>.",
        "Tippe auf {partager} <strong>Teilen</strong>, dann auf {ajouter} <strong>Zum Home-Bildschirm</strong>.",
        "Toca {partager} <strong>Compartir</strong> y luego {ajouter} <strong>Añadir a pantalla de inicio</strong>."),
    "Touche {partager} <strong>Partager</strong>, puis <strong>Ajouter au Dock</strong> (sur iPad : {ajouter} "
    "<strong>Sur l'écran d'accueil</strong>).": (
        "Tap {partager} <strong>Share</strong>, then <strong>Add to Dock</strong> (on iPad: {ajouter} "
        "<strong>Add to Home Screen</strong>).",
        "Tippe auf {partager} <strong>Teilen</strong>, dann auf <strong>Zum Dock hinzufügen</strong> (auf dem iPad: "
        "{ajouter} <strong>Zum Home-Bildschirm</strong>).",
        "Toca {partager} <strong>Compartir</strong> y luego <strong>Añadir al Dock</strong> (en iPad: {ajouter} "
        "<strong>Añadir a pantalla de inicio</strong>)."),
    "Touche {points} en haut à droite, puis {installer} <strong>Installer l'application</strong>.": (
        "Tap {points} at the top right, then {installer} <strong>Install app</strong>.",
        "Tippe oben rechts auf {points}, dann auf {installer} <strong>App installieren</strong>.",
        "Toca {points} arriba a la derecha y luego {installer} <strong>Instalar aplicación</strong>."),
    "Clique sur {installer} à droite de la barre d'adresse.": (
        "Click {installer} on the right of the address bar.",
        "Klick rechts in der Adressleiste auf {installer}.",
        "Haz clic en {installer} a la derecha de la barra de direcciones."),
    "Installer": ("Install", "Installieren", "Instalar"),
    "Pas maintenant": ("Not now", "Nicht jetzt", "Ahora no"),
    "Ne plus me demander": ("Don't ask again", "Nicht mehr fragen", "No volver a preguntar"),

    # ——— objectifs ———
    "Salut {prenom}.": ("Hi {prenom}.", "Hallo {prenom}.", "Hola, {prenom}."),
    "Avant tout : tu t'entraînes pour quoi ?": (
        "First things first: what are you training for?",
        "Zuerst: Wofür trainierst du?",
        "Lo primero: ¿para qué entrenas?"),
    "Tes objectifs. Change ce qui a bougé.": (
        "Your goals. Change what has moved.", "Deine Ziele. Ändere, was sich geändert hat.",
        "Tus objetivos. Cambia lo que se haya movido."),
    "Tes objectifs": ("Your goals", "Deine Ziele", "Tus objetivos"),
    "Un premier semi au printemps, ou trois séances de muscu par semaine.": (
        "A first half marathon in spring, or three gym sessions a week.",
        "Ein erster Halbmarathon im Frühling, oder dreimal pro Woche Krafttraining.",
        "Un primer medio maratón en primavera, o tres sesiones de pesas por semana."),
    "Enregistrer": ("Save", "Speichern", "Guardar"),
    "Annuler": ("Cancel", "Abbrechen", "Cancelar"),
    "Écris au moins une phrase.": ("Write at least one sentence.", "Schreib mindestens einen Satz.",
                                   "Escribe al menos una frase."),
    "{n} caractères au plus.": ("{n} characters at most.", "Höchstens {n} Zeichen.", "{n} caracteres como máximo."),
    "Noté.": ("Noted.", "Notiert.", "Anotado."),

    # ——— question ———
    "Hello {prenom}, combien de temps devant toi ?": (
        "Hey {prenom}, how much time do you have?",
        "Hallo {prenom}, wie viel Zeit hast du?",
        "Hola, {prenom}, ¿cuánto tiempo tienes?"),
    "Combien de temps devant toi ?": ("How much time do you have?", "Wie viel Zeit hast du?", "¿Cuánto tiempo tienes?"),
    "Retirer 10 minutes": ("Remove 10 minutes", "10 Minuten weniger", "Quitar 10 minutos"),
    "Ajouter 10 minutes": ("Add 10 minutes", "10 Minuten mehr", "Añadir 10 minutos"),
    "Heures": ("Hours", "Stunden", "Horas"),
    "Minutes": ("Minutes", "Minuten", "Minutos"),
    "Continuer": ("Continue", "Weiter", "Continuar"),
    "Et côté énergie ?": ("And how's your energy?", "Und wie steht's mit der Energie?", "¿Y qué tal de energía?"),
    "Énergie, de 1 à 5": ("Energy, from 1 to 5", "Energie, von 1 bis 5", "Energía, de 1 a 5"),
    "Grosse flemme": ("Can't be bothered", "Null Bock", "Cero ganas"),
    "Mou du genou": ("Bit sluggish", "Etwas schlapp", "Algo flojo"),
    "Ça peut aller": ("Doing okay", "Geht so", "Ni fu ni fa"),
    "Plutôt chaud": ("Pretty fired up", "Ziemlich motiviert", "Con ganas"),
    "En pétard": ("Raring to go", "Voll geladen", "A tope"),
    "Voir mes séances": ("See my workouts", "Meine Einheiten zeigen", "Ver mis sesiones"),
    "Changer le temps": ("Change the time", "Zeit ändern", "Cambiar el tiempo"),
    "Il me faut un temps entre {mini} min et {maxi} h, et ton énergie de 1 à 5.": (
        "I need a time between {mini} min and {maxi} h, and your energy from 1 to 5.",
        "Ich brauche eine Zeit zwischen {mini} Min. und {maxi} Std. und deine Energie von 1 bis 5.",
        "Necesito un tiempo entre {mini} min y {maxi} h, y tu energía de 1 a 5."),
    "Je n'arrive pas à préparer tes séances. Réessaie dans une minute.": (
        "I can't put your workouts together. Try again in a minute.",
        "Ich bekomme deine Einheiten gerade nicht hin. Versuch es in einer Minute wieder.",
        "No consigo preparar tus sesiones. Vuelve a intentarlo en un minuto."),
    "Réessayer": ("Try again", "Nochmal versuchen", "Reintentar"),

    # ——— séances ———
    "Choisis ta séance.": ("Pick your workout.", "Wähl deine Einheit.", "Elige tu sesión."),
    "Une autre, alors.": ("Another one, then.", "Dann eine andere.", "Otra, entonces."),
    "Choix du coach": ("Coach's pick", "Wahl des Coachs", "Elección del coach"),
    "{titre}. Demain, on reprend.": ("{titre}. Back at it tomorrow.", "{titre}. Morgen geht's weiter.",
                                     "{titre}. Mañana seguimos."),
    "{titre}, {minutes} min. Au boulot.": ("{titre}, {minutes} min. Get to work.", "{titre}, {minutes} Min. An die "
                                           "Arbeit.", "{titre}, {minutes} min. A trabajar."),
    "Objectif :": ("Goal:", "Ziel:", "Objetivo:"),
    "Conseil :": ("Tip:", "Tipp:", "Consejo:"),
    "C'est parti": ("Let's go", "Los geht's", "Vamos"),
    "Changer de séance": ("Pick another workout", "Andere Einheit", "Cambiar de sesión"),
    "Repos, alors. Dors bien, on se revoit demain.": (
        "Rest, then. Sleep well, see you tomorrow.",
        "Dann Ruhetag. Schlaf gut, bis morgen.",
        "Descanso, entonces. Duerme bien, nos vemos mañana."),
    "{titre}, bonne séance. Je verrai ça sur Strava au retour.": (
        "{titre}, have a good one. I'll see it on Strava when you're back.",
        "{titre}, gutes Training. Ich sehe es nachher auf Strava.",
        "{titre}, buena sesión. Lo veré en Strava a la vuelta."),
    "Ces séances n'existent plus.": ("These workouts no longer exist.", "Diese Einheiten gibt es nicht mehr.",
                                     "Estas sesiones ya no existen."),
    "Cette séance n'existe plus.": ("This workout no longer exists.", "Diese Einheit gibt es nicht mehr.",
                                    "Esta sesión ya no existe."),

    # ——— réglages ———
    "Je te parle dans quelle langue ?": (
        "Which language should I speak?", "In welcher Sprache soll ich mit dir reden?",
        "¿En qué idioma te hablo?"),
    "Langue": ("Language", "Sprache", "Idioma"),
    "Et quel coach tu veux ?": ("And what kind of coach do you want?", "Und was für einen Coach willst du?",
                                "¿Y qué tipo de coach quieres?"),
    "Ton du coach": ("Coach's tone", "Ton des Coachs", "Tono del coach"),
    "Sévère": ("Strict", "Streng", "Severo"),
    "Neutre": ("Neutral", "Neutral", "Neutro"),
    "Encourageant": ("Encouraging", "Ermutigend", "Motivador"),
    "Changer la langue": ("Change the language", "Sprache ändern", "Cambiar el idioma"),
    "C'est noté, je serai plus dur.": ("Noted, I'll be tougher.", "Notiert, ich werde strenger.",
                                       "Anotado, seré más duro."),
    "C'est noté, je reste comme je suis.": ("Noted, I'll stay as I am.", "Notiert, ich bleibe, wie ich bin.",
                                            "Anotado, sigo como soy."),
    "C'est noté, je serai plus encourageant.": ("Noted, I'll be more encouraging.", "Notiert, ich werde dich mehr "
                                                "anfeuern.", "Anotado, te animaré más."),
    "Ce réglage n'existe pas.": ("That setting doesn't exist.", "Diese Einstellung gibt es nicht.",
                                 "Ese ajuste no existe."),

    # ——— mentions, déconnexion ———
    "Ce site est édité par Eliott Bourrigan.": (
        "This site is published by Eliott Bourrigan.", "Diese Website wird von Eliott Bourrigan herausgegeben.",
        "Este sitio lo edita Eliott Bourrigan."),
    "Il est hébergé par Hostinger International Ltd., 61 Lordou Vironos, 6023 Larnaca, Chypre.": (
        "It is hosted by Hostinger International Ltd., 61 Lordou Vironos, 6023 Larnaca, Cyprus.",
        "Sie wird von Hostinger International Ltd., 61 Lordou Vironos, 6023 Larnaka, Zypern, gehostet.",
        "Lo aloja Hostinger International Ltd., 61 Lordou Vironos, 6023 Lárnaca, Chipre."),
    "Tes activités Strava restent sur ce serveur. Seul leur résumé part chez OpenRouter, le temps de préparer tes "
    "séances.": (
        "Your Strava activities stay on this server. Only a summary goes to OpenRouter, just long enough to prepare "
        "your workouts.",
        "Deine Strava-Aktivitäten bleiben auf diesem Server. Nur eine Zusammenfassung geht an OpenRouter, solange "
        "deine Einheiten vorbereitet werden.",
        "Tus actividades de Strava se quedan en este servidor. Solo un resumen va a OpenRouter, el tiempo de preparar "
        "tus sesiones."),
    "Pour tout effacer : menu, puis « Déconnecter Strava ».": (
        "To erase everything: menu, then “Disconnect Strava”.",
        "Um alles zu löschen: Menü, dann „Strava trennen“.",
        "Para borrarlo todo: menú y luego «Desconectar Strava»."),
    "Revenir aux séances": ("Back to workouts", "Zurück zu den Einheiten", "Volver a las sesiones"),
    "Revenir": ("Go back", "Zurück", "Volver"),
    "Je coupe l'accès à Strava et j'efface tes activités, tes records et tes objectifs. Sûr ?": (
        "I'll cut access to Strava and erase your activities, records and goals. Sure?",
        "Ich trenne den Zugriff auf Strava und lösche deine Aktivitäten, Rekorde und Ziele. Sicher?",
        "Corto el acceso a Strava y borro tus actividades, récords y objetivos. ¿Seguro?"),
    "Effacer mes données": ("Erase my data", "Meine Daten löschen", "Borrar mis datos"),

    # ——— code d'accès, pages d'erreur ———
    "Le code d'accès ?": ("Access code?", "Zugangscode?", "¿El código de acceso?"),
    "Code d'accès": ("Access code", "Zugangscode", "Código de acceso"),
    "Entrer": ("Enter", "Eintreten", "Entrar"),
    "Trop d'essais. Réessaie dans {minutes} min.": (
        "Too many attempts. Try again in {minutes} min.",
        "Zu viele Versuche. Versuch es in {minutes} Min. wieder.",
        "Demasiados intentos. Vuelve a intentarlo en {minutes} min."),
    "Ce code ne marche pas. Vérifie les 6 caractères.": (
        "That code doesn't work. Check the 6 characters.",
        "Dieser Code funktioniert nicht. Prüf die 6 Zeichen.",
        "Este código no funciona. Revisa los 6 caracteres."),
    "Introuvable": ("Not found", "Nicht gefunden", "No encontrado"),
    "Erreur": ("Error", "Fehler", "Error"),
    "Rien ici. Tu t'es perdu en route.": ("Nothing here. You got lost on the way.",
                                          "Hier ist nichts. Du hast dich verlaufen.",
                                          "Aquí no hay nada. Te has perdido por el camino."),
    "Ça a coincé de mon côté. Repars du début, ça va passer.": (
        "Something jammed on my side. Start again from the top, it'll work.",
        "Bei mir hat es gehakt. Fang von vorne an, dann klappt's.",
        "Algo se atascó por mi lado. Empieza desde el principio y funcionará."),
    "Revenir au début": ("Back to the start", "Zurück zum Anfang", "Volver al principio"),
}
# fmt: on
