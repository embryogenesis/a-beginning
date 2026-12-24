// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?scene=c6&nodialog=1 size=1440x900 secs=30
// What the second UX review changed, checked in the page:
// - an open panel is a column at the right on a wide screen (under the age block, above the strip) that the picture keeps
//   out of, and on a phone hangs from the top bar down to the strip, which stays in sight;
// - the zoom pair is a group named "Zoom"; the scene's description and band line are in the main region for screen
//   readers; chapter 11's time strip has a name and a value;
// - Pause brings the scene's hint back; on a phone a step of the zoom says the level's name in the hint row;
// - a click on the voice opens its card; the voice being read (pointer on it) is not replaced.
//   node tools/shot.mjs --url "?scene=c6&nodialog=1" --size 1440x900 --script tools/acts/review.mjs --out shots/review-end.png
// (run with the sandbox off: the headless browser cannot start inside it)
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };

export default async (page, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  const key = (k) => page.keyboard.press(k);
  const settle = (ms = 300) => page.waitForTimeout(ms);
  const offFields = () => ev(() => document.activeElement && document.activeElement.blur());
  const rect = (sel) => ev((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x0: r.left, x1: r.right, y0: r.top, y1: r.bottom }; }, sel);
  await settle(800);

  // ---- the panel's column (wide screen)
  const free0 = await ev(() => ({ ...window.womb.env.free }));
  await offFields(); await key('w'); await settle(1500);
  assert(await ev(() => window.womb.panel.kind === 'words'), 'W opens In words');
  const p = await rect('#panel');
  const free1 = await ev(() => ({ ...window.womb.env.free }));
  const strip = await ev(() => window.womb.env.regions.strip);
  const meta = await ev(() => window.womb.env.regions.meta);
  assert(free1.x1 <= p.x0 - 8 && free1.x1 < free0.x1 - 100, 'the picture keeps out of the panel: free ' + free0.x1 + ' -> ' + free1.x1 + ', panel at ' + p.x0);
  assert(!meta || p.y0 >= meta.y1, 'the panel stands under the age block');
  assert(p.y1 <= strip.y0 + 1, 'the panel ends above the strip: ' + p.y1 + ' / ' + strip.y0);
  await shot('review-panel-wide');
  await key('Escape'); await settle(1500);
  assert(Math.abs((await ev(() => window.womb.env.free.x1)) - free0.x1) < 2, 'closed, the picture has its room back');

  // ---- for screen readers
  assert(await ev(() => { const z = document.querySelector('#controls .zoom'); return z.getAttribute('role') === 'group' && z.getAttribute('aria-label') === 'Zoom'; }), 'the zoom pair is a group named Zoom');
  const desc = await ev(() => document.getElementById('scene-desc').textContent);
  assert(desc.length > 40, 'the main region opens with the scene described: ' + desc.slice(0, 60));
  assert(await ev(() => document.getElementById('scene-desc').closest('[role="main"]') === document.getElementById('picture-words')), 'the description is in the main region');

  // ---- Pause brings the hint back
  await ev(() => { window.womb.S.hintUntil = 0; });
  await settle(400);
  assert(await ev(() => document.getElementById('hint').classList.contains('gone')), 'the hint has gone');
  if (await ev(() => window.womb.S.paused)) { await page.click('#b-pause'); await settle(300); }
  await page.click('#b-pause'); await settle(400);
  assert(await ev(() => window.womb.S.paused && !document.getElementById('hint').classList.contains('gone') && document.getElementById('hint').textContent === window.womb.S.sceneHint), 'Pause shows the scene\'s hint again');
  await page.click('#b-pause'); await settle(300);

  // ---- the voice: a click opens it; it is not replaced while the pointer is on it
  if (!(await ev(() => window.womb.S.layer))) { await page.click('#t-voices'); await settle(600); }
  await settle(1500); // the fade-in
  await page.click('#voice-text'); await settle(300);
  assert(await ev(() => window.womb.panel.kind === 'voice'), 'a click on the voice opens its card');
  await page.click('#panel .close'); await settle(300); // closed by mouse: the focus that comes back is not the keyboard's
  const id0 = await ev(() => window.womb.S.v.list[window.womb.S.v.i].id);
  await page.hover('#voice-text');
  await ev(() => { window.womb.S.v.changedAt = window.womb.S.vWall - 30; });
  await settle(1500);
  assert((await ev(() => window.womb.S.v.list[window.womb.S.v.i].id)) === id0, 'the voice under the pointer stays');
  await page.mouse.move(900, 450);
  await ev(() => { window.womb.S.v.changedAt = window.womb.S.vWall - 30; });
  await settle(1500);
  assert((await ev(() => window.womb.S.v.list[window.womb.S.v.i].id)) !== id0, 'once the pointer has left, the next voice comes (a click\'s focus does not hold it)');
  // the keyboard in the margin holds it
  const id1 = await ev(() => window.womb.S.v.list[window.womb.S.v.i].id);
  await page.focus('#v-next'); await key('Shift+Tab'); await settle(100);
  await ev(() => { window.womb.S.v.changedAt = window.womb.S.vWall - 30; });
  await settle(1500);
  assert((await ev(() => window.womb.S.v.list[window.womb.S.v.i].id)) === id1, 'the voice with the keyboard in it stays');
  await offFields();

  // ---- chapter 11: the strip's slider has words
  await ev(() => window.womb.goScene('c11')); await settle(800);
  const sl = await ev(() => { const s = document.getElementById('strip-kbd'); return { label: s.getAttribute('aria-label'), value: s.getAttribute('aria-valuetext') }; });
  assert(sl.label === 'weeks since the last period' && /^weeks since the last period: \d+/.test(sl.value), 'chapter 11\'s strip is named and valued ' + JSON.stringify(sl));

  // ---- a phone: the panel leaves the strip in sight; a zoom step says the level
  await page.setViewportSize({ width: 390, height: 844 });
  await ev(() => window.womb.goScene('c6')); await settle(900);
  await offFields(); await key('w'); await settle(800);
  const pp = await rect('#panel');
  const ps = await ev(() => window.womb.env.regions.strip);
  assert(pp.y1 <= ps.y0 + 1 && pp.y0 < 200, 'on a phone the panel hangs from the top down to the strip: ' + JSON.stringify(pp) + ' / ' + ps.y0);
  await shot('review-panel-phone');
  await key('Escape'); await settle(300);
  await offFields();
  const r0 = await ev(() => window.womb.view.rungIndex);
  await key(r0 > 0 ? '-' : '+'); await settle(300);
  const lab = await ev(() => window.womb.S.scene.rungs[window.womb.view.rungIndex].label);
  assert(await ev((l) => document.getElementById('hint').textContent === l && !document.getElementById('hint').classList.contains('gone'), lab), 'a zoom step on a phone says the level in the hint row: ' + lab);
  assert(await ev(() => document.getElementById('rung-name').textContent.length > 0), 'the level stays in the page for screen readers');
};
