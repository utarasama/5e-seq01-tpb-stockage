"""Le vendeur (le héros du diaporama, sans aucun changement) et les clients."""
import numpy as np
from moteur import Textures, hexa

# ---------- Le vendeur : mêmes pièces, mêmes textures et même graine que le niveau 2 ----------
_t = Textures(3)
SKIN = _t.bruit('#eeb080', 5); SHIRT = _t.bruit('#3a80d0', 7); PANT = _t.bruit('#50507c', 7)
BOOT = _t.bruit('#6b4426', 14); CAP = _t.bruit('#e8b41c', 14); GLOVE = _t.bruit('#e6e0d0', 10)
SHIRT[14:18] = hexa('#e8e2d0'); PANT[0:4] = hexa('#5b3a1e'); PANT[0:4, 14:18] = hexa('#e8c23a')
FACE = SKIN.copy()


def _fr(t, y0, y1, x0, x1, c): t[y0:y1, x0:x1] = hexa(c)


_fr(FACE, 0, 9, 0, 32, '#6b4020'); _fr(FACE, 9, 20, 0, 9, '#6b4020'); _fr(FACE, 9, 20, 23, 32, '#6b4020')
for _x in (12, 17):
    _fr(FACE, 13, 18, _x, _x + 3, '#ffffff'); _fr(FACE, 14, 18, _x + 1, _x + 3, '#1c2440'); _fr(FACE, 11, 12, _x, _x + 3, '#6b4020')
_fr(FACE, 23, 24, 13, 19, '#b05038')


def nez(s, tex, amb=.78):
    a, b, c, d = (-.045, 1.58, .21), (.045, 1.58, .21), (0, 1.60, .32), (0, 1.66, .20)
    s.tri((a, b, c), ((0, 0), (1, 0), (.5, 1)), tex, amb=amb)
    s.tri((a, d, c), ((0, 0), (1, 0), (.5, 1)), tex, amb=amb)
    s.tri((b, d, c), ((0, 0), (1, 0), (.5, 1)), tex, amb=amb)


def chaussure(s, x, y, z, t, tex):
    a = [(x - .08, y + .13, z - .09), (x + .08, y + .13, z - .09), (x + .08, y + .11, z + .06), (x - .08, y + .11, z + .06)]
    b = [(x - .10, y, z - .11), (x + .10, y, z - .11), (x + .11, y + t, z + .25), (x - .11, y + t, z + .25)]
    s.quad(*a, tex)
    for i in range(4): s.quad(a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i], tex)


FACE_CLIN = FACE.copy(); FACE_CLIN[13:18, 12:15] = FACE_CLIN[13:18, 17:20] = SKIN[13:18, 12:15]
_fr(FACE_CLIN, 16, 17, 12, 15, '#1c2440'); _fr(FACE_CLIN, 16, 17, 17, 20, '#1c2440')


