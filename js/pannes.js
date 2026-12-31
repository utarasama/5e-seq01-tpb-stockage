/* Le service après-vente : les objets en panne, les remèdes et les clients. Le jeu est dans sav.js.
   Chaque partie tire une panne dans chacun des 6 groupes : 3 supports de stockage et 3 manettes, une fois chacun. */

/* ---------- Les remèdes proposés ----------
   aide : ce que l'élève lit s'il choisit ce remède à tort. Elle doit rester vraie pour toutes les pannes du groupe. */
const RACHETER = { id: "racheter", texte: "Racheter une manette", aide: "Quel gâchis ! Une seule pièce est en panne : la manette se répare." };
const GROUPES = {
  cartouche: { nom: "La cartouche", remedes: [
    { id: "nettoyer", texte: "Nettoyer les contacts au coton-tige et à l’alcool", aide: "Les contacts dorés sont propres. Regardez encore la partie en panne." },
    { id: "pile", texte: "Changer la pile de la cartouche", aide: "La pile n’est pas en cause. Regardez encore la partie en panne." },
    { id: "ressouder", texte: "Ressouder la puce", aide: "La puce tient bien. Regardez encore la partie en panne." },
    { id: "racheter", texte: "Racheter une cartouche", aide: "Quel gâchis ! Cette cartouche se répare." }] },
  disque: { nom: "Le disque", remedes: [
    { id: "remplacer", texte: "Remplacer le disque", aide: "Le disque n’est pas abîmé. Un remède plus simple suffit." },
    { id: "essuyer", texte: "Essuyer le disque, du centre vers le bord", aide: "Le disque n’est pas taché. Regardez encore la partie en panne." },
    { id: "lentille", texte: "Nettoyer la lentille au coton-tige et à l’alcool", aide: "La console lit bien les autres disques : sa lentille est propre." },
    { id: "racheter", texte: "Racheter une console", aide: "Quel gâchis ! La console marche encore. Un remède plus simple suffit." }] },
  memoire: { nom: "La console", remedes: [
    { id: "supprimer", texte: "Supprimer un jeu installé", aide: "La mémoire interne n’est pas pleine. Regardez encore la partie en panne." },
    { id: "connexion", texte: "Rétablir la connexion Internet", aide: "Internet n’est pas en cause. Regardez encore la partie en panne." },
    { id: "reinstaller", texte: "Réinstaller le jeu abîmé", aide: "Aucun jeu installé n’est abîmé. Regardez encore la partie en panne." },
    { id: "racheter", texte: "Racheter une console", aide: "Quel gâchis ! La console marche encore. Un remède plus simple suffit." }] },
  // manette : le dessin (js/manettes.js). geste : ce que dit la télé quand on se sert de la manette.
  contact: { nom: "Joystick", manette: true, geste: "On pousse !", remedes: [
    { id: "nettoyer", texte: "Nettoyer le contact au coton-tige et à l’alcool", aide: "Ce contact est propre. Regardez plutôt sa forme." },
    { id: "redresser", texte: "Redresser la lamelle du contact", aide: "La lamelle a la bonne forme. Regardez plutôt sa couleur." },
    { id: "piles", texte: "Changer les piles", aide: "Ce joystick n’a pas de piles : un fil le relie à la console." },
    RACHETER] },
  resistance: { nom: "Joystick analogique", manette: true, geste: "On pousse !", remedes: [
    { id: "bombe", texte: "Nettoyer avec une bombe à air sec", aide: "Rien n’est sale ici : une pièce est usée ou cassée." },
    { id: "bloc", texte: "Changer le bloc du joystick", aide: "Aucune pièce n’est usée ni cassée. Un remède plus simple suffit." },
    { id: "piles", texte: "Changer les piles", aide: "La manette s’allume : les piles ne sont pas en cause." },
    RACHETER] },
  capteur: { nom: "Manette Wii", manette: true, geste: "On secoue !", remedes: [
    { id: "ressouder", texte: "Ressouder le capteur", aide: "Les pattes du capteur tiennent bien. Regardez encore la partie en panne." },
    { id: "piles", texte: "Nettoyer à l’alcool, puis changer les piles", aide: "Les piles sont en bon état. Regardez encore la partie en panne." },
    { id: "redresser", texte: "Redresser le ressort des piles", aide: "Les ressorts des piles ne sont pas écrasés. Regardez encore la partie en panne." },
    RACHETER] },
};

