/* Le service après-vente : les objets en panne, les remèdes et les clients. Le jeu est dans sav.js.
   Chaque partie tire un objet dans chacun des 6 groupes : 3 supports de stockage et 3 manettes, une fois chacun. */

/* ---------- Les remèdes proposés ----------
   aide : ce que l'élève lit s'il choisit ce remède à tort. */
const REMEDES_STOCKAGE = [
  { id: "nettoyer", texte: "Nettoyer les contacts au coton-tige", aide: "Rien à nettoyer ici : il n’y a pas de contacts sales." },
  { id: "remplacer", texte: "Remplacer le disque", aide: "Il n’y a pas de disque ici. Regardez encore la partie en panne." },
  { id: "supprimer", texte: "Supprimer un jeu installé", aide: "La mémoire interne n’est pas en cause. Regardez encore la partie en panne." },
  { id: "racheter", texte: "Racheter une console", aide: "Quel gâchis ! La console marche encore. Un remède plus simple suffit." },
];
const RACHETER = { id: "racheter", texte: "Racheter une manette", aide: "Quel gâchis ! Une seule pièce est en panne : la manette se répare." };
const GROUPES = {
  cartouche: { nom: "La cartouche", remedes: REMEDES_STOCKAGE },
  disque: { nom: "Le disque", remedes: REMEDES_STOCKAGE },
  memoire: { nom: "La console", remedes: REMEDES_STOCKAGE },
  // manette : le dessin (js/manettes.js). geste : ce que dit la télé quand on se sert de la manette.
  contact: { nom: "Joystick", manette: true, geste: "On pousse !", remedes: [
    { id: "nettoyer", texte: "Nettoyer le contact au coton-tige", aide: "Ce contact est propre. Regardez plutôt sa forme." },
    { id: "redresser", texte: "Redresser la lamelle du contact", aide: "La lamelle a la bonne forme. Regardez plutôt sa couleur." },
    { id: "piles", texte: "Changer les piles", aide: "Ce joystick n’a pas de piles : un fil le relie à la console." },
    RACHETER] },
  resistance: { nom: "Joystick analogique", manette: true, geste: "On pousse !", remedes: [
    { id: "nettoyer", texte: "Nettoyer la résistance au coton-tige", aide: "Rien n’est sale ici. Regardez encore la partie en panne." },
    { id: "resistance", texte: "Changer la résistance", aide: "La résistance n’est pas usée. Regardez encore la partie en panne." },
    { id: "ressort", texte: "Changer le ressort", aide: "Les ressorts sont en bon état. Regardez encore la partie en panne." },
    RACHETER] },
  capteur: { nom: "Manette Wii", manette: true, geste: "On secoue !", remedes: [
    { id: "ressouder", texte: "Ressouder le capteur", aide: "Les pattes du capteur tiennent bien. Regardez encore la partie en panne." },
    { id: "capteur", texte: "Changer le capteur", aide: "Le capteur n’est pas cassé. Un remède plus simple suffit." },
    { id: "piles", texte: "Nettoyer, puis changer les piles", aide: "Les piles sont en bon état. Regardez encore la partie en panne." },
    RACHETER] },
};

/* ---------- Les objets ----------
   zones : ce qu'on peut cliquer sur l'image, en % [gauche, haut, largeur, hauteur]. panne : la bonne zone.
   indices (facultatif) : une aide précise pour une mauvaise zone. */
