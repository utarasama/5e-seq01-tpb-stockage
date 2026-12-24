"""Les cinq consoles, leur jeu, et leur intérieur pour la mission 1. Aucun logo."""
import math
import numpy as np
from moteur import Textures, hexa

CONSOLES = ("supernintendo", "switch", "xbox", "ps5", "steamdeck")
t = Textures(21)
BLANC, NOIR, GRIS, METAL = t.bruit('#f0f0f4', 4), t.bruit('#2a2a38', 4), t.bruit('#4a4a5c', 5), t.bruit('#c4c4cc', 5)
yy, xx = np.mgrid[0:32, 0:32]
r2, ang = (xx - 15.5) ** 2 + (yy - 15.5) ** 2, np.arctan2(yy - 15.5, xx - 15.5)

ECRAN = NOIR.copy()
for _y in range(3, 29): ECRAN[_y, 2:30] = hexa('#4a7ac8') * (1 - _y / 40) + hexa('#f2cf9c') * (_y / 40)
ECRAN[(yy > 10 + abs(xx - 11)) & (yy < 25) & (xx > 1) & (xx < 30)] = hexa('#8c7a98')
ECRAN[(yy > 14 + abs(xx - 22)) & (yy < 25) & (xx < 30)] = hexa('#6e5e80')
ECRAN[23:29, 2:30] = hexa('#5a9a40')
VERT, VERT_F = t.bruit('#2fa85a', 6), t.bruit('#1f7a3d', 6)
JOYCON = {c: t.bruit(c, 5) for c in ('#22b4dc', '#f04a3c', '#2e2e3c')}
GRILLE = NOIR.copy(); GRILLE[(xx % 4 < 2) & (yy % 4 < 2) & (r2 < 190)] = hexa('#3cb45a')
TOUR, TROU, LED, BLEUE = t.bruit('#4a4a56', 4), t.bruit('#0c0c14', 0), t.bruit('#3cb45a', 8), t.bruit('#5aa8f0', 5)
VIOLET = t.bruit('#8c4fc4', 4)
# Une carte électronique verte avec sa puce noire
CARTE = t.bruit('#2f7a44', 6); CARTE[::5, 2:30] = hexa('#4aa060'); CARTE[6:22, 7:25] = hexa('#16161e'); CARTE[9:11, 10:18] = hexa('#c8ccd4')
CARTE[4:6, 8:25:3] = CARTE[22:24, 8:25:3] = hexa('#e8e2d0'); CARTE[27:, 3:29] = hexa('#e8c23a'); CARTE[27:, 3:29:4] = hexa('#8a6a1c')


def coque(fond):
    c = Textures(4).bruit(fond, 5); c[3:20, 4:28] = hexa('#ffd23f'); c[6:12, 8:24] = hexa('#d8402f'); c[25:32, 5:27:4] = hexa('#e8c23a')
    return c


def cartouche(s, o, l, h, fond, ry=-.2, face=None):
    s.repere(o, ry); s.boite(-l, l, 0, h, -.02, .02, coque(fond), face=face, amb=.85)


def disque(s, o, r=.16, tour=0., ry=-.25, raye=None):
    s.repere(o, ry)
    d = np.zeros((32, 32, 3)); d[:] = hexa('#b8bccc'); a = (ang + tour + math.pi) % (2 * math.pi) - math.pi
    for q, c in ((-2.4, '#f4f4fa'), (.75, '#f4f4fa'), (-1.6, '#9ad0f0'), (1.5, '#e4a8d8'), (-.9, '#f4e49c')): d[abs(a - q) < .32] = hexa(c)
    if raye == "confiture":                                   # trois traces de doigts, en haut
        for x, y, q in ((8, 9, 3.6), (13, 6, 3.4), (19, 5, 3), (11, 11, 2.6), (24, 9, 2.8), (21, 8, 2)): d[((xx - x) ** 2 + (yy - y) ** 2 < q * q)] = hexa('#a01c3c')
        for x, y in ((7, 8), (13, 5), (19, 4), (24, 8)): d[y:y + 2, x:x + 1] = hexa('#f08a9c')
    elif raye:
        for c0, pente in {"bas": ((24, .5), (28, .35), (33, .6)), "haut": ((3, -.15), (6, .2), (8.5, -.1))}[raye]:
            d[(abs(yy + pente * (xx - 15.5) - c0) < .75) & (r2 > 45)] = hexa('#2a2a38')
    d[r2 < 40] = hexa('#7c8098'); d[r2 > 225] = hexa('#7c8098')
    s.quad((-r, 2 * r, -.05), (r, 2 * r, -.05), (r, 0, .03), (-r, 0, .03), d, al=(r2 < 256) & (r2 > 9), lit=False)


