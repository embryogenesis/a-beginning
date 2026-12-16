// SPDX-License-Identifier: AGPL-3.0-or-later
// C8 hand-over: the opening of chapter 8 beside the last frame of chapter 7. For each rung, chapter 8 at 0, 1, 2, 4 and 8 seconds of the weeks clock
// (s = 6 + 0.01466 t) and at the first three stops of its line (6a, 6b, 7); chapter 7 at day 13 at the middle rung.
// Env: RUNGS="0,1,2,3,4" (default all), SECS="0,1,2,4,8", STOPS="6,6.4,7", C7=1 (also the chapter 7 pictures), PREFIX="c8-join-seq-"
// Run: node tools/shot.mjs --url "?scene=c8&still=1&nodialog=1" --script tools/acts/c8-join-seq.mjs --out shots/c8-join-seq-end.png
export default async (page, shot) => {
  const prefix = process.env.PREFIX ?? 'c8-join-seq-';
  const secs = (process.env.SECS ?? '0,1,2,4,8').split(',').map(Number);
  const stops = (process.env.STOPS ?? '6,6.4,7').split(',').map(Number);
  const n = await page.evaluate(() => window.womb.S.scene.rungs.length);
  const rungs = process.env.RUNGS ? process.env.RUNGS.split(',').map(Number) : Array.from({ length: n }, (_, i) => i);
  const set = async (r, s) => {
    await page.evaluate(([r, s]) => { const w = window.womb, I = w.S.inst; I.s = s; I.dragAt = I.life + 60; w.view.set(w.S.scene, r, I, true); }, [r, s]);
    await page.waitForTimeout(500);
  };
  for (const r of rungs) {
    for (const t of secs) { await set(r, 6 + 0.01466 * t); await shot(`${prefix}r${r}-t${t}`); }
    for (const s of stops) { await set(r, s); await shot(`${prefix}r${r}-s${String(s).replace('.', '_')}`); }
  }
  if (process.env.C7) {
    await page.evaluate(() => window.womb.goScene('c7'));
    await page.waitForTimeout(700);
    await page.evaluate(() => { const w = window.womb, I = w.S.inst; I.D = 13; I.dragAt = I.life + 60; w.view.set(w.S.scene, 1, I, true); });
    await page.waitForTimeout(700);
    await shot(prefix + 'c7-day13');
  }
};
