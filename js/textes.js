// Les 4 missions : consigne (pop-up de départ) et bilan (pop-up de fin).
const MISSIONS = [
  { nom: "Préparer", picto: "rayon", but: "Le magasin ouvre bientôt. Remplissez les étiquettes des 5 consoles.",
    etapes: [["main", "Cliquez sur une console du rayon pour l’ouvrir."], ["loupe", "Regardez l’image et lisez : où est rangé le jeu ?"],
      ["fiche", "Répondez. L’étiquette se remplit toute seule."], ["souris", "Étiquette finie ? Passez la souris à votre voisin."]],
    trouve: "Vos 5 étiquettes sont prêtes. Le jeu est dans une cartouche, sur un disque ou dans la mémoire interne." },
  { nom: "Comparer", picto: "balance", but: "Comparez les 5 étiquettes pour bien conseiller les clients.",
    etapes: [["loupe", "Lisez une ligne du tableau, de gauche à droite."], ["oui", "Répondez aux 3 questions."], ["souris", "Passez la souris après chaque question."]],
    trouve: "Une fonction technique : stocker le jeu. Trois principes techniques : la cartouche, le disque, la mémoire interne." },
  { nom: "Ouvrir", picto: "client", but: "Donnez à chaque client la console qu’il lui faut.",
    etapes: [["client", "Lisez la demande du client."], ["rayon", "Cliquez sur une console du rayon pour la lui proposer."],
      ["fiche", "Prouvez votre choix : cliquez sur la ligne de l’étiquette qui répond au client. Parfois, il en faut 2."],
      ["coeur", "Un client fâché coûte un cœur. Changer de console avant de prouver ne coûte rien."]],
    trouve: "Vos 7 clients sont servis. Vous avez choisi selon leur besoin, avec une preuve à chaque fois." },
  { nom: "Fermer", picto: "caisse", but: "Le magasin ferme. Complétez le bilan de la journée.",
    etapes: [["fiche", "Lisez le bilan."], ["main", "Glissez chaque mot à sa place."], ["souris", "Passez la souris au milieu du bilan."]],
    trouve: "Une seule fonction technique, trois principes techniques : votre bilan est complet." },
];
