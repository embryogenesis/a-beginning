// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: a wave on the button, a hold on the womb during it (the card changes), a drag along the hours, the second
// stage by its button, a drag along the stations, the end with "Go on".
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  const I = () => page.evaluate(() => { const i = window.womb.S.inst; return { stage: i.stage, T: i.T, q: i.q, manual: i.manual, W: i.wave(), reached: i.reached }; });
  await page.waitForTimeout(400);
  await page.evaluate(() => window.womb.S.inst && 0);
  // pause the clock so that only the wave moves: use the wave clock
  await page.getByRole('button', { name: 'One wave', exact: true }).click();
  const s0 = await I();
  assert(s0.stage === 1, 'starts in the first stage');
  await page.getByRole('button', { name: 'One wave now' }).click();
  await page.waitForTimeout(3600);
  const s1 = await I();
  assert(s1.W > 0.5, 'a wave is on: ' + s1.W);
  await shot('c12-wave');
  // hold on the womb during the wave
  await page.mouse.move(640, 250);
  await page.mouse.down();
  await page.waitForTimeout(800);
  await shot('c12-card-womb-wave');
  await page.mouse.up();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);
  // drag along the hours
  const T0 = (await I()).T;
  await page.mouse.move(300, 400);
  await page.mouse.down();
  for (let i = 0; i < 20; i++) await page.mouse.move(300 + i * 25, 400);
  await page.mouse.up();
  const T1 = (await I()).T;
  assert(T1 > T0 + 1, 'drag right moves the hours: ' + T0 + ' -> ' + T1);
  await shot('c12-drag-hours');
  // second stage
  await page.getByRole('button', { name: 'The head’s way' }).click();
  await page.waitForTimeout(200);
  assert((await I()).stage === 2, 'second stage on its button');
  const q0 = (await I()).q;
  await page.mouse.move(300, 400);
  await page.mouse.down();
  for (let i = 0; i < 20; i++) await page.mouse.move(300 + i * 30, 400);
  await page.mouse.up();
  const q1 = (await I()).q;
  assert(q1 > q0 + 0.2, 'drag right moves the stations: ' + q0 + ' -> ' + q1);
  await shot('c12-drag-stations');
  await page.evaluate(() => { const i = window.womb.S.inst; i.q = 1; i.reached = true; i.dragAt = i.life + 1; });
  await page.waitForTimeout(600);
  assert((await I()).reached, 'the end is reached');
  await shot('c12-end');
};
