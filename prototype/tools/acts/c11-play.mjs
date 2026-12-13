// SPDX-License-Identifier: AGPL-3.0-or-later
// c11: a finger on the front of her belly. Before 21 weeks the drawn movement rates do not change; from 21 they rise to the measured ones.
// Then the voices (no answer before 19 weeks, single children to 27, every time after; her live voice at 36 weeks both ways), the light
// (from 33 weeks) and a day (the week holds still while it passes). Start: ?scene=c11&t=1&nodialog=1
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  const I = (fn, a) => page.evaluate(fn, a);
  const rate = async (ms) => {
    const a0 = await I(() => window.womb.S.inst.arm);
    await page.waitForTimeout(ms);
    const a1 = await I(() => window.womb.S.inst.arm);
    return ((a1 - a0) * 60) / (ms / 1000); // arm movements a minute
  };
  const stroke = async (week) => {
    await I((w) => { const s = window.womb.S.inst; s.w = w; s.dragAt = s.life + 1e6; s.touching = false; }, week);
    await page.waitForTimeout(900);
    const base = await rate(1500);
    // find the belly's front in screen px and drag along it
    const pt = await I(() => {
      const e = window.womb.env, s = window.womb.S.inst, G = s.geo(e);
      return e.toScreen(s.skinX(G.cy, G), G.cy);
    });
    await page.mouse.move(pt[0], pt[1] - 60);
    await page.mouse.down();
    for (let i = 0; i < 6; i++) await page.mouse.move(pt[0], pt[1] - 60 + i * 10);
    await page.waitForTimeout(600);
    const during = await rate(2500);
    await shot('c11-touch-w' + week);
    await page.mouse.up();
    return { base, during };
  };
  const early = await stroke(15);
  console.log('week 15', JSON.stringify(early));
  assert(Math.abs(early.during - early.base) < 0.6, 'before 21 weeks the rate does not change: ' + JSON.stringify(early));
  const late = await stroke(26);
  console.log('week 26', JSON.stringify(late));
  assert(late.during > late.base * 1.5, 'from 21 weeks the arm rate rises: ' + JSON.stringify(late));
  // her hand on the wall (from 26 weeks): the child's hand reaches the wall under the stroking hand
  const wallTouch = await I(() => { const s = window.womb.S.inst, e = window.womb.env; return !!s.geo(e).touchedWall; });
  console.log('touched wall at 26 while stroked', wallTouch);
  await page.waitForTimeout(2500);
  // voices
  const voice = async (week, id) => {
    await I(([w, id]) => { const s = window.womb.S.inst, e = window.womb.env; s.touching = false; s.stroking = false; s.touchAmt = 0; s.w = w; s.dragAt = s.life + 1e6; s.presses = 0; s.onAction(id, e); }, [week, id]);
    return I(() => { const v = window.womb.S.inst.voice; return { resp: v.resp, mode: v.mode }; });
  };
  assert(!(await voice(15, 'out')).resp, 'no answer to a sound before 19 weeks');
  assert((await voice(30, 'out')).resp, 'every time at 30 weeks');
  assert((await voice(36, 'her')).mode === 'talk', 'her voice at 36 after talking');
  assert((await voice(36, 'hers')).mode === 'silent', 'her voice at 36 after silence');
  const acts = await I(() => window.womb.S.inst.actions().map((a) => a.id));
  console.log('actions at 36', acts.join(','));
  await page.waitForTimeout(3500);
  await shot('c11-voice-her');
  await voice(30, 'out');
  await page.waitForTimeout(2600);
  await shot('c11-voice-out');
  // the light: not offered before 33 weeks
  await I(() => { const s = window.womb.S.inst; s.w = 30; s.voice = null; });
  assert(!(await I(() => window.womb.S.inst.actions().map((a) => a.id))).includes('light'), 'no light before 33 weeks');
  await I(() => { const s = window.womb.S.inst, e = window.womb.env; s.w = 34; s.dragAt = s.life + 1e6; s.onAction('light', e); });
  await page.waitForTimeout(3000);
  await shot('c11-light');
  // a day: the week holds still
  await I(() => { const s = window.womb.S.inst, e = window.womb.env; s.dragAt = -99; s.onAction('day', e); });
  const w0 = await I(() => window.womb.S.inst.w);
  await page.waitForTimeout(2500);
  const w1 = await I(() => window.womb.S.inst.w);
  assert(Math.abs(w1 - w0) < 1e-6, 'the week holds still during a day: ' + w0 + ' ' + w1);
  await shot('c11-day');
};
