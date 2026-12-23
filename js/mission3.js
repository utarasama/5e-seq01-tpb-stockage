/* Mission 3, ouvrir le magasin : servir la file de clients, avec preuve et trois cœurs. */
const COEURS = 3, PLACES = 4;
let partie = null;
const neuve = () => ({ rang: 0, coeurs: COEURS, produit: null, humeur: "neutre", parole: "", ratees: [], prouvees: [], arrive: false, part: false, perte: false });
const clientServi = () => CLIENTS[partie.rang];
const occupe = () => partie.humeur === "content" || partie.coeurs === 0;

/* ---------- Le jeu ---------- */
function nouvellePartie() { clearTimeout(minuteur); partie = neuve(); afficher(); }

// Tant que la preuve n'est pas donnée, changer de console est gratuit et rien n'indique si elle convient.
function proposer(id) {
  if (occupe() || partie.produit === id) return;
  Object.assign(partie, { produit: id, humeur: "neutre", parole: "", ratees: [], prouvees: [], arrive: false, perte: false });
  afficher();
}
const prouve = besoin => partie.prouvees.some(l => l in besoin.lignes);
function prouver(ligne) {
  if (occupe() || !partie.produit || partie.ratees.includes(ligne) || partie.prouvees.includes(ligne)) return;
  const { besoins } = clientServi(), manque = besoins.find(b => !besoinRempli(PRODUIT[partie.produit], b));
  if (manque) { perdreCoeur(manque.refus); return; }
  if (!besoins.some(b => ligne in b.lignes)) {
    partie.ratees.push(ligne);
    perdreCoeur("D’accord, mais ça ne répond pas à ma demande !", true);
    return;
  }
  partie.prouvees.push(ligne);
  if (besoins.every(prouve)) { servir(); return; }
  Object.assign(partie, { humeur: "neutre", parole: "", perte: false });
  afficher();
}
function perdreCoeur(parole, garder = false) {
  partie.coeurs--;
  Object.assign(partie, { humeur: "fache", parole, perte: true, arrive: false });
  if (!garder) Object.assign(partie, { produit: null, prouvees: [] });
  afficher();
  // Le client dit ce qui ne va pas, puis sa bulle revient à sa demande de départ.
  if (partie.coeurs === 0) plusTard(3000, popupPlusDeCoeurs); else plusTard(3000, redemander);
}
// Un clic sur la bulle fait revenir la demande tout de suite.
function redemander() {
  if (occupe() || !partie.parole) return;
  partie.parole = "";
  afficher();
}
function servir() {
  Object.assign(partie, { humeur: "content", parole: clientServi().merci, perte: false });
  afficher();
  plusTard(1300, () => {
    partie.part = true; // le client s'en va avec sa console
    afficher();
    plusTard(500, () => {
      if (partie.rang === CLIENTS.length - 1) { popupFin(); return; }
      partie = { ...neuve(), rang: partie.rang + 1, coeurs: partie.coeurs, arrive: true };
      afficher();
    });
  });
}

/* ---------- Affichage ---------- */
// Le cœur perdu se brise en deux moitiés, et un grand « −1 » s'affiche à côté.
const coeurs = () => `<span class="coeurs" role="img" aria-label="${partie.coeurs} cœurs sur ${COEURS}">` + Array.from({ length: COEURS }, (_, i) =>
  `<span class="coeur">${dessin(i < partie.coeurs ? "coeur" : "coeurVide")}${partie.perte && i === partie.coeurs ? `<i class="moitie">${dessin("coeur")}</i><i class="moitie droite">${dessin("coeur")}</i>` : ""}</span>`).join("") + `</span>`;
const calque = nom => `<img class="calque" src="images/${nom}.png" alt="" draggable="false">`;

