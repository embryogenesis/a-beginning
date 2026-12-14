// SPDX-License-Identifier: AGPL-3.0-or-later
// C7: the joins. The last picture of chapter 6 (the blastocyst in its shell, hour 120), the first of chapter 7 (day 5), the last of chapter 7 (day 13)
// and the first of chapter 8 (stage 6), each at the middle rung, in shots/c7-join-*.png.
// Run: node tools/shot.mjs --url "?x=1&nodialog=1&still=1" --script tools/acts/c7-join.mjs --out shots/c7-join-end.png
export default async (page, shot) => {
  const go = async (id, f, rung) => {
    await page.evaluate((id) => window.womb.goScene(id), id);
    await page.waitForTimeout(700);
    await page.evaluate(([f, rung]) => { const w = window.womb, I = w.S.inst; f(I); I.dragAt = I.life + 60; if (rung != null) w.view.set(w.S.scene, rung, I, true); }, [null, rung].map((x, i) => (i === 0 ? x : x)));
  };
  void go;
  const set = async (id, js, rung) => {
    await page.evaluate((id) => window.womb.goScene(id), id);
    await page.waitForTimeout(700);
    await page.evaluate(([js, rung]) => { const w = window.womb, I = w.S.inst; new Function('I', js)(I); I.dragAt = I.life + 60; w.view.set(w.S.scene, rung, I, true); }, [js, rung]);
    await page.waitForTimeout(700);
  };
  await set('c6', 'I.T = 120', 1); await shot('c7-join-c6last');
  await set('c7', 'I.D = 5', 1); await shot('c7-join-c7first');
  await set('c7', 'I.D = 13', 1); await shot('c7-join-c7last');
  await set('c8', 'I.s = 6', 1); await shot('c7-join-c8first');
};
