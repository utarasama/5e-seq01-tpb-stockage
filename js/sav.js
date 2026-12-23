/* Le bonus, défi 1 sur 2 : le service après-vente. À chaque principe technique sa panne.
   L'élève compare l'objet du client à un modèle en bon état, clique sur la partie en panne, puis choisit le remède. */
// Les six objets. zones : ce qu'on peut cliquer sur l'image, en % [gauche, haut, largeur, hauteur]. panne : la bonne zone.
const zonesCartouche = (x, l) => ({ boitier: ["Le boîtier", [x, 8, l, 14]], etiquette: ["L’étiquette", [x, 22, l, 38]], contacts: ["Les contacts", [x, 62, l, 32]] });
const ZONES_DISQUE = { haut: ["Le haut du disque", [19, 8, 63, 26]], centre: ["Le trou du centre", [38, 35, 25, 21]], bas: ["Le bas du disque", [19, 57, 63, 37]] };
const CARTOUCHE = { nom: "La cartouche", panne: "contacts", remede: "nettoyer", trouve: "Trouvé ! Les contacts dorés sont sales : la console ne lit plus la puce." };
const DISQUE = { nom: "Le disque", zones: ZONES_DISQUE, remede: "remplacer", trouve: "Trouvé ! La surface est très rayée : le laser ne lit plus le jeu." };
const MEMOIRE = { nom: "La console", panne: "ecran", remede: "supprimer", trouve: "Trouvé ! La jauge est au maximum : la mémoire interne est pleine." };
const OBJETS = {
  "cartouche-grise": { ...CARTOUCHE, zones: zonesCartouche(20.5, 60) },
  "cartouche-noire": { ...CARTOUCHE, zones: zonesCartouche(28, 44) },
  "disque-bas": { ...DISQUE, panne: "bas" },
  "disque-haut": { ...DISQUE, panne: "haut" },
  "memoire-portable": { ...MEMOIRE, zones: { gauche: ["Le côté gauche", [6, 21, 17, 63]], ecran: ["L’écran de stockage", [25, 26, 51, 50]], droite: ["Le côté droit", [78, 21, 17, 63]] } },
  "memoire-tele": { ...MEMOIRE, zones: { ecran: ["L’écran de stockage", [3, 10, 66, 64]], pied: ["Le pied du téléviseur", [16, 76, 40, 18]], console: ["La console", [74, 22, 23, 72]] } },
};
/* La réserve : 18 clients, 3 par objet. Pour en ajouter un, ajoutez une ligne.
   Son visage est tiré au hasard : évitez les phrases qui disent son âge ou qui il est. */
const RAPPORTS = [
  { objet: "cartouche-grise", demande: "J’ai retrouvé ma cartouche à la cave. Mon jeu ne démarre plus !", merci: "Mon jeu démarre ! Merci !" },
  { objet: "cartouche-grise", demande: "J’insère mon vieux jeu, et l’écran reste noir !", merci: "L’image est revenue. Merci !" },
  { objet: "cartouche-grise", demande: "Mon jeu a dormi dix ans au grenier. Rien ne s’affiche !", merci: "Il marche comme avant. Merci !" },
  { objet: "cartouche-noire", demande: "J’ai fait tomber mon jeu dans la boue. La console ne le voit plus !", merci: "La console le voit ! Merci !" },
  { objet: "cartouche-noire", demande: "Mon petit jeu traînait au fond de mon sac. Il ne démarre plus !", merci: "Je le remets dans sa boîte. Merci !" },
  { objet: "cartouche-noire", demande: "J’ai pris mon goûter en jouant. Mon jeu n’est plus reconnu !", merci: "Je me laverai les mains. Merci !" },
  { objet: "disque-bas", demande: "La console n’arrive plus à lire mon disque !", merci: "Je le rangerai dans sa boîte. Merci !" },
  { objet: "disque-bas", demande: "Mon disque est tombé par terre. Le jeu ne se lance plus !", merci: "Je ferai attention. Merci !" },
  { objet: "disque-bas", demande: "Mon disque traînait sans sa boîte. Il ne marche plus !", merci: "Celui-ci aura sa boîte. Merci !" },
  { objet: "disque-haut", demande: "Mon chat a joué avec mon disque. La console ne le lit plus !", merci: "Je le cacherai du chat. Merci !" },
  { objet: "disque-haut", demande: "Mon disque a glissé sur le carrelage. Rien ne se lance !", merci: "Le jeu se lance. Merci !" },
  { objet: "disque-haut", demande: "J’ai posé mes clés sur mon disque. La console le refuse !", merci: "Plus jamais mes clés dessus. Merci !" },
  { objet: "memoire-portable", demande: "Impossible d’installer mon nouveau jeu !", merci: "Mon nouveau jeu s’installe. Merci !" },
  { objet: "memoire-portable", demande: "Je lance un téléchargement, et la console le refuse !", merci: "Le téléchargement démarre. Merci !" },
  { objet: "memoire-portable", demande: "J’ai plein de jeux. Le nouveau ne veut pas s’installer !", merci: "Il a trouvé sa place. Merci !" },
  { objet: "memoire-tele", demande: "J’ai acheté un jeu par Internet. Il ne s’installe pas !", merci: "Il s’installe enfin. Merci !" },
  { objet: "memoire-tele", demande: "On partage la console à trois. Plus moyen d’ajouter un jeu !", merci: "On va pouvoir y jouer. Merci !" },
  { objet: "memoire-tele", demande: "Je voulais un très gros jeu. La console n’en veut pas !", merci: "Mon gros jeu rentre. Merci !" },
];
const REMEDES = [
  { id: "nettoyer", texte: "Nettoyer les contacts au coton-tige", aide: "Rien à nettoyer ici : il n’y a pas de contacts sales." },
  { id: "remplacer", texte: "Remplacer le disque", aide: "Il n’y a pas de disque ici. Regardez encore la partie en panne." },
  { id: "supprimer", texte: "Supprimer un jeu installé", aide: "La mémoire interne n’est pas en cause. Regardez encore la partie en panne." },
  { id: "racheter", texte: "Racheter une console", aide: "Quel gâchis ! La console marche encore. Un remède plus simple suffit." },
];

