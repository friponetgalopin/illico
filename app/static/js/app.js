// Utilitaires globaux + composants Alpine.
// Build CSP d'Alpine : les attributs x-* ne contiennent que des noms de propriétés ou de méthodes ;
// toute logique vit ici, dans des composants nommés (Alpine.data). Pas de hx-on, pas de onclick.

// ——— Dialogue avec Coach ———
// Une séquence = des bulles montrées une par une. Le texte s'écrit lettre par lettre (le reste est déjà en place,
// invisible, pour que la bulle ne change pas de taille), puis la suite apparaît : flèche, boutons, formulaire.

const VITESSE_MS = 14; // un caractère toutes les 14 ms, ~70 par seconde
const mouvementReduit = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let coachParle = false; // lu par l'avatar à son chargement, s'il arrive en pleine phrase

// Le dialogue attend que Coach soit animé, pour qu'il parle dès la première bulle ; jamais plus de 1,5 s.
let coachPret = false;
const ATTENTE_COACH_MS = 1500;
function quandCoachPret(suite) {
  if (coachPret || !document.querySelector(".avatar")) return suite();
  let fait = false;
  const une = () => fait || ((fait = true), suite());
  window.addEventListener("coach:pret", une, { once: true });
  setTimeout(une, ATTENTE_COACH_MS);
}
function annoncerCoach() {
  coachPret = true;
  window.dispatchEvent(new Event("coach:pret"));
}
const parler = (oui) => {
  coachParle = oui;
  window.dispatchEvent(new CustomEvent("coach:parle", { detail: oui }));
};

function finirBulle(bulle) {
  clearInterval(bulle._minuteur);
  const avant = bulle.offsetHeight;
  const p = bulle.querySelector(".bulle-texte");
  p.querySelector(".tape").textContent = p.dataset.texte;
  p.querySelector(".reste").textContent = "";
  bulle.classList.remove("is-typing");
  bulle.classList.add("is-done");
  parler(false);
  // La suite (boutons, formulaire, cartes) vient d'apparaître : la bulle s'agrandit en douceur pour l'accueillir.
  // Si elle était encore en train de s'ouvrir (texte court), on reprend de sa hauteur du moment.
  bulle.getAnimations().forEach((a) => a instanceof CSSAnimation || a.cancel());
  const apres = bulle.offsetHeight;
  if (apres > avant + 1 && !mouvementReduit()) {
    const agrandir = bulle.animate(
      [
        { height: `${avant}px`, overflow: "hidden" },
        { height: `${apres}px`, overflow: "hidden" },
      ],
      { duration: 380, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
    );
  }
  // data-focus : le champ à remplir tout de suite (code d'accès) ; sinon la flèche ou le premier bouton.
  const cible = bulle.querySelector(".bulle-suite [data-focus], .bulle-suivant, .bulle-suite .btn");
  if (cible) cible.focus({ preventScroll: true });
}

// Les bulles déjà dites restent au-dessus de la bulle en cours : grisées, sans interaction.
function passer(bulle, oui) {
  bulle.classList.toggle("is-passee", oui);
  bulle.inert = oui;
}

// Fait voir la bulle en cours : le bas de la conversation, ou son début si elle est plus haute que l'écran.
// La pile est en column-reverse : scrollTop vaut 0 tout en bas et devient négatif en remontant.
function descendre(el) {
  const defile = el.closest(".defile");
  if (!defile) return;
  const fil = defile.firstElementChild;
  const sousEntete = defile.getBoundingClientRect().top + parseFloat(getComputedStyle(fil).paddingTop);
  const haut = defile.scrollTop + el.getBoundingClientRect().top - sousEntete;
  defile.scrollTo({ top: Math.min(0, haut), behavior: mouvementReduit() ? "auto" : "smooth" });
}

// Apparition et disparition en douceur : la hauteur va de `depuis` à la hauteur réelle (ou l'inverse). La pile
// étant ancrée en bas, c'est l'historique qui monte ou descend, jamais Coach.
const GLISSE = { duration: 320, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" };
const ecrase = { paddingTop: "0px", paddingBottom: "0px", borderTopWidth: "0px", borderBottomWidth: "0px" };
function grandir(el, depuis = 0) {
  if (mouvementReduit()) return;
  const h = el.offsetHeight;
  const debut = depuis ? { height: `${depuis}px` } : { height: "0px", ...ecrase };
  el.animate([{ ...debut, opacity: 0, overflow: "hidden" }, { height: `${h}px`, opacity: 1, overflow: "hidden" }], GLISSE);
}
function retrecir(el) {
  if (mouvementReduit() || el.hidden) {
    el.hidden = true;
    return;
  }
  const h = el.offsetHeight;
  const fin = { height: "0px", ...ecrase, opacity: 0, overflow: "hidden" };
  const a = el.animate([{ height: `${h}px`, overflow: "hidden" }, fin], { ...GLISSE, duration: 240 });
  a.finished.then(() => (el.hidden = true), () => {});
}
let depuisAttente = 0; // hauteur des points « Coach écrit… » : la bulle qui les remplace part de là

function ecrireBulle(bulle) {
  const p = bulle.querySelector(".bulle-texte");
  const texte = p.dataset.texte;
  clearInterval(bulle._minuteur);
  if (mouvementReduit()) return finirBulle(bulle);
  let n = 0;
  bulle.classList.add("is-typing");
  bulle.classList.remove("is-done");
  parler(true);
  bulle._minuteur = setInterval(() => {
    n += 1;
    p.querySelector(".tape").textContent = texte.slice(0, n);
    p.querySelector(".reste").textContent = texte.slice(n);
    if (n >= texte.length) finirBulle(bulle);
  }, VITESSE_MS);
}

// Installation de l'app : Chrome et Edge proposent leur fenêtre ; on la garde pour le bouton « Installer ».
let installation = null;
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installation = event;
  window.dispatchEvent(new Event("installable"));
});
const dansLApp = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const appInstallee = () =>
  dansLApp() ||
  localStorage.getItem("installer") === "non" ||
  sessionStorage.getItem("installer") === "plus-tard";

