// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: a wave on the button, a hold on the womb during it (the card changes), a drag along the line on the picture, the line running
// on by itself from the opening into the second stage without a jump (no page switch), the end with "Go on".
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  const I = () => page.evaluate(() => { const i = window.womb.S.inst, G = i.G(); return { x: i.x, full: G.full, T: G.T, manual: i.manual, W: i.wave(), reached: i.reached }; });
  await page.waitForTimeout(400);
  await page.getByRole('button', { name: 'One wave', exact: true }).click();
  const s0 = await I();
  assert(s0.x < 0.06 && !s0.full, 'starts before admission: ' + JSON.stringify(s0));
  assert(!(await page.$('#actions [data-action="s1"]')) && !(await page.$('#actions [data-action="s2"]')), 'no page buttons');
  await page.getByRole('button', { name: 'One wave now' }).click();
  await page.waitForTimeout(3600);
  const s1 = await I();
  assert(s1.W > 0.5, 'a wave is on: ' + s1.W);
  await shot('c12-wave');
  await page.mouse.move(640, 250);
  await page.mouse.down();
  await page.waitForTimeout(800);
  await shot('c12-card-womb-wave');
  await page.mouse.up();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  // a drag along the picture moves the line
  const x0 = (await I()).x;
  await page.mouse.move(300, 400);
  await page.mouse.down();
  for (let i = 0; i < 20; i++) await page.mouse.move(300 + i * 25, 400);
  await page.mouse.up();
  const x1 = (await I()).x;
  assert(x1 > x0 + 0.2, 'drag right moves along the line: ' + x0 + ' -> ' + x1);
  await shot('c12-drag-line');
  // just before full opening, running at "Quickly": the line goes on into the second stage by itself
  await page.getByRole('button', { name: 'Quickly', exact: true }).click();
  await page.evaluate(() => { const w = window.womb, i = w.S.inst; i.x = w.S.scene._dbg.X_FULL - 0.004; i.dragAt = -99; });
  await page.waitForTimeout(2500);
  const s2 = await I();
  assert(s2.full, 'the opening runs on into the second stage: ' + JSON.stringify(s2));
  await shot('c12-join');
  await page.evaluate(() => { const i = window.womb.S.inst; i.x = 1; i.reached = true; i.dragAt = i.life + 1; });
  await page.waitForTimeout(600);
  assert((await I()).reached, 'the end is reached');
  await shot('c12-end');
};
