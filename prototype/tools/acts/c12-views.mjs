// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: pictures at chosen places on the one line (x 0..1) and rungs, after the view has settled.
//   node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1&t=3" --script tools/acts/c12-views.mjs --out shots/c12-views-end.png
//   VIEWS="0:0,0:0.5,1:0.3" picks rung:x pairs; add --size 390x844 for the phone.
export default async (page, shot) => {
  await page.waitForTimeout(400);
  const phone = (await page.viewportSize()).width < 600;
  const list = (process.env.VIEWS || '1:0,1:0.2,1:0.4,1:0.5,1:0.6,1:0.7,1:0.8,1:0.9,1:1,0:0,0:0.6,0:1').split(',');
  for (const it of list) {
    const [r, q] = it.split(':').map(Number);
    await page.evaluate(([r, q]) => { const i = window.womb.S.inst; i.x = q; i.dragAt = i.life + 99; window.womb.view.set(window.womb.S.scene, r, i, true); }, [r, q]);
    await page.waitForTimeout(500);
    await shot('c12-v' + (phone ? 'p' : '') + '-' + r + '-' + String(q).replace('.', ''));
  }
};
