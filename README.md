# 5e-seq01-tpb-stockage

TP de technologie 5e : tenir un rayon de jeux vidéo et conseiller les clients en comparant la cartouche, le disque et le téléchargement.

**État : les 4 missions sont jouables, à relire.** Pas encore fait : l'essai dans Edge sur un PC du collège.

## Le déroulé

1. **Préparer** : ouvrir chaque console, trouver où est rangé le jeu et remplir son étiquette. Trois lignes sont déjà remplies, car elles ne se voient pas en ouvrant la console : les boîtes à ranger, le voyage, la capacité de stockage.
2. **Comparer** : lire les 5 étiquettes dans un tableau et répondre à 3 questions.
3. **Ouvrir** : servir 7 clients en 3 cœurs, avec une preuve lue sur l'étiquette pour chaque besoin.
4. **Fermer** : placer 7 mots dans le bilan (fonction technique, principes techniques).

La **mission spéciale** s'ouvre depuis l'écran « TP terminé ». Elle a deux défis.

- **Le service après-vente** : 6 clients rapportent un objet en panne, tirés au hasard parmi 63 : 3 supports de stockage (cartouche, disque, mémoire interne) et 3 manettes (joystick, joystick analogique, manette Wii), dans un ordre mélangé. L'élève compare l'objet à un modèle en bon état, clique sur la partie en panne, puis choisit le remède. Pour une manette, une vieille télé montre en plus le héros qui réagit à la panne et le signal envoyé, de 0 à 100 % ; une fois réparée, il danse de joie. Il y a 18 pannes : 3 par support de stockage et 3 par manette. Chaque support et chaque manette a ses 4 remèdes proposés. Toutes les pannes d'un même support ont la même chance de sortir. À la fin de chaque défi, un bilan rappelle les 6 pannes et leurs remèdes.
- **« À vous d'inventer le client »** : une console est imposée, et l'élève choisit de 1 à 3 besoins. C'est gagné si cette console est la seule à convenir ; sinon, les autres consoles possibles s'allument. L'ordre est tiré au hasard, sauf la Super Nintendo, toujours en dernier : c'est la seule qui demande 3 besoins.

Les 7 clients sont **tirés au hasard** parmi 20, du plus simple au plus difficile. Chaque tirage oblige à se servir au moins une fois de la cartouche, du disque et du jeu téléchargé. Un groupe qui perd ses 3 cœurs reçoit d'autres clients.

La partie est gardée 2 heures dans le navigateur de l'ordinateur, sans aucun nom : bouton « Continuer » du menu, ou « Revoir la fin du TP » avec l'heure de fin. « Jouer » demande confirmation avant de l'effacer.

Pour aller droit à un écran, ajoutez à la fin de l'adresse : `#mission-1`, `#mission-2`, `#mission-3`, `#mission-4`, `#fin`, `#bonus` (service après-vente) ou `#bonus-2` (inventer le client).

## Ouvrir le TP

Gardez **le dossier entier**, puis double-cliquez sur `5e-seq01-tpb-stockage.html`. Il marche sans Internet et ne joue aucun son.

## Modifier le TP

Modifiez les fichiers, enregistrez, puis rechargez la page. Il n'y a rien à installer.

| Pour changer | Fichier |
|---|---|
| Les demandes des clients, leurs réactions, ce qu'ils exigent, le tirage au hasard | `js/clients.js` |
| Les consoles, leur étiquette et leur fiche | `js/produits.js` |
| Une mission : questions, aides, mots à placer, nombre de cœurs | `js/mission1.js` à `js/mission4.js` |
| Les 63 clients du service après-vente, les pannes et les remèdes | `js/pannes.js` |
| Le dessin des manettes ouvertes et de leurs pannes | `js/manettes.js` |
| Les réactions du héros sur la vieille télé | `js/tele.js` |
| Le déroulé du service après-vente | `js/sav.js` |
| Les besoins proposés dans la mission spéciale | `js/bonus.js` |
| Les textes des pop-ups de mission | `js/textes.js` |
| Le menu et l'écran de fin | `js/menu.js` |
| L'aspect des pop-ups | `js/fenetres.js` |
| Les pictogrammes | `js/dessins.js` |
| Les couleurs et la mise en page | `css/` |
| Les images du magasin et des personnages | `outils/` (Python, facultatif) |

