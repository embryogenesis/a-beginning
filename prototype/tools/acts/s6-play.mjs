// SPDX-License-Identifier: AGPL-3.0-or-later
// S6: drag across the egg ("show me one wave"), a hold card, rungs, clocks.
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  await page.waitForTimeout(500);
  await shot('s6-before');
  await page.mouse.move(520, 330);
  await page.mouse.down();
  for (let i = 0; i < 12; i++) await page.mouse.move(520 + i * 20, 330 + i * 8);
  await page.mouse.up();
  await page.waitForTimeout(3000);
  await shot('s6-play-wave');
  // hold on the egg for the card
  await page.mouse.move(640, 470);
  await page.mouse.down();
  await page.waitForTimeout(800);
  await shot('s6-card-egg');
  await page.mouse.up();
};