def vendeur(s, pose="repos"):
    """Le héros ne change jamais. Seules ses paupières ("clin") et son bras ("salut1", "salut2") bougent."""
    s.loft([(1.32, .17, .13, 0, 0), (1.22, .30, .17, 0, .01), (.98, .22, .17, 0, .03), (.74, .19, .14, 0, 0)], 6, SHIRT)
    s.loft([(.78, .20, .15, 0, 0), (.64, .21, .16, 0, 0)], 6, PANT)
    if pose.startswith("salut"):
        d = .05 if pose == "salut1" else -.07
        s.membre((-.29, 1.22, 0), (-.46, 1.34, .02), .095, .07, SHIRT); s.membre((-.45, 1.32, .02), (-.36 - d, 1.60, .06), .06, .05, SKIN)
        s.membre((-.36 - d, 1.56, .06), (-.35 - d * 1.4, 1.76, .07), .07, .09, GLOVE)
    else:
        s.membre((-.29, 1.22, 0), (-.45, .98, .10), .095, .07, SHIRT); s.membre((-.45, 1.0, .10), (-.40, .86, .36), .06, .05, SKIN)
        s.membre((-.40, .88, .34), (-.37, .86, .50), .09, .07, GLOVE)
    s.membre((.29, 1.22, 0), (.45, .98, -.12), .095, .07, SHIRT); s.membre((.45, 1.0, -.12), (.44, .80, .10), .06, .05, SKIN)
    s.membre((.44, .82, .08), (.43, .70, .20), .09, .07, GLOVE)
    s.loft([(1.42, .07, .07, 0, 0), (1.28, .08, .08, 0, 0)], 5, SKIN, amb=.78)
    s.loft([(1.86, .13, .14, 0, -.01), (1.76, .21, .21, 0, 0), (1.60, .21, .22, 0, .01), (1.46, .17, .18, 0, .02), (1.38, .08, .10, 0, .05)], 8, FACE_CLIN if pose == "clin" else FACE, amb=.78)
    nez(s, SKIN)
    s.loft([(1.97, .10, .11, 0, -.03), (1.90, .20, .21, 0, -.01), (1.755, .235, .24, 0, 0)], 7, CAP)
    s.quad((-.19, 1.775, .15), (.19, 1.775, .15), (.13, 1.725, .46), (-.13, 1.725, .46), CAP)


# ---------- Les clients ----------
# taille : 1 = adulte. coiffure : boucles, court, bol, long, couettes, chignon, queue, carre ou chauve. Pour ajouter un client, ajouter une ligne ici.
CLIENTS = {
    "ado": dict(taille=.93, peau='#a8683c', cheveux='#2a1c1c', haut='#8c4fc4', bande='#ffd23f', bas='#38507c', pieds='#e8e2d0', coiffure="boucles", graine=11),
    "papi": dict(taille=.98, peau='#eebc98', cheveux='#b4b4c0', haut='#3f8a5a', bande='#e8e2d0', bas='#7a6248', pieds='#4a3020', coiffure="court", lunettes=True, moustache=True, large=1.18, graine=12),
    "enfant": dict(taille=.74, peau='#f2c49c', cheveux='#c8622a', haut='#f08a24', bande='#ffffff', bas='#3a6ea8', pieds='#d8402f', coiffure="bol", tete=1.28, graine=13),
    "maman": dict(taille=1.0, peau='#d89a6c', cheveux='#5a2c1c', haut='#d84a6a', bande='#d84a6a', bas='#30304c', pieds='#22223b', coiffure="long", graine=14),
    "etudiant": dict(taille=1.03, peau='#e4ac80', cheveux='#22222c', haut='#2f9a9a', bande='#22223b', bas='#4a4a5c', pieds='#e8e2d0', coiffure="court", barbe=True, graine=15),
    "fille": dict(taille=.70, peau='#7c4a2c', cheveux='#1c1418', haut='#f0c42c', bande='#d84a8a', bas='#8c4fc4', pieds='#ffffff', coiffure="couettes", tete=1.30, graine=16),
    "mamie": dict(taille=.90, peau='#f0c8a8', cheveux='#d4d4dc', haut='#6a5ab4', bande='#c8b8f0', bas='#5a4a5c', pieds='#4a3020', coiffure="chignon", lunettes=True, large=1.12, graine=17),
    "copain": dict(taille=.76, peau='#c88a5c', cheveux='#241a18', haut='#2f76b5', bande='#ffffff', bas='#6a6a78', pieds='#f0c42c', coiffure="court", tete=1.26, graine=18),
    "facteur": dict(taille=1.02, peau='#8a5434', cheveux='#1c1614', haut='#f0b428', bande='#2f4a8c', bas='#2f4a8c', pieds='#22223b', coiffure="court", moustache=True, graine=19),
    "voisin": dict(taille=.99, peau='#f0bc98', cheveux='#8a5a34', haut='#a83a34', bande='#e8d8b0', bas='#4a5a44', pieds='#4a3020', coiffure="chauve", barbe=True, large=1.2, graine=20),
    "soeur": dict(taille=.88, peau='#f0c4a0', cheveux='#e8b84c', haut='#5ac4b4', bande='#ffffff', bas='#4a6aa8', pieds='#d84a8a', coiffure="queue", graine=21),
    "dame": dict(taille=.96, peau='#e8b890', cheveux='#22222c', haut='#e07a3c', bande='#f4e4c0', bas='#5a3a3c', pieds='#22223b', coiffure="carre", graine=22),
    "garagiste": dict(taille=1.05, peau='#c08458', cheveux='#2a1c18', haut='#3a5a8c', bande='#c8ccd4', bas='#3a5a8c', pieds='#3a2a20', coiffure="chauve", moustache=True, large=1.12, graine=23),
    "cousine": dict(taille=.97, peau='#6a3c24', cheveux='#141014', haut='#e84a4a', bande='#ffd23f', bas='#22223b', pieds='#e8e2d0', coiffure="long", graine=24),
    "grandpere": dict(taille=.95, peau='#a86c44', cheveux='#d4d4dc', haut='#7a5a3c', bande='#d8c8a0', bas='#3a3a48', pieds='#22223b', coiffure="court", barbe=True, lunettes=True, graine=25),
    "routarde": dict(taille=.99, peau='#eab48c', cheveux='#a84a24', haut='#5a7a3c', bande='#c8b878', bas='#8a7050', pieds='#5a3a24', coiffure="couettes", graine=26),
    "monteur": dict(taille=1.0, peau='#f0c8a4', cheveux='#c89a4c', haut='#30303c', bande='#8c4fc4', bas='#5a5a6c', pieds='#e8e2d0', coiffure="bol", lunettes=True, graine=27),
    "tata": dict(taille=.94, peau='#d8a070', cheveux='#7a2c4c', haut='#3cb4b4', bande='#ffd23f', bas='#6a3a7c', pieds='#ffffff', coiffure="chignon", large=1.1, graine=28),
    "lyceen": dict(taille=1.0, peau='#8c5a38', cheveux='#1c1614', haut='#f4f0e4', bande='#d8402f', bas='#2f4a7c', pieds='#d8402f', coiffure="boucles", graine=29),
    "jumelle": dict(taille=.80, peau='#f4cca8', cheveux='#6a3a20', haut='#b45ad0', bande='#ffffff', bas='#30406c', pieds='#5ac4b4', coiffure="carre", tete=1.2, graine=30),
}