/* ---------- Les objets ----------
   zones : ce qu'on peut cliquer sur l'image, en % [gauche, haut, largeur, hauteur]. panne : la bonne zone.
   resume : la panne en quelques mots, pour le bilan des réparations.
   indices (facultatif) : une aide précise pour une mauvaise zone. nom (facultatif) : remplace celui du groupe sous l'image.
   cas (facultatif) : la panne, quand plusieurs objets montrent la même. On tire d'abord la panne, puis l'objet : toutes ont la même chance. */
const zonesCartouche = (x, l) => ({ boitier: ["Le boîtier", [x, 8, l, 14]], etiquette: ["L’étiquette", [x, 22, l, 38]], contacts: ["Les contacts", [x, 62, l, 32]] });
const ZONES_OUVERTE = { puce: ["La puce", [18, 13, 37, 50]], pile: ["La pile", [56, 13, 27, 57]], contacts: ["Les contacts", [17, 71, 66, 19]] };
const ZONES_DISQUE = { haut: ["Le haut du disque", [19, 8, 63, 26]], centre: ["Le trou du centre", [38, 35, 25, 21]], bas: ["Le bas du disque", [19, 57, 63, 37]] };
const zonesMemoire = (jeux, jauge, autres) => ({ jeux: ["Les jeux installés", jeux], jauge: ["La jauge de stockage", jauge], ...autres });
const CARTOUCHE = { groupe: "cartouche", cas: "sales", resume: "Contacts sales", panne: "contacts", remede: "nettoyer", trouve: "Trouvé ! Les contacts dorés sont sales : la console ne lit plus la puce." };
const RAYE = { groupe: "disque", cas: "raye", resume: "Surface très rayée", zones: ZONES_DISQUE, remede: "remplacer", trouve: "Trouvé ! La surface est très rayée : le laser ne lit plus le jeu." };
const PLEINE = { groupe: "memoire", cas: "pleine", resume: "Mémoire interne pleine", panne: "jauge", remede: "supprimer", trouve: "Trouvé ! La jauge est au maximum : la mémoire interne est pleine.",
  indices: { jeux: "Ces jeux marchent bien. Mais reste-t-il du stockage pour un autre ?" } };
