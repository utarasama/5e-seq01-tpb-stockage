# 5e-seq01-tpb-stockage

TP de technologie 5e : tenir un rayon de jeux vidéo et conseiller les clients en comparant la cartouche, le disque et le téléchargement.

**État : aperçu.** Seul le premier écran existe : la mission 3, le comptoir du magasin, avec 4 clients d'essai. Il sert à valider le look avant de coder les 4 missions.

## Ouvrir le TP

Gardez **le dossier entier**, puis double-cliquez sur `5e-seq01-tpb-stockage.html`. Il marche sans Internet et ne joue aucun son.

## Modifier le TP

Modifiez les fichiers, enregistrez, puis rechargez la page. Il n'y a rien à installer.

| Pour changer | Fichier |
|---|---|
| Les demandes des clients, leurs réactions, les bonnes preuves | `js/clients.js` |
| Les produits et leur étiquette | `js/produits.js` |
| Le déroulé de la mission 3, le nombre de cœurs | `js/mission3.js` |
| Les pop-ups | `js/fenetres.js` |
| Les pictogrammes | `js/dessins.js` |
| Les couleurs et la mise en page | `css/` |
| Les images du magasin et des personnages | `outils/` (Python, facultatif) |

Les images du dossier `images/` sont calculées par `python3 outils/dessiner.py` (avec numpy et Pillow). Le vendeur est le héros du niveau 2 du diaporama : ses pièces, ses textures et ses couleurs sont reprises telles quelles.

## Informations sur les consoles

Vérifié le 23/12/2026. On compare ici les jeux en boîte et les jeux téléchargés. La Switch et la PlayStation 5 avec lecteur peuvent **aussi** télécharger des jeux.

| Ce que dit l'étiquette | Source |
|---|---|
| PlayStation 5 avec lecteur : il faut insérer le disque chaque fois qu'on joue | [PlayStation](https://www.playstation.com/fr-be/support/hardware/disc-game-install/) |
| PlayStation 5 avec lecteur : lit les Blu-ray et les DVD. Édition numérique d'origine : aucun disque | [PlayStation](https://www.playstation.com/fr-be/support/hardware/play-video-music-discs-usb-drives/) |
| Jeux de la PlayStation 5 : enregistrés dans le stockage interne | [PlayStation](https://www.playstation.com/fr-fr/support/hardware/ps5-manage-storage-space/) |
| Switch : des cartouches, sans risque de saut de lecture en déplacement | [SlashGear](https://www.slashgear.com/2038055/why-nintendo-switch-use-cartridges-playstation-xbox-have-discs) |

À savoir :
- Sur les modèles récents, on peut ajouter un lecteur à la PlayStation 5 sans lecteur ([PlayStation](https://www.playstation.com/fr-lu/support/hardware/ps5-disc-drive-set-up/)). Dans le TP, elle n'en a pas.
- « Une pièce tourne pour lire le jeu » ne parle que de la lecture du jeu : les consoles ont aussi un ventilateur.
- « Le jeu peut se prêter » veut dire : donner la cartouche ou le disque de la main à la main.

## Crédits

Dessins réalisés pour ce TP, sans logo. Polices Lexend et Press Start 2P : licence SIL OFL, dans `polices/`.
