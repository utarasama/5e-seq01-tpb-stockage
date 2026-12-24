"""Dessine les images du magasin (Python 3, numpy et Pillow).
Tout : python3 outils/dessiner.py (environ 30 secondes).
Une partie seulement : python3 outils/dessiner.py magasin, personnages ou consoles."""
import json
import math
import pathlib
import sys
import numpy as np
from PIL import Image
from moteur import Camera, Scene, Textures, hexa
from consoles import CONSOLES, en_rayon, a_reparer, ouverte
from reparations import cartouche_ouverte, console_et_box, console_ouverte, telechargement
from personnages import CLIENTS, client, vendeur

SORTIE = pathlib.Path(__file__).resolve().parent.parent / "images"
W, H = 480, 186
CAM = Camera(W, H, 300., 240, 84, 1.55)
# Place d'un point de l'écran à une distance donnée.
X = lambda px, z: (px - 240) * z / 300
Y = lambda py, z: 1.55 - (py - 84) * z / 300
# La file : (colonne à l'écran, distance). La première place est au comptoir.
PLACES = [(326, 3.75), (392, 5.3), (434, 6.6), (460, 8.0)]


def enregistrer(image, nom):
    SORTIE.mkdir(exist_ok=True)
    image.save(SORTIE / f"{nom}.png", optimize=True)
    print(nom, image.size)


