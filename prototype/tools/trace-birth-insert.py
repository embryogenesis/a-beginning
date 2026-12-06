# SPDX-License-Identifier: AGPL-3.0-or-later
# Put the output of tools/trace-birth-outlines.py into src/scenes/figures-birth.js between the TRACE markers (coordinates only).
#     python3 -I tools/trace-birth-insert.py <trace.json> src/scenes/figures-birth.js
import json, sys
import numpy as np
r = json.load(open(sys.argv[1]))
def cen(p): return np.array(p).mean(0)
names = {}
for s in r['sag']:
    c = s['c']
    n = 'sym' if c[0] < -30 and c[1] > 50 else 'sac' if len(s['pts']) >= 100 else 'sacB' if c[0] > 40 and c[1] > -30 else 'l5sp' if abs(c[1] + 73) < 5 else 'l4' if c[0] < 0 and c[1] < -85 else 'l4sp' if abs(c[0] - 19.7) < 3 else 'l4sp2'
    names[n] = s['pts']
ring = {}
for k, v in r['ring'].items():
    ap = [c for c in v if c.get('ap')][0]['pts']
    c0 = cen(ap).tolist()
    ring[k] = {'c': [round(c0[0], 1), round(c0[1], 1)], 'ap': ap,
               'bone': [c['pts'] for c in v if not c['hole'] and len(c['pts']) >= 24],
               'gap': [c['pts'] for c in v if c['hole'] and not c.get('ap') and abs(np.array(c['pts'])[:, 0]).min() < 120 and len(c['pts']) >= 20 and np.ptp(np.array(c['pts']), 0).max() > 14]}
hip = {'out': [h for h in r['hip'] if not h['hole']][0]['pts'], 'hole': [h for h in r['hip'] if h['hole']][0]['pts']}
blob = json.dumps({'sag': names, 'hip': hip, 'ring': ring, 'planes': r['planes']}, separators=(',', ':'))
p = sys.argv[2]
s = open(p).read()
a, b = s.index('// TRACE-BEGIN'), s.index('// TRACE-END')
s = s[:a] + '// TRACE-BEGIN (written by tools/trace-birth-insert.py from tools/trace-birth-outlines.py; coordinates in mm of the scan, u to her back, v down)\nconst TRACE = ' + blob + ';\n' + s[b:]
open(p, 'w').write(s)
print(len(blob), 'bytes')
