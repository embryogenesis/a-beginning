// SPDX-License-Identifier: AGPL-3.0-or-later
// Chapter 9: the end. Let the clock carry the mark to day 49 and look for "Go on".
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  await page.evaluate(() => { window.womb.S.inst.setDay(48, true); window.womb.S.inst.running = true; });
  await page.waitForTimeout(6500); // 4 hours a second: a day is 6 s
  const s = await page.evaluate(() => ({ D: window.womb.S.inst.D, done: window.womb.S.inst.reached }));
  console.log(JSON.stringify(s));
  await shot('c9-goon');
  const b = await page.getByRole('button', { name: 'Go on' }).count();
  assert(b === 1 || s.done, 'Go on offered: ' + b + ' ' + JSON.stringify(s));
};