def fleche(s, o, k=.95, socle=True, ry=-.25):
    s.repere(o, ry, k)
    s.boite(-.05, .05, .20, .38, -.03, .03, VERT, amb=.8)
    for z, m in ((.03, VERT), (-.03, VERT_F)): s.tri(((-.13, .20, z), (.13, .20, z), (0, .07, z)), ((0, 0), (1, 0), (.5, 1)), m, amb=.8)
    for g in (-1, 1): s.quad((g * .13, .20, .03), (0, .07, .03), (0, .07, -.03), (g * .13, .20, -.03), VERT_F)
    if socle:
        s.boite(-.15, .15, 0, .04, -.03, .03, VERT, amb=.8)
        for g in (-.15, .11): s.boite(g, g + .04, 0, .10, -.03, .03, VERT, amb=.8)


def portable(s, o, k, couleurs, manettes, ry=.15, ecran=ECRAN):
    """La Switch, ou le Steam Deck avec ses pavés tactiles (manettes=True)."""
    s.repere(o, ry, k)
    s.boite(-.30, .30, .18, .60, -.04, .04, NOIR, face=ecran, amb=.85)
    for g, c in zip((-1, 1), couleurs):
        x0, x1 = sorted((g * .30, g * .46)); xc = (x0 + x1) / 2
        s.boite(x0, x1, .20, .58, -.05, .05, JOYCON[c], amb=.8); s.boite(x0 + .02, x1 - .02, .15, .63, -.045, .045, JOYCON[c], amb=.8)
        stick, croix = (.49, .33) if g < 0 or manettes else (.33, .49)
        s.loft([(stick + .045, .02, .02, xc, .07), (stick + .02, .05, .035, xc, .07), (stick - .02, .05, .035, xc, .07), (stick - .045, .02, .02, xc, .07)], 6, GRIS if manettes else NOIR)
        if manettes: s.boite(xc - .05, xc + .05, .27, .38, .05, .062, GRIS, amb=.8)
        else:
            for dx, dy in ((0, .045), (0, -.045), (.04, 0), (-.04, 0)): s.boite(xc + dx - .016, xc + dx + .016, croix + dy - .016, croix + dy + .016, .05, .062, NOIR)


def supernintendo(s, o, k, ry=.12, jeu=True):
    s.repere(o, ry, k)
    s.boite(-.30, .30, 0, .14, -.24, .24, METAL, amb=.8); s.boite(-.27, .27, .14, .17, -.22, .10, GRIS, dessus=METAL, amb=.8)
    s.boite(-.17, .17, .17, .19, -.16, -.02, NOIR)
    if jeu: s.boite(-.14, .14, .17, .36, -.13, -.06, coque('#8c8c98'), amb=.85)
    for x in (-.17, .09): s.boite(x, x + .09, .035, .085, .24, .25, NOIR)
    for x in (-.24, .19): s.boite(x, x + .06, .17, .19, .0, .07, VIOLET, amb=.9)


def xbox(s, o, k, ry=-.42):
    s.repere(o, ry, k)
    s.boite(-.17, .17, 0, .76, -.17, .17, TOUR, dessus=GRILLE, amb=.85)
    s.quad((-.17, .76, .175), (.17, .76, .175), (.17, .725, .175), (-.17, .725, .175), LED, lit=False)
    s.quad((-.115, .50, .175), (-.09, .50, .175), (-.09, .14, .175), (-.115, .14, .175), TROU, lit=False)
    s.quad((-.12, .69, .175), (-.085, .69, .175), (-.085, .65, .175), (-.12, .65, .175), BLANC, lit=False)


