/* La vieille télé du service après-vente : le héros en gros pixels réagit à ce que la manette envoie.
   Une panne = une petite scène dans PANNES_TELE. Le héros fait 8 × 11 pixels, l'écran 48 × 36. */
const TELE = { l: 48, h: 36, sol: 29, x: 20 };
const TEINTES = { ...COULEURS, n: "#14142a", m: "#a8653a", e: "#4aa564", i: "#fff3b0", a: "#7fd4ff", c: "#8fd3f4", f: "#74b98a", t: "#ff8c1a" };
const DEBOUT = ["..yyyy..", ".yyyyyy.", ".osssso.", ".skssks.", ".ssssss.", "..bbbb..", ".bbbbbb.", "s.bbbb.s", "..bkkb..", "..k..k..", ".oo..oo."];
const VICTOIRE = ["s..yyyy..s", "s.yyyyyy.s", "b.osssso.b", "b.skssks.b", "bbssssssbb", ".bbbbbbbb.", "...bbbb...", "...bbbb...", "...bkkb...", "...k..k...", "..oo..oo.."];
const YEUX = ".skssks.", FERMES = ".ssssss.";
const LUTINS = {
  debout: DEBOUT,
  pas1: [...DEBOUT.slice(0, 8), "..bkkb..", "...kk...", "..oooo.."],
  pas2: [...DEBOUT.slice(0, 7), ".sbbbbs.", "..bkkb..", ".k....k.", "oo....oo"],
  victoire: VICTOIRE,
  assis: ["..yyyy..", ".yyyyyy.", ".osssso.", YEUX, ".ssssss.", ".bbbbbb.", "sbbbbbbs", "..kkkkoo"],
  baille: ["..yyyy..", ".yyyyyy.", ".osssso.", ".ssssss.", ".ssrrss.", ".bbrrbb.", "sbbbbbbs", "..kkkkoo"],
  boude1: ["..yyyy..", ".yyyyyy.", ".osssso.", YEUX, ".ssssss.", "..bbbb..", ".bbbbbb.", ".bssssb.", ".ssbbss.", "..bkkb..", "..k..k..", ".oo..oo."],
  boude2: ["..yyyy..", ".yyyyyy.", ".osssso.", FERMES, ".ssssss.", "..bbbb..", ".bbbbbb.", ".bssssb.", ".ssbbss.", "..bkkb..", "..k...oo", ".oo....."],
  froid: ["..yyyy..", ".yyyyyy.", ".oaaaao.", ".akaaka.", ".awwwwa.", "..bbbb..", ".baabab.", "..bbbb..", "..bkkb..", "...kk...", "..oooo.."],
  note: ["..www", "..w.w", "..w..", "www..", "www.."],
  dodo: ["www", "..w", ".w.", "w..", "www"],
};
LUTINS.gris = ["........", ...DEBOUT.slice(0, 10).map(l => l.replace(/[ysb]/g, c => ({ y: "l", s: "g", b: "g" })[c]).replace(/o/g, "k"))];
// Presque éteint : il ne reste que ses yeux, qui flottent, et ses chaussures.
LUTINS.disparu = DEBOUT.map((l, i) => i === 2 ? ".ww..ww." : i === 3 ? ".wk..wk." : i === 10 ? l : "........");

function ecranPixels(toile) {
  const ctx = toile.getContext("2d");
  const e = {
    r(x, y, l, h, c) { ctx.fillStyle = TEINTES[c] || c; ctx.fillRect(Math.round(x), Math.round(y), Math.round(l), Math.round(h)); },
    lutin(nom, x, y, miroir = false) {
      const lignes = LUTINS[nom], L = lignes[0].length;
      x = Math.round(x); y = Math.round(y);
      lignes.forEach((ligne, j) => { for (let i = 0; i < L; i++) { const c = TEINTES[ligne[miroir ? L - 1 - i : i]]; if (c) { ctx.fillStyle = c; ctx.fillRect(x + i, y + j, 1, 1); } } });
    },
    // Le héros est placé par le bas : y = le sol.
    heros(nom, x = TELE.x, sol = TELE.sol, miroir = false) { const l = LUTINS[nom]; e.lutin(nom, x - (l[0].length - 8) / 2, sol - l.length, miroir); },
    etoiles(x, y, t) { for (let i = 0; i < 3; i++) { const a = t * 5 + i * 2.1; e.r(x + 4 + Math.cos(a) * 7, y + Math.sin(a) * 2, 2, 2, i % 2 ? "w" : "y"); } },
    exclame(x, y) { e.r(x, y, 2, 4, "r"); e.r(x, y + 5, 2, 2, "r"); },
    fete(t) { const c = ["y", "w", "#a8f0b8", "r"]; for (let i = 0; i < 16; i++) e.r((i * 13 + 5) % 48 + Math.sin(t * 3 + i), (i * 11 + t * (16 + i % 6)) % 40 - 3, 2, 2, c[i % 4]); },
  };
  return e;
}
const clignote = (t, periode) => Math.floor(t / periode) % 2 === 0;
const course = t => clignote(t, .09) ? "pas1" : "pas2";
const marche = t => clignote(t, .2) ? "pas1" : "debout";

