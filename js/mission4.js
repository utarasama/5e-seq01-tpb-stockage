/* Mission 4, Fermer la caisse : compléter le bilan avec les mots à placer.
   Les définitions sont celles des fiches élèves 1 et 2. */
const MOTS = [
  { id: "stocker", mot: "stocker le jeu", aide: "« Stocker le jeu » : cherchez ce que toutes les consoles doivent faire." },
  { id: "fonction", mot: "fonction technique", aide: "« Fonction technique » : c’est ce que l’objet doit faire." },
  { id: "principes", mot: "principes techniques", aide: "« Principes techniques » : ce sont les façons de le faire. Il y en a trois." },
  { id: "cartouche", mot: "cartouche", aide: "« Cartouche » : elle contient une puce, et rien ne tourne." },
  { id: "disque", mot: "disque", aide: "« Disque » : il tourne." },
  { id: "telecharge", mot: "téléchargé", aide: "« Téléchargé » : c’est un jeu qui arrive par Internet." },
  { id: "interne", mot: "mémoire interne", aide: "« Mémoire interne » : elle est dans la console." },
];
const ORDRE_MOTS = ["disque", "principes", "interne", "stocker", "cartouche", "fonction", "telecharge"];
// [mot] marque une place à remplir.
const BILAN = [
  ["", "Toutes les consoles du rayon doivent [stocker]. C’est leur [fonction]."],
  ["", "Il y a trois façons de le faire. Ce sont trois [principes] :"],
  ["cartouche", "une puce, dans une [cartouche] ;"],
  ["disque", "un laser, qui lit un [disque] ;"],
  ["puce", "un jeu [telecharge] par Internet, rangé dans la [interne]."],
];

function deposer(id, depot) {
  if (missionFinie()) return;
  if (!id) { message = { type: "erreur", texte: "Cliquez d’abord sur un mot, puis sur sa place." }; afficher(); return; }
  choisie = null;
  if (id !== depot) message = { type: "erreur", texte: MOTS.find(m => m.id === id).aide };
  else {
    partie.places.push(id);
    const echange = partie.places.length === 4;
    if (echange) partie.tour++;
    message = { type: "juste", texte: echange ? `Bravo ! Élève ${partie.tour % 2 + 1}, prenez la souris.` : "Bravo !" };
  }
  afficher();
  if (missionFinie()) plusTard(1800, popupReussite);
}

const texteBilan = texte => texte.replace(/\[(\w+)\]/g, (_, id) => {
  const m = MOTS.find(x => x.id === id);
  return partie.places.includes(id) ? `<b class="place" data-cle="place-${id}">${m.mot}</b>` : `<button class="trou" data-cle="trou-${id}" data-depot="${id}" aria-label="Place vide">?</button>`;
});
function mission4() {
  return `${consigne(choisie ? "Cliquez maintenant sur sa place dans le bilan." : "Lisez le bilan, puis glissez chaque mot à sa place.", "main", `${partie.places.length} sur ${MOTS.length}`)}<div class="magasin">
    ${vue("decor-nuit", message && message.type === "juste")}${rayon(() => "disabled")}
    <section class="etiquette mots"><h2>Les mots à placer</h2><div class="reserve">${ORDRE_MOTS.map(id => MOTS.find(m => m.id === id)).map(m => partie.places.includes(m.id) ? `<span data-cle="vide-${m.id}"></span>`
      : `<button data-cle="mot-${m.id}" class="mot" data-carte="${m.id}" aria-pressed="${choisie === m.id}">${m.mot}</button>`).join("")}</div></section>
    <section class="atelier ticket"><h2>Bilan de la journée</h2>${BILAN.map(([img, t]) => `<p class="${img ? "puce" : ""}">${img ? picto(img, "dessin") : ""}<span>${texteBilan(t)}</span></p>`).join("")}</section></div>`;
}
