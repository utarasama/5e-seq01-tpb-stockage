/* Mission 1, Préparer le rayon : ouvrir chaque console, trouver où est rangé le jeu et remplir son étiquette.
   Les trois autres lignes de l'étiquette ne se voient pas en ouvrant la console : elles sont déjà remplies. */
const A_TROUVER = ["tourne", "preter", "internet"];
const OUI_NON = [["Oui", "Oui"], ["Non", "Non"]];
const AIDES = {
  principe: { cartouche: "On glisse le jeu dans une fente, et rien ne bouge. Regardez aussi l’image.", disque: "Le jeu tourne, et un laser le lit. Qu’est-ce que c’est ?", interne: "Il n’y a ni cartouche ni disque. Où le jeu est-il rangé ? Relisez la 2e phrase." },
  tourne: "Regardez bien l’image : est-ce que le jeu tourne ?",
  preter: "Peut-on sortir le jeu de la console pour le donner à quelqu’un ?",
  internet: "Relisez la fiche : comment a-t-on le jeu, dans une boîte ou par Internet ?",
};
const questionsRayon = p => [
  { id: `${p.id}-principe`, titre: "Où est rangé le jeu ?", bonne: p.principe, aide: AIDES.principe[p.principe], choix: Object.entries(PRINCIPES).map(([id, x]) => [id, x.nom, x.picto]) },
  { id: `${p.id}-tourne`, titre: "Une pièce tourne pour lire le jeu ?", bonne: p.etiquette.tourne, aide: AIDES.tourne, choix: OUI_NON },
  { id: `${p.id}-preter`, titre: "Le jeu peut se prêter ?", bonne: p.etiquette.preter, aide: AIDES.preter, choix: OUI_NON },
  { id: `${p.id}-internet`, titre: "Faut-il Internet pour avoir le jeu ?", bonne: p.etiquette.internet, aide: AIDES.internet, choix: OUI_NON },
];
const rayonPret = p => questionsRayon(p).every(reussie);

function ouvrir(id) {
  if (attente || partie.ouverte === id) return;
  partie.ouverte = id;
  message = null;
  afficher();
}
function repondreRayon(id, valeur) {
  const p = PRODUIT[partie.ouverte], q = questionsRayon(p).find(x => x.id === id);
  if (!juger(q, valeur)) { afficher(); return; }
  attente = q.id;
  const pret = rayonPret(p), fini = PRODUITS.every(rayonPret);
  if (pret) {
    partie.tour++;
    message.texte = fini ? "Bravo, toutes les étiquettes sont prêtes !" : `Étiquette finie ! Élève ${partie.tour % 2 + 1}, prenez la souris et ouvrez une autre console.`;
  }
  afficher();
  plusTard(pret ? 1600 : 900, () => {
    attente = null;
    if (fini) { popupReussite(); return; }
    if (!pret) message = null;
    afficher();
  });
}

function mission1() {
  const p = PRODUIT[partie.ouverte], questions = p ? questionsRayon(p) : [], q = suivante(questions);
  const trouvee = cle => reussie(questions.find(x => x.id === `${p.id}-${cle}`));
  return `${consigne(p ? "Regardez l’image, lisez la fiche, puis répondez." : "Cliquez sur une console du rayon pour l’ouvrir.", p ? "loupe" : "main", `${PRODUITS.filter(rayonPret).length} sur 5`)}<div class="magasin">
    ${vue("decor", message && message.type === "juste")}
    ${rayon(x => `data-ouvrir="${x.id}" aria-pressed="${x === p}" class="${p || rayonPret(x) ? "" : "appel"}"`, rayonPret)}
    ${p ? etiquette(p, trouvee("principe") ? p.jeu : "Où est le jeu ?", ([cle, titre]) => {
      const cachee = A_TROUVER.includes(cle) && !trouvee(cle), neuve = attente === `${p.id}-${cle}`;
      return `<div class="ligne ${cachee ? "vide" : ""} ${neuve ? "bon" : ""} ${q && q.id === `${p.id}-${cle}` && !neuve ? "active" : ""}"><span>${titre}</span>${cachee ? "<b>?</b>" : valeur(p, cle)}</div>`;
    }) + `<section class="atelier" data-cle="atelier-${p.id}"><h2>${p.nom}</h2>
      <div class="interieur"><img src="images/interieur-${p.id}.png" alt="${p.vu.join(" ")}" draggable="false"></div>
      <ul>${p.vu.map(t => `<li>${t}</li>`).join("")}</ul>
      ${q ? `<fieldset data-cle="${q.id}"><legend>${q.titre}</legend>${boutons(q)}</fieldset>` : `<p class="pret">${dessin("oui")}Étiquette terminée</p>`}</section>` : ""}</div>`;
}
