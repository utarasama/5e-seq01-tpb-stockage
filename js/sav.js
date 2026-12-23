/* Le bonus, défi 1 sur 2 : le service après-vente. À chaque principe technique sa panne.
   L'élève compare l'objet du client à un modèle en bon état, clique sur la partie en panne, puis choisit le remède. */
// zones : ce qu'on peut cliquer sur l'image, en % [gauche, haut, largeur, hauteur]. panne : la bonne zone.
const PANNES = [
  { id: "cartouche", objet: "La cartouche", demande: "J’ai retrouvé ma cartouche à la cave. Mon jeu ne démarre plus !",
    zones: { boitier: ["Le boîtier", [20.5, 8, 60, 14]], etiquette: ["L’étiquette", [20.5, 22, 60, 38]], contacts: ["Les contacts", [20.5, 62, 60, 32]] },
    panne: "contacts", trouve: "Trouvé ! Les contacts dorés sont sales : la console ne lit plus la puce.",
    remede: "nettoyer", repare: "Réparé ! Un coton-tige et un peu d’alcool suffisent. On ne souffle jamais dedans.", merci: "Mon jeu démarre ! Merci !" },
  { id: "disque", objet: "Le disque", demande: "La console n’arrive plus à lire mon disque !",
    zones: { bord: ["Le bord", [29, 9, 42, 16]], centre: ["Le trou du centre", [38, 34, 25, 21]], surface: ["La surface", [19, 57, 63, 37]] },
    panne: "surface", trouve: "Trouvé ! La surface est rayée : le laser ne lit plus le jeu.",
    remede: "remplacer", repare: "Réparé ! Avec des rayures aussi profondes, il faut un disque neuf.", merci: "Je le rangerai dans sa boîte. Merci !" },
  { id: "memoire", objet: "La console", demande: "Impossible d’installer mon nouveau jeu !",
    zones: { gauche: ["Le côté gauche", [6, 21, 17, 63]], ecran: ["L’écran de stockage", [25, 26, 51, 50]], droite: ["Le côté droit", [78, 21, 17, 63]] },
    panne: "ecran", trouve: "Trouvé ! La jauge est au maximum : la mémoire interne est pleine.",
    remede: "supprimer", repare: "Réparé ! Il y a de la place. Le jeu supprimé pourra être téléchargé à nouveau.", merci: "Mon nouveau jeu s’installe. Merci !" },
];
const PANNE = Object.fromEntries(PANNES.map(p => [p.id, p]));
const REMEDES = [
  { id: "nettoyer", texte: "Nettoyer les contacts", aide: "Rien à nettoyer ici : il n’y a pas de contacts sales." },
  { id: "remplacer", texte: "Remplacer le disque", aide: "Il n’y a pas de disque ici. Regardez encore la partie en panne." },
  { id: "supprimer", texte: "Supprimer un jeu installé", aide: "La mémoire interne n’est pas en cause. Regardez encore la partie en panne." },
  { id: "racheter", texte: "Racheter une console", aide: "Quel gâchis ! La console marche encore. Un remède plus simple suffit." },
];

// L'état du défi est dans partie.sav, pour « Continuer ». faux : les zones et les remèdes déjà essayés en vain.
const panneNeuve = () => ({ trouvee: false, reparee: false, part: false, faux: [] });
const savNeuf = () => ({ ordre: melanger(PANNES.map(p => p.id)), clients: melanger(CLIENTS).slice(0, PANNES.length).map(c => c.tete), rang: 0, arrive: false, ...panneNeuve() });
const panneEnCours = () => PANNE[partie.sav.ordre[partie.sav.rang]];
const savFini = (p = partie) => Boolean(p.sav) && p.sav.reparee && p.sav.rang === p.sav.ordre.length - 1;

