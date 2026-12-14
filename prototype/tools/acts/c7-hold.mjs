// SPDX-License-Identifier: AGPL-3.0-or-later
// C7: holds the named structures (day, rung, card id) and takes a picture of each card. Env: HOLDS="5.3:2:shellw,5.6:2:trophectoderm,6.25:1:icm,6.4:1:blastocoel,6.8:2:contact"
// Run: node tools/shot.mjs --url "?scene=c7&nodialog=1&still=1" --script tools/acts/c7-hold.mjs --out shots/c7-hold-end.png
export default async (page, shot) => {
  const list = (process.env.HOLDS ?? '5.3:2:shellw,5.6:2:trophectoderm,6.25:1:icm,6.4:1:blastocoel,6.8:2:contact').split(',');
  for (const h of list) {
    const [d, r, id] = h.split(':');
    await page.evaluate(([d, r]) => { const w = window.womb, I = w.S.inst; I.D = Number(d); I.dragAt = I.life + 60; w.view.set(w.S.scene, Number(r), I, true); I.update(0, I.e); }, [d, r]);
    await page.waitForTimeout(700);
    const pt = await page.evaluate((id) => {
      const w = window.womb, I = w.S.inst, e = w.env;
      const el = I.elements(e).find((q) => q.id === id);
      if (!el) return null;
      const s = el.shape; let x, y;
      if (s.type === 'circle') { x = s.x; y = s.y; } else if (s.pts) { const P = s.pts; x = P.reduce((a, p) => a + p[0], 0) / P.length; y = P.reduce((a, p) => a + p[1], 0) / P.length; if (id === 'trophectoderm') { x = P[2][0]; y = P[2][1]; } } else return null;
      const [sx, sy] = e.toScreen(x, y);
      return { sx, sy };
    }, id);
    if (!pt) { console.log('no card', h); continue; }
    await page.mouse.move(pt.sx, pt.sy);
    await page.mouse.down();
    await page.waitForTimeout(900);
    await shot('c7-hold-' + id + '-' + d.replace('.', '_'));
    await page.mouse.up();
    await page.waitForTimeout(300);
  }
};
