# SPDX-License-Identifier: AGPL-3.0-or-later
#
# Measure where organs lie in the de Bakker 3D atlas label volumes. Numbers only: no outline, no voxel, no image is kept.
#
# Usage (never from inside the dataset folder; the script only parses bytes of the files, executes nothing from them):
#     python3 -I tools/measure-debakker-organs.py <path-to>/models/debakker-2016-3d-atlas/data <out.json> [--cache <dir>] [stage ...]
#     (the NIH outlines for the registration are read from src/scenes/figures-body.js, next to this tools folder)
# Needs numpy. The label volumes are AmiraMesh files `3DAtlas_CSnn-*-labels-v2016-01.am` (HxByteRLE: a control byte c; c >= 128: the
# next c-128 bytes are literal labels; otherwise the next byte repeats c times; checked: the runs add up to the lattice size).
#
# WHAT THE DATASET SHIPS AS LABEL TABLES. Only the header of each .am file: `Parameters { Materials { <Name> { Id n, Color r g b } ... } }`
# (names after Terminologia Embryologica). No separate legend, csv, xml or json; the .tif files carry values only; the 3D PDFs carry
# structure names but no values. The headers have defects: several stages list two or three names under ONE Id (stage 16: Vitreous_body
# and Mesonephric_tubules both 23; stage 15: Atria and Caecum_appendix both 48; ...). A voxel value with two names cannot be told apart by
# the dataset's own table, so every name that shares its Id with another name is dropped for that stage ("ambiguous"), not guessed.
# Only names with a unique Id, whose value occurs in the volume, are measured. There is no label for forebrain, midbrain or hindbrain
# (the brain is part of one label, Neural_tube); the brain/cord split here is our rule (see below).
#
# THE BODY FRAME, per stage, from the anatomy. Exterior = the value in the corner of the lattice; body = every other value.
#   axis L: first principal axis of the Notochord label, else the Vertebrae, else the Neural_tube label (all run the length of the trunk);
#   head end: the end of the neural tube with the larger volume per length (the brain is wider than the cord);
#   ventral D: from the neural tube to the centroid of the unambiguous liver, heart, gut, lung and mesonephros labels, perpendicular to L;
#   the side view is the projection onto (L, D) (sagittal plane): head up, ventral side left, as the NIH outlines (tools/trace-nih-outlines.py).
# REGISTRATION: the silhouette of the body in that view is set on the NIH outline of the same stage (stages 12, 16, 18, 20, 23; stage 14
# is not in the atlas; for 11, 13, 15, 17, 21 the blended outline that figures-body.js draws at that stage) by a similarity transform
# (scale, turn, shift) that maximises the overlap; the overlap (intersection over union) and the mean distance of the outlines are reported.
# SANITY CHECKS (a stage is used only if all that can be tested pass): eye rostral to heart and in the head region (upper 40 % of the
# body length); heart rostral to liver; heart volume under 15 % of the body volume; the otic vesicle caudal to the eye and within 0.12
# body lengths of the neural tube;  the body axis is the first principal axis of the notochord (else vertebral column, else neural tube) label. Not testable = a label missing or ambiguous.
# brain = the neural tube rostral to the caudal edge of the ear label (our rule); cord = the rest (no brain/cord split from the atlas).
#
# The tube's width along its middle line is the smaller of (a) its thickness in the side view and (b) the diameter that its volume per length gives.
# Per organ it keeps: x, y (centre in the outline's coordinates: greatest length = 1, x right = dorsal, y down, head up), a and b (full
# length of the long and the short axis of the ellipse with the same second moments in the side view, 4 standard deviations), ang (degrees
# of the long axis in the picture, from the right-hand axis towards down), al and ac (the same extent along and across the body axis), vf (volume / body volume).
#
# Credit (the licence asks for it): de Bakker BS, de Jong KH, Hagoort J, et al. (2016). An interactive three-dimensional digital atlas and
# quantitative database of human development. Science 354(6315):aag0053, doi:10.1126/science.aag0053; 3D Atlas of Human Embryology team,
# Amsterdam UMC (AMC), University of Amsterdam. CC BY-NC-ND 4.0. NOTE for the owner: NonCommercial and NoDerivatives sit badly with shipping
# software under AGPL; only a handful of derived numbers per stage are kept from this atlas, no outline and no image.
import glob
import json
import math
import os
import re
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
FIG = os.path.join(HERE, '..', 'src', 'scenes', 'figures-body.js')
FILES = {11: 'CS11-6784', 12: 'CS12-8505A', 13: 'CS13-836', 15: 'CS15-3512', 16: 'CS16-6517', 17: 'CS17-6521', 18: 'CS18-6524', 20: 'CS20-462', 21: 'CS21-7254', 23: 'CS23-9226'}
GROUPS = {
    'neural': ['Neural_tube'],
    'canal': ['Neural_canal'],
    'eye': ['Optic_vesicle', 'Optic_cup', 'Retina', 'Retina_or_optic_cup', 'Lens', 'Lens_placode', 'Vitreous_body', 'Iris', 'Cornea'],
    'ear': ['Otic_placode', 'Otic_pit', 'Otic_vesicle', 'Utricle_and_saccule', 'Utricle_semicircular_ducts', 'Saccule_cochlear_duct', 'Endolymphatic_sac_duct'],
    'heart': ['Heart_tube', 'Heart_lumen', 'Cardiac_jelly', 'Myocardium', 'Atria', 'Ventricles', 'Outflow_tract', 'Outflow_tract_lumen', 'Sinus_venosus',
              'Cushion_tissue', 'Cushion_Tissue', 'Cushion_tussue', 'Epicardium', 'Venous_pole'],
    'liver': ['Liver'],
    'lung': ['Lung_mesenchyme', 'Respiratory_tree', 'Respiratory_bud', 'Respiratory_bud_lumen', 'Lumen_bronchial_tree'],
    'stomach': ['Stomach'],
    'gut': ['Midgut', 'Small_intestine', 'Small_intestine_and_colon_and_sigmoid_and_rectum', 'Caecum_appendix', 'Colon_and_sigmoid'],
    'mesonephros': ['Mesonephros', 'Mesonephos', 'Mesonephric_tubules', 'Mesonephric_duct_and_tubules'],
    'metanephros': ['Metanephros'],
    'armSkel': ['Upper_limb_bone_forming_region', 'Upper_limbs', 'Humerus', 'Radius', 'Ulna', 'Carpal_bones', 'Carpals__metacarpals_and_phalanges', 'Metacarpals',
                'Metacarpals_and_phalanges', 'Proximal_phalanges_hands', 'Middle_phalanges_hands', 'Right_hand_bones', 'Left_hand_bones'],
    'legSkel': ['Femur', 'Tibia', 'Fibula', 'Foot', 'Phalanges_feet', 'Tarsal_bones', 'Metatarsals', 'Right_foot_bones_', 'Left_foot_bones', 'Patella'],
    'notochord': ['Notochord'],
    'vertebrae': ['Vertebrae'],
}
HEADC = 'eye'
HEADR = 0.20
VENTRAL_REF = ['liver', 'heart', 'gut', 'lung', 'stomach', 'mesonephros']


