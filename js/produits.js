/* Les cinq produits du rayon et leur étiquette. Sources dans le README. */
const LIGNES = [
  ["tourne", "Une pièce tourne pour lire le jeu"],
  ["preter", "Le jeu peut se prêter"],
  ["internet", "Internet pour avoir le jeu"],
  ["boites", "Des boîtes de jeux à ranger"],
  ["voyage", "Se joue en voyage"],
  ["stockage", "Capacité de stockage"],
];
// court : le nom sur le rayon. stockage : en Go. ou : ce qui contient le jeu.
const PRODUITS = [
  { id: "supernintendo", court: "Super<br>Nintendo", nom: "Super Nintendo", jeu: "Le jeu est dans une cartouche.",
    etiquette: { tourne: "Non", preter: "Oui", internet: "Non", boites: "Oui", voyage: "Non", stockage: 0.006 }, ou: "cartouche" },
  { id: "switch", court: "Switch", nom: "Switch", jeu: "Le jeu est dans une cartouche.",
    etiquette: { tourne: "Non", preter: "Oui", internet: "Non", boites: "Oui", voyage: "Oui", stockage: 32 }, ou: "cartouche" },
  { id: "xbox", court: "Xbox<br>Series X", nom: "Xbox Series X", jeu: "Le jeu est sur un disque.",
    etiquette: { tourne: "Oui", preter: "Oui", internet: "Non", boites: "Oui", voyage: "Non", stockage: 100 }, ou: "disque" },
  { id: "ps5", court: "PS5 sans<br>lecteur", nom: "PlayStation 5 sans lecteur", jeu: "Le jeu est téléchargé.",
    etiquette: { tourne: "Non", preter: "Non", internet: "Oui", boites: "Non", voyage: "Non", stockage: 825 }, ou: "mémoire interne" },
  { id: "steamdeck", court: "Steam<br>Deck", nom: "Steam Deck", jeu: "Le jeu est téléchargé.",
    etiquette: { tourne: "Non", preter: "Non", internet: "Oui", boites: "Non", voyage: "Oui", stockage: 512 }, ou: "mémoire interne" },
];
const PRODUIT = Object.fromEntries(PRODUITS.map(p => [p.id, p]));
const enOctets = go => go < 1 ? `${Math.round(go * 1000)} Mo` : `${go} Go`;
