# SPDX-License-Identifier: AGPL-3.0-or-later
#
# Trace outlines of an adult female pelvis for chapter 12 (src/scenes/figures-birth.js, between the TRACE markers).
# Dataset: NIH 3D Print Exchange 3DPX-014841 "Pelvis Bone Set, Female" (Mateo RB, Brenan K, Granite G, Dept. of Surgery,
# USUHS, Bethesda), clinical CT of one anonymised patient, CC BY-NC-SA 4.0. Files used: "Sm Whole Pelvis.x3d" (sacrum, both
# hip bones, L4, L5, proximal femora, articulated) and "Sm L Os Coxa.x3d" (one hip bone). The traced outlines are shipped
# as plain coordinates under the same licence; no mesh is shipped.
#
# Usage (never from inside the dataset folder; parses coordinates only, executes nothing from the data):
#     python3 -I tools/trace-birth-outlines.py <models>/nih3d-fetal-skull-female-pelvis/data <out.json> [<debug-dir>]
# Needs numpy and cv2. Output frame, mm as scanned (no scaling): u to her back, v down, the scan's own tilt kept
# ("sag" and "hip": the side view; "ring": three levels along the canal, u across, v front to back, front up).
import importlib.util, itertools, json, sys
import numpy as np, cv2

here = __file__.rsplit('/', 1)[0]
spec = importlib.util.spec_from_file_location('lib', here + '/trace-birth-lib.py'); lib = importlib.util.module_from_spec(spec); spec.loader.exec_module(lib)

def resample(p, n, closed=True):
    q = np.vstack([p, p[:1]]) if closed else p
    c = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))])
    t = np.linspace(0, c[-1], n + (0 if closed else 1))[: n if closed else None]
    return np.stack([np.interp(t, c, q[:, 0]), np.interp(t, c, q[:, 1])], 1)

def smooth(p, k=2):
    for _ in range(k):
        p = (np.roll(p, 1, 0) + 2 * p + np.roll(p, -1, 0)) / 4
    return p

def simplify(p, n):  # smooth, resample, round to 0.1 mm
    p = smooth(resample(p, max(n * 3, 60)), 3)
    return np.round(resample(p, n), 1).tolist()

