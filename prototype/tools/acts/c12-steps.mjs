// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: the school's four steps on the head's way. Opens the head's way, steps with "Later step" / "Earlier step" and
// checks the step each time, takes one picture per step (c12-step-1 ... 4), holds the marks on the line and the name
// beside the picture (their card), and, when the layer of voices is on, the reading of the step.
//   node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1&t=3" --script tools/acts/c12-steps.mjs --out shots/c12-steps-end.png
//   (add &layer=voices to include the reading; --size 390x844 for the phone)
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  await page.waitForTimeout(400);
  const I = () => page.evaluate(() => { const i = window.womb.S.inst; return { stage: i.stage, q: i.q, ph: i.G().ph, reached: i.reached }; });
  const phone = (await page.viewportSize()).width < 600;
  const tag = phone ? 'ph-' : '';
  await page.getByRole('button', { name: 'The head’s way' }).click();
  await page.waitForTimeout(200);
  let s = await I();
  assert(s.stage === 2 && s.ph === 0 && s.q === 0, 'the head’s way opens on step 1: ' + JSON.stringify(s));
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
  for (let k = 1; k <= 4; k++) {
    s = await I();
    assert(s.ph === k - 1, 'step ' + k + ' reached: ' + JSON.stringify(s));
    await page.waitForTimeout(300);
    await shot('c12-step-' + tag + k);
    if (k === 2) {
      assert(await hold('phases', 'c12-card-' + tag + 'marks'), 'the marks have a card');
      assert(await hold('phase-now', 'c12-card-' + tag + 'name'), 'the name has a card');
      if (await page.evaluate(() => !!window.womb.S.layer)) assert(await hold('phase-reading', 'c12-card-' + tag + 'reading'), 'the reading has a card with the layer on');
      else assert(!(await page.evaluate(() => window.womb.S.inst.elements(window.womb.S.inst.e).some((x) => x.id === 'phase-reading'))), 'no reading without the layer');
    }
    if (k < 4) await page.getByRole('button', { name: 'Later step' }).click();
    await page.waitForTimeout(150);
  }
  await page.getByRole('button', { name: 'Later step' }).click();
  s = await I();
  assert(s.q === 1 && s.reached, 'Later step from the last step goes to the end');
  await page.getByRole('button', { name: 'Earlier step' }).click();
  s = await I();
  assert(s.ph === 3 && Math.abs(s.q - 0.76) < 1e-6, 'Earlier step from the end goes back to the start of step 4: ' + JSON.stringify(s));
  await page.getByRole('button', { name: 'Earlier step' }).click();
  s = await I();
  assert(s.ph === 2, 'Earlier step again goes to step 3');
  // the permalink state keeps the step
  const st = await page.evaluate(() => window.womb.S.inst.state());
  assert(Math.abs(st.q - 0.5) < 1e-6, 'state carries the line position: ' + JSON.stringify(st));
  await shot('c12-steps-end');
};
