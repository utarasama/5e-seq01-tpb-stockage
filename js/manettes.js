/* Les manettes ouvertes du service après-vente. Mêmes dessins que la mission « Restaurer » du TP A.
   dessinerManette(groupe, panne) dessine ; sans panne, c'est le modèle en bon état. sens : le côté où l'on pousse. animerManette() fait bouger les pièces. */
const TRAIT = 'stroke="#111" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
const EPAIS = TRAIT.replace('"6"', '"11"');
const FONCE = "#3b3b3b", MOYEN = "#8d8d8d", PALE = "#d9d9d9", OXYDE = "#5f6b34", CASSE = "#b4511e", SODA = "#7a3b12", POUSSIERE = "#9b8b78", ACIDE = "#35c4b5";
const PIVOT = { x: 310, y: 268 };
const polaire = (angle, r) => [PIVOT.x + r * Math.sin(angle * Math.PI / 180), PIVOT.y + r * Math.cos(angle * Math.PI / 180)]; // 0 = vers le bas
const trace = points => "M" + points.map(p => p.map(n => n.toFixed(1)).join(" ")).join(" L");
const zigzag = (x0, x1, y, dents = 6, haut = 20) => trace([[x0, y], [x0 + 8, y], ...Array.from({ length: dents }, (_, i) => [x0 + 8 + (x1 - x0 - 16) * (i + .5) / dents, y + (i % 2 ? haut : -haut)]), [x1 - 8, y], [x1, y]]);
const rond = (x, y, r, couleur, plus = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${couleur}" ${plus}/>`;

// Les zones à cliquer, dans les coordonnées du dessin : [nom, [x, y, largeur, hauteur]]
const BOITE = { x: 40, y: 20, l: 540, h: 545 }, BOITE_WII = { x: 50, y: 30, l: 575, h: 545 };
const zonesManette = (b, zones) => Object.fromEntries(Object.entries(zones).map(([id, [nom, [x, y, l, h]]]) => [id, [nom, [(x - b.x) / b.l * 100, (y - b.y) / b.h * 100, l / b.l * 100, h / b.h * 100]]]));
const ZONES_MANETTE = {
  contact: zonesManette(BOITE, { manche: ["Le manche", [215, 30, 190, 200]], gauche: ["Le contact de gauche", [78, 365, 172, 172]], droite: ["Le contact de droite", [370, 365, 172, 172]] }),
  resistance: zonesManette(BOITE, { manche: ["Le manche", [195, 62, 230, 176]], ressorts: ["Les ressorts", [78, 316, 464, 68]], resistance: ["La résistance", [118, 390, 384, 146]] }),
  capteur: zonesManette(BOITE_WII, { boutons: ["Les boutons", [66, 64, 140, 178]], capteur: ["Le capteur de mouvement", [262, 128, 332, 278]], piles: ["Les piles", [66, 366, 140, 168]] }),
};

/* ---------- Joystick : deux contacts ---------- */
const lame = (cx, haut) => `M${cx - 72} 444 C${cx - 66} 410 ${cx - 40} ${haut} ${cx} ${haut} C${cx + 40} ${haut} ${cx + 66} 410 ${cx + 72} 444`;
// La lamelle tordue s'est enroulée d'un seul côté : elle ne touche plus le plot, même quand la barre descend.
const LAME_TORDUE = "M92 444 C70 398 100 366 126 386 C146 404 122 436 100 416";
function contact(cx, panne) {
  const couleur = panne === "oxyde" ? OXYDE : "#111";
  const taches = panne === "oxyde" ? [[-48, 412], [-26, 394], [-4, 386], [22, 392], [46, 410], [60, 430], [-62, 434]].map(([x, y], i) => rond(cx + x, y, 9 + i % 3 * 3, i % 2 ? "#8fbf8a" : "#4a4a1c")).join("")
      + `<path d="M${cx - 20} 440l12 -10l10 12l12 -8v20h-34z" fill="${OXYDE}"/>`
    : panne === "soda" ? `<path d="M${cx - 84} 424Q${cx - 60} 396 ${cx - 30} 404Q${cx} 388 ${cx + 34} 402Q${cx + 70} 396 ${cx + 84} 428Q${cx + 86} 462 ${cx + 66} 466Q${cx + 62} 520 ${cx + 48} 520Q${cx + 36} 518 ${cx + 38} 468Q${cx + 8} 464 ${cx + 6} 496Q${cx} 510 ${cx - 8} 496Q${cx - 8} 464 ${cx - 40} 468Q${cx - 42} 534 ${cx - 56} 534Q${cx - 70} 532 ${cx - 66} 466Q${cx - 90} 458 ${cx - 84} 424Z" fill="${SODA}" fill-opacity=".72" stroke="#4a2208" stroke-width="5"/>
        ${[[-48, 430, 8], [30, 428, 10], [56, 448, 6], [-12, 446, 6]].map(([x, y, r]) => rond(cx + x, y, r, "#e9b27c")).join("")}` : "";
  return `<path class="plot" d="M${cx - 24} 458V402H${cx + 24}V458Z" fill="${MOYEN}" ${TRAIT}/>
    <path class="lame" d="${panne === "lamelle" ? LAME_TORDUE : lame(cx, 384)}" fill="none" stroke="${couleur}" stroke-width="12" stroke-linecap="round"/><g class="taches">${taches}</g>`;
}
function joystick(panne) {
  return `<rect x="70" y="250" width="480" height="295" rx="10" fill="#fff" ${EPAIS}/>
    <path d="M100 474h20v66h-20zM500 474h20v66h-20z" fill="#111"/><path d="M74 458H546V474H74Z" fill="${MOYEN}" ${TRAIT}/>
    ${contact(164, panne === "lamelle" ? panne : "")}${contact(456, panne === "lamelle" ? "" : panne)}
    <circle cx="310" cy="268" r="60" fill="${MOYEN}" ${TRAIT}/>
    <g class="barre"><path d="M296 268H324V340H296Z" fill="#fff" ${TRAIT}/><path d="M150 332H470V356H150Z" fill="#fff" ${TRAIT}/><path d="M146 354H184L178 378H152ZM436 354H474L468 378H442Z" fill="#fff" ${TRAIT}/></g>
    <g class="levier"><path d="M294 268H326V230H294Z" fill="#fff" ${TRAIT}/><path d="M278 60Q278 44 294 44H326Q342 44 342 60L346 236H274Z" fill="${FONCE}" ${EPAIS}/><path d="M294 68L292 214" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>
    ${rond(310, 268, 24, "#fff", TRAIT)}${rond(310, 268, 6, "#111")}`;
}

/* ---------- Joystick analogique : une résistance et deux ressorts ---------- */
function analogique(panne) {
  const arc = (a0, a1) => { const a = Array.from({ length: 27 }, (_, i) => a0 + (a1 - a0) * i / 26); return trace([...a.map(x => polaire(x, 192)), ...a.reverse().map(x => polaire(x, 244))]) + "Z"; };
  const piste = trace(Array.from({ length: 27 }, (_, i) => polaire(-49 + 98 * i / 26, 218 + (i % 26 ? 15 * (-1) ** i : 0))));
  // Usée : la piste a disparu au milieu, il ne reste que des rayures et des miettes.
  const usure = panne !== "usure" ? "" : `<path d="${arc(-21, 21)}" fill="#fff" stroke="${CASSE}" stroke-width="5" stroke-dasharray="9 8"/>
    ${[199, 210, 221, 232].map((r, i) => `<path d="${trace([-17 + i * 3, -8, 0, 8, 14 + i].map(a => polaire(a, r)))}" fill="none" stroke="${i % 2 ? MOYEN : CASSE}" stroke-width="4"/>`).join("")}
    ${[[250, 526], [276, 534], [302, 527], [334, 535], [362, 526], [386, 533]].map(([x, y]) => `<path d="M${x} ${y}l8 -7l6 8z" fill="#111"/>`).join("")}`;
  const flocon = (a, r, t) => { const [x, y] = polaire(a, r); return [[0, 0, 15], [14, -7, 11], [-14, 4, 12], [5, 11, 10], [-6, -11, 9]].map(([dx, dy, q]) => rond(x + dx * t, y + dy * t, q * t, POUSSIERE)).join("") + `<path d="M${x - 24 * t} ${y - 9}q12 -16 22 0t24 -4M${x - 16 * t} ${y + 9}q14 12 34 -2" fill="none" stroke="#5f5346" stroke-width="4" stroke-linecap="round"/>`; };
  const poussiere = panne !== "poussiere" ? "" : [[-43, 216, 1.1], [-27, 224, 1.25], [-10, 212, 1], [9, 224, 1.3], [26, 214, 1.1], [42, 220, 1.2]].map(x => flocon(...x)).join("");
  return `<rect x="70" y="250" width="480" height="295" rx="10" fill="#fff" ${EPAIS}/>
    <path d="${arc(-52, 52)}" fill="${PALE}" ${TRAIT}/><path d="${piste}" fill="none" ${TRAIT}/>${usure}${poussiere}
    ${[-52, 52].map(a => { const [x, y] = polaire(a, 218), s = Math.sign(a); return `<path d="M${x} ${y}L${x + 26 * s} ${y + 6}V540" fill="none" stroke="#111" stroke-width="9" stroke-linejoin="round"/>`; }).join("")}
    <path class="ressort0" fill="none" ${TRAIT}/>${panne === "ressort"
      ? `<path d="M545 352L537 352L527 372L509 334L494 370L486 350" fill="none" stroke="${CASSE}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path class="bout" fill="none" stroke="${CASSE}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`
      : `<path class="ressort1" fill="none" ${TRAIT}/>`}
    <circle cx="310" cy="268" r="50" fill="${MOYEN}" ${TRAIT}/>
    <g class="barre"><path d="M294 268H326L322 424H298Z" fill="#fff" ${TRAIT}/><path d="M288 420H332L310 474Z" fill="#111"/></g>
    <g class="levier"><path d="M286 250H334L330 120H290Z" fill="${FONCE}" ${TRAIT}/><path d="M222 104Q222 90 240 88Q310 74 380 88Q398 90 398 104L386 128H234Z" fill="${FONCE}" ${EPAIS}/><path d="M252 106Q310 98 368 106" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>
    ${rond(310, 268, 24, "#fff", TRAIT)}${rond(310, 268, 6, "#111")}`;
}

/* ---------- Manette Wii : un capteur de mouvement et des piles ---------- */
function wii(panne) {
  const coule = panne === "piles", lache = panne === "secousse", decolle = panne === "dessoude";
  // Chaque pile est poussée par un ressort. Ressort écrasé : la pile ne le touche plus, et elle bouge quand on secoue.
  const pile = (x, i) => { const ecrase = lache && i; return `<path d="${ecrase ? `M${x + 1} 513l33 -5l-31 -4l28 -5` : `M${x + 18} 478l-12 6l24 7l-24 7l24 7l-12 7`}" fill="none" stroke="${ecrase ? "#d8402f" : "#111"}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    <g class="${ecrase ? "libre" : ""}"><path d="M${x + 11} 386h14v10h-14z" fill="#111"/><rect x="${x}" y="394" width="36" height="84" rx="5" fill="#2f8a4b" ${TRAIT}/><path d="M${x + 3} 416h30v-19h-30z" fill="#ffd23f"/><path d="M${x + 18} 430v16M${x + 10} 438h16" stroke="#fff" stroke-width="4"/></g>`; };
  const croute = !coule ? "" : `<path d="M82 512Q80 470 96 476Q104 448 116 470Q124 440 136 466Q146 446 156 468Q170 446 178 474Q194 472 190 512Q186 524 176 516Q170 548 160 518Q146 526 138 516Q132 560 122 518Q104 526 82 512Z" fill="${ACIDE}" stroke="#13756b" stroke-width="5" stroke-linejoin="round"/>
    <path d="M94 402Q104 384 118 396Q112 410 104 408ZM150 398Q166 382 178 398Q172 412 160 408Z" fill="${ACIDE}" stroke="#13756b" stroke-width="4"/>${[[98, 498, 6], [118, 488, 8], [142, 496, 6], [164, 488, 8], [180, 500, 5]].map(([x, y, r]) => rond(x, y, r, "#d8fff9")).join("")}`;
  const pattes = [322, 394, 466, 538].map((x, i) => decolle
    ? `<path d="M${x - 4} 326v${[14, 9, 16, 11][i]}" stroke="#111" stroke-width="9" stroke-linecap="round"/><path d="M${x - 15} 384q5 -14 13 -7l6 -5q10 2 11 12z" fill="${CASSE}" ${TRAIT.replace('"6"', '"4"')}/>`
    : `<path d="M${x} 330v46" stroke="#111" stroke-width="9"/><path d="M${x - 17} 384q3 -20 17 -22q14 2 17 22z" fill="#c9cede" ${TRAIT.replace('"6"', '"4"')}/>`).join("");
  const puce = `<path d="M290 160H570V330H290Z" fill="#fff"/><path fill-rule="evenodd" d="M290 160H570V330H290ZM307 177V313H553V177Z" fill="url(#hachures)" ${TRAIT}/>
    <path class="ressort0" fill="none" ${TRAIT}/><path class="ressort1" fill="none" ${TRAIT}/><g class="masse"><path d="M374 203H486V287H374Z" fill="${FONCE}" ${TRAIT}/><text x="430" y="257" text-anchor="middle" fill="#fff" font-size="34" font-weight="700">masse</text></g>`;
  return `<defs><pattern id="hachures" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#fff"/><rect width="4" height="12" fill="#111"/></pattern></defs><g class="mobile">
    <path d="M152 270L318 122M152 312L318 402" ${TRAIT}/>
    <rect x="74" y="60" width="124" height="470" rx="24" fill="#fff" ${EPAIS}/><circle cx="98" cy="88" r="9" fill="#fff" ${TRAIT}/>
    <path d="M124 99h24v21h21v24h-21v21h-24v-21h-21v-24h21z" fill="${FONCE}" ${TRAIT}/>${rond(136, 204, 23, PALE, TRAIT)}
    <path d="M88 254Q136 240 184 254L186 300L182 344Q136 356 92 346L86 300Z" fill="#fff" ${TRAIT}/><path d="M118 276h36v36h-36z" fill="#111"/><path d="M108 284h56M108 294h56M108 304h56" ${TRAIT} fill="none"/>
    <rect x="86" y="376" width="100" height="140" rx="8" fill="#fff" ${TRAIT}/>${pile(94, 0)}${pile(142, 1)}${croute}
    <circle cx="428" cy="262" r="178" fill="#fff" ${EPAIS}/>
    <path d="M286 384H570V404H286Z" fill="#2f8a4b" ${TRAIT}/>${pattes}<g ${decolle ? 'transform="rotate(-4 430 245) translate(0 -6)"' : ""}>${puce}</g></g>`;
}

const DESSIN_MANETTE = { contact: joystick, resistance: analogique, capteur: wii };
function dessinerManette(groupe, panne = "", sens = "") {
  const b = groupe === "capteur" ? BOITE_WII : BOITE;
  return `<svg class="manette" viewBox="${b.x} ${b.y} ${b.l} ${b.h}" data-panne="${panne}" data-sens="${sens}" aria-hidden="true">${DESSIN_MANETTE[groupe](panne)}</svg>`;
}

/* ---------- Ce que la main fait, et ce que la manette envoie ----------
   La télé montre une boucle : on ne touche à rien, puis on se sert de la manette. geste : de 0 (repos) à 1 (à fond). */
const REPOS = 1.5, BOUCLE = 3.6;
function gesteEnCours(t) {
  const k = t % BOUCLE;
  return k < REPOS ? 0 : Math.min(1, (k - REPOS) / .2, (BOUCLE - k) / .2);
}
// Le signal, de 0 à 1. Sans panne : 0 au repos, 1 à fond.
function signalManette(panne, geste, t) {
  return { soda: 1, lamelle: 0, dessoude: 0, piles: 0,
    oxyde: geste > .5 && t % .7 < .3 ? 1 : 0,
    usure: Math.max(.35, geste),
    poussiere: geste ? Math.abs(Math.sin(Math.floor(t * 9) * 12.9)) : 0,
    secousse: geste && t % .5 < .2 ? geste : 0,
    ressort: Math.max(.45, geste) }[panne] ?? geste;
}
// Fait bouger les pièces d'un dessin. Une pièce en panne garde sa panne pendant le geste.
function animerManette(svg, groupe, panne, geste, t) {
  const g = (classe, valeur, attribut = "transform") => { const e = svg.querySelector("." + classe); if (e) e.setAttribute(attribut, valeur); };
  if (groupe === "contact") {
    const sens = svg.dataset.sens === "gauche" ? -1 : 1, a = 9 * sens * geste, descente = Math.sin(a * Math.PI / 180) * 146;
    g("levier", `rotate(${a} 310 268)`); g("barre", `rotate(${a} 310 268)`);
    svg.querySelectorAll(".lame").forEach((l, i) => {
      const cote = i ? 1 : -1, collee = panne === "soda" && i === 1, tordue = panne === "lamelle" && i === 0;
      const haut = collee ? 402 : Math.max(384, 382 + cote * descente), ferme = collee || !tordue && cote * descente > 18;
      if (!tordue) l.setAttribute("d", lame(310 + cote * 146, haut));
      const passe = ferme && !(panne === "oxyde" && i === 1 && !signalManette(panne, geste, t));
      svg.querySelectorAll(".plot")[i].setAttribute("fill", passe ? "#ffd23f" : MOYEN);
      svg.querySelectorAll(".taches")[i].setAttribute("transform", panne === "oxyde" ? `translate(0 ${(haut - 384) * .7})` : "");
    });
  } else if (groupe === "resistance") {
    const a = panne === "ressort" ? 21 + 21 * geste : 42 * geste, bas = 310 - Math.tan(a * Math.PI / 180) * 84;
    g("levier", `rotate(${a} 310 268)`); g("barre", `rotate(${a} 310 268)`);
    g("ressort0", zigzag(75, bas - 15, 352, 8, 18), "d"); g("ressort1", zigzag(bas + 15, 545, 352, 8, 18), "d");
    g("bout", `M${bas + 15} 352L${bas + 25} 352L${bas + 34} 334L${bas + 48} 374L${bas + 60} 344L${bas + 78} 384`, "d");
  } else {
    const onde = Math.sin(t * 4 * Math.PI) * geste, d = panne === "piles" ? 0 : -onde * 30;
    g("mobile", `translate(${onde * 12} 0)`); g("masse", `translate(${d} 0)`);
    g("libre", `translate(${onde * 4} ${geste * (3 + 5 * Math.sin(t * 23))})`);
    g("ressort0", zigzag(309, 372 + d, 245), "d"); g("ressort1", zigzag(488 + d, 551, 245, 6, 20), "d");
  }
}
