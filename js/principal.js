/* Les clics et le démarrage. */
document.addEventListener("click", e => {
  if (ignorerClic) return;
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if ("fermer" in d) fermerPopup();
  else if ("jouer" in d) { oublier(); partie = neuve(); popupBut("C’est parti !", entrerMission); }
  else if ("continuer" in d) { partie = sauvegarde() || neuve(); if (partie.bonus) entrerBonus(false); else entrerMission(false); }
  else if ("bonus" in d) entrerBonus();
  else if ("aideGenerale" in d) popupBut("J’ai compris", null);
  else if ("aide" in d) { if (ecran === "bonus") popupBonus(false); else popupMission(false); }
  else if ("menu" in d) aller("menu");
  else if ("bulle" in d) redemander();
  else if (d.voir) voirEtiquette(d.voir);
  else if (d.besoin) basculerBesoin(d.besoin);
  else if ("validerClient" in d) validerClient();
  else if (d.ouvrir) ouvrir(d.ouvrir);
  else if (d.repondre) (partie.mission === 0 ? repondreRayon : repondreComparaison)(d.repondre, d.valeur);
  else if (d.proposer) proposer(d.proposer);
  else if (d.prouver) prouver(d.prouver);
  else if (d.carte) { choisie = choisie === d.carte ? null : d.carte; message = null; afficher(); }
  else if (d.depot) deposer(choisie, d.depot);
});
$("popup").addEventListener("cancel", e => { e.preventDefault(); fermerPopup(); });

/* Raccourci du professeur : #mission-3 à la fin de l'adresse ouvre directement la mission 3 (ou #fin, ou #bonus). */
function raccourci() {
  const m = /^#mission-([1-4])$/.exec(location.hash);
  if (!["#fin", "#bonus"].includes(location.hash) && !m) return false;
  partie = neuve();
  if (location.hash === "#bonus") { partie.mission = MISSIONS.length - 1; entrerBonus(); return true; }
  if (!m) { aller("fin"); return true; }
  partie.mission = Number(m[1]) - 1;
  entrerMission();
  return true;
}
addEventListener("hashchange", raccourci);
if (!raccourci()) afficher();
