// SPDX-License-Identifier: AGPL-3.0-or-later
export default async (page) => {
  const r = await page.evaluate(() => new Promise((res) => {
    const w = window.womb, s = w.S.inst;
    s.D = 33; s.dragAt = s.life + 1e6; w.view.set(w.S.scene, 1, s, true); s.setSpans(w.env);
    requestAnimationFrame(() => requestAnimationFrame(() => { const y = s._per.yolk; res({ n: y.stalk.length, cum: y.stalkCum[y.stalkCum.length - 1], thr: y.thread.length, sIn: y.stalkIn.length, first: y.stalk[0], last: y.stalk[y.stalk.length - 1], c: y.c, sc: w.env.view.scale }); }));
  }));
  console.log(JSON.stringify(r));
};