const ZONES_PORTABLE = zonesMemoire([25, 25, 51, 31], [25, 57, 51, 20], { gauche: ["Le côté gauche", [6, 21, 17, 63]], droite: ["Le côté droit", [78, 21, 17, 63]] });
// Pour une manette, les zones sont celles de son dessin (ZONES_MANETTE, dans js/manettes.js).
const OBJETS = {
  "cartouche-grise": { ...CARTOUCHE, zones: zonesCartouche(20.5, 60) },
  "cartouche-noire": { ...CARTOUCHE, zones: zonesCartouche(28, 44) },
  "cartouche-pile": { groupe: "cartouche", resume: "Pile vide", zones: ZONES_OUVERTE, panne: "pile", remede: "pile", trouve: "Trouvé ! La petite pile est vide : elle ne garde plus les parties en mémoire." },
  "cartouche-puce": { groupe: "cartouche", resume: "Pattes de la puce décollées", zones: ZONES_OUVERTE, panne: "puce", remede: "ressouder", trouve: "Trouvé ! Deux pattes de la puce sont décollées : des données se perdent." },
  "disque-bas": { ...RAYE, panne: "bas" },
  "disque-haut": { ...RAYE, panne: "haut" },
  "disque-confiture": { groupe: "disque", resume: "Surface tachée", panne: "haut", remede: "essuyer", trouve: "Trouvé ! De la confiture cache la surface : le laser ne lit plus le jeu.",
    zones: { haut: ["Le haut du disque", [19, 8, 63, 34]], centre: ["Le trou du centre", [38, 43, 25, 15]], bas: ["Le bas du disque", [19, 59, 63, 35]] } },
  "disque-lentille": { groupe: "disque", resume: "Lentille sale", nom: "La console", panne: "lentille", remede: "lentille", trouve: "Trouvé ! La lentille est pleine de poussière : le laser ne voit plus le disque.",
    zones: { axe: ["L’axe qui fait tourner le disque", [17, 29, 17, 27]], lentille: ["La lentille du laser", [34, 47, 23, 31]], disque: ["Le disque", [63, 31, 36, 47]] },
    indices: { disque: "Le disque : il est propre et sans rayure. Et la console n’en lit aucun…" } },
  "memoire-portable": { ...PLEINE, zones: ZONES_PORTABLE },
  "memoire-tele": { ...PLEINE, zones: zonesMemoire([3, 10, 66, 42], [3, 53, 66, 21], { pied: ["Le pied du téléviseur", [16, 76, 40, 18]], console: ["La console", [74, 22, 23, 72]] }) },
  "memoire-abimee": { groupe: "memoire", resume: "Données d’un jeu abîmées", zones: ZONES_PORTABLE, panne: "jeux", remede: "reinstaller", trouve: "Trouvé ! Les données d’un jeu sont abîmées : la console ne peut plus le lancer.",
    indices: { jauge: "La jauge de stockage : elle n’est pas pleine. Comparez avec le modèle." } },
  "memoire-internet": { groupe: "memoire", resume: "Câble de la box débranché", panne: "box", remede: "connexion", trouve: "Trouvé ! Le câble de la box est débranché : le jeu ne peut plus arriver.",
    zones: { gauche: ["Le côté gauche", [0, 34, 10, 38]], ecran: ["L’écran", [11, 34, 30, 38]], droite: ["Le côté droit", [42, 34, 10, 38]], box: ["La box Internet", [59, 12, 40, 85]] },
    indices: { ecran: "Le téléchargement s’est arrêté en route. Qu’est-ce qui l’empêche de continuer ?" } },

  soda: { groupe: "contact", resume: "Contact collé par du soda", panne: "droite", remede: "nettoyer", trouve: "Trouvé ! Du soda colle le contact : il reste fermé, à 100 %." },
  oxyde: { groupe: "contact", resume: "Contact oxydé", panne: "droite", remede: "nettoyer", trouve: "Trouvé ! Le contact est oxydé : le signal passe une fois sur deux." },
  lamelle: { groupe: "contact", resume: "Lamelle tordue", panne: "gauche", remede: "redresser", trouve: "Trouvé ! La lamelle est tordue : le contact ne se ferme plus." },
  usure: { groupe: "resistance", resume: "Résistance usée", panne: "resistance", remede: "bloc", trouve: "Trouvé ! La résistance est usée au milieu : elle envoie une fausse valeur." },
  poussiere: { groupe: "resistance", resume: "Résistance pleine de poussière", panne: "resistance", remede: "bombe", trouve: "Trouvé ! La résistance est pleine de poussière : le signal saute." },
  ressort: { groupe: "resistance", resume: "Ressort cassé", panne: "ressorts", remede: "bloc", trouve: "Trouvé ! Un ressort est cassé : le manche ne revient plus au milieu.",
    indices: { manche: "Le manche penche, mais il n’est pas cassé. Qu’est-ce qui devrait le redresser ?" } },
  dessoude: { groupe: "capteur", resume: "Pattes du capteur décollées", panne: "capteur", remede: "ressouder", trouve: "Trouvé ! Les pattes du capteur sont décollées : le signal ne part plus." },
  secousse: { groupe: "capteur", resume: "Ressort des piles écrasé", panne: "piles", remede: "redresser", trouve: "Trouvé ! Un ressort est écrasé : la pile ne touche plus dès que ça bouge.",
    indices: { capteur: "Le capteur de mouvement : rien d’anormal. Mais reçoit-il toujours de l’énergie ?" } },
  piles: { groupe: "capteur", resume: "Piles qui ont coulé", panne: "piles", remede: "piles", trouve: "Trouvé ! Les piles ont coulé : la manette n’a plus d’énergie." },
};

