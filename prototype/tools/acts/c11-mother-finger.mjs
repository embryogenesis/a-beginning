// c11 (her body): the finger down the front of her belly at weeks 24 and 36 (the stroke follows the belly line), and a kick that shows on her belly (weeks 22 to 36).
// Env: RUNGS="0,1" (default), PREFIX="c11-mother-fg". Start: ?scene=c11&nodialog=1
export default async (page, shot) => {
  const I = (fn, a) => page.evaluate(fn, a);
  const prefix = process.env.PREFIX ?? 'c11-mother-fg';
  const rungs = (process.env.RUNGS ?? '0,1').split(',').map(Number);
  for (const rung of rungs) for (const w of [24, 36]) {
    await I(([r, w]) => { const s = window.womb.S.inst; s.w = w; s.dragAt = s.life + 1e9; s.stroking = false; s.touching = false; window.womb.view.set(window.womb.S.scene, r, s, true); }, [rung, w]);
    await page.waitForTimeout(900);
    await I(() => { const s = window.womb.S.inst, e = window.womb.env; s.onAction('stroke', e); });
    for (let k = 0; k < 3; k++) {
      await page.waitForTimeout(k === 0 ? 1200 : 1500);
      const o = await I(() => { const s = window.womb.S.inst, e = window.womb.env, G = s.geo(e); const y = Math.min(Math.max(s.touchY, G.yHi), G.yLo); return { y, x: s.skinDented(y, G), front: G.her.fx(y), yHi: G.yHi, yLo: G.yLo }; });
      console.log(`rung ${rung} week ${w} stroke ${k}: y ${o.y.toFixed(0)} skin x ${o.x.toFixed(0)} (line ${o.front.toFixed(0)}), range ${o.yHi.toFixed(0)} to ${o.yLo.toFixed(0)}`);
      await shot(`${prefix}-w${w}-r${rung}-${k}`);
    }
    await I(() => { const s = window.womb.S.inst, e = window.womb.env; s.onAction('stroke', e); s.touchAmt = 0; });
  }
  // a kick on her belly: find a moment at week 26 in which the wall pushes out, and look at it
  for (const rung of rungs) {
    await I(([r]) => { const s = window.womb.S.inst; s.w = 26; s.dragAt = s.life + 1e9; s.stroking = false; s.touchAmt = 0; window.womb.view.set(window.womb.S.scene, r, s, true); }, [rung]);
    const found = await I(() => {
      const s = window.womb.S.inst, e = window.womb.env; const t0 = s.life;
      for (let dt = 0; dt < 2400; dt += 0.5) { s.life = t0 + dt; s._gk = null; const G = s.geo(e); if (G.skinBulge && G.skinBulge.amp > 6) return { dt, amp: G.skinBulge.amp, y: G.skinBulge.y }; }
      s.life = t0; return null;
    });
    console.log('kick found', JSON.stringify(found));
    await page.waitForTimeout(500);
    await shot(`${prefix}-kick-r${rung}`);
  }
};
