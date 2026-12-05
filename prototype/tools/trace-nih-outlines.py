# SPDX-License-Identifier: AGPL-3.0-or-later
#
# Trace side-view outlines and surface creases from the NIH 3D Carnegie embryo surface meshes.
#
# Usage (never run it from inside the dataset folder; it executes nothing from the data, only parses coordinates):
#     python3 -I tools/trace-nih-outlines.py <path-to>/models/nih3d-carnegie-embryo-meshes/data <out.json> [<debug-dir>]
# <debug-dir> (optional) receives one PNG per stage with the traced lines over a 0.1-unit grid, to read landmarks by eye.
# Needs numpy, Pillow and opencv (cv2). The prototype itself never reads the dataset at run time: the result of this
# script was pasted into src/scenes/figures-body.js as plain coordinate arrays (TRACE).
#
# Dataset: NIH 3D Print Exchange entries 3DPX-016950 to 3DPX-016955, "Carnegie Human Embryo" stages 12, 14, 16, 18, 20, 23,
# submitted by K. Browne (NIAID BCBB), derived from the Virtual Human Embryo Project (LSUHSC), licensed CC BY 4.0.
# Changes made here: each mesh is turned to a side view (head up, ventral side left), its silhouette and its depth
# creases are traced and simplified to a few hundred points, and the lot is scaled so that the longest chord of the
# silhouette is 1.0.
#
# Method: parse every IndexedFaceSet; principal axes of the vertices; the view runs along the shortest axis; the per-stage
# turn (CFG: degrees, mirrored-or-not) was chosen by eye so that the head is up and the ventral side left; the mesh is
# drawn with a depth buffer (far to near); the silhouette is the largest contour of the mask; creases are the places where
# the depth map jumps (limb in front of trunk, ear, hand), thinned to one-pixel lines and followed into polylines.
import json
import math
import re
import sys

import cv2
import numpy as np

FILES = {12: 'Stage_12.x3d', 14: 'Stage_14.x3d', 16: 'Stage_16.x3d', 18: 'Stage18.x3d', 20: 'Stage20.x3d', 23: 'Stage23.x3d'}
CFG = {12: (270, False, True), 14: (270, False), 16: (270, False), 18: (270, True), 20: (90, True), 23: (270, True)}
W = 900
CLOSE = {12: 71}  # stage 12 mesh is open at the pharynx (segmentation cut): its silhouette is closed over the gap
GTH = 0.12
PAD = 12


def load(path):
    s = open(path, errors='ignore').read()
    V, F, off = [], [], 0
    for sh in re.finditer(r'<IndexedFaceSet.*?</IndexedFaceSet>', s, re.S):
        t = sh.group(0)
        ci = re.search(r"coordIndex=['\"]([^'\"]+)", t)
        co = re.search(r"<Coordinate[^>]*point=['\"]([^'\"]+)", t)
        if not ci or not co:
            continue
        v = np.array([float(x) for x in re.split(r'[\s,]+', co.group(1).strip()) if x]).reshape(-1, 3)
        poly = []
        for i in [int(x) for x in re.split(r'[\s,]+', ci.group(1).strip()) if x]:
            if i == -1:
                for k in range(1, len(poly) - 1):
                    F.append([poly[0] + off, poly[k] + off, poly[k + 1] + off])
                poly = []
            else:
                poly.append(i)
        V.append(v)
        off += len(v)
    return np.vstack(V), np.array(F)


def canonical(V, F, rot, mir, post=False):
    X = V - V.mean(0)
    w, E = np.linalg.eigh(np.cov(X.T))
    P = X @ E[:, ::-1]
    if mir:
        P[:, 0] *= -1
        P[:, 2] *= -1
        F = F[:, [0, 2, 1]]
    a = math.radians(rot)
    c, s = math.cos(a), math.sin(a)
    P[:, :2] = P[:, :2] @ np.array([[c, -s], [s, c]]).T
    if post:  # seen from the other side: mirror left-right and reverse depth
        P[:, 0] *= -1
        P[:, 2] *= -1
        F = F[:, [0, 2, 1]]
    return P, F