// L'état du défi est dans partie.sav, pour « Continuer ». faux : les zones et les remèdes déjà essayés en vain.
const panneNeuve = () => ({ trouvee: false, reparee: false, part: false, faux: [] });
// Un client par objet : 6 images toutes différentes, et chaque principe technique revient deux fois. L'ordre et les visages changent aussi.
const tirerPannes = () => melanger(Object.keys(OBJETS)).map(o => melanger(RAPPORTS.map((r, i) => i).filter(i => RAPPORTS[i].objet === o))[0]);
const savNeuf = () => ({ ordre: tirerPannes(), clients: melanger(CLIENTS).slice(0, Object.keys(OBJETS).length).map(c => c.tete), rang: 0, arrive: false, ...panneNeuve() });
function panneEnCours() {
  const rapport = RAPPORTS[partie.sav.ordre[partie.sav.rang]];
  return { ...OBJETS[rapport.objet], ...rapport };
}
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
  const image = etat => `<img src="images/sav-${p.objet}-${etat}.png" alt="" draggable="false">`;
  const zones = Object.entries(p.zones).map(([id, [nom, [x, y, l, h]]]) => {
    const etat = s.trouvee && id === p.panne ? "bon" : !s.trouvee && s.faux.includes(id) ? "faux" : "";
    return `<button data-examiner="${id}" class="zone ${etat}" style="left:${x}%;top:${y}%;width:${l}%;height:${h}%" aria-label="${nom}" title="${nom}" ${s.trouvee || etat ? "disabled" : ""}>${etat ? picto(etat === "bon" ? "oui" : "non", "marque") : ""}</button>`;
  }).join("");
  const remedes = REMEDES.map(r => {
    const etat = s.reparee && r.id === p.remede ? "bon" : s.faux.includes(r.id) ? "faux" : "";
    return `<button data-reparer="${r.id}" class="${etat}" ${etat || s.reparee ? "disabled" : ""}><span>${r.texte}</span>${etat ? picto(etat === "bon" ? "oui" : "non", "marque") : ""}</button>`;
  }).join("");
  return `${consigne(s.trouvee ? "Choisissez le bon remède." : "Comparez avec le modèle, puis cliquez sur la partie en panne.", "loupe", `Client ${s.rang + 1} sur ${s.ordre.length}`)}<div class="magasin">
    <div class="vue" aria-hidden="true"><div class="calques">${calque("decor")}${suivants.reverse().join("")}${vendeur(s.reparee)}${calque("comptoir")}${premier}</div></div>
    <p class="bulle ${s.reparee ? "content" : ""}" aria-live="polite" ${s.part ? "hidden" : ""}>${s.reparee ? p.merci : p.demande}</p>
    <section class="atelier reparation" data-cle="panne-${s.rang}"><h2>Service après-vente</h2>
      <div class="objets"><figure><div class="photo">${image("ok")}</div><figcaption>Modèle en bon état</figcaption></figure>
        <figure class="client"><div class="photo">${image(s.reparee ? "ok" : "panne")}${s.reparee ? "" : zones}</div><figcaption>${p.nom} du client</figcaption></figure></div>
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
