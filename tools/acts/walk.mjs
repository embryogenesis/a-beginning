// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?x=1 size=1280x800 secs=124
// Walks the whole passage: arrival -> dialog -> the very beginning -> c0, S1 .. S7,
// c6 .. c13, pressing "Go on" each time (the last scene offers none). In every scene: seeks, opens one
// hold-card (a real hold), one story (the quiet marker, then its list) and "In words", uses the scene's play
// once (a drag on the time strip, an action button, or a drag on the picture), saves one picture at a telling
// moment. Fails on any assertion; shot.mjs fails on any console error. Pictures: shots/walk-<id>.png
// (shots/walk-phone-<id>.png when the viewport is narrower than 500 px).
//   node tools/shot.mjs --url "?x=1" --script tools/acts/walk.mjs --out shots/walk-end.png
//   node tools/shot.mjs --url "?x=1" --size 390x844 --script tools/acts/walk.mjs --out shots/walk-phone-end.png
// (run with the sandbox off: the headless browser cannot start inside it)
// WALK_ONLY=c8,c9 limits the scenes (the walk then jumps to the first of them); the checks of the others are skipped.
// After c13 the walk goes on to the page "Reflection" (the chapter without a number): its chip, the page, one picture
// (shots/walk-reflection.png, walk-phone-reflection.png); WALK_ONLY=reflection runs only that.

import { SCENE_IDS, tool, toolShown } from '../lib/site.mjs';
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };

// seconds to run each scene to before the play (`pre`), and the telling moment's seek (`pic`, at `clock`, on `rung`);
// `setup` is run in the page after the seek (it may set the scene's own state, for the picture only)
const PLAN = {
  c0: { pre: 6, pic: 14 },
  s1: { pre: 20, pic: 30 },
  s2: { pre: 25, pic: 5 },
  s3: { pre: 20, pic: 5 },
  s4: { pre: 25, pic: 36 },
  s5: { pre: 12, pic: 10 },
  s6: { pre: 14, pic: 14, clock: 'hours' },
  s7: { pre: 60, pic: 95 },
  c6: { pre: 6, pic: 120 },
  c7: { pre: 6, pic: 200 },
  c8: { pre: 6, pic: 200 },
  c9: { pre: 6, pic: 120 },
  c10: { pre: 6, pic: 200 },
  c11: { pre: 6, pic: 300 },
  c12: { pre: 6, pic: 40 },
  c13: { pre: 6, pic: 60 },
};

