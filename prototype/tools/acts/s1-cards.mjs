// SPDX-License-Identifier: AGPL-3.0-or-later
// s1: hold-cards of the structures, one picture each (S1_IDS = comma list; default a few).
//   node tools/shot.mjs --url "?scene=s1&nodialog=1&still=1&t=37&rung=0" --script tools/acts/s1-cards.mjs --out shots/s1-cards-end.png
export default async (page, shot) => {
  await page.waitForTimeout(400);
  const ids = (process.env.S1_IDS ?? 'pelvis,vagina,cervix,prostate').split(',');
  for (const id of ids) {
    const pos = await page.evaluate((id) => {
      const i = window.womb.S.inst, e = window.womb.env, el = i.elements(e).find((x) => x.id === id);
      if (!el) return null;
      const s = el.shape;
      const inP = (poly, x, y) => { let c = false; for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) { const [xi, yi] = poly[a], [xj, yj] = poly[b]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
      let best = null;
      if (s.type === 'circle') best = [s.x, s.y];
      else {
        const polys = s.polys ?? [s.pts];
        for (const poly of polys) {
          let sx = 0, sy = 0; for (const p of poly) { sx += p[0]; sy += p[1]; } sx /= poly.length; sy /= poly.length;
          let bd = 1e9;
          for (let k = 0; k < poly.length; k++) { const q = poly[k]; for (const f of [0.15, 0.3, 0.5, 0.7]) { const x = sx + (q[0] - sx) * f, y = sy + (q[1] - sy) * f; if (inP(poly, x, y)) { const d = Math.hypot(x - sx, y - sy); if (d < bd) { bd = d; best = [x, y]; } } } }
          if (best) break;
        }
      }
      if (!best) return null;
      const c = e.toScreen(best[0], best[1]);
      return { x: c[0], y: c[1] };
    }, id);
    if (!pos) { console.log('no card ' + id); continue; }
    await page.mouse.move(pos.x, pos.y); await page.mouse.down(); await page.waitForTimeout(800);
    await shot('s1-card-' + id); await page.mouse.up(); await page.keyboard.press('Escape'); await page.waitForTimeout(250);
  }
};
