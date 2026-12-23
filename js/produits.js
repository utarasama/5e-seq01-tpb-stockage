/* Les trois produits du rayon et leur étiquette. Sources dans le README. */
const LIGNES = [
  ["tourne", "Une pièce tourne pour lire le jeu"],
  ["preter", "Le jeu peut se prêter"],
  ["internet", "Internet pour avoir le jeu"],
  ["boites", "Des boîtes de jeux à ranger"],
  ["voyage", "Se joue en voyage"],
  ["films", "Lit les films sur disque"],
];
const PRODUITS = [
  { id: "cartouche", nom: "Switch", detail: "à cartouches", jeu: "le jeu est dans une cartouche",
    etiquette: { tourne: "Non", preter: "Oui", internet: "Non", boites: "Oui", voyage: "Oui", films: "Non" } },
  { id: "disque", nom: "PlayStation 5", detail: "avec lecteur", jeu: "le jeu est sur un disque",
    etiquette: { tourne: "Oui", preter: "Oui", internet: "Non", boites: "Oui", voyage: "Non", films: "Oui" } },
  { id: "telecharge", nom: "PlayStation 5", detail: "sans lecteur", jeu: "le jeu est téléchargé",
    etiquette: { tourne: "Non", preter: "Non", internet: "Oui", boites: "Non", voyage: "Non", films: "Non" } },
];
const PRODUIT = Object.fromEntries(PRODUITS.map(p => [p.id, p]));
