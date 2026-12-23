/* Le menu principal et l'écran de fin. */
// Le vendeur et trois clients de la partie, pour les écrans de fête.
function groupe(contents) {
  const tetes = (partie.vente ? partie.vente.tirage : ["ado", "papi", "enfant"]).slice(0, 3);
  return [["vendeur", "salut"], ...tetes.map(t => [`client-${t}-0-content`, "content"])].map(([nom, classe], i) => personnage(nom, { cle: nom, classe, rythme: i })).join("");
}
let passants = null; // les clients du menu, tirés une fois par visite
function menu() {
  const p = sauvegarde();
  const heure = p && new Date(p.date).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  passants = passants || melanger(CLIENTS).slice(0, PLACES);
  const file = passants.map((c, i) => personnage(`client-${c.tete}-${i}` + (i ? "" : "-neutre"), { cle: c.tete, classe: "neutre", rythme: i + 1 })).reverse().join("");
  return `<div class="enseigne"><p class="niveau">Niveau bonus B</p><h1>Le magasin de jeux vidéo</h1></div>
    <div class="magasin accueil"><div class="vue" aria-hidden="true"><div class="calques">${calque("decor")}${vendeur(false)}${file}${calque("comptoir")}</div></div>
    <div class="rayon decoratif" aria-hidden="true">${PRODUITS.map(x => `<span><img src="images/produit-${x.id}.png" alt=""></span>`).join("")}</div>
    <nav><button class="gros" data-jouer>Jouer</button><div>
      ${p ? `<button class="moyen" data-continuer>Continuer ${p.bonus ? "le bonus" : `la mission ${p.mission + 1}`} <small>(${heure})</small></button>` : ""}
      <button class="moyen" data-aide-generale>Comment jouer ?</button></div></nav></div>`;
}

function fin() {
  const gagne = bonusFini();
  return `<div class="fin"><div class="annonce"><canvas id="pluie" class="paillettes" aria-hidden="true"></canvas>
      <div class="fete" aria-hidden="true">${groupe()}</div><div><h1>TP terminé !</h1><p>${gagne ? "Et le bonus aussi !" : "Levez la main : le professeur vient voir votre écran."}</p></div></div>
    <section class="resultat"><h2><b>Fonction technique :</b> stocker le jeu <small>Ce que l’objet doit faire.</small></h2>
      <h2><b>3 principes techniques</b> <small>Comment il le fait.</small></h2>
      <div class="principes">${Object.entries(PRINCIPES).map(([id, x]) => `<div><h3>${picto(x.picto, "dessin")}${x.nom}</h3><p>${x.comment}</p>
        <ul>${PRODUITS.filter(p => p.principe === id).map(p => `<li><img src="images/produit-${p.id}.png" alt=""><span>${p.nom}</span></li>`).join("")}</ul></div>`).join("")}</div>
      <div class="suite">${gagne ? "" : `<button class="moyen jaune" data-bonus>Jouer le bonus</button>`}<button class="moyen" data-menu>Retour au menu</button></div></section></div>`;
}
