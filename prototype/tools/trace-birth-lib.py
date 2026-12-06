# SPDX-License-Identifier: AGPL-3.0-or-later
# Mesh reading and drawing helpers for tools/trace-birth-outlines.py (parses coordinates only, executes nothing from the data).
import re, math
import numpy as np
import cv2

def load(path):
    s = open(path, errors='ignore').read()
    V, F, off = [], [], 0
    for sh in re.finditer(r'<IndexedFaceSet.*?</IndexedFaceSet>', s, re.S):
        t = sh.group(0)
        ci = re.search(r"coordIndex=['\"]([^'\"]+)", t)
        co = re.search(r"<Coordinate[^>]*point=['\"]([^'\"]+)", t)
        if not ci or not co: continue
        v = np.array([float(x) for x in re.split(r'[\s,]+', co.group(1).strip()) if x]).reshape(-1, 3)
        poly = []
        for i in [int(x) for x in re.split(r'[\s,]+', ci.group(1).strip()) if x]:
            if i == -1:
                for k in range(1, len(poly) - 1): F.append([poly[0] + off, poly[k] + off, poly[k + 1] + off])
                poly = []
            else: poly.append(i)
        V.append(v); off += len(v)
    return np.vstack(V), np.array(F)

def section(V, F, axis, val):
    """closed loops of the mesh cut by the plane V[:,axis]=val (list of (n,3) arrays)"""
    d = V[:, axis] - val
    tri = F[(np.sign(d[F]).min(1) < 0) & (np.sign(d[F]).max(1) >= 0)]
    segs = {}
    for t in tri:
        pts = []
        for a, b in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0])):
            if (d[a] < 0) != (d[b] < 0):
                k = d[a] / (d[a] - d[b]); pts.append((min(a, b), max(a, b), V[a] + k * (V[b] - V[a])))
        if len(pts) == 2:
            ka, kb = pts[0][:2], pts[1][:2]
            segs.setdefault(ka, []).append((kb, pts[1][2], pts[0][2])); segs.setdefault(kb, []).append((ka, pts[0][2], pts[1][2]))
    used, loops = set(), []
    for k0 in segs:
        if k0 in used: continue
        loop = []; cur = k0; prev = None
        while True:
            used.add(cur)
            nxt = None
            for nk, pn, pc in segs[cur]:
                if nk != prev and nk not in used: nxt = (nk, pc); break
            if nxt is None:
                for nk, pn, pc in segs[cur]:
                    if nk != prev: nxt = (nk, pc); break
            loop.append(nxt[1] if nxt else None)
            if nxt is None or nxt[0] == k0 or nxt[0] in used and nxt[0] != cur and len(loop) > 3 and nxt[0] == k0: break
            prev, cur = cur, nxt[0]
            if cur in used and cur != k0: break
        loop = [p for p in loop if p is not None]
        if len(loop) > 8: loops.append(np.array(loop))
    return loops

def raster(P2, F, S, pad=20, lo=None, hi=None):
    """mask of the triangles of the mesh projected to the 2-d points P2 (n,2), S px per unit"""
    lo = P2.min(0) if lo is None else lo; hi = P2.max(0) if hi is None else hi
    W = int((hi[0] - lo[0]) * S) + 2 * pad; H = int((hi[1] - lo[1]) * S) + 2 * pad
    m = np.zeros((H, W), np.uint8)
    px = (P2[F] - lo) * S + pad
    for t in px: cv2.fillConvexPoly(m, t.astype(np.int32), 255)
    return m, lo, S, pad

def contours(m, eps=1.0):
    cs, hier = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    out = []
    for i, c in enumerate(cs):
        if cv2.contourArea(c) < 40: continue
        out.append((cv2.approxPolyDP(c, eps, True)[:, 0, :].astype(float), hier[0][i][3] >= 0, cv2.contourArea(c)))
    return out

def parts(path):
    """each IndexedFaceSet of the file as its own (V, F)"""
    s = open(path, errors='ignore').read()
    out = []
    for sh in re.finditer(r'<IndexedFaceSet.*?</IndexedFaceSet>', s, re.S):
        t = sh.group(0)
        ci = re.search(r"coordIndex=['\"]([^'\"]+)", t); co = re.search(r"<Coordinate[^>]*point=['\"]([^'\"]+)", t)
        if not ci or not co: continue
        v = np.array([float(x) for x in re.split(r'[\s,]+', co.group(1).strip()) if x]).reshape(-1, 3)
        F = []; poly = []
        for i in [int(x) for x in re.split(r'[\s,]+', ci.group(1).strip()) if x]:
            if i == -1:
                for k in range(1, len(poly) - 1): F.append([poly[0], poly[k], poly[k + 1]])
                poly = []
            else: poly.append(i)
        out.append((v, np.array(F)))
    return out

def components(V, F):
    """connected pieces of a mesh: list of (n_vertices, face index array), largest first"""
    par = list(range(len(V)))
    def find(a):
        while par[a] != a:
            par[a] = par[par[a]]; a = par[a]
        return a
    for a, b, c in F.tolist():
        ra, rb, rc = find(a), find(b), find(c)
        if ra != rb: par[rb] = ra
        rc = find(c); ra = find(a)
        if ra != rc: par[rc] = ra
    root = np.array([find(i) for i in range(len(V))])
    fr = root[F[:, 0]]
    ids, cnt = np.unique(fr, return_counts=True)
    order = np.argsort(-cnt)
    return [np.where(fr == ids[k])[0] for k in order]

def shade(V, F, ia, ib, ic, sa=1, sb=1, sc=1, S=3, pad=15, lo=None, hi=None):
    """lit picture of a mesh seen along axis ic (depth sign sc); picture axes: ia right (sign sa), ib down (sign sb)"""
    A = V[:, ia] * sa; B = V[:, ib] * sb; Z = V[:, ic] * sc
    lo = np.array([A.min(), B.min()]) if lo is None else lo; hi = np.array([A.max(), B.max()]) if hi is None else hi
    W = int((hi[0] - lo[0]) * S) + 2 * pad; H = int((hi[1] - lo[1]) * S) + 2 * pad
    P = np.stack([A, B, Z], 1)
    tri = P[F]
    n = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); n /= (np.linalg.norm(n, axis=1)[:, None] + 1e-12)
    order = np.argsort(tri[:, :, 2].mean(1))
    L = np.array([-0.4, -0.5, 0.77]); L /= np.linalg.norm(L)
    sh = 0.3 + 0.7 * np.abs(n @ L)
    px = (tri[:, :, :2] - lo) * S + pad
    img = np.full((H, W, 3), 255, np.uint8)
    for i in order:
        v = int(235 * sh[i]); cv2.fillConvexPoly(img, px[i].astype(np.int32), (v, v, min(255, v + 12)))
    return img, lo, S, pad