def main(d, out, dbg=None):
    V, F = lib.load(d + '/Sm Whole Pelvis.x3d')
    res = {'source': '3DPX-014841 Pelvis Bone Set, Female (Mateo, Brenan, Granite; USUHS), CC BY-NC-SA 4.0; one adult woman, CT, bone only'}
    # --- mid-sagittal section of the articulated pelvis (plane x = 0, the file's middle)
    loops = lib.section(V, F, 0, 0.0)
    sag = []
    for l in loops:
        p = np.stack([l[:, 1], -l[:, 2]], 1)
        if len(p) < 30: continue
        c = p.mean(0)
        sag.append({'c': [round(float(c[0]), 1), round(float(c[1]), 1)], 'pts': simplify(p, int(min(150, max(24, len(p) / 8))))})
    res['sag'] = sag
    # --- one hip bone seen from the middle (its medial face): outline and holes
    P, PF = lib.load(d + '/Sm L Os Coxa.x3d'); P = P + np.array([69., -6., -4.])  # placed in the frame of the whole pelvis (found by matching)
    S = 6
    m, lo, S, pad = lib.raster(np.stack([P[:, 1], -P[:, 2]], 1), PF, S)
    hip = []
    for c, hole, area in lib.contours(m, 0.8):
        q = (c - pad) / S + lo
        hip.append({'hole': bool(hole), 'pts': simplify(q, 150 if not hole else 40)})
    res['hip'] = hip
    # --- the view along the canal: three slabs of the bony pelvis (both hip bones and the sacrum with the tail bone, parts placed
    # in the frame of the whole pelvis by matching) seen along the normal of the plane of the inlet, the middle and the outlet
    T = {'Sm R Os Coxa': (-66., -7., -8.), 'Sm Sacrum Cocc': (0., 35., 22.)}
    Vs, Fs, off = [P], [PF], len(P)
    for f, t in T.items():
        Q, QF = lib.load(d + '/' + f + '.x3d'); Vs.append(Q + np.array(t)); Fs.append(QF + off); off += len(Q)
    VV, FF = np.vstack(Vs), np.vstack(Fs)
    unit = lambda a: a / np.linalg.norm(a)
    PM, ST, AR, TP, SPN = [np.array(a, float) for a in ((-12.5, 34.), (-50., -66.), (-32., -90.), (48., -56.), (22., -62.))]  # (y, z): promontory, top of the symphysis (back), lower margin of it, tail bone tip, ischial spine
    def normal(c):
        n = np.array([-c[1], c[0]]); return -n if n[1] > 0 else n
    n_in, n_out = normal(unit(ST - PM)), normal(unit(TP - AR)); n_mid = unit(n_in + n_out)
    res['planes'] = {'in': n_in.round(4).tolist(), 'mid': n_mid.round(4).tolist(), 'out': n_out.round(4).tolist()}
    res['ring'] = {}
    for name, n, pt, a, b in (('in', n_in, PM, 4, 12), ('mid', n_mid, SPN, 22, 8), ('out', n_out, AR, 8, 30)):
        s = VV[:, 1] * n[0] + VV[:, 2] * n[1] - (pt @ n)
        ok = (s[FF] >= -a).all(1) & (s[FF] <= b).all(1)
        bv = np.array([n[1], -n[0]]); bv = -bv if bv[0] < 0 else bv  # in the plane, toward her back
        P2 = np.stack([VV[:, 0], VV[:, 1] * bv[0] + VV[:, 2] * bv[1]], 1)
        m, lo, S, pad = lib.raster(P2, FF[ok], 4, lo=np.array([-120., -110.]), hi=np.array([120., 110.]))
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
        res['ring'][name] = [{'hole': bool(h), 'pts': simplify((c - pad) / S + lo, int(min(130, max(20, len(c) / 4))))} for c, h, ar in lib.contours(m, 0.8) if ar > 120]
        # the opening the child passes: the inlet's is the hole of the ring; for the other two the bony pieces do not close, so it is
        # the hull of the pieces drawn in by about 7 mm (the ligaments close the gap in the living pelvis): ours
        cs = lib.contours(m, 0.8)
        if name == 'in':
            mc = cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (47, 47)))  # shut the gaps at the sacro-iliac joints
            ff = mc.copy(); seed = (mc.shape[1] // 2, int(mc.shape[0] * 0.45)); cv2.floodFill(ff, np.zeros((mc.shape[0] + 2, mc.shape[1] + 2), np.uint8), seed, 128)
            ap = max(cv2.findContours((ff == 128).astype(np.uint8) * 255, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)[:, 0, :].astype(float)
        else:
            pts = np.vstack([c for c, h, ar in cs if not h and ar > 150]).astype(np.float32)
            hull = cv2.convexHull(pts)[:, 0, :]
            mk = np.zeros(m.shape, np.uint8); cv2.fillPoly(mk, [hull.astype(np.int32)], 255)
            mk = cv2.erode(mk, np.ones((29, 29), np.uint8))
            ap = max(cv2.findContours(mk, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)[:, 0, :].astype(float)
        res['ring'][name].append({'hole': True, 'ap': True, 'pts': simplify((ap - pad) / S + lo, 60)})
        if dbg: cv2.imwrite(dbg + '/ring_' + name + '.png', 255 - m)
    json.dump(res, open(out, 'w'), separators=(',', ':'))
    print('sag loops', [(s['c'], len(s['pts'])) for s in sag]); print('ring',{k:[(r['hole'],len(r['pts'])) for r in v] for k,v in res['ring'].items()}); print('hip', [(h['hole'], len(h['pts'])) for h in hip])

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)
