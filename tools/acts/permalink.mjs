// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=/ size=1280x800 secs=178
// The pretty permalinks: /<n>-<slug>/ is the chapter, the anchor holds what the viewer set by hand.
//   (a) from /, Begin -> dialog -> the very beginning: the address is that chapter's path; "Go on" and a ribbon chip change it;
//       the browser's Back returns to the previous chapter
//   (b) for every scene: open its chapter path, do its manual things (time, clock, one rung closer, its own play),
//       pause, read the address, load that address afresh and compare scene id, time, clock, rung, the words of
//       "In words" and the canvas
//   (c) editing only the anchor applies without a reload     (d) #part=2 opens the second scene of a chapter
//   (e) ?scene=s3&nodialog=1 leaves the address alone         (f) voices=1 / voices=0 round-trip         (h) forces=0 and forces=1 round-trip and restore the same picture in c8; no parameter = on
//   (g) the same pages served under a sub-path (/womb/3-the-egg/): the root is found from <base>, pushState stays below it
// How the canvas is compared: both canvases are read back, the md5 of the full pixels is compared, and if it differs
// both are reduced to 160x100 luminance and the mean absolute difference (0..255) must stay below 1.0 (a single
// wobble of the hand or a missing tap ring would show there; the reduced picture is what is printed).
//   node tools/shot.mjs --url "/" --script tools/acts/permalink.mjs --out shots/permalink-end.png
//   PERMALINK_ONLY=c8,c9 limits (b) to some scenes; PERMALINK_SKIP_A=1 skips (a); PERMALINK_DUMP=<dir> writes both pictures of a scene that differs
// (run with the sandbox off: the headless browser cannot start inside it)

import { SCENE_IDS, ready, tool, toolShown } from '../lib/site.mjs';
import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';

const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };
const ORDER = SCENE_IDS;
const CH = {
  c0: [0, 'before', 1], s1: [1, 'parents', 1], s2: [2, 'carried', 1], s3: [3, 'the-egg', 1], s4: [4, 'meeting', 1], s5: [4, 'meeting', 2],
  s6: [5, 'first-day', 1], s7: [5, 'first-day', 2], c6: [6, 'the-tube', 1], c7: [7, 'hatching', 1], c8: [8, 'first-form', 1],
  c9: [9, 'found', 1], c10: [10, 'a-body', 1], c11: [11, 'womb', 1], c12: [12, 'birth', 1], c13: [13, 'arrival', 1],
};