def zbuffer(P, F):
    mn = P[:, :2].min(0)
    mx = P[:, :2].max(0)
    sc = (W - 2 * PAD) / (mx - mn).max()
    H = int((mx[1] - mn[1]) * sc) + 2 * PAD
    tri = P[F]
    z = tri[:, :, 2].mean(1)
    order = np.argsort(z)
    px = (tri[:, :, :2] - mn) * sc + PAD
    px[:, :, 1] = H - px[:, :, 1]
    zr = (P[:, 2].min(), P[:, 2].max())
    zimg = np.zeros((H, W), np.float32)
    mask = np.zeros((H, W), np.uint8)
    for i in order:
        pts = px[i].astype(np.int32)
        cv2.fillConvexPoly(zimg, pts, float((z[i] - zr[0]) / (zr[1] - zr[0])))
        cv2.fillConvexPoly(mask, pts, 1)
    return zimg, mask


def shaded(P, F):
    """a lit picture of the mesh in the same frame as zbuffer(), for reading landmarks by eye in the debug PNG only"""
    mn = P[:, :2].min(0)
    mx = P[:, :2].max(0)
    sc = (W - 2 * PAD) / (mx - mn).max()
    H = int((mx[1] - mn[1]) * sc) + 2 * PAD
    tri = P[F]
    n = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0])
    n = n / (np.linalg.norm(n, axis=1)[:, None] + 1e-12)
    order = np.argsort(tri[:, :, 2].mean(1))
    L = np.array([-0.4, -0.5, 0.77])
    L /= np.linalg.norm(L)
    sh = 0.35 + 0.65 * np.abs(n @ L)
    px = (tri[:, :, :2] - mn) * sc + PAD
    px[:, :, 1] = H - px[:, :, 1]
    img = np.full((H, W, 3), 255, np.uint8)
    for i in order:
        v = int(235 * sh[i])
        cv2.fillConvexPoly(img, px[i].astype(np.int32), (v, v, min(255, v + 12)))
    return img


# Places of the arm and leg (base x, y, tip x, y) in the traced frame, read by eye from lit renderings (same numbers as LM in figures-body.js)
LIMB_SEEDS = {
    12: {'arm': (0.0, 0.05, 0.02, 0.07), 'leg': (-0.1, 0.34, -0.1, 0.4)},
    14: {'arm': (0.2, -0.01, 0.22, 0.06), 'leg': (-0.133, 0.25, -0.12, 0.3)},
    16: {'arm': (0.2, 0.0, 0.211, 0.07), 'leg': (-0.039, 0.267, -0.07, 0.3)},
    18: {'arm': (0.2, -0.03, 0.05, 0.033), 'leg': (0.15, 0.37, -0.04, 0.37)},
    20: {'arm': (0.089, -0.061, -0.078, 0.036), 'leg': (0.03, 0.33, -0.1, 0.47)},
    23: {'arm': (0.05, -0.067, -0.072, 0.011), 'leg': (0.0, 0.3, -0.167, 0.433)},
}
LIMB_THR = 0.035  # how far (depth map scaled 0..1) a limb stands out in front of the smoothed trunk surface


LIMB_THR_ST = {20: 0.025}


def limb_outline(zimg, mask, cx, cy, chord, seed, thr=LIMB_THR):
    """The outline of a limb as the part of the surface that stands out towards the viewer from a smoothed trunk surface,
    inside a disc round the limb's place. Returns (polygon in chord units, or None)."""
    bx, by, tx, ty = seed
    mx, my = (bx + tx) / 2, (by + ty) / 2
    rad = max(0.1, 0.75 * math.hypot(tx - bx, ty - by) + 0.06)
    valid = mask.astype(np.float32)
    sig = 0.06 * chord
    num = cv2.GaussianBlur(zimg * valid, (0, 0), sig)
    den = cv2.GaussianBlur(valid, (0, 0), sig) + 1e-6
    ex = zimg - num / den
    disc = np.zeros(mask.shape, np.uint8)
    cv2.circle(disc, (int(cx + mx * chord), int(cy + my * chord)), int(rad * chord), 1, -1)
    m = ((ex > thr) & (disc > 0) & (mask > 0)).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    n, lab, stats, cen = cv2.connectedComponentsWithStats(m)
    if n < 2:
        return None
    best = max(range(1, n), key=lambda k: stats[k, cv2.CC_STAT_AREA] - 0.5 * math.hypot(cen[k][0] - (cx + mx * chord), cen[k][1] - (cy + my * chord)) ** 2 / 50)
    comp = (lab == best).astype(np.uint8)
    cs, _ = cv2.findContours(comp, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    c = max(cs, key=cv2.contourArea).astype(np.float32)
    a = cv2.approxPolyDP(c, 1.5, True)[:, 0, :]
    pts = np.array([[(x - cx) / chord, (y - cy) / chord] for x, y in a])
    area = 0.5 * np.sum(pts[:, 0] * np.roll(pts[:, 1], -1) - np.roll(pts[:, 0], -1) * pts[:, 1])
    if area > 0:
        pts = pts[::-1]
    i0 = int(np.argmin(np.linalg.norm(pts - np.array([tx, ty]), axis=1)))  # start at the vertex nearest the limb's tip
    pts = np.roll(pts, -i0, 0)
    ring = np.vstack([pts, pts[:1]])
    cum = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(ring, axis=0), axis=1))])
    tt = np.linspace(0, cum[-1], 49)[:-1]
    return [[round(float(np.interp(t, cum, ring[:, 0])), 4), round(float(np.interp(t, cum, ring[:, 1])), 4)] for t in tt]


