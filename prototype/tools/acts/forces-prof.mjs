// SPDX-License-Identifier: AGPL-3.0-or-later
// Forces / chapter 10 profile. Times, in the page, over 120 frames, with a forced canvas flush (getImageData) around each part so that raster cost
// is attributed: the scene's draw, building the forces items, drawing the arrows, the legend; and the whole frame of the shell (its own requestAnimationFrame
// callback plus a flush), so that "rest" = frame - parts = the shell's strip, labels, scale bar, voices, grain.
// Run:  node tools/shot.mjs --url "?scene=c10&nodialog=1" [--size 390x844] --script tools/acts/forces-prof.mjs --out shots/forces-prof-end.png
// The parts are timed with the clock running (state, sway and the boil move on from frame to frame, so the memo of pictures sees what it sees in the shell).
// env FP_NOMEMO=1 draws the memoised pictures directly (as before the memo). env FP_SET="c10,c8,c7,c6" (scenes), FP_DAYS="30,37,45,52,58", FP_N=120.
const SCENES = (process.env.FP_SET || 'c10,c8,c7,c6').split(',');
const DAYS = (process.env.FP_DAYS || '30,37,45,52,58').split(',').map(Number);
const N = Number(process.env.FP_N || 120);

const CONF = {
  c10: () => DAYS.flatMap((d) => [0, 1, 2].flatMap((r) => [true, false].map((f) => ({ day: d, rung: r, forces: f })))),
  c8: () => [8, 10, 12].map((s) => ({ s, rung: 'plan', forces: true })).concat([{ s: 11, rung: 'side', forces: true }, { s: 12.5, rung: 'body', forces: true }]),
  c7: () => [9, 11, 12.5].map((d) => ({ day: d, rung: 'child', forces: true })),
  c6: () => [{ rung: 'dish', forces: true }, { rung: 'inside', forces: true }, { rung: 'both', forces: true }],
};

export default async (page) => {
  await page.evaluate((f) => { window.__fpNoMemo = f; }, process.env.FP_NOMEMO === '1');
  for (const sc of SCENES) {
    await page.evaluate((id) => window.womb.goScene(id), sc);
    await page.waitForTimeout(900);
    for (const c of CONF[sc]()) {
      await page.evaluate(([id, c]) => {
        const w = window.womb, I = w.S.inst, sc = w.S.scene;
        const ri = typeof c.rung === 'number' ? c.rung : sc.rungs.findIndex((r) => r.id === c.rung);
        if (c.day != null) { I.D = c.day; I.dragAt = -99; if (I.setSpans) I.setSpans(w.env); }
        if (c.s != null) { I.s = c.s; I.dragAt = -99; }
        w.view.set(sc, ri, I, true);
        if (c.day != null && id === 'c10') { I.update(1, w.env); I.D = c.day; }
        w.env.noLayerMemo = !!window.__fpNoMemo; I.noLabelMemo = !!window.__fpNoMemo; // FP_NOMEMO=1: the pictures drawn directly, as before the memo
        if (c.forces !== w.S.forces) { w.S.forces = c.forces; if (!c.forces) w.S.fItems = []; }
        if (c.s != null) I.s = c.s;
        if (c.day != null) I.D = c.day;
      }, [sc, c]);
      await page.waitForTimeout(600);
      const r = await page.evaluate(async ([N, c]) => {
        const w = window.womb, I = w.S.inst, env = w.env, v0 = env.view;
        const { drawForces, drawForcesLegend } = await import('/src/draw/forces.js');
        const { FORCES_UI } = await import('/src/shell/text.js');
        const cv = [...document.querySelectorAll('canvas')].sort((a, b) => b.width * b.height - a.width * a.height)[0], ctx = cv.getContext('2d'), dpr = cv.width / env.width;
        const flush = () => ctx.getImageData(0, 0, 1, 1);
        const b0 = env.boil, t0e = env.t;
        const T = { draw: 0, items: 0, arrows: 0, legend: 0 }, now = () => performance.now();
        let nItems = 0;
        for (let i = 0; i < N; i++) {
          const v = env.view;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          flush();
          let a = now();
          ctx.save();
          ctx.setTransform(dpr * v.scale, 0, 0, dpr * v.scale, dpr * (v.cx - v.x * v.scale), dpr * (v.cy - v.y * v.scale));
          env.hand.begin();
          I.draw(ctx, env); flush();
          let b = now(); T.draw += b - a; a = b;
          const items = w.S.forces && I.forces ? I.forces(env) || [] : [];
          b = now(); T.items += b - a; a = b; nItems = items.length;
          if (items.length) { drawForces(env, items); flush(); }
          b = now(); T.arrows += b - a; a = b;
          ctx.restore();
          if (items.length) { drawForcesLegend(env, items, FORCES_UI.signs); flush(); }
          b = now(); T.legend += b - a;
          env.t += 1 / 60; env.boil = b0 + Math.floor(i / 72); I.update(1 / 60, env); // the clock runs, as in the shell's step(): the state moves a little every frame
        }
        for (const k in T) T[k] /= N;
        env.t = t0e; env.boil = b0;
        // the shell's own frames
        const orig = window.requestAnimationFrame.bind(window);
        const cb = [];
        window.requestAnimationFrame = (f) => orig((t) => { const a = now(); f(t); flush(); cb.push(now() - a); });
        const t0 = now();
        await new Promise((res) => { const q = () => (cb.length >= N ? res() : orig(q)); orig(q); });
        const el = now() - t0;
        window.requestAnimationFrame = orig;
        const frame = cb.reduce((s, x) => s + x, 0) / cb.length;
        return { ...T, frame, rest: frame - T.draw - T.items - T.arrows - T.legend, fps: (cb.length / el) * 1000, n: nItems };
      }, [N, c]);
      const f = (x) => x.toFixed(2).padStart(6);
      const tag = `${sc} ${c.day != null ? 'd' + c.day : c.s != null ? 's' + c.s : '  '} r:${c.rung}${c.forces ? ' F' : ' -'}`;
      console.log(`${tag.padEnd(22)} draw${f(r.draw)} items${f(r.items)} arrows${f(r.arrows)} legend${f(r.legend)} rest${f(r.rest)} frame${f(r.frame)} ms  fps ${r.fps.toFixed(1)} n=${r.n}`);
    }
  }
};