export default async (page, shot) => {
  const vp = page.viewportSize();
  const phone = vp.width < 500;
  const only = (process.env.WALK_ONLY || '').split(',').filter(Boolean);
  const name = (id) => `walk-${phone ? 'phone-' : ''}${id}`;
  const ev = (f, a) => page.evaluate(f, a);
  const sim = (s) => ev((x) => window.womb.simulate(x), s);
  const settle = (ms = 250) => page.waitForTimeout(ms);

  // ---- arrival, dialog ----
  assert(await page.isVisible('#begin'), 'arrival has Begin');
  await page.click('#begin');
  assert(await page.isVisible('#dialog'), 'dialog opens');
  await page.click('#dlg-begin');
  await settle(500);
  assert(await page.isVisible('#frame'), 'frame is up');

  const ids = SCENE_IDS;
  for (const id of ids) {
    if (only.length && !only.includes(id)) continue;
    const cur = await ev(() => window.womb.S.scene.id);
    if (only.length && cur !== id) await ev((i) => window.womb.goScene(i), id);
    const cur2 = await ev(() => window.womb.S.scene.id);
    assert(cur2 === id, `expected ${id}, in ${cur2}`);
    const plan = PLAN[id];
    await sim(plan.pre);
    // the stories come up at times of their own: run on until the first one
    const firstAt = await ev(() => Math.min(99999, ...(window.womb.S.scene.factoids ?? []).map((f) => f.at)));
    if (firstAt < 99999 && firstAt + 1 > plan.pre) await sim(firstAt + 1 - plan.pre);
    await settle();

    // age and size block: from chapter 6 on the shell shows one line that opens
    if (['c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12', 'c13'].includes(id)) {
      assert(await page.isVisible('#meta .pill'), `${id}: the age line shows`);
    }

    // one hold-card: a real hold on the topmost element that has a shape
    const pos = await ev(() => {
      const { S, env } = window.womb;
      const v = env.view;
      const free = env.free;
      const scr = (x, y) => [v.cx + (x - v.x) * v.scale, v.cy + (y - v.y) * v.scale];
      const list = S.inst.elements(env).filter((e) => e.shape && !['corner', 'bodypage', 'clock', 'strip', 'ledger', 'size'].includes(e.id)).reverse();
      for (const e of list) {
        const s = e.shape;
        let p = null;
        if (s.type === 'circle') p = scr(s.x, s.y);
        else if (s.type === 'ring') p = scr(s.x + (s.r0 + s.r1) / 2, s.y);
        else if (s.type === 'rect') p = scr((s.x0 + s.x1) / 2, (s.y0 + s.y1) / 2);
        else if (s.type === 'poly') { const q = (s.polys ?? [s.pts])[0]; p = scr(q.reduce((a, b) => a + b[0], 0) / q.length, q.reduce((a, b) => a + b[1], 0) / q.length); }
        if (p && p[0] > free.x0 + 4 && p[0] < free.x1 - 4 && p[1] > free.y0 + 4 && p[1] < free.y1 - 4) return { x: p[0], y: p[1], id: e.id };
      }
      return null;
    });
    if (pos) {
      await page.mouse.move(pos.x, pos.y);
      await page.mouse.down();
      await page.waitForTimeout(700);
      await page.mouse.up();
      await settle(150);
    }
    if (!(await page.isVisible('#panel'))) {
      // the hold missed (covered shape, or consumed by the scene's own hold): use the list
      await tool(page, '#t-words');
      await page.click('#panel .elist .btn');
    }
    assert(await page.isVisible('#panel'), `${id}: a card opened`);
    await page.keyboard.press('Escape');

    // one story: the one quiet marker, its list, the first story in it
    if (await page.isVisible('#markers .marker')) {
      await page.click('#markers .marker');
      assert(await page.isVisible('#panel .elist .btn'), `${id}: the marker opens a list`);
      await page.click('#panel .elist .btn');
      assert((await page.textContent('#panel h2')).trim().length > 0, `${id}: a story opened`); // not > 3: a title in Japanese or Chinese can be two characters
      await page.keyboard.press('Escape');
    } else console.log(`${id}: no story marker yet`);

    // In words
    await tool(page, '#t-words');
    assert((await page.textContent('#panel .words-text')).length > 40, `${id}: words say something`);
    await page.keyboard.press('Escape');

    // the scene's play, once
    const drag = async (x0, y0, x1, y1, n = 14) => {
      await page.mouse.move(x0, y0);
      await page.mouse.down();
      for (let i = 1; i <= n; i++) await page.mouse.move(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n + Math.sin(i) * 6);
      await page.mouse.up();
    };
    const free = await ev(() => ({ ...window.womb.env.free }));
    const cx = free.cx, cy = free.cy;
    if (id === 's1') { await drag(cx - 80, cy, cx + 80, cy + 20); }
    else if (id === 's2') {
      const p = await ev(() => { const i = window.womb.S.inst, v = window.womb.env.view; return [v.cx + (i.px[0] - v.x) * v.scale, v.cy + (i.py[0] - v.y) * v.scale]; });
      if (p[0] > 10 && p[0] < vp.width - 10 && p[1] > free.y0 && p[1] < free.y1) await drag(p[0], p[1], p[0] + 90, p[1] - 60);
      else await drag(cx - 80, cy, cx + 80, cy - 40);
    } else if (id === 's3' || id === 's4') await drag(cx - 100, cy, cx + 100, cy + 30);
    else if (id === 's5') {
      await page.click('#actions [data-action="page"]');
      await settle(900);
      await shot(name(id) + '-fold');
      await page.click('#actions [data-action="again"]');
    } else if (id === 's6') {
      await sim(10);
      await page.click('#actions [data-action="wave"]');
    } else if (id === 's7') {
      await page.click('#actions [data-action="later"]');
      await page.click('#actions [data-action="later"]');
      await page.click('#actions [data-action="earlier"]');
      // the shared time strip: the keyboard moves it
      const T0 = await ev(() => window.womb.S.inst.T);
      await page.focus('#strip-kbd');
      await page.keyboard.press('ArrowRight');
      assert((await ev(() => window.womb.S.inst.T)) > T0, 's7: an arrow key moves the time strip');
    } else {
      // generic: a real drag along the scene's time strip if it has one in reach, else its first live action, else a drag
      const L = await ev(() => { const s = window.womb.S.strip; return s && s.L && (s.spec.interactive !== false) ? { x0: s.L.x0, x1: s.L.x1, y: s.L.y } : null; });
      const acts = await page.$$('#actions button:not([disabled])');
      if (L) {
        await drag(L.x0 + (L.x1 - L.x0) * 0.2, L.y, L.x0 + (L.x1 - L.x0) * 0.6, L.y, 10);
      } else if (acts.length) {
        const later = await page.$('#actions [data-action="later"]:not([disabled])');
        await (later ?? acts[0]).click();
      } else await drag(cx - 100, cy, cx + 100, cy + 30);
      if (id === 'c7') {
        await page.click('#actions [data-action="later"]');
        await settle(300);
      }
    }
    await settle(300);

    // the telling moment: re-enter at a fixed seek so the picture is reproducible
    if (id === 's5') { await page.click('#actions [data-action="page"]'); await settle(900); } // page back for the body's picture
    await ev(([s, i, c, r, su]) => {
      window.womb.goScene(i, { ...(c ? { clock: c } : {}), ...(r != null ? { rung: r } : {}) });
      window.womb.simulate(s);
      if (su) new Function('w', su)(window.womb);
    }, [plan.pic, id, plan.clock ?? null, plan.rung ?? null, plan.setup ?? null]);
    await settle(1500);
    await shot(name(id));

    // run to done and go on (a scene with a strip is taken to its end by the End key first)
    let n = 0;
    while (!(await ev(() => window.womb.S.inst.done(window.womb.env))) && n++ < 500) {
      await sim(10);
      if (n === 3 && (await page.isVisible('#strip-kbd'))) {
        await page.focus('#strip-kbd');
        await page.keyboard.press('End');
      }
      if (n === 6) {
        const acts2 = await page.$$('#actions [data-action="later"]:not([disabled])');
        for (let k = 0; k < 40 && acts2.length; k++) { const b = await page.$('#actions [data-action="later"]:not([disabled])'); if (!b) break; await b.click(); await sim(1); }
      }
    }
    assert(n < 500, `${id}: done() became true`);
    await settle(1300);
    if (id !== 'c13') {
      assert(await page.isVisible('#threshold .btn'), `${id}: Go on is offered`);
      await shot(name(id) + '-end');
      await page.click('#threshold .btn');
      await settle(400);
    } else {
      assert(await page.isVisible('#threshold'), 'c13: the threshold words show');
      assert(!(await page.isVisible('#threshold .btn')), 'c13: no Go on after the last scene');
      await shot(name(id) + '-end');
    }
  }

  // ---- Reflection: the chapter without a number, after 13 (the chip; on a phone the list)
  if (!only.length || only.includes('reflection')) {
    if (phone) {
      await page.click('#ribbon .chip.cur');
      await page.click('#chapter-list .row[data-chapter="reflection"]');
    } else await page.click('#ribbon .chip.chap.refl');
    await settle(500);
    assert((await ev(() => window.womb.S.mode)) === 'reflection', 'reflection: the chip opens the page');
    assert(await page.isVisible('#reflection .rhow'), 'reflection: How to read this shows');
    assert((await ev(() => document.querySelectorAll('#reflection .claim:not(.need)').length)) === 154, 'reflection: 154 lines');
    await shot(name('reflection'));
    // and back into the journey
    await ev(() => window.womb.goScene('c13'));
    await settle(300);
    assert(await page.isVisible('#controls'), 'reflection: the journey is back');
  }
};