def decor(nuit=False):
    t = Textures(5); s = Scene(CAM)
    mur, bois, bois_f = t.bruit('#c99a5e', 6), t.bruit('#a8653a', 12, pas=4), t.bruit('#6b3f22', 9, pas=4)
    mur[::8] = hexa('#b4854c'); mur[:, ::16] = hexa('#b4854c')
    sol = t.bruit('#d8c8a4', 8); sol[:16, :16] = t.bruit('#8c5a48', 8)[:16, :16]; sol[16:, 16:] = t.bruit('#8c5a48', 8)[16:, 16:]
    fond_niche, cadre = t.bruit('#3a4a7c', 7), t.bruit('#e8e2d0', 8)
    roc, sapin, herbe = t.bruit('#7a6a88', 10, pas=4), np.zeros((32, 32, 3)), t.bruit('#659a40', 12)
    roc[:7] = t.bruit('#e8e6ee', 10)[:7]
    # Dehors : le ciel, les montagnes et les sapins du niveau 2.
    fond = np.zeros((H, W, 3)); a, b, c = (hexa(q) for q in (('#0a0e2c', '#1c2050', '#3a3468') if nuit else ('#4a5a9c', '#c79ab0', '#f2cf9c')))
    for y in range(H):
        k = min(1, y / 108); fond[y] = a + (b - a) * k / .6 if k < .6 else b + (c - b) * (k - .6) / .4
    r = np.random.default_rng(3)
    for px, h, l in ((300, 3.6, 2.4), (352, 6.2, 3.6), (408, 4.4, 2.8), (455, 6.0, 3.2)):
        x = X(px, 18); top = np.array([x, h, -18.]); n = 6
        B = [np.array([x + l * math.cos(q + .3) * r.uniform(.85, 1.15), -.3, -18 + l * .6 * math.sin(q + .3)]) for q in np.arange(n) * 2 * math.pi / n]
        M = [top * .45 + q * .55 + np.array([r.uniform(-.3, .3), r.uniform(-.2, .3), 0]) for q in B]
        for i in range(n):
            j = (i + 1) % n
            s.tri((top, M[i], M[j]), ((.5, 0), (0, .5), (1, .5)), roc, amb=.75); s.quad(M[i], M[j], B[j], B[i], roc, ((0, .5), (1, .5), (1, 1), (0, 1)), amb=.75)
    s.quad((-2, .0, -17), (22, .0, -17), (22, 0, -10), (-2, 0, -10), herbe, ((0, 0), (6, 0), (6, 1), (0, 1)), lit=False)
    yy, xx = np.mgrid[0:32, 0:32]; demi = 3 + (yy % 11) + yy * .16
    al = (np.abs(xx - 15.5) + r.integers(0, 3, (32, 32)) < demi) & (yy < 27); sapin[:] = t.bruit('#2f6e3c', 24, pas=1)
    tronc = (np.abs(xx - 15.5) < 2.5) & (yy >= 27); al |= tronc; sapin[tronc] = hexa('#6b4426')
    for px, z, k in ((322, 13, 2.3), (380, 14, 2.6), (430, 12.5, 2.2)):
        x = X(px, z); s.quad((x - k / 2, k * 1.25, -z), (x + k / 2, k * 1.25, -z), (x + k / 2, 0, -z), (x - k / 2, 0, -z), sapin, al=al, lit=False)
    if nuit:  # dehors, il fait noir : on assombrit tout ce qui est déjà dessiné et on ajoute des étoiles
        s.tris = [(p, uv, tex, al, ombre * .32) for p, uv, tex, al, ombre in s.tris]
        for ex, ey in ((309, 30), (322, 44), (338, 27), (371, 33), (385, 25), (396, 47), (418, 29), (431, 40), (462, 26)): fond[ey, ex] = 255
    # Le mur du fond, percé d'une vitrine.
    zm = 9.5; x0, x1, y0, y1 = X(296, zm), X(474, zm), Y(116, zm), Y(20, zm)
    mur2 = lambda a, b, c, d: s.quad((a, d, -zm), (b, d, -zm), (b, c, -zm), (a, c, -zm), mur, ((0, 0), ((b - a) / 1.6, 0), ((b - a) / 1.6, 1), (0, 1)), lit=False)
    mur2(-9, x0, 0, 5); mur2(x1, 9, 0, 5); mur2(x0, x1, y1, 5); mur2(x0, x1, 0, y0)
    for x in (x0, (2 * x0 + x1) / 3, (x0 + 2 * x1) / 3, x1): s.boite(x - .07, x + .07, y0, y1, -zm, -zm + .12, bois_f)
    s.boite(x0 - .1, x1 + .1, y1 - .06, y1 + .12, -zm, -zm + .14, bois_f); s.boite(x0 - .15, x1 + .15, y0 - .14, y0 + .06, -zm, -zm + .3, bois_f)
    # Le carrelage, découpé en petits carreaux pour que les textures ne se tordent pas trop.
    for i in range(-10, 10):
        for j in range(8):
            z = -2.2 - j; s.quad((i, 0, z - 1), (i + 1, 0, z - 1), (i + 1, 0, z), (i, 0, z), sol, lit=False)
    # Le rayon : trois cases pour les produits, puis une rangée de boîtes de jeux.
    z = 5.7; f, d = -z, -z - .55
    x = [X(p, z) for p in (6, 47, 88, 129, 170, 211)]; h = [Y(p, z) for p in (8, 78, 96, 126)]
    s.quad((x[0], h[0], d), (x[5], h[0], d), (x[5], 0, d), (x[0], 0, d), fond_niche, lit=False)
    e = .07
    for q in x: s.boite(q - e / 2, q + e / 2, 0, h[0], d, f, bois)
    s.boite(x[0] - .1, x[5] + .1, h[0] - .02, h[0] + .12, d, f + .05, bois_f)
    s.boite(x[0], x[5], h[2], h[1], d, f, cadre); s.boite(x[0], x[5], h[3] - .06, h[3], d, f, bois)
    couleurs = ['#d8402f', '#2f76b5', '#ffd23f', '#2f8a4b', '#8c4fc4', '#f08a24', '#e8e2d0', '#3cb4b4']
    q, i = x[0] + .06, 0
    while q < x[5] - .15:
        l = r.uniform(.09, .15); bo = t.bruit(couleurs[int(r.integers(8))], 8); bo[5:9] = hexa('#f4f0e4'); bo[26:28] = hexa('#22223b')
        if not any(abs(q + l / 2 - p) < .13 for p in x): s.boite(q, q + l - .012, h[3], h[3] + r.uniform(.36, .43), d + .1, f - .08, bo, amb=.6)
        q += l
    # Une affiche entre le rayon et la vitrine.
    aff = t.bruit('#22223b', 4); yy, xx = np.mgrid[0:32, 0:32]
    aff[2:30, 2:30] = hexa('#d8402f'); aff[((xx - 9) ** 2 + (yy - 17) ** 2 < 26) | ((xx - 22) ** 2 + (yy - 17) ** 2 < 26) | ((abs(yy - 15) < 3) & (abs(xx - 15.5) < 8))] = hexa('#f4f0e4')
    aff[16:18, 6:12] = aff[14:20, 8:10] = hexa('#22223b'); aff[15:17, 21:23] = hexa('#d8402f'); aff[18:20, 23:25] = hexa('#2f76b5')
    a, b = X(246, zm), X(284, zm); s.quad((a, Y(30, zm), -zm + .05), (b, Y(30, zm), -zm + .05), (b, Y(72, zm), -zm + .05), (a, Y(72, zm), -zm + .05), aff, lit=False)
    enregistrer(s.rendre(fond), "decor-nuit" if nuit else "decor")


