// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?scene=c10&nodialog=1 size=1280x800 secs=172
// c10 zoom check, by clicking as a viewer does. Start at ?scene=c10&nodialog=1 (no rung in the address), wait for the opening to settle, then for each day
// (held, so it does not run on): "Step back" to the whole child, "Go closer" three times, "Step back" three times, waiting for each glide to finish; at every stop
// measure on screen the box of that rung's subject (inst.subjectBox: whole = the sac, body = the embryo's outline, face = the head and the front view, hand = the
// two plates) against the free area and assert: centre within 12 % of the free area's size from its centre, fully inside it, filling at least 45 % of its smaller
// side (whole: 60 %); and that the view on the way back equals the view on the way in.
// env: C10_DAYS="28,31.5,..." C10_TAG (picture names shots/c10-zoom-<tag>-d<day>-<stop>.png) C10_SHOT="all" | "28,37" (days to picture; default 28,37,47,58)
//      C10_META=1 clicks the age-and-size pill open first. Prints FAIL lines and throws at the end.
const DAYS = (process.env.C10_DAYS || '28,31.5,33,37,42,47,52,58').split(',').map(Number);
const TAG = process.env.C10_TAG || 'x';
const SHOT = process.env.C10_SHOT === 'all' ? null : (process.env.C10_SHOT || '28,37,47,58').split(',').map(Number);
const NAMES = ['whole', 'body', 'face', 'hand'];
export default async (page, shot) => {
  const bad = [];
  const settle = async () => {
    await page.waitForTimeout(150);
    for (let i = 0; i < 60; i++) {
      if (await page.evaluate(() => window.womb.env.view.settled)) break;
      await page.waitForTimeout(100);
    }
    await page.waitForTimeout(1300); // the label groups fade to the rung
  };
  const view = () => page.evaluate(() => { const v = window.womb.env.view; return { r: v.rungIndex, x: v.x, y: v.y, span: v.span }; });
  const measure = () => page.evaluate(() => {
    const w = window.womb, e = w.env, i = w.S.inst, f = e.free, r = e.view.rungIndex, b = i.subjectBox(e, r);
    const sm = Math.min(f.w, f.h);
    return { r, W: e.width, H: e.height, f: [f.x0, f.y0, f.x1, f.y1].map(Math.round), dx: ((b.x0 + b.x1) / 2 - f.cx) / f.w, dy: ((b.y0 + b.y1) / 2 - f.cy) / f.h, fill: Math.max(b.x1 - b.x0, b.y1 - b.y0) / sm,
      inside: b.x0 >= f.x0 - 1 && b.x1 <= f.x1 + 1 && b.y0 >= f.y0 - 1 && b.y1 <= f.y1 + 1, box: [b.x0, b.y0, b.x1, b.y1].map(Math.round) };
  });
  await page.waitForTimeout(8500); // the opening: the chapter starts on the body and goes to the whole child by itself after a few seconds
  if (process.env.C10_META) { await page.click('#meta .pill'); await page.waitForTimeout(2500); }
  for (const d of DAYS) {
    await page.evaluate((dd) => { const i = window.womb.S.inst; queueMicrotask(window.womb.dirty); i.D = dd; i.dragAt = i.life + 1e6; }, d);
    const stops = [];
    for (let k = 0; k < 4 && (await view()).r > 0; k++) { await page.click('#b-back'); await settle(); }
    const seq = [['start', null], ['in1', '#b-closer'], ['in2', '#b-closer'], ['in3', '#b-closer'], ['out3', '#b-back'], ['out2', '#b-back'], ['out1', '#b-back']];
    for (const [name, btn] of seq) {
      if (btn) await page.click(btn);
      await settle();
      const m = await measure(), v = await view();
      stops.push({ name, v });
      const lim = m.r === 0 ? 0.6 : 0.45;
      const ok = Math.abs(m.dx) <= 0.12 && Math.abs(m.dy) <= 0.12 && m.fill >= lim && m.inside;
      console.log(`day ${d} ${name} ${NAMES[m.r]} ${m.W}x${m.H} dx ${(m.dx * 100).toFixed(1)}% dy ${(m.dy * 100).toFixed(1)}% fill ${(m.fill * 100).toFixed(0)}% inside ${m.inside} ${ok ? 'ok' : 'FAIL'}${ok ? '' : ' box ' + m.box + ' free ' + m.f}`);
      if (!ok) bad.push(`${d}:${name}`);
      if (!SHOT || SHOT.includes(d)) await shot(`c10-zoom-${TAG}-d${d}-${name}-${NAMES[m.r]}`);
    }
    for (const [a, b] of [['in1', 'out2'], ['in2', 'out3'], ['start', 'out1']]) {
      const va = stops.find((s) => s.name === a).v, vb = stops.find((s) => s.name === b).v;
      const same = va.r === vb.r && Math.abs(va.x - vb.x) < 0.03 * va.span && Math.abs(va.y - vb.y) < 0.03 * va.span && Math.abs(va.span / vb.span - 1) < 0.005;
      if (!same) { console.log(`day ${d} FAIL view ${a} != ${b}: ${JSON.stringify(va)} vs ${JSON.stringify(vb)}`); bad.push(`${d}:${a}=${b}`); }
    }
  }
  if (bad.length) throw new Error('c10-zoom FAIL: ' + bad.join(' '));
};
