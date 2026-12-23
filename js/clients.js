/* Les clients, du plus simple au plus difficile. L'image s'appelle images/client-<tete>-….png.
   besoins : ce que le client demande. Une console convient si son étiquette remplit tous les besoins ;
   l'élève doit prouver chaque besoin en cliquant sur une de ses lignes.
   Un nombre veut dire « au moins autant de Go ». refus : la réponse du client quand ce besoin n'est pas rempli. */
const CLIENTS = [
  { tete: "ado", demande: "Je joue dans le train, et ça secoue tout le temps !",
    besoins: [{ lignes: { voyage: "Oui", tourne: "Non" }, refus: "Elle reste branchée à une prise. Je ne peux pas l’emporter dans le train !" }],
    merci: "Super, je l’emporte dans le train !" },
  { tete: "papi", demande: "Chez moi, je n’ai pas Internet.",
    besoins: [{ lignes: { internet: "Non" }, refus: "Il faut Internet pour avoir les jeux. Moi, je n’en ai pas !" }],
    merci: "Parfait, pas besoin d’Internet !" },
  { tete: "enfant", demande: "Je perds toujours mes boîtes de jeux…",
    besoins: [{ lignes: { boites: "Non" }, refus: "Encore des boîtes ? Je vais les perdre !" }],
    merci: "Génial, plus rien à perdre !" },
  { tete: "maman", demande: "Je veux prêter mes jeux. Et chez moi, ça bouscule : rien ne doit tourner !",
    besoins: [{ lignes: { preter: "Oui" }, refus: "Le jeu reste dans la console. Je prête quoi ?" },
      { lignes: { tourne: "Non" }, refus: "Un disque qui tourne ? Chez moi, ça bouscule trop !" }],
    merci: "Des jeux solides, et je peux les prêter. Merci !" },
  { tete: "fille", demande: "Je veux jouer en voiture, sans aucune boîte à ranger !",
    besoins: [{ lignes: { voyage: "Oui" }, refus: "Il lui faut une prise. Il n’y en a pas dans la voiture !" },
      { lignes: { boites: "Non" }, refus: "Il y a encore des boîtes à ranger !" }],
    merci: "Trop bien, tout est dans la console !" },
  { tete: "etudiant", demande: "Je veux un très gros jeu de 90 Go, dans une boîte, pour le prêter à mon frère.",
    besoins: [{ lignes: { preter: "Oui", boites: "Oui" }, refus: "Il n’y a pas de boîte. Je prête quoi à mon frère ?" },
      { lignes: { stockage: 90 }, refus: "90 Go ? Ça ne rentre pas dans cette cartouche !" }],
    merci: "Mon gros jeu rentre sur le disque. Merci !" },
  { tete: "mamie", demande: "Pas de boîtes à ranger. Et la console ne doit pas pouvoir partir en voyage !",
    besoins: [{ lignes: { boites: "Non" }, refus: "Encore des boîtes à ranger ? Non merci !" },
      { lignes: { voyage: "Non" }, refus: "Mon petit-fils va l’emporter partout !" }],
    merci: "Elle restera au salon. Merci !" },
];
const remplit = (produit, ligne, voulu) => typeof voulu === "number" ? produit.etiquette[ligne] >= voulu : produit.etiquette[ligne] === voulu;
const besoinRempli = (produit, besoin) => Object.entries(besoin.lignes).every(([ligne, voulu]) => remplit(produit, ligne, voulu));
