// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?scene=c0&nodialog=1&still=1 size=1280x800 secs=104
// c0: the line walked at the first rungs: the weeks before birth, the birth, the years. Checks that the egg never moves on the screen at a rung,
// that the mother's mother no longer stands round the daughter once she is born, and that she is gone once the years begin.
//   node tools/shot.mjs --url "?scene=c0&nodialog=1&still=1" --script tools/acts/c0-walk.mjs --out shots/c0-walk-end.png [--size 390x844]
// Pictures: shots/c0-l-<rung>-<place>.png (c0-l-p-... at phone width). C0_RUNGS=0,1 picks the rungs.
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export const PLACES = [['w04', 0], ['w08', 0.027], ['w12', 0.0541], ['w20', 0.1082], ['w30', 0.1759], ['w38', 0.229], ['b25', 0.2413], ['b50', 0.2525], ['b75', 0.2638], ['born', 0.275],
  ['y0_5', 0.2821], ['y1', 0.2892], ['y1_4', 0.2949], ['y2', 0.3034], ['y3', 0.3176], ['y6', 0.3603], ['y10', 0.4172], ['y13', 0.4598], ['y20', 0.5593], ['y22', 0.5877], ['y30', 0.7015], ['y40', 0.8436], ['y51', 1]];
export default async (page, shot) => {
  const ph = page.viewportSize().width < 500 ? 'p-' : '';
  for (const r of (process.env.C0_RUNGS ?? '0,1,2,3').split(',').map(Number)) {
    await page.evaluate((r) => window.womb.view.set(window.womb.S.scene, r, window.womb.S.inst, true), r);
    let first = null;
    for (const [n, U] of PLACES.filter(([n]) => !process.env.C0_PLACES || process.env.C0_PLACES.split(",").includes(n))) {
      await page.evaluate((U) => { const i = window.womb.S.inst; queueMicrotask(window.womb.dirty); i.U = U; i.dragAt = i.life + 60; }, U);
      await page.waitForTimeout(r ? 1100 : 600);
      const q = await page.evaluate(() => { const i = window.womb.S.inst; queueMicrotask(window.womb.dirty); return { at: i.eggScreen(i.e), g: i.boxes.g, d: i.boxes.d, Y: i.Y, B: i.B }; });
      first ??= q.at;
      assert(Math.hypot(q.at[0] - first[0], q.at[1] - first[1]) < 0.6, `the egg moved at rung ${r}, ${n}: ${first} -> ${q.at}`);
      if (r === 0 && q.B >= 1 && q.g) assert(q.g.x0 > q.d.x1 - 2, `the daughter still overlaps her mother at ${n}: ${q.g.x0} < ${q.d.x1}`);
      if (r === 0 && q.B >= 1) assert(!q.g, 'the mother\'s mother is still there at ' + n);
      await shot(`c0-l-${ph}${r}-${n}`);
    }
  }
};
