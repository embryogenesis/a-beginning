// SPDX-License-Identifier: AGPL-3.0-or-later
// c10 focus check: at each day, at the body rung (1), the embryo's outline box on screen must sit near the middle of the free area and fill it.
// env C10_DAYS="28,30,..." C10_TAG, C10_SHOT=1 to write pictures shots/c10-focus-<tag>-d<day>.png ; C10_RUNGS="1" ; asserts print FAIL lines and throw at the end.
const DAYS = (process.env.C10_DAYS || '28,30,31.5,33,35,37,40,42,45,47,50,52,55,58').split(',').map(Number);
const TAG = process.env.C10_TAG || 'x';
export default async (page, shot) => {
  const bad = [];
  for (const d of DAYS) {
    await page.evaluate((dd) => {
      const w = window.womb;
      w.S.inst.D = dd; w.S.inst.dragAt = -99; w.S.inst.setSpans(w.env);
      w.view.set(w.S.scene, 1, w.S.inst, true);
      w.S.inst.update(1, w.env); w.S.inst.D = dd;
    }, d);
    await page.waitForTimeout(300);
    await page.evaluate(() => { const w = window.womb; const d = w.S.inst.D; w.S.inst.update(1, w.env); w.S.inst.D = d; });
    await page.waitForTimeout(200);
    const m = await page.evaluate(() => {
      const w = window.womb, e = w.env, G = w.S.inst.G(e), f = e.free;
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (const p of G.B.outline) { const q = e.toScreen(...G.W(p)); x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); }
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, sm = Math.min(f.w, f.h);
      return { dx: (cx - f.cx) / f.w, dy: (cy - f.cy) / f.h, fill: Math.max(x1 - x0, y1 - y0) / sm, inside: x0 >= f.x0 && x1 <= f.x1 && y0 >= f.y0 && y1 <= f.y1, w: e.width, h: e.height };
    });
    const ok = Math.abs(m.dx) <= 0.12 && Math.abs(m.dy) <= 0.12 && m.fill >= 0.45 && m.inside;
    console.log(`day ${d} ${m.w}x${m.h} dx ${(m.dx * 100).toFixed(1)}% dy ${(m.dy * 100).toFixed(1)}% fill ${(m.fill * 100).toFixed(0)}% inside ${m.inside} ${ok ? 'ok' : 'FAIL'}`);
    if (!ok) bad.push(d);
    if (process.env.C10_SHOT) await shot(`c10-focus-${TAG}-d${d}`);
  }
  if (bad.length) throw new Error('c10-focus FAIL at days ' + bad.join(','));
};
