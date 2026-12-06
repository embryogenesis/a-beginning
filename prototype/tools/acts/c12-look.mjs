// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: pictures at chosen moments and rungs. LOOK="r:q,r:q,..." (q < 0: the opening page at T = -q hours); names c12-look-<r>-<q>.
//   LOOK="1:0.5,0:1" node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1" --script tools/acts/c12-look.mjs --out shots/c12-look.png
export default async (page, shot) => {
  await page.waitForTimeout(300);
  const tag = (await page.viewportSize()).width < 600 ? 'p' : '';
  for (const it of (process.env.LOOK || '1:0.5').split(',')) {
    const [r, q] = it.split(':').map(Number);
    await page.evaluate(([r, q]) => { const w = window.womb, i = w.S.inst; if (q < 0) { i.stage = 1; i.T = -q; } else { i.stage = 2; i.q = q; } i.dragAt = i.life + 99; w.view.set(w.S.scene, r, i, true); }, [r, q]);
    await page.waitForTimeout(350);
    await shot('c12-look' + tag + '-' + r + '-' + String(q).replace('.', '').replace('-', 'T'));
  }
};
