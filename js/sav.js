/* La mission spéciale (« bonus » dans le code), défi 1 sur 2 : le service après-vente. À chaque principe technique ses pannes.
   Les objets, les remèdes et les clients sont dans pannes.js, les manettes dans manettes.js, la télé dans tele.js.
   L'élève compare l'objet du client à un modèle en bon état, clique sur la partie en panne, puis choisit le remède. */
// L'état du défi est dans partie.sav, pour « Continuer ». faux : les zones et les remèdes déjà essayés en vain.
const panneNeuve = () => ({ trouvee: false, reparee: false, part: false, faux: [] });
// Un client par groupe : 3 supports de stockage et 3 manettes, dans un ordre mélangé. La panne, la phrase et le visage sont tirés au hasard.
const unAuHasard = liste => melanger(liste)[0];
const tirerPannes = () => melanger(Object.keys(GROUPES)).map(groupe => {
  const objets = Object.keys(OBJETS).filter(o => OBJETS[o].groupe === groupe), cas = o => OBJETS[o].cas || o;
  const tire = unAuHasard([...new Set(objets.map(cas))]);
  const objet = unAuHasard(objets.filter(o => cas(o) === tire));
  return unAuHasard(RAPPORTS.map((r, i) => i).filter(i => RAPPORTS[i].objet === objet));
});
const savNeuf = () => ({ ordre: tirerPannes(), clients: melanger(CLIENTS).slice(0, Object.keys(GROUPES).length).map(c => c.tete), rang: 0, arrive: false, ...panneNeuve() });
function panneEnCours() {
  const rapport = RAPPORTS[partie.sav.ordre[partie.sav.rang]];
  const objet = OBJETS[rapport.objet];
  return { zones: ZONES_MANETTE[objet.groupe], ...GROUPES[objet.groupe], ...objet, ...rapport };
}
const savFini = (p = partie) => Boolean(p.sav) && p.sav.reparee && p.sav.rang === p.sav.ordre.length - 1;

/* ---------- Le jeu ---------- */
function examiner(zone) {
  const s = partie.sav, p = panneEnCours();
  if (s.trouvee || s.faux.includes(zone)) return;
  if (zone === p.panne) { Object.assign(s, { trouvee: true, faux: [] }); message = { type: "juste", texte: p.trouve }; }
  else { s.faux.push(zone); message = { type: "erreur", texte: p.indices && p.indices[zone] || `${p.zones[zone][0]} : rien d’anormal. Comparez avec le modèle.` }; }
  afficher();
}
function reparer(id) {
  const s = partie.sav, p = panneEnCours();
  if (!s.trouvee || s.reparee || s.faux.includes(id)) return;
  if (id !== p.remede) {
    s.faux.push(id);
    message = { type: "erreur", texte: p.remedes.find(r => r.id === id).aide };
    afficher();
    return;
  }
  s.reparee = true;
  message = { type: "juste", texte: "Bravo, c’est réparé !" };
  afficher();
  // Même rythme que dans la mission 3
  plusTard(1300, () => {
    if (savFini()) { popupSavReussi(); return; }
    s.part = true;
    afficher();
    plusTard(500, panneSuivante);
  });
}
function panneSuivante() {
  const s = partie.sav;
  s.rang++;
  Object.assign(s, panneNeuve(), { arrive: true });
  partie.tour++;
  message = null;
  afficher();
}