def thin(img):  # Zhang-Suen
    im = (img > 0).astype(np.uint8)
    while True:
        changed = False
        for step in (0, 1):
            p = np.pad(im, 1)
            P2, P3, P4, P5, P6, P7, P8, P9 = (p[:-2, 1:-1], p[:-2, 2:], p[1:-1, 2:], p[2:, 2:], p[2:, 1:-1], p[2:, :-2], p[1:-1, :-2], p[:-2, :-2])
            B = P2 + P3 + P4 + P5 + P6 + P7 + P8 + P9
            seq = [P2, P3, P4, P5, P6, P7, P8, P9, P2]
            A = sum(((seq[i] == 0) & (seq[i + 1] == 1)).astype(np.uint8) for i in range(8))
            if step == 0:
                c = (P2 * P4 * P6 == 0) & (P4 * P6 * P8 == 0)
            else:
                c = (P2 * P4 * P8 == 0) & (P2 * P6 * P8 == 0)
            rm = (im == 1) & (B >= 2) & (B <= 6) & (A == 1) & c
            if rm.any():
                im[rm] = 0
                changed = True
        if not changed:
            break
    return im


def follow(sk):
    """polylines (x, y) from a one-pixel skeleton: walk from an end (or anywhere on a loop) until stuck, then start again."""
    ys, xs = np.where(sk > 0)
    pts = set(zip(xs.tolist(), ys.tolist()))
    N8 = ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (1, -1), (-1, 1), (-1, -1))
    def free(q, seen):
        return [(q[0] + dx, q[1] + dy) for dx, dy in N8 if (q[0] + dx, q[1] + dy) in pts and (q[0] + dx, q[1] + dy) not in seen]
    seen, out = set(), []
    while True:
        rest = [q for q in pts if q not in seen]
        if not rest:
            break
        ends = [q for q in rest if len(free(q, seen)) <= 1]
        cur = ends[0] if ends else rest[0]
        path = [cur]
        seen.add(cur)
        while True:
            nx = free(cur, seen)
            if not nx:
                break
            cur = nx[0]
            path.append(cur)
            seen.add(cur)
        out.append(path)
    return out