Les bonnes réponses ne sont écrites nulle part : le TP les calcule en comparant les besoins du client (`js/clients.js`) à l'étiquette (`js/produits.js`).

Les images du dossier `images/` et le fichier `js/bandes.js` sont calculés par `python3 outils/dessiner.py` (avec numpy et Pillow). Pour n'en refaire qu'une partie, ajoutez `magasin`, `personnages`, `consoles` ou `pannes`. Le vendeur est le héros du niveau 2 du diaporama : ses pièces, ses textures et ses couleurs sont reprises telles quelles. Chaque personnage est une bande de quelques poses (respirer, cligner des yeux, taper du pied, lever le bras) que le CSS fait défiler.

## Informations sur les consoles

Vérifié le 23/12/2026. On compare ici les jeux en boîte et les jeux téléchargés. La Switch et la Xbox Series X peuvent **aussi** télécharger des jeux : la pop-up de départ le dit aux élèves. Les clients sans Internet précisent qu'ils n'en ont nulle part, car on peut télécharger un jeu ailleurs, puis y jouer hors ligne.

| Console | Capacité de stockage affichée | Source |
|---|---|---|
| Super Nintendo | 6 Mo : les plus gros jeux sortis font 48 mégabits | [Wikipédia](https://en.wikipedia.org/wiki/Super_Nintendo_Entertainment_System_Game_Pak) |
| Switch | 32 Go : la plus grande cartouche, une mémoire flash | [Wikiwand](https://www.wikiwand.com/en/articles/Game_card) |
| Xbox Series X | 100 Go : le plus grand disque Ultra HD Blu-ray, le format de son lecteur | [Xbox](https://www.xbox.com/en-IE/consoles/xbox-series-x), [Wikipédia](https://en.wikipedia.org/wiki/Ultra_HD_Blu-ray) |
| PlayStation 5 sans lecteur | 825 Go de mémoire interne ; Internet nécessaire | [PlayStation](https://direct.playstation.com/fr-fr/buy-consoles/playstation5-digital-edition-console-825-gb) |
| Steam Deck | 512 Go de mémoire interne (il existe aussi en 1 To) | [Liliputing](https://liliputing.com/the-steam-deck-lcd-has-been-discontinued-making-the-steam-deck-512gb-oled-the-new-entry-level-option/) |

À savoir :
- Pour la cartouche et le disque, le chiffre est un maximum pour **un** jeu. Pour la mémoire interne, c'est la place pour **tous** les jeux, dont une partie est prise par le système. L'étiquette le dit : « pour un jeu » ou « pour tous les jeux ».
- Le Steam Deck a une fente pour une carte microSD. Elle ajoute de la place, mais on n'y achète pas de jeu : la fiche dit donc « pas de cartouche ni de disque ».
- La Xbox Series X existe aussi sans lecteur. Dans le TP, c'est le modèle avec lecteur. Elle copie le jeu dans sa mémoire interne, mais il faut garder le disque.
- Un lecteur peut s'ajouter à la PlayStation 5 sans lecteur ([PlayStation](https://www.playstation.com/fr-lu/support/hardware/ps5-disc-drive-set-up/)). Dans le TP, elle n'en a pas.
- « Une pièce tourne pour lire le jeu » ne parle que de la lecture du jeu : les consoles ont aussi un ventilateur.
- « Le jeu peut se prêter » veut dire : donner la cartouche ou le disque de la main à la main.
- Mission 2 : une console portable à disque a existé, la PSP, sortie au Japon en décembre 2004 ([Wikipedia](https://en.wikipedia.org/wiki/Universal_Media_Disc)). Un lecteur prend de la place, use la batterie et peut sauter ([SVG](https://svg.com/137368/the-real-reason-nintendo-ditched-discs-for-the-switch/)).
- Mission spéciale : il ne faut pas souffler sur une cartouche sale ([iFixit](https://www.ifixit.com/Wiki/Super_Nintendo_Troubleshooting)). La Xbox Series X copie le jeu avant d'y jouer : le client dit donc que la console ne lit plus le disque, et non que la partie se bloque.
- Programme : « Repérer visuellement une pièce défectueuse » est un repère de 5e (BO n° 9 du 29 février 2024, « Identifier un dysfonctionnement d'un objet technique et y remédier »). Le magasin et les pannes sont un choix du TP.

Les 9 pannes des supports de stockage (vérifié le 24/12/2026) :

| Support | Panne | Ce que dit le client | Remède | Réaliste ? |
|---|---|---|---|---|
| Cartouche | Les contacts sont sales | Le jeu ne démarre plus | Coton-tige et alcool | Oui ([iFixit](https://www.ifixit.com/Wiki/Super_Nintendo_Troubleshooting)) |
| Cartouche | La petite pile est vide | Les parties ne se sauvegardent plus | Changer la pile | Oui : pile CR2032 soudée dans beaucoup de vieilles cartouches ([Video Game Console Library](https://www.videogameconsolelibrary.com/?p=206)) |
| Cartouche | Deux pattes de la puce sont décollées | L'écran affiche n'importe quoi | Ressouder | Plausible, sans source précise |
| Disque | Il est très rayé | La console ne le lit plus | Remplacer | Oui si les rayures sont profondes ; sans source précise |
| Disque | Il a de la confiture | La console ne le lit plus | Essuyer du centre vers le bord | Oui pour le geste ([PlayStation](https://www.playstation.com/en-us/support/error-codes/ps5/ce-100005-6)) |
| Disque | La lentille du laser est poussiéreuse | La console ne lit aucun disque | Coton-tige et alcool | Oui ([iFixit](https://www.ifixit.com/Wiki/Optical_Disc_Troubleshooting)) |
| Mémoire interne | Elle est pleine | Le nouveau jeu ne s'installe pas | Supprimer un jeu | Oui, panne courante |
| Mémoire interne | La box Internet est débranchée | Le téléchargement s'arrête | Rétablir la connexion | Oui, panne courante |
| Mémoire interne | Les données d'un jeu sont abîmées | Le jeu plante au lancement | Réinstaller | Oui pour le remède : supprimer puis retélécharger ([PlayStation](https://www.playstation.com/en-us/support/games/game-launch-issues/)) |

Les 9 pannes de manettes (vérifié le 24/12/2026) :

| Manette | Panne | Ce que fait le héros | Remède | Réaliste ? |
|---|---|---|---|---|
| Joystick | Du soda colle le contact | Il court sans s'arrêter | Coton-tige et alcool | Plausible, sans source précise |
| Joystick | Le contact est oxydé | Il a le hoquet | Coton-tige et alcool | Oui : directions intermittentes, contacts à nettoyer ([Retro Repairs](https://retrorepairsandrefurbs.com/2021/01/03/cheetah-125-joystick-repairs/)) |
| Joystick | La lamelle est tordue | Il s'assoit et bâille | Redresser | Plausible, sans source précise |
| Joystick analogique | La résistance est usée | Il part tout seul | Changer le bloc du joystick | Oui : cause connue du « drift » ([iFixit](https://www.ifixit.com/News/48944)), et on change le bloc entier ([iFixit](https://www.ifixit.com/Wiki/DualSense_Controller_Stick_Drift)) |
| Joystick analogique | Il y a de la poussière | Il grelotte | Bombe à air sec | Oui (mêmes sources) |
| Joystick analogique | Un ressort est cassé | Il continue quand on lâche | Changer le bloc du joystick | La source parle d'un ressort fatigué ; « cassé » se voit mieux |
| Manette Wii | Les pattes du capteur sont décollées | Il boude | Ressouder | Plausible, sans source précise |
| Manette Wii | Le ressort d'une pile est écrasé | Il disparaît quand on secoue | Redresser le ressort | Plausible, sans source précise |
| Manette Wii | Les piles ont coulé | Il est gris | Nettoyer à l'alcool, changer les piles | Oui ([iFixit](https://www.ifixit.com/Guide/Nintendo+Wii+Remote+Disassembly+and+Corrosion+Cleaning/141908)) |

Les dessins sont simplifiés et agrandis : dans une vraie manette Wii, le capteur est une puce de quelques millimètres. L'alcool des remèdes est de l'alcool isopropylique, sur un objet éteint et débranché. Le TP se joue à l'écran : aucune réparation n'est à faire en vrai.

## Crédits

Dessins réalisés pour ce TP, sans logo. Polices Lexend et Press Start 2P : licence SIL OFL, dans `polices/`.
