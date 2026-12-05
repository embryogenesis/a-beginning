// SPDX-License-Identifier: AGPL-3.0-or-later
// c8: hold-cards of the new structures. Pictures shots/c8-card-<id>.png. Env C8_CARDS = "id:stage:rung,..."
const LIST = (process.env.C8_CARDS || 'ear:12:4,rod:8:2,villi:10:0,neuropores:10:2').split(',').map((x) => x.split(':'));
export default async (page, shot) => {
  for (const [id, s, r] of LIST) {
    await page.evaluate(([s, r]) => { const w = window.womb, i = w.S.inst; i.s = +s; i.dragAt = 1e9; w.view.set(w.S.scene, +r, i, true); }, [s, r]);
    await page.waitForTimeout(1800);
    const pt = await page.evaluate((id) => {
      const w = window.womb, i = w.S.inst, e = w.env;
      const el = i.elements(e).find((x) => x.id === id); if (!el) return null;
      const sh = el.shape; const c = sh.type === 'circle' ? [sh.x, sh.y] : sh.type === 'rect' ? [(sh.x0 + sh.x1) / 2, (sh.y0 + sh.y1) / 2] : sh.type === 'ring' ? [sh.x + (sh.r0 + sh.r1) / 2, sh.y] : [sh.pts[0][0], sh.pts[0][1]];
      const p = e.toScreen(c[0], c[1]); return p.x != null ? [p.x, p.y] : p;
    }, id);
    if (!pt) { console.log('no element', id); continue; }
    await page.mouse.move(pt[0], pt[1]); await page.mouse.down(); await page.waitForTimeout(1100); await page.mouse.up(); await page.waitForTimeout(500);
    await shot('c8-card-' + id);
    await page.click('text=×', { timeout: 1500 }).catch(() => {}); await page.waitForTimeout(300);
  }
};
