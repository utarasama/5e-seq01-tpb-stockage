/* Les 20 clients en réserve. L'image s'appelle images/client-<tete>-….png.
   niveau : 1 = une demande simple, 2 = deux demandes, 3 = deux demandes et une seule console possible.
   besoins : ce que le client demande. Une console convient si son étiquette remplit tous les besoins ;
   l'élève doit prouver chaque besoin en cliquant sur une de ses lignes.
   Un nombre veut dire « au moins autant de Go ». refus : la réponse du client quand ce besoin n'est pas rempli. */
const CLIENTS = [
  { tete: "ado", niveau: 1, demande: "Je joue dans le train, et ça secoue tout le temps !",
    besoins: [{ lignes: { voyage: "Oui", tourne: "Non" }, refus: "Elle reste branchée à une prise. Je ne peux pas l’emporter dans le train !" }],
    merci: "Super, je l’emporte dans le train !" },
  { tete: "papi", niveau: 1, demande: "Je n’ai jamais Internet, ni chez moi ni ailleurs.",
    besoins: [{ lignes: { internet: "Non" }, refus: "Il faut Internet pour avoir les jeux. Moi, je n’en ai pas !" }],
    merci: "Parfait, pas besoin d’Internet !" },
  { tete: "enfant", niveau: 1, demande: "Je perds toujours mes boîtes de jeux…",
    besoins: [{ lignes: { boites: "Non" }, refus: "Encore des boîtes ? Je vais les perdre !" }],
    merci: "Génial, plus rien à perdre !" },
  { tete: "copain", niveau: 1, demande: "Je veux prêter mes jeux à mes copains.",
    besoins: [{ lignes: { preter: "Oui" }, refus: "Le jeu reste dans la console. Je prête quoi à mes copains ?" }],
    merci: "Trop bien, on va s’échanger nos jeux !" },
  { tete: "facteur", niveau: 1, demande: "Je veux jouer dans le bus, à l’aller et au retour.",
    besoins: [{ lignes: { voyage: "Oui" }, refus: "Il n’y a pas de prise dans le bus !" }],
    merci: "Le trajet va passer plus vite. Merci !" },
  { tete: "voisin", niveau: 1, demande: "Je veux acheter un jeu et y jouer tout de suite, sans sortir de chez moi.",
    besoins: [{ lignes: { internet: "Oui", boites: "Non" }, refus: "Il faut attendre une boîte. Moi, je veux jouer tout de suite !" }],
    merci: "Je télécharge, et je joue. Merci !" },
  { tete: "soeur", niveau: 1, demande: "Mon étagère est pleine. Je ne veux plus une seule boîte !",
    besoins: [{ lignes: { boites: "Non" }, refus: "Une boîte de plus ? Mon étagère va s’écrouler !" }],
    merci: "Ouf, mon étagère est sauvée !" },
  { tete: "dame", niveau: 1, demande: "Mon chat bouscule tout. Rien ne doit tourner pendant que je joue !",
    besoins: [{ lignes: { tourne: "Non" }, refus: "Un disque qui tourne ? Avec mon chat, c’est risqué !" }],
    merci: "Le chat peut bousculer la console. Merci !" },
  { tete: "maman", niveau: 2, demande: "Je veux prêter mes jeux. Et chez moi, ça bouscule : rien ne doit tourner !",
    besoins: [{ lignes: { preter: "Oui" }, refus: "Le jeu reste dans la console. Je prête quoi ?" },
      { lignes: { tourne: "Non" }, refus: "Un disque qui tourne ? Chez moi, ça bouscule trop !" }],
    merci: "Des jeux solides, et je peux les prêter. Merci !" },
  { tete: "garagiste", niveau: 2, demande: "Je n’ai jamais Internet. Et dans mon garage, tout vibre : rien ne doit tourner !",
    besoins: [{ lignes: { internet: "Non" }, refus: "Je n’ai jamais Internet. Comment j’aurai mes jeux ?" },
      { lignes: { tourne: "Non" }, refus: "Un disque qui tourne ? Ici, tout vibre !" }],
    merci: "Voilà qui va plaire au garage. Merci !" },
  { tete: "cousine", niveau: 2, demande: "J’offre un jeu dans sa boîte. Et la console doit rester au salon, sans partir en voyage.",
    besoins: [{ lignes: { boites: "Oui" }, refus: "Il n’y a pas de boîte. Je ne peux rien emballer !" },
      { lignes: { voyage: "Non" }, refus: "Celle-ci peut partir en voyage. Je veux qu’elle reste au salon !" }],
    merci: "Il me faut du papier cadeau. Merci !" },
  { tete: "grandpere", niveau: 2, demande: "Une console qui ne part pas en voyage, et sans rien qui tourne.",
    besoins: [{ lignes: { voyage: "Non" }, refus: "Celle-ci peut partir en voyage. Je n’en veux pas !" },
      { lignes: { tourne: "Non" }, refus: "Il y a un disque qui tourne. Je n’en veux pas !" }],
    merci: "Elle sera très bien au salon. Merci !" },
  { tete: "fille", niveau: 3, demande: "Je veux jouer en voiture, sans aucune boîte à ranger !",
    besoins: [{ lignes: { voyage: "Oui" }, refus: "Il lui faut une prise. Il n’y en a pas dans la voiture !" },
      { lignes: { boites: "Non" }, refus: "Il y a encore des boîtes à ranger !" }],
    merci: "Trop bien, tout est dans la console !" },
  { tete: "etudiant", niveau: 3, demande: "Je veux un très gros jeu de 90 Go, dans une boîte, pour le prêter à mon frère.",
    besoins: [{ lignes: { preter: "Oui", boites: "Oui" }, refus: "Il n’y a pas de boîte. Je prête quoi à mon frère ?" },
      { lignes: { stockage: 90 }, refus: "90 Go ? Ça ne rentre pas dans cette cartouche !" }],
    merci: "Mon gros jeu rentre sur le disque. Merci !" },
  { tete: "mamie", niveau: 3, demande: "Pas de boîtes à ranger. Et la console ne doit pas pouvoir partir en voyage !",
    besoins: [{ lignes: { boites: "Non" }, refus: "Encore des boîtes à ranger ? Non merci !" },
      { lignes: { voyage: "Non" }, refus: "Mon petit-fils va l’emporter partout !" }],
    merci: "Elle restera au salon. Merci !" },
  { tete: "routarde", niveau: 3, demande: "Je veux jouer en voyage. Et je n’ai pas Internet, ni chez moi ni là-bas.",
    besoins: [{ lignes: { voyage: "Oui" }, refus: "Il lui faut une prise. Je dors sous la tente !" },
      { lignes: { internet: "Non" }, refus: "Il faut Internet pour avoir les jeux. Je n’en ai nulle part !" }],
    merci: "Elle rentre dans mon sac. Merci !" },
  { tete: "monteur", niveau: 3, demande: "Je veux un jeu énorme, 70 Go. Mais je n’ai jamais Internet.",
    besoins: [{ lignes: { internet: "Non" }, refus: "Il faut Internet pour avoir ce jeu. Je n’en ai pas !" },
      { lignes: { stockage: 70 }, refus: "70 Go ? Ça ne rentre pas dans cette cartouche !" }],
    merci: "70 Go sur un disque, sans Internet. Parfait !" },
  { tete: "tata", niveau: 3, demande: "Je veux offrir un jeu de 80 Go, dans une belle boîte.",
    besoins: [{ lignes: { boites: "Oui" }, refus: "Il n’y a pas de boîte. Je ne peux rien emballer !" },
      { lignes: { stockage: 80 }, refus: "80 Go ? Ça ne rentre pas dans cette cartouche !" }],
    merci: "Mon neveu va être ravi. Merci !" },
  { tete: "lyceen", niveau: 3, demande: "On joue dans le bus avec mes amis, et on s’échange nos jeux.",
    besoins: [{ lignes: { voyage: "Oui" }, refus: "Il n’y a pas de prise dans le bus !" },
      { lignes: { preter: "Oui" }, refus: "Le jeu reste dans la console. On s’échange quoi ?" }],
    merci: "Mes amis vont adorer. Merci !" },
  { tete: "jumelle", niveau: 3, demande: "Je veux jouer dans le train, à un énorme jeu de 100 Go !",
    besoins: [{ lignes: { voyage: "Oui" }, refus: "Il n’y a pas de prise à ma place dans le train !" },
      { lignes: { stockage: 100 }, refus: "100 Go ? Ça ne rentre pas dans cette cartouche !" }],
    merci: "Un jeu énorme dans mes mains. Merci !" },
];
const CLIENT = Object.fromEntries(CLIENTS.map(c => [c.tete, c]));

