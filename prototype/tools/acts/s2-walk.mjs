// SPDX-License-Identifier: AGPL-3.0-or-later
// S2: every rung at five moments, every hold-card has its words and a finite shape, and real holds on three cards.
// Run: node tools/shot.mjs --url "?scene=s2&still=1&nodialog=1" --script tools/acts/s2-walk.mjs [--size 390x844]
// Pictures: shots/s2-walk-<phone|desk>-t<seconds>-r<rung>.png and shots/s2-card-*.png (the sandbox must be off).
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  const phone = page.viewportSize().width < 700;
  const tag = phone ? 'phone' : 'desk';
  const check = async (label) => {
    const list = await page.evaluate(() => { const i = window.womb.S.inst; return i.elements(window.womb.env).map((el) => ({ id: el.id, shape: el.shape, what: !!el.what, how: !!el.how, source: !!el.source, setting: !!el.setting, label: !!el.label })); });
    for (const q of list) {
      assert(q.what && q.how && q.source && q.setting && q.label, `${q.id} (${label}) lacks words`);
      const nums = JSON.stringify(q.shape).match(/-?\d+(\.\d+)?(e-?\d+)?|null|NaN|Infinity/g) ?? [];
      assert(!nums.includes('null') && !nums.includes('NaN') && !nums.includes('Infinity'), `${q.id} (${label}) has a bad shape`);
    }
    return list.map((q) => q.id);
  };
  const origin = new URL(page.url()).origin;
  const go = async (t, r) => {
    await page.goto(`${origin}/?scene=s2&t=${t}&still=1&nodialog=1&rung=${r}`);
    await page.waitForFunction(() => window.womb && window.womb.S && window.womb.S.inst, null, { timeout: 15000 });
    await page.waitForTimeout(700);
  };
  for (const [tt, r] of [[3, 0], [3, 1], [3, 2], [3, 3], [30, 0], [30, 1], [48, 1], [100, 0], [100, 1], [100, 2], [100, 3]]) {
    await go(tt, r);
    const ids = await check(`t${tt} r${r}`);
    console.log('t', tt, 'rung', r, ids.length, 'cards:', ids.join(' '));
    await shot(`s2-walk-${tag}-t${tt}-r${r}`);
  }
  // three real holds at the close rung (t = 100, tube)
  await go(100, 3);
  const spots = await page.evaluate(() => {
    const i = window.womb.S.inst, e = window.womb.env, A = i.partsNow.anc;
    const at = (o) => e.toScreen(o.x, o.y);
    return { acrosome: at(A.lens.acrosome), principal: at(A.principal), midpiece: at(A.midpiece) };
  });
  for (const [name, p] of Object.entries(spots)) {
    await page.mouse.move(p[0], p[1]);
    await page.mouse.down();
    await page.waitForTimeout(1100);
    await page.mouse.up();
    await page.waitForTimeout(400);
    await shot(`s2-card-${tag}-${name}`);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
  }
  // and one on the body rung: the number for the tubes
  await go(100, 0);
  const nb = await page.evaluate(() => { const i = window.womb.S.inst, b = i.numBoxes.find((x) => x.id === 'tubes'); return [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2]; });
  await page.mouse.move(nb[0], nb[1]);
  await page.mouse.down();
  await page.waitForTimeout(1100);
  await page.mouse.up();
  await page.waitForTimeout(400);
  await shot(`s2-card-${tag}-count-tubes`);
};
