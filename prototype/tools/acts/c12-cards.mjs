// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: hold-cards of the new structures (sacrum, hip bone, lumbar bones) at the closer rung.
//   node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1&t=3" --script tools/acts/c12-cards.mjs --out shots/c12-cards-end.png
export default async (page, shot) => {
  await page.waitForTimeout(400);
  await page.getByRole('button', { name: 'The head’s way' }).click();
  await page.evaluate(() => { const i = window.womb.S.inst; i.q = 0.55; i.dragAt = i.life + 99; window.womb.view.set(window.womb.S.scene, 1, i, true); });
  await page.waitForTimeout(500);
  for (const id of ['sacrum', 'pelvis', 'spine', 'head']) {
    const pos = await page.evaluate((id) => {
      const i = window.womb.S.inst, e = i.e, el = i.elements(e).find((x) => x.id === id);
      if (!el) return null;
      const pts = el.shape.polys ? el.shape.polys[0] : el.shape.pts;
      let sx = 0, sy = 0; for (const p of pts) { sx += p[0]; sy += p[1]; }
      const c = e.toScreen(sx / pts.length, sy / pts.length);
      return { x: c[0], y: c[1] };
    }, id);
    if (!pos) throw new Error('no card ' + id);
    await page.mouse.move(pos.x, pos.y); await page.mouse.down(); await page.waitForTimeout(800);
    await shot('c12-card-' + id); await page.mouse.up(); await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  }
};
