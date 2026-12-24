/* Mission 3, ouvrir le magasin : servir la file de clients, avec preuve et trois cœurs. */
const COEURS = 3, PLACES = 4;
// La vente en cours. Elle est gardée dans la partie, pour « Continuer ».
const venteNeuve = tirage => ({ tirage, rang: 0, coeurs: COEURS, ...venteDuClient() });
const venteDuClient = () => ({ produit: null, humeur: "neutre", parole: "", ratees: [], prouvees: [], arrive: false, part: false, perte: false });
let vente = null;
// 7 nouveaux clients, tirés au hasard : au début de la mission, ou quand on n'a plus de cœurs.
function nouvelleVente() { vente = partie.vente = venteNeuve(tirer(partie.vus)); partie.vus.push(...vente.tirage); charger(vente.tirage); }
// Les images des clients sont chargées d'avance, ici et dans le bonus : sinon, un client qui change d'humeur se décale un instant.
let chargees = [];
function charger(tetes, autres = []) {
  chargees = [...tetes.flatMap(tete => ["0-neutre", "0-content", "0-fache", "1", "2", "3"].map(n => `client-${tete}-${n}`)), ...autres].map(nom => {
    const i = new Image();
    i.src = `images/${nom}.png`;
    i.decode().catch(() => {});
    return i;
  });
}
// Au retour dans la mission, le client en cours redit sa demande.
function reprendreVente() {
  if (!partie.vente || partie.vente.coeurs === 0) { nouvelleVente(); return; }
  vente = partie.vente;
  charger(vente.tirage);
  if (vente.humeur === "content" && !venteFinie()) vente.rang++;
  if (!venteFinie()) Object.assign(vente, venteDuClient());
}
const venteFinie = () => vente.rang === vente.tirage.length - 1 && vente.humeur === "content";
const clientServi = () => CLIENT[vente.tirage[vente.rang]];
const occupe = () => vente.humeur === "content" || vente.coeurs === 0;

/* ---------- Le jeu ---------- */
// Tant que la preuve n'est pas donnée, changer de console est gratuit et rien n'indique si elle convient.
function proposer(id) {
  if (occupe() || vente.produit === id) return;
  Object.assign(vente, { produit: id, humeur: "neutre", parole: "", ratees: [], prouvees: [], arrive: false, perte: false });
  afficher();
}
const prouve = besoin => vente.prouvees.some(l => l in besoin.lignes);
function prouver(ligne) {
  if (occupe() || !vente.produit || vente.ratees.includes(ligne) || vente.prouvees.includes(ligne)) return;
  const { besoins } = clientServi(), manque = besoins.find(b => !besoinRempli(PRODUIT[vente.produit], b));
  if (manque) { perdreCoeur(manque.refus); return; }
  if (!besoins.some(b => ligne in b.lignes)) {
    vente.ratees.push(ligne);
    perdreCoeur("D’accord, mais ça ne répond pas à ma demande !", true);
    return;
  }
  vente.prouvees.push(ligne);
  if (besoins.every(prouve)) { servir(); return; }
  Object.assign(vente, { humeur: "neutre", parole: "", perte: false });
  afficher();
}
function perdreCoeur(parole, garder = false) {
  vente.coeurs--;
  Object.assign(vente, { humeur: "fache", parole, perte: true, arrive: false });
  if (!garder) Object.assign(vente, { produit: null, prouvees: [] });
  afficher();
  // Le client dit ce qui ne va pas, puis sa bulle revient à sa demande de départ.
  if (vente.coeurs === 0) plusTard(3000, popupPlusDeCoeurs); else plusTard(3000, redemander);
}
// Un clic sur la bulle fait revenir la demande tout de suite.
function redemander() {
  if (occupe() || !vente.parole) return;
  vente.parole = "";
  afficher();
}
function servir() {
  Object.assign(vente, { humeur: "content", parole: clientServi().merci, perte: false });
  afficher();
  plusTard(1300, () => {
    vente.part = true; // le client s'en va avec sa console
    afficher();
    plusTard(500, () => {
      partie.tour++;
      if (venteFinie()) { popupReussite(); return; }
      vente.rang++;
      Object.assign(vente, venteDuClient(), { arrive: true });
      afficher();
    });
  });
}

