"""Les objets ouverts du service après-vente, peints à plat : cartouche ouverte, console à disques ouverte, box Internet.
Même grain et même trame que les objets en 3D, sur une image de 112 x 84 pixels."""
import numpy as np
from PIL import Image
from consoles import NOIR
from moteur import TRAME, hexa

L, H = 112, 84
Y, X = np.mgrid[0:H, 0:L]
GRAIN = np.random.default_rng(5).normal(0, 5, (H // 2, L // 2)).repeat(2, 0).repeat(2, 1)[..., None]


class Toile:
    def __init__(self): self.img, self.plein = np.zeros((H, L, 3)), np.zeros((H, L), bool)

    def zone(self, m, couleur, grain=1.):
        self.img[m] = np.clip(hexa(couleur) + GRAIN[m] * grain, 0, 255); self.plein |= m

    def r(self, x, y, l, h, couleur, grain=1.): self.zone((X >= x) & (X < x + l) & (Y >= y) & (Y < y + h), couleur, grain)

    def rond(self, x, y, rayon, couleur, grain=1.): self.zone((X - x) ** 2 + (Y - y) ** 2 < rayon * rayon, couleur, grain)

    def trait(self, points, couleur, epais=2):
        for (xa, ya), (xb, yb) in zip(points, points[1:]):
            n = max(abs(xb - xa), abs(yb - ya), 1)
            for i in range(n + 1): self.r(round(xa + (xb - xa) * i / n), round(ya + (yb - ya) * i / n), epais, epais, couleur, .4)

    def image(self):
        t = np.tile(TRAME, (H // 4 + 1, L // 4 + 1))[:H, :L, None]
        return Image.fromarray(np.dstack([np.clip(self.img + t * 8, 0, 255) // 8 * 8 + 4, self.plein * 255]).astype(np.uint8), "RGBA")


CHIFFRES = {"0": ("###", "#.#", "#.#", "#.#", "###"), "3": ("###", "..#", "###", "..#", "###"), "V": ("#.#", "#.#", "#.#", "#.#", ".#.")}


def ecrire(t, texte, x, y, couleur, k=1):
    for c in texte:
        for j, ligne in enumerate(CHIFFRES[c]):
            for i, p in enumerate(ligne):
                if p == "#": t.r(x + i * k, y + j * k, k, k, couleur, 0)
        x += 4 * k


def cartouche_ouverte(panne):
    """panne : "", "pile" ou "puce". Un testeur montre la tension de la pile : 3 V ou 0 V."""
    t = Toile()
    t.r(12, 4, 88, 74, '#8c8c98'); t.r(16, 8, 80, 66, '#5c5c68'); t.r(18, 10, 76, 62, '#2f7a44')
    for x in range(22, 92, 9): t.r(x, 50, 1, 12, '#4aa060')
    t.r(20, 46, 72, 1, '#4aa060'); t.r(20, 14, 1, 32, '#4aa060')
    t.r(22, 60, 68, 14, '#2a6a3c')
    for x in range(24, 88, 6): t.r(x, 61, 4, 13, '#f0c83a')
    # La puce et ses pattes ; en panne, deux pattes sont décollées et pliées
    for i, x in enumerate(range(27, 57, 6)):
        t.r(x, 13, 3, 5, '#dfe3ea', .3)
        if panne == "puce" and i in (2, 3):
            t.trait([(x, 40), (x + (4 if i == 3 else -4), 43)], '#ffffff'); t.r(x - 1, 47, 5, 5, '#a5281a', .3); t.r(x, 48, 3, 2, '#f08a3c', 0)
        else: t.r(x, 40, 3, 7, '#dfe3ea', .3); t.r(x - 1, 46, 5, 3, '#c4c4cc', .3)
    t.r(24, 17, 36, 24, '#16161e'); t.r(28, 21, 14, 2, '#c8ccd4', .3); t.r(28, 25, 9, 1, '#8c8c98', .3); t.r(25, 27, 3, 4, '#3a3a48', .3)
    # La pile ronde et son testeur
    vide = panne == "pile"
    t.rond(77, 25, 13, '#7c7c88'); t.rond(77, 25, 12, '#d8dce6' if not vide else '#a8a49c'); t.rond(77, 25, 9, '#c0c6d4' if not vide else '#8e8a80')
    t.r(73, 24, 8, 2, '#4a4a5c', 0); t.r(76, 21, 2, 8, '#4a4a5c', 0)
    t.trait([(70, 36), (68, 42)], '#d8402f'); t.trait([(84, 36), (86, 42)], '#22223b')
    t.r(64, 42, 28, 16, '#22223b'); t.r(66, 44, 24, 12, '#f4c0b4' if vide else '#bfeccb', .3)
    ecrire(t, "0V" if vide else "3V", 70, 45, '#a5281a' if vide else '#1c6a34', 2)
    return t.image()


def console_ouverte(poussiere):
    """La console vue de dessus, couvercle levé, et le disque du client posé à côté."""
    t = Toile()
    t.r(3, 2, 68, 10, '#a8a8b4'); t.r(5, 4, 64, 6, '#8c8c98'); t.r(3, 12, 68, 68, '#c4c4cc'); t.r(3, 77, 68, 3, '#8c8c98')
    t.rond(37, 43, 29, '#7c7c88'); t.rond(37, 43, 27, '#2a2a38')
    t.rond(8, 73, 3.4, '#8c8c98'); t.rond(65, 73, 3.4, '#5a9a40')
    t.rond(30, 36, 9, '#8c8c98'); t.rond(30, 36, 7.4, '#dfe3ea'); t.rond(30, 36, 3, '#5c5c68')  # l'axe
    t.r(38, 40, 25, 25, '#16161e'); t.r(39, 41, 23, 23, '#4a4a5c'); t.r(39, 41, 23, 2, '#8c8c98'); t.r(39, 62, 23, 2, '#8c8c98')
    t.rond(50, 52, 9.6, '#16161e'); t.rond(50, 52, 8.4, '#3a6ae0'); t.rond(50, 53, 6, '#6ab0ff', .4)
    if poussiere:
        rng = np.random.default_rng(3)
        for _ in range(26):
            a, q = rng.uniform(0, 6.28), rng.uniform(0, 8.4); t.rond(50 + np.cos(a) * q, 52 + np.sin(a) * q, rng.uniform(1.6, 3.2), ('#a89a86', '#8a7c68', '#c0b49e')[rng.integers(3)])
        t.trait([(42, 47), (47, 45), (51, 48), (57, 46)], '#5f5346', 1); t.trait([(43, 57), (48, 59), (53, 56), (58, 58)], '#5f5346', 1)
    else: t.r(45, 47, 4, 3, '#ffffff', 0); t.r(44, 49, 2, 3, '#ffffff', 0); t.r(54, 57, 2, 2, '#d8ecff', 0)
    x, y = 91, 46; a = np.arctan2(Y - y, X - x)
    t.rond(x, y, 19, '#7c8098'); t.rond(x, y, 17.6, '#b8bccc')
    d = (X - x) ** 2 + (Y - y) ** 2
    for q, c in ((-2.4, '#f4f4fa'), (.75, '#f4f4fa'), (-1.6, '#9ad0f0'), (1.5, '#e4a8d8')): t.zone((abs(a - q) < .32) & (d < 300) & (d > 40), c)
    t.rond(x, y, 6.4, '#7c8098'); trou = d < 9; t.img[trou] = 0; t.plein[trou] = False
    return t.image()


def telechargement():
    """L'écran d'un jeu qui se télécharge : arrêté à 63 %, ou en route."""
    e = NOIR.copy(); e[2:30, 2:30] = hexa('#1c2440')
    e[4:16, 11:21] = hexa('#f08a3c'); e[7:13, 13:19] = hexa('#ffd23f')
    e[19:26, 4:28] = hexa('#f4f4fa'); e[20:25, 5:27] = hexa('#343e62'); e[20:25, 5:19] = hexa('#3cb45a')
    return e


def console_et_box(image, coupee):
    """La console portable (image déjà calculée) et la box Internet, avec son câble branché ou débranché."""
    t = Toile(); a = np.asarray(image).astype(float); t.plein = a[..., 3] > 0; t.img[t.plein] = a[..., :3][t.plein]
    ecran = '#f04a3c' if coupee else '#3cb45a'
    t.r(75, 24, 33, 30, '#2a2a38'); t.r(77, 26, 29, 26, '#4a4a5c'); t.r(78, 12, 2, 12, '#2a2a38'); t.r(103, 12, 2, 12, '#2a2a38')
    for i in range(3): t.r(81 + i * 8, 44, 5, 4, ecran if i == 0 or not coupee else '#22223b', .3)
    # Le logo : trois arcs d'ondes, barrés d'une croix si la box ne reçoit plus rien
    for rayon in (4, 8, 12):
        d = np.hypot(X - 91, Y - 41); t.zone((abs(d - rayon) < 1.1) & (Y < 41 - abs(X - 91) * .8), '#dfe3ea' if not coupee else '#7c7c88', 0)
    t.r(90, 39, 3, 3, '#dfe3ea' if not coupee else '#7c7c88', 0)
    if coupee: t.trait([(84, 29), (97, 40)], '#f04a3c'); t.trait([(97, 29), (84, 40)], '#f04a3c')
    t.r(68, 66, 16, 14, '#f0f0f4'); t.r(71, 69, 10, 8, '#22223b')  # la prise du mur
    if coupee: t.trait([(98, 54), (98, 62), (104, 68), (96, 74), (91, 70)], '#f2b01e'); t.r(87, 67, 6, 6, '#c8ccd4', .3); t.r(85, 68, 2, 4, '#e8c23a', 0)
    else: t.trait([(98, 54), (98, 70), (96, 73), (82, 73)], '#f2b01e'); t.r(73, 70, 10, 6, '#c8ccd4', .3)
    return t.image()
