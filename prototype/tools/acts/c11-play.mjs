// SPDX-License-Identifier: AGPL-3.0-or-later
// c11: a finger on the front of her belly. Before 21 weeks the drawn movement rates do not change; from 21 they rise to the measured ones.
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
    await page.waitForTimeout(400);
    const base = await rate(1500);
    // find the belly's front in screen px and drag along it
    const pt = await I(() => {
      const e = window.womb.env, s = window.womb.S.inst, G = s.geo(e);
      const x = s.skinX(0, G);
      return e.toScreen(x, 0);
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
  // a voice
  await I(() => { const s = window.womb.S.inst, e = window.womb.env; s.touching = false; s.w = 30; s.onAction('her', e); });
  await page.waitForTimeout(2600);
  await shot('c11-voice-her');
  await I(() => { const s = window.womb.S.inst, e = window.womb.env; s.onAction('out', e); });
  await page.waitForTimeout(2600);
  await shot('c11-voice-out');
};
