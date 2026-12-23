"""Dessine toutes les images du magasin. Usage : python3 outils/dessiner.py (Python 3, numpy et Pillow)."""
import math
import pathlib
import numpy as np
from moteur import Camera, Scene, Textures, hexa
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


def decor():
    t = Textures(5); s = Scene(CAM)
    mur, bois, bois_f = t.bruit('#c99a5e', 6), t.bruit('#a8653a', 12, pas=4), t.bruit('#6b3f22', 9, pas=4)
    mur[::8] = hexa('#b4854c'); mur[:, ::16] = hexa('#b4854c')
    sol = t.bruit('#d8c8a4', 8); sol[:16, :16] = t.bruit('#8c5a48', 8)[:16, :16]; sol[16:, 16:] = t.bruit('#8c5a48', 8)[16:, 16:]
    fond_niche, cadre = t.bruit('#3a4a7c', 7), t.bruit('#e8e2d0', 8)
    roc, sapin, herbe = t.bruit('#7a6a88', 10, pas=4), np.zeros((32, 32, 3)), t.bruit('#659a40', 12)
    roc[:7] = t.bruit('#e8e6ee', 10)[:7]
    # Dehors : le ciel, les montagnes et les sapins du niveau 2.
    fond = np.zeros((H, W, 3)); a, b, c = hexa('#4a5a9c'), hexa('#c79ab0'), hexa('#f2cf9c')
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
    x = [X(p, z) for p in (6, 73, 140, 207)]; h = [Y(p, z) for p in (8, 78, 96, 126)]
    s.quad((x[0], h[0], d), (x[3], h[0], d), (x[3], 0, d), (x[0], 0, d), fond_niche, lit=False)
    e = .07
    for q in x: s.boite(q - e / 2, q + e / 2, 0, h[0], d, f, bois)
    s.boite(x[0] - .1, x[3] + .1, h[0] - .02, h[0] + .12, d, f + .05, bois_f)
    s.boite(x[0], x[3], h[2], h[1], d, f, cadre); s.boite(x[0], x[3], h[3] - .06, h[3], d, f, bois)
    couleurs = ['#d8402f', '#2f76b5', '#ffd23f', '#2f8a4b', '#8c4fc4', '#f08a24', '#e8e2d0', '#3cb4b4']
    q, i = x[0] + .06, 0
    while q < x[3] - .15:
        l = r.uniform(.09, .15); bo = t.bruit(couleurs[int(r.integers(8))], 8); bo[5:9] = hexa('#f4f0e4'); bo[26:28] = hexa('#22223b')
        if not any(abs(q + l / 2 - p) < .13 for p in x): s.boite(q, q + l - .012, h[3], h[3] + r.uniform(.36, .43), d + .1, f - .08, bo, amb=.6)
        q += l
    # Une affiche entre le rayon et la vitrine.
    aff = t.bruit('#22223b', 4); yy, xx = np.mgrid[0:32, 0:32]
    aff[2:30, 2:30] = hexa('#d8402f'); aff[((xx - 9) ** 2 + (yy - 17) ** 2 < 26) | ((xx - 22) ** 2 + (yy - 17) ** 2 < 26) | ((abs(yy - 15) < 3) & (abs(xx - 15.5) < 8))] = hexa('#f4f0e4')
    aff[16:18, 6:12] = aff[14:20, 8:10] = hexa('#22223b'); aff[15:17, 21:23] = hexa('#d8402f'); aff[18:20, 23:25] = hexa('#2f76b5')
    a, b = X(246, zm), X(284, zm); s.quad((a, Y(30, zm), -zm + .05), (b, Y(30, zm), -zm + .05), (b, Y(72, zm), -zm + .05), (a, Y(72, zm), -zm + .05), aff, lit=False)
    enregistrer(s.rendre(fond), "decor")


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


def personnages():
    s = Scene(CAM); s.repere((X(238, 4.9), 0, -4.9), .42); vendeur(s); enregistrer(s.rendre(), "vendeur")
    ombre = Textures(1).bruit('#1c1c34', 0)
    yy, xx = np.mgrid[0:32, 0:32]
    for nom in CLIENTS:
        for i, (px, z) in enumerate(PLACES):
            for humeur in ("neutre", "content", "fache") if i == 0 else ("neutre",):
                s = Scene(CAM); s.repere((X(px, z), 0, -z), -.30 if i == 0 else -.45)
                k = CLIENTS[nom]['taille'] * .42
                # Ombre au sol, un pixel sur deux comme sur les consoles de l'époque
                s.quad((-k, .01, -k), (k, .01, -k), (k, .01, k), (-k, .01, k), ombre, al=((xx - 15.5) ** 2 + (yy - 15.5) ** 2 < 220) & ((xx + yy) % 2 == 0), lit=False)
                client(s, nom, humeur)
                enregistrer(s.rendre(), f"client-{nom}-{i}" + ("" if i else f"-{humeur}"))


