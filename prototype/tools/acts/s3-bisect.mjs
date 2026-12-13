// SPDX-License-Identifier: AGPL-3.0-or-later
// s3: which part of the picture costs the frame rate? Switches one part off at a time (T 600, rung 2) and counts frames.
export default async (page) => {
  const parts = [null, 'drawTube', 'hand.wash:lumen', 'hand.wash:uw', 'hand.stroke:ue', 'hand.stroke:fd', 'canvas.fill', 'canvas.stroke'];
  for (const off of parts) {
    const fps = await page.evaluate(([part]) => new Promise((res) => {
      const w = window.womb; w.view.set(w.S.scene, 2, w.S.inst, true); w.S.openingDone = true;
      const inst = w.S.inst; inst.t = 600; inst.lp = 10;
      const keep = {};
      const h = w.env.hand, g = h.ctx;
      let restore = () => {};
      if (part && part.startsWith('hand.')) {
        const [fn, key] = part.slice(5).split(':'); const f = h[fn];
        h[fn] = function (pts, o) { if (o && o.key && (o.key === key || (key === 'uw' && (o.key === 'lw' || o.key === 'uw')) || (key === 'fd' && /^fd/.test(o.key)) || (key === 'ue' && (o.key === 'ue' || o.key === 'le')))) return; return f.call(this, pts, o); };
        restore = () => { h[fn] = f; };
      } else if (part && part.startsWith('canvas.')) {
        const fn = part.slice(7), f = g[fn]; let inTube = false;
        const dt = inst.drawTube; inst.drawTube = function (...a) { inTube = true; g[fn] = () => {}; try { return dt.apply(this, a); } finally { g[fn] = f; delete g[fn]; inTube = false; } };
        restore = () => { inst.drawTube = dt; };
      } else if (part) { keep[part] = inst[part]; inst[part] = () => {}; }
      const upd = inst.update; inst.update = function (dt, e) { const t0 = this.t, l0 = this.lp; upd.call(this, dt, e); this.t = t0; this.lp = l0 + dt * 12; };
      let n = 0; const t0 = performance.now();
      const f = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else { inst.update = upd; if (part && keep[part]) inst[part] = keep[part]; restore(); res(n / 2); } };
      requestAnimationFrame(f);
    }), [off]);
    console.log(off ?? 'all on', fps);
  }
};
