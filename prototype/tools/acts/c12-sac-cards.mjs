// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: holds the cards of the sac, the waters and their breaking in the opening (rung 0 at 4 h, rung 1 at 8.2 h from admission).
//   node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1&t=3" --script tools/acts/c12-sac-cards.mjs --out shots/c12-sac-cards-end.png
export default async (page, shot) => {
  await page.waitForTimeout(400);
  for (const [T, r, id, which] of [[4, 0, 'sac', 'front'], [4, 1, 'waters', 'fore'], [8.2, 1, 'breaking', 'rim']]) {
    await page.evaluate(([T, r]) => { const w = window.womb, i = w.S.inst; i.x = w.S.scene._dbg.xOfT(T); i.dragAt = i.life + 99; w.view.set(w.S.scene, r, i, true); }, [T, r]);
    await page.waitForTimeout(700);
    const pos = await page.evaluate(([T, r, id, which]) => {
      const w = window.womb, i = w.S.inst;
      const e = i.e, G = i.G(), S = i.geom(G).sac, D = w.S.scene._dbg;
      if (!i.elements(e).some((x) => x.id === id)) return null;
      const p = which === 'front' ? S.frontPt : which === 'fore' ? S.foreMid : S.rim[0][3];
      const q = D.toW(p), c = e.toScreen(q[0], q[1]);
      return { x: c[0], y: c[1] };
    }, [T, r, id, which]);
    if (!pos) throw new Error('no card ' + id);
    await page.mouse.move(pos.x, pos.y); await page.mouse.down(); await page.waitForTimeout(800);
    await shot('c12-card-' + id); await page.mouse.up(); await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  }
};
