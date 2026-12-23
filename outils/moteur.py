"""Petit moteur de rendu façon console 3D de 1995 : textures 32 x 32 non corrigées,
sommets arrondis au pixel, couleurs sur 15 bits tramées. Repris du niveau 2 du diaporama."""
import math
import numpy as np
from PIL import Image

LUM = np.array([-.45, .75, .55]); LUM /= np.linalg.norm(LUM)
TRAME = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16 - .5
hexa = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], float)


class Camera:
    def __init__(self, l, h, focale, cx, horizon, hauteur):
        self.l, self.h, self.f, self.cx, self.hz, self.y = l, h, focale, cx, horizon, hauteur


class Scene:
    """Une liste de triangles, placés dans un repère local (échelle, rotation, origine)."""
    def __init__(self, cam):
        self.cam, self.tris = cam, []
        self.souffle = 0.  # inspiration : le buste gonfle et tout ce qui est au-dessus monte
        self.repere()

    def repere(self, o=(0, 0, 0), ry=0., k=1.):
        self.o, self.ry, self.k = np.array(o, float), ry, k

    def w(self, p):
        x, y, z = p
        if self.souffle:
            g = 1 + 1.6 * self.souffle * max(0, 1 - abs(y - 1.1) / .3)
            x, z = x * g, z * g; y += self.souffle / self.k * min(1, max(0, (y - .75) / .35))
        c, s = math.cos(self.ry), math.sin(self.ry)
        return np.array([x * c + z * s, y, -x * s + z * c]) * self.k + self.o

    def tri(self, p, uv, tex, al=None, lit=True, amb=.42):
        p = np.array([self.w(q) for q in p])
        n = np.cross(p[1] - p[0], p[2] - p[0]); n /= np.linalg.norm(n) + 1e-9
        if n @ (np.array([0, self.cam.y, 0]) - p.mean(0)) < 0: n = -n
        ombre = amb + (1.2 - amb) * max(0, n @ LUM) ** 1.3 if lit else 1.
        self.tris.append((p, np.array(uv, float), tex, al, ombre))

    def quad(self, a, b, c, d, tex, uv=((0, 0), (1, 0), (1, 1), (0, 1)), **k):
        self.tri((a, b, c), uv[:3], tex, **k)
        self.tri((a, c, d), (uv[0], uv[2], uv[3]), tex, **k)

    def boite(self, x0, x1, y0, y1, z0, z1, tex, dessus=None, face=None, **k):
        """z1 est la face avant (la plus proche de la caméra)."""
        f = lambda *p: [(x0 if a < 0 else x1, y0 if b < 0 else y1, z0 if c < 0 else z1) for a, b, c in p]
        self.quad(*f((-1, 1, 1), (1, 1, 1), (1, -1, 1), (-1, -1, 1)), tex if face is None else face, **k)
        self.quad(*f((-1, 1, -1), (-1, 1, 1), (-1, -1, 1), (-1, -1, -1)), tex, **k)
        self.quad(*f((1, 1, 1), (1, 1, -1), (1, -1, -1), (1, -1, 1)), tex, **k)
        self.quad(*f((-1, 1, -1), (1, 1, -1), (1, 1, 1), (-1, 1, 1)), tex if dessus is None else dessus, **k)
        self.quad(*f((-1, -1, -1), (1, -1, -1), (1, -1, 1), (-1, -1, 1)), tex, **k)

    def loft(self, anneaux, n, tex, ph=.5, **k):
        """Un volume tourné : anneaux = (y, rayon x, rayon z, centre x, centre z)."""
        P = [[(cx + rx * math.sin(2 * math.pi * ((i + ph) / n - .5)), y, cz + rz * math.cos(2 * math.pi * ((i + ph) / n - .5)))
              for i in range(n + 1)] for y, rx, rz, cx, cz in anneaux]
        m = len(anneaux) - 1
        for j in range(m):
            for i in range(n):
                u0, u1 = (i + ph) / n, (i + 1 + ph) / n
                self.quad(P[j][i], P[j][i + 1], P[j + 1][i + 1], P[j + 1][i], tex,
                          ((u0, j / m), (u1, j / m), (u1, (j + 1) / m), (u0, (j + 1) / m)), **k)
        for r, v in ((0, 0), (m, .99)):
            c = np.mean(P[r][:-1], 0)
            for i in range(n): self.tri((c, P[r][i], P[r][i + 1]), ((.5, v), (i / n, v), ((i + 1) / n, v)), tex, **k)

    def membre(self, a, b, ra, rb, tex, n=5):
        a, b = np.array(a, float), np.array(b, float)
        d = (b - a) / np.linalg.norm(b - a)
        s = np.cross(d, [0, 0, 1.]); s /= np.linalg.norm(s); t = np.cross(d, s)
        q = lambda c, r, i: c + r * (s * math.cos(2 * math.pi * i / n) + t * math.sin(2 * math.pi * i / n))
        for i in range(n):
            self.quad(q(a, ra, i), q(a, ra, i + 1), q(b, rb, i + 1), q(b, rb, i), tex, ((i / n, 0), ((i + 1) / n, 0), ((i + 1) / n, 1), (i / n, 1)))
            self.tri((b, q(b, rb, i), q(b, rb, i + 1)), ((.5, .5), (0, 1), (1, 1)), tex)

    def rendre(self, fond=None):
        """Renvoie une image RGBA. Sans fond, ce qui est vide reste transparent."""
        cam, W, H = self.cam, self.cam.l, self.cam.h
        img = np.zeros((H, W, 3)) if fond is None else fond.astype(float).copy()
        plein = np.zeros((H, W), bool) if fond is None else np.ones((H, W), bool)
        zb = np.full((H, W), 1e9)
        for p, uv, tex, al, ombre in self.tris:
            pts = couper(p, uv)
            for k in range(1, len(pts) - 1):
                P = [pts[0], pts[k], pts[k + 1]]
                (x0, y0, z0), (x1, y1, z1), (x2, y2, z2) = [
                    (round(cam.cx + cam.f * v[0] / -v[2]), round(cam.hz - cam.f * (v[1] - cam.y) / -v[2]), -v[2]) for v, _ in P]
                D = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0)
                if D == 0: continue
                xa, xb = max(0, min(x0, x1, x2)), min(W - 1, max(x0, x1, x2))
                ya, yb = max(0, min(y0, y1, y2)), min(H - 1, max(y0, y1, y2))
                if xa > xb or ya > yb: continue
                Y, X = np.mgrid[ya:yb + 1, xa:xb + 1]
                w1 = ((X - x0) * (y2 - y0) - (x2 - x0) * (Y - y0)) / D
                w2 = ((x1 - x0) * (Y - y0) - (X - x0) * (y1 - y0)) / D
                w0 = 1 - w1 - w2
                z = w0 * z0 + w1 * z1 + w2 * z2
                U, V = (w0 * P[0][1][i] + w1 * P[1][1][i] + w2 * P[2][1][i] for i in (0, 1))
                h, l = tex.shape[:2]
                ui = np.floor(U * (l - .01)).astype(int) % l
                vi = np.clip(V * (h - .01), 0, h - 1).astype(int)
                m = (w0 >= 0) & (w1 >= 0) & (w2 >= 0) & (z < zb[ya:yb + 1, xa:xb + 1])
                if al is not None: m &= al[vi, ui]
                img[ya:yb + 1, xa:xb + 1][m] = (tex[vi, ui] * ombre * np.array([1.06, 1, .96]))[m]
                zb[ya:yb + 1, xa:xb + 1][m] = z[m]
                plein[ya:yb + 1, xa:xb + 1][m] = True
        t = np.tile(TRAME, (H // 4 + 1, W // 4 + 1))[:H, :W, None]
        img = np.clip(img + t * 8, 0, 255) // 8 * 8 + 4
        return Image.fromarray(np.dstack([img, plein * 255]).astype(np.uint8), "RGBA")


def couper(p, uv, pres=.6):
    """Coupe un triangle au plan le plus proche de la caméra."""
    out, n = [], len(p)
    for i in range(n):
        a, b, ua, ub = p[i], p[(i + 1) % n], uv[i], uv[(i + 1) % n]
        da, db = -a[2] - pres, -b[2] - pres
        if da >= 0: out.append((a, ua))
        if da * db < 0:
            t = da / (da - db)
            out.append((a + (b - a) * t, ua + (ub - ua) * t))
    return out


class Textures:
    def __init__(self, graine): self.rng = np.random.default_rng(graine)

    def bruit(self, c, amp=22, n=32, pas=2):
        g = np.repeat(np.repeat(self.rng.normal(0, amp, (n // pas, n // pas)), pas, 0), pas, 1)
        return np.clip(hexa(c)[None, None] + g[..., None], 0, 255)
