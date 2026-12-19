// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?scene=s4&nodialog=1 size=1280x800 secs=1
// Hold on a sperm (card), then rest a finger on empty paper (ring only).
export default async (page, shot) => {
  const p = await page.evaluate(() => {
    const i = window.womb.S.inst, v = window.womb.view;
    const a = i.places().find(({ sp }) => sp.id === 'a0');
    return { x: a.p.x, y: a.p.y };
  });
  console.log(JSON.stringify(p));
};