def main(datadir, outjson, dbg=None):
    res = {}
    for st, fn in FILES.items():
        V, F = load(f'{datadir}/{fn}')
        P, F2 = canonical(V, F, *CFG[st])
        zimg, mask = zbuffer(P, F2)
        H = mask.shape[0]
        if st in CLOSE:
            k = CLOSE[st]
            mask = cv2.morphologyEx(np.pad(mask, k), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)))[k:-k, k:-k]
        cs, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        c = max(cs, key=cv2.contourArea)[:, 0, :].astype(np.float64)
        # longest chord (on a thinned set)
        sub = cv2.convexHull(c.astype(np.float32))[:, 0, :]
        d = np.linalg.norm(sub[:, None] - sub[None], axis=2)
        chord = d.max()
        # outline: resample 160 points by arclength from the top point, going left (ventral) first
        ap = cv2.approxPolyDP(c.astype(np.float32).reshape(-1, 1, 2), 1.0, True)[:, 0, :].astype(np.float64)
        area = 0.5 * np.sum(ap[:, 0] * np.roll(ap[:, 1], -1) - np.roll(ap[:, 0], -1) * ap[:, 1])
        if area > 0:  # screen coordinates (y down): positive area = clockwise on screen; want counter-clockwise (top, then left)
            ap = ap[::-1]
        i0 = int(np.argmin(ap[:, 1]))
        ap = np.roll(ap, -i0, 0)
        seg = np.linalg.norm(np.diff(np.vstack([ap, ap[:1]]), axis=0), axis=1)
        cum = np.concatenate([[0], np.cumsum(seg)])
        tt = np.linspace(0, cum[-1], 161)[:-1]
        ring = np.vstack([ap, ap[:1]])
        rs = np.stack([np.interp(tt, cum, ring[:, 0]), np.interp(tt, cum, ring[:, 1])], 1)
        # centre on the silhouette's bounding box
        x0, y0 = rs.min(0)
        x1, y1 = rs.max(0)
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        norm = lambda a: [[round(float((x - cx) / chord), 4), round(float((y - cy) / chord), 4)] for x, y in a]
        # creases
        zb = cv2.GaussianBlur(zimg, (0, 0), 0.7)
        gx = cv2.Sobel(zb, cv2.CV_32F, 1, 0, ksize=3)
        gy = cv2.Sobel(zb, cv2.CV_32F, 0, 1, ksize=3)
        e = (np.sqrt(gx ** 2 + gy ** 2) > GTH).astype(np.uint8)
        inner = cv2.erode(mask, np.ones((7, 7), np.uint8))
        e = e * inner
        e = cv2.dilate(e, np.ones((2, 2), np.uint8))
        sk = thin(e)
        lines = []
        for path in follow(sk):
            a = np.array(path, np.float32).reshape(-1, 1, 2)
            if cv2.arcLength(a, False) < 0.045 * chord:
                continue
            a = cv2.approxPolyDP(a, 1.6, False)[:, 0, :]
            if len(a) >= 2:
                lines.append(norm(a))
        limbs = {k: limb_outline(zimg, mask, cx, cy, chord, v, LIMB_THR_ST.get(st, LIMB_THR)) for k, v in LIMB_SEEDS[st].items()}
        res[st] = {'file': fn, 'limbs': limbs, 'verts': int(len(V)), 'chordPx': round(float(chord), 1), 'w': round(float((x1 - x0) / chord), 4), 'h': round(float((y1 - y0) / chord), 4),
                   'outline': norm(rs), 'creases': lines}
        print(st, fn, len(V), 'outline', len(rs), 'creases', len(lines), 'points', sum(len(l) for l in lines))
        if dbg:
            img = shaded(P, F2)
            for k in range(-6, 7):
                for (a, b) in ((cx + k * 0.1 * chord, None), (None, cy + k * 0.1 * chord)):
                    if a is not None:
                        cv2.line(img, (int(a), 0), (int(a), H), (225, 225, 240), 1)
                        cv2.putText(img, f'{k/10:.1f}', (int(a) + 2, 12), cv2.FONT_HERSHEY_SIMPLEX, 0.35, (150, 150, 200), 1)
                    else:
                        cv2.line(img, (0, int(b)), (W, int(b)), (225, 225, 240), 1)
                        cv2.putText(img, f'{k/10:.1f}', (2, int(b) - 2), cv2.FONT_HERSHEY_SIMPLEX, 0.35, (150, 150, 200), 1)
            cv2.polylines(img, [np.array(rs, np.int32).reshape(-1, 1, 2)], True, (0, 0, 0), 2)
            for k, l in limbs.items():
                if l:
                    cv2.polylines(img, [np.array([[x * chord + cx, y * chord + cy] for x, y in l], np.int32).reshape(-1, 1, 2)], True, (200, 0, 0), 2)
            for l in lines:
                cv2.polylines(img, [np.array([[x * chord + cx, y * chord + cy] for x, y in l], np.int32).reshape(-1, 1, 2)], False, (0, 90, 200), 1)
            cv2.imwrite(f'{dbg}/trace{st}.png', img)
    json.dump(res, open(outjson, 'w'), separators=(',', ':'))


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)
