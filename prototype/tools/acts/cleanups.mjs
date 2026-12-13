// SPDX-License-Identifier: AGPL-3.0-or-later
// Cleanups sweep: one picture per value of a scene field, at one rung; optionally a count of overlapping hand labels.
//   FIELD=T VALUES="30,60,90" RUNG=3 PREFIX=cl-c6-tube [PRE="i.foo=1"] [SETTLE=700] [PROBE=1]
//   node tools/shot.mjs --url "?scene=c6&still=1&nodialog=1" --script tools/acts/cleanups.mjs --out shots/cl-x.png [--size 1024x768]
// RUNG is a rung index; the field is written on the scene instance (i) with the hand held off (dragAt), then one step of no time.
// PROBE=1 (with NOSHOT=1 for no pictures) wraps hand.label, and for every value prints the pairs of labels whose boxes meet
// (box = what drawLabel returns; KEY = regex on the label keys to look at, default all), and the labels that run past the picture's free area or into the voices' margin.
export default async (page, shot) => {
  const field = process.env.FIELD ?? 'T';
  const values = (process.env.VALUES ?? '30').split(',').map(Number);
  const prefix = process.env.PREFIX ?? 'cl-x';
  const settle = Number(process.env.SETTLE ?? 700);
  const rung = process.env.RUNG;
  const probe = !!process.env.PROBE, noshot = !!process.env.NOSHOT;
  if (rung != null && rung !== '') {
    await page.evaluate((r) => { const w = window.womb; w.view.set(w.S.scene, r, w.S.inst, true); }, Number(rung));
    await page.waitForTimeout(1500);
  }
  if (process.env.PRE) await page.evaluate((src) => { const i = window.womb.S.inst; new Function('i', src)(i); }, process.env.PRE);
  if (probe) {
    await page.evaluate((__KEY) => {
      const h = window.womb.env.hand, orig = h.label.bind(h);
      window.__rec = new Map(); window.__re = new RegExp(__KEY);
      h.label = (t, x, y, o = {}) => { const r = orig(t, x, y, o); if (r && (o.alpha ?? 1) > 0.25 && window.__re.test(o.key ?? t)) window.__rec.set(o.key ?? t, { t, x: r.x, y: r.y, w: r.w, s: o.size ?? 14 }); return r; };
    }, process.env.KEY ?? '.');
  }
  for (const v of values) {
    await page.evaluate(([f, v]) => { const i = window.womb.S.inst; i[f] = v; i.dragAt = i.life + 60; i.update(0, window.womb.env ?? i.e); }, [field, v]);
    await page.waitForTimeout(settle);
    if (probe) {
      await page.evaluate(() => window.__rec.clear());
      await page.waitForTimeout(250);
      const rep = await page.evaluate(() => {
        const e = window.womb.env, f = e.free, vc = e.regions.voices, L = [...window.__rec.values()].map((q) => ({ ...q, x: q.x - 2, y: q.y - 1, y1: q.y + q.s * 1.12 + 2, x1: q.x + q.w + 2 }));
        const bad = [];
        for (let a = 0; a < L.length; a++) {
          for (let b = a + 1; b < L.length; b++) {
            const p = L[a], q = L[b];
            if (p.x < q.x1 && q.x < p.x1 && p.y < q.y1 && q.y < p.y1) bad.push(`"${p.t}" x "${q.t}"`);
          }
          const p = L[a];
          if (p.x < f.x0 - 2 || p.x1 > f.x1 + 2 || p.y < f.y0 - 2 || p.y1 > f.y1 + 2 || (vc && vc.mode === 'col' && p.x < vc.x1)) bad.push(`"${p.t}" outside free [${Math.round(p.x)},${Math.round(p.y)}..${Math.round(p.x1)},${Math.round(p.y1)}]`);
        }
        return { bad, n: L.length };
      });
      console.log(`${field}=${v} (${rep.n} labels): ${rep.bad.length ? rep.bad.join('; ') : 'clean'}`);
    }
    if (!noshot) await shot(prefix + '-' + String(v).replace('.', '_'));
  }
};
