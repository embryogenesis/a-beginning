// SPDX-License-Identifier: AGPL-3.0-or-later
// c11: the new viewer-set state (a day running, a light on, her live voice at 36 weeks) goes into state() and comes back from restore()
// as the same picture. Start: ?scene=c11&t=1&nodialog=1
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
export default async (page) => {
  const out = await page.evaluate(() => {
    const s = window.womb.S.inst, e = window.womb.env;
    const snap = () => { s._gk = null; const G = s.geo(e); return JSON.stringify({ M: G.M, o: G.bodyOpts, l: s.lightAmt(), a: s.afterLight(), c: s.calm(), d: s.dayOn, h: s.dayOn ? s.dayH : 0, v: s.voice && { k: s.voice.kind, m: s.voice.mode, r: s.voice.resp } }, (k, v) => (typeof v === 'number' ? Math.round(v * 1e5) / 1e5 : v)); };
    const res = [];
    const test = (name, setup) => {
      s.w = 34; s.dragAt = s.life + 1e9; s.dayOn = false; s.lightT0 = -99; s.voice = null;
      setup();
      const a = snap();
      const st = JSON.parse(JSON.stringify(s.state()));
      s.dayOn = false; s.dayH = 6; s.lightT0 = -99; s.voice = null; s.w = 20;
      s.restore(st, e);
      const b = snap();
      let why = ''; if (a !== b) { const A = JSON.parse(a), B = JSON.parse(b); const walk = (x, y, p) => { for (const k of Object.keys(x)) { if (typeof x[k] === 'object' && x[k]) walk(x[k], y[k] ?? {}, p + k + '.'); else if (x[k] !== y[k]) why += p + k + ':' + x[k] + '/' + y[k] + ' '; } }; walk(A, B, ''); }
      res.push([name, a === b, Object.keys(st).join(',') + ' ' + why]);
    };
    test('day', () => { s.onAction('day', e); s.dayH = 13.3; });
    test('light', () => { s.onAction('light', e); s.life += 3; });
    s.w = 36;
    test('her voice, talking', () => { s.w = 36; s.onAction('her', e); s.life += 2; });
    test('her voice, silence', () => { s.w = 36; s.onAction('hers', e); s.life += 2; });
    return res;
  });
  for (const [n, ok, keys] of out) console.log(n, ok ? 'same' : 'DIFFERENT', keys);
  for (const [n, ok] of out) assert(ok, n + ' does not round-trip');
};