const zonesCartouche = (x, l) => ({ boitier: ["Le boîtier", [x, 8, l, 14]], etiquette: ["L’étiquette", [x, 22, l, 38]], contacts: ["Les contacts", [x, 62, l, 32]] });
const ZONES_DISQUE = { haut: ["Le haut du disque", [19, 8, 63, 26]], centre: ["Le trou du centre", [38, 35, 25, 21]], bas: ["Le bas du disque", [19, 57, 63, 37]] };
const CARTOUCHE = { groupe: "cartouche", panne: "contacts", remede: "nettoyer", trouve: "Trouvé ! Les contacts dorés sont sales : la console ne lit plus la puce." };
const DISQUE = { groupe: "disque", zones: ZONES_DISQUE, remede: "remplacer", trouve: "Trouvé ! La surface est très rayée : le laser ne lit plus le jeu." };
const MEMOIRE = { groupe: "memoire", panne: "ecran", remede: "supprimer", trouve: "Trouvé ! La jauge est au maximum : la mémoire interne est pleine." };
// Pour une manette, les zones sont celles de son dessin (ZONES_MANETTE, dans js/manettes.js).
const OBJETS = {
  "cartouche-grise": { ...CARTOUCHE, zones: zonesCartouche(20.5, 60) },
  "cartouche-noire": { ...CARTOUCHE, zones: zonesCartouche(28, 44) },
  "disque-bas": { ...DISQUE, panne: "bas" },
  "disque-haut": { ...DISQUE, panne: "haut" },
  "memoire-portable": { ...MEMOIRE, zones: { gauche: ["Le côté gauche", [6, 21, 17, 63]], ecran: ["L’écran de stockage", [25, 26, 51, 50]], droite: ["Le côté droit", [78, 21, 17, 63]] } },
  "memoire-tele": { ...MEMOIRE, zones: { ecran: ["L’écran de stockage", [3, 10, 66, 64]], pied: ["Le pied du téléviseur", [16, 76, 40, 18]], console: ["La console", [74, 22, 23, 72]] } },

  soda: { groupe: "contact", panne: "droite", remede: "nettoyer", trouve: "Trouvé ! Du soda colle le contact : il reste fermé, à 100 %." },
  rouille: { groupe: "contact", panne: "droite", remede: "nettoyer", trouve: "Trouvé ! Le contact est rouillé : le signal passe une fois sur deux." },
  lamelle: { groupe: "contact", panne: "gauche", remede: "redresser", trouve: "Trouvé ! La lamelle est tordue : le contact ne se ferme plus." },
  usure: { groupe: "resistance", panne: "resistance", remede: "resistance", trouve: "Trouvé ! La résistance est usée au milieu : elle envoie une fausse valeur." },
  poussiere: { groupe: "resistance", panne: "resistance", remede: "nettoyer", trouve: "Trouvé ! La résistance est pleine de poussière : le signal saute." },
  ressort: { groupe: "resistance", panne: "ressorts", remede: "ressort", trouve: "Trouvé ! Un ressort est cassé : le manche ne revient plus au milieu.",
    indices: { manche: "Le manche penche, mais il n’est pas cassé. Qu’est-ce qui devrait le redresser ?" } },
  dessoude: { groupe: "capteur", panne: "capteur", remede: "ressouder", trouve: "Trouvé ! Les pattes du capteur sont décollées : le signal ne part plus." },
  bloque: { groupe: "capteur", panne: "capteur", remede: "capteur", trouve: "Trouvé ! Dans le capteur, la masse est bloquée : le signal reste à 100 %." },
  piles: { groupe: "capteur", panne: "piles", remede: "piles", trouve: "Trouvé ! Les piles ont coulé : la manette n’a plus d’énergie." },
};

/* ---------- La réserve : 45 clients, 3 par objet ----------
   Pour en ajouter un, ajoutez une ligne. Son visage est tiré au hasard : évitez les phrases qui disent son âge ou qui il est. */