def visage(peau, c, humeur, clin):
    f = peau.copy()
    ch, noir, blanc = c['cheveux'], '#1c2440', '#ffffff'
    if c.get('barbe'): _fr(f, 20, 32, 8, 24, ch); _fr(f, 22, 26, 12, 20, c['peau'])
    if c['coiffure'] != "chauve": _fr(f, 0, 7, 0, 32, ch)
    _fr(f, 7, 21, 0, 8, ch); _fr(f, 7, 21, 24, 32, ch)
    sourcil = '#70707e' if c['cheveux'] in ('#b4b4c0', '#d4d4dc') else ch
    for x, sens in ((11, 1), (18, -1)):
        if humeur == "content":                      # yeux plissés en arc
            _fr(f, 14, 15, x, x + 3, noir); _fr(f, 15, 17, x - 1, x, noir); _fr(f, 15, 17, x + 3, x + 4, noir)
            _fr(f, 10, 11, x - 1, x + 4, sourcil)
        else:
            if clin: _fr(f, 16, 17, x, x + 3, noir)
            else:
                _fr(f, 13, 18, x, x + 3, blanc)
                _fr(f, 14, 18, x + (0 if sens < 0 else 1), x + (2 if sens < 0 else 3), noir)
            if humeur == "fache":                    # sourcils en V
                for i in range(5):
                    k = i if sens > 0 else 4 - i
                    _fr(f, 10 + k, 12 + k, x - 1 + i, x + i, sourcil)
            else: _fr(f, 11, 12, x, x + 3, sourcil)
    if c.get('lunettes'):
        fer = '#b0782c'
        for x in (10, 17):
            _fr(f, 12, 13, x, x + 5, fer); _fr(f, 18, 19, x, x + 5, fer)
            _fr(f, 12, 19, x, x + 1, fer); _fr(f, 12, 19, x + 4, x + 5, fer)
        _fr(f, 14, 15, 15, 17, fer)
        if humeur == "fache":
            for i in range(5): _fr(f, 8 + i, 10 + i, 10 + i, 11 + i, sourcil); _fr(f, 8 + i, 10 + i, 21 - i, 22 - i, sourcil)
    b = 24 if c.get('moustache') else 23
    if humeur == "content":
        _fr(f, b, b + 1, 12, 20, '#7c2a24'); _fr(f, b, b + 1, 13, 19, blanc); _fr(f, b + 1, b + 3, 13, 19, '#7c2a24')
        _fr(f, 20, 22, 10, 12, '#e8806c'); _fr(f, 20, 22, 20, 22, '#e8806c')
    elif humeur == "fache":
        _fr(f, b, b + 1, 13, 19, '#7c2a24'); _fr(f, b + 1, b + 3, 12, 13, '#7c2a24'); _fr(f, b + 1, b + 3, 19, 20, '#7c2a24')
    else: _fr(f, b, b + 1, 13, 19, '#a04838')
    if c.get('moustache'): _fr(f, 21, 23, 11, 21, ch); _fr(f, 23, 24, 11, 13, ch); _fr(f, 23, 24, 19, 21, ch)
    return f