export default async (page, shot) => {
  const origin = new URL(page.url()).origin;
  const ev = (f, a) => page.evaluate(f, a);
  const settle = (ms = 300) => page.waitForTimeout(ms);
  const path = () => ev(() => location.pathname);
  const sim = (s) => ev((x) => window.womb.simulate(x), s);
  const phone = page.viewportSize().width < 700;
  // a chapter's ribbon chip (on a phone: the openable list of the compact ribbon)
  const chip = async (n) => {
    if (!phone) return page.click(`#ribbon .chip.chap[data-chapter="${n}"]`);
    await page.click('#ribbon .chip.cur');
    await page.click(`#chapter-list .row[data-chapter="${n}"]`);
  };
  const load = async (url) => { await page.goto(origin + url, { waitUntil: 'load' }); await ready(page); await settle(500); };

  // ---------------------------------------------------------------- (a)
  if (!process.env.PERMALINK_SKIP_A) {
    assert((await path()) === '/', '(a) starts at the root: ' + (await path()));
    await page.click('#begin');
    assert(await page.isVisible('#dialog'), '(a) dialog opens');
    assert((await path()) === '/', '(a) the dialog does not change the address');
    await page.click('#dlg-begin');
    await settle(500);
    assert((await path()) === '/0-before/', '(a) Begin gives /0-before/, got ' + (await path()));
    // c0 done: the strip to its end, then Go on
    await page.focus('#strip-kbd');
    await page.keyboard.press('End');
    await settle(900);
    assert(await page.isVisible('#threshold .btn'), '(a) Go on is offered in c0');
    await page.click('#threshold .btn');
    await settle(500);
    assert((await path()) === '/1-parents/', '(a) Go on gives /1-parents/, got ' + (await path()));
    await chip(5);
    await settle(500);
    assert((await path()) === '/5-first-day/', '(a) a ribbon chip gives /5-first-day/, got ' + (await path()));
    await chip(3);
    await settle(400);
    assert((await path()) === '/3-the-egg/', '(a) chip 3 gives /3-the-egg/');
    await page.goBack();
    await settle(600);
    assert((await path()) === '/5-first-day/', '(a) Back returns to /5-first-day/, got ' + (await path()));
    assert((await ev(() => window.womb.S.scene.id)) === 's6', '(a) Back shows s6');
    await page.goBack();
    await settle(600);
    assert((await path()) === '/1-parents/', '(a) Back again returns to /1-parents/, got ' + (await path()));
    assert((await ev(() => window.womb.S.scene.id)) === 's1', '(a) Back shows s1');
    await page.goForward();
    await settle(600);
    assert((await path()) === '/5-first-day/', '(a) Forward returns to /5-first-day/');
    console.log('(a) ok: Begin, Go on, chip, Back, Forward');
  }

  // ---------------------------------------------------------------- (d) with the dialog
  await load('/4-meeting/#part=2');
  assert(await page.isVisible('#dialog'), '(d) a chapter permalink shows the dialog once');
  assert((await ev(() => window.womb.S.scene.id)) === 's5', '(d) /4-meeting/#part=2 opens s5');
  assert(await ev(() => window.womb.S.paused), '(d) a permalink opens paused');
  await page.click('#dlg-begin');
  assert(!(await page.isVisible('#dialog')), '(d) the dialog closes');
  assert(!(await ev(() => window.womb.S.paused)), '(d) Begin lets the linked chapter move');
  await load('/5-first-day/?nodialog=1#part=2');
  assert(!(await page.isVisible('#dialog')), '(d) nodialog=1 skips the dialog');
  assert((await ev(() => window.womb.S.scene.id)) === 's7', '(d) /5-first-day/#part=2 opens s7');
  await load('/4-meeting/?nodialog=1');
  assert((await ev(() => window.womb.S.scene.id)) === 's4', '(d) /4-meeting/ opens s4');
  console.log('(d) ok');

  // ---------------------------------------------------------------- (e)
  await load('/index.html?scene=s3&nodialog=1');
  await page.click('#b-pause');
  await page.click('#b-closer').catch(() => {});
  await settle(300);
  assert((await ev(() => location.pathname + location.search + location.hash)) === '/index.html?scene=s3&nodialog=1', '(e) ?scene= leaves the address alone: ' + (await ev(() => location.href)));
  await chip(6);
  await settle(300);
  assert((await ev(() => location.pathname + location.search + location.hash)) === '/index.html?scene=s3&nodialog=1', '(e) a ribbon jump does not rewrite it');
  console.log('(e) ok');

  // ---------------------------------------------------------------- (c) the anchor edited, no reload
  await load('/3-the-egg/?nodialog=1');
  await ev(() => { window.__marker = 'same page'; });
  await ev(() => { location.hash = 't=20&clock=hours&zoom=2'; });
  await settle(600);
  const c1 = await ev(() => ({ marker: window.__marker, id: window.womb.S.scene.id, t: window.womb.S.t, clock: window.womb.S.clockId, rung: window.womb.view.rungIndex, paused: window.womb.S.paused }));
  assert(c1.marker === 'same page', '(c) no reload on a hash change');
  assert(c1.id === 's3' && Math.abs(c1.t - 20) < 0.01 && c1.clock === 'hours' && c1.rung === 2 && c1.paused, '(c) the anchor was applied: ' + JSON.stringify(c1));
  await ev(() => { location.hash = 'part=1&t=5'; });
  await settle(600);
  const c2 = await ev(() => ({ marker: window.__marker, t: window.womb.S.t, clock: window.womb.S.clockId, rung: window.womb.view.rungIndex }));
  assert(c2.marker === 'same page' && Math.abs(c2.t - 5) < 0.01 && c2.clock === 'real' && c2.rung === 1, '(c) a second edit applies too: ' + JSON.stringify(c2));
  console.log('(c) ok');

  // ---------------------------------------------------------------- (f) voices round trip
  // the layer starts on on a wide screen and off on a phone; the address carries it only once the viewer has set it, in both states
  const defOn = page.viewportSize().width >= 1000;
  const pressed = () => ev(() => document.getElementById('t-voices').getAttribute('aria-pressed'));
  await load('/0-before/?nodialog=1');
  assert((await ev(() => window.womb.S.layer)) === defOn, '(f) the default of this screen: ' + (defOn ? 'on' : 'off'));
  assert(!/voices=/.test(await ev(() => location.hash)), '(f) an untouched chapter has no voices pair: ' + (await ev(() => location.hash)));
  // an old on-form still means on
  await load('/0-before/?nodialog=1#voices=1');
  assert(await ev(() => window.womb.S.layer), '(f) the old voices=1 means on');
  // the viewer turns it the other way: the address says so, and a reload restores it
  await load('/0-before/?nodialog=1');
  await tool(page, '#t-voices');
  await settle(300);
  await page.click('#b-pause').catch(() => {});
  await settle(300);
  let h = await ev(() => location.hash);
  const want = defOn ? '0' : '1';
  assert(new RegExp('(^|[#&])voices=' + want + '(&|$)').test(h), '(f) voices=' + want + ' is in the anchor: ' + h);
  assert(!(await ev(() => location.search.includes('layer'))), '(f) no layer= in the query');
  await load('/0-before/?nodialog=1' + h);
  assert((await ev(() => window.womb.S.layer)) === !defOn, '(f) the layer is restored as the viewer had it');
  assert((await pressed()) === String(!defOn), '(f) the switch shows it');
  assert((await page.isVisible('#voices')) === !defOn, '(f) the margin matches');
  // and back: the other explicit form
  await tool(page, '#t-voices');
  await settle(300);
  h = await ev(() => location.hash);
  assert(new RegExp('(^|[#&])voices=' + (defOn ? '1' : '0') + '(&|$)').test(h), '(f) turning it back writes voices=' + (defOn ? '1' : '0') + ': ' + h);
  await load('/0-before/?nodialog=1' + h);
  assert((await ev(() => window.womb.S.layer)) === defOn, '(f) and that restores too');
  console.log('(f) ok');

  // ---------------------------------------------------------------- (g) under a sub-path
  {
    const { readFile } = await import('node:fs/promises');
    const { existsSync, statSync } = await import('node:fs');
    const { join, extname } = await import('node:path');
    const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
    await page.route('**/womb/**', async (route) => {
      let p = new URL(route.request().url()).pathname.replace(/^\/womb/, '');
      if (p.endsWith('/') || p === '') p += 'index.html';
      const file = join(process.cwd(), p);
      if (!existsSync(file) || statSync(file).isDirectory()) return route.fulfill({ status: 404, body: 'not found' });
      return route.fulfill({ status: 200, body: await readFile(file), contentType: types[extname(file)] ?? 'application/octet-stream' });
    });
    await load('/womb/3-the-egg/?nodialog=1#t=6');
    assert((await ev(() => window.womb.S.scene.id)) === 's3', '(g) /womb/3-the-egg/ opens s3');
    assert((await ev(() => document.baseURI)) === origin + '/womb/', '(g) <base> gives the root: ' + (await ev(() => document.baseURI)));
    await chip(7);
    await settle(400);
    assert((await path()) === '/womb/7-hatching/', '(g) a chip gives /womb/7-hatching/, got ' + (await path()));
    await page.click('#b-pause'); // the page was paused by the link: this lets it run, and the anchor follows once a second
    await settle(1800);
    const hg = await ev(() => location.pathname + location.search + location.hash);
    assert(/^\/womb\/7-hatching\/\?nodialog=1#t=/.test(hg), '(g) the anchor is written below the sub-path: ' + hg);
    await page.goBack();
    await settle(500);
    assert((await path()) === '/womb/3-the-egg/' && (await ev(() => window.womb.S.scene.id)) === 's3', '(g) Back returns below the sub-path');
    await load('/womb/?nodialog=1');
    assert((await path()) === '/womb/3-the-egg/', '(g) /womb/?nodialog=1 writes the chapter below the sub-path, got ' + (await path()));
    await load('/womb/');
    await page.click('#begin');
    await page.click('#dlg-begin');
    await settle(400);
    assert((await path()) === '/womb/0-before/', '(g) Begin gives /womb/0-before/, got ' + (await path()));
    console.log('(g) ok');
  }

  // ---------------------------------------------------------------- (b) every scene
  const only = (process.env.PERMALINK_ONLY || '').split(',').filter(Boolean);
  const clickIf = async (sel) => { const b = await page.$(sel); if (b && (await b.isVisible()) && (await b.isEnabled())) { try { await b.click({ timeout: 1500 }); return true; } catch { return false; } } return false; }; // a button may go disabled between the look and the click
  const keysOnStrip = async (keys) => {
    if (!(await ev(() => { const k = document.getElementById('strip-kbd'); return k && !k.hidden; }))) return false;
    await page.focus('#strip-kbd');
    for (const k of keys) await page.keyboard.press(k);
    return true;
  };
  const drag = async (x0, y0, x1, y1, n = 12) => {
    await page.mouse.move(x0, y0);
    await page.mouse.down();
    for (let i = 1; i <= n; i++) await page.mouse.move(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n);
    await page.mouse.up();
  };
  const freeBox = () => ev(() => ({ ...window.womb.env.free }));
  // what each scene's own hand does (the generic steps -- time passing, the clock, one rung closer, the strip -- come first)
  const PLAY = {
    c0: async () => { await clickIf('#actions [data-action="later"]'); },
    s1: async () => { const f = await freeBox(); await drag(f.cx - 60, f.cy, f.cx + 60, f.cy + 20); },
    s2: async () => { const f = await freeBox(); await drag(f.cx - 60, f.cy, f.cx + 60, f.cy - 30); },
    s3: async () => { const f = await freeBox(); await drag(f.cx - 70, f.cy, f.cx + 70, f.cy + 20); },
    s4: async () => { const f = await freeBox(); await drag(f.cx - 70, f.cy, f.cx + 70, f.cy + 20); },
    s5: async () => { await page.click('#actions [data-action="page"]'); await settle(1000); await page.click('#actions [data-action="again"]'); },
    s6: async () => { await sim(14); await page.click('#actions [data-action="wave"]'); },
    s7: async () => { await clickIf('#actions [data-action="later"]'); await clickIf('#actions [data-action="later"]'); },
    c6: async () => { await clickIf('#actions [data-action="later"]'); },
    c7: async () => { await clickIf('#actions [data-action="later"]'); await clickIf('#actions [data-action="place"]'); },
    c8: async () => { await clickIf('#actions [data-action="later"]'); },
    c9: async () => { await clickIf('#actions [data-action="later"]'); await clickIf('#actions [data-action="run"]'); },
    c10: async () => { await clickIf('#actions [data-action="later"]'); },
    c11: async () => { await clickIf('#actions [data-action="stroke"]'); await clickIf('#actions [data-action="her"]'); },
    c12: async () => { await clickIf('#actions [data-action="s2"]'); await keysOnStrip(['ArrowRight', 'ArrowRight', 'ArrowRight']); await clickIf('#actions [data-action="wave"]'); },
    c13: async () => { await clickIf('#actions [data-action="later"]'); },
  };
  const PRE = { c0: 6, s1: 12, s2: 15, s3: 12, s4: 14, s5: 6, s6: 4, s7: 20, c6: 8, c7: 8, c8: 8, c9: 6, c10: 8, c11: 10, c12: 8, c13: 8 };

  const snapshot = async () => {
    await settle(1600); // glides and the scale bar's fade have run out (paused: only these still move)
    return ev(() => {
      const { S, env, view } = window.womb;
      const c = document.getElementById('stage');
      const full = c.toDataURL();
      const small = document.createElement('canvas');
      small.width = 160; small.height = 100;
      const g = small.getContext('2d', { willReadFrequently: true });
      g.drawImage(c, 0, 0, 160, 100);
      const d = g.getImageData(0, 0, 160, 100).data;
      const lum = [];
      for (let i = 0; i < d.length; i += 4) lum.push(Math.round(0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]));
      return {
        id: S.scene.id, t: S.t, clock: S.clockId, rung: view.rungIndex, paused: S.paused,
        words: S.inst.describe(env), strip: S.strip ? Math.round(S.strip.spec.value * 1000) / 1000 : null,
        fullLen: full.length, full, lum,
      };
    });
  };
  const md5 = (s) => createHash('md5').update(s).digest('hex');

  const results = [];
  for (const id of ORDER) {
    if (only.length && !only.includes(id)) continue;
    const [n, slug, part] = CH[id];
    await load(`/${n}-${slug}/?nodialog=1${part > 1 ? '#part=' + part : ''}`);
    assert((await ev(() => window.womb.S.scene.id)) === id, `${id}: the path opens it`);
    const info = await ev(() => ({ clocks: window.womb.S.scene.clocks.map((c) => c.id), def: window.womb.S.scene.defaultClock, rungs: window.womb.S.scene.rungs.length }));
    // time passes by itself for a moment, then by the clock of the seek
    await page.click('#b-pause'); // the link opened it paused: this resumes
    await settle(1300);
    await sim(PRE[id]);
    // the clock: the second one, where there is one
    if (info.clocks.length > 1) {
      const other = [...info.clocks].reverse().find((c) => c !== info.def); // the fastest one
      await page.click(`#clock-btns [data-clock="${other}"]`);
      await sim(3);
    }
    await clickIf('#b-closer'); // one rung closer
    await settle(700);
    await keysOnStrip(['ArrowRight', 'ArrowRight', 'PageUp']); // the strip: seek along it
    await PLAY[id]();
    await settle(300);
    if (!(await ev(() => window.womb.S.paused))) await page.click('#b-pause');
    await settle(200);
    const href = await ev(() => location.href);
    const u = new URL(href);
    assert(u.pathname === `/${n}-${slug}/`, `${id}: the path is the chapter: ${u.pathname}`);
    assert(u.search === '?nodialog=1', `${id}: the developer flag stays in the query: ${u.search}`);
    if (part > 1) assert(/(^|[#&])part=2(&|$)/.test(u.hash), `${id}: part=2 in the anchor: ${u.hash}`);
    const a = await snapshot();
    await load(u.pathname + u.search + u.hash);
    const b = await snapshot();
    const same = (k) => assert(JSON.stringify(a[k]) === JSON.stringify(b[k]), `${id}: ${k} differs: ${JSON.stringify(a[k])} vs ${JSON.stringify(b[k])}\n  address ${href}`);
    ['id', 'clock', 'rung', 'strip', 'words'].forEach(same);
    assert(Math.abs(a.t - b.t) <= 0.011, `${id}: time differs ${a.t} vs ${b.t}\n  address ${href}`);
    assert(b.paused, `${id}: the link opens paused`);
    let diff = 0, mx = 0;
    for (let i = 0; i < a.lum.length; i++) { const d = Math.abs(a.lum[i] - b.lum[i]); diff += d; mx = Math.max(mx, d); }
    diff /= a.lum.length;
    const exact = md5(a.full) === md5(b.full);
    if (!exact && process.env.PERMALINK_DUMP) for (const [k, v] of [['live', a], ['restored', b]]) writeFileSync(`${process.env.PERMALINK_DUMP}/${id}-${k}.png`, Buffer.from(v.full.split(',')[1], 'base64')); // PERMALINK_DUMP=<dir>: both pictures of a scene that differs
    results.push({ id, exact, diff: Math.round(diff * 1000) / 1000, mx, len: u.hash.length });
    console.log(`${id}: ${exact ? 'canvas identical' : `canvas differs: mean ${diff.toFixed(3)}, max ${mx} of 255`}; ${u.pathname}${u.hash}`);
    assert(exact || diff < 1.0, `${id}: the canvas differs (mean ${diff.toFixed(3)} of 255)\n  address ${href}`);
    if (id === 'c9') await shot('permalink-restored-c9' + (phone ? '-phone' : ''));
  }
  console.log('(b) ok: ' + results.filter((r) => r.exact).length + ' of ' + results.length + ' identical to the pixel');
  // ---------------------------------------------------------------- (h) the layer of forces round-trips in c8 in both states, and restores the same picture
  for (const want of [false, true]) {
    await load('/8-first-form/?nodialog=1');
    await page.click('#b-pause'); // the link opened it paused: this resumes
    await settle(800);
    await sim(PRE.c8);
    assert(await ev(() => window.womb.S.forces), '(h) the layer is on by default in a chapter page without the parameter');
    assert(!/forces/.test(await ev(() => location.hash)), '(h) the address is silent about forces until the switch is used');
    await tool(page, '#t-forces'); // off
    await settle(300);
    if (want) { await tool(page, '#t-forces'); await settle(300); } // on again, set by hand
    await ev(() => { const w = window.womb; if (w.panel.isOpen()) w.panel.hide(); });
    await clickIf('#b-closer');
    await clickIf('#b-closer'); // the disc from the back
    await settle(700);
    await ev(() => { const i = window.womb.S.inst; queueMicrotask(window.womb.dirty); i.s = 6.1; });
    await page.keyboard.press('Tab').catch(() => {});
    if (!(await ev(() => window.womb.S.paused))) await page.click('#b-pause');
    await settle(300);
    const hrefH = await ev(() => location.href);
    const uh = new URL(hrefH);
    assert(new RegExp(`(^|[#&])forces=${want ? 1 : 0}(&|$)`).test(uh.hash), `(h) forces=${want ? 1 : 0} is in the anchor: ` + uh.hash);
    assert(!uh.search.includes('forces'), '(h) no forces= in the query');
    const nA = await ev(() => window.womb.S.fItems.length);
    assert(want ? nA > 0 : nA === 0, '(h) arrows are drawn in c8 before the reload only when the layer is on');
    const a = await snapshot();
    await load(uh.pathname + uh.search + uh.hash);
    assert((await ev(() => window.womb.S.forces)) === want, '(h) the layer is as the address says after loading it');
    assert((await ev(() => document.getElementById('t-forces').getAttribute('aria-pressed'))) === String(want), '(h) the switch shows the state');
    assert((await ev(() => window.womb.S.fItems.length)) === nA, '(h) the same arrows after the reload');
    const b = await snapshot();
    ['id', 'clock', 'rung', 'strip', 'words'].forEach((k) => assert(JSON.stringify(a[k]) === JSON.stringify(b[k]), `(h) ${k} differs: ${JSON.stringify(a[k])} vs ${JSON.stringify(b[k])}`));
    if (md5(a.full) !== md5(b.full) && process.env.PERMALINK_DUMP) for (const [k, v] of [['live', a], ['restored', b]]) writeFileSync(`${process.env.PERMALINK_DUMP}/c8-forces${want ? '' : '-off'}-${k}.png`, Buffer.from(v.full.split(',')[1], 'base64'));
    // Chromium restores c8 to the pixel; WebKit and Firefox may antialias an edge one step differently, so there the reduced
    // picture may differ by at most 2 of 255 anywhere (a missing or moved arrow differs by far more)
    const exactH = md5(a.full) === md5(b.full);
    let mxH = 0;
    for (let i = 0; i < a.lum.length; i++) mxH = Math.max(mxH, Math.abs(a.lum[i] - b.lum[i]));
    const chromium = !process.env.BROWSER || process.env.BROWSER === 'chromium';
    assert(exactH || (!chromium && mxH <= 2), `(h) the restored picture is ${chromium ? 'identical to the pixel' : 'within 2 of 255'} (max ${mxH})`);
    await shot('permalink-forces-c8' + (want ? '' : '-off') + (phone ? '-phone' : ''));
    await tool(page, '#t-forces');
    await settle(300);
    assert(new RegExp(`forces=${want ? 0 : 1}`).test(await ev(() => location.hash)), '(h) the switch turns the explicit state over');
    console.log(`(h) ok: forces=${want ? 1 : 0} round-trips and restores the same picture in c8`);
  }
  // the two pictures to look at: a restored permalink (the last scene opened above is c13)
  await shot(`permalink-restored-${page.viewportSize().width < 500 ? 'phone' : 'desktop'}`);
};
