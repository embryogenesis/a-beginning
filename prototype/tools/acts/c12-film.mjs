// SPDX-License-Identifier: AGPL-3.0-or-later
// C12: a filmstrip of the one line, held at chosen places, at chosen rungs.
//   FILM="0,0.02,..." RUNGS="0,1,3" TAG=a node tools/shot.mjs --url "?scene=c12&nodialog=1&still=1" --script tools/acts/c12-film.mjs --out shots/c12-film.png
// FILM: places on the line (0 the first wave, 1 the child born); FILM_U=1: stations of the drawing (0.76 = the head born) instead.
// FILM="line:N" takes N places evenly over the whole line. Writes shots/c12-film-<TAG>[p]-<rung>-<nn>.png and prints the frame list.
export default async (page, shot) => {
  await page.waitForTimeout(400);
  const f = process.env.FILM || 'line:11';
  const xs = f.startsWith('line:') ? Array.from({ length: +f.slice(5) }, (_, i, a) => +(i / (a.length - 1)).toFixed(4)) : f.split(',').map(Number);
  const rungs = (process.env.RUNGS || '1').split(',').map(Number);
  const tag = process.env.TAG || 'x';
  const ph = (await page.viewportSize()).width < 600 ? 'p' : '';
  for (const r of rungs) for (let n = 0; n < xs.length; n++) {
    const x = xs[n];
    const info = await page.evaluate(([r, x, u]) => { const w = window.womb, i = w.S.inst, d = w.S.scene._dbg; i.x = u ? d.xOfU(x) : x; i.dragAt = i.life + 999; w.view.set(w.S.scene, r, i, true); const G = i.G(); return { x: +i.x.toFixed(4), T: +G.T.toFixed(2), cm: +G.cm.toFixed(1), ph: G.ph, sub: G.sub }; }, [r, x, !!process.env.FILM_U]);
    await page.waitForTimeout(300);
    const nm = 'c12-film-' + tag + ph + '-' + r + '-' + String(n).padStart(2, '0');
    await shot(nm);
    console.log(nm, JSON.stringify(info));
  }
};
