// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: pictures of the head's way at chosen places on the line and rungs, after the view has settled.
//   node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1&t=3" --script tools/acts/c12-views.mjs --out shots/c12-views-end.png
//   VIEWS="0:0,0:0.5,1:0.3" picks rung:q pairs (default: every step's start, middle, end at rungs 0 and 1); add --size 390x844 for the phone.
export default async (page, shot) => {
  await page.waitForTimeout(400);
  const phone = (await page.viewportSize()).width < 600;
  const list = (process.env.VIEWS || '1:0,1:0.1,1:0.3,1:0.5,1:0.65,1:0.76,1:0.84,1:0.9,1:0.97,0:0,0:0.6,0:1').split(',');
  await page.getByRole('button', { name: 'The head’s way' }).click();
  for (const it of list) {
    const [r, q] = it.split(':').map(Number);
    await page.evaluate(([r, q]) => { const i = window.womb.S.inst; i.q = q; i.dragAt = i.life + 99; window.womb.view.set(window.womb.S.scene, r, i, true); }, [r, q]);
    await page.waitForTimeout(500);
    await shot('c12-v' + (phone ? 'p' : '') + '-' + r + '-' + String(q).replace('.', ''));
  }
};
