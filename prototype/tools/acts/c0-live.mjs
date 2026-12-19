// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?scene=c0&nodialog=1 size=1280x800 secs=52
// c0: the clock left to run: the weeks before birth, the birth and the years follow one another by themselves; frames a second at every rung.
//   node tools/shot.mjs --url "?scene=c0&nodialog=1" --script tools/acts/c0-live.mjs --out shots/c0-live.png
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page) => {
  const at = () => page.evaluate(() => { const i = window.womb.S.inst; queueMicrotask(window.womb.dirty); return { U: i.U, Y: i.Y, B: i.B, life: i.life }; });
  let born = null, years = null, last = -1;
  for (let k = 0; k < 90; k++) {
    await page.waitForTimeout(500);
    const q = await at();
    assert(q.U >= last, 'the line never runs back'); last = q.U;
    if (born === null && q.B > 0) born = q.life;
    if (years === null && q.Y > 0) { years = q.life; break; }
  }
  console.log('birth begins at', born?.toFixed(1), 's, the years at', years?.toFixed(1), 's');
  assert(born > 24 && born < 32 && years - born > 4 && years - born < 8, 'the pace before and at birth');
  for (const [r, U] of [[0, 0.2], [0, 0.25], [0, 0.6], [1, 0.2], [2, 0.11], [3, 0.5], [4, 0.5]]) {
    await page.evaluate(([r, U]) => { const w = window.womb, i = w.S.inst; queueMicrotask(w.dirty); i.U = U; i.dragAt = -99; w.view.set(w.S.scene, r, i, true); }, [r, U]);
    await page.waitForTimeout(400);
    const f = await page.evaluate(() => new Promise((ok) => { let n = 0; const t0 = performance.now(); const go = () => { n++; performance.now() - t0 < 2000 ? requestAnimationFrame(go) : ok((n * 1000) / (performance.now() - t0)); }; requestAnimationFrame(go); }));
    console.log('rung', r, 'U', U, f.toFixed(1), 'fps');
  }
};