/* ---------- Affichage ---------- */
// Le cœur perdu se brise en deux moitiés, et un grand « −1 » s'affiche à côté.
const coeurs = () => `<span class="coeurs" role="img" aria-label="${vente.coeurs} cœurs sur ${COEURS}">` + Array.from({ length: COEURS }, (_, i) =>
  `<span class="coeur">${dessin(i < vente.coeurs ? "coeur" : "coeurVide")}${vente.perte && i === vente.coeurs ? `<i class="moitie">${dessin("coeur")}</i><i class="moitie droite">${dessin("coeur")}</i>` : ""}</span>`).join("") + `</span>`;
// La file, dessinée du dernier au premier. Chaque client a une image par place : il grandit en avançant.
function file() {
  return vente.tirage.slice(vente.rang, vente.rang + PLACES).map(id => CLIENT[id]).map((c, place) => {
    const mouvement = place === 0 && vente.part ? "part" : vente.arrive ? `avance a${place} ${vente.rang % 2 ? "pair" : "impair"}` : "";
    return personnage(`client-${c.tete}-${place}` + (place ? "" : `-${vente.humeur}`),
      { cle: c.tete, classe: `${place ? "neutre" : vente.humeur} ${mouvement}`, rythme: CLIENTS.indexOf(c) % 9 + 1 });
  });
}
function consigneVente() {
  const texte = vente.humeur === "content" ? "Bravo, le client est content !"
    : vente.humeur === "fache" ? (vente.produit ? "La console convient. Cherchez une autre ligne de l’étiquette." : "Le client est fâché. Relisez sa demande, puis proposez une autre console.")
    : vente.prouvees.length ? "Preuve 1 sur 2 trouvée ! Le client demande aussi autre chose."
    : vente.produit ? `Prouvez-le ! Cliquez sur ${clientServi().besoins.length > 1 ? "les 2 lignes" : "la ligne"} de l’étiquette qui ${clientServi().besoins.length > 1 ? "répondent" : "répond"} au client.`
    : "Lisez la demande du client, puis cliquez sur une console du rayon.";
  const etat = { content: "juste", fache: "erreur", neutre: "" }[vente.humeur];
  return `<div class="consigne ${etat}" role="status">${dessin({ juste: "oui", erreur: "non" }[etat] || (vente.produit ? "fiche" : "client"))}
    <span>${texte}</span>${vente.perte ? `<strong class="moins" data-cle="moins-${vente.coeurs}">-1</strong>` : ""}<b class="compteur">Client ${vente.rang + 1} sur ${vente.tirage.length}</b>${coeurs()}${badgeSouris()}</div>`;
}
function etiquetteVente() {
  const p = PRODUIT[vente.produit];
  return p ? etiquette(p, p.jeu, ([cle, titre]) => {
    const etat = vente.prouvees.includes(cle) ? "bon" : vente.ratees.includes(cle) ? "faux" : "";
    return `<button data-prouver="${cle}" class="${etat}" ${etat ? "disabled" : ""}><span>${titre}</span>${valeur(p, cle)}${etat ? picto(etat === "bon" ? "oui" : "non", "marque") : ""}</button>`;
  }) : "";
}
function mission3() {
  const [premier, ...suivants] = file();
  return `${consigneVente()}<div class="magasin">
    <div class="vue" aria-hidden="true"><div class="calques">${calque("decor")}${suivants.reverse().join("")}${vendeur(vente.humeur === "content")}${calque("comptoir")}${premier}
      ${vente.produit ? `<img data-cle="pose-${vente.produit}" class="pose ${vente.part ? "part" : ""}" src="images/produit-${vente.produit}.png" alt="">` : ""}</div></div>
    <button class="bulle ${vente.parole ? vente.humeur : ""}" data-bulle aria-live="polite" ${vente.parole && !occupe() ? "" : "disabled"} ${vente.part ? "hidden" : ""}>${vente.parole || clientServi().demande}</button>
    ${rayon(p => `data-proposer="${p.id}" aria-pressed="${vente.produit === p.id}"`)}
    ${etiquetteVente()}</div>`;
}
