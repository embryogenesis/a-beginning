// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: the pictures to look at after a round: places along the one line (x 0..1) on rungs 1 and 3 (wide) / 1 and 3 (phone).
// Same moments as c12-eye.mjs but fewer; names shots/c12-all[p]-<rung>-<x>.png.  RUNGS="1,3" QS="..." (places on the line) to change.
export default async (page, shot) => {
  await page.waitForTimeout(400);
  const phone = (await page.viewportSize()).width < 600;
  const rungs = (process.env.RUNGS || '1,3').split(',').map(Number);
  const qs = (process.env.QS || (phone ? '0.03,0.2,0.42,0.6,0.85,1' : '0,0.03,0.2,0.4,0.47,0.55,0.62,0.7,0.77,0.85,0.92,1')).split(',').map(Number);
  for (const r of rungs) for (const q of qs) {
    await page.evaluate(([r, q]) => { const w = window.womb, i = w.S.inst; i.x = q; i.dragAt = i.life + 99; w.view.set(w.S.scene, r, i, true); }, [r, q]);
    await page.waitForTimeout(500);
    await shot('c12-all' + (phone ? 'p' : '') + '-' + r + '-' + String(q).replace('.', ''));
  }
};
