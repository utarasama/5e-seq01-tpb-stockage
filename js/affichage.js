/* Affichage : les morceaux d'écran communs et la mise à jour de la page. */
const $ = id => document.getElementById(id);

/* Chaque écran est décrit par une fonction qui renvoie du HTML.
   mettreAJour() compare ce HTML à la page et ne modifie que ce qui a changé. */
function mettreAJour(element, html) {
  const modele = document.createElement("template");
  modele.innerHTML = html;
  accorderEnfants(element, modele.content);
}
function accorderEnfants(ancien, nouveau) {
  // data-cle reconnaît un élément même s'il a changé de place.
  const parCle = new Map([...ancien.children].filter(e => e.dataset.cle).map(e => [e.dataset.cle, e]));
  let place = ancien.firstChild;
  for (const n of [...nouveau.childNodes]) {
    const cle = n.dataset && n.dataset.cle;
    const a = cle ? parCle.get(cle) : place;
    if (a && a.nodeName === n.nodeName && (cle || !(a.dataset && a.dataset.cle))) {
      if (a !== place) ancien.insertBefore(a, place);
      if (!a.isEqualNode(n)) accorder(a, n);
      place = a.nextSibling;
    } else ancien.insertBefore(n, place);
  }
  while (place) { const suivant = place.nextSibling; place.remove(); place = suivant; }
}
function accorder(ancien, nouveau) {
  if (ancien.nodeType !== Node.ELEMENT_NODE) { ancien.data = nouveau.data; return; }
  for (const { name } of [...ancien.attributes]) if (!nouveau.hasAttribute(name)) ancien.removeAttribute(name);
  for (const { name, value } of nouveau.attributes) if (ancien.getAttribute(name) !== value) ancien.setAttribute(name, value);
  accorderEnfants(ancien, nouveau);
}

const picto = (nom, classe = "") => `<span class="${classe}">${dessin(nom)}</span>`;
function plusTard(ms, suite) { clearTimeout(minuteur); minuteur = setTimeout(suite, ms); }
let minuteur = 0;
