// SPDX-License-Identifier: AGPL-3.0-or-later
// c0: the line by drag and by the strip, from the weeks before birth into the years; the ovary by drag; the ten weeks by the weeks clock.
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  const I = () => page.evaluate(() => { const i = window.womb.S.inst; return { Y: i.Y, D: i.D, B: i.B, U: i.U, strip: i.sg }; });
  const rung = (r) => page.evaluate((r) => window.womb.view.set(window.womb.S.scene, r, window.womb.S.inst, true), r);
  const drag = async (x0, x1, y) => {
    await page.mouse.move(x0, y); await page.mouse.down();
    for (let i = 1; i <= 24; i++) await page.mouse.move(x0 + ((x1 - x0) * i) / 24, y);
    await page.mouse.up();
  };
  await page.waitForTimeout(500);
  const a = await I();
  await drag(300, 900, 300);
  const b = await I();
  assert(b.Y > a.Y + 5, 'drag right moves the years on: ' + a.Y + ' -> ' + b.Y);
  await shot('c0-play-years');
  await drag(900, 300, 300);
  const c = await I();
  assert(c.Y < b.Y - 5, 'drag left moves them back: ' + b.Y + ' -> ' + c.Y);
  // the strip: a drag along it
  await shot('c0-play-before-strip');
  await drag(c.strip.x0 + 6, c.strip.x0 + 0.65 * (c.strip.x1 - c.strip.x0), c.strip.y);
  const d = await I();
  assert(d.Y > 15, 'strip drag: ' + d.Y);
  await rung(2);
  await page.waitForTimeout(1500);
  await drag(300, 500, 300);
  const f1 = await I();
  assert(f1.U > d.U + 0.05, 'ovary drag moves the line: ' + d.U + ' -> ' + f1.U);
  await drag(300, 700, 300);
  await shot('c0-play-ovary-mid');
  await drag(300, 900, 300); await drag(300, 900, 300);
  await page.waitForTimeout(300);
  await shot('c0-play-ovary-end');
  await rung(4);
  await page.waitForTimeout(1500);
  const e0 = await I();
  await page.getByRole('button', { name: 'The weeks' }).click();
  await page.waitForTimeout(3000);
  const e1 = await I();
  assert(e1.D > e0.D + 0.5 || e0.D >= 74, 'weeks clock moves D: ' + e0.D + ' -> ' + e1.D);
  await page.getByRole('button', { name: 'Earlier' }).click();
  await page.getByRole('button', { name: 'Earlier' }).click();
  await page.waitForTimeout(200);
  await shot('c0-play-sperm-start');
  await page.getByRole('button', { name: 'Later' }).click();
  await page.waitForTimeout(300);
  await shot('c0-play-sperm-64');
  await page.getByRole('button', { name: 'Later' }).click();
  await page.waitForTimeout(500);
  await shot('c0-play-sperm-end');
};
