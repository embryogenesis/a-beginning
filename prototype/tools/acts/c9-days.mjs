// SPDX-License-Identifier: AGPL-3.0-or-later
// Chapter 9: the mark moves along her line (buttons, keyboard, drag); the picture, the age and the size follow.
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  const I = () => page.evaluate(() => ({ D: window.womb.S.inst.D, run: window.womb.S.inst.running, done: window.womb.S.inst.reached }));
  const set = async (d) => { await page.evaluate((x) => window.womb.S.inst.setDay(x), d); await page.waitForTimeout(250); };
  let s = await I();
  assert(s.D >= 44 && s.D < 45.5, 'starts at day 44 of her count (about 30 days after fertilisation, where chapter 8 ends): ' + s.D);
  // the buttons
  await page.getByRole('button', { name: 'Earlier day' }).click();
  await page.waitForTimeout(200);
  s = await I();
  assert(s.D === 42 && !s.run, 'Earlier day goes to 42 and stops the clock: ' + JSON.stringify(s));
  await shot('c9-day35');
  await page.getByRole('button', { name: 'Later day' }).click();
  s = await I();
  assert(s.D === 49, 'Later day goes to 49');
  await set(42);
  // the strip: drag from the mark to the left
  const st = await page.evaluate(() => { const { L, spec } = window.womb.S.strip; return { x0: L.x0, x1: L.x1, y: L.y, to: spec.to }; });
  const X = (d) => st.x0 + ((st.x1 - st.x0) * d) / st.to;
  await page.mouse.move(X(42), st.y);
  await page.mouse.down();
  for (let i = 1; i <= 24; i++) await page.mouse.move(X(42) - ((X(42) - X(28)) * i) / 24, st.y);
  await page.mouse.up();
  s = await I();
  assert(Math.abs(s.D - 28) <= 1 && !s.run, 'dragging the strip to day 28: ' + s.D);
  await shot('c9-day28');
  for (const d of [20, 21, 24, 26, 29, 33, 38, 45, 49]) { await set(d); await shot('c9-d' + d); }
  s = await I();
  assert(s.done, 'day 49 reached: done');
  // closer rungs
  await set(29);
  await page.evaluate(() => window.womb.view.set(window.womb.S.scene, 1, window.womb.S.inst, true));
  await page.waitForTimeout(900);
  await shot('c9-d29-few');
  await set(42);
  await page.evaluate(() => window.womb.view.set(window.womb.S.scene, 1, window.womb.S.inst, true));
  await page.waitForTimeout(900);
  await shot('c9-d42-few');
  await set(21);
  await page.evaluate(() => window.womb.view.set(window.womb.S.scene, 2, window.womb.S.inst, true));
  await page.waitForTimeout(900);
  await shot('c9-d21-under');
};
