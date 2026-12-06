// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: prints numbers of the picture at a moment (for drawing the sac and the legs): PROBE="1:8.4" (stage 1, hours) or "2:0.3".
//   PROBE="2:0.3" node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1" --script tools/acts/c12-probe.mjs --out shots/c12-probe.png
export default async (page) => {
  await page.waitForTimeout(300);
  for (const it of (process.env.PROBE || '1:0').split(',')) {
    const [st, v] = it.split(':').map(Number);
    const out = await page.evaluate(([st, v]) => {
      const i = window.womb.S.inst, D = window.womb.S.scene._dbg;
      i.stage = st; if (st === 1) i.T = v; else i.q = v;
      const G = i.G(), C = i.geom(G), B = C.B, r = (p) => p.map((x) => Math.round(x));
      const sOf = (p) => { let best = 0, bd = 1e18; for (let s = 200; s < 900; s += 2) { const q = D.pathAt(s), d = (q.x - p[0]) ** 2 + (q.y - p[1]) ** 2; if (d < bd) { bd = d; best = s; } } return best; };
      const lead = B.head.reduce((m, p) => Math.max(m, sOf(p)), 0);
      const L = (lg) => lg.joints.map(r);
      return { G: { cm: G.cm, sC: G.sC, fold: G.fold, sh: G.shoulders, born: G.born, lift: G.lift }, lead, path: [380, 392, 400, 410, 420, 430].map((s) => { const q = D.pathAt(s); return [s, Math.round(q.x), Math.round(q.y), +q.a.toFixed(2)]; }), legN: L(B.legN), legF: L(B.legF), rump: r(B.rump), crown: r(B.crown), inner0: C.inner.slice(0, 3).map((o) => [r(o.l), r(o.r)]), plIn: [r(C.PG.inner[0]), r(C.PG.inner[C.PG.inner.length - 1])] };
    }, [st, v]);
    console.log(it, JSON.stringify(out));
  }
};
