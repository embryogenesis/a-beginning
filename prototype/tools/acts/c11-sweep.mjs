// SPDX-License-Identifier: AGPL-3.0-or-later
// c11: every half week from 10 to 40 and a spread of scene seconds, with the plays set going: no NaN in the geometry, and
// elements(), describe(), actions(), size(), band() answer. Start: ?scene=c11&t=1&nodialog=1
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page) => {
  const r = await page.evaluate(() => {
    const s = window.womb.S.inst, e = window.womb.env;
    let n = 0, bad = [];
    const finite = (G) => [G.B.crown, G.B.rump, G.B.headC, G.B.belly, G.B.bounds && [G.B.bounds.x, G.B.bounds.y, G.B.bounds.r], G.cy, G.a, G.b].flat().every((x) => Number.isFinite(x));
    for (let w = 10; w <= 40.01; w += 0.5) {
      for (const t of [3, 17.3, 41, 77.7, 130, 222.2, 301.9]) {
        for (const mode of [0, 1, 2, 3]) {
          s.w = w; s.dragAt = s.life + 1e9; s.life = t;
          s.touching = false; s.stroking = mode === 1; s.touchAmt = mode === 1 ? 1 : 0; s.touchY = 0;
          s.dayOn = mode === 2; s.dayH = 6 + t % 24;
          s.lightT0 = mode === 3 ? t - 2 : -99; s.voice = mode === 3 ? { kind: 'her', t0: t - 1, resp: true, arrive: 0.5, mode: w > 35.5 && w < 37.5 ? 'talk' : 'tone' } : null;
          s._gk = null;
          try {
            const G = s.geo(e);
            if (!finite(G)) bad.push('nan w' + w + ' t' + t + ' m' + mode);
            s.elements(e); s.describe(e); s.actions(); s.size(); s.band(); s.state(); s.legendRows(G);
            n++;
          } catch (err) { bad.push('throw w' + w + ' t' + t + ' m' + mode + ' ' + err.message); }
        }
      }
    }
    return { n, bad: bad.slice(0, 8), nbad: bad.length };
  });
  console.log(JSON.stringify(r));
  assert(r.nbad === 0, 'errors: ' + JSON.stringify(r.bad));
};
