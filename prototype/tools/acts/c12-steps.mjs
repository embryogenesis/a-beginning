// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: the stops of the one line. From the first wave, "Later step" walks every stop in order (the first wave, admission, 4 cm, 6 cm,
// the waters breaking, full opening = step 1, steps 2 and 3, the five moments of step 4, the last at the end: the child born); at each
// it checks the place, prints the readout over the line, and takes a picture (c12-stop-[ph-]NN-<id>). At step 2 it holds the marks on
// the line, the name beside the picture and (layer on) the reading; at the first stop the card of the unmeasured stretch. Then
// "Earlier step" walks back to the start, and the state keeps the place.
//   node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1&t=0" --script tools/acts/c12-steps.mjs --out shots/c12-steps-end.png
//   (--size 390x844 for the phone)
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  await page.waitForTimeout(400);
  const phone = (await page.viewportSize()).width < 600;
  const tag = phone ? 'ph-' : '';
  const D = await page.evaluate(() => { const d = window.womb.S.scene._dbg; return { stops: d.STOPS, list: d.STOP_LIST.map((s) => s.id) }; });
  const I = () => page.evaluate(() => { const w = window.womb, i = w.S.inst, G = i.G(); return { x: i.x, ph: G.ph, sub: G.sub, pre: G.pre, full: G.full, reached: i.reached, read: w.S.strip && w.S.strip.spec.readout, cap: i.caption(G) }; });
  const hold = async (id, name) => {
    const pos = await page.evaluate((id) => {
      const i = window.womb.S.inst; const e = i.e;
      const el = i.elements(e).find((x) => x.id === id);
      if (!el) return null;
      const r = el.shape, a = e.toScreen(r.x0, r.y0), b = e.toScreen(r.x1, r.y1);
      return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 };
    }, id);
    if (!pos) return false;
    await page.mouse.move(pos.x, pos.y); await page.mouse.down(); await page.waitForTimeout(800);
    await shot(name); await page.mouse.up(); await page.keyboard.press('Escape'); await page.waitForTimeout(200);
    return true;
  };
  await page.evaluate(() => { const i = window.womb.S.inst; i.x = 0; i.dragAt = i.life + 1e6; });
  await page.waitForTimeout(300);
  for (let n = 0; n < D.stops.length; n++) {
    if (n > 0) { await page.getByRole('button', { name: 'Later step' }).click(); await page.waitForTimeout(350); }
    const s = await I();
    assert(Math.abs(s.x - D.stops[n]) < 1e-6, 'stop ' + n + ' (' + D.list[n] + ') reached: ' + JSON.stringify(s));
    if (n > 0) assert(D.stops[n] > D.stops[n - 1], 'the stops come in order');
    console.log('stop', String(n).padStart(2), D.list[n].padEnd(9), s.x.toFixed(3), '|', s.read, '|', s.cap);
    await shot('c12-stop-' + tag + String(n).padStart(2, '0') + '-' + D.list[n]);
    if (n === 0) assert(await hold('before-admission', 'c12-card-' + tag + 'before-admission'), 'the unmeasured stretch has a card');
    if (D.list[n] === 'step2') {
      assert(await hold('phases', 'c12-card-' + tag + 'marks'), 'the marks have a card');
      assert(await hold('phase-now', 'c12-card-' + tag + 'name'), 'the name has a card');
      if (await page.evaluate(() => !!window.womb.S.layer)) assert(await hold('phase-reading', 'c12-card-' + tag + 'reading'), 'the reading has a card with the layer on');
      else assert(!(await page.evaluate(() => window.womb.S.inst.elements(window.womb.S.inst.e).some((x) => x.id === 'phase-reading'))), 'no reading without the layer');
    }
  }
  let s = await I();
  assert(s.x === 1 && s.reached, 'the last stop is the end of the line, the child born');
  assert(await page.isDisabled('#actions [data-action="later"]'), 'Later step is off at the end');
  for (let n = D.stops.length - 2; n >= 0; n--) {
    await page.getByRole('button', { name: 'Earlier step' }).click();
    s = await I();
    assert(Math.abs(s.x - D.stops[n]) < 1e-6, 'Earlier step back to stop ' + n + ': ' + JSON.stringify(s));
  }
  await page.getByRole('button', { name: 'Later step' }).click();
  const st = await page.evaluate(() => window.womb.S.inst.state());
  assert(Math.abs(st.x - D.stops[1]) < 1e-6, 'state carries the place on the line: ' + JSON.stringify(st));
  await shot('c12-steps-end');
};
