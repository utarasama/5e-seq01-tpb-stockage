/* La partie en cours, et les questions qu'on peut lui poser.
   Elle est gardée sur le poste pour « Continuer », pendant 2 heures au plus.
   « Jouer » repart de zéro, après confirmation. L'écran de fin reste disponible dans le menu. Aucun nom n'est demandé. */
const CLE = "magasin-partie-4", DUREE = 2 * 60 * 60 * 1000;
// essais : les réponses déjà données à chaque question. vus : les clients déjà tirés. reponses : leur ordre dans la mission 2.
// sav et bonus : les deux défis du bonus. finie : l'heure de la fin du TP.
const neuve = () => ({ mission: 0, essais: {}, places: [], ouverte: null, vente: null, vus: [], reponses: null, sav: null, bonus: null, finie: 0, tour: 0, date: Date.now() });
let partie = neuve();
let ecran = "menu";      // menu, jeu, fin, sav ou bonus
let message = null;      // { type: "erreur" ou "juste", texte, ligne }
let choisie = null;      // mot pris au clic, en attente d'une place
let attente = null;      // question réussie, montrée en vert un instant avant la suite

function sauvegarde() {
  try {
    const p = JSON.parse(localStorage.getItem(CLE));
    return p && Date.now() - p.date < DUREE ? p : null;
  } catch { return null; }
}
function garder() {
  partie.date = Date.now();
  try { localStorage.setItem(CLE, JSON.stringify(partie)); } catch { /* stockage bloqué : le TP marche, sans « Continuer » */ }
}
function oublier() { try { localStorage.removeItem(CLE); } catch { /* idem */ } }

const essais = id => partie.essais[id] || [];
const reussie = q => essais(q.id).includes(q.bonne);
const suivante = liste => liste.find(q => !reussie(q) || q.id === attente);
const nbReussies = liste => liste.filter(reussie).length;

function missionFinie() {
  return [() => PRODUITS.every(rayonPret), () => QUESTIONS.every(reussie), () => Boolean(partie.vente) && venteFinie(), () => partie.places.length === MOTS.length][partie.mission]();
}
function entrerMission(depart = true) {
  if (partie.mission === 2) reprendreVente();
  aller("jeu");
  if (missionFinie()) popupReussite(); else popupMission(depart);
}
// La fin du TP est gardée elle aussi : on la revoit depuis le menu, avec son heure.
function terminer() {
  partie.finie = partie.finie || Date.now();
  garder();
  aller("fin");
}
function missionSuivante() {
  if (partie.mission === MISSIONS.length - 1) { terminer(); return; }
  partie.mission++;
  entrerMission();
}

/* Une question : l'élève réessaie jusqu'à la bonne réponse. Rend vrai si c'est juste. */
function juger(q, valeur) {
  if (attente || reussie(q) || essais(q.id).includes(valeur)) return false;
  partie.essais[q.id] = [...essais(q.id), valeur];
  const juste = valeur === q.bonne;
  message = juste ? { type: "juste", texte: "Bravo !" } : { type: "erreur", texte: q.aide, ligne: q.ligne };
  return juste;
}
