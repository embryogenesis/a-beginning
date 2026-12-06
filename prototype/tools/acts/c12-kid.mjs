// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: the child of the scene alone, large, at chosen moments, with the womb's inner wall and the bones' outline for reference (for
// drawing the legs and the sac right). KID="2:0,1:8.4,..." (stage:value). Writes shots/c12-kid-<stage>-<value>.png.
//   KID="2:0,2:0.88" node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1" --script tools/acts/c12-kid.mjs --out shots/c12-kid.png
export default async (page, shot) => {
  await page.waitForTimeout(300);
  for (const it of (process.env.KID || '2:0').split(',')) {
    const [st, v] = it.split(':').map(Number);
    await page.evaluate(async ([st, v]) => {
      const { createHand } = await import('./src/draw/hand.js');
      const { drawChild, pelvisGeom } = await import('./src/scenes/figures-birth.js');
      const i = window.womb.S.inst, D = window.womb.S.scene._dbg;
      i.stage = st; if (st === 1) i.T = v; else i.q = v;
      const G = i.G(), C = i.geom(G), B = C.B;
      let cv = document.getElementById('c12kid');
      if (!cv) { cv = document.createElement('canvas'); cv.id = 'c12kid'; cv.width = 900; cv.height = 900; cv.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;width:900px;height:900px;background:#f1e8d7'; document.body.appendChild(cv); }
      const ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#f1e8d7'; ctx.fillRect(0, 0, 900, 900);
      const pts = [...B.trunk, ...B.head, ...B.legN.poly, ...B.legF.poly, ...B.legN.shank.poly, ...B.legF.shank.poly, ...B.legN.foot, ...B.legF.foot];
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const S = Math.min(820 / (x1 - x0 + 80), 820 / (y1 - y0 + 80)), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      ctx.setTransform(-S, 0, 0, S, 450 + cx * S, 450 - cy * S); // mirrored as the scene draws her front on the right
      const hand = createHand(ctx, () => ({ seed: 7, boil: 0, scale: S }));
      const wall = D.wombOpen(G.sq, D.WALL_T).map((p) => i.shr(p, G));
      hand.stroke(wall, { key: 'wall', standing: 'invented', tag: false, weight: 1, alpha: 0.8 });
      const P = pelvisGeom();
      hand.stroke(P.sag.sac, { key: 'sac', standing: 'specimen', tag: false, weight: 1, alpha: 0.6 });
      hand.stroke(P.sag.sym, { key: 'sym', standing: 'specimen', tag: false, weight: 1, alpha: 0.6 });
      drawChild({ hand }, B, { key: 'k' });
      ctx.fillStyle = '#c00';
      for (const L of [B.legN, B.legF]) for (const j of L.joints) { ctx.beginPath(); ctx.arc(j[0], j[1], 3 / S * 1.5, 0, 6.3); ctx.fill(); }
    }, [st, v]);
    await page.waitForTimeout(150);
    await shot('c12-kid-' + st + '-' + String(v).replace('.', ''));
  }
};
