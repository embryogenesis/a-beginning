// SPDX-License-Identifier: AGPL-3.0-or-later
// S2: which few are ripe, where they are on screen.
export default async (page) => {
  const r = await page.evaluate(() => {
    const i = window.womb.S.inst, v = window.womb.env.view;
    const out = [];
    for (let k = 0; k < 14; k++) out.push([k, +i.rip[k].toFixed(2), Math.round((i.px[k] - v.x) * v.scale), Math.round((i.py[k] - v.y) * v.scale)]);
    return { sc: i.sc, J: i.J, tw: i.tw, arrived: i.arrived, scale: v.scale, few: out };
  });
  console.log(JSON.stringify(r));
};
