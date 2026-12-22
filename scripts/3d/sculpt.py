"""Sculpts the 3D hero's anatomy (brain, cerebellum, brainstem, three vertebra types) as original meshes.

Everything is modelled as signed distance fields (units: cm; x = left/right, y = up, z = front), turned into
meshes with marching cubes, simplified, and shaded with soft occlusion baked per vertex.
Usage: python3 sculpt.py OUT_DIR PART   (PART: brain | cerebellum | stem | cervical | thoracic | lumbar)
Needs numpy, scipy, scikit-image, fast-simplification.
"""
import sys
import numpy as np
from scipy import ndimage as ndi
from skimage.measure import marching_cubes
import fast_simplification

def grid(lo, hi, h):
    ax = [np.arange(a, b + h, h, dtype=np.float32) for a, b in zip(lo, hi)]
    return np.meshgrid(*ax, indexing='ij'), np.array(lo, np.float32)

smin = lambda a, b, k: np.minimum(a, b) - np.maximum(k - np.abs(a - b), 0) ** 2 / (4 * k)
smax = lambda a, b, k: -smin(-a, -b, k)

def ellipsoid(P, c, r):
    q = [(p - ci) / ri for p, ci, ri in zip(P, c, r)]
    k0 = np.sqrt(sum(v * v for v in q)) + 1e-6
    k1 = np.sqrt(sum((v / ri) ** 2 for v, ri in zip(q, r))) + 1e-6
    return k0 * (k0 - 1) / k1

def capsule(P, a, b, ra, rb, flat=(1, 1, 1)):
    """Tapered capsule; `flat` squashes an axis (values > 1 make it thinner that way)."""
    a, b = np.array(a, np.float32), np.array(b, np.float32); d = b - a
    t = np.clip(sum((p - ai) * di for p, ai, di in zip(P, a, d)) / (d @ d), 0, 1)
    return np.sqrt(sum(((p - ai - t * di) * f) ** 2 for p, ai, di, f in zip(P, a, d, flat))) - (ra + (rb - ra) * t)

def mesh(phi, lo, h, tris, ao=(0.25, 0.8), ao_gain=1.0):
    v, f, _, _ = marching_cubes(phi, 0.0)
    v2, f2 = fast_simplification.simplify(v.astype(np.float32), f.astype(np.int32), target_count=min(tris, len(f)), agg=4)
    if len(f2) > tris * 1.15:
        v2, f2 = fast_simplification.simplify(v2, f2, target_count=tris, agg=7)
    g = [ndi.map_coordinates(d, v2.T, order=1, mode='nearest') for d in np.gradient(ndi.gaussian_filter(phi, 0.7))]
    n = np.stack(g, 1); n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9
    occ = (phi < 0).astype(np.float32); shade = np.ones(len(v2), np.float32)
    for s in ao:                                   # how enclosed each point is, at two scales
        b = ndi.gaussian_filter(occ, s / h, truncate=2.5)
        o = ndi.map_coordinates(b, (v2 + n * s * 0.9 / h).T, order=1, mode='constant')
        shade *= 1 - np.clip(o * 2.1 * ao_gain, 0, 0.82)
    # keep triangle winding facing outwards
    c = np.cross(v2[f2[:, 1]] - v2[f2[:, 0]], v2[f2[:, 2]] - v2[f2[:, 0]])
    if (c * n[f2[:, 0]]).sum() < 0: f2 = f2[:, ::-1]
    return v2 * h + lo, n, shade, f2

