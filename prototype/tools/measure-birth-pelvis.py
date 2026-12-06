# SPDX-License-Identifier: AGPL-3.0-or-later
#
# Measure proportions of an adult female pelvis (landmark distances) from the NIH 3D mesh "Sm Whole Pelvis.x3d" of entry
# 3DPX-014841 "Pelvis Bone Set, Female" (USUHS), CC BY-NC-SA 4.0 (sacrum, both hip bones, L4, L5, femur heads; CT of an
# anonymised patient). Only numbers are taken out (distances, angles, landmark coordinates in mm); no mesh and no traced
# outline is shipped. Usage (never from inside the dataset folder; parses coordinates only, executes nothing from the data):
#     python3 -I tools/measure-birth-pelvis.py <models>/nih3d-fetal-skull-female-pelvis/data <out-dir>
# Needs numpy only. <out-dir> gets debug PNGs of slices (to read landmarks by eye). Setting of the numbers: ONE adult
# female, bone only (no cartilage, no soft tissue): a specimen-standing measurement, not a living one.
import re, sys, zlib, struct
import numpy as np

def png(path, img):
    h, w = img.shape
    raw = b''.join(b'\x00' + bytes(img[y].tolist()) for y in range(h))
    def ch(t, d): c = struct.pack('>I', len(d)) + t + d; return c + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    open(path, 'wb').write(b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 0, 0, 0, 0)) + ch(b'IDAT', zlib.compress(raw)) + ch(b'IEND', b''))

def scatter(path, a, b, ca, cb, S=4, pad=10, ext=None):
    # a, b: coordinates (mm); image: a to the right, b down
    a0, b0 = a.min() - pad, b.min() - pad
    W = int((a.max() - a0 + pad) * S) + 1; H = int((b.max() - b0 + pad) * S) + 1
    img = np.full((H, W), 255, np.uint8)
    ix = ((a - a0) * S).astype(int); iy = ((b - b0) * S).astype(int)
    img[iy, ix] = 0
    for k in range(0, int(a.max() - a0), 10):  # a 10 mm grid of light dots
        for m in range(0, int(b.max() - b0), 10):
            img[min(H - 1, m * S), min(W - 1, k * S)] = 150
    png(path, img)
    return a0, b0

def main(d, out):
    s = open(d + '/Sm Whole Pelvis.x3d', errors='ignore').read()
    m = re.search(r"<Coordinate[^>]*point='([^']*)'", s)
    P = np.array(m.group(1).replace(',', ' ').split(), float).reshape(-1, 3)
    print('vertices', len(P), 'bbox', P.min(0).round(1), P.max(0).round(1))
    # sagittal slab around the middle (x = left-right in the file)
    mid = (P[:, 0].min() + P[:, 0].max()) / 2
    sl = P[np.abs(P[:, 0] - mid) < 2.5]
    print('midline slab points', len(sl))
    scatter(out + '/sag.png', sl[:, 1], sl[:, 2], 'y', 'z')
    # front view and the two others for orientation
    scatter(out + '/cor.png', P[::6, 0], P[::6, 2], 'x', 'z', S=3)
    scatter(out + '/top.png', P[::6, 0], P[::6, 1], 'x', 'y', S=3)

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])


def sag2(d, out):
    # a labelled sagittal slab: cranial up, front left, grid every 10 mm (every 50 mm darker); prints the origin of the grid
    s = open(d + '/Sm Whole Pelvis.x3d', errors='ignore').read()
    m = re.search(r"<Coordinate[^>]*point='([^']*)'", s)
    P = np.array(m.group(1).replace(',', ' ').split(), float).reshape(-1, 3)
    mid = (P[:, 0].min() + P[:, 0].max()) / 2
    sl = P[np.abs(P[:, 0] - mid) < 2.0]
    a = sl[:, 1]; b = -sl[:, 2]  # a: front (small) to back; b: cranial = small (up)
    S = 6
    a0 = np.floor(a.min() / 10) * 10 - 10; b0 = np.floor(b.min() / 10) * 10 - 10
    W = int((a.max() - a0 + 10) * S); H = int((b.max() - b0 + 10) * S)
    img = np.full((H, W), 255, np.uint8)
    for v in np.arange(a0, a.max() + 10, 10): img[:, int((v - a0) * S) % W] = 120 if round(v) % 50 == 0 else 225
    for v in np.arange(b0, b.max() + 10, 10): img[int((v - b0) * S) % H, :] = 120 if round(v) % 50 == 0 else 225
    img[((b - b0) * S).astype(int), ((a - a0) * S).astype(int)] = 0
    png(out + '/sag2.png', img)
    print('grid origin a0 b0 (mm, a = backward, b = downward/caudal -z)', a0, b0, 'size', W, H)

if len(sys.argv) > 3: sag2(sys.argv[1], sys.argv[2])


def medial(d, out):
    # the left half seen from the middle (its medial face), same frame and grid as sag2; shade = depth (near = dark)
    s = open(d + '/Sm Whole Pelvis.x3d', errors='ignore').read()
    P = np.array(re.search(r"<Coordinate[^>]*point='([^']*)'", s).group(1).replace(',', ' ').split(), float).reshape(-1, 3)
    for sgn, name in ((-1, 'medL'), (1, 'medR')):
        H = P[sgn * (P[:, 0] - 0) > 3]
        o = np.argsort(-sgn * H[:, 0])  # far (large |x|) first
        H = H[o]
        a = H[:, 1]; b = -H[:, 2]
        S = 4
        a0, b0 = -80.0, -130.0
        W = int((a.max() - a0 + 10) * S); Hh = int((b.max() - b0 + 10) * S)
        img = np.full((Hh, W), 255, np.uint8)
        for v in np.arange(a0, a.max() + 10, 10): img[:, int((v - a0) * S) % W] = 150 if round(v) % 50 == 0 else 235
        for v in np.arange(b0, b.max() + 10, 10): img[int((v - b0) * S) % Hh, :] = 150 if round(v) % 50 == 0 else 235
        sh = np.clip(40 + (abs(H[:, 0])) * 1.0, 0, 230).astype(np.uint8)
        img[((b - b0) * S).astype(int), ((a - a0) * S).astype(int)] = sh
        png(out + '/' + name + '.png', img)
    print('medial: px = (mm + 80) * 4 (a), (mm + 130) * 4 (b)')

if len(sys.argv) > 3: medial(sys.argv[1], sys.argv[2])
