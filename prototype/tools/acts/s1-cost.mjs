// SPDX-License-Identifier: AGPL-3.0-or-later
// Cost of one draw of s1 (ms), both rungs, rest and raised: prints the mean of 40 draws each.
export default async (page) => {
  for (const rung of [0, 1]) for (const t of [2, 60]) {
    const ms = await page.evaluate(([rung, t]) => {
      const w = window.womb;
      w.view.set(w.S.scene, rung, w.S.inst, true);
      w.S.inst.bodyT = t; w.S.inst.T = Math.max(0, t - 43);
      const c = document.querySelector('canvas').getContext('2d');
      for (let i = 0; i < 5; i++) w.S.inst.draw(c, w.env);
      const t0 = performance.now();
      for (let i = 0; i < 40; i++) w.S.inst.draw(c, w.env);
      return (performance.now() - t0) / 40;
    }, [rung, t]);
    console.log('rung', rung, 'bodyT', t, 'draw ms', ms.toFixed(2));
  }
};
