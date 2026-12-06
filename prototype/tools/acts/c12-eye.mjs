// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: the pictures to look at: the opening page at three hours, and the head's way at the start, middle and end of each of the four
// steps, on every rung (0 her body, 1 the pelvis, 3 along the canal). Phone: --size 390x844 (fewer moments).
//   node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1&t=3" --script tools/acts/c12-eye.mjs --out shots/c12-eye-end.png
//   RUNGS="0,1,3" QS="0,0.1,..." EYE_ONLY=open|ways to limit it.
export default async (page, shot) => {
  await page.waitForTimeout(400);
  const phone = (await page.viewportSize()).width < 600;
  const tag = phone ? 'p' : '';
  const set = (r, q) => page.evaluate(([r, q]) => { const w = window.womb, i = w.S.inst; i.stage = 2; i.q = q; i.dragAt = i.life + 99; w.view.set(w.S.scene, r, i, true); }, [r, q]);
  const rungs = (process.env.RUNGS || (phone ? '1,3' : '0,1,3')).split(',').map(Number);
  const only = process.env.EYE_ONLY || '';
  if (only !== 'ways') {
    for (const T of [0, 4, 8.4]) for (const r of rungs.filter((x) => x < 3)) {
      await page.evaluate(([r, T]) => { const w = window.womb, i = w.S.inst; i.stage = 1; i.T = T; i.dragAt = i.life + 99; w.view.set(w.S.scene, r, i, true); }, [r, T]);
      await page.waitForTimeout(450);
      await shot('c12-eye' + tag + '-open-' + r + '-' + String(T).replace('.', ''));
    }
  }
  if (only !== 'open') {
    await page.getByRole('button', { name: 'The head’s way' }).click();
    const qs = (process.env.QS || (phone ? '0.05,0.35,0.6,0.84,1' : '0,0.1,0.19,0.2,0.35,0.49,0.5,0.63,0.75,0.76,0.88,1')).split(',').map(Number);
    for (const r of rungs) for (const q of qs) {
      await set(r, q);
      await page.waitForTimeout(450);
      await shot('c12-eye' + tag + '-' + r + '-' + String(q).replace('.', ''));
    }
  }
};
