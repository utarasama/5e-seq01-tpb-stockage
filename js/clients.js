/* Les clients. L'image s'appelle images/client-<tete>-….png.
   preuves : pour chaque produit qui convient, les lignes de l'étiquette qui le prouvent.
   refus : ce que répond le client quand le produit ne convient pas. */
const CLIENTS = [
  { tete: "ado", demande: "Je joue dans le train, et ça secoue tout le temps !",
    preuves: { cartouche: ["tourne", "voyage"] },
    refus: { disque: "Dans le train, ça secoue. Un disque qui tourne n’aime pas ça !", telecharge: "Elle doit rester branchée. Je ne peux pas l’emporter dans le train !" },
    merci: "Super, rien ne tourne : ça peut secouer !" },
  { tete: "papi", demande: "J’ai plein de films sur disque. Je veux les regarder aussi.",
    preuves: { disque: ["films"] },
    refus: { cartouche: "Et mes films ? Un disque n’entre pas dans cette petite fente !", telecharge: "Et mes films ? Il n’y a pas de lecteur de disque !" },
    merci: "Parfait ! Ce soir, c’est cinéma." },
  { tete: "enfant", demande: "Je perds toujours mes boîtes de jeux…",
    preuves: { telecharge: ["boites"] },
    refus: { cartouche: "Des petites cartouches ? Je vais encore les perdre !", disque: "Encore des boîtes ? Je vais les perdre !" },
    merci: "Génial, plus rien à perdre !" },
  { tete: "maman", demande: "Je veux prêter mes jeux à ma sœur.",
    preuves: { cartouche: ["preter"], disque: ["preter"] },
    refus: { telecharge: "Le jeu reste dans la console. Je prête quoi à ma sœur ?" },
    merci: "Ma sœur va être contente. Merci !" },
];
