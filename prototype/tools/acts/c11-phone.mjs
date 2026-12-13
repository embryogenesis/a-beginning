// SPDX-License-Identifier: AGPL-3.0-or-later
// c11 on a phone (390x844): a day running at 36 weeks, a light at 34, the face rung at 26. Pictures shots/c11-phone-*.png
export default async (page, shot) => {
  const I = (fn, a) => page.evaluate(fn, a);
  await I(() => { const s = window.womb.S.inst; s.w = 36; s.dragAt = s.life + 1e9; s.onAction('day', window.womb.env); s.dayH = 21.5; });
  await page.waitForTimeout(900);
  await shot('c11-phone-day');
  await I(() => { const s = window.womb.S.inst, e = window.womb.env; s.onAction('day', e); s.w = 34; s.onAction('light', e); });
  await page.waitForTimeout(2500);
  await shot('c11-phone-light');
  await I(() => { const s = window.womb.S.inst, e = window.womb.env; s.lightT0 = -99; s.w = 26; window.womb.view.set(window.womb.S.scene, 2, s, true); });
  await page.waitForTimeout(1200);
  await shot('c11-phone-face');
  await I(() => { const s = window.womb.S.inst; s.w = 20; window.womb.view.set(window.womb.S.scene, 0, s, true); });
  await page.waitForTimeout(1200);
  await shot('c11-phone-body');
};
