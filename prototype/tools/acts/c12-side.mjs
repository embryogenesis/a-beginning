// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: the two sides at the start (step 1, "Entering the pelvis"): pictures of the stops "fully open; step 1" and "step 2", two places
// inside step 1, and (REST=1) six places over the rest of the line, at every rung; CARDS=1 also holds the cards of the plan and of
// what happens now in step 1. Writes shots/c12-side-<TAG>[p]-<rung>-<name>.png.
//   TAG=b node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1" --script tools/acts/c12-side.mjs --out shots/c12-side-end.png
//   (--size 390x844 for the phone; RUNGS="0,1,2,3")
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  await page.waitForTimeout(400);
  const tag = process.env.TAG || 'x', ph = (await page.viewportSize()).width < 600 ? 'p' : '';
  const rungs = (process.env.RUNGS || '0,1,2,3').split(',').map(Number);
  const D = await page.evaluate(() => { const d = window.womb.S.scene._dbg; return { full: d.X_FULL, s2: d.xOfQs(0.18), a: d.xOfQs(0.06), b: d.xOfQs(0.13) }; });
  const places = [['full', D.full], ['in1', D.a], ['in2', D.b], ['step2', D.s2]];
  if (process.env.REST) for (const x of [0.02, 0.2, 0.35, 0.65, 0.8, 1]) places.push(['rest' + x, x]);
  const set = (r, x) => page.evaluate(([r, x]) => { const w = window.womb, i = w.S.inst; i.x = x; i.dragAt = i.life + 1e6; w.view.set(w.S.scene, r, i, true); const G = i.G(); return { ph: G.ph, cap: i.caption(G) }; }, [r, x]);
  const hold = async (id, name) => {
    const pos = await page.evaluate((id) => {
      const i = window.womb.S.inst, e = i.e, el = i.elements(e).find((x) => x.id === id);
      if (!el) return null;
      const r = el.shape, a = e.toScreen(r.x0, r.y0), b = e.toScreen(r.x1, r.y1);
      return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 };
    }, id);
    if (!pos) return false;
    await page.mouse.move(pos.x, pos.y); await page.mouse.down(); await page.waitForTimeout(800);
    await shot(name); await page.mouse.up(); await page.keyboard.press('Escape'); await page.waitForTimeout(200);
    return true;
  };
  for (const r of rungs) for (const [nm, x] of places) {
    const s = await set(r, x);
    await page.waitForTimeout(350);
    const name = 'c12-side-' + tag + ph + '-' + r + '-' + nm;
    await shot(name);
    console.log(name, s.ph, '|', s.cap);
  }
  if (process.env.CARDS) {
    await set(rungs.includes(1) ? 1 : rungs[0], D.a); await page.waitForTimeout(350);
    for (const id of ['plan', 'now', 'phase-now']) console.log('card', id, await hold(id, 'c12-side-' + tag + ph + '-card-' + id));
    await set(3, D.a); await page.waitForTimeout(350);
    console.log('card plan-big', await hold('plan-big', 'c12-side-' + tag + ph + '-card-plan-big'));
    await set(1, D.s2); await page.waitForTimeout(350);
    console.log('card now (step 2)', await hold('now', 'c12-side-' + tag + ph + '-card-now2'));
  }
  if (process.env.STALE) for (const [r, x, act] of [[1, D.a, null], [3, D.a, 'voices'], [1, D.b, 'resize'], [0, D.full, 'voices'], [0, D.s2, 'voices'], [0, D.s2, 'voices'], [3, D.s2, null]]) { // cached layers against direct drawing, in step 1
    if (act === 'voices') await page.click('#t-voices');
    if (act === 'resize') await page.setViewportSize({ width: 1100, height: 700 });
    await set(r, x); await page.waitForTimeout(+(process.env.WAIT || 700));
    if (process.env.STALE_SHOTS) await shot('c12-side-stale-' + r + '-' + x.toFixed(3) + '-cached');
    await page.evaluate(() => { const c = document.getElementById('stage'); window.__a = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; window.womb.S.inst.noTile = true; });
    await page.waitForTimeout(400);
    if (process.env.STALE_SHOTS) await shot('c12-side-stale-' + r + '-' + x.toFixed(3) + '-direct');
    const d = await page.evaluate(() => { const c = document.getElementById('stage'), a = window.__a, b = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let big = 0, mx = 0, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1; for (let i = 0; i < a.length; i += 4) { const m = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])); if (m > 40) { big++; const px = (i / 4) % c.width, py = Math.floor(i / 4 / c.width); x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); } if (m > mx) mx = m; } window.womb.S.inst.noTile = false; return { big, mx, box: [x0, y0, x1, y1] }; });
    console.log('stale', r, x.toFixed(3), act, 'steps over 40:', d.big, 'largest', d.mx, d.box);
    if (d.big) console.log('STALE');
  }
  if (process.env.TEXT) for (const x of [D.a, D.s2]) { // the words of the cards and of describe() at step 1 and step 2
    await set(1, x);
    const t = await page.evaluate(() => { const i = window.womb.S.inst, els = i.elements(i.e); const f = (id) => { const c = els.find((q) => q.id === id); return c ? c.label + ' | ' + c.standing + ' | ' + c.how : null; }; return { now: f('now'), plan: f('plan'), describe: i.describe(i.e) }; });
    console.log(JSON.stringify(t, null, 1));
  }
  const el = await page.evaluate(() => window.womb.S.inst.elements(window.womb.S.inst.e).map((x) => x.id));
  assert(el.length > 3, 'elements');
};