// Le paysage défile quand le héros avance : d = la distance parcourue.
function paysage(e, d) {
  const place = (x, pas, vitesse) => ((x - d * vitesse) % pas + pas) % pas - 14;
  e.r(0, 0, 48, 36, "c");
  for (const [x, y] of [[8, 4], [44, 8]]) { const p = place(x, 72, .25); e.r(p + 2, y, 5, 2, "w"); e.r(p, y + 2, 10, 2, "w"); }
  for (const x of [4, 40]) { const p = place(x, 76, .5); e.r(p, 23, 22, 6, "f"); e.r(p + 4, 20, 13, 3, "f"); }
  for (const x of [20, 58]) { const p = place(x, 76, 1); e.r(p + 3, 23, 2, 6, "o"); e.r(p, 16, 8, 7, "v"); e.r(p + 1, 14, 6, 2, "v"); e.r(p + 1, 17, 3, 2, "e"); }
  e.r(0, 29, 48, 7, "m"); e.r(0, 29, 48, 2, "v"); for (let i = 0; i < 5; i++) e.r(place(i * 14, 70, 1), 32 + i % 2 * 2, 3, 1, "o");
}

/* Les réactions du héros, une par panne. t : secondes depuis l'arrivée du client. geste et signal : de 0 à 1 (js/manettes.js). */
const PANNES_TELE = {
  // Il court sans s'arrêter, en sueur.
  soda(e, t) { e.heros(course(t)); for (let i = 0; i < 3; i++) { const a = (t * 1.6 + i / 3) % 1; e.r(18 - a * 9, 17 - Math.sin(a * 3) * 4 + i, 1, 2, "a"); e.r(16 - i * 4, 27 - (i + Math.floor(t * 20)) % 3, 2, 2, "w"); } },
  // Le hoquet : un petit bond à chaque fois que le signal passe.
  oxyde(e, t, geste, signal) { const saute = signal ? Math.sin(t % .7 / .3 * Math.PI) * 6 : 0; e.heros(signal ? "victoire" : "debout", TELE.x, TELE.sol - saute); if (signal) { e.r(31, 3, 15, 7, "w"); e.r(30, 9, 3, 2, "w"); [[33, 4, 1, 5], [35, 4, 1, 5], [34, 6, 1, 1], [37, 4, 1, 5], [39, 4, 1, 5], [40, 4, 2, 1], [40, 8, 2, 1]].forEach(l => e.r(...l, "k")); e.r(43, 4, 1, 3, "r"); e.r(43, 8, 1, 1, "r"); } },
  // Il s'assoit et bâille.
  lamelle(e, t) { const b = t % 2.4 > 1.2; e.heros(b ? "baille" : "assis"); if (b) for (let i = 0; i < 2; i++) { const a = (t % 2.4 - 1.2) / 1.2; e.lutin("dodo", 29 + i * 6 + a * 3, 16 - i * 6 - a * 4); } },
  // Il part tout seul et se cogne au mur.
  usure(e, t) {
    e.r(36, 6, 12, 23, "#b3552f"); for (let j = 0; j < 6; j++) for (let i = 0; i < 2; i++) e.r(36 + i * 7 - j % 2 * 3 + 1, 7 + j * 4, 6, 3, "#cf6a3d"); e.r(33, 5, 3, 31, "c"); e.r(33, 29, 3, 2, "v"); e.r(33, 31, 3, 5, "m");
    const k = t % 3.2, x = Math.min(27, 2 + k * 16), choc = k - 25 / 16;
    if (choc < 0) e.heros(marche(t), x); else { const recul = Math.min(4, choc * 26); e.heros("debout", x - recul, TELE.sol - Math.max(0, Math.sin(Math.min(1, choc * 4) * Math.PI) * 3)); e.etoiles(x - recul, 14, t); if (choc < .3) e.r(34, 17, 2, 4, "y"); }
  },
  // Il grelotte, tout bleu.
  poussiere(e, t) { e.heros("froid", TELE.x + (clignote(t, .06) ? 1 : 0)); for (const [x, s] of [[13, 1], [32, -1]]) for (let i = 0; i < 3; i++) e.r(x + (clignote(t + i * .06, .12) ? s : 0), 18 + i * 3, 2, 1, "w"); for (let i = 0; i < 7; i++) e.r((i * 17 + Math.sin(t + i) * 3) % 48, (i * 9 + t * 8) % 29, 1, 1, "w"); },
  // On a lâché, mais il continue et s'affole.
  ressort(e, t, geste) { const affole = !geste; e.heros(affole ? clignote(t, .18) ? "victoire" : "pas2" : course(t), TELE.x, TELE.sol); if (affole) { e.exclame(23, 8); e.r(9, 20, 5, 1, "w"); e.r(7, 24, 7, 1, "w"); } },
  // Il boude, les bras croisés, et tape du pied.
  dessoude(e, t) { e.heros(clignote(t, .3) ? "boude1" : "boude2"); if (t % 2 > 1) for (let i = 0; i < 3; i++) if (t % 2 > 1 + i * .25) e.r(30 + i * 4, 15, 2, 2, "k"); },
  // Il disparaît dès qu'on secoue : il ne reste que ses yeux et ses chaussures.
  secousse(e, t, geste, signal) {
    if (!geste || signal) { e.heros("debout"); return; }
    e.heros("disparu"); e.exclame(23, 6);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = 7 + t % .5 * 8; e.r(24 + Math.cos(a) * q, 23 + Math.sin(a) * q * .8, 2, 2, i % 2 ? "w" : "i"); }
  },
  // Tout est gris, la pile clignote.
  piles(e, t) { e.r(0, 0, 48, 36, "#55586e"); e.r(0, 29, 48, 7, "#3c3e50"); e.heros("gris"); if (clignote(t, .5)) { e.r(17, 6, 14, 8, "w"); e.r(31, 8, 2, 4, "w"); e.r(18, 7, 12, 6, "n"); e.r(19, 8, 2, 4, "r"); } },
};
// Le monde avance avec ces pannes ; avec les autres, le héros reste sur place.
const AVANCENT = ["soda", "ressort", "oxyde", "poussiere"];