/* ---------- Affichage ---------- */
function sav() {
  const s = partie.sav, p = panneEnCours();
  const [premier, ...suivants] = s.clients.slice(s.rang, s.rang + PLACES).map((tete, place) => {
    const humeur = place ? "neutre" : s.reparee ? "content" : "neutre";
    const mouvement = place === 0 && s.part ? "part" : s.arrive ? `avance a${place} ${s.rang % 2 ? "pair" : "impair"}` : "";
    return personnage(`client-${tete}-${place}${place ? "" : `-${humeur}`}`, { cle: tete, classe: `${humeur} ${mouvement}`, rythme: s.clients.indexOf(tete) + 1 });
  });
  const image = etat => p.manette ? dessinerManette(p.groupe, etat === "ok" ? "" : p.objet, p.panne) : `<img src="images/sav-${p.objet}-${etat}.png" alt="" draggable="false">`;
  const zones = Object.entries(p.zones).map(([id, [nom, [x, y, l, h]]]) => {
    const etat = s.trouvee && id === p.panne ? "bon" : !s.trouvee && s.faux.includes(id) ? "faux" : "";
    return `<button data-examiner="${id}" class="zone ${etat}" style="left:${x}%;top:${y}%;width:${l}%;height:${h}%" aria-label="${nom}" title="${nom}" ${s.trouvee || etat ? "disabled" : ""}>${etat ? picto(etat === "bon" ? "oui" : "non", "marque") : ""}</button>`;
  }).join("");
  const remedes = p.remedes.map(r => {
    const etat = s.reparee && r.id === p.remede ? "bon" : s.faux.includes(r.id) ? "faux" : "";
    return `<button data-reparer="${r.id}" class="${etat}" ${etat || s.reparee ? "disabled" : ""}><span>${r.texte.replace("coton-tige", `<span class="mot-entier">coton-tige</span>`)}</span>${etat ? picto(etat === "bon" ? "oui" : "non", "marque") : ""}</button>`;
  }).join("");
  return `${consigne(s.trouvee ? "Choisissez le bon remède." : "Comparez avec le modèle, puis cliquez sur la partie en panne.", "loupe", `Client ${s.rang + 1} sur ${s.ordre.length}`)}<div class="magasin">
    <div class="vue" aria-hidden="true"><div class="calques">${calque("decor")}${suivants.reverse().join("")}${vendeur(s.reparee)}${calque("comptoir")}${premier}</div></div>
    <p class="bulle ${s.reparee ? "content" : ""}" aria-live="polite" ${s.part ? "hidden" : ""}>${s.reparee ? p.merci : p.demande}</p>
    <section class="atelier reparation ${p.manette ? "manettes" : ""}" data-cle="panne-${s.rang}"><h2>Service après-vente</h2>
      <div class="objets"><figure><div class="photo">${image("ok")}</div><figcaption>${p.manette ? "Manette" : "Modèle"} en bon état</figcaption></figure>
        <figure class="client"><div class="photo">${image(s.reparee ? "ok" : "panne")}${s.reparee ? "" : zones}</div><figcaption>${p.nom} du client</figcaption></figure></div>
      ${s.trouvee ? `<fieldset data-cle="remedes"><legend>Quel est le bon remède ?</legend><div class="choix">${remedes}</div></fieldset>`
        : `<div class="verrou" data-cle="attente"><span>Trouvez d’abord ce qui est en panne.</span></div>`}</section>${p.manette ? televiseur() : ""}</div>`;
}

/* ---------- Fenêtres ---------- */
// Le bilan des 6 réparations, rangé par fonction technique. Il s'affiche à la fin de chaque défi.
function bilanReparations() {
  const faites = partie.sav.ordre.map(i => OBJETS[RAPPORTS[i].objet]);
  const colonne = (titre, manette) => `<section><h3>${titre}</h3><ul>${Object.keys(GROUPES).filter(g => Boolean(GROUPES[g].manette) === manette).map(g => faites.find(o => o.groupe === g)).map(o =>
    `<li><b>${o.nom || GROUPES[o.groupe].nom}</b> : ${o.resume}<span class="remede">${dessin("oui")}<span>${GROUPES[o.groupe].remedes.find(r => r.id === o.remede).texte.replace("coton-tige", `<span class="mot-entier">coton-tige</span>`)}</span></span></li>`).join("")}</ul></section>`;
  return `<div class="reparations">${colonne("Stocker le jeu", false)}${colonne("Détecter l’action du joueur", true)}</div>`;
}
function popupSav(depart, action = null) {
  popupDefi("Mission spéciale, défi 1 sur 2", "Le service après-vente est ouvert !", [["client", "Un client rapporte un jeu, une console ou une manette en panne."],
    ["loupe", "Comparez avec le modèle en bon état. Cliquez sur la partie en panne."],
    ["tele", "Pour une manette, regardez aussi la télé : le héros réagit à la panne."],
    ["oui", "Choisissez le bon remède."]], depart, action);
}
function popupSavReussi() {
  popup(`<canvas class="paillettes" id="eclat" aria-hidden="true"></canvas><div class="arrivee">${groupe(true)}</div>
    <h2>Tout est réparé !</h2><p class="intro">À chaque principe technique ses pannes, et ses remèdes.</p>${bilanReparations()}${valider("Défi suivant")}`,
  { classe: "reussite large", action: entrerBonus });
  lancerPaillettes($("eclat"), { eclat: 70, duree: 1000 });
}
