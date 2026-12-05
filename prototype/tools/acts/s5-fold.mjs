// SPDX-License-Identifier: AGPL-3.0-or-later
// S5: turn the page with the action button (and by dragging the corner), take pictures, start another crossing, turn back.
export default async (page, shot) => {
  const W = await page.evaluate(() => window.innerWidth);
  const H = await page.evaluate(() => window.innerHeight);
  const land = W > H;
  await page.click('#actions [data-action="page"]');
  await page.waitForTimeout(1200);
  await shot('s5-act-open');
  await page.click('#actions [data-action="again"]');
  await page.waitForTimeout(300);
  await shot('s5-act-another');
  await page.click('#actions [data-action="page"]');
  await page.waitForTimeout(1200);
  // and by hand: drag the corner open
  const bot = await page.evaluate(() => window.womb.env.height - window.womb.env.insets.bottom);
  const x0 = W - 20, y0 = bot - 20;
  await page.mouse.move(x0, y0);
  await page.mouse.down();
  for (let i = 1; i <= 12; i++) await page.mouse.move(land ? x0 - i * 50 : x0, land ? y0 : y0 - i * 40);
  await page.mouse.up();
  await page.waitForTimeout(1000);
  await shot('s5-act-dragged');
};
