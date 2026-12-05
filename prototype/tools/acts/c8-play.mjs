// SPDX-License-Identifier: AGPL-3.0-or-later
// c8: the play. A drag on the strip, a drag on the picture, the stage buttons, and the pause.
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  const S = () => page.evaluate(() => window.womb.S.inst.s);
  await page.evaluate(() => { window.womb.S.inst.s = 6; window.womb.S.inst.dragAt = 1e9; });
  const s0 = await S();
  await shot('c8-play-before');
  // strip: the mark starts at the left end of the line (x0 = 44, y = 558 on 1280x800)
  await page.mouse.move(46, 558);
  await page.mouse.down();
  for (let i = 1; i <= 24; i++) await page.mouse.move(46 + i * 14, 558);
  await page.mouse.up();
  const s1 = await S();
  assert(s1 > s0 + 2, 'drag on the strip moves the mark forward: ' + s0 + ' -> ' + s1);
  await shot('c8-play-strip');
  // picture: a drag to the left goes back
  await page.evaluate(() => { window.womb.S.inst.dragAt = 1e9; });
  await page.mouse.move(700, 450);
  await page.mouse.down();
  for (let i = 1; i <= 20; i++) await page.mouse.move(700 - i * 15, 450);
  await page.mouse.up();
  const s2 = await S();
  assert(s2 < s1 - 1, 'drag on the picture to the left goes back: ' + s1 + ' -> ' + s2);
  // buttons
  await page.evaluate(() => { window.womb.S.inst.s = 8.3; });
  await page.click('text=Later stage');
  const s3 = await S();
  assert(Math.abs(s3 - 9) < 0.01, 'later stage goes to 9: ' + s3);
  await page.click('text=Earlier stage');
  const s4 = await S();
  assert(Math.abs(s4 - 8) < 0.01, 'earlier stage goes to 8: ' + s4);
  // the age block shows both counts for the stage in words under the strip (checked by the picture)
  await shot('c8-play-buttons');
  // the end
  await page.evaluate(() => { window.womb.S.inst.s = 13; window.womb.S.inst.dragAt = -99; });
  await page.waitForTimeout(800);
  await shot('c8-end');
  const done = await page.evaluate(() => window.womb.S.inst.done());
  assert(done, 'done at the end');
};