// Un personnage : une bande de plusieurs poses, dont le CSS ne montre qu'une à la fois.
// rythme : sa respiration et son départ sont à lui, personne ne bouge en même temps.
function personnage(nom, { cle, classe = "", rythme }) {
  const [x, y, l, h, n] = BANDES[nom];
  return `<div data-cle="${cle}" class="personnage ${classe}" style="--x:${x};--y:${y};--l:${l};--h:${h};--n:${n};--rythme:${(3.1 + rythme * .37).toFixed(2)}s;--depart:-${(rythme * 1.7 % 4).toFixed(2)}s"><img src="images/${nom}.png" alt="" draggable="false" decoding="sync"></div>`;
}
// La file, dessinée du dernier au premier. Chaque client a une image par place : il grandit en avançant.
function file() {
  return CLIENTS.slice(partie.rang, partie.rang + PLACES).map((c, place) => {
    const mouvement = place === 0 && partie.part ? "part" : partie.arrive ? `avance a${place} ${partie.rang % 2 ? "pair" : "impair"}` : "";
    return personnage(`client-${c.tete}-${place}` + (place ? "" : `-${partie.humeur}`),
      { cle: c.tete, classe: `${place ? "neutre" : partie.humeur} ${mouvement}`, rythme: CLIENTS.indexOf(c) + 1 });
  });
}
function consigne() {
  const texte = partie.humeur === "content" ? "Bravo, le client est content !"
    : partie.humeur === "fache" ? (partie.produit ? "La console convient. Cherchez une autre ligne de l’étiquette." : "Le client est fâché. Relisez sa demande, puis proposez une autre console.")
    : partie.prouvees.length ? "Preuve 1 sur 2 trouvée ! Le client demande aussi autre chose."
    : partie.produit ? `Prouvez-le ! Cliquez sur ${clientServi().besoins.length > 1 ? "les 2 lignes" : "la ligne"} de l’étiquette qui ${clientServi().besoins.length > 1 ? "répondent" : "répond"} au client.`
    : "Lisez la demande du client, puis cliquez sur une console du rayon.";
  const etat = { content: "juste", fache: "erreur", neutre: "" }[partie.humeur];
  return `<div class="consigne ${etat}" role="status">${dessin({ juste: "oui", erreur: "non" }[etat] || (partie.produit ? "fiche" : "client"))}
    <span>${texte}</span>${partie.perte ? `<strong class="moins" data-cle="moins-${partie.coeurs}">-1</strong>` : ""}<b class="compteur">Client ${partie.rang + 1} sur ${CLIENTS.length}</b>${coeurs()}</div>`;
}
function etiquette() {
  const p = PRODUIT[partie.produit];
  if (!p) return "";
  return `<section class="etiquette" data-cle="etiquette-${p.id}"><h2>${p.nom}<small>${p.jeu}</small></h2><div class="lignes">` + LIGNES.map(([cle, titre]) => {
    const etat = partie.prouvees.includes(cle) ? "bon" : partie.ratees.includes(cle) ? "faux" : "";
    return `<button data-prouver="${cle}" class="${etat}" ${etat ? "disabled" : ""}><span>${titre}</span><b>${cle === "stockage" ? `${enOctets(p.etiquette[cle])}<small>${p.ou}</small>` : p.etiquette[cle]}</b>${etat ? picto(etat === "bon" ? "oui" : "non", "marque") : ""}</button>`;
  }).join("") + `</div></section>`;
}
function mission3() {
  const [premier, ...suivants] = file();
  return `${consigne()}<div class="magasin">
    <div class="vue" aria-hidden="true"><div class="calques">${calque("decor")}${suivants.reverse().join("")}${personnage("vendeur", { cle: "vendeur", classe: partie.humeur === "content" ? "salut" : "neutre", rythme: 0 })}${calque("comptoir")}${premier}
      ${partie.produit ? `<img data-cle="pose-${partie.produit}" class="pose ${partie.part ? "part" : ""}" src="images/produit-${partie.produit}.png" alt="">` : ""}</div></div>
    <button class="bulle ${partie.parole ? partie.humeur : ""}" data-bulle aria-live="polite" ${partie.parole && !occupe() ? "" : "disabled"} ${partie.part ? "hidden" : ""}>${partie.parole || clientServi().demande}</button>
    <div class="rayon">${PRODUITS.map(p => `<button data-proposer="${p.id}" aria-pressed="${partie.produit === p.id}">
      <img src="images/produit-${p.id}.png" alt="" draggable="false"><span class="nom"><span>${p.court}</span></span></button>`).join("")}</div>
    ${etiquette()}</div>`;
}
function afficher() { mettreAJour($("scene"), mission3()); }
