/* Les fenêtres : consigne, plus de cœurs, fin. */
let apresPopup = null;
function popup(contenu, { classe = "", action = null } = {}) {
  apresPopup = action;
  const d = $("popup");
  d.className = classe;
  d.innerHTML = contenu;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
// Fermer (bouton, Echap) fait toujours la suite prévue : aucun élève ne reste bloqué.
function fermerPopup() {
  const suite = apresPopup;
  apresPopup = null;
  $("popup").close();
  if (suite) suite();
}
const valider = texte => `<button class="action" data-fermer autofocus>${texte}</button>`;

const ETAPES = [["client", "Lisez la demande du client."], ["rayon", "Cliquez sur une console du rayon pour la lui proposer."],
  ["fiche", "Prouvez votre choix : cliquez sur la ligne de l’étiquette qui répond au client. Parfois, il en faut 2."], ["coeur", "Un client fâché coûte un cœur. Changer de console avant de prouver ne coûte rien."]];
function popupConsigne() {
  popup(`<p class="niveau">Mission 3 sur 4 : ouvrir le magasin</p><h2>Donnez à chaque client la console qu’il lui faut.</h2>
    <ol class="etapes">${ETAPES.map(([p, t]) => `<li>${picto(p, "dessin")}<span>${t}</span></li>`).join("")}</ol>${valider("J’ai compris")}`);
}
function popupPlusDeCoeurs() {
  popup(`<div class="grands-coeurs">${coeurs()}</div><h2>Plus de cœurs ! On retente ?</h2>
    <p class="intro">Vous repartez avec 3 cœurs. Relisez bien les étiquettes !</p>${valider("Rejouer")}`, { action: nouvellePartie });
}
function popupFin() {
  popup(`<h2>Tous les clients sont servis !</h2><div class="grands-coeurs">${coeurs()}</div>
    <p class="intro">C’est la fin de cet aperçu.</p>${valider("Rejouer")}`, { classe: "reussite", action: nouvellePartie });
}