def brain():
    h = 0.115
    P, lo = grid((-8.2, -6.4, -9.8), (8.2, 6.8, 9.8), h)
    x, y, z = P; ax = np.abs(x)
    Q = (ax, y, z)
    s = ellipsoid(Q, (3.0, 0.9, -0.3), (3.7, 4.7, 7.9))
    s = smin(s, ellipsoid(Q, (2.6, 0.3, 4.6), (3.0, 3.8, 4.0)), 1.4)      # frontal lobe
    s = smin(s, ellipsoid(Q, (2.8, 0.2, -5.0), (3.2, 3.8, 3.9)), 1.4)     # parietal and occipital lobes
    s = smin(s, ellipsoid(Q, (4.3, -2.7, 1.5), (2.2, 2.0, 4.6)), 0.55)    # temporal lobe
    side = 0.07 - ax
    base = ndi.gaussian_filter(s, 1.2)
    phi0 = smax(base, side, 0.7)                                          # the fissure between the halves
    # Folds: a labyrinth pattern grown on the surface itself (closest-point method), different on each side
    band = np.abs(phi0) < 0.95; idx = np.argwhere(band); g = np.gradient(phi0, h)
    G = np.stack([d[band] for d in g], 1); G /= np.linalg.norm(G, axis=1, keepdims=True) + 1e-6
    cp = (idx - G * (phi0[band] / h)[:, None]).T
    rng = np.random.default_rng(7); w = band.astype(np.float32)
    def blur(a, q): return ndi.gaussian_filter(a, q, truncate=3)
    def folds(size, steps, seed_noise):
        """Winding pattern about `size` cm from groove to groove. Few steps and fresh noise keep it irregular."""
        u = np.zeros_like(phi0); u[band] = rng.normal(size=band.sum()).astype(np.float32)
        q1, q2 = 0.25 * size / h, 0.44 * size / h; n1, n2 = blur(w, q1) + 1e-3, blur(w, q2) + 1e-3
        for i in range(steps):
            d = blur(u, q1) / n1 - blur(u, q2) / n2
            d /= d[band].std() + 1e-6
            t = np.tanh(1.3 * d)
            u[band] = ndi.map_coordinates(t, cp, order=1, mode='nearest')
            if i < steps - 3: u[band] += seed_noise * blur(rng.normal(size=u.shape).astype(np.float32), 2.0)[band] * 12
        return blur(u * w, 0.7) / (blur(w, 0.7) + 1e-3)
    u, v = folds(0.98, 9, 0.35), folds(1.35, 7, 0.4)
    groove = np.exp(-(np.abs(u) / 0.36) ** 1.5)
    branch = np.exp(-(np.abs(v) / 0.20) ** 1.6) * np.clip(np.abs(u) * 1.6, 0, 1)      # shallower side grooves
    fade = np.clip((ax - 0.2) / 0.8, 0.25, 1) * np.clip((y + 5.0) / 1.6, 0.2, 1)
    phi = phi0 + (0.52 * groove + 0.24 * branch - 0.16 * np.abs(u)) * fade
    # the long groove that sets the temporal lobe apart, running back and up along each side
    A, B = np.array((-2.35, 6.4)), np.array((0.75, -3.0)); D = B - A
    t = np.clip(((y - A[0]) * D[0] + (z - A[1]) * D[1]) / (D @ D), 0, 1)
    wob = 0.22 * np.sin(z * 1.1)
    ds = np.sqrt((y - A[0] - t * D[0] - wob) ** 2 + (z - A[1] - t * D[1]) ** 2)
    phi = phi + (1.15 - 0.55 * t) * np.exp(-(ds / (0.42 - 0.12 * t)) ** 2) * np.clip((ax - 2.2) / 1.5, 0, 1)
    phi = ndi.gaussian_filter(phi, 0.55)
    return mesh(phi, lo, h, 46000, ao=(0.22, 0.9))

def cerebellum():
    h = 0.075
    P, lo = grid((-5.8, -7.4, -9.0), (5.8, -1.6, -1.2), h); x, y, z = P; ax = np.abs(x)
    s = ellipsoid((ax, y, z), (2.2, -4.3, -5.1), (2.9, 2.1, 2.8))
    s = smin(s, ellipsoid(P, (0, -4.2, -5.3), (1.3, 1.7, 2.3)), 0.35)
    r = np.sqrt((y + 4.1) ** 2 + ((z + 2.2) * 0.8) ** 2); a = np.arctan2(y + 4.1, -(z + 2.2) + 0.12 * ax)
    folia = np.cos(a * 40 + 0.7 * np.sin(ax * 1.5)); s = s + 0.085 * np.exp(-((folia - 1) / 0.55) ** 2)
    return mesh(s, lo, h, 9000, ao=(0.14, 0.7))

def stem():
    h = 0.09
    P, lo = grid((-2.6, -12.4, -4.4), (2.6, -1.2, 2.6), h)
    s = capsule(P, (0, -2.2, -0.4), (0, -6.4, -1.1), 1.25, 0.9)
    s = smin(s, ellipsoid(P, (0, -4.2, 0.2), (1.6, 1.4, 1.2)), 0.9)       # pons
    s = smin(s, capsule(P, (0, -6.2, -1.05), (0, -12.0, -2.1), 0.86, 0.56), 1.2)
    return mesh(s, lo, h, 2600)