/* ---------- La réserve : 63 clients, 3 par objet ----------
   Pour en ajouter un, ajoutez une ligne. Son visage est tiré au hasard : évitez les phrases qui disent son âge ou qui il est. */
const RAPPORTS = [
  { objet: "cartouche-grise", demande: "J’ai retrouvé ma cartouche à la cave. Mon jeu ne démarre plus !", merci: "Mon jeu démarre ! Merci !" },
  { objet: "cartouche-grise", demande: "J’insère mon vieux jeu, et l’écran reste noir !", merci: "L’image est revenue. Merci !" },
  { objet: "cartouche-grise", demande: "Mon jeu a dormi dix ans au grenier. Rien ne s’affiche !", merci: "Il marche comme avant. Merci !" },
  { objet: "cartouche-noire", demande: "J’ai fait tomber mon jeu dans la boue. La console ne le voit plus !", merci: "La console le voit ! Merci !" },
  { objet: "cartouche-noire", demande: "Mon petit jeu traînait au fond de mon sac. Il ne démarre plus !", merci: "Je le remets dans sa boîte. Merci !" },
  { objet: "cartouche-noire", demande: "J’ai pris mon goûter en jouant. Mon jeu n’est plus reconnu !", merci: "Je me laverai les mains. Merci !" },
  { objet: "cartouche-pile", demande: "Mes parties ne se sauvegardent plus !", merci: "Ma partie est bien gardée. Merci !" },
  { objet: "cartouche-pile", demande: "J’éteins la console, et tout est à recommencer !", merci: "Fini de tout recommencer. Merci !" },
  { objet: "cartouche-pile", demande: "J’avais presque fini mon jeu. Ma partie a disparu !", merci: "Cette fois, je le finirai. Merci !" },
  { objet: "cartouche-puce", demande: "L’écran affiche n’importe quoi !", merci: "L’image est toute belle. Merci !" },
  { objet: "cartouche-puce", demande: "Ma cartouche est tombée dans l’escalier. L’image est toute mélangée !", merci: "Tout est remis en ordre. Merci !" },
  { objet: "cartouche-puce", demande: "Mon jeu démarre, mais les décors sont en miettes !", merci: "Les décors sont réparés. Merci !" },
  { objet: "disque-bas", demande: "La console n’arrive plus à lire mon disque !", merci: "Je le rangerai dans sa boîte. Merci !" },
  { objet: "disque-bas", demande: "Mon disque est tombé par terre. Le jeu ne se lance plus !", merci: "Je ferai attention. Merci !" },
  { objet: "disque-bas", demande: "Mon disque traînait sans sa boîte. Il ne marche plus !", merci: "Celui-ci aura sa boîte. Merci !" },
  { objet: "disque-haut", demande: "Mon chat a joué avec mon disque. La console ne le lit plus !", merci: "Je le cacherai du chat. Merci !" },
  { objet: "disque-haut", demande: "Mon disque a glissé sur le carrelage. Rien ne se lance !", merci: "Le jeu se lance. Merci !" },
  { objet: "disque-haut", demande: "J’ai posé mes clés sur mon disque. La console le refuse !", merci: "Plus jamais mes clés dessus. Merci !" },
  { objet: "disque-confiture", demande: "Mon petit frère a goûté mon disque !", merci: "Je lui donnerai une tartine. Merci !" },
  { objet: "disque-confiture", demande: "J’ai rangé mon disque après le petit-déjeuner. Il ne marche plus !", merci: "Plus de tartines près du jeu. Merci !" },
  { objet: "disque-confiture", demande: "Mon disque colle aux doigts. La console n’en veut plus !", merci: "Il ne colle plus. Merci !" },
  { objet: "disque-lentille", demande: "J’ai essayé tous mes disques, ma console n’en lit aucun !", merci: "Elle les lit tous. Merci !" },
  { objet: "disque-lentille", demande: "Ma console a passé des années au grenier. Aucun disque ne se lance !", merci: "Je la couvrirai d’un drap. Merci !" },
  { objet: "disque-lentille", demande: "Même mon disque tout neuf ne se lance pas !", merci: "Il se lance enfin. Merci !" },
  { objet: "memoire-portable", demande: "Impossible d’installer mon nouveau jeu !", merci: "Mon nouveau jeu s’installe. Merci !" },
  { objet: "memoire-portable", demande: "Je lance un téléchargement, et la console le refuse !", merci: "Le téléchargement démarre. Merci !" },
  { objet: "memoire-portable", demande: "J’ai plein de jeux. Le nouveau ne veut pas s’installer !", merci: "Il a trouvé sa place. Merci !" },
  { objet: "memoire-tele", demande: "J’ai acheté un jeu par Internet. Il ne s’installe pas !", merci: "Il s’installe enfin. Merci !" },
  { objet: "memoire-tele", demande: "On partage la console à trois. Plus moyen d’ajouter un jeu !", merci: "On va pouvoir y jouer. Merci !" },
  { objet: "memoire-tele", demande: "Je voulais un très gros jeu. La console n’en veut pas !", merci: "Mon gros jeu rentre. Merci !" },
  { objet: "memoire-internet", demande: "Mon jeu est bloqué à 63 % !", merci: "100 % ! À moi de jouer. Merci !" },
  { objet: "memoire-internet", demande: "J’attends mon jeu depuis hier. Il n’arrive pas !", merci: "Le voilà qui arrive. Merci !" },
  { objet: "memoire-internet", demande: "J’ai passé l’aspirateur. Depuis, mon jeu ne se télécharge plus !", merci: "J’aspirerai plus loin. Merci !" },
  { objet: "memoire-abimee", demande: "Mon jeu plante toujours au lancement !", merci: "Il se lance du premier coup. Merci !" },
  { objet: "memoire-abimee", demande: "La console s’est éteinte pendant une mise à jour. Mon jeu ne démarre plus !", merci: "J’attendrai la fin, promis. Merci !" },
  { objet: "memoire-abimee", demande: "Un seul de mes jeux refuse de se lancer !", merci: "Ils marchent tous. Merci !" },

  { objet: "soda", demande: "J’ai renversé mon soda. Le héros court sans s’arrêter !", merci: "Il s’arrête enfin. Merci !" },
  { objet: "soda", demande: "Je ne touche à rien, et mon héros fonce à droite !", merci: "Il m’écoute à nouveau. Merci !" },
  { objet: "soda", demande: "Mon joystick colle un peu. Mon héros ne tient plus en place !", merci: "Plus jamais de soda à côté. Merci !" },
  { objet: "oxyde", demande: "Mon joystick dormait à la cave. Le héros avance une fois sur deux !", merci: "Il court d’une traite. Merci !" },
  { objet: "oxyde", demande: "Je pousse à droite, et mon héros a le hoquet !", merci: "Fini, le hoquet ! Merci !" },
  { objet: "oxyde", demande: "Mon joystick a pris l’humidité. Mon héros avance par petits bonds !", merci: "Il court normalement. Merci !" },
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
  { objet: "secousse", demande: "Ma manette s’éteint dès que je la secoue !", merci: "Je peux secouer sans crainte. Merci !" },
  { objet: "secousse", demande: "Je bouge un peu trop fort, et mon héros disparaît !", merci: "Il est revenu, en entier. Merci !" },
  { objet: "secousse", demande: "Ma manette est tombée. Au moindre geste, elle s’éteint !", merci: "Elle reste allumée. Merci !" },
  { objet: "piles", demande: "Je n’ai pas joué depuis des années. Mon héros est tout gris !", merci: "Il a repris des couleurs. Merci !" },
  { objet: "piles", demande: "Ma manette ne s’allume plus. Mon héros s’est éteint !", merci: "Il s’est rallumé. Merci !" },
  { objet: "piles", demande: "J’ai oublié les piles dedans tout l’hiver. Plus rien !", merci: "Je les enlèverai avant l’hiver. Merci !" },
];
