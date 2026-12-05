// SPDX-License-Identifier: AGPL-3.0-or-later
export default async (page) => {
  const r = await page.evaluate(() => {
    const i = window.womb.S.inst;
    return { t: i.t, life: i.life, places: i.places().map(({ sp, p }) => [sp.id, Math.round(p.x), Math.round(p.y), +p.ang.toFixed(2), Math.round(p.r), p.arrived]) };
  });
  console.log(JSON.stringify(r));
};
