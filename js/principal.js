/* Les clics et le démarrage. */
const MISSIONS = ["Préparer", "Comparer", "Ouvrir", "Fermer"];
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if ("fermer" in d) fermerPopup();
  else if ("aide" in d) popupConsigne();
  else if ("bulle" in d) redemander();
  else if (d.proposer) proposer(d.proposer);
  else if (d.prouver) prouver(d.prouver);
});
$("popup").addEventListener("cancel", e => { e.preventDefault(); fermerPopup(); });

$("picto-mission").innerHTML = dessin("caisse");
$("missions").innerHTML = MISSIONS.map((m, i) => `<li class="${i < 2 ? "faite" : ""}" ${i === 2 ? 'aria-current="step"' : ""}>${i < 2 ? dessin("oui") : ""}${i + 1}. ${m}</li>`).join("");
// Les images des humeurs sont chargées d'avance : le client réagit sans clignoter.
const chargees = [];
function charger(nom) { const i = new Image(); i.src = `images/${nom}.png`; i.decode().catch(() => {}); chargees.push(i); }
for (const c of CLIENTS) for (const h of ["neutre", "content", "fache"]) charger(`client-${c.tete}-0-${h}`);
nouvellePartie();
