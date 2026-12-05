#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-or-later
#
# Measures one de Bakker 3D Atlas label volume (Carnegie stage 7-13) for the figure module src/scenes/figures-form.js:
# the outline of the body in the dorsal view (head up, looking at the back) and the side view (head left, back up), and
# where each named structure sits along the head-tail axis (0 = tail end, 1 = head end of the outline) and across it.
# The prototype never needs the data at run time; the result is stored as plain numbers in the module.
#
# Source (credit as the dataset's README words it): de Bakker BS, de Jong KH, Hagoort J, et al. (2016) An interactive three-dimensional
# digital atlas and quantitative database of human development. Science 354(6315):aag0053, doi:10.1126/science.aag0053; 3D Atlas of
# Human Embryology team, Amsterdam UMC. Licence CC BY-NC-ND 4.0. NOTE: the licence withholds the right to share adaptations; this script
# only reads the volume and writes derived coordinates. Mirror: models/debakker-2016-3d-atlas/data/3DAtlas_CS*-labels-v2016-01.{am,tif}.
#
# Usage (python3 -I; reads the one .am header and the one .tif named, executes nothing from them; needs numpy and PIL):
#   python3 -I tools/trace-debakker-form.py <labels.am> <labels.tif> <out.json> <outline-label-substrings,comma-separated> <head-label-substring> <dorsal-label-substring>
#   e.g.  ... 3DAtlas_CS12-8505A-labels-v2016-01.am ....tif out.json Skin_and_underlying Heart_tube Neural_tube
# Head: the end of the outline's long axis on which the head-label's centre lies. Dorsal: the side of the outline's thin axis on which the
# dorsal-label's centre lies relative to the outline's centre. Outline = union of the outline labels, rasterised, boundary traced, simplified (Douglas-Peucker).
import sys, re, json
import numpy as np
from PIL import Image

def header(am):
    t = open(am, 'rb').read(120000).decode('latin1')
    bb = [float(x) for x in re.search(r'BoundingBox ([^\n]+)', t).group(1).replace(',', ' ').split()]
    # materials in file order; a block without an Id line takes the next number (Exterior is 1, the first tissue 2)
    seq = []; inmat = False
    for line in t.split('\n'):
        if line.strip().startswith('Materials {'): inmat = True; continue
        if inmat and re.match(r'^ {4}\}', line): break
        m = re.match(r'^ {8}(\S+) \{', line)
        if m and inmat: seq.append([m.group(1), None]); continue
        m = re.search(r'\bId (\d+)', line)
        if m and inmat and seq and seq[-1][1] is None: seq[-1][1] = int(m.group(1))
    # the Ids in the headers repeat in places (CS12: Somites and Thyroid_gland are both 30), so the TIFF value is taken as the material's
    # position in the file (Exterior = 0, the next = 1 ...); checked on CS12 by where the optic vesicle, otic pit and respiratory bud lie
    names = {k: nme for k, (nme, _) in enumerate(seq)}
    return bb, names

def rdp(pts, eps):
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; u = b - a; r = pts - a
    d = np.abs(u[0] * r[:, 1] - u[1] * r[:, 0]) / (np.linalg.norm(u) + 1e-12)
    i = int(np.argmax(d))
    if d[i] > eps: return np.concatenate([rdp(pts[:i + 1], eps)[:-1], rdp(pts[i:], eps)])
    return np.array([a, b])

def trace(mask):
    ys, xs = np.nonzero(mask)
    start = (ys.min(), xs[ys == ys.min()].min())
    nb = [(-1, 0), (-1, 1), (0, 1), (1, 1), (1, 0), (1, -1), (0, -1), (-1, -1)]
    out = [start]; cur = start; d = 2; H, W = mask.shape
    for _ in range(2000000):
        for k in range(8):
            j = (d + 6 + k) % 8; y, x = cur[0] + nb[j][0], cur[1] + nb[j][1]
            if 0 <= y < H and 0 <= x < W and mask[y, x]: cur = (y, x); d = j; break
        else: break
        if cur == start and len(out) > 2: break
        out.append(cur)
    return np.array([[x, y] for y, x in out], float)