// Pendant une requête HTMX, la scène laisse la place à la bulle « Coach écrit… ».
document.addEventListener("htmx:beforeRequest", () => {
  document.body.classList.add("attend");
  const attente = document.getElementById("attente");
  if (!attente) return;
  descendre(attente);
  grandir(attente);
  depuisAttente = attente.offsetHeight;
});
// Avant qu'un nouvel écran remplace la scène, ses bulles visibles passent dans l'historique, copiées sans leurs
// attributs actifs (Alpine, HTMX) ni identifiants, pour ne rien dupliquer ni déclencher.
const nettoyer = (el) => {
  for (const a of [...el.attributes]) {
    if (/^(x-|hx-|id$|name$|for$|popover)/.test(a.name)) el.removeAttribute(a.name);
  }
};
document.addEventListener("htmx:beforeSwap", (e) => {
  const historique = document.getElementById("historique");
  if (!historique || e.detail.target.id !== "scene" || !e.detail.shouldSwap) return;
  for (const bulle of e.detail.target.querySelectorAll(".bulle:not([hidden])")) {
    clearInterval(bulle._minuteur);
    const copie = bulle.cloneNode(true);
    [copie, ...copie.querySelectorAll("*")].forEach(nettoyer);
    copie.classList.remove("is-typing");
    copie.classList.add("is-done");
    passer(copie, true);
    historique.append(copie);
  }
});
document.addEventListener("htmx:afterRequest", () => document.body.classList.remove("attend"));

