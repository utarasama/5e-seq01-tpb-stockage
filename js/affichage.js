/* Affichage : les morceaux d'écran communs et la mise à jour de la page. */
const $ = id => document.getElementById(id);

/* Chaque écran est décrit par une fonction qui renvoie du HTML.
   mettreAJour() compare ce HTML à la page et ne modifie que ce qui a changé. */
function mettreAJour(element, html) {
  const modele = document.createElement("template");
  modele.innerHTML = html;
  accorderEnfants(element, modele.content);
}
function accorderEnfants(ancien, nouveau) {
  // data-cle reconnaît un élément même s'il a changé de place.
  const parCle = new Map([...ancien.children].filter(e => e.dataset.cle).map(e => [e.dataset.cle, e]));
  let place = ancien.firstChild;
  for (const n of [...nouveau.childNodes]) {
    const cle = n.dataset && n.dataset.cle;
    const a = cle ? parCle.get(cle) : place;
    if (a && a.nodeName === n.nodeName && (cle || !(a.dataset && a.dataset.cle))) {
      if (a !== place) ancien.insertBefore(a, place);
      if (!a.isEqualNode(n)) accorder(a, n);
      place = a.nextSibling;
    } else ancien.insertBefore(n, place);
  }
  while (place) { const suivant = place.nextSibling; place.remove(); place = suivant; }
}
function accorder(ancien, nouveau) {
  if (ancien.nodeType !== Node.ELEMENT_NODE) { ancien.data = nouveau.data; return; }
  for (const { name } of [...ancien.attributes]) if (!nouveau.hasAttribute(name)) ancien.removeAttribute(name);
  for (const { name, value } of nouveau.attributes) if (ancien.getAttribute(name) !== value) ancien.setAttribute(name, value);
  accorderEnfants(ancien, nouveau);
}

/* ---------- Morceaux d'écran ---------- */
const picto = (nom, classe = "") => `<span class="${classe}">${dessin(nom)}</span>`;
const badgeSouris = () => `<span class="souris">${dessin("souris")}Élève ${partie.tour % 2 + 1}</span>`;
const calque = nom => `<img class="calque" src="images/${nom}.png" alt="" draggable="false">`;

function consigne(texte, dessinNom, compteur = "") {
  const m = message;
  return `<div class="consigne ${m ? m.type : ""}" role="status">${dessin(m ? (m.type === "erreur" ? "non" : "oui") : dessinNom)}
    <span>${m ? m.texte : texte}</span>${compteur ? `<b class="compteur">${compteur}</b>` : ""}${badgeSouris()}</div>`;
}

// Un personnage : une bande de plusieurs poses, dont le CSS ne montre qu'une à la fois.
// rythme : sa respiration et son départ sont à lui, personne ne bouge en même temps.
function personnage(nom, { cle, classe = "", rythme }) {
  const [x, y, l, h, n] = BANDES[nom];
  return `<div data-cle="${cle}" class="personnage ${classe}" style="--x:${x};--y:${y};--l:${l};--h:${h};--n:${n};--rythme:${(3.1 + rythme * .37).toFixed(2)}s;--depart:-${(rythme * 1.7 % 4).toFixed(2)}s"><img src="images/${nom}.png" alt="" draggable="false" decoding="sync"></div>`;
}
const vendeur = content => personnage("vendeur", { cle: "vendeur", classe: content ? "salut" : "neutre", rythme: 0 });
// Le magasin vide, derrière les missions 1, 2 et 4.
const vue = (decor, content) => `<div class="vue" aria-hidden="true"><div class="calques">${calque(decor)}${vendeur(content)}${calque("comptoir")}</div></div>`;

// Le rayon : cinq boutons. attributs(produit) dit ce que fait chacun.
const rayon = (attributs, coche = () => false) => `<div class="rayon">${PRODUITS.map(p => `<button ${attributs(p)}>
      <img src="images/produit-${p.id}.png" alt="" draggable="false"><span class="nom"><span>${p.court}</span></span>${coche(p) ? picto("oui", "marque") : ""}</button>`).join("")}</div>`;

// L'étiquette d'un produit, devant le comptoir. ligne([cle, titre]) dessine une case.
const etiquette = (p, phrase, ligne) => `<section class="etiquette" data-cle="etiquette-${p.id}"><h2>${p.nom}<small>${phrase}</small></h2><div class="lignes">${LIGNES.map(ligne).join("")}</div></section>`;
const valeur = (p, cle) => `<b>${cle === "stockage" ? `${enOctets(p.etiquette[cle])}<small>${pourCombien(p)}</small>` : p.etiquette[cle]}</b>`;

function boutons(q) {
  const faits = essais(q.id);
  return `<div class="choix">${q.choix.map(([v, texte, img]) => {
    const etat = faits.includes(v) ? (v === q.bonne ? "bon" : "faux") : "";
    return `<button data-repondre="${q.id}" data-valeur="${v}" class="${etat}" ${etat || reussie(q) ? "disabled" : ""}>${img ? picto(img, "dessin") : ""}<span>${texte}</span>${etat ? picto(etat === "bon" ? "oui" : "non", "marque") : ""}</button>`;
  }).join("")}</div>`;
}

/* ---------- Afficher, changer d'écran ---------- */
let vueAffichee = null, minuteur = 0;
function afficher() {
  document.body.dataset.ecran = ecran;
  const enBonus = ecran === "sav" || ecran === "bonus", jeu = ecran === "jeu" || enBonus;
  const page = enBonus ? { sav, bonus }[ecran] : jeu ? [mission1, mission2, mission3, mission4][partie.mission] : { menu, fin }[ecran];
  if (page !== vueAffichee) $("scene").innerHTML = page(); else mettreAJour($("scene"), page());
  vueAffichee = page;
  rafraichirTele();
  if (!jeu) return;
  mettreAJour($("picto-mission"), dessin(enBonus ? "client" : MISSIONS[partie.mission].picto));
  mettreAJour($("missions"), MISSIONS.map((m, i) => {
    const faite = enBonus || i < partie.mission;
    return `<li class="${faite ? "faite" : ""}" ${!faite && i === partie.mission ? 'aria-current="step"' : ""}>${faite ? dessin("oui") : ""}${i + 1}. ${m.nom}</li>`;
  }).join("") + (enBonus ? `<li aria-current="step">Mission spéciale</li>` : ""));
  garder();
}
function aller(nouvelEcran) {
  clearTimeout(minuteur);
  ecran = nouvelEcran; vueAffichee = null; message = choisie = attente = null;
  afficher();
  scrollTo(0, 0);
  if (ecran === "fin") {
    document.querySelectorAll("body > .paillettes").forEach(x => x.remove());
    const devant = document.createElement("canvas");
    devant.className = "paillettes devant";
    document.body.append(devant);
    lancerPaillettes(devant, { eclat: 160, duree: 2600 });
    lancerPaillettes($("pluie"), { pluie: 45 });
  }
}
function plusTard(ms, suite) { clearTimeout(minuteur); minuteur = setTimeout(suite, ms); }
