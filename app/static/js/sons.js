// Sons de l'interface, synthétisés par Web Audio (aucun fichier à charger) :
//   tic   → doigt posé sur un bouton
//   bulle → doigt posé sur Coach
// Sans latence : le contexte, la réverbération et les bruits sont préparés au chargement ; le navigateur garde le
// son coupé jusqu'au premier geste, qu'on guette (iOS ne débloque qu'au doigt levé : pointerup/touchend). Un son de
// geste demandé avant ce réveil est posé à l'instant présent du contexte, figé tant qu'il dort : il part au réveil.

const Sons = (() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return { jouer() {} };
  const c = new AC({ latencyHint: "interactive" });

  // Aigus adoucis → volume général → sortie ; chaque son dose en plus un envoi vers une réverbération courte.
  const doux = c.createBiquadFilter();
  doux.type = "lowpass";
  doux.frequency.value = 5000;
  doux.Q.value = 0.5;
  const general = c.createGain();
  general.gain.value = 0.8;
  doux.connect(general).connect(c.destination);
  const salle = c.createConvolver();
  const ir = c.createBuffer(2, c.sampleRate * 0.6, c.sampleRate);
  for (let k = 0; k < 2; k++) {
    const d = ir.getChannelData(k);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 4;
  }
  salle.buffer = ir;
  salle.connect(c.destination);

  // Impulsion d'un échantillon (le tic), préparée une fois.
  const clic = c.createBuffer(1, 64, c.sampleRate);
  clic.getChannelData(0).set([1, -0.6]);

  // Une voie par son : enveloppe de volume, vers la sortie et (dosé) vers la réverbération.
  function voie(t, pic, attaque, duree, reverb) {
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(pic, t + attaque);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
    g.connect(doux);
    const envoi = c.createGain();
    envoi.gain.value = reverb;
    g.connect(envoi).connect(salle);
    return g;
  }
  function note(t, f1, f2, glisse, duree, pic, attaque) {
    const o = c.createOscillator();
    o.frequency.setValueAtTime(f1, t);
    o.frequency.exponentialRampToValueAtTime(f2, t + glisse);
    o.connect(voie(t, pic, attaque, duree, 0.18));
    o.start(t);
    o.stop(t + duree + 0.02);
  }

  const SONS = {
    bulle(t) {
      note(t, 180, 520, 0.09, 0.14, 0.14, 0.004);
    },
    // Impulsion dans un filtre résonant à 2,2 kHz : net, sans grain de souffle.
    tic(t) {
      const s = c.createBufferSource();
      s.buffer = clic;
      const f = c.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = 2200;
      f.Q.value = 9;
      const g = c.createGain();
      g.gain.setValueAtTime(10, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);
      g.connect(doux);
      const envoi = c.createGain();
      envoi.gain.value = 0.14;
      g.connect(envoi).connect(salle);
      s.connect(f).connect(g);
      s.start(t);
    },
  };

  const reveiller = () => {
    if (c.state !== "running") c.resume().catch(() => {});
  };
  for (const type of ["pointerdown", "pointerup", "touchend", "keydown"]) {
    addEventListener(type, reveiller, { capture: true, passive: true });
  }
  return {
    jouer(nom) {
      reveiller();
      SONS[nom](c.currentTime);
    },
  };
})();

// Tic au doigt posé (pointerdown, ~100 ms avant le click) sur tout bouton ; Coach a sa bulle (app.js).
const estBouton = (el) => el.closest("button, .btn");
document.addEventListener(
  "pointerdown",
  (e) => {
    if (e.button === 0 && estBouton(e.target)) Sons.jouer("tic");
  },
  { capture: true },
);
document.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && !e.repeat && estBouton(e.target)) Sons.jouer("tic");
});
