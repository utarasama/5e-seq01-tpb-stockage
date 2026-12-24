/* Les clics et le démarrage. */
document.addEventListener("click", e => {
  if (ignorerClic) return;
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if ("fermer" in d) fermerPopup();
  else if ("jouer" in d) { const p = sauvegarde(); if (p) popupRecommencer(p); else nouvellePartie(); }
  else if ("nouvelle" in d) { apresPopup = nouvellePartie; fermerPopup(); }
  else if ("continuer" in d) { partie = sauvegarde() || neuve(); if (bonusEnCours()) entrerBonus(false); else if (partie.finie) aller("fin"); else entrerMission(false); }
  else if ("bonus" in d) entrerBonus();
  else if ("aideGenerale" in d) popupBut("J’ai compris", null);
  else if ("aide" in d) { if (ecran === "sav") popupSav(false); else if (ecran === "bonus") popupBonus(false); else popupMission(false); }
  else if ("menu" in d) aller("menu");
  else if ("bulle" in d) redemander();
  else if (d.examiner) examiner(d.examiner);
  else if (d.reparer) reparer(d.reparer);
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
// Certains navigateurs ferment la fenêtre au deuxième Echap, sans prévenir : on garde la main sur la touche.
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("popup").open) { e.preventDefault(); fermerPopup(); } });
function nouvellePartie() { oublier(); partie = neuve(); popupBut("C’est parti !", entrerMission); }

/* Raccourci du professeur : #mission-3 à la fin de l'adresse ouvre directement la mission 3 (ou #fin, #bonus pour le défi 1, #bonus-2 pour le défi 2). */
function raccourci() {
  const m = /^#mission-([1-4])$/.exec(location.hash);
  if (!["#fin", "#bonus", "#bonus-2"].includes(location.hash) && !m) return false;
  partie = neuve();
  if (location.hash.startsWith("#bonus")) {
    partie.mission = MISSIONS.length - 1;
    if (location.hash === "#bonus-2") partie.sav = { ...savNeuf(), rang: Object.keys(GROUPES).length - 1, reparee: true };
    entrerBonus();
    return true;
  }
  if (!m) { aller("fin"); return true; }
  partie.mission = Number(m[1]) - 1;
  entrerMission();
  return true;
}
addEventListener("hashchange", raccourci);
if (!raccourci()) afficher();
