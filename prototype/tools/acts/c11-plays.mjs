// SPDX-License-Identifier: AGPL-3.0-or-later
// c11: the plays before and after their onset weeks, on the jointed child: a stroked belly (before 21 / after), a voice (before 19 / after 27),
// her live voice (35 / 36), the light (32 / 34), a day (28 / 38 at 22 h). Start: ?scene=c11&t=1&nodialog=1. Env: RUNG (default 1).
export default async (page, shot) => {
  const I = (fn, a) => page.evaluate(fn, a);
  const rung = Number(process.env.RUNG ?? 1);
  await I((r) => window.womb.view.set(window.womb.S.scene, r, window.womb.S.inst, true), rung);
  const base = (w) => I((w) => { const s = window.womb.S.inst; s.w = w; s.dragAt = s.life + 1e9; s.touching = false; s.stroking = false; s.touchAmt = 0; s.voice = null; s.lightT0 = -99; s.dayOn = false; s._gk = null; }, w);
  for (const w of [19, 26]) {
    await base(w);
    await I(() => { const s = window.womb.S.inst, e = window.womb.env; s.stroking = true; s.touchY = s.strokeY(e); });
    await page.waitForTimeout(2600);
    await shot(`c11-play-stroke-w${w}`);
  }
  for (const [w, id] of [[17, 'her'], [22, 'her'], [30, 'out']]) {
    await base(w);
    await I(([id]) => { const s = window.womb.S.inst, e = window.womb.env; s.presses = 0; s.onAction(id, e); s.voice.resp = true; s.voice.arrive = 0.3; }, [id]);
    await page.waitForTimeout(1500);
    await shot(`c11-play-voice-${id}-w${w}`);
  }
  for (const [w, id] of [[35, 'her'], [36, 'her'], [36, 'hers']]) {
    await base(w);
    await I(([id]) => { const s = window.womb.S.inst, e = window.womb.env; s.onAction(id, e); s.voice.arrive = 0.3; }, [id]);
    await page.waitForTimeout(id === 'her' && w === 36 ? 4500 : 1800);
    await shot(`c11-play-live-${id}-w${w}`);
  }
  for (const w of [32, 34]) {
    await base(w);
    await I((w) => { const s = window.womb.S.inst; if (w >= 33) s.lightT0 = s.life; }, w);
    await page.waitForTimeout(2800);
    await shot(`c11-play-light-w${w}`);
  }
  for (const w of [28, 38]) {
    await base(w);
    await I(() => { const s = window.womb.S.inst; s.dayOn = true; s.dayH = 22.5; });
    await page.waitForTimeout(1200);
    await shot(`c11-play-day-w${w}`);
  }
};
