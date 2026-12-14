// SPDX-License-Identifier: AGPL-3.0-or-later
// C7: a drag in the air moves the days; a drag that starts in the lining only leaves a mark and moves nothing;
// a hold on the child opens its card. Run: node tools/shot.mjs --url "?scene=c7&t=140&still=1&nodialog=1" --script tools/acts/c7-play.mjs
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  const inst = (f) => page.evaluate(f);
  const D = () => inst(() => window.womb.S.inst.D);
  // where the child lies at day 7 (a fixed day: the child's place is a function of the day only, the clock moves the day a little between the two looks)
  const pos = () => inst(() => { const i = window.womb.S.inst, keep = i.D; i.D = 7; const S = i.S(i.e); i.D = keep; return [S.cx, S.cy]; });
  const d0 = await D();
  const p0 = await pos();
  // 1. a drag that starts in the lining (below the surface line): the mark, no days, no movement
  await page.mouse.move(300, 500);
  await page.mouse.down();
  for (let i = 0; i < 20; i++) await page.mouse.move(300 + i * 20, 500 + i * 2);
  const during = await inst(() => !!window.womb.S.inst.mark);
  await shot('c7-place-during');
  await page.mouse.up();
  const d1 = await D();
  const p1 = await pos();
  assert(during, 'the mark is there while placing');
  assert(Math.abs(d1 - d0) < 0.3,  'days did not move: ' + d0 + ' -> ' + d1);
  assert(p1[0] === p0[0] && p1[1] === p0[1], 'the child did not move');
  await inst(() => { const i = window.womb.S.inst; i.mark.at = i.life - 2; });
  await page.waitForTimeout(300);
  await shot('c7-place-after');
  // 2. a drag in the air (above the surface) moves the days, forward and back
  await page.mouse.move(400, 200);
  await page.mouse.down();
  for (let i = 0; i < 30; i++) await page.mouse.move(400 + i * 25, 200);
  await page.mouse.up();
  const d2 = await D();
  assert(d2 > d1 + 0.5, 'drag right moves the days on: ' + d1 + ' -> ' + d2);
  await page.mouse.move(900, 200); // left of the age and size column
  await page.mouse.down();
  for (let i = 0; i < 30; i++) await page.mouse.move(900 - i * 25, 200);
  await page.mouse.up();
  const d3 = await D();
  assert(d3 < d2 - 0.5, 'drag left moves the days back: ' + d2 + ' -> ' + d3);
  await shot('c7-drag-back');
  // 3. the button "Try to choose the place"
  await page.getByText('Try to choose the place').click();
  const m = await inst(() => !!window.womb.S.inst.mark);
  assert(m, 'the button leaves a mark');
  await inst(() => { const i = window.womb.S.inst; i.mark.at = i.life - 2; });
  await shot('c7-place-button');
  // 4. hold on the child
  await inst(() => { const i = window.womb.S.inst; i.D = 8; i.dragAt = i.life + 5; });
  await page.waitForTimeout(200);
  const sc = await inst(() => { const i = window.womb.S.inst; const e = i.e; const S = i.S(e); return e.toScreen(2500 + S.cx, 350 + S.cy); });
  await page.mouse.move(sc[0], sc[1]);
  await page.mouse.down();
  await page.waitForTimeout(800);
  await shot('c7-hold-child');
  await page.mouse.up();
};
