/* Mission 2, Comparer : lire les cinq étiquettes côte à côte et répondre à 3 questions.
   ligne : celle du tableau qui aide, montrée après une erreur. bilan : ce qu'on retient, affiché après la bonne réponse. */
const QUESTIONS = [
  { id: "c-fonction", titre: "Cartouche, disque, mémoire interne : à quoi servent-ils tous les trois ?", bonne: "stocker", ligne: "ou",
    choix: [["image", "À afficher l’image"], ["stocker", "À stocker le jeu"], ["commander", "À commander le héros"]],
    aide: "Lisez la première ligne du tableau : que trouve-t-on dedans ?",
    bilan: "Stocker le jeu, c’est leur <b>fonction technique</b> : ce que l’objet doit faire." },
  { id: "c-capacite", titre: "Super Nintendo ou Xbox : où peut-on ranger le plus gros jeu ?", bonne: "disque", ligne: "stockage",
    choix: [["cartouche", "Dans la cartouche : 6 Mo"], ["disque", "Sur le disque : 100 Go"], ["pareil", "C’est pareil"]],
    aide: "Regardez les unités : 1 Go, c’est 1 000 Mo.",
    bilan: "100 Go, c’est 100 000 Mo. Le disque contient <b>plus de 16 000 fois plus</b> que la cartouche !" },
  { id: "c-portable", titre: "Aucune console portable du rayon n’a de disque. Pourquoi ?", bonne: "tourne", ligne: "tourne",
    choix: [["petit", "Un disque contient trop peu"], ["tourne", "Un disque doit tourner"], ["preter", "Un disque ne se prête pas"]],
    aide: "Lisez la colonne de la Xbox, et cherchez la ligne qui parle de mouvement.",
    bilan: "Le lecteur prend de la place, et un disque secoué peut <b>sauter</b>. Une portable à disque a existé : la PSP, en 2004." },
];

// Les réponses sont mélangées à chaque partie. La bonne n'est jamais deux fois à la même place.
function melangerReponses() {
  const places = melanger(QUESTIONS.map((_, i) => i));
  return Object.fromEntries(QUESTIONS.map((q, i) => {
    const ordre = melanger(q.choix.map(([v]) => v).filter(v => v !== q.bonne));
    ordre.splice(places[i], 0, q.bonne);
    return [q.id, ordre];
  }));
}
const melangee = q => ({ ...q, choix: partie.reponses[q.id].map(v => q.choix.find(c => c[0] === v)) });

function repondreComparaison(id, valeur) {
  const q = QUESTIONS.find(x => x.id === id);
  if (q !== suivante(QUESTIONS)) return;
  if (!juger(q, valeur)) { afficher(); return; }
  partie.tour++;
  const fini = QUESTIONS.every(reussie);
  message.texte = fini ? "Bravo ! Lisez la réponse." : `Bravo ! Lisez la réponse, puis élève ${partie.tour % 2 + 1}, prenez la souris.`;
  afficher();
  // Le temps de lire la dernière réponse avant le bilan de la mission
  if (fini) plusTard(5000, popupReussite);
}

function mission2() {
  partie.reponses = partie.reponses || melangerReponses();
  const enCours = suivante(QUESTIONS), aide = message && message.ligne;
  const ligne = (cle, titre, contenu) => `<tr class="${aide === cle ? "indice" : ""}"><th scope="row">${titre}</th>${PRODUITS.map(p => `<td>${contenu(p)}</td>`).join("")}</tr>`;
  const cartes = QUESTIONS.map((q, i) => reussie(q)
    ? `<div class="reponse" data-cle="r-${q.id}"><h3>${dessin("oui")}${q.choix.find(([v]) => v === q.bonne)[1]}</h3><p>${q.bilan}</p></div>`
    : q === enCours ? `<fieldset data-cle="${q.id}"><legend>${i + 1}. ${q.titre}</legend>${boutons(melangee(q))}</fieldset>`
    : `<div class="verrou" data-cle="v-${q.id}">Question ${i + 1}</div>`).join("");
  return `${consigne("Lisez le tableau, puis répondez à la question.", "loupe", `${nbReussies(QUESTIONS)} sur 3`)}<div class="magasin">${vue("decor", false)}
    <section class="comparateur"><table><thead><tr><td></td>${PRODUITS.map(p => `<th scope="col"><span><img src="images/produit-${p.id}.png" alt="">${p.court}</span></th>`).join("")}</tr></thead>
      <tbody>${ligne("ou", "Où est rangé le jeu", p => p.ou[0].toUpperCase() + p.ou.slice(1))}${LIGNES.map(([cle, titre]) => ligne(cle, titre, p => cle === "stockage" ? enOctets(p.etiquette[cle]) : `<span class="${p.etiquette[cle] === "Oui" ? "oui" : "non"}">${p.etiquette[cle]}</span>`)).join("")}</tbody></table>
      <div class="questions">${cartes}</div></section></div>`;
}
