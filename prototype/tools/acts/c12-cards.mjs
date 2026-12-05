// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: hold cards on the head, the cervix and the chart; reads the element list for the ids found.
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  await page.waitForTimeout(400);
  const hold = async (x, y, name) => {
    await page.mouse.move(x, y); await page.mouse.down(); await page.waitForTimeout(800);
    await shot(name); await page.mouse.up(); await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  };
  const els = await page.evaluate(() => window.womb.S.inst.elements(window.womb.S.inst.e).map((e) => e.id));
  console.log('elements', els.join(','));
  assert(els.includes('womb') && els.includes('head') && els.includes('cord'), 'cards exist');
  await hold(700, 345, 'c12-card-head');
  await hold(1060, 260, 'c12-card-chart');
};
