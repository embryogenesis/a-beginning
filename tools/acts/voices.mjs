// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?scene=c0&nodialog=1 size=1280x800 secs=76
// The layer of voices, scene by scene. The layer is on at the start on a wide screen and off on a phone (the switch in the top bar sets it; the note on what
// the voices are never opens by itself, only from "About these"), walks all sixteen scenes with it on and in each: steps to another voice, opens the card
// of a voice with a real hold, opens "All voices here" and a voice from it, and saves one picture
// (shots/voices-<id>.png, shots/voices-phone-<id>.png on a phone). Checks that the margin never overlaps the picture's
// area, the strip, the band, the age and size column, the marker or the controls. Also checks the rules of change:
// a voice of the chapter comes at random, another one by itself every 20 seconds, never while paused. Also: an invented voice shows its mark in the
// strip, the list and the card (and its card shows the passage it rests on), and a verbatim voice never does; a small child's
// second-hand voice and the longest lists are saved as pictures (shots/voices[-phone]-invented-*.png, -second-hand-*, -list-*).
//   node tools/shot.mjs --url "?scene=c0&nodialog=1" --script tools/acts/voices.mjs --out shots/voices-end.png
//   node tools/shot.mjs --url "?scene=c0&nodialog=1" --size 390x844 --script tools/acts/voices.mjs --out shots/voices-phone-end.png
// VOICES_ONLY=c11,c12 limits the scenes.

import { SCENE_IDS, tool, toolShown } from '../lib/site.mjs';
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };

// where to look at each scene (seconds into it), as in walk.mjs
const PIC = { c0: 14, s1: 30, s2: 60, s3: 5, s4: 36, s5: 10, s6: 14, s7: 95, c6: 120, c7: 200, c8: 200, c9: 120, c10: 200, c11: 300, c12: 40, c13: 100 };

