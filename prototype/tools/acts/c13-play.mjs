// SPDX-License-Identifier: AGPL-3.0-or-later
// C13: move along the hour (drag on the picture, the Later button), hold the child and the cord; the picture answers.
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  const T = () => page.evaluate(() => window.womb.S.inst.T);
  const state = () => page.evaluate(() => { const i = window.womb.S.inst; const g = i.G(i.e); return { T: i.T, y: g.C[1], seen: g.seen, beat: g.beat }; });
  const s0 = await state();
  assert(s0.T < 5, 'starts in the first seconds: ' + s0.T);
  assert(s0.beat > 0.9, 'the cord beats at the start');
  assert(s0.seen < 0.05, 'the placenta is inside at the start');
  // drag on the picture, rightward = later
  await page.mouse.move(300, 450);
  await page.mouse.down();
  for (let i = 0; i < 14; i++) await page.mouse.move(300 + i * 20, 450);
  await page.mouse.up();
  const s1 = await state();
  assert(s1.T > s0.T + 60, 'drag right moves time forward: ' + s0.T + ' -> ' + s1.T);
  assert(s1.beat < 0.05, 'the beat has stopped once past 68 s');
  await shot('c13-play-dragged');
  // drag back
  await page.mouse.move(1000, 450);
  await page.mouse.down();
  for (let i = 0; i < 14; i++) await page.mouse.move(1000 - i * 20, 450);
  await page.mouse.up();
  const s2 = await state();
  assert(s2.T < s1.T - 30, 'drag left moves time back: ' + s1.T + ' -> ' + s2.T);
  // the button steps to the next moment
  const names = await page.$$eval('#controls button', (bs) => bs.map((b) => b.textContent.trim()));
  assert(names.includes('Later') && names.includes('Earlier'), 'buttons: ' + names.join(','));
  for (let i = 0; i < 9; i++) await page.click('#controls button:text-is("Later")');
  const s3 = await state();
  assert(s3.T > 900, 'stepping later passes the placenta: ' + s3.T);
  assert(s3.seen > 0.9, 'the placenta is out by then: ' + s3.seen);
  await shot('c13-play-placenta');
  // the child's card
  const c = await page.evaluate(() => { const i = window.womb.S.inst; const g = i.G(i.e); return i.e.toScreen(g.C[0], g.C[1]); });
  await page.mouse.move(c[0], c[1]);
  await page.mouse.down();
  await page.waitForTimeout(800);
  await shot('c13-play-card-child');
  await page.mouse.up();
};