def vertebra(kind):
    """Local frame: y along the spine, z to the front, origin at the centre of the vertebral body."""
    p = {  # half width, half depth, half height, canal radius, transverse length, spinous (back, down, thickness)
        'cervical': dict(w=1.05, d=0.78, t=0.52, c=0.82, tp=1.0, tpz=-0.75, sp=(1.9, 0.75), st=0.30, tr=0.28),
        'thoracic': dict(w=1.42, d=1.28, t=0.88, c=0.70, tp=1.75, tpz=-2.7, sp=(3.1, 2.2), st=0.30, tr=0.36),
        'lumbar':   dict(w=2.25, d=1.62, t=1.18, c=0.95, tp=2.35, tpz=-2.5, sp=(3.0, 0.45), st=0.34, tr=0.34),
    }[kind]
    w, d, t, c = p['w'], p['d'], p['t'], p['c']; h = 0.052 if kind == 'cervical' else 0.07 if kind == 'thoracic' else 0.085
    L = w + p['tp'] + 0.8
    P, lo = grid((-L, -t - p['sp'][1] - 1.0, -d - 2 * c - p['sp'][0] - 0.6), (L, t + 1.2, d + 0.4), h); x, y, z = P; ax = np.abs(x)
    waist = 1 - 0.13 * np.clip(1 - (y / t) ** 2, 0, 1)
    zz = z + 0.16 * d * np.exp(-(x / (0.55 * w)) ** 2) * (z < 0)          # slightly hollow at the back
    rad = (np.sqrt((x / w) ** 2 + (zz / d) ** 2) / waist - 1) * min(w, d)
    body = smax(rad, np.abs(y) - t + 0.05 * (rad / w + 0.4) , 0.26)
    S = (ax, y, z); cz = -d - 0.78 * c; px, pz = c * 1.16, cz - 0.35 * c
    out = smin(body, capsule(S, (w * 0.60, 0.22 * t, -d * 0.72), (px, 0.22 * t, pz), 0.34 * t + 0.12, 0.30 * t + 0.14), 0.25)
    lam = capsule(S, (px, 0.05, pz), (0, -0.28 * t, cz - 1.22 * c), 0.30 * t + 0.10, 0.27 * t + 0.10, flat=(1, 0.72, 1.12))
    out = smin(out, lam, 0.22)
    for s_, dy, dz in ((1, 0.95 * t + 0.32, -0.05), (-1, -0.95 * t - 0.36, -0.28)):   # joint surfaces above and below
        out = smin(out, capsule(S, (px * 1.02, 0, pz), (px * (1.05 if s_ > 0 else 0.86), dy, pz + dz), 0.30, 0.24 + 0.06 * w), 0.2)
    tip = (px + p['tp'], 0.18 * t + (0.35 if kind == 'thoracic' else 0.05), p['tpz'] if kind != 'cervical' else p['tpz'] - 0.3)
    out = smin(out, capsule(S, (px * 0.95, 0.12 * t, pz), tip, p['tr'], p['tr'] * 0.78, flat=(1, 0.9, 1.1)), 0.28)
    out = smin(out, ellipsoid(S, tip, (0.36 * p['tr'] / 0.3, 0.34 * p['tr'] / 0.3, 0.32 * p['tr'] / 0.3)), 0.2)
    b, dn = p['sp']; z0 = cz - 1.15 * c
    if kind == 'lumbar':                                                             # broad hatchet shape
        sp = capsule(P, (0, -0.10, z0), (0, -dn, z0 - b), 0.62, 0.74, flat=(2.5, 1, 1))
    else:
        sp = capsule(P, (0, -0.2, z0), (0, -dn, z0 - b), p['st'] + 0.16, p['st'], flat=(1.45, 0.9, 1))
        if kind == 'cervical':
            sp = smin(sp, capsule(S, (0.05, -dn, z0 - b + 0.2), (0.36, -dn - 0.05, z0 - b - 0.22), 0.2, 0.2), 0.15)
    out = smin(out, sp, 0.30)
    canal = np.sqrt((x / (c * 1.08)) ** 2 + ((z - cz) / (c * 0.92)) ** 2) - 1
    out = smax(out, -canal * c, 0.12)
    out = ndi.gaussian_filter(out, 0.8)
    return mesh(out, lo, h, {'cervical': 4200, 'thoracic': 4200, 'lumbar': 4000}[kind], ao=(0.18, 0.6), ao_gain=0.95)

if __name__ == '__main__':
    out, part = sys.argv[1:3]
    v, n, a, f = {'brain': brain, 'cerebellum': cerebellum, 'stem': stem}.get(part, lambda: vertebra(part))()
    np.savez(f'{out}/{part}.npz', v=v.astype(np.float32), n=n.astype(np.float32), a=a.astype(np.float32), f=f.astype(np.uint32))
    print(part, len(v), 'verts', len(f), 'tris', v.min(0).round(1), v.max(0).round(1))
