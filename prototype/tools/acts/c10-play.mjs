// SPDX-License-Identifier: AGPL-3.0-or-later
// c10: the play. (1) before day 37 the body does not move by itself, after day 37 it bends;
// (2) a drag across the wall of the sac dents the wall and the body does not answer.
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  const S = (fn, arg) => page.evaluate(fn, arg);
  // before the first bend: no pose at any moment of the schedule
  const early = await S(() => {
    const w = window.womb, i = w.S.inst;
    i.D = 33; let moved = 0;
    for (const ev of i.events.slice(0, 8)) { i.life = ev.t + 0.5; const p = i.pose({ reduced: false, still: false }); if (p.head || p.rump || p.arm || p.jerk) moved++; }
    return moved;
  });
  assert(early === 0, 'no movement before day 37, saw ' + early);
  // after: at least one event of the first eight moves the body
  const late = await S(() => {
    const w = window.womb, i = w.S.inst;
    i.D = 44; let moved = 0;
    for (const ev of i.events.slice(0, 8)) { i.life = ev.t + 0.5; const p = i.pose({ reduced: false, still: false }); if (p.head || p.rump || p.arm || p.jerk) moved++; }
    return moved;
  });
  assert(late >= 6, 'movement after day 37, saw ' + late);
  // a picture in the middle of a bend, and one at rest
  await S(() => { const w = window.womb, i = w.S.inst; i.D = 44; i.dragAt = i.life + 999; w.view.set(w.S.scene, 1, i, true); i.life = i.events[1].t + 0.5; });
  await page.waitForTimeout(300);
  await S(() => { const i = window.womb.S.inst; i.life = i.events[1].t + 0.5; });
  await shot('c10-bend-a');
  await S(() => { const i = window.womb.S.inst; i.life = i.events[1].t + 4; });
  await shot('c10-bend-b');
  // touch: drag along the wall at the left
  await S(() => { const w = window.womb, i = w.S.inst; i.D = 44; i.dragAt = -99; w.view.set(w.S.scene, 0, i, true); i.life = i.events[0].t + 3; });
  await page.waitForTimeout(400);
  const pt = await S(() => { const w = window.womb, i = w.S.inst; const G = i.G(w.env); const [x, y] = w.env.toScreen(Math.cos(2.9) * G.R, Math.sin(2.9) * G.R); return { x, y, outline: JSON.stringify(G.B.outline.slice(0, 5)) }; });
  await page.mouse.move(pt.x - 40, pt.y - 30);
  await page.mouse.down();
  for (let k = 0; k < 12; k++) await page.mouse.move(pt.x + 20 - k * 3, pt.y - 30 + k * 6);
  await page.waitForTimeout(200);
  const during = await S(() => { const i = window.womb.S.inst; return { depth: i.dent.depth, held: i.dent.held, touched: i.touchedAt }; });
  assert(during.depth > 3, 'the wall is dented under the finger: ' + JSON.stringify(during));
  await shot('c10-touch');
  await page.mouse.up();
  const pose = await S(() => { const w = window.womb, i = w.S.inst; i.life = i.events[0].t + 3; const p = i.pose(w.env); return JSON.stringify(p); });
  assert(/"head":0,"rump":0,"arm":0,"leg":0,"jerk":0/.test(pose), 'the body does not answer a touch: ' + pose);
  await page.waitForTimeout(1500);
  const after = await S(() => window.womb.S.inst.dent.depth);
  assert(after < during.depth * 0.5, 'the wall springs back: ' + after);
  await shot('c10-touch-after');
};