/* ---------- L'animation, à 30 images par seconde ---------- */
let tele = null; // { rang, debut, distance, avant } : remis à zéro à chaque client
let imageAvant = 0;
function animerTele(maintenant) {
  requestAnimationFrame(animerTele);
  if (maintenant - imageAvant < 31) return;
  imageAvant = maintenant;
  rafraichirTele(maintenant);
}
// Aussi appelé par afficher() : la page redessinée retrouve tout de suite ses pièces et son texte.
function rafraichirTele(maintenant = performance.now()) {
  const toile = $("tele");
  if (!toile) return;
  const s = partie.sav, p = panneEnCours(), cle = `${p.objet}-${s.rang}-${s.reparee}`;
  if (!tele || tele.cle !== cle || tele.toile !== toile) tele = { cle, toile, e: ecranPixels(toile), debut: maintenant, distance: 0, avant: maintenant };
  // L'heure d'une image peut être un peu en avance sur celle du clic : jamais de temps négatif.
  dessinerTele(p, Math.max(0, maintenant - tele.debut) / 1000, Math.max(0, maintenant - tele.avant) / 1000, s.reparee);
  tele.avant = maintenant;
}
function dessinerTele(p, t, duree, reparee) {
  const panne = reparee ? "" : p.objet, e = tele.e;
  // Le client arrive et montre d'abord sa panne au repos. Une fois réparée, on teste la manette tout de suite.
  const geste = reparee ? Math.min(1, t / .2) : gesteEnCours(t), signal = signalManette(panne, geste, t);
  if (AVANCENT.includes(panne)) tele.distance += duree * signal * (panne === "poussiere" ? 8 : 34);
  paysage(e, tele.distance);
  if (reparee) { e.fete(t); e.heros(clignote(t, .16) ? "victoire" : "pas2", TELE.x + Math.sin(t * 8) * 3, TELE.sol - Math.abs(Math.sin(t * 9)) * 5); }
  else PANNES_TELE[panne](e, t, geste, signal);
  document.querySelectorAll(".manette").forEach(m => animerManette(m, p.groupe, m.dataset.panne, geste, t));
  const texteS = `${Math.round(signal * 20) * 5} %`; // de 5 en 5 : un nombre qui change trop vite ne se lit pas
  if ($("signal-tele").textContent !== texteS) $("signal-tele").textContent = texteS;
  const texteG = reparee ? "Ça marche !" : geste ? GROUPES[p.groupe].geste : "On ne touche à rien.";
  if ($("geste-tele").textContent !== texteG) $("geste-tele").textContent = texteG;
}
requestAnimationFrame(animerTele);

const televiseur = () => `<div class="tele" data-cle="tele" role="img" aria-label="Sur la télé, le héros réagit à la manette"><p id="geste-tele">On ne touche à rien.</p>
  <canvas id="tele" width="${TELE.l}" height="${TELE.h}"></canvas><p class="signal-tele">Signal : <b id="signal-tele">0 %</b></p></div>`;