def produits(cam, suffixe=""):
    """Chaque produit : la console et la façon dont le jeu y entre."""
    t = Textures(21)
    blanc, noir, gris = t.bruit('#f0f0f4', 4), t.bruit('#2a2a38', 4), t.bruit('#4a4a5c', 5)
    yy, xx = np.mgrid[0:32, 0:32]

    # Switch et sa cartouche
    s = Scene(cam); s.repere((-.06, .30, -3.2), .22, .92)
    ecran = noir.copy()
    for y in range(3, 29): ecran[y, 2:30] = hexa('#4a7ac8') * (1 - y / 40) + hexa('#f2cf9c') * (y / 40)
    ecran[(yy > 10 + abs(xx - 11)) & (yy < 25) & (xx > 1) & (xx < 30)] = hexa('#8c7a98'); ecran[(yy > 14 + abs(xx - 22)) & (yy < 25) & (xx < 30)] = hexa('#6e5e80')
    ecran[23:29, 2:30] = hexa('#5a9a40')
    s.boite(-.30, .30, .18, .60, -.04, .04, noir, face=ecran, amb=.85)
    for x0, x1, c in ((-.45, -.30, '#22b4dc'), (.30, .45, '#f04a3c')):
        m = t.bruit(c, 5); s.boite(x0, x1, .20, .58, -.05, .05, m, amb=.8); s.boite(x0 + .02, x1 - .02, .16, .62, -.045, .045, m, amb=.8)
        xc = (x0 + x1) / 2
        for y in ((.49,) if x0 < 0 else (.33,)): s.loft([(y + .04, .02, .02, xc, .07), (y + .02, .045, .035, xc, .07), (y - .02, .045, .035, xc, .07), (y - .04, .02, .02, xc, .07)], 6, noir)
        yb = .33 if x0 < 0 else .49
        for dx, dy in ((0, .045), (0, -.045), (.04, 0), (-.04, 0)): s.boite(xc + dx - .014, xc + dx + .014, yb + dy - .014, yb + dy + .014, .05, .062, noir)
    s.repere((.27, .30, -2.75), -.2)
    cart = t.bruit('#3a3a48', 5); cart[3:20, 4:28] = hexa('#ffd23f'); cart[6:12, 8:24] = hexa('#d8402f'); cart[25:32, 5:27:4] = hexa('#e8c23a')
    s.boite(-.085, .085, 0, .24, -.02, .02, cart, amb=.85)
    enregistrer(s.rendre(), "produit-cartouche" + suffixe)

    # PlayStation 5, debout, avec ou sans lecteur
    for avec in (True, False):
        s = Scene(cam); s.repere((-.14, .13, -3.2), -.50)
        s.boite(-.16, .16, 0, .035, -.16, .22, gris)
        profil = [(.03, .115), (.25, .12), (.55, .125), (.80, .135), (.95, .165), (1.03, .20)]
        s.boite(-.085, .085, .035, .95, -.24, .24, noir, amb=.7)
        bleue = t.bruit('#5aa8f0', 5)
        for g in (-1, 1): s.quad((g * .087 - .008, .93, .245), (g * .087 + .008, .93, .245), (g * .087 + .008, .5, .245), (g * .087 - .008, .5, .245), bleue, lit=False)
        for g in (-1, 1):
            bosse = lambda y: .075 * min(1, max(0, (.62 - y) / .12)) if avec and g > 0 else 0
            pr = [(y, g * (x + bosse(y))) for y, x in (profil if not (avec and g > 0) else [(.03, .115), (.25, .12), (.50, .125), (.62, .128), (.80, .135), (.95, .165), (1.03, .20)])]
            for (ya, xa), (yb, xb) in zip(pr, pr[1:]):
                i = g * .03
                s.quad((xb, yb, -.27), (xb, yb, .29), (xa, ya, .29), (xa, ya, -.27), blanc, amb=.85)
                s.quad((xb - i, yb, .29), (xb, yb, .29), (xa, ya, .29), (xa - i, ya, .29), blanc, amb=.85)
            if avec and g > 0:
                s.boite(.085, .17, .04, .56, -.2, .265, blanc, amb=.8)
                s.quad((.120, .47, .27), (.140, .47, .27), (.140, .13, .27), (.120, .13, .27), noir, lit=False)
        if avec:
            s.repere((.21, .30, -2.75), -.25)
            r2 = (xx - 15.5) ** 2 + (yy - 15.5) ** 2; ang = np.arctan2(yy - 15.5, xx - 15.5)
            d = np.zeros((32, 32, 3)); d[:] = hexa('#b8bccc')
            for q, c in ((-2.4, '#f4f4fa'), (.75, '#f4f4fa'), (-1.6, '#9ad0f0'), (1.5, '#e4a8d8'), (-.9, '#f4e49c')): d[abs(ang - q) < .32] = hexa(c)
            d[r2 < 40] = hexa('#7c8098'); d[r2 > 225] = hexa('#7c8098')
            s.quad((-.17, .34, -.05), (.17, .34, -.05), (.17, 0, .03), (-.17, 0, .03), d, al=(r2 < 256) & (r2 > 9), lit=False)
        else:
            s.repere((.20, .30, -2.75), -.25)
            v, w = t.bruit('#2fa85a', 6), t.bruit('#1f7a3d', 6)
            s.boite(-.05, .05, .20, .38, -.03, .03, v, amb=.8)
            for z, m in ((.03, v), (-.03, w)): s.tri(((-.13, .20, z), (.13, .20, z), (0, .07, z)), ((0, 0), (1, 0), (.5, 1)), m, amb=.8)
            s.quad((-.13, .20, .03), (0, .07, .03), (0, .07, -.03), (-.13, .20, -.03), w); s.quad((.13, .20, .03), (0, .07, .03), (0, .07, -.03), (.13, .20, -.03), w)
            s.boite(-.15, .15, 0, .04, -.03, .03, v, amb=.8)
            for g in (-.15, .11): s.boite(g, g + .04, 0, .10, -.03, .03, v, amb=.8)
        enregistrer(s.rendre(), ("produit-disque" if avec else "produit-telecharge") + suffixe)


if __name__ == "__main__":
    decor(); comptoir(); personnages()
    produits(Camera(62, 66, 190., 31, 33, .62))                      # en rayon
    produits(Camera(42, 44, 125., 21, 22, .62), "-comptoir")         # posé sur le comptoir
