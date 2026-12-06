# SPDX-License-Identifier: AGPL-3.0-or-later
# Draws the output of tools/acts/c12-fit.mjs --json: the cut bones and the child's head at each moment, in a grid (bones' frame, mm).
#   node tools/acts/c12-fit.mjs 0,0.2,0.5 --json | python3 -I tools/trace-birth-fitview.py out.png
import json, sys
from PIL import Image, ImageDraw
D = json.load(sys.stdin)
out = sys.argv[1]
k = 2.2; box = (-200, 130, -190, 140)  # x0, x1, y0, y1 in mm
W, H = int((box[1] - box[0]) * k), int((box[3] - box[2]) * k)
cols = 4; rows = (len(D) + cols - 1) // cols
im = Image.new('RGB', (W * cols, H * rows), 'white')
for n, f in enumerate(D):
    ox, oy = (n % cols) * W, (n // cols) * H
    d = ImageDraw.Draw(im)
    P = lambda p: (ox + (p[0] - box[0]) * k, oy + (p[1] - box[2]) * k)
    poly = lambda pts, **kw: d.polygon([P(p) for p in pts], **kw)
    poly(f['hip'], outline=(200, 200, 200))
    for key in ('legN', 'armN', 'trunk'):
        poly(f[key], outline=(230, 170, 120))
    poly(f['sac'], fill=(220, 200, 150), outline=(120, 90, 40))
    poly(f['sym'], fill=(220, 200, 150), outline=(120, 90, 40))
    poly(f['head'], outline=(200, 80, 40))
    for m in f['marks']:
        if len(m) > 1: d.line([P(p) for p in m], fill=(120, 60, 30))
    d.line([P(c['l']) for c in f['canal']], fill=(200, 120, 160)); d.line([P(c['r']) for c in f['canal']], fill=(200, 120, 160))
    r = f['row']
    d.text((ox + 6, oy + 4), 'q %.2f sac %s sym %s' % (r['q'], r['sac'], r['sym']), fill=(0, 0, 0))
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(180, 180, 180))
im.save(out)