def ps5(s, o, k, ry=-.50):
    """Debout, sans lecteur : deux coques blanches autour d'un corps noir."""
    s.repere(o, ry, k)
    s.boite(-.16, .16, 0, .035, -.16, .22, GRIS); s.boite(-.085, .085, .035, .95, -.24, .24, NOIR, amb=.7)
    profil = [(.03, .115), (.25, .12), (.55, .125), (.80, .135), (.95, .165), (1.03, .20)]
    for g in (-1, 1):
        s.quad((g * .087 - .012, .93, .245), (g * .087 + .012, .93, .245), (g * .087 + .012, .5, .245), (g * .087 - .012, .5, .245), BLEUE, lit=False)
        for (ya, xa), (yb, xb) in zip(profil, profil[1:]):
            xa, xb, i = g * xa, g * xb, g * .03
            s.quad((xb, yb, -.27), (xb, yb, .29), (xa, ya, .29), (xa, ya, -.27), BLANC, amb=.85)
            s.quad((xb - i, yb, .29), (xb, yb, .29), (xa, ya, .29), (xa - i, ya, .29), BLANC, amb=.85)


def en_rayon(s, nom):
    if nom == "supernintendo": supernintendo(s, (0, .58, -3.4), .98); cartouche(s, (0, .145, -2.9), .15, .22, '#8c8c98')
    elif nom == "switch": portable(s, (0, .47, -3.2), .66, ('#22b4dc', '#f04a3c'), False); cartouche(s, (0, .145, -2.9), .085, .24, '#3a3a48')
    elif nom == "steamdeck": portable(s, (0, .47, -3.2), .68, ('#2e2e3c', '#2e2e3c'), True); fleche(s, (0, .145, -2.9))
    elif nom == "xbox": xbox(s, (-.10, .14, -3.2), 1.); disque(s, (.13, .145, -2.9))
    else: ps5(s, (-.12, .14, -3.2), .80); fleche(s, (.15, .145, -2.9))


def puce(s, o, l, h, k):
    """La mémoire interne : une carte et sa puce, où tombe le jeu téléchargé."""
    s.repere(o, -.15); s.boite(-l, l, 0, h, -.02, .02, VERT_F, face=CARTE, amb=.95)
    fleche(s, (o[0], o[1] + h - .02 + .075 * (3 - k), o[2]), .75, socle=False, ry=-.15)


def ouverte(s, nom, k):
    """k : l'image de l'animation, de 0 à 3."""
    if nom in ("supernintendo", "switch"):                    # la cartouche descend dans la fente
        gros = nom == "supernintendo"; l, h = (.15, .24) if gros else (.075, .20)
        y = .075 * (3 - k)
        if gros: cartouche(s, (-.21, .43 + y, -3.25), l, h, '#8c8c98', ry=.12); supernintendo(s, (-.21, .28, -3.2), .98, jeu=False)
        else: cartouche(s, (-.12, .66 + y, -3.25), l, h, '#3a3a48', ry=.15); portable(s, (-.22, .22, -3.2), .75, ('#22b4dc', '#f04a3c'), False)
        cartouche(s, (.34, .34, -3.0), .16 if gros else .12, .36, '#8c8c98' if gros else '#3a3a48', ry=-.2, face=CARTE)  # la même, ouverte : on voit la puce
    elif nom == "xbox":                                       # le disque tourne au-dessus du laser
        xbox(s, (-.30, .24, -3.2), .98)
        disque(s, (.24, .34, -3.0), .24, k * math.pi / 2 + .3, -.2)
        s.repere((.24, .22, -2.98), -.2); s.boite(-.10, .10, 0, .05, -.04, .06, NOIR); s.boite(.05, .08, .05, .08, .02, .05, GRIS)
        rouge = Textures(9).bruit('#ff4a3a', 10); s.quad((.055, .28, .06), (.075, .28, .06), (.078, .07, .06), (.052, .07, .06), rouge, lit=False)
    elif nom == "ps5": ps5(s, (-.28, .24, -3.2), .74); puce(s, (.27, .30, -3.0), .19, .30, k)
    else: portable(s, (-.22, .30, -3.2), .70, ('#2e2e3c', '#2e2e3c'), True); puce(s, (.32, .30, -3.0), .15, .27, k)


