/* La mission spéciale (« bonus » dans le code), défi 2 sur 2, « À vous d'inventer le client » : une console est imposée, l'élève choisit de 1 à 3 besoins.
   C'est gagné si cette console est la seule du rayon à convenir. Les réponses se calculent avec les étiquettes. */
const MAX_BESOINS = 3;
// lignes : comme pour les clients (js/clients.js), ce que l'étiquette doit dire.
const BESOINS = [
  { id: "voyage", texte: "Je veux jouer en voyage.", lignes: { voyage: "Oui" } },
  { id: "salon", texte: "Ma console ne doit pas pouvoir partir en voyage.", lignes: { voyage: "Non" } },
  { id: "preter", texte: "Je veux prêter mes jeux.", lignes: { preter: "Oui" } },
  { id: "internet", texte: "Je n’ai jamais Internet.", lignes: { internet: "Non" } },
  { id: "sansboite", texte: "Je ne veux aucune boîte à ranger.", lignes: { boites: "Non" } },
  { id: "offrir", texte: "Je veux offrir un jeu dans sa boîte.", lignes: { boites: "Oui" } },
  { id: "tourne", texte: "Rien ne doit tourner pendant que je joue.", lignes: { tourne: "Non" } },
  { id: "gros", texte: "Je veux un énorme jeu de 90 Go.", lignes: { stockage: 90 } },
];
const BESOIN = Object.fromEntries(BESOINS.map(b => [b.id, b]));
// La plus difficile : il lui faut 3 besoins. Elle vient toujours en dernier.
const DERNIERE = "supernintendo";

// L'état du bonus est dans partie.bonus, pour « Continuer ».
// regard : la console dont on lit l'étiquette. rates : besoins que la console imposée ne remplit pas. aussi : les autres consoles possibles.
const essaiNeuf = console => ({ regard: console, choix: [], rates: [], aussi: [], gagne: false });
function bonusNeuf() {
  const ordre = [...melanger(PRODUITS.map(p => p.id).filter(id => id !== DERNIERE)), DERNIERE];
  return { ordre, clients: melanger(CLIENTS).slice(0, ordre.length).map(c => c.tete), rang: 0, ...essaiNeuf(ordre[0]) };
}
const imposee = () => PRODUIT[partie.bonus.ordre[partie.bonus.rang]];
const bonusFini = (p = partie) => Boolean(p.bonus) && p.bonus.gagne && p.bonus.rang === p.bonus.ordre.length - 1;
const bonusEnCours = (p = partie) => Boolean(p.sav || p.bonus) && !bonusFini(p);
const possibles = choix => PRODUITS.filter(p => choix.every(id => besoinRempli(p, BESOIN[id])));

/* ---------- Le jeu ---------- */
function voirEtiquette(id) { partie.bonus.regard = id; afficher(); }
function basculerBesoin(id) {
  const b = partie.bonus;
  if (b.gagne) return;
  if (b.choix.includes(id)) b.choix = b.choix.filter(x => x !== id);
  else if (b.choix.length < MAX_BESOINS) b.choix = [...b.choix, id];
  // Le besoin en rouge est enlevé : l'erreur est réparée. Les autres consoles possibles, elles, restent allumées pour aider.
  b.rates = b.rates.filter(x => b.choix.includes(x));
  if (!b.rates.length && !b.aussi.length) message = null;
  afficher();
}
function validerClient() {
  const b = partie.bonus, p = imposee();
  if (b.gagne || !b.choix.length) return;
  b.rates = b.choix.filter(id => !besoinRempli(p, BESOIN[id]));
  b.aussi = b.rates.length ? [] : possibles(b.choix).filter(x => x !== p).map(x => x.id);
  if (b.rates.length) {
    b.regard = p.id; // son étiquette montre pourquoi
    message = { type: "erreur", texte: `${p.nom} : elle ne convient pas. Enlevez ${b.rates.length > 1 ? "les besoins" : "le besoin"} en rouge.` };
  } else if (b.aussi.length) {
    message = { type: "erreur", texte: `Possible aussi : ${b.aussi.map(id => PRODUIT[id].nom).join(", ")}. Ajoutez ou changez un besoin.` };
  } else {
    b.gagne = true;
    message = { type: "juste", texte: `Bravo ! Une seule console possible : ${p.nom}.` };
    plusTard(1800, clientSuivant);
  }
  afficher();
}
function clientSuivant() {
  if (bonusFini()) { popupBonusReussi(); return; }
  const b = partie.bonus;
  b.rang++;
  Object.assign(b, essaiNeuf(b.ordre[b.rang]));
  partie.tour++;
  message = null;
  afficher();
}

