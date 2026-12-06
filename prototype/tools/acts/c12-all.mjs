// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: the pictures to look at after a round: every step at its start, middle and end on rungs 1 and 3 (wide) / 1 and 3 (phone).
// Same moments as c12-eye.mjs but fewer; names shots/c12-all[p]-<rung>-<q>.png.  RUNGS="1,3" QS="..." to change.
export default async (page, shot) => {
  await page.waitForTimeout(400);
  const phone = (await page.viewportSize()).width < 600;
  await page.getByRole('button', { name: 'The head’s way' }).click();
  const rungs = (process.env.RUNGS || '1,3').split(',').map(Number);
  const qs = (process.env.QS || (phone ? '0.05,0.35,0.6,0.84,1' : '0,0.1,0.2,0.35,0.5,0.62,0.76,0.82,0.88,1')).split(',').map(Number);
  for (const r of rungs) for (const q of qs) {
    await page.evaluate(([r, q]) => { const w = window.womb, i = w.S.inst; i.stage = 2; i.q = q; i.dragAt = i.life + 99; w.view.set(w.S.scene, r, i, true); }, [r, q]);
    await page.waitForTimeout(500);
    await shot('c12-all' + (phone ? 'p' : '') + '-' + r + '-' + String(q).replace('.', ''));
  }
};