def comptoir():
    t = Textures(8); s = Scene(CAM)
    bois, bleu, noir, gris = t.bruit('#c57f4b', 10, pas=4), t.bruit('#2f5a94', 7), t.bruit('#3a3a52', 6), t.bruit('#c8ccd4', 6)
    bleu[:3] = hexa('#ffd23f'); bleu[28:] = hexa('#22223b')
    y = 1.05; droite = X(290, 3.6)
    n = 8; g = X(-6, 3.6); pas = (droite - g) / n
    for i in range(n):
        a = g + i * pas
        s.boite(a, a + pas, 0, y - .06, -4.35, -3.65, bleu, amb=.7); s.boite(a, a + pas + (.04 if i == n - 1 else 0), y - .06, y, -4.4, -3.6, bois, amb=.6)
    # La caisse enregistreuse
    s.repere((X(172, 4.1), y, -4.12), .25)
    touches = gris.copy(); touches[4:28:6, 4:28] = hexa('#3a3a52'); touches[:, 9:11] = touches[:, 17:19] = hexa('#c8ccd4')
    s.boite(-.26, .26, 0, .10, -.2, .2, noir)
    s.quad((-.24, .26, -.12), (.24, .26, -.12), (.24, .10, .18), (-.24, .10, .18), touches)
    s.boite(-.24, .24, .10, .25, -.2, -.12, gris)
    enregistrer(s.rendre(), "comptoir")


BANDES = {}


def bande(nom, poses, dessiner, px, z):
    """Range les poses d'un personnage côte à côte dans une seule image, recadrée au plus juste."""
    images = []
    for souffle, options in poses:
        s = Scene(CAM); s.souffle = souffle * 1.3 * z / 300  # un peu plus d'un pixel
        s.repere((X(px, z), 0, -z)); dessiner(s, options); images.append(s.rendre())
    boites = [i.getbbox() for i in images]
    x0, y0, x1, y1 = (f(b[k] for b in boites) for k, f in enumerate((min, min, max, max)))
    tout = Image.new("RGBA", ((x1 - x0) * len(images), y1 - y0))
    for k, i in enumerate(images): tout.paste(i.crop((x0, y0, x1, y1)), (k * (x1 - x0), 0))
    enregistrer(tout, nom)
    BANDES[nom] = [x0, y0, x1 - x0, y1 - y0, len(images)]


# Repos : normal, inspire, yeux fermés. Fâché : normal, inspire, pied levé, yeux fermés. Content : bras hauts, bras bas.
REPOS = [(0, {}), (1, {}), (0, dict(clin=True))]
POSES = {"neutre": REPOS, "fache": [(0, {}), (1, {}), (0, dict(geste=True)), (0, dict(clin=True))], "content": [(1, {}), (0, dict(geste=True))]}


