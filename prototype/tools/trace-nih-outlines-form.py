#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-or-later
#
# Traces outlines from the NIH 3D "Carnegie Human Embryo Stage 12" surface mesh for the figure module src/scenes/figures-form.js.
# The prototype never needs the mesh at run time; this script was used once and its result (plain coordinate arrays) is stored in the module.
#
# Source of the mesh (CC BY 4.0, credit as the dataset's README words it): National Institutes of Health 3D Print Exchange
# (submitted by K. Browne, NIAID BCBB), derived from the Virtual Human Embryo Project (LSUHSC), entry 3DPX-016954
# "Carnegie Human Embryo Stage 12" (specimen #8943 by the dataset's README). Mirror: models/nih3d-carnegie-embryo-meshes/data/Stage_12.x3d.
#
# Usage (run with python3 -I; reads only the one X3D file named, writes only the files named; executes nothing from the data):
#   python3 -I tools/trace-nih-outlines-form.py <Stage_12.x3d> <out.json> [<render-prefix>]
# It parses the text X3D (coordinates and face indices only), finds the principal axes of the vertices, projects the mesh
# along each of the three axes, rasterises the projection, traces the silhouette, simplifies it (Douglas-Peucker) to about 60 points,
# and writes {view: {points: [[x, y] ...] in 0..1 of the long axis, aspect}} to out.json. With a render prefix it also writes grey
# shaded pictures (PNG, PIL) of the three views so that a person can read where surface features sit and note them by hand.
# Needs numpy and PIL only.
import sys, re, json
import numpy as np
from PIL import Image, ImageDraw

def load(path):
    txt = open(path, encoding='utf-8', errors='replace').read()
    verts, faces, off = [], [], 0
    for m in re.finditer(r"<IndexedFaceSet(.*?)>\s*<Coordinate[^>]*point='([^']*)'", txt, re.S):
        idx = [int(t) for t in re.search(r"coordIndex='([^']*)'", m.group(1)).group(1).split()]
        pts = np.array([float(t) for t in m.group(2).replace(',', ' ').split()]).reshape(-1, 3)
        tri = []
        for t in range(0, len(idx), 4):
            if idx[t + 3] == -1: tri.append(idx[t:t + 3])
        verts.append(pts); faces.append(np.array(tri) + off); off += len(pts)
    return np.concatenate(verts), np.concatenate(faces)

def rdp(pts, eps):
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]
    u = b - a; r = pts - a
    d = np.abs(u[0] * r[:, 1] - u[1] * r[:, 0]) / (np.linalg.norm(u) + 1e-12)
    i = int(np.argmax(d))
    if d[i] > eps:
        return np.concatenate([rdp(pts[:i + 1], eps)[:-1], rdp(pts[i:], eps)])
    return np.array([a, b])

def trace(mask):
    # outer boundary by walking pixel edges (Moore neighbour tracing)
    ys, xs = np.nonzero(mask)
    start = (ys.min(), xs[ys == ys.min()].min())
    nb = [(-1, 0), (-1, 1), (0, 1), (1, 1), (1, 0), (1, -1), (0, -1), (-1, -1)]
    out = [start]; cur = start; d = 2
    H, W = mask.shape
    for _ in range(400000):
        for k in range(8):
            j = (d + 6 + k) % 8
            y, x = cur[0] + nb[j][0], cur[1] + nb[j][1]
            if 0 <= y < H and 0 <= x < W and mask[y, x]:
                cur = (y, x); d = j; break
        else: break
        if cur == start and len(out) > 2: break
        out.append(cur)
    return np.array([[x, y] for y, x in out], float)

def project(V, F, ax, N=900):
    # ax: 3x2 basis for the picture plane, depth axis last
    q = V @ ax
    lo, hi = q[:, :2].min(0), q[:, :2].max(0); s = (N - 20) / (hi - lo).max()
    p = (q[:, :2] - lo) * s + 10
    img = Image.new('L', (N, N), 0); dr = ImageDraw.Draw(img)
    for f in F: dr.polygon([tuple(p[i]) for i in f], fill=255)
    return np.array(img) > 0, p, q, s

def shaded(V, F, ax, N=900):
    q = V @ ax; lo, hi = q[:, :2].min(0), q[:, :2].max(0); s = (N - 20) / (hi - lo).max()
    p = (q[:, :2] - lo) * s + 10
    tri = q[F]; nrm = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); nrm /= np.linalg.norm(nrm, axis=1)[:, None] + 1e-12
    depth = tri[:, :, 2].mean(1); order = np.argsort(depth)  # far first (small depth drawn first)
    img = Image.new('L', (N, N), 255); dr = ImageDraw.Draw(img)
    light = np.array([-0.4, -0.5, 0.75]); light /= np.linalg.norm(light)
    for k in order:
        c = nrm[k] if nrm[k, 2] > 0 else -nrm[k]
        v = int(60 + 190 * max(0, c @ light))
        dr.polygon([tuple(p[i]) for i in F[k]], fill=v)
    return img

def main():
    path, out = sys.argv[1], sys.argv[2]
    V, F = load(path); V = V - V.mean(0)
    w, E = np.linalg.eigh(np.cov(V.T)); E = E[:, ::-1]
    print('vertices', len(V), 'faces', len(F), 'axis spreads', np.sqrt(w[::-1]).round(3))
    res = {}
    # views: 'plane12' looks along axis 3 (picture = axes 1,2), 'plane13' along axis 2, 'plane23' along axis 1
    for name, (a, b, c) in {'plane12': (0, 1, 2), 'plane13': (0, 2, 1), 'plane23': (1, 2, 0)}.items():
        ax = np.stack([E[:, a], E[:, b], E[:, c]], 1)
        mask, p, q, s = project(V, F, ax)
        ys, xs = np.nonzero(mask)
        boundary = trace(mask)
        k = int(np.argmax(np.linalg.norm(boundary - boundary[0], axis=1)))
        simp = np.concatenate([rdp(boundary[:k + 1], 2.2)[:-1], rdp(np.concatenate([boundary[k:], boundary[:1]]), 2.2)[:-1]])
        x0, y0 = xs.min(), ys.min(); L = max(xs.max() - x0, ys.max() - y0)
        pts = [[round(float((x - x0) / L), 4), round(float((y - y0) / L), 4)] for x, y in simp]
        res[name] = {'points': pts, 'w': round(float((xs.max() - x0) / L), 4), 'h': round(float((ys.max() - y0) / L), 4), 'n': len(pts)}
        print(name, 'points', len(pts), 'w', res[name]['w'], 'h', res[name]['h'])
        if len(sys.argv) > 3:
            shaded(V, F, ax).save(f'{sys.argv[3]}-{name}.png')
    json.dump(res, open(out, 'w'))

main()
