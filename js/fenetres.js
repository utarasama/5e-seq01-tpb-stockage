/* Les fenêtres : explications, réussites, plus de cœurs. */
const LECTURE = 1000;
let apresPopup = null, lecture = 0;
function popup(contenu, { classe = "", action = null } = {}) {
  apresPopup = action;
  const d = $("popup");
  d.className = classe;
  d.innerHTML = contenu;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
  // Une consigne reste affichée au moins une seconde : son bouton est gris, un double-clic ne la ferme pas.
  clearTimeout(lecture);
  const b = d.querySelector("[data-lecture]");
  if (b) lecture = setTimeout(() => { b.disabled = false; b.focus(); }, LECTURE);
}
// Fermer (bouton, Echap) fait toujours la suite prévue : aucun élève ne reste bloqué.
function fermerPopup() {
  if ($("popup").querySelector("[data-lecture]:disabled")) return;
  const suite = apresPopup;
  apresPopup = null;
  $("popup").close();
  if (suite) suite();
}
const valider = texte => `<button class="action" data-fermer autofocus>${texte}</button>`;
const validerConsigne = texte => `<button class="action" data-fermer data-lecture disabled>${texte}</button>`;

function popupBut(texteBouton, action) {
  popup(`<p class="niveau">Votre mission</p><h2>Tenez un magasin de jeux vidéo&nbsp;!</h2>
    <p class="intro">Où est rangé le jeu ? Découvrez-le, puis conseillez vos clients.</p>
    <ol class="vignettes">${MISSIONS.map((m, i) => `<li>${picto(m.picto, "dessin")}<b>${i + 1}. ${m.nom}</b></li>`).join("")}</ol>
    <p class="astuce">${dessin("souris")}<span>Vous êtes deux : l’écran indique qui prend la souris. Il n’y a rien à écrire.</span></p>
    <p class="astuce">${dessin("fiche")}<span>La Switch et la Xbox peuvent aussi télécharger des jeux. Ici, on compare leurs jeux en boîte.</span></p>${validerConsigne(texteBouton)}`, { action });
}
function popupMission(depart = true) {
  const i = partie.mission, m = MISSIONS[i];
  popup(`<p class="niveau">Mission ${i + 1} sur ${MISSIONS.length} : ${m.nom}</p><h2>${m.but}</h2>
    <ol class="etapes">${m.etapes.map(([p, t]) => `<li>${picto(p, "dessin")}<span>${t}</span></li>`).join("")}</ol>${validerConsigne(depart ? "Commencer" : "Reprendre")}`);
}
// Les consignes des deux défis du bonus
function popupDefi(surtitre, but, etapes, depart, action) {
  popup(`<p class="niveau">${surtitre}</p><h2>${but}</h2>
    <ol class="etapes">${etapes.map(([p, t]) => `<li>${picto(p, "dessin")}<span>${t}</span></li>`).join("")}</ol>${validerConsigne(depart ? "Commencer" : "Reprendre")}`, { action });
}
function popupRecommencer(p) {
  popup(`<h2>Effacer la partie de ${heure(p)} ?</h2><p class="intro">Une partie est déjà enregistrée sur cet ordinateur.</p>
    <div class="suite"><button class="action" data-fermer autofocus>Non, la garder</button><button class="action rouge" data-nouvelle>Oui, recommencer</button></div>`);
}
function popupReussite() {
  const i = partie.mission, m = MISSIONS[i];
  popup(`<canvas class="paillettes" id="eclat" aria-hidden="true"></canvas><div class="arrivee">${groupe(true)}</div>
    <h2>Mission ${i + 1} réussie !</h2>${i === 2 ? `<div class="grands-coeurs">${coeurs()}</div>` : ""}<p class="intro">${m.trouve}</p>
    <ol class="etoiles" aria-label="${i + 1} missions réussies sur ${MISSIONS.length}">${MISSIONS.map((x, k) => `<li class="${k <= i ? "faite" : ""}">${dessin(x.picto)}</li>`).join("")}</ol>
    ${valider(i === MISSIONS.length - 1 ? "Terminer le TP" : "Mission suivante")}`, { classe: "reussite", action: missionSuivante });
  lancerPaillettes($("eclat"), { eclat: 70, duree: 1000 });
}
function popupPlusDeCoeurs() {
  popup(`<div class="grands-coeurs">${coeurs()}</div><h2>Plus de cœurs ! On retente ?</h2>
    <p class="intro">Vous repartez avec 3 cœurs et 7 autres clients. Relisez bien les étiquettes !</p>${valider("Rejouer")}`,
  { action: () => { nouvelleVente(); aller("jeu"); } });
}
