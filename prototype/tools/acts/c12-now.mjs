// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: the cards at every stop of "Later step" along the one line: lists the cards, checks that the line's cards are there everywhere,
// the step's card and the "now" card in the second stage, and holds the "now" card (in the first stage the line's card) for a picture
// (c12-now-<n>.png).
//   node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1" --script tools/acts/c12-now.mjs --out shots/c12-now-end.png
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  await page.waitForTimeout(400);
  const D = await page.evaluate(() => { const d = window.womb.S.scene._dbg; return { stops: d.STOPS, full: d.X_FULL }; });
  const tag = (await page.viewportSize()).width < 600 ? 'p' : '';
  for (let n = 0; n < D.stops.length; n++) {
    const second = D.stops[n] >= D.full;
    const pos = await page.evaluate(([x, id]) => {
      const w = window.womb, i = w.S.inst, e = i.e; i.x = x; i.dragAt = i.life + 999;
      const els = i.elements(e), ids = els.map((y) => y.id), el = els.find((y) => y.id === id);
      if (!el) return { ids };
      const r = el.shape, a = e.toScreen(r.x0, r.y0), b = e.toScreen(r.x1, r.y1);
      return { ids, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, label: el.label };
    }, [D.stops[n], second ? 'now' : 'line']);
    console.log('stop', n, D.stops[n].toFixed(3), pos.label, pos.ids.join(','));
    assert(pos.ids.includes('line') && pos.ids.includes('before-admission') && pos.ids.includes('phases'), 'the line’s cards at stop ' + n);
    if (second) assert(pos.ids.includes('phase-now') && pos.ids.includes('now'), 'cards of the step at stop ' + n);
    assert(!pos.ids.some((id) => /onher|lift/.test(id)), 'nothing of the lift');
    await page.waitForTimeout(250);
    await page.mouse.move(pos.x, pos.y); await page.mouse.down(); await page.waitForTimeout(800);
    await shot('c12-now-' + tag + n); await page.mouse.up(); await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  }
};
