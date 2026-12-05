// SPDX-License-Identifier: AGPL-3.0-or-later
// The seam from chapter 12 into chapter 13: the school's fourth step goes on over the strip of the first hour. Run on c13:
//   node tools/shot.mjs --url "?scene=c13&nodialog=1&still=1&t=3" --script tools/acts/c12-seam.mjs --out shots/c13-seam-card.png
// Holds the crayon words over the strip and checks that their card says whose division it is.
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  await page.waitForTimeout(400);
  const pos = await page.evaluate(() => {
    const i = window.womb.S.inst; const e = i.e;
    const el = i.elements(e).find((x) => x.id === 'school-step-4');
    if (!el) return null;
    const r = el.shape, a = e.toScreen(r.x0, r.y0), b = e.toScreen(r.x1, r.y1);
    return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 };
  });
  assert(pos, 'c13 has the card of the school’s fourth step');
  await page.mouse.move(pos.x, pos.y); await page.mouse.down(); await page.waitForTimeout(800);
  await shot('c13-seam-card');
  const txt = await page.evaluate(() => document.querySelector('#panel')?.innerText ?? '');
  assert(/Emerson/.test(txt) && /obstetrics divides/.test(txt), 'the card says whose division it is: ' + txt.slice(0, 120));
  await page.mouse.up(); await page.keyboard.press('Escape');
};