def personnages():
    def hero(s, o): s.repere(s.o, .42); vendeur(s, **o)
    bande("vendeur", [(0, {}), (1, {}), (0, dict(pose="clin")), (0, dict(pose="salut1")), (0, dict(pose="salut2"))], hero, 238, 4.9)
    ombre = Textures(1).bruit('#1c1c34', 0)
    yy, xx = np.mgrid[0:32, 0:32]
    rond = ((xx - 15.5) ** 2 + (yy - 15.5) ** 2 < 220) & ((xx + yy) % 2 == 0)  # un pixel sur deux, comme à l'époque
    for nom, c in CLIENTS.items():
        k = c['taille'] * .42
        for i, (px, z) in enumerate(PLACES):
            for humeur in POSES if i == 0 else ("neutre",):
                def dessiner(s, o):
                    s.repere(s.o, -.45 if i else -.30)
                    s.quad((-k, .01, -k), (k, .01, -k), (k, .01, k), (-k, .01, k), ombre, al=rond, lit=False)
                    client(s, nom, humeur, **o)
                bande(f"client-{nom}-{i}" + ("" if i else f"-{humeur}"), POSES[humeur], dessiner, px, z)
    lignes = ",\n".join(f"  {json.dumps(n)}: {json.dumps(b)}" for n, b in BANDES.items())
    (SORTIE.parent / "js" / "bandes.js").write_text("/* Fichier écrit par outils/dessiner.py : place de chaque personnage dans le décor.\n   nom: [gauche, haut, largeur, hauteur, nombre de poses], en pixels du décor (480 x 186). */\nconst BANDES = {\n" + lignes + ",\n};\n", encoding="utf-8")


def produits():
    """Chaque produit en rayon : la console, et devant elle le jeu en cartouche, en disque ou téléchargé."""
    for nom in CONSOLES:
        s = Scene(Camera(40, 66, 190., 20, 33, .62)); en_rayon(s, nom); enregistrer(s.rendre(), f"produit-{nom}")


def interieurs():
    """Mission 1 : la console en grand et le jeu ouvert, en 4 images qui montrent comment il y entre."""
    for nom in CONSOLES:
        tout = Image.new("RGBA", (4 * 112, 84))
        for k in range(4):
            s = Scene(Camera(112, 84, 300., 57, 43, .62)); ouverte(s, nom, k); tout.paste(s.rendre(), (k * 112, 0))
        enregistrer(tout, f"interieur-{nom}")


def pannes():
    """Bonus : les objets du service après-vente, en panne et en bon état."""
    for etat in ("panne", "ok"):
        casse = etat == "panne"
        for nom in ("cartouche-grise", "cartouche-noire", "disque-bas", "disque-haut", "disque-confiture", "memoire-portable", "memoire-tele", "memoire-abimee", "memoire-internet"):
            s = Scene(Camera(112, 84, 300., 56, 43, .47)); a_reparer(s, nom, casse, telechargement()); image = s.rendre()
            enregistrer(console_et_box(image, casse) if nom == "memoire-internet" else image, f"sav-{nom}-{etat}")
        for nom in ("pile", "puce"): enregistrer(cartouche_ouverte(nom if casse else ""), f"sav-cartouche-{nom}-{etat}")
        enregistrer(console_ouverte(casse), f"sav-disque-lentille-{etat}")


if __name__ == "__main__":
    voulu = sys.argv[1:] or ["magasin", "personnages", "consoles"]
    if "magasin" in voulu: decor(); decor(nuit=True); comptoir()
    if "personnages" in voulu: personnages()
    if "consoles" in voulu: produits(); interieurs()
    if "pannes" in voulu or not sys.argv[1:]: pannes()
