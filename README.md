# 5e-seq01-tpb-stockage

TP de technologie 5e : tenir un rayon de jeux vidéo et conseiller les clients en comparant la cartouche, le disque et le téléchargement.

**État : aperçu.** Seul le premier écran existe : la mission 3, le comptoir du magasin, avec 5 consoles et 7 clients d'essai. Il sert à valider le look avant de coder les 4 missions.

## Ouvrir le TP

Gardez **le dossier entier**, puis double-cliquez sur `5e-seq01-tpb-stockage.html`. Il marche sans Internet et ne joue aucun son.

## Modifier le TP

Modifiez les fichiers, enregistrez, puis rechargez la page. Il n'y a rien à installer.

| Pour changer | Fichier |
|---|---|
| Les demandes des clients, leurs réactions, ce qu'ils exigent | `js/clients.js` |
| Les produits et leur étiquette | `js/produits.js` |
| Le déroulé de la mission 3, le nombre de cœurs | `js/mission3.js` |
| Les pop-ups | `js/fenetres.js` |
| Les pictogrammes | `js/dessins.js` |
| Les couleurs et la mise en page | `css/` |
| Les images du magasin et des personnages | `outils/` (Python, facultatif) |

Les bonnes réponses ne sont écrites nulle part : le TP les calcule en comparant les besoins du client (`js/clients.js`) à l'étiquette (`js/produits.js`).

Les images du dossier `images/` et le fichier `js/bandes.js` sont calculés par `python3 outils/dessiner.py` (avec numpy et Pillow). Le vendeur est le héros du niveau 2 du diaporama : ses pièces, ses textures et ses couleurs sont reprises telles quelles. Chaque personnage est une bande de quelques poses (respirer, cligner des yeux, taper du pied, lever le bras) que le CSS fait défiler.

## Informations sur les consoles

Vérifié le 23/12/2026. On compare ici les jeux en boîte et les jeux téléchargés. La Switch et la Xbox Series X peuvent **aussi** télécharger des jeux.

| Console | Capacité de stockage affichée | Source |
|---|---|---|
| Super Nintendo | 6 Mo : les plus gros jeux sortis font 48 mégabits | [Wikipédia](https://en.wikipedia.org/wiki/Super_Nintendo_Entertainment_System_Game_Pak) |
| Switch | 32 Go : la plus grande cartouche, une mémoire flash | [Wikiwand](https://www.wikiwand.com/en/articles/Game_card) |
| Xbox Series X | 100 Go : le plus grand disque Ultra HD Blu-ray, le format de son lecteur | [Xbox](https://www.xbox.com/en-IE/consoles/xbox-series-x), [Wikipédia](https://en.wikipedia.org/wiki/Ultra_HD_Blu-ray) |
| PlayStation 5 sans lecteur | 825 Go de mémoire interne ; Internet nécessaire | [PlayStation](https://direct.playstation.com/fr-fr/buy-consoles/playstation5-digital-edition-console-825-gb) |
| Steam Deck | 512 Go de mémoire interne (il existe aussi en 1 To) | [Liliputing](https://liliputing.com/the-steam-deck-lcd-has-been-discontinued-making-the-steam-deck-512gb-oled-the-new-entry-level-option/) |

À savoir :
- Pour la cartouche et le disque, le chiffre est un maximum pour **un** jeu. Pour la mémoire interne, c'est la place pour **tous** les jeux, dont une partie est prise par le système.
- La Xbox Series X existe aussi sans lecteur. Dans le TP, c'est le modèle avec lecteur. Elle copie le jeu dans sa mémoire interne, mais il faut garder le disque.
- Un lecteur peut s'ajouter à la PlayStation 5 sans lecteur ([PlayStation](https://www.playstation.com/fr-lu/support/hardware/ps5-disc-drive-set-up/)). Dans le TP, elle n'en a pas.
- « Une pièce tourne pour lire le jeu » ne parle que de la lecture du jeu : les consoles ont aussi un ventilateur.
- « Le jeu peut se prêter » veut dire : donner la cartouche ou le disque de la main à la main.

## Crédits

Dessins réalisés pour ce TP, sans logo. Polices Lexend et Press Start 2P : licence SIL OFL, dans `polices/`.
