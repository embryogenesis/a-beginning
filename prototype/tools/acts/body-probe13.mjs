// SPDX-License-Identifier: AGPL-3.0-or-later
// Prints some points of chapter 13 in screen px (a helper for looking at the layout).
export default async (page) => {
  const o = await page.evaluate(() => {
    const w = window.womb, e = w.env, s = w.S.inst;
    s.T = +(window.__T ?? 2300); s.dragAt = s.life + 1e6; s.updateRungs(e); w.view.set(w.S.scene, 0, s, true);
    const G = s.G(e), f = (p) => e.toScreen(p[0], p[1]).map(Math.round);
    return { S: f(G.S), el: f(G.el), wr: f(G.wr), tip: f(G.tip), hand: f(G.hand), belly: f(G.B.belly), crown: f(G.B.crown), rump: f(G.B.rump), head: f(G.B.headC), C: f(G.C), scale: e.view.scale };
  });
  console.log(JSON.stringify(o));
};