export default async (page, shot) => {
  const vp = page.viewportSize();
  const phone = vp.width < 500;
  const only = (process.env.VOICES_ONLY || '').split(',').filter(Boolean);
  const name = (id) => `voices-${phone ? 'phone-' : ''}${id}`;
  const ev = (f, a) => page.evaluate(f, a);
  const settle = (ms = 300) => page.waitForTimeout(ms);
  const voiceId = () => ev(() => document.getElementById('voice-text').dataset.id ?? null);

  // the default depends on the screen: on where the margin is a column at the left (wide), off on a phone
  const def = !phone;
  assert((await ev(() => window.womb.S.layer)) === def, 'the layer is ' + (def ? 'on' : 'off') + ' at the start');
  assert((await page.isVisible('#voices')) === def, 'the voices margin shows at the start exactly on a wide screen');
  assert(!(await page.isVisible('#panel')), 'the note does not open by itself at the start');
  assert(!(await ev(() => location.search.includes('layer='))), 'the address says nothing about the layer until the viewer sets it');
  assert(await toolShown(page, '#t-voices'), 'the switch is in the top bar');
  assert((await page.getAttribute('#t-voices', 'aria-pressed')) === String(def), 'the switch starts ' + (def ? 'on' : 'off'));
  if (!def) {
    await tool(page, '#t-voices');
    await settle();
    assert(await ev(() => window.womb.S.layer), 'the switch turns the layer on');
    assert(await ev(() => location.search.includes('layer=voices')), 'the address bar says layer=voices');
    assert(!(await page.isVisible('#panel')), 'switching on by hand does not open the note');
  }

  // the note never comes by itself, only from "About these"
  await page.click('#v-about');
  assert(await page.isVisible('#panel'), 'the note opens from "About these"');
  assert((await page.textContent('#panel h2')) === 'What these voices are', 'the note has its title');
  const noteText = await page.textContent('#panel .body');
  for (const need of ['therapy sessions', 'dreams', 'small children', 'named the stage beforehand', 'Nobody can say whether', 'not evidence']) assert(noteText.includes(need), 'the note says: ' + need);
  for (const gone of ['sentences we wrote ourselves', 'nobody said them', 'painful than pleasant', 'about 60 painful']) assert(!noteText.includes(gone), 'the note no longer says: ' + gone);
  assert((await page.$$('#panel .body p')).length === 5, 'the note has five paragraphs');
  await shot(name('note'));
  await page.keyboard.press('Escape');
  await tool(page, '#t-voices');
  await settle();
  assert(!(await ev(() => window.womb.S.layer)), 'the switch turns it off');
  assert((await page.getAttribute('#t-voices', 'aria-pressed')) === 'false', 'the switch shows it is off');
  assert(await ev(() => location.search.includes('layer=none')), 'the address bar says layer=none');
  assert(!(await page.isVisible('#voices')), 'the margin is gone');
  assert(!(await page.isVisible('#panel')), 'switching off opens no note');
  await tool(page, '#t-voices');
  await settle();
  assert(await ev(() => window.womb.S.layer), 'the switch turns the layer on again');
  assert(await ev(() => location.search.includes('layer=voices')), 'on again: the address says layer=voices');
  assert(!(await page.isVisible('#panel')), 'the note does not open when the layer is switched on by hand');
  // what the viewer chose stays from chapter to chapter
  await tool(page, '#t-voices');
  await ev(() => { window.womb.goScene('s1'); window.womb.goScene('c0'); });
  await settle(300);
  assert(!(await ev(() => window.womb.S.layer)) && !(await page.isVisible('#voices')), 'off stays off in the next scenes');
  await tool(page, '#t-voices');
  await settle(200);

  // an invented voice, a verbatim one and a small child's second-hand one, in c0: the strip, the card, the mark
  {
    await ev(() => { window.womb.goScene('c0'); window.womb.simulate(14); });
    await settle(500);
    const find = async (test) => {
      const n = await ev(() => window.womb.S.v.list.length);
      for (let k = 0; k < n; k++) {
        if (await ev((t) => { const v = window.womb.S.v.list[window.womb.S.v.i]; return t === 'inv' ? !!v.invented : t === 'sh' ? v.speaker === 'second-hand' && !v.invented : !v.invented && v.speaker !== 'second-hand'; }, test)) return true;
        await page.click('#v-next'); await settle(120);
      }
      return false;
    };
    // verbatim: no mark anywhere
    assert(await find('verb'), 'c0 has a verbatim voice');
    assert((await page.$$('#voice-who .vinv')).length === 0 && !(await ev(() => document.getElementById('voice-text').dataset.invented)), 'a verbatim voice has no mark in the strip');
    await page.focus('#voice-text'); await page.keyboard.press('Enter');
    assert((await page.$$('#panel .vinv')).length === 0 && !(await page.textContent('#panel .body')).includes('What the source tells'), "a verbatim voice's card has no mark and no basis");
    await page.keyboard.press('Escape');
    // invented
    assert(await find('inv'), 'c0 has an invented voice');
    const iv = await ev(() => { const v = window.womb.S.v.list[window.womb.S.v.i]; return { id: v.id, basis: v.basis, who: v.speakerWords, text: v.text }; });
    assert(await page.isVisible('#voice-who .vinv'), 'an invented voice shows its mark in the strip');
    assert((await page.textContent('#voice-who')).includes('Invented by us, after'), 'the strip\'s who-line says "Invented by us, after ..."');
    assert((await page.textContent('#voice-text')).startsWith('Invented by us, not a quotation:'), 'for screen readers an invented voice says so first');
    // the statement is text on the page, in the lines it was fitted to; who said it and how to open it are its description
    const vt = await ev(() => { const t = document.getElementById('voice-text'); return { lines: t.querySelectorAll('.vl').length, label: t.getAttribute('aria-label'), desc: t.getAttribute('aria-describedby'), font: getComputedStyle(t).fontFamily, hint: document.getElementById('voice-hint').textContent }; });
    assert(vt.lines > 0 && vt.label === null && /voice-who/.test(vt.desc) && /voice-hint/.test(vt.desc) && vt.hint.startsWith('Tap it'), 'the voice is page text with a description ' + JSON.stringify(vt));
    await shot(name('invented-strip'));
    await page.focus('#voice-text'); await page.keyboard.press('Enter');
    assert(await page.isVisible('#panel .vstanding .vinv'), 'the card of an invented voice shows the mark');
    const body = await page.textContent('#panel .body');
    assert(body.includes('What the source tells:') && body.includes(iv.basis.slice(0, 40)) && body.includes('Invented by us, after'), 'the card shows what the source tells (the basis) and the who-line');
    assert(body.includes('corpus note 46'), 'the card names the source note');
    await shot(name('invented-card'));
    await page.keyboard.press('Escape');
    // a small child's second-hand voice
    assert(await find('sh'), 'c0 has a second-hand voice');
    assert((await page.textContent('#voice-who')).length > 8 && (await page.$$('#voice-who .vinv')).length === 0, 'a second-hand voice has its who-line and no mark');
    await shot(name('second-hand-strip'));
    await page.focus('#voice-text'); await page.keyboard.press('Enter');
    await shot(name('second-hand-card'));
    await page.keyboard.press('Escape');
  }

  const ids = SCENE_IDS;
  const rects = () => ev(() => {
    const r = (sel) => { const e = document.querySelector(sel); if (!e || e.hidden) return null; const b = e.getBoundingClientRect(); return b.width ? { x0: b.left, y0: b.top, x1: b.right, y1: b.bottom } : null; };
    const { env, S } = window.womb;
    return { v: r('#voices'), meta: r('#meta'), marker: r('#markers .marker'), controls: r('#controls'), threshold: r('#threshold'), strip: env.regions.strip, band: env.regions.band, free: { x0: env.free.x0, y0: env.free.y0, x1: env.free.x1, y1: env.free.y1 }, geom: S.v.geom && { x: S.v.geom.x, y: S.v.geom.y, w: S.v.geom.w, h: S.v.geom.h }, regions: env.regions.voices };
  });
  const hit = (a, b) => a && b && a.x0 < b.x1 - 1 && a.x1 > b.x0 + 1 && a.y0 < b.y1 - 1 && a.y1 > b.y0 + 1;

  for (const id of ids) {
    if (only.length && !only.includes(id)) continue;
    await ev(([i, s]) => { window.womb.goScene(i); window.womb.simulate(s); }, [id, PIC[id]]);
    await settle(500);
    assert(await ev(() => window.womb.S.layer), `${id}: the layer persists between scenes`);
    assert(await page.isVisible('#voices'), `${id}: the margin shows`);
    const list = await ev((i) => window.womb.S.v.list.map((v) => v.id), id);
    const n = await ev(() => window.womb.S.v.list.length);

    // the margin keeps out of everything else
    const R = await rects();
    assert(R.regions, `${id}: the margin is a region`);
    assert(!hit(R.v, { x0: R.free.x0, y0: R.free.y0, x1: R.free.x1, y1: R.free.y1 }), `${id}: the margin does not overlap the picture's area ${JSON.stringify(R.v)} ${JSON.stringify(R.free)}`);
    assert(R.v.y1 <= R.strip.y0 + 1, `${id}: the margin ends above the strip's row`);
    for (const k of ['meta', 'marker', 'controls', 'threshold']) assert(!hit(R.v, R[k]), `${id}: the margin does not overlap ${k}`);
    if (R.geom) assert(R.geom.x >= R.v.x0 - 1 && R.geom.x + R.geom.w <= R.v.x1 + 1 && R.geom.y >= R.v.y0 - 1 && R.geom.y + R.geom.h <= R.v.y1 + 1, `${id}: the statement is inside the margin`);

    if (n === 0) {
      assert(await page.isVisible('#voice-none'), `${id}: a scene without statements says so`);
    } else {
      assert(!!(await voiceId()), `${id}: a voice shows`);
      // another voice, and back
      if (n > 1) {
        const a = await voiceId();
        await page.click('#v-next');
        await settle(200);
        const b = await voiceId();
        assert(a !== b, `${id}: "Another voice" changes the voice`);
        await page.click('#v-back');
        await settle(200);
        assert((await voiceId()) === a, `${id}: the back button returns`);
        await page.keyboard.press('v');
        await settle(200);
        assert((await voiceId()) === b, `${id}: the key v steps on`);
        await page.keyboard.press('Shift+V');
        await settle(200);
        assert((await voiceId()) === a, `${id}: Shift+V steps back`);
      } else {
        assert(await ev(() => document.getElementById('v-next').disabled), `${id}: one voice only: no "Another voice"`);
      }
      // a real hold on the voice opens its card
      const bb = await ev(() => { const b = document.getElementById('voice-text').getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + Math.min(b.height / 2, 20) }; });
      await page.mouse.move(bb.x, bb.y);
      await page.mouse.down();
      await page.waitForTimeout(700);
      await page.mouse.up();
      await settle(150);
      assert(await page.isVisible('#panel'), `${id}: a hold on the voice opens its card`);
      assert((await page.textContent('#panel h2')) === 'A voice', `${id}: the card is a voice card`);
      const card = await page.textContent('#panel .body');
      const hasSetting = await ev(() => !!window.womb.S.v.list[window.womb.S.v.i].setting); // two voices (9.4, 11.22) have none: their card leaves the heading out
      assert(card.includes('Who speaks'), `${id}: the card has "Who speaks"`);
      assert(card.includes('Setting') === hasSetting, `${id}: the card has "Setting" exactly when the voice has one`);
      assert(/Where (it|the passage) is from/.test(card) && /corpus note (40|46)/.test(card), `${id}: the card says where it is from`);
      const inv = await ev(() => !!window.womb.S.v.list[window.womb.S.v.i].invented);
      assert((await page.$$('#panel .vstanding .vinv')).length === (inv ? 1 : 0), `${id}: the card's mark of an invented voice shows exactly when the voice is invented`);
      assert(inv === (await ev(() => document.getElementById('voice-text').dataset.invented === '1')) && (await page.$$('#voice-who .vinv')).length === (inv ? 1 : 0), `${id}: the strip's mark shows exactly when the voice is invented`);
      if (inv) assert(card.includes('What the source tells:'), `${id}: an invented voice's card shows the passage it rests on`);
      const lang = await ev((i) => window.womb.S.v.list[window.womb.S.v.i].lang, id);
      if (lang === 'de') assert(card.includes('Original, in German'), `${id}: a translated voice shows its original in the card`);
      await page.keyboard.press('Escape');
      // Enter on the focused voice opens it too
      await page.focus('#voice-text');
      await page.keyboard.press('Enter');
      assert(await page.isVisible('#panel'), `${id}: Enter on the voice opens its card`);
      await page.keyboard.press('Escape');
    }
    // All voices here
    await page.click('#v-all');
    assert((await page.textContent('#panel h2')) === 'All voices here', `${id}: the panel "All voices here" opens`);
    const items = await page.$$('#panel .vitem');
    assert(items.length === n, `${id}: the panel lists every statement of the scene (${items.length} of ${n})`);
    const nInv = await ev(() => window.womb.S.v.list.filter((v) => v.invented).length);
    assert((await page.$$('#panel .vitem .vinv')).length === nInv, `${id}: the list marks exactly the invented voices (${nInv})`);
    if (n >= 50) await shot(`voices-${phone ? 'phone-' : ''}list-${id}`);
    if (items.length) {
      await items[0].click();
      assert((await page.textContent('#panel h2')) === 'A voice', `${id}: a statement in the list opens`);
      await page.keyboard.press('Escape');
    } else await page.keyboard.press('Escape');
    // "In words" carries the voice, marked as a voice
    if (n) {
      await tool(page, '#t-words');
      const wv = await page.textContent('#panel .words-voice');
      assert(wv.startsWith('A voice, shown beside the picture'), `${id}: In words includes the voice, marked as a voice`);
      const curInv = await ev(() => !!window.womb.S.v.list[window.womb.S.v.i].invented);
      assert(wv.includes('invented by us, not a quotation') === curInv, `${id}: In words says "invented by us" exactly when the voice is invented`);
      await page.keyboard.press('Escape');
    }
    await settle(300);
    await shot(name(id));
  }

  // the rules of change, in c12: a random voice on entering; by itself another one every 20 seconds, never while paused
  if (!only.length || only.includes('c12')) {
    const firsts = new Set();
    for (let k = 0; k < 6; k++) {
      await ev(() => { window.womb.goScene('c0'); });
      await settle(150);
      await ev(() => { window.womb.goScene('c12'); window.womb.simulate(1); });
      await settle(250);
      firsts.add(await voiceId());
    }
    assert(firsts.size > 1, 'entering c12 six times shows more than one first voice (random): ' + [...firsts].join(','));
    const first = await voiceId();
    await page.waitForTimeout(700);
    assert((await voiceId()) === first, 'a voice does not change by itself within 20 seconds');
    await page.click('#b-pause');
    await ev(() => { window.womb.S.vWall += 25; });
    await page.waitForTimeout(500);
    assert((await voiceId()) === first, 'a paused scene does not change its voice by itself');
    await page.click('#b-pause');
    await page.waitForTimeout(600);
    const second = await voiceId();
    assert(second !== first, 'after 20 seconds another voice comes by itself: ' + second);
    await page.waitForTimeout(700);
    assert((await voiceId()) === second, 'and stays for the next 20 seconds');
    await ev(() => { window.womb.S.vWall += 25; });
    await page.waitForTimeout(500);
    assert((await voiceId()) !== second, 'after 20 more seconds the next one comes');
    // off and on again: a voice shows (a new draw)
    await tool(page, '#t-voices'); await settle(200);
    await tool(page, '#t-voices'); await settle(300);
    assert(!!(await voiceId()), 'turning the layer on again shows a voice');
  }
};