/* ---------- Le jeu ---------- */
function examiner(zone) {
  const s = partie.sav, p = panneEnCours();
  if (s.trouvee || s.faux.includes(zone)) return;
  if (zone === p.panne) { Object.assign(s, { trouvee: true, faux: [] }); message = { type: "juste", texte: p.trouve }; }
  else { s.faux.push(zone); message = { type: "erreur", texte: `${p.zones[zone][0]} : rien d’anormal. Comparez avec le modèle.` }; }
  afficher();
}
function reparer(id) {
  const s = partie.sav, p = panneEnCours();
  if (!s.trouvee || s.reparee || s.faux.includes(id)) return;
  if (id !== p.remede) {
    s.faux.push(id);
    message = { type: "erreur", texte: REMEDES.find(r => r.id === id).aide };
    afficher();
    return;
  }
  s.reparee = true;
  message = { type: "juste", texte: p.repare };
  afficher();
  plusTard(3800, () => {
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
  const [premier, ...suivants] = s.clients.slice(s.rang).map((tete, place) => {
    const humeur = place ? "neutre" : s.reparee ? "content" : "neutre";
    const mouvement = place === 0 && s.part ? "part" : s.arrive ? `avance a${place} ${s.rang % 2 ? "pair" : "impair"}` : "";
    return personnage(`client-${tete}-${place}${place ? "" : `-${humeur}`}`, { cle: tete, classe: `${humeur} ${mouvement}`, rythme: s.clients.indexOf(tete) + 1 });
  });
  const image = etat => `<img src="images/sav-${p.id}-${etat}.png" alt="" draggable="false">`;
  const zones = Object.entries(p.zones).map(([id, [nom, [x, y, l, h]]]) => {
    const etat = s.trouvee && id === p.panne ? "bon" : !s.trouvee && s.faux.includes(id) ? "faux" : "";
    return `<button data-examiner="${id}" class="zone ${etat}" style="left:${x}%;top:${y}%;width:${l}%;height:${h}%" aria-label="${nom}" title="${nom}" ${s.trouvee || etat ? "disabled" : ""}>${etat ? picto(etat === "bon" ? "oui" : "non", "marque") : ""}</button>`;
  }).join("");
  const remedes = REMEDES.map(r => {
    const etat = s.reparee && r.id === p.remede ? "bon" : s.faux.includes(r.id) ? "faux" : "";
    return `<button data-reparer="${r.id}" class="${etat}" ${etat || s.reparee ? "disabled" : ""}><span>${r.texte}</span>${etat ? picto(etat === "bon" ? "oui" : "non", "marque") : ""}</button>`;
  }).join("");
  return `${consigne(s.trouvee ? "Choisissez le bon remède." : "Comparez avec le modèle, puis cliquez sur la partie en panne.", "loupe", `Panne ${s.rang + 1} sur ${s.ordre.length}`)}<div class="magasin">
    <div class="vue" aria-hidden="true"><div class="calques">${calque("decor")}${suivants.reverse().join("")}${vendeur(s.reparee)}${calque("comptoir")}${premier}</div></div>
    <p class="bulle ${s.reparee ? "content" : ""}" aria-live="polite" ${s.part ? "hidden" : ""}>${s.reparee ? p.merci : p.demande}</p>
    <section class="atelier reparation" data-cle="panne-${s.rang}"><h2>Service après-vente</h2>
      <div class="objets"><figure><div class="photo">${image("ok")}</div><figcaption>Modèle en bon état</figcaption></figure>
        <figure class="client"><div class="photo">${image(s.reparee ? "ok" : "panne")}${s.reparee ? "" : zones}</div><figcaption>${p.objet} du client</figcaption></figure></div>
      ${s.trouvee ? `<fieldset data-cle="remedes"><legend>Quel est le bon remède ?</legend><div class="choix">${remedes}</div></fieldset>`
        : `<div class="verrou" data-cle="attente"><span>Trouvez d’abord ce qui est en panne.</span></div>`}</section></div>`;
}

/* ---------- Fenêtres ---------- */
function popupSav(depart, action = null) {
  popupDefi("Bonus, défi 1 sur 2", "Le service après-vente est ouvert !", [["client", "Un client rapporte un jeu ou une console en panne."],
    ["loupe", "Comparez avec le modèle en bon état. Cliquez sur la partie en panne."],
    ["oui", "Choisissez le bon remède."]], depart, action);
}
function popupSavReussi() {
  popup(`<canvas class="paillettes" id="eclat" aria-hidden="true"></canvas><div class="arrivee">${groupe(true)}</div>
    <h2>Tout est réparé !</h2><p class="intro">Cartouche, disque, mémoire interne : à chaque principe technique ses pannes, et ses remèdes.</p>${valider("Défi suivant")}`,
  { classe: "reussite", action: entrerBonus });
  lancerPaillettes($("eclat"), { eclat: 70, duree: 1000 });
}
