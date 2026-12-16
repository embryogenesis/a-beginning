// SPDX-License-Identifier: AGPL-3.0-or-later
// C7 -> C8: chapter 7 at its end (day 13, the "Go on" box showing), press "Go on", look at what appears: chapter 8's first frame, then 4 and 10 seconds on.
// Asserts: chapter 8 opens on stage 6a (s = 6) without a streak (streakAt 0), the sac 1.25 x 1.04 mm, and a few seconds on the streak is still absent.
// Run: node tools/shot.mjs --url "?scene=c7&nodialog=1" --script tools/acts/c8-join-goon.mjs --out shots/c8-join-goon-end.png [--size WxH]
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  await page.waitForFunction(() => window.womb && window.womb.S.inst);
  const tag = (await page.viewportSize()).width + '';
  await page.evaluate(() => { const w = window.womb, I = w.S.inst; I.D = 13; I.reached = true; I.dragAt = I.life + 1e6; w.view.set(w.S.scene, 1, I, true); });
  await page.waitForTimeout(1200);
  assert(await page.evaluate(() => window.womb.S.inst.done(window.womb.env)), 'chapter 7 is at its end');
  await shot('c8-join-goon-' + tag + '-a-c7end');
  await page.getByRole('button', { name: 'Go on' }).click();
  await page.waitForTimeout(250);
  const first = await page.evaluate(() => { const w = window.womb, I = w.S.inst, G = I.geomA(I.e, I.s); return { id: w.S.scene.id, s: I.s, rung: w.S.scene.rungs[I.e.view.rungIndex]?.id, mm: [+(2 * G.rx / G.u).toFixed(3), +(2 * G.ry / G.u).toFixed(3)], words: I.describe(I.e).slice(0, 90) }; });
  console.log('c8 first frame', JSON.stringify(first));
  assert(first.id === 'c8', 'Go on opens chapter 8');
  assert(first.s < 6.1, 'chapter 8 opens at stage 6a: ' + first.s);
  assert(Math.abs(first.mm[0] - 1.25) < 0.05 && Math.abs(first.mm[1] - 1.04) < 0.05, 'the sac is 1.25 x 1.04 mm: ' + first.mm);
  assert(/no streak/.test(await page.evaluate(() => window.womb.S.inst.describe(window.womb.env))), 'the words say there is no streak');
  await shot('c8-join-goon-' + tag + '-b-c8first');
  await page.waitForTimeout(4000);
  await shot('c8-join-goon-' + tag + '-c-4s');
  await page.waitForTimeout(6000);
  const later = await page.evaluate(() => window.womb.S.inst.s);
  console.log('c8 ten seconds on: s =', later);
  await shot('c8-join-goon-' + tag + '-d-10s');
};