/* ---------- Affichage ---------- */
function bonus() {
  const b = partie.bonus, p = imposee(), vue1 = PRODUIT[b.regard], plein = b.choix.length === MAX_BESOINS;
  const enRouge = b.rates.flatMap(id => Object.keys(BESOIN[id].lignes));
  const tete = `client-${b.clients[b.rang]}-0-${b.gagne ? "content" : "neutre"}`;
  return `${consigne(`Inventez un client à qui une seule console convient : ${p.nom}.`, "client", `${b.rang + (b.gagne ? 1 : 0)} sur ${b.ordre.length}`)}<div class="magasin">
    ${vue("decor", b.gagne)}
    ${rayon(x => `data-voir="${x.id}" aria-pressed="${x === vue1}" class="${b.aussi.includes(x.id) ? "aussi" : ""}"`, x => b.gagne && x === p)}
    ${etiquette(vue1, vue1.jeu, ([cle, titre]) => `<div class="ligne ${vue1 === p && enRouge.includes(cle) ? "faux" : ""}"><span>${titre}</span>${valeur(vue1, cle)}</div>`)}
    <section class="atelier inventer" data-cle="inventer-${b.rang}"><h2>À vendre : ${p.nom}</h2>
      <div class="invente"><div class="portrait" aria-hidden="true">${personnage(tete, { cle: tete, classe: b.gagne ? "content" : "neutre", rythme: b.rang + 1 })}</div>
        <p class="paroles ${b.gagne ? "content" : ""}" aria-live="polite">${b.choix.length ? b.choix.map(id => BESOIN[id].texte).join(" ") : "Que veut ce client ? Choisissez de 1 à 3 besoins."}</p></div>
      <div class="besoins">${BESOINS.map(x => {
        const pris = b.choix.includes(x.id), rate = b.rates.includes(x.id);
        return `<button data-besoin="${x.id}" aria-pressed="${pris}" class="${rate ? "faux" : pris && b.gagne ? "bon" : ""}" ${b.gagne || plein && !pris ? "disabled" : ""}>${x.texte}${rate ? picto("non", "marque") : ""}</button>`;
      }).join("")}</div>
      <button class="action" data-valider-client ${b.choix.length && !b.gagne ? "" : "disabled"}>Valider ce client</button></section></div>`;
}

/* ---------- Fenêtres ---------- */
const TUTO_BONUS = [["rayon", "Une console est imposée. Cliquez sur le rayon pour relire toutes les étiquettes."],
  ["client", "Choisissez de 1 à 3 besoins pour votre client."],
  ["oui", "Gagné si une seule console lui convient : la console imposée."],
  ["non", "Sinon, les autres consoles possibles s’allument. Changez un besoin."]];
function popupBonus(depart, action = null) {
  popupDefi("Mission spéciale, défi 2 sur 2", "À vous d’inventer le client !", TUTO_BONUS, depart, action);
}
function entrerBonus(depart = true) {
  if (!partie.sav) partie.sav = savNeuf();
  if (!savFini()) {
    const objets = partie.sav.ordre.map(i => RAPPORTS[i].objet).filter(o => !GROUPES[OBJETS[o].groupe].manette);
    charger(partie.sav.clients, objets.flatMap(o => [`sav-${o}-ok`, `sav-${o}-panne`]));
    aller("sav");
    // L'élève a pu quitter pendant le « Réparé ! » : cette panne est déjà réglée.
    if (partie.sav.reparee) panneSuivante();
    popupSav(depart);
    return;
  }
  if (!partie.bonus) partie.bonus = bonusNeuf();
  charger(partie.bonus.clients);
  aller("bonus");
  // L'élève a pu quitter pendant le « Bravo ! » : sa console est déjà gagnée.
  if (partie.bonus.gagne) clientSuivant();
  if (!bonusFini()) popupBonus(depart);
}
function popupBonusReussi() {
  popup(`<canvas class="paillettes" id="eclat" aria-hidden="true"></canvas><div class="arrivee">${groupe(true)}</div>
    <h2>Mission spéciale réussie !</h2><p class="intro">Vous avez inventé 5 clients : la bonne console dépend de leur besoin.<br>Et vous avez fait 6 réparations :</p>${bilanReparations()}${valider("Terminer")}`,
  { classe: "reussite large", action: terminer });
  lancerPaillettes($("eclat"), { eclat: 70, duree: 1000 });
}
