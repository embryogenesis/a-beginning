// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: the pictures to look at: places along the one line (before admission, the opening at three hours, full opening, and the start,
// middle and end of each of the school's four steps), on every rung (0 her body, 1 the pelvis, 3 along the canal). Phone: --size 390x844.
//   node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1&t=3" --script tools/acts/c12-eye.mjs --out shots/c12-eye-end.png
//   RUNGS="0,1,3" XS="0,0.1,..." to change.
export default async (page, shot) => {
  await page.waitForTimeout(400);
  const phone = (await page.viewportSize()).width < 600;
  const tag = phone ? 'p' : '';
  const rungs = (process.env.RUNGS || (phone ? '1,3' : '0,1,3')).split(',').map(Number);
  const xs = (process.env.XS || (phone ? '0.03,0.2,0.4,0.6,0.8,1' : '0,0.03,0.06,0.2,0.39,0.4,0.45,0.51,0.6,0.63,0.7,0.74,0.77,0.85,0.92,1')).split(',').map(Number);
  for (const r of rungs) for (const x of xs) {
    await page.evaluate(([r, x]) => { const w = window.womb, i = w.S.inst; i.x = x; i.dragAt = i.life + 99; w.view.set(w.S.scene, r, i, true); }, [r, x]);
    await page.waitForTimeout(450);
    await shot('c12-eye' + tag + '-' + r + '-' + String(x).replace('.', ''));
  }
};
