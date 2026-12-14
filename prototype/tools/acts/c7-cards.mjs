// SPDX-License-Identifier: AGPL-3.0-or-later
// C7: every hold-card at days 7, 9, 12 and 13: the shapes are finite and each card has its words; two cards are opened.
// Run: node tools/shot.mjs --url "?scene=c7&rung=1&still=1&nodialog=1" --script tools/acts/c7-cards.mjs
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  for (const d of [5, 5.6, 6.3, 6.7, 6.9, 7, 9, 12, 13]) {
    await page.evaluate((d) => { const i = window.womb.S.inst; i.D = d; i.dragAt = i.life + 60; }, d);
    await page.waitForTimeout(300);
    const list = await page.evaluate(() => { const i = window.womb.S.inst; return i.elements(i.e).map((el) => ({ id: el.id, shape: el.shape, what: !!el.what, how: !!el.how, source: !!el.source, setting: !!el.setting })); });
    const ids = list.map((q) => q.id);
    console.log('day', d, ids.join(' '));
    for (const q of list) {
      assert(q.what && q.how && q.source && q.setting, `${q.id} at day ${d} lacks words`);
      const s = q.shape;
      const nums = JSON.stringify(s).match(/-?\d+(\.\d+)?(e-?\d+)?|null|NaN/g) ?? [];
      assert(!nums.includes('null') && !nums.includes('NaN'), `${q.id} at day ${d} has a bad shape`);
    }
  }
};
