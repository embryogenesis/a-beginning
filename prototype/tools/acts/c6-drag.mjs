// SPDX-License-Identifier: AGPL-3.0-or-later
// C6: dragging sideways moves through the days (forward and back); the buttons step to the next stage; hold opens a card.
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  const T = () => page.evaluate(() => window.womb.S.inst.T);
  const t0 = await T();
  await page.mouse.move(400, 250);
  await page.mouse.down();
  for (let i = 0; i < 30; i++) await page.mouse.move(400 + i * 25, 250);
  await page.mouse.up();
  const t1 = await T();
  assert(t1 > t0 + 10, 'drag right moves time forward: ' + t0 + ' -> ' + t1);
  await shot('c6-drag-forward');
  await page.mouse.move(1000, 560);
  await page.mouse.down();
  for (let i = 0; i < 30; i++) await page.mouse.move(1000 - i * 25, 560);
  await page.mouse.up();
  const t2 = await T();
  assert(t2 < t1 - 10, 'drag left moves time back: ' + t1 + ' -> ' + t2);
  await shot('c6-drag-back');
  await page.getByRole('button', { name: 'The next stage' }).click();
  const t3 = await T();
  assert(t3 > t2 + 1, 'next stage moves on: ' + t2 + ' -> ' + t3);
  // hold on the dish cells
  await page.evaluate(() => { window.womb.S.inst.T = 60; });
  await page.waitForTimeout(700);
  const p = await page.evaluate(() => { const i = window.womb.S.inst; const g = i.G(i.e); return i.e.toScreen(g.dx, g.dy); });
  await page.mouse.move(p[0] ?? p.x, p[1] ?? p.y);
  await page.mouse.down();
  await page.waitForTimeout(800);
  await shot('c6-hold');
  await page.mouse.up();
};
