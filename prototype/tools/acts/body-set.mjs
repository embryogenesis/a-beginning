// SPDX-License-Identifier: AGPL-3.0-or-later
// Helper for pictures: runs the JavaScript in BODY_SET against the scene instance `s` (window.womb.S.inst) and
// the env `e`, refreshes the camera at once, waits, and lets shot.mjs take the picture.
// BODY_WAIT sets the wait in ms; BODY_RUNG picks a rung.
export default async (page) => {
  const code = process.env.BODY_SET || '';
  const rung = process.env.BODY_RUNG;
  await page.evaluate(([c, r]) => {
    const w = window.womb, s = w.S.inst, e = w.env;
    if (c) (new Function('s', 'e', c))(s, e);
    w.view.set(w.S.scene, r === undefined || r === '' ? w.view.rungIndex : +r, s, true);
  }, [code, rung]);
  await page.waitForTimeout(Number(process.env.BODY_WAIT || 500));
};