/* ---------- Les réponses : calculées à partir des étiquettes ---------- */
const remplit = (produit, ligne, voulu) => typeof voulu === "number" ? produit.etiquette[ligne] >= voulu : produit.etiquette[ligne] === voulu;
const besoinRempli = (produit, besoin) => Object.entries(besoin.lignes).every(([ligne, voulu]) => remplit(produit, ligne, voulu));
const convient = (produit, client) => client.besoins.every(b => besoinRempli(produit, b));
// Le principe obligatoire pour ce client, ou null si plusieurs principes conviennent.
function principeObligatoire(client) {
  const principes = new Set(PRODUITS.filter(p => convient(p, client)).map(p => p.principe));
  return principes.size === 1 ? [...principes][0] : null;
}

/* ---------- Le tirage : 7 clients, du plus simple au plus difficile ---------- */
const PAR_NIVEAU = { 1: 3, 2: 2, 3: 2 };
function melanger(liste) {
  const l = [...liste];
  for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
  return l;
}
// Chaque principe (cartouche, disque, mémoire interne) est obligatoire pour au moins un client.
// On évite les clients déjà vus tant que la réserve le permet.
function tirer(vus = []) {
  for (let essai = 0; ; essai++) {
    const dejaVu = c => essai < 200 && vus.includes(c.tete) ? 1 : 0;
    const choisis = Object.entries(PAR_NIVEAU).flatMap(([niveau, n]) =>
      melanger(CLIENTS.filter(c => c.niveau === Number(niveau))).sort((a, b) => dejaVu(a) - dejaVu(b)).slice(0, n));
    if (new Set(choisis.map(principeObligatoire).filter(Boolean)).size === Object.keys(PRINCIPES).length) return choisis.map(c => c.tete);
  }
}
