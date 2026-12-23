/* Les cinq produits du rayon et leur étiquette. Sources dans le README. */
const LIGNES = [
  ["tourne", "Une pièce tourne pour lire le jeu"],
  ["preter", "Le jeu peut se prêter"],
  ["internet", "Internet pour avoir le jeu"],
  ["boites", "Des boîtes de jeux à ranger"],
  ["voyage", "Se joue en voyage"],
  ["stockage", "Capacité de stockage"],
];
// Les trois principes techniques pour stocker le jeu.
const PRINCIPES = {
  cartouche: { nom: "Une cartouche", picto: "cartouche", phrase: "Le jeu est dans une cartouche.", comment: "Une puce, dans une boîte à glisser dans la console." },
  disque: { nom: "Un disque", picto: "disque", phrase: "Le jeu est sur un disque.", comment: "Il tourne, et un laser le lit." },
  interne: { nom: "La mémoire interne", picto: "puce", phrase: "Le jeu est téléchargé.", comment: "Le jeu est téléchargé, puis rangé dans la console." },
};
// court : le nom sur le rayon. stockage : en Go. ou : ce qui contient le jeu.
// vu : ce que l'élève observe quand il ouvre la console, dans la mission 1.
const PRODUITS = [
  { id: "supernintendo", court: "Super<br>Nintendo", nom: "Super Nintendo", principe: "cartouche", ou: "cartouche",
    vu: ["On enfonce le jeu dans la fente, sur le dessus.", "Dans le jeu, il y a une puce. Rien ne bouge.", "Le jeu s’achète dans une boîte."],
    etiquette: { tourne: "Non", preter: "Oui", internet: "Non", boites: "Oui", voyage: "Non", stockage: 0.006 } },
  { id: "switch", court: "Switch", nom: "Switch", principe: "cartouche", ou: "cartouche",
    vu: ["On glisse le petit jeu dans la fente, en haut.", "Dans le jeu, il y a une puce. Rien ne bouge.", "Le jeu s’achète dans une boîte."],
    etiquette: { tourne: "Non", preter: "Oui", internet: "Non", boites: "Oui", voyage: "Oui", stockage: 32 } },
  { id: "xbox", court: "Xbox<br>Series X", nom: "Xbox Series X", principe: "disque", ou: "disque",
    vu: ["On glisse le jeu dans la fente, à l’avant.", "Il tourne très vite, et un laser rouge le lit.", "Le jeu s’achète dans une boîte."],
    etiquette: { tourne: "Oui", preter: "Oui", internet: "Non", boites: "Oui", voyage: "Non", stockage: 100 } },
  { id: "ps5", court: "PS5 sans<br>lecteur", nom: "PlayStation 5 sans lecteur", principe: "interne", ou: "mémoire interne",
    vu: ["Pas de fente : le jeu arrive par Internet.", "Il est rangé dans la console, sur une puce.", "Il n’y a aucune boîte. Rien ne bouge."],
    etiquette: { tourne: "Non", preter: "Non", internet: "Oui", boites: "Non", voyage: "Non", stockage: 825 } },
  { id: "steamdeck", court: "Steam<br>Deck", nom: "Steam Deck", principe: "interne", ou: "mémoire interne",
    vu: ["Pas de fente : le jeu arrive par Internet.", "Il est rangé dans la console, sur une puce.", "Il n’y a aucune boîte. Rien ne bouge."],
    etiquette: { tourne: "Non", preter: "Non", internet: "Oui", boites: "Non", voyage: "Oui", stockage: 512 } },
];
for (const p of PRODUITS) p.jeu = PRINCIPES[p.principe].phrase;
const PRODUIT = Object.fromEntries(PRODUITS.map(p => [p.id, p]));
const enOctets = go => go < 1 ? `${Math.round(go * 1000)} Mo` : `${go} Go`;