# ---------- Le service après-vente : l'objet en bon état, ou en panne ----------
def contacts(sales, fond='#8c8c98', teinte='#ffd23f'):
    """Le devant d'une cartouche, avec de grands contacts dorés en bas."""
    c = Textures(4).bruit(fond, 5)
    c[5:19, 4:28] = hexa(teinte); c[9:15, 9:23] = hexa('#d8402f')
    c[22:32, 3:29] = hexa('#2f7a44')
    for x in range(4, 28, 4): c[23:32, x:x + 3] = hexa('#f0c83a')
    if sales:
        tache = Textures(8).bruit('#4a3a26', 12)
        for x, y, r in ((7, 27, 4.4), (14, 30, 3.6), (19, 25, 3.2), (25, 28, 4)):
            m = ((xx - x) ** 2 + (yy - y) ** 2 < r * r) & (yy > 21) & (xx > 2) & (xx < 29); c[m] = tache[m]
    return c


def rangement(plein, abime=False):
    """L'écran de stockage : une case par jeu, et la jauge de la mémoire interne. abime : un des jeux est illisible."""
    e = NOIR.copy(); e[2:30, 2:30] = hexa('#1c2440')
    jeux = ('#f04a3c', '#22b4dc', '#ffd23f', '#5a9a40', '#e4a8d8', '#8c4fc4', '#f2cf9c', '#4a7ac8', '#f08a3c', '#9ad0f0', '#d8402f', '#3cb45a')
    for i, c in enumerate(jeux):
        x, y = 3 + 7 * (i % 4), 4 + 6 * (i // 4)
        e[y:y + 5, x:x + 5] = hexa(c) if plein or i < 7 else hexa('#343e62')
    if abime:                                                 # la case du 6e jeu : des morceaux mélangés et un point d'exclamation
        case = e[9:16, 9:16]; case[:] = hexa('#ff3020'); case[1:6, 1:6] = hexa('#0c0c14')
        case[1:4, 3:4] = case[5:6, 3:4] = hexa('#ffd23f'); case[2, 1] = case[4, 5] = hexa('#8c4fc4'); case[4, 1] = case[1, 5] = hexa('#22b4dc')
    e[23:28, 3:29] = hexa('#f4f4fa'); e[24:27, 4:28] = hexa('#343e62')
    e[24:27, 4:28 if plein else 18] = hexa('#f04a3c' if plein else '#3cb45a')
    return e


def a_reparer(s, nom, panne, ecran=None):
    if nom == "cartouche-grise": s.repere((0, .14, -3.0), 0); s.boite(-.33, .33, 0, .68, -.03, .03, Textures(4).bruit('#8c8c98', 5), face=contacts(panne), amb=.9)
    elif nom == "cartouche-noire": s.repere((0, .14, -3.0), 0); s.boite(-.24, .24, 0, .68, -.03, .03, Textures(4).bruit('#3a3a48', 5), face=contacts(panne, '#3a3a48', '#f2cf9c'), amb=.9)
    elif nom.startswith("disque"): disque(s, (0, .13, -3.0), .345, {"bas": .3, "haut": 2.1, "confiture": 1.2}[nom[7:]], 0, raye=nom[7:] if panne else None)
    elif nom == "memoire-abimee": portable(s, (0, .06, -3.0), 1.02, ('#2e2e3c', '#2e2e3c'), True, ry=0, ecran=rangement(False, abime=panne))
    elif nom == "memoire-internet": portable(s, (-.27, .22, -3.0), .62, ('#2e2e3c', '#2e2e3c'), True, ry=0, ecran=ecran)
    elif nom == "memoire-portable": portable(s, (0, .06, -3.0), 1.02, ('#2e2e3c', '#2e2e3c'), True, ry=0, ecran=rangement(panne))
    else:                                                     # la console de salon, à côté de son téléviseur
        s.repere((-.17, .14, -3.0), 0)
        s.boite(-.36, .36, .13, .66, -.03, .03, NOIR, face=rangement(panne), amb=.9); s.boite(-.05, .05, .03, .13, -.02, .02, GRIS); s.boite(-.20, .20, 0, .03, -.06, .06, GRIS)
        ps5(s, (.34, .15, -3.0), .52, ry=-.4)
