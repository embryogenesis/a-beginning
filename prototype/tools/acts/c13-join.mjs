// SPDX-License-Identifier: AGPL-3.0-or-later
// C12 -> C13: the cut. Chapter 12 ends with the child born, lying clear of her, the cord running back into her; chapter 13 opens with
// the child on her chest. The way between is not shown (an accepted cut). Takes chapter 12 at its end (the "Go on" box showing),
// asserts that the child is born and out of her and nothing of a lift is drawn, presses "Go on", asserts that chapter 13 opens with
// the child on her chest, and writes both pictures; prints where crown, rump and belly land (CSS px).
//   node tools/shot.mjs --url "?scene=c12&c12=1&t=0.1&nodialog=1" --script tools/acts/c13-join.mjs --out shots/c13-join-end.png [--size WxH]
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page, shot) => {
  await page.waitForFunction(() => window.womb && window.womb.S.inst);
  await page.evaluate(() => { const i = window.womb.S.inst; i.dragAt = i.life + 1e6; });
  await page.waitForTimeout(1500);
  const tag = (await page.viewportSize()).width + '';
  const where = () => page.evaluate(() => {
    const w = window.womb, i = w.S.inst, e = i.e;
    let B, W = (p) => p;
    if (w.S.scene.id === 'c13') B = i.G(e).B; else { const d = w.S.scene._dbg; B = i.geom(i.G()).B; W = d.toW; }
    const f = (p) => e.toScreen(...W(p)).map((v) => Math.round(v));
    return { id: w.S.scene.id, crown: f(B.crown), rump: f(B.rump), belly: f(B.belly), scale: +e.view.scale.toFixed(4) };
  });
  // chapter 12 at its end: done, the child born and outside her body's outline, the words say born, none says chest
  const end = await page.evaluate(() => {
    const w = window.womb, i = w.S.inst, e = i.e, G = i.G(), C = i.geom(G);
    const her = i.elements(e).find((x) => x.id === 'her').shape.pts.map(w.S.scene._dbg.toM);
    const inP = (x, y, P) => { let c = false; for (let a = 0, b = P.length - 1; a < P.length; b = a++) if ((P[a][1] > y) !== (P[b][1] > y) && x < ((P[b][0] - P[a][0]) * (y - P[a][1])) / (P[b][1] - P[a][1]) + P[a][0]) c = !c; return c; };
    const pts = [...C.B.head, ...C.B.trunk], inside = pts.filter((p) => inP(p[0], p[1], her)).length / pts.length;
    return { done: i.done(e), x: i.x, born: G.born, inside, ids: i.elements(e).map((x) => x.id), words: i.describe(e), thr: w.S.scene.thresholdText };
  });
  console.log('c12 end', JSON.stringify({ ...end, words: end.words.slice(0, 80), ids: end.ids.length }));
  assert(end.done && end.x === 1, 'chapter 12 is at its end');
  assert(end.born >= 0.999, 'the child is born');
  assert(end.inside < 0.05, 'the child lies outside her body: ' + end.inside);
  assert(!/chest/.test(end.thr) && !/chest/.test(end.words), 'chapter 12 does not say the child lies on her chest');
  const a = await where();
  await shot('c13-join-' + tag + '-a');
  const go = page.getByRole('button', { name: 'Go on' });
  await go.click();
  await page.evaluate(() => { const w = window.womb; w.S.paused = true; });
  await page.waitForTimeout(1200);
  const b = await where();
  await shot('c13-join-' + tag + '-b');
  const c13 = await page.evaluate(() => window.womb.S.inst.describe(window.womb.env));
  assert(b.id === 'c13', 'Go on opens chapter 13');
  assert(/chest/.test(c13), 'chapter 13 opens with the child on her chest: ' + c13.slice(0, 160));
  console.log(JSON.stringify(a)); console.log(JSON.stringify(b));
};
