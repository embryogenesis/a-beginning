// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: pictures at chosen places on the one line and rungs. LOOK="r:x,r:x,..." (x 0..1 along the line); names c12-look-<r>-<x>.
//   LOOK="1:0.5,0:1" node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1" --script tools/acts/c12-look.mjs --out shots/c12-look.png
export default async (page, shot) => {
  await page.waitForTimeout(300);
  const tag = (await page.viewportSize()).width < 600 ? 'p' : '';
  for (const it of (process.env.LOOK || '1:0.5').split(',')) {
    const [r, x] = it.split(':').map(Number);
    await page.evaluate(([r, x]) => { const w = window.womb, i = w.S.inst; i.x = x; i.dragAt = i.life + 99; w.view.set(w.S.scene, r, i, true); }, [r, x]);
    await page.waitForTimeout(350);
    await shot('c12-look' + tag + '-' + r + '-' + String(x).replace('.', ''));
  }
};
