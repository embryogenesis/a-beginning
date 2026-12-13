// SPDX-License-Identifier: AGPL-3.0-or-later
// c0: the line of years with the egg cell numbers, the two marks, the table "Chance of pregnancy by the woman's age", both cards
// (the picture is the body around the egg: see c0-walk.mjs for the years at every rung and the egg's place).
//   node tools/shot.mjs --url "?scene=c0&nodialog=1&still=1&t=30" --script tools/acts/c0-years.mjs --out shots/c0-y-end.png [--size 390x844]
// Pictures: shots/c0-y-<place>.png (shots/c0-y-p-<place>.png at phone width).
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  const phone = page.viewportSize().width < 500;
  const nm = (n) => 'c0-y-' + (phone ? 'p-' : '') + n;
  const set = (Y) => page.evaluate((Y) => { const i = window.womb.S.inst; i.Y = Y; i.dragAt = i.life + 5; }, Y);
  const rung = (r) => page.evaluate((r) => window.womb.view.set(window.womb.S.scene, r, window.womb.S.inst, true), r);
  await page.waitForTimeout(600);
  for (const [n, Y] of [['0-start', 0], ['1-birth', 0.35], ['2-age13', 13], ['3-age20', 20], ['4-age25', 25], ['5-age35', 35], ['6-age40', 40], ['7-menopause', 51]]) {
    await set(Y); await page.waitForTimeout(500); await shot(nm(n));
  }
  // the words for the count at an age, and nothing between two figures
  const words = (Y) => page.evaluate((Y) => { const i = window.womb.S.inst; i.Y = Y; return i.describe(window.womb.env ?? i.e); }, Y);
  assert(/about 600,000 egg cells left/.test(await words(0.4)), 'birth words');
  assert(/about 360,000 egg cells left/.test(await words(13)), '13 words');
  assert(/between about 360,000 and 130,000/.test(await words(20)), 'between 13 and 25');
  assert(/fewer than 2,000 egg cells left/.test(await words(51)), 'menopause words');
  assert(!/egg cells left/.test((await words(0.1)).split('The egg stays at the centre')[1] ?? ''), 'no count before birth');
  // the end of the chapter: "Go on"
  await set(51); await page.waitForTimeout(900); await shot(nm('8-end'));
  // the table
  await set(25); await page.waitForTimeout(300);
  const btn = '#actions [data-action="numbers"]';
  assert(await page.isVisible(btn), 'the numbers button is there');
  await page.click(btn); await page.waitForTimeout(700); await shot(nm('9-table'));
  const st = await page.evaluate(() => window.womb.S.inst.state());
  assert(st.tb === 1, 'state carries the table');
  // the card on the table, by a real hold
  const tg = await page.evaluate(() => window.womb.S.inst.tg);
  const hold = async (x, y, name) => {
    await page.mouse.move(x, y); await page.mouse.down(); await page.waitForTimeout(900);
    await shot(name); await page.mouse.up(); await page.waitForTimeout(200);
    await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  };
  await hold((tg.x0 + tg.x1) / 2, (tg.y0 + tg.y1) / 2, nm('a-card-table'));
  await page.click(btn); await page.waitForTimeout(700);
  assert((await page.evaluate(() => window.womb.S.inst.state())).tb === 0, 'the table closes');
  // the two cards on the line
  await set(20); await page.waitForTimeout(400);
  const sg = await page.evaluate(() => window.womb.S.inst.sg);
  await hold((sg.x0 + sg.x1) / 2, sg.y + 34, nm('b-card-count'));
  await hold(sg.xa + (sg.x1 - sg.xa) * 0.6, sg.y, nm('c-card-fertile'));
  // the other rungs
  await rung(1); await set(13); await page.waitForTimeout(1500); await shot(nm('d-rung1'));
  await rung(2); await page.waitForTimeout(1500); await shot(nm('e-rung2'));
  await rung(0); await page.waitForTimeout(1200);
};
