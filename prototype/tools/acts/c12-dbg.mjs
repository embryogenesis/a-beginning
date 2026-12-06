// SPDX-License-Identifier: AGPL-3.0-or-later
export default async (page) => {
  await page.waitForTimeout(600);
  console.log(JSON.stringify(await page.evaluate(() => { const v = window.womb.view, i = window.womb.S.inst; return { sc: v.scale, cx: v.cx, cy: v.cy, ri: v.rungIndex, settled: v.settled, rungs: i.e && window.womb.S.scene.rungs.map((r) => [r.x, r.y, r.span]), free: i.e.free }; })));
};
