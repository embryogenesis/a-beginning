// SPDX-License-Identifier: AGPL-3.0-or-later
// S7: drag sideways moves through the day (forward and back); hold opens a card.
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  const T = () => page.evaluate(() => window.womb.S.inst.T);
  const t0 = await T();
  await page.mouse.move(400, 300);
  await page.mouse.down();
  for (let i = 0; i < 30; i++) await page.mouse.move(400 + i * 25, 300);
  await page.mouse.up();
  const t1 = await T();
  assert(t1 > t0 + 3, 'drag right moves time forward: ' + t0 + ' -> ' + t1);
  await shot('s7-drag-forward');
  await page.mouse.move(1000, 300);
  await page.mouse.down();
  for (let i = 0; i < 30; i++) await page.mouse.move(1000 - i * 25, 300);
  await page.mouse.up();
  const t2 = await T();
  assert(t2 < t1 - 3, 'drag left moves time back: ' + t1 + ' -> ' + t2);
  await shot('s7-drag-back');
  // hold on the dish egg
  await page.mouse.move(380, 390);
  await page.mouse.down();
  await page.waitForTimeout(800);
  await shot('s7-hold');
  await page.mouse.up();
};