# ---------------------------------------------------------------- reading the label volume
def read_header(path):
    raw = open(path, 'rb').read(900000)
    cut = raw.find(b'# Data section')
    head = raw[:cut].decode('latin1')
    dims = tuple(int(x) for x in re.search(r'define Lattice (\d+) (\d+) (\d+)', head).groups())
    bb = [float(x) for x in re.search(r'BoundingBox ([^,]+),', head).group(1).split()]
    n = int(re.search(r'@1\(HxByteRLE,(\d+)\)', head).group(1))
    # the materials in file order; the helper entries named Slice... (one per section, after the real ones) carry no voxels
    table = [(nm, None) for nm in re.findall(r'\n        (\S+) \{\n', head) if not re.match(r'(?i)slice', nm)]
    return dims, bb, n, table


def runs_of(path, n, total):
    raw = open(path, 'rb').read()
    start = raw.find(b'\n@1\n') + 4
    d = raw[start:start + n]
    ln = []
    val = []
    i, tot = 0, 0
    while tot < total:
        c = d[i]
        if c & 0x80:
            k = c & 0x7F
            ln.extend([1] * k)
            val.extend(d[i + 1:i + 1 + k])
            i += 1 + k
            tot += k
        else:
            ln.append(c)
            val.append(d[i + 1])
            i += 2
            tot += c
    ln = np.array(ln, np.int32)
    val = np.array(val, np.uint8)
    assert int(ln.sum()) == total, 'runs do not add up to the lattice'
    return ln, val


def load(path, cache):
    dims, bb, n, table = read_header(path)
    tag = os.path.basename(path)
    cf = os.path.join(cache, tag + '.npz') if cache else None
    if cf and os.path.exists(cf):
        z = np.load(cf)
        return dims, bb, table, z['ln'], z['val']
    ln, val = runs_of(path, n, dims[0] * dims[1] * dims[2])
    if cf:
        np.savez(cf, ln=ln, val=val)
    return dims, bb, table, ln, val


# ---------------------------------------------------------------- moments per label value (exact for the voxel data, run by run)
def moments(dims, vs, ln, val):
    nx, ny, nz = dims
    st = np.concatenate([[0], np.cumsum(ln, dtype=np.int64)[:-1]])
    x0 = st % nx
    r = st // nx
    y = r % ny
    z = r // ny
    xm = x0 + (ln - 1) / 2.0
    w = ln.astype(np.float64)
    P = np.stack([xm * vs[0], y * vs[1], z * vs[2]], 1)
    cnt = np.bincount(val, weights=w, minlength=256)
    S1 = np.stack([np.bincount(val, weights=w * P[:, k], minlength=256) for k in range(3)], 1)
    S2 = np.zeros((256, 3, 3))
    for a in range(3):
        for b in range(a, 3):
            S2[:, a, b] = S2[:, b, a] = np.bincount(val, weights=w * P[:, a] * P[:, b], minlength=256)
    # the spread of each run along x (its own variance, (l^2 - 1)/12 voxels^2)
    S2[:, 0, 0] += np.bincount(val, weights=w * (ln.astype(np.float64) ** 2 - 1) / 12.0 * vs[0] ** 2, minlength=256)
    return st, x0, y, z, cnt, S1, S2


def stats_of(ids, cnt, S1, S2):
    c = sum(cnt[i] for i in ids)
    if c <= 0:
        return None
    s1 = sum(S1[i] for i in ids)
    s2 = sum(S2[i] for i in ids)
    m = s1 / c
    cov = s2 / c - np.outer(m, m)
    return {'n': float(c), 'mean': m, 'cov': cov}


