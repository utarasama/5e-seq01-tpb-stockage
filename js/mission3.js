/* Mission 3, ouvrir le magasin : servir la file de clients, avec preuve et trois cœurs. */
const COEURS = 3, PLACES = 4;
let partie = null;
const neuve = () => ({ rang: 0, coeurs: COEURS, produit: null, humeur: "neutre", parole: "", ratees: [], prouvee: null, arrive: false, part: false });
const clientServi = () => CLIENTS[partie.rang];
const occupe = () => partie.humeur === "content" || partie.coeurs === 0;
let coeurPerdu = false; // vrai le temps d'un affichage : le cœur perdu clignote

/* ---------- Le jeu ---------- */
function nouvellePartie() { clearTimeout(minuteur); partie = neuve(); afficher(); }

// Tant que la preuve n'est pas donnée, changer de console est gratuit et rien n'indique si elle convient.
function proposer(id) {
  if (occupe() || partie.produit === id) return;
  Object.assign(partie, { produit: id, humeur: "neutre", parole: "", ratees: [], arrive: false });
  afficher();
}
function prouver(ligne) {
  if (occupe() || !partie.produit || partie.ratees.includes(ligne)) return;
  const c = clientServi(), preuves = c.preuves[partie.produit];
  if (preuves && preuves.includes(ligne)) { servir(ligne); return; }
  partie.coeurs--;
  partie.humeur = "fache";
  if (preuves) { partie.ratees.push(ligne); partie.parole = "D’accord, mais ça ne répond pas à ma demande !"; }
  else { partie.parole = c.refus[partie.produit]; partie.produit = null; }
  coeurPerdu = true;
  afficher();
  coeurPerdu = false;
  if (partie.coeurs === 0) plusTard(2500, popupPlusDeCoeurs);
}
function servir(ligne) {
  Object.assign(partie, { humeur: "content", parole: clientServi().merci, prouvee: ligne });
  afficher();
  plusTard(2400, () => {
    partie.part = true; // le client s'en va avec sa console
    afficher();
    plusTard(900, () => {
      if (partie.rang === CLIENTS.length - 1) { popupFin(); return; }
      partie = { ...neuve(), rang: partie.rang + 1, coeurs: partie.coeurs, arrive: true };
      afficher();
    });
  });
}

/* ---------- Affichage ---------- */
const coeurs = () => `<span class="coeurs" role="img" aria-label="${partie.coeurs} cœurs sur ${COEURS}">` + Array.from({ length: COEURS }, (_, i) =>
  picto(i < partie.coeurs ? "coeur" : "coeurVide", coeurPerdu && i === partie.coeurs ? "perdu" : "")).join("") + `</span>`;
const calque = (nom, classe = "", cle = nom) => `<img data-cle="${cle}" class="calque ${classe}" src="images/${nom}.png" alt="" draggable="false">`;

// La file, dessinée du dernier au premier. Chaque client a une image par place : il grandit en avançant.
function file() {
  const presents = CLIENTS.slice(partie.rang, partie.rang + PLACES).map((c, place) => {
    const nom = `client-${c.tete}-${place}` + (place ? "" : `-${partie.humeur}`);
    const mouvement = place === 0 && partie.part ? "part" : partie.arrive ? `avance a${place} ${partie.rang % 2 ? "pair" : "impair"}` : "";
    return calque(nom, `${mouvement} ${place ? "" : partie.humeur}`, c.tete);
  });
  return presents.reverse();
}
function consigne() {
  const texte = partie.humeur === "content" ? "Bravo, le client est content !"
    : partie.humeur === "fache" ? (partie.produit ? "La console convient. Cherchez une autre ligne de l’étiquette." : "Le client est fâché. Relisez sa demande, puis proposez une autre console.")
    : partie.produit ? "Prouvez-le ! Cliquez sur la ligne de l’étiquette qui répond au client."
    : "Lisez la demande du client, puis cliquez sur une console du rayon.";
  const etat = { content: "juste", fache: "erreur", neutre: "" }[partie.humeur];
  return `<div class="consigne ${etat}" role="status">${dessin({ juste: "oui", erreur: "non" }[etat] || (partie.produit ? "fiche" : "client"))}
    <span>${texte}</span><b class="compteur">Client ${partie.rang + 1} sur ${CLIENTS.length}</b>${coeurs()}</div>`;
}
function etiquette() {
  const p = PRODUIT[partie.produit];
  if (!p) return "";
  return `<section class="etiquette" data-cle="etiquette-${p.id}"><h2>${p.nom} ${p.detail}<small>${p.jeu}</small></h2><div class="lignes">` + LIGNES.map(([cle, titre]) => {
    const etat = partie.prouvee === cle ? "bon" : partie.ratees.includes(cle) ? "faux" : "";
    return `<button data-prouver="${cle}" class="${etat}" ${etat ? "disabled" : ""}><span>${titre}</span><b>${p.etiquette[cle]}</b>${etat ? picto(etat === "bon" ? "oui" : "non", "marque") : ""}</button>`;
  }).join("") + `</div></section>`;
}
function mission3() {
  const [premier, ...suivants] = file().reverse();
  return `${consigne()}<div class="magasin">
    <div class="vue" aria-hidden="true"><div class="calques">${calque("decor")}${suivants.reverse().join("")}${calque("vendeur")}${calque("comptoir")}${premier}
      ${partie.produit ? `<img data-cle="pose-${partie.produit}" class="pose ${partie.part ? "part" : ""}" src="images/produit-${partie.produit}-comptoir.png" alt="">` : ""}</div></div>
    <p class="bulle ${partie.humeur}" role="status" ${partie.part ? "hidden" : ""}>${partie.parole || clientServi().demande}</p>
    <div class="rayon">${PRODUITS.map(p => `<button data-proposer="${p.id}" aria-pressed="${partie.produit === p.id}">
      <img src="images/produit-${p.id}.png" alt="" draggable="false"><span class="nom">${p.nom}<br>${p.detail}</span></button>`).join("")}</div>
    ${etiquette()}</div>`;
}
function afficher() { mettreAJour($("scene"), mission3()); }