const RAPPORTS = [
  { objet: "cartouche-grise", demande: "J’ai retrouvé ma cartouche à la cave. Mon jeu ne démarre plus !", merci: "Mon jeu démarre ! Merci !" },
  { objet: "cartouche-grise", demande: "J’insère mon vieux jeu, et l’écran reste noir !", merci: "L’image est revenue. Merci !" },
  { objet: "cartouche-grise", demande: "Mon jeu a dormi dix ans au grenier. Rien ne s’affiche !", merci: "Il marche comme avant. Merci !" },
  { objet: "cartouche-noire", demande: "J’ai fait tomber mon jeu dans la boue. La console ne le voit plus !", merci: "La console le voit ! Merci !" },
  { objet: "cartouche-noire", demande: "Mon petit jeu traînait au fond de mon sac. Il ne démarre plus !", merci: "Je le remets dans sa boîte. Merci !" },
  { objet: "cartouche-noire", demande: "J’ai pris mon goûter en jouant. Mon jeu n’est plus reconnu !", merci: "Je me laverai les mains. Merci !" },
  { objet: "disque-bas", demande: "La console n’arrive plus à lire mon disque !", merci: "Je le rangerai dans sa boîte. Merci !" },
  { objet: "disque-bas", demande: "Mon disque est tombé par terre. Le jeu ne se lance plus !", merci: "Je ferai attention. Merci !" },
  { objet: "disque-bas", demande: "Mon disque traînait sans sa boîte. Il ne marche plus !", merci: "Celui-ci aura sa boîte. Merci !" },
  { objet: "disque-haut", demande: "Mon chat a joué avec mon disque. La console ne le lit plus !", merci: "Je le cacherai du chat. Merci !" },
  { objet: "disque-haut", demande: "Mon disque a glissé sur le carrelage. Rien ne se lance !", merci: "Le jeu se lance. Merci !" },
  { objet: "disque-haut", demande: "J’ai posé mes clés sur mon disque. La console le refuse !", merci: "Plus jamais mes clés dessus. Merci !" },
  { objet: "memoire-portable", demande: "Impossible d’installer mon nouveau jeu !", merci: "Mon nouveau jeu s’installe. Merci !" },
  { objet: "memoire-portable", demande: "Je lance un téléchargement, et la console le refuse !", merci: "Le téléchargement démarre. Merci !" },
  { objet: "memoire-portable", demande: "J’ai plein de jeux. Le nouveau ne veut pas s’installer !", merci: "Il a trouvé sa place. Merci !" },
  { objet: "memoire-tele", demande: "J’ai acheté un jeu par Internet. Il ne s’installe pas !", merci: "Il s’installe enfin. Merci !" },
  { objet: "memoire-tele", demande: "On partage la console à trois. Plus moyen d’ajouter un jeu !", merci: "On va pouvoir y jouer. Merci !" },
  { objet: "memoire-tele", demande: "Je voulais un très gros jeu. La console n’en veut pas !", merci: "Mon gros jeu rentre. Merci !" },

  { objet: "soda", demande: "J’ai renversé mon soda. Le héros court sans s’arrêter !", merci: "Il s’arrête enfin. Merci !" },
  { objet: "soda", demande: "Je ne touche à rien, et mon héros fonce à droite !", merci: "Il m’écoute à nouveau. Merci !" },
  { objet: "soda", demande: "Mon joystick colle un peu. Mon héros ne tient plus en place !", merci: "Plus jamais de soda à côté. Merci !" },
  { objet: "rouille", demande: "Mon joystick dormait à la cave. Le héros avance une fois sur deux !", merci: "Il court d’une traite. Merci !" },
  { objet: "rouille", demande: "Je pousse à droite, et mon héros a le hoquet !", merci: "Fini, le hoquet ! Merci !" },
  { objet: "rouille", demande: "Mon joystick a pris l’humidité. Mon héros avance par petits bonds !", merci: "Il court normalement. Merci !" },
  { objet: "lamelle", demande: "J’ai beau pousser à gauche, mon héros s’ennuie !", merci: "Il repart à gauche. Merci !" },
  { objet: "lamelle", demande: "Mon joystick est tombé. Le héros ne va plus à gauche !", merci: "Je le poserai loin du bord. Merci !" },
  { objet: "lamelle", demande: "J’ai poussé comme une brute. À gauche, plus rien ne répond !", merci: "Je pousserai doucement. Merci !" },
  { objet: "usure", demande: "Je ne touche à rien, et mon héros part tout seul !", merci: "Il m’attend sagement. Merci !" },
  { objet: "usure", demande: "Mon héros se cogne au mur sans que je joue !", merci: "Il n’aura plus de bosses. Merci !" },
  { objet: "usure", demande: "J’ai joué des milliers d’heures. Maintenant, mon héros décide seul !", merci: "C’est moi qui décide. Merci !" },
  { objet: "poussiere", demande: "Mon héros tremble comme s’il avait froid !", merci: "Il ne tremble plus. Merci !" },
  { objet: "poussiere", demande: "Ma manette traînait sous le lit. Mon héros grelotte !", merci: "Je rangerai sous mon lit. Merci !" },
  { objet: "poussiere", demande: "Je pousse doucement, et mon héros a la tremblote !", merci: "Il marche bien droit. Merci !" },
  { objet: "ressort", demande: "Je lâche le manche, et mon héros continue à marcher !", merci: "Il s’arrête quand je lâche. Merci !" },
  { objet: "ressort", demande: "Mon manche reste penché. Le héros ne sait plus s’arrêter !", merci: "Le manche se redresse. Merci !" },
  { objet: "ressort", demande: "J’ai entendu « clac » en jouant. Depuis, mon héros va trop loin !", merci: "Plus de « clac ». Merci !" },
  { objet: "dessoude", demande: "Je secoue, je secoue, et mon héros croise les bras !", merci: "Il bouge avec moi. Merci !" },
  { objet: "dessoude", demande: "Ma manette s’est envolée contre le mur. Mon héros boude !", merci: "Je mettrai la dragonne. Merci !" },
  { objet: "dessoude", demande: "Les boutons marchent, mais secouer ne fait rien !", merci: "Secouer marche enfin. Merci !" },
  { objet: "bloque", demande: "Mon héros fait la roue sans arrêt, même manette posée !", merci: "Il a la tête à l’endroit. Merci !" },
  { objet: "bloque", demande: "Ma manette a pris un gros choc. Mon héros a le tournis !", merci: "Il ne tourne plus. Merci !" },
  { objet: "bloque", demande: "Je pose la manette, et mon héros tourne encore !", merci: "Il se repose enfin. Merci !" },
  { objet: "piles", demande: "Je n’ai pas joué depuis des années. Mon héros est tout gris !", merci: "Il a repris des couleurs. Merci !" },
  { objet: "piles", demande: "Ma manette ne s’allume plus. Mon héros s’est éteint !", merci: "Il s’est rallumé. Merci !" },
  { objet: "piles", demande: "J’ai oublié les piles dedans tout l’hiver. Plus rien !", merci: "Je les enlèverai avant l’hiver. Merci !" },
];