def silhouette(P2, N=700, eps=2.0):
    lo, hi = P2.min(0), P2.max(0); s = (N - 12) / (hi - lo).max()
    q = ((P2 - lo) * s + 6).astype(int)
    m = np.zeros((N, N), bool); m[q[:, 1], q[:, 0]] = True
    # close pinholes: 3x3 dilation twice, then erosion twice (numpy only)
    def dil(a): b = a.copy(); b[1:] |= a[:-1]; b[:-1] |= a[1:]; b[:, 1:] |= a[:, :-1]; b[:, :-1] |= a[:, 1:]; return b
    def ero(a): return ~dil(~a)
    for _ in range(3): m = dil(m)
    for _ in range(3): m = ero(m)
    b = trace(m); k = int(np.argmax(np.linalg.norm(b - b[0], axis=1)))
    simp = np.concatenate([rdp(b[:k + 1], eps)[:-1], rdp(np.concatenate([b[k:], b[:1]]), eps)[:-1]])
    return simp, lo, s

def main():
    am, tif, out, outl, headl, dorsl = sys.argv[1:7]
    bb, names = header(am)
    im = Image.open(tif); n = im.n_frames
    v = np.stack([(im.seek(k), np.array(im))[1] for k in range(n)])  # z, y, x
    st = max(1, int(round((v.size / 3.0e7) ** (1 / 3))))
    v = v[::max(1, st // 2 if v.shape[0] < 100 else st), ::st, ::st]
    dim = [v.shape[2], v.shape[1], v.shape[0]]
    vs = np.array([(bb[2 * i + 1] - bb[2 * i]) / (dim[i] - 1) for i in range(3)])
    def pts(ids):
        m = np.isin(v, list(ids)); zz, yy, xx = np.nonzero(m)
        return np.stack([xx, yy, zz], 1) * vs
    by = lambda sub: [i for i, nme in names.items() if sub.lower() in nme.lower() and i > 0]
    O = np.concatenate([pts(by(s)) for s in outl.split(',')]); c = O.mean(0)
    w, E = np.linalg.eigh(np.cov((O - c).T)); E = E[:, ::-1]
    h = E[:, 0]; neg = headl.startswith('-'); Hc = pts(by(headl.lstrip('-'))).mean(0) - c  # a '-' in front: the label named lies at the TAIL end
    if (Hc @ h < 0) != neg: h = -h
    dd = E[:, 1] if abs(E[:, 1] @ (pts(by(dorsl)).mean(0) - c)) > abs(E[:, 2] @ (pts(by(dorsl)).mean(0) - c)) else E[:, 2]
    # which of the two minor axes is the "thin" one: the dorsal-label offset decides the sign only
    thin = E[:, 2]
    dd = thin * (1 if thin @ (pts(by(dorsl)).mean(0) - c) >= 0 else -1)
    xr = np.cross(h, dd)
    res = {'voxel_um': vs.tolist(), 'axis_extent_um': [float(np.ptp((O - c) @ a)) for a in (h, xr, dd)], 'labels': {}}
    L = float(np.ptp((O - c) @ h)); h0 = ((O - c) @ h).min()
    def to2(P, view):
        a = (P - c) @ h; b = (P - c) @ xr; d = (P - c) @ dd
        return np.stack([b, -a], 1) if view == 'dorsal' else np.stack([-a, -d], 1)
    for view in ('dorsal', 'side'):
        P2 = to2(O, view); simp, lo, s = silhouette(P2)
        scale = 1.0 / (np.ptp(P2[:, 1] if view == 'dorsal' else P2[:, 0]))
        pts_n = [[round(float(x / s + lo[0] - (P2[:, 0].min() if False else 0)), 2), round(float(y / s + lo[1]), 2)] for x, y in (simp - 6)]
        # normalise: origin at the head end / back, unit = the outline's length along the axis
        ox = (P2[:, 0].min() + P2[:, 0].max()) / 2 if view == 'dorsal' else P2[:, 0].min()
        oy = P2[:, 1].min()
        res[view] = [[round(float((x / s + lo[0] - ox) / L), 4), round(float((y / s + lo[1] - oy) / L), 4)] for x, y in (simp - 6)]
    for i, nme in names.items():
        if i <= 0: continue
        P = pts([i])
        if len(P) < 20: continue
        q = (P - c) @ h; xs = (P - c) @ xr; ds = (P - c) @ dd
        f = lambda a: round(float((a - h0) / L), 3)
        res['labels'][nme] = {'axis': [f(q.min()), f(q.max())], 'centre': f(q.mean()), 'across': [round(float(xs.min() / L), 3), round(float(xs.max() / L), 3)], 'depth': [round(float(ds.min() / L), 3), round(float(ds.max() / L), 3)], 'n': int(len(P))}
    json.dump(res, open(out, 'w'), indent=0)
    print('axis extents um (long, across, thin):', [round(x) for x in res['axis_extent_um']], 'outline points', len(res['dorsal']), len(res['side']))
    for k, d in res['labels'].items(): print('%-52s axis %s centre %s across %s' % (k, d['axis'], d['centre'], d['across']))

main()
