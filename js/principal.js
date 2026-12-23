/* Les clics et le démarrage. */
document.addEventListener("click", e => {
  if (ignorerClic) return;
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if ("fermer" in d) fermerPopup();
  else if ("jouer" in d) { oublier(); partie = neuve(); popupBut("C’est parti !", entrerMission); }
  else if ("continuer" in d) { partie = sauvegarde() || neuve(); entrerMission(false); }
  else if ("aideGenerale" in d) popupBut("J’ai compris", null);
  else if ("aide" in d) popupMission(false);
  else if ("menu" in d) aller("menu");
  else if ("bulle" in d) redemander();
  else if (d.ouvrir) ouvrir(d.ouvrir);
  else if (d.repondre) (partie.mission === 0 ? repondreRayon : repondreComparaison)(d.repondre, d.valeur);
  else if (d.proposer) proposer(d.proposer);
  else if (d.prouver) prouver(d.prouver);
  else if (d.carte) { choisie = choisie === d.carte ? null : d.carte; message = null; afficher(); }
  else if (d.depot) deposer(choisie, d.depot);
});
$("popup").addEventListener("cancel", e => { e.preventDefault(); fermerPopup(); });

/* Raccourci du professeur : #mission-3 à la fin de l'adresse ouvre directement la mission 3 (ou #fin). */
function raccourci() {
  const m = /^#mission-([1-4])$/.exec(location.hash);
  if (location.hash !== "#fin" && !m) return false;
  partie = neuve();
  if (!m) { aller("fin"); return true; }
  partie.mission = Number(m[1]) - 1;
  entrerMission();
  return true;
}
addEventListener("hashchange", raccourci);
if (!raccourci()) afficher();
