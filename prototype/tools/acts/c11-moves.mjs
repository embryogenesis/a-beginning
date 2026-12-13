// SPDX-License-Identifier: AGPL-3.0-or-later
// c11: pictures of single movements. Finds, in the movement programme, a scene second at which each wanted movement is at its height
// for the given week, sets the scene to it, and takes a picture. Env: ONLY="12,hiccBout" to take one; RUNG=1.
const WANT = [
  [12, 'hiccup', 0.6], [12, 'handToFace', 0.85], [12, 'stretch', 0.8], [12, 'startle', 0.8], [13, 'tumble', 0.8],
  [14, 'push', 0.9], [14, 'step', 0.5], [18, 'smile', 0.9], [16, 'yawn', 0.9], [18, 'somer', 0.8], [20, 'somer', 0.8],
  [20, 'brace', 0.9], [24, 'grasp', 0.95], [25, 'yawn', 0.9], [28, 'lid', 0.5], [28, 'mouthOpen', 0.5], [30, 'kick', 1.0], [32, 'suck', 0.2],
  [36, 'push', 0.9], [38, 'state:qs'], [38, 'state:as'], [38, 'state:qa'], [38, 'state:aa'], [39, 'yawn', 0.9],
];
export default async (page, shot) => {
  const I = (fn, a) => page.evaluate(fn, a);
  const rung = Number(process.env.RUNG ?? 1);
  await I((r) => window.womb.view.set(window.womb.S.scene, r, window.womb.S.inst, true), rung);
  const only = process.env.ONLY;
  for (const [w, field, thr] of WANT) {
    const id = `${w}-${field.replace(':', '')}`;
    if (only && !only.split(';').includes(id)) continue;
    const t = await I(async ([w, field, thr]) => {
      const f = await import('/src/scenes/figures-womb.js');
      let best = null, bv = -1;
      for (let t = 5; t < 900; t += 0.2) {
        const M = f.programme(w, t, { free: Math.min(1, Math.max(0, (w < 13 ? 2.0 : w < 20 ? 1.5 : 1.3) - 1.08) / 1.62) });
        let v;
        if (field.startsWith('state:')) { v = M.state && M.state.id === field.slice(6) ? 1 : 0; if (v) { best = t + 1; break; } continue; }
        v = field === 'kick' ? M.kick : field === 'hiccup' ? (M.hiccBout ? M.hiccup : 0) : M[field] ?? 0;
        if (v > bv) { bv = v; best = t; }
        if (v >= thr) {
          let e = t; // the middle of the stretch where it stays at or above the threshold, less the second the picture takes
          for (let u = t; u < t + 20; u += 0.1) { const m = f.programme(w, u, { free: 0.5 }); const x = field === 'kick' ? m.kick : m[field] ?? 0; if (x >= thr) e = u; else break; }
          best = Math.max(t, (t + e) / 2 - 0.9); break;
        }
      }
      return best;
    }, [w, field, thr ?? 0]);
    await I(([w, t]) => { const s = window.womb.S.inst; s.w = w; s.dragAt = s.life + 1e6; s.touching = false; s.life = t - 0.1; s.touchAmt = 0; }, [w, t]);
    await page.waitForTimeout(w >= 12 ? 900 : 900);
    console.log(id, 't=', t);
    await shot(`c11-mv-${id}`);
  }
};
