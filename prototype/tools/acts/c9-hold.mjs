// SPDX-License-Identifier: AGPL-3.0-or-later
// Chapter 9: hold the sac, then her line, then the signal band; each opens a card.
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  const holdAt = async (x, y, name) => {
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.waitForTimeout(800);
    await shot(name);
    await page.mouse.up();
    await page.waitForTimeout(200);
  };
  const sac = await page.evaluate(() => { const i = window.womb.S.inst; const [x, y] = i.e.toScreen(0, 0); const r = (19000 / 2) * i.e.view.scale; return { x, y, r }; });
  await holdAt(sac.x - sac.r * 0.6, sac.y - sac.r * 0.4, 'c9-hold-sac');
  const st = await page.evaluate(() => { const { L, spec } = window.womb.S.strip; return { x0: L.x0, x1: L.x1, y: L.y, to: spec.to }; });
  const X = (d) => st.x0 + ((st.x1 - st.x0) * d) / st.to;
  await holdAt(X(10), st.y + 2, 'c9-hold-her');
  const yc = await page.evaluate(() => { const i = window.womb.S.inst; return i.e.free.y1; });
  await holdAt(X(23), st.y + 74, 'c9-hold-signal');
  await holdAt(X(15), st.y - 2, 'c9-hold-ovulation');
  const ok = await page.evaluate(() => window.womb.S.inst.D);
  assert(ok >= 42, 'holding does not move the mark: ' + ok);
};