document.addEventListener("alpine:init", () => {
  Alpine.data("sequence", () => ({
    index: 0,
    peutInstaller: false,
    init() {
      if (appInstallee()) this.$el.querySelectorAll("[data-installer]").forEach((e) => e.remove());
      this.peutInstaller = Boolean(installation);
      window.addEventListener("installable", () => {
        this.peutInstaller = true;
      });
      this.bulles = Array.from(this.$el.querySelectorAll(".bulle"));
      this.bulles.forEach((b) => (b.hidden = true));
      quandCoachPret(() => this.montrer(0));
    },
    montrer(i) {
      this.index = i;
      // Une bulle data-efface ouvre une nouvelle conversation : ce qui précède disparaît.
      const debut = this.bulles.findLastIndex((b, k) => k <= i && b.hasAttribute("data-efface"));
      if (debut >= 0) document.getElementById("historique")?.replaceChildren();
      const nouvelle = this.bulles[i].hidden;
      this.bulles.forEach((b, k) => {
        b.getAnimations().forEach((a) => a.cancel());
        if (k > i) retrecir(b);
        else b.hidden = k < debut;
        passer(b, k < i);
      });
      if (nouvelle) grandir(this.bulles[i], depuisAttente);
      depuisAttente = 0;
      ecrireBulle(this.bulles[i]);
      descendre(this.bulles[i]);
    },
    // Clic dans la bulle : termine le texte, ou passe à la suivante s'il y a une flèche.
    avancer(event) {
      const bulle = this.bulles[this.index];
      // Un bouton (Continuer, Changer le temps…) a déjà changé de bulle : son clic, remonté jusqu'à l'ancienne
      // bulle, ne doit pas finir d'un coup le texte de la nouvelle.
      if (event.currentTarget !== bulle) return;
      if (bulle.classList.contains("is-typing")) return finirBulle(bulle);
      if (event.target.closest("button, a, input, textarea, label")) return;
      if (bulle.querySelector(".bulle-suivant")) this.suivante();
    },
    suivante() {
      if (this.index < this.bulles.length - 1) this.montrer(this.index + 1);
    },
    precedente() {
      if (this.index > 0) this.montrer(this.index - 1);
    },
    get sansInstaller() {
      return !this.peutInstaller;
    },
    async installer() {
      installation.prompt();
      const { outcome } = await installation.userChoice;
      installation = null;
      this.peutInstaller = false;
      if (outcome === "accepted") this.suivante();
    },
    plusTard() {
      sessionStorage.setItem("installer", "plus-tard");
      this.suivante();
    },
    plusDemander() {
      localStorage.setItem("installer", "non");
      this.suivante();
    },
  }));

  // Bouton Strava. Dans l'app installée, le retour de Strava s'ouvre dans le navigateur, qui a d'autres cookies :
  // on ouvre Strava à part et on demande au serveur, toutes les 2 s et au retour dans l'app, si c'est fait.
  Alpine.data("strava", () => ({
    attend: false,
    get cible() {
      return dansLApp() ? "_blank" : null;
    },
    ouvrir() {
      if (!dansLApp() || this.attend) return;
      this.attend = true;
      setInterval(() => this.verifier(), 2000);
      document.addEventListener("visibilitychange", () => this.verifier());
    },
    async verifier() {
      if (document.hidden) return;
      const r = await fetch("/strava/attente").catch(() => null);
      if (r && r.status === 200) location.assign("/");
    },
  }));

  // Jauge (énergie, attitude) : toucher ou glisser le long de la piste coche le cran le plus proche (les radios font le reste).
  Alpine.data("jauge", () => ({
    tient: false,
    choisir(event) {
      const crans = this.$el.querySelectorAll("input[type=radio]");
      const piste = event.currentTarget.getBoundingClientRect();
      const i = Math.round(((event.clientX - piste.left) / piste.width) * crans.length - 0.5);
      const cran = crans[Math.min(crans.length - 1, Math.max(0, i))];
      if (!cran.checked) cran.checked = true;
    },
    saisir(event) {
      this.tient = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      this.choisir(event);
    },
    glisser(event) {
      if (this.tient) this.choisir(event);
    },
    lacher() {
      this.tient = false;
    },
  }));

  // Temps disponible : ± 10 min, ou saisie directe des heures et des minutes. Bornes identiques au serveur.
  Alpine.data("duree", () => ({
    minutes: 60,
    init() {
      this.minutes = parseInt(this.$el.dataset.minutes, 10) || 60;
    },
    borner(m) {
      return Math.min(300, Math.max(10, m));
    },
    get h() {
      return String(Math.floor(this.minutes / 60));
    },
    get m() {
      return String(this.minutes % 60).padStart(2, "0");
    },
    plus() {
      this.minutes = this.borner(this.minutes + 10);
    },
    moins() {
      this.minutes = this.borner(this.minutes - 10);
    },
    majH(event) {
      const h = parseInt(event.target.value, 10);
      if (!Number.isNaN(h)) this.minutes = this.borner(h * 60 + (this.minutes % 60));
      event.target.value = this.h;
    },
    majM(event) {
      const m = parseInt(event.target.value, 10);
      if (!Number.isNaN(m)) this.minutes = this.borner(Math.floor(this.minutes / 60) * 60 + Math.min(59, m));
      event.target.value = this.m;
    },
    selectionner(event) {
      event.target.select();
    },
    valider(event) {
      event.target.blur();
    },
  }));

  // Avatar Rive : la variable IsTalking du view model bascule entre les boucles « idle » et « talking ».
  Alpine.data("avatar", () => ({
    toucher() {
      Sons.jouer("bulle");
    },
    init() {
      if (!window.rive) return annoncerCoach(); // l'image fixe reste
      rive.RuntimeLoader.setWasmUrl(this.$el.dataset.wasm);
      rive.RuntimeLoader.setWasmFallbackUrl(this.$el.dataset.wasm); // jamais le CDN par défaut
      const anim = new rive.Rive({
        src: this.$el.dataset.src,
        canvas: this.$refs.toile,
        stateMachine: "State Machine 1",
        autoplay: !mouvementReduit(),
        autoBind: true,
        onLoad: () => {
          // Au moins 3 pixels par point : l'avatar reste net quand on zoome.
          const net = () => anim.resizeDrawingSurfaceToCanvas(Math.max(window.devicePixelRatio, 3));
          net();
          window.addEventListener("resize", net);
          const parle = anim.viewModelInstance?.boolean("IsTalking");
          if (parle) parle.value = coachParle;
          window.addEventListener("coach:parle", (e) => {
            if (parle) parle.value = e.detail;
          });
          // L'image fixe s'efface une fois la première image dessinée (deux images plus tard), sans trou.
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              this.$refs.image.hidden = true;
              annoncerCoach();
            }),
          );
        },
        onLoadError: annoncerCoach,
      });
    },
  }));

  // Toast : window.dispatchEvent(new CustomEvent("toast", { detail: "Enregistré" }))
  Alpine.data("toast", () => ({
    visible: false,
    message: "",
    timer: null,
    show(event) {
      this.message = event.detail;
      this.visible = true;
      clearTimeout(this.timer);
      this.timer = setTimeout(() => (this.visible = false), 3500);
    },
  }));
});

// Erreurs HTMX → toast (le serveur renvoie un texte court pour les requêtes HTMX en erreur).
const toast = (message) => window.dispatchEvent(new CustomEvent("toast", { detail: message }));
document.addEventListener("htmx:responseError", (e) => toast(e.detail.xhr.responseText || document.body.dataset.erreur));
document.addEventListener("htmx:sendError", () => toast(document.body.dataset.horsLigne));

// PWA : service worker (HTTPS ou localhost uniquement).
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  navigator.serviceWorker.register("/sw.js").catch(() => {});
}