# ---------------------------------------------------------------- outlines (NIH, from figures-body.js) and rasters
def nih_outlines():
    s = open(FIG).read()
    a = s.find('/*TRACE-BEGIN*/') + len('/*TRACE-BEGIN*/')
    tr, _ = json.JSONDecoder().raw_decode(s[a:])
    return {int(k): np.array(v['outline'], float) for k, v in tr.items()}


def sstep(a, b, x):
    t = min(1.0, max(0.0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


def outline_at(tr, S):  # the same rule as keyPair/baseAt in figures-body.js
    KEYS = sorted(tr)
    if S <= KEYS[0]:
        return tr[KEYS[0]]
    if S >= KEYS[-1]:
        return tr[KEYS[-1]]
    i = 0
    while S >= KEYS[i + 1]:
        i += 1
    t = sstep(KEYS[i], KEYS[i + 1], S)
    return tr[KEYS[i]] * (1 - t) + tr[KEYS[i + 1]] * t


def fill_polygon(poly, G, lim):
    """even-odd fill of a closed polygon (chord units) on a GxG grid covering [-lim, lim]^2; row = y, col = x"""
    p = (np.asarray(poly) + lim) / (2 * lim) * G
    tog = np.zeros((G, G + 1), np.uint8)
    n = len(p)
    for i in range(n):
        (x1, y1), (x2, y2) = p[i], p[(i + 1) % n]
        if y1 == y2:
            continue
        if y1 > y2:
            x1, y1, x2, y2 = x2, y2, x1, y1
        r0, r1 = int(math.ceil(y1 - 0.5)), int(math.ceil(y2 - 0.5))
        for r in range(max(r0, 0), min(r1, G)):
            xc = x1 + (x2 - x1) * ((r + 0.5) - y1) / (y2 - y1)
            c = int(math.ceil(xc - 0.5))
            if 0 <= c <= G:
                tog[r, c] ^= 1
    return (np.cumsum(tog, 1)[:, :G] % 2).astype(bool)


def iou(a, b):
    u = np.logical_or(a, b).sum()
    return float(np.logical_and(a, b).sum() / u) if u else 0.0


def fill_holes(m):
    g = ~m
    seen = np.zeros_like(m)
    seen[0, :] = g[0, :]; seen[-1, :] = g[-1, :]; seen[:, 0] = g[:, 0]; seen[:, -1] = g[:, -1]
    while True:
        nxt = seen.copy()
        nxt[1:, :] |= seen[:-1, :]; nxt[:-1, :] |= seen[1:, :]; nxt[:, 1:] |= seen[:, :-1]; nxt[:, :-1] |= seen[:, 1:]
        nxt &= g
        if (nxt == seen).all():
            break
        seen = nxt
    return ~seen


def close_mask(m, k=2):
    for _ in range(k):
        n = m.copy()
        n[1:, :] |= m[:-1, :]; n[:-1, :] |= m[1:, :]; n[:, 1:] |= m[:, :-1]; n[:, :-1] |= m[:, 1:]
        m = n
    for _ in range(k):
        n = m.copy()
        n[1:, :] &= m[:-1, :]; n[:-1, :] &= m[1:, :]; n[:, 1:] &= m[:, :-1]; n[:, :-1] &= m[:, 1:]
        m = n
    return m


def contour_pts(m):
    e = m.copy()
    e[1:-1, 1:-1] = m[1:-1, 1:-1] & ~(m[:-2, 1:-1] & m[2:, 1:-1] & m[1:-1, :-2] & m[1:-1, 2:])
    return np.argwhere(e & m)



def geodesic(Q, root, k=10):
    """shortest path length (through the k nearest neighbours graph) from node `root` to every node of the point set Q"""
    import heapq
    n = len(Q)
    nb = np.zeros((n, k), np.int64)
    nd = np.zeros((n, k))
    for a in range(0, n, 500):
        d2 = ((Q[a:a + 500, None, :] - Q[None, :, :]) ** 2).sum(2)
        idx = np.argpartition(d2, k, axis=1)[:, 1:k + 1]
        nb[a:a + 500] = idx
        nd[a:a + 500] = np.sqrt(np.take_along_axis(d2, idx, 1))
    dist = np.full(n, np.inf)
    dist[root] = 0.0
    h = [(0.0, root)]
    adj = [[] for _ in range(n)]
    for i in range(n):
        for j, dd in zip(nb[i], nd[i]):
            adj[i].append((int(j), float(dd)))
            adj[int(j)].append((i, float(dd)))
    while h:
        dd, i = heapq.heappop(h)
        if dd > dist[i]:
            continue
        for j, w in adj[i]:
            if dd + w < dist[j]:
                dist[j] = dd + w
                heapq.heappush(h, (dd + w, j))
    return dist

# ---------------------------------------------------------------- one stage
def measure(path, stage, tr, cache):
    dims, bb, table, ln, val = load(path, cache)
    nx, ny, nz = dims
    vs = np.array([(bb[1] - bb[0]) / (nx - 1), (bb[3] - bb[2]) / (ny - 1), (bb[5] - bb[4]) / (nz - 1)])
    rep = {'voxelUm': [round(float(x), 2) for x in vs]}
    # the mapping from the dataset's own table: label value = place of the name in the Materials list (0-based)
    st, x0, y, z, cnt, S1, S2 = moments(dims, vs, ln, val)
    present = {i for i in range(256) if cnt[i] > 0}
    assert max(present) < len(table), 'a label value beyond the table'
    ids = {g: [i for i, (name, _) in enumerate(table) if name in GROUPS[g] and i in present] for g in GROUPS}
    dropped = {}
    for g in GROUPS:
        for i, (name, _) in enumerate(table):
            if name in GROUPS[g] and i not in present:
                dropped.setdefault(g, []).append(f'{name} (in the table, no voxel)')
    rep['tableEntries'] = len(table)
    rep['valuesPresent'] = len(present)
    rep['mapping'] = {g: [f'{table[i][0]}={i}' for i in ids[g]] for g in GROUPS if ids[g]}
    rep['dropped'] = dropped
    ext = 0  # the first entry of every table is Exterior
    assert table[0][0] == 'Exterior' and int(val[0]) == 0, 'Exterior is not first / not in the corner'
    allids = [i for i in present if i != ext]
    body_n = float(sum(cnt[i] for i in allids))
    rep['bodyVoxels'] = int(body_n)
    G = {g: stats_of(ids[g], cnt, S1, S2) for g in GROUPS if ids[g]}
    if 'neural' not in G:
        rep['status'] = 'no organ measurements: no unambiguous Neural_tube label'
        return rep
    # ---- axis and ends
    nt = G['neural']
    # the body axis from the spine (notochord, else vertebrae) where its label is unambiguous, else from the neural tube
    axsrc = next((g for g in ('notochord', 'vertebrae') if g in G), 'neural')
    w, E = np.linalg.eigh(G[axsrc]['cov'])
    L = E[:, 2]
    rep['axisFrom'] = axsrc
    # neural-tube volume per length near the two ends: runs of the neural tube
    tube_ids = ids['neural'] + ids['canal']  # wall and lumen: the whole hollow organ
    sel = np.isin(val, tube_ids)
    pts_s = ((np.stack([(x0[sel] + (ln[sel] - 1) / 2.0) * vs[0], y[sel] * vs[1], z[sel] * vs[2]], 1) - nt['mean']) @ L)
    wts = ln[sel].astype(float)
    lo, hi = np.quantile(pts_s, [0.02, 0.98])
    q = lambda a, b: float(wts[(pts_s >= a) & (pts_s <= b)].sum()) / max(b - a, 1e-9)
    span = hi - lo
    tail_v, head_v = q(lo, lo + 0.25 * span), q(hi - 0.25 * span, hi)
    if tail_v > head_v:
        L = -L
    rep['headEndVolumeRatio'] = round(max(head_v, tail_v) / max(min(head_v, tail_v), 1e-9), 2)
    # ---- ventral
    refs = [g for g in VENTRAL_REF if g in G]
    if not refs:
        rep['status'] = 'no organ measurements: no unambiguous viscera to give the ventral side'
        return rep
    rc = sum(G[g]['mean'] * G[g]['n'] for g in refs) / sum(G[g]['n'] for g in refs)
    # the spine at the level of those organs: the axis label's runs within 1.5 standard deviations (along L) of the organs' centre
    ssel = np.isin(val, ids[axsrc if axsrc != 'neural' else 'neural'])
    Qs = np.stack([(x0[ssel] + (ln[ssel] - 1) / 2.0) * vs[0], y[ssel] * vs[1], z[ssel] * vs[2]], 1)
    ws = ln[ssel].astype(float)
    s_vis = float((rc - nt['mean']) @ L)
    sd_vis = math.sqrt(max(float(sum(L @ G[g]['cov'] @ L * G[g]['n'] for g in refs) / sum(G[g]['n'] for g in refs)), 1.0))
    near = np.abs((Qs - nt['mean']) @ L - s_vis) < 1.5 * sd_vis + 0.02 * (float(np.ptp((Qs - nt['mean']) @ L)))
    spine_pt = (Qs[near] * ws[near, None]).sum(0) / ws[near].sum()
    D = rc - spine_pt
    D = D - (D @ L) * L
    D = D / np.linalg.norm(D)
    P = np.stack([L, D])  # 2x3: s along L (head +), d along D (ventral +)
    o = nt['mean']

    def proj(g):
        S = G[g]
        m = P @ (S['mean'] - o)
        c = P @ S['cov'] @ P.T
        return m, c
    # ---- silhouette in (s, d), chunked
    body_runs = val != ext
    bsel = np.nonzero(body_runs)[0]
    allp = []
    # extent of the body in the view: from the run end points (cheap), then the histogram
    def runpts(idx, step):
        xs0 = x0[idx].astype(np.float64)
        l = ln[idx].astype(np.float64)
        k = np.maximum(1, np.ceil(l * vs[0] / step)).astype(np.int64)
        rep_i = np.repeat(np.arange(len(idx)), k)
        off = np.arange(int(k.sum())) - np.repeat(np.cumsum(k) - k, k)
        frac = (off + 0.5) / np.repeat(k, k)
        X = (xs0[rep_i] + frac * l[rep_i]) * vs[0]
        Y = y[idx][rep_i] * vs[1]
        Z = z[idx][rep_i] * vs[2]
        Q = np.stack([X, Y, Z], 1) - o
        return Q @ L, Q @ D
    s_mn = s_mx = d_mn = d_mx = None
    for ch in range(0, len(bsel), 2_000_000):
        idx = bsel[ch:ch + 2_000_000]
        for ends in (x0[idx], x0[idx] + ln[idx] - 1):
            Q = np.stack([ends * vs[0], y[idx] * vs[1], z[idx] * vs[2]], 1) - o
            s, d = Q @ L, Q @ D
            s_mn = s.min() if s_mn is None else min(s_mn, s.min()); s_mx = s.max() if s_mx is None else max(s_mx, s.max())
            d_mn = d.min() if d_mn is None else min(d_mn, d.min()); d_mx = d.max() if d_mx is None else max(d_mx, d.max())
    bs = max(s_mx - s_mn, d_mx - d_mn)
    R = 300
    step = bs / R * 0.8
    H = np.zeros((R + 1, R + 1), np.int64)  # row = head-up (from s), col = ventral-left... filled below as (row, col) = (head end first, ventral first)
    for ch in range(0, len(bsel), 1_500_000):
        s, d = runpts(bsel[ch:ch + 1_500_000], step)
        r = np.clip(((s_mx - s) / bs * R).astype(int), 0, R)
        c = np.clip(((d_mx - d) / bs * R).astype(int), 0, R)  # ventral at the left: larger d -> smaller column
        H += np.bincount(r * (R + 1) + c, minlength=(R + 1) ** 2).reshape(R + 1, R + 1)
    M = fill_holes(close_mask(H > 0, 2))
    ys, xs = np.nonzero(M)
    # the silhouette in chord units: longest chord on the contour, centred on the box (as the NIH tracing)
    cp = contour_pts(M).astype(float)
    sub = cp[:: max(1, len(cp) // 600)]
    dd = np.sqrt(((sub[:, None, :] - sub[None, :, :]) ** 2).sum(2))
    chord = float(dd.max())
    bx0, bx1, by0, by1 = xs.min(), xs.max(), ys.min(), ys.max()
    cx, cy = (bx0 + bx1) / 2.0, (by0 + by1) / 2.0
    unit = bs / R  # micrometres per raster cell
    rep['greatestLengthUm'] = round(chord * unit, 0)
    # a pixel (row r, col c) -> chord units (x right, y down)
    def px(r, c):
        return (c - cx) / chord, (r - cy) / chord
    # a point (s, d) in micrometres -> raster -> chord
    def sd_to_chord(s, d):
        r = (s_mx - s) / bs * R
        c = (d_mx - d) / bs * R
        return (c - cx) / chord, (r - cy) / chord
    # ---- registration against the NIH outline
    Gn, lim = 200, 0.75
    out = outline_at(tr, stage)
    N = fill_polygon(out, Gn, lim)
    ii, jj = np.mgrid[0:Gn, 0:Gn]
    qx = (jj + 0.5) / Gn * 2 * lim - lim
    qy = (ii + 0.5) / Gn * 2 * lim - lim

    def warp(par, X=None, Y=None):  # NIH-grid raster of the de Bakker body for (scale, turn, tx, ty); X, Y: the grid (default the NIH grid)
        s_, th, tx, ty = par
        c, sn = math.cos(th), math.sin(th)
        ux, uy = ((qx if X is None else X) - tx) / s_, ((qy if Y is None else Y) - ty) / s_
        bx = c * ux + sn * uy
        by = -sn * ux + c * uy
        col = np.round(bx * chord + cx).astype(int)
        row = np.round(by * chord + cy).astype(int)
        ok = (row >= 0) & (row <= R) & (col >= 0) & (col <= R)
        res = np.zeros((Gn, Gn), bool)
        res[ok] = M[row[ok], col[ok]]
        return res
    best = (0, (1.0, 0.0, 0.0, 0.0))
    for th0 in (0.0,):
        cur = [1.0, th0, 0.0, 0.0]
        sc = iou(warp(cur), N)
        steps = [0.08, 0.12, 0.04, 0.04]
        for it in range(14):
            imp = True
            while imp:
                imp = False
                for k in range(4):
                    for sg in (1, -1):
                        t = list(cur)
                        t[k] += sg * steps[k]
                        v = iou(warp(t), N)
                        if v > sc + 1e-6:
                            cur, sc, imp = t, v, True
            steps = [s_ * 0.6 for s_ in steps]
        best = (sc, tuple(cur))
    sc, par = best
    s_, th, tx, ty = par
    Wm = warp(par)
    # mean distance between the two outlines (chord units), both directions
    cb = contour_pts(Wm)
    cn = contour_pts(N)
    def to_xy(c):
        return np.stack([(c[:, 1] + 0.5) / Gn * 2 * lim - lim, (c[:, 0] + 0.5) / Gn * 2 * lim - lim], 1)
    A, Bp = to_xy(cb), to_xy(cn)
    sa, sb = A[:: max(1, len(A) // 400)], Bp[:: max(1, len(Bp) // 400)]
    dm = np.sqrt(((sa[:, None, :] - sb[None, :, :]) ** 2).sum(2))
    rep['registration'] = {'iou': round(sc, 3), 'meanOutlineDistance': round(float((dm.min(0).mean() + dm.min(1).mean()) / 2), 4),
                           'scale': round(s_, 3), 'turnDeg': round(math.degrees(th), 1), 'shift': [round(tx, 3), round(ty, 3)],
                           'against': 'NIH outline of the stage' if stage in tr else 'blend of the NIH outlines (figures-body.js rule)'}
    cth, sth = math.cos(th), math.sin(th)

    def to_outline(s, d):  # (s, d) micrometres -> the NIH outline's coordinates
        bx, by = sd_to_chord(s, d)
        return s_ * (cth * bx - sth * by) + tx, s_ * (sth * bx + cth * by) + ty
    # the body axis (head end) in the outline's frame
    _o = np.array(to_outline(0.0, 0.0))
    head_dir = np.array(to_outline(1.0, 0.0)) - _o
    head_dir = head_dir / np.linalg.norm(head_dir)
    # ---- organs
    voxvol = float(vs[0] * vs[1] * vs[2])
    scale_um = chord * unit  # micrometres of one chord of the de Bakker silhouette; one outline unit = scale_um / s_ micrometres
    organs = {}
    rawo = {}
    pc = {}
    for g in GROUPS:
        if g not in G:
            continue
        m, c = proj(g)
        pc[g] = m
        # covariance in outline units: (s, d) micrometres -> outline xy (linear part)
        o0x, o0y = to_outline(0.0, 0.0)
        es = np.array(to_outline(1.0, 0.0)) - np.array([o0x, o0y])
        ed = np.array(to_outline(0.0, 1.0)) - np.array([o0x, o0y])
        T = np.stack([es, ed], 1)  # 2x2: (s, d) -> (x, y) outline
        rawo[g] = (np.array(to_outline(m[0], m[1])), T @ c @ T.T, float(G[g]['n'] / body_n), len(ids[g]))
    # position along the neural tube (its own arc, tail tip = 0, head tip = 1): robust against the flexures of the head
    Qn = np.stack([(x0[sel] + (ln[sel] - 1) / 2.0) * vs[0], y[sel] * vs[1], z[sel] * vs[2]], 1)
    rng_ = np.random.default_rng(1)
    pick = rng_.choice(len(Qn), size=min(5000, len(Qn)), replace=False)
    Qp = Qn[pick]
    root = int(np.argmin((Qp - nt['mean']) @ L))
    geo = geodesic(Qp, root)
    geo = np.where(np.isfinite(geo), geo, np.nan)
    gmax = np.nanmax(geo)
    def arc(g):
        dd = ((Qp - G[g]['mean']) ** 2).sum(1)
        return float(geo[int(np.argmin(dd))] / gmax), float(np.sqrt(dd.min()) / (s_mx - s_mn))
    arcs = {g: arc(g) for g in G if g not in ('neural', 'canal')}
    rep['neuralTubeArc'] = {g: round(v[0], 3) for g, v in arcs.items()}
    # brain and cord (our rule, the atlas has no such label): the neural tube whose arc position is rostral to
    # (ear - 0.08 of the tube's length), measured along the neural tube itself; 150000 runs drawn at random, weighted by their length
    ridx = rng_.choice(len(Qn), size=min(150000, len(Qn)), replace=False)
    Qr = Qn[ridx]
    wr = wts[ridx]
    near_i = np.concatenate([np.argmin(((Qr[a_:a_ + 5000, None, :] - Qp[None, :, :]) ** 2).sum(2), axis=1) for a_ in range(0, len(Qr), 5000)])
    ar = geo[near_i] / gmax
    Qrc = Qr - o
    s_nt, d_nt = Qrc @ L, Qrc @ D
    # the middle line of the neural tube: mean place (side view, outline coordinates) in 14 equal stretches of its own length, tail to head
    px_all, py_all = to_outline(s_nt, d_nt)
    axis_pts = []
    okr = np.isfinite(ar)
    for k_ in range(14):
        mk = okr & (ar >= k_ / 14) & (ar < (k_ + 1) / 14 + (1e-9 if k_ == 13 else 0))
        if wr[mk].sum() > 0:
            axis_pts.append([round(float((wr[mk] * px_all[mk]).sum() / wr[mk].sum()), 3), round(float((wr[mk] * py_all[mk]).sum() / wr[mk].sum()), 3)])
    rep['neuralAxis'] = axis_pts
    # width of the tube along it: equivalent diameter of the cross-section = 2 sqrt(volume per length / pi), in outline units
    Vt = float(sum(cnt[i] for i in tube_ids)) * float(vs[0] * vs[1] * vs[2])
    per_um = s_ / (chord * unit)
    thick = []
    for k_ in range(14):
        mk = okr & (ar >= k_ / 14) & (ar < (k_ + 1) / 14 + (1e-9 if k_ == 13 else 0))
        if wr[mk].sum() > 0:
            # side-view thickness of the stretch: 4 standard deviations across its short direction (a filled circle of diameter D has 4 sigma = D)
            ww_ = wr[mk]
            P2 = np.stack([px_all[mk], py_all[mk]], 1)
            mu_ = (P2 * ww_[:, None]).sum(0) / ww_.sum()
            cv_ = ((P2 - mu_) * ww_[:, None]).T @ (P2 - mu_) / ww_.sum()
            w_ext = 4 * math.sqrt(max(float(np.linalg.eigvalsh(cv_)[0]), 0))
            vb = Vt * ww_.sum() / wr[okr].sum()
            w_vol = 2 * math.sqrt(vb / (gmax / 14.0) / math.pi) * per_um
            thick.append(round(float(min(w_ext, w_vol)), 4))
    rep['neuralWidth'] = thick
    rep['lumenFraction'] = round(float(sum(cnt[i] for i in ids['canal']) / max(sum(cnt[i] for i in tube_ids), 1)), 3) if ids['canal'] else None
    if 'ear' in arcs and 'eye' in arcs:
        cut_arc = arcs['ear'][0] - 0.08  # our rule: the hindbrain reaches caudal of the ear vesicle by about 0.08 of the tube's length
        rep['brainCutArc'] = round(float(cut_arc), 3)
        o0 = np.array(to_outline(0.0, 0.0))
        T = np.stack([np.array(to_outline(1.0, 0.0)) - o0, np.array(to_outline(0.0, 1.0)) - o0], 1)
        for name, mask in (('brain', ar >= cut_arc), ('cord', ar < cut_arc)):
            ww = wr[mask]
            if ww.sum() <= 0:
                continue
            mu = np.array([(ww * s_nt[mask]).sum(), (ww * d_nt[mask]).sum()]) / ww.sum()
            dx_ = np.stack([s_nt[mask] - mu[0], d_nt[mask] - mu[1]], 1)
            cv = (dx_ * ww[:, None]).T @ dx_ / ww.sum()
            cov_o = T @ cv @ T.T
            cen = np.array(to_outline(mu[0], mu[1]))
            rawo[name] = (cen, cov_o, float(wr[mask].sum() / wr.sum() * G['neural']['n'] / body_n), 0)
    # ---- the head on its own. The posture of the head differs between specimens (the bend at the neck), so one turn of the whole body
    # cannot match both the head and the trunk. A second similarity transform (scale, turn, shift about the brain's centre) is fitted to
    # the silhouettes inside a disc of 0.20 greatest lengths round the eye (the face profile fixes the turn of the head; the round skull does not),
    # and applies to the eye, the ear, the brain and the head end of the middle line of the neural tube (full within 0.25 of the eye, none beyond 0.45).
    loc = (1.0, 0.0, 0.0, 0.0)
    if 'brain' in rawo:
        ch = rawo['brain'][0] if HEADC == 'brain' else 0.5 * (rawo['eye'][0] + rawo['brain'][0]) if HEADC == 'mid' else rawo['eye'][0]
        rho = HEADR
        disc = ((qx - ch[0]) ** 2 + (qy - ch[1]) ** 2) < rho ** 2
        def warp_h(l):
            ds, dth, dx, dy = l
            c_, s2 = math.cos(dth), math.sin(dth)
            ux, uy = qx - ch[0] - dx, qy - ch[1] - dy
            return warp(par, ch[0] + (c_ * ux + s2 * uy) / ds, ch[1] + (-s2 * ux + c_ * uy) / ds)
        nd = N & disc
        def score(l):
            w_ = warp_h(l) & disc
            u = np.logical_or(w_, nd).sum()
            return float(np.logical_and(w_, nd).sum() / u) if u else 0.0
        cur, scl = list(loc), score(loc)
        before = scl
        steps = [0.06, 0.15, 0.03, 0.03]
        lo_, hi_ = [0.85, -0.6, -0.12, -0.12], [1.15, 0.6, 0.12, 0.12]
        for it in range(12):
            imp = True
            while imp:
                imp = False
                for k in range(4):
                    for sg in (1, -1):
                        t_ = list(cur)
                        t_[k] = min(hi_[k], max(lo_[k], t_[k] + sg * steps[k]))
                        v_ = score(t_)
                        if v_ > scl + 1e-6:
                            cur, scl, imp = t_, v_, True
            steps = [x_ * 0.6 for x_ in steps]
        loc = tuple(cur)
        rep['headFit'] = {'iouInDiscBefore': round(before, 3), 'iouInDisc': round(scl, 3), 'scale': round(loc[0], 3), 'turnDeg': round(math.degrees(loc[1]), 1),
                          'shift': [round(loc[2], 3), round(loc[3], 3)]}
    ds_, dth_, dx_h, dy_h = loc
    Rh = np.array([[math.cos(dth_), -math.sin(dth_)], [math.sin(dth_), math.cos(dth_)]])
    chd = rawo['brain'][0] if 'brain' in rawo else np.zeros(2)
    def head_pt(p):
        return chd + ds_ * (Rh @ (np.asarray(p) - chd)) + np.array([dx_h, dy_h])
    for g in ('eye', 'ear', 'brain'):
        if g in rawo:
            cen, cov, vf, nl = rawo[g]
            rawo[g] = (head_pt(cen), ds_ ** 2 * Rh @ cov @ Rh.T, vf, nl)
    if 'neuralAxis' in rep:
        newax, neww = [], rep['neuralWidth']
        for k_, pt_ in enumerate(rep['neuralAxis']):
            w_ = 1 - sstep(0.25, 0.45, float(np.hypot(pt_[0] - chd[0], pt_[1] - chd[1]))) if 'brain' in rawo else 0.0
            q_ = np.array(pt_) + w_ * (head_pt(pt_) - np.array(pt_))
            newax.append([round(float(q_[0]), 3), round(float(q_[1]), 3)])
            if k_ < len(neww):
                neww[k_] = round(float(neww[k_] * (1 + w_ * (ds_ - 1))), 4)
        rep['neuralAxis'] = newax
        rep['neuralWidth'] = neww
    pr_ = np.array([-head_dir[1], head_dir[0]])
    for g, (cen, cov, vf, nl) in rawo.items():
        ev, evec = np.linalg.eigh(cov)
        ev = np.maximum(ev, 0)
        major = evec[:, 1]
        ang = math.degrees(math.atan2(major[1], major[0]))  # canvas angle of the long axis (x right, y down), folded: it has no direction
        ang = ((ang + 90) % 180) - 90
        organs[g] = {'x': round(float(cen[0]), 3), 'y': round(float(cen[1]), 3), 'a': round(4 * math.sqrt(ev[1]), 3), 'b': round(4 * math.sqrt(ev[0]), 3),
                     'ang': round(ang, 0), 'al': round(4 * math.sqrt(max(head_dir @ cov @ head_dir, 0)), 3), 'ac': round(4 * math.sqrt(max(pr_ @ cov @ pr_, 0)), 3),
                     'vf': round(vf, 5), 'labels': nl}
    rep['organs'] = organs
    # ---- sanity checks
    chk = {}
    body_len = s_mx - s_mn
    sfrac = lambda g: float((pc[g][0] - s_mn) / body_len) if g in pc else None
    if 'eye' in pc and 'heart' in pc:
        chk['eyeRostralToHeart'] = bool(pc['eye'][0] > pc['heart'][0])
    if 'heart' in pc and 'liver' in pc:
        chk['heartRostralToLiver'] = bool(pc['heart'][0] > pc['liver'][0])
    if 'heart' in G:
        chk['heartVolumeFraction<0.15'] = bool(G['heart']['n'] / body_n < 0.15)
    if 'eye' in arcs:
        chk['eyeInHead(neural tube arc >= 0.75)'] = bool(arcs['eye'][0] >= 0.75)
    if 'ear' in arcs and 'eye' in arcs:
        chk['earBehindEye(neural tube arc ear < eye)'] = bool(arcs['ear'][0] < arcs['eye'][0])
        chk['earWithin0.12BodyLengthsOfNeuralTube'] = bool(arcs['ear'][1] < 0.12)
    rep['checks'] = chk
    rep['bodyLengthUm'] = round(float(body_len), 0)
    rep['sFrac'] = {g: round(sfrac(g), 3) for g in pc}
    fails = [k for k, v in chk.items() if not v]
    need = {'eye', 'heart', 'liver'} - set(pc)
    rep['status'] = 'used' if not fails and not need else ('no organ measurements: ' + ('checks failed ' + ','.join(fails) if fails else 'missing ' + ','.join(sorted(need))))
    return rep


SHORT = {'eye': 'eye', 'ear': 'ear', 'heart': 'heart', 'liver': 'liver', 'lung': 'lung', 'stomach': 'stomach', 'gut': 'gut', 'mesonephros': 'meso',
         'metanephros': 'meta', 'armSkel': 'arm', 'legSkel': 'leg', 'brain': 'brain', 'cord': 'cord'}


def to_js(res):
    """the small table that figures-body.js keeps (numbers only), as JavaScript text"""
    lines = []
    for stg in sorted(res, key=int):
        r = res[stg]
        if not r.get('status', '').startswith('used'):
            lines.append(f"  // {stg}: {r.get('status')}")
            continue
        o = r['organs']
        org = []
        for k, sk in SHORT.items():
            if k in o:
                v = o[k]
                org.append(f"{sk}: [{v['x']}, {v['y']}, {v['a']}, {v['b']}, {int(v['ang'])}, {float('%.3g' % v['vf'])}]")
        nt = ', '.join(f"[{p[0]}, {p[1]}, {w}]" for p, w in zip(r['neuralAxis'], r['neuralWidth']))
        arc = r['neuralTubeArc']
        lines.append(f"  {stg}: {{ fit: [{r['registration']['iou']}, {r['registration']['meanOutlineDistance']}], org: {{ {', '.join(org)} }},\n"
                     f"    nt: [{nt}],\n"
                     f"    lum: {r.get('lumenFraction')}, arc: [{arc.get('eye')}, {arc.get('ear')}, {r.get('brainCutArc')}], ntvf: {float('%.3g' % (o['neural']['vf'] + (o['canal']['vf'] if 'canal' in o else 0)))} }},")
    return '\n'.join(lines)


if __name__ == '__main__':
    args = sys.argv[1:]
    cache = None
    if '--cache' in args:
        i = args.index('--cache')
        cache = args[i + 1]
        del args[i:i + 2]
    jsout = None
    if '--js' in args:
        i = args.index('--js')
        jsout = args[i + 1]
        del args[i:i + 2]
    d, outp = args[0], args[1]
    only = [int(x) for x in args[2:]] or list(FILES)
    tr = nih_outlines()
    res = {}
    for stg in only:
        f = glob.glob(f'{d}/3DAtlas_{FILES[stg]}-labels-v2016-01.am') or glob.glob(f'{d}/3DAtlas_{FILES[stg].replace("-", "_", 1)}-labels-v2016-01.am')
        res[stg] = measure(f[0], stg, tr, cache)
        r = res[stg]
        print(stg, r.get('status'), json.dumps({k: r[k] for k in ('registration', 'checks', 'dropped') if k in r}))
        json.dump(res, open(outp, 'w'), indent=1)
    if jsout:
        open(jsout, 'w').write(to_js(res) + '\n')
