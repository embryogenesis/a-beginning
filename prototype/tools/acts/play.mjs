// SPDX-License-Identifier: AGPL-3.0-or-later
// Drag through the water (stir), wheel to change rungs, check nothing throws.
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  await page.mouse.move(300, 350);
  await page.mouse.down();
  for (let i = 0; i < 20; i++) await page.mouse.move(300 + i * 20, 350 + Math.sin(i) * 40);
  await shot('play-stir');
  await page.mouse.up();
  const r0 = await page.evaluate(() => window.womb.view.rungIndex);
  await page.mouse.move(640, 400);
  await page.mouse.wheel(0, -120);
  await page.waitForTimeout(300);
  assert((await page.evaluate(() => window.womb.view.rungIndex)) === r0 + 1, 'wheel up goes closer');
  await page.waitForTimeout(800);
  await page.mouse.wheel(0, 120);
  await page.waitForTimeout(100);
  assert((await page.evaluate(() => window.womb.view.rungIndex)) === r0, 'wheel down steps back');
  await page.click('#clock-btns .btn:nth-child(2)');
  assert((await page.getAttribute('#clock-btns .btn:nth-child(2)', 'aria-pressed')) === 'true', 'clock set');
  assert((await page.textContent('#clock-sentence')).includes('minute'), 'sentence changes');
  await page.waitForTimeout(1000);
  await shot('play-hours');
  // go to chapter 4 via the ribbon
  await page.click('#ribbon .chips .chip:nth-child(5)');
  assert((await page.textContent('#scene-title')).includes('few'), 'S4 placeholder');
};
