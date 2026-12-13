// c11 (her body): milliseconds per frame spent in each part of the scene's draw, at some weeks and rungs. Start: ?scene=c11&t=1&nodialog=1
export default async (page) => {
  const cells = (process.env.CELLS ?? '37:0,37:2,32:2,25:1').split(',').map((c) => c.split(':').map(Number));
  for (const [w, rung] of cells) {
    await page.evaluate(([r, w]) => {
      const s = window.womb.S.inst; s.w = w; s.dragAt = s.life + 1e9; window.womb.view.set(window.womb.S.scene, r, s, true);
      if (!s.__wrapped) {
        s.__wrapped = true; s.__t = {};
        for (const k of ['draw', 'drawMother', 'drawRoom', 'drawBones', 'drawPlacenta', 'drawCord', 'drawChild', 'drawRuler', 'drawWallKey', 'drawLegend', 'drawStrip', 'computeGeo', 'drawLight', 'drawVoice', 'drawFinger']) {
          if (typeof s[k] !== 'function') continue;
          const f = s[k].bind(s);
          s[k] = (...a) => { const t0 = performance.now(); const r = f(...a); s.__t[k] = (s.__t[k] ?? 0) + performance.now() - t0; s.__n = (k === 'draw' ? (s.__n ?? 0) + 1 : s.__n); return r; };
        }
      }
      s.__t = {}; s.__n = 0;
    }, [rung, w]);
    await page.waitForTimeout(2500);
    const t = await page.evaluate(() => { const s = window.womb.S.inst; return { n: s.__n, t: s.__t }; });
    console.log(`week ${w} rung ${rung}: ` + Object.entries(t.t).map(([k, v]) => `${k} ${(v / t.n).toFixed(2)}`).join('  ') + `  (frames ${t.n})`);
  }
};