def client(s, nom, humeur="neutre", clin=False, geste=False):
    """geste : le pied levé s'il est fâché, les bras plus hauts s'il est content."""
    c, t = CLIENTS[nom], Textures(CLIENTS[nom]['graine'])
    peau, haut, bas = t.bruit(c['peau'], 5), t.bruit(c['haut'], 8), t.bruit(c['bas'], 7)
    pieds, chev = t.bruit(c['pieds'], 10), t.bruit(c['cheveux'], 16)
    haut[13:18] = hexa(c['bande'])
    if nom == "enfant": haut[4:8] = haut[22:26] = hexa(c['bande'])
    if nom == "papi": haut[:, 14:18] = hexa('#f0ead8')
    L = c.get('large', 1.)
    o, ry, k = s.o, s.ry, s.k
    s.repere(o, ry, k * c['taille'])
    s.loft([(1.32, .16, .13, 0, 0), (1.22, .28 * L, .17 * L, 0, .01), (.98, .22 * L, .18 * L, 0, .03), (.70, .21 * L, .16 * L, 0, 0)], 6, haut)
    s.loft([(.74, .20 * L, .15 * L, 0, 0), (.62, .21 * L, .16, 0, 0)], 6, bas)
    for x in (-.12, .12):
        h = .09 if geste and humeur == "fache" and x > 0 else 0  # il tape du pied
        s.membre((x, .68, 0), (x * 1.1, .38 + h, .04 + 2 * h), .115, .09, bas); s.membre((x * 1.1, .40 + h, .04 + 2 * h), (x * 1.15, .10 + h * .5, h), .09, .075, bas)
        chaussure(s, x * 1.2, 0, h, h * 1.2, pieds)
    # Les bras changent avec l'humeur : levés, sur les hanches ou le long du corps.
    for g in (-1, 1):
        e = .27 * L * g
        if humeur == "content": coude, main = (.50 * g * L, 1.30 - .08 * geste, .06), (.56 * g * L, 1.62 - .12 * geste, .12)
        elif humeur == "fache": coude, main = (.52 * g * L, .98, -.02), (.27 * g * L, .78, .14)
        else: coude, main = (.38 * g * L, .96, .02), (.35 * g * L, .72, .16)
        a, m = np.array(coude), np.array(main)
        s.membre((e, 1.21, 0), a, .09, .07, haut); s.membre(a, a + (m - a) * .85, .07, .055, haut if nom in ("papi", "maman") else peau)
        s.membre(a + (m - a) * .8, m + (m - a) * .12, .065, .055, peau)
    # Tête : on l'agrandit pour les enfants, autour du cou.
    T = c.get('tete', 1.)
    s.repere(np.array(o) + [0, 1.34 * k * c['taille'] * (1 - T), 0], ry, k * c['taille'] * T)
    s.loft([(1.44, .07, .07, 0, 0), (1.26, .08, .08, 0, 0)], 5, peau, amb=.78)
    s.loft([(1.86, .13, .14, 0, -.01), (1.76, .21, .21, 0, 0), (1.60, .21, .22, 0, .01), (1.46, .17, .18, 0, .02), (1.38, .08, .10, 0, .05)], 8, visage(peau, c, humeur, clin), amb=.78)
    nez(s, peau)
    coif = c['coiffure']
    if coif in ("couettes", "chignon"):
        s.loft([(1.95, .11, .12, 0, -.03), (1.87, .22, .22, 0, -.02), (1.74, .24, .20, 0, -.05)], 8, chev)
        boules = ((.32, 1.80, -.04, .15), (-.32, 1.80, -.04, .15)) if coif == "couettes" else ((0, 2.0, -.06, .13),)
        for x, y, z, r in boules: s.loft([(y + r, r * .4, r * .4, x, z), (y + r * .4, r, r, x, z), (y - r * .4, r, r, x, z), (y - r, r * .4, r * .4, x, z)], 6, chev)
    elif coif == "court":
        s.loft([(1.92, .12, .13, 0, -.03), (1.84, .21, .21, 0, -.03), (1.70, .225, .20, 0, -.06)], 8, chev)
    elif coif == "chauve": pass
    elif coif == "queue":
        s.loft([(1.95, .11, .12, 0, -.03), (1.87, .22, .22, 0, -.02), (1.74, .24, .20, 0, -.05)], 8, chev)
        s.loft([(1.95, .05, .05, .20, -.16), (1.86, .11, .10, .27, -.18), (1.60, .09, .08, .31, -.16), (1.42, .03, .03, .30, -.12)], 6, chev)
    elif coif == "carre":
        s.loft([(1.95, .11, .12, 0, -.01), (1.87, .22, .23, 0, 0), (1.755, .25, .245, 0, 0)], 8, chev)
        for g in (-1, 1): s.loft([(1.80, .07, .17, .19 * g, -.03), (1.60, .085, .17, .225 * g, -.02), (1.42, .09, .16, .24 * g, .0)], 6, chev)
        s.loft([(1.80, .2, .10, 0, -.14), (1.42, .2, .09, 0, -.15)], 6, chev)
    elif coif == "bol":
        s.loft([(1.95, .11, .12, 0, -.01), (1.87, .22, .23, 0, 0), (1.745, .25, .25, 0, 0)], 8, chev)
        s.loft([(1.76, .245, .17, 0, -.09), (1.52, .23, .15, 0, -.10)], 8, chev)
    elif coif == "boucles":
        for x, y, z, r in ((0, 1.93, -.02, .17), (.17, 1.86, .0, .15), (-.17, 1.86, .0, .15), (.25, 1.70, -.06, .14), (-.25, 1.70, -.06, .14), (.24, 1.54, -.09, .12), (-.24, 1.54, -.09, .12), (0, 1.72, -.18, .2)):
            s.loft([(y + r, r * .4, r * .4, x, z), (y + r * .4, r, r, x, z), (y - r * .4, r, r, x, z), (y - r, r * .4, r * .4, x, z)], 6, chev)
    else:
        s.loft([(1.95, .11, .12, 0, -.03), (1.87, .22, .22, 0, -.02), (1.76, .245, .235, 0, -.015)], 8, chev)
        for g in (-1, 1): s.loft([(1.80, .06, .15, .20 * g, -.02), (1.50, .075, .13, .235 * g, -.03), (1.16, .05, .08, .22 * g, .0)], 5, chev)
        s.loft([(1.80, .2, .10, 0, -.14), (1.18, .2, .07, 0, -.17)], 6, chev)
    s.repere(o, ry, k)
