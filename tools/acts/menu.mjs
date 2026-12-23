// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?scene=c6&nodialog=1 size=390x844 secs=6
// The phone's top bar: the menu button holds the tools and the language picker (closed at the start, the bar one row of
// title and button over the chapter switch); it opens by tap and by M, closes by Escape (focus back on the button), by a
// tap outside and by a tool pressed in it; a panel opened from it gives the focus back to the button. Then, in a small
// window (1024 px), the chapters are the compact switch and C opens its list at the current chapter.
//   node tools/shot.mjs --url "?scene=c6&nodialog=1" --size 390x844 --script tools/acts/menu.mjs --out shots/menu-end.png
// Pictures: shots/menu-closed.png, menu-open.png, menu-list-1024.png
// (run with the sandbox off: the headless browser cannot start inside it)
const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };

export default async (page, shot) => {
  const ev = (f, a) => page.evaluate(f, a);
  const key = (k) => page.keyboard.press(k);
  const settle = (ms = 250) => page.waitForTimeout(ms);
  const vis = (s) => page.isVisible(s);
  const open = () => ev(() => document.getElementById('frame').classList.contains('menu-open'));

  await settle(500);
  assert(await vis('#t-menu'), 'the menu button shows on a phone');
  assert(!(await vis('#t-words')) && !(await vis('#t-voices')), 'the tools are behind it');
  assert((await page.getAttribute('#t-menu', 'aria-expanded')) === 'false', 'closed at the start');
  assert((await page.getAttribute('#t-menu', 'aria-label')) === 'Menu', 'the button is named "Menu"');
  const bar0 = await ev(() => document.getElementById('top').getBoundingClientRect().height);
  await shot('menu-closed');

  await page.click('#t-menu'); await settle();
  assert(await open(), 'a tap opens it');
  assert((await page.getAttribute('#t-menu', 'aria-expanded')) === 'true', 'the button says it is open');
  for (const id of ['t-words', 't-legend', 't-stories', 't-hard', 't-voices', 't-centre']) assert(await vis('#' + id), id + ' is in the menu');
  assert(await ev(() => !!document.querySelector('#tools .lang-slot select') && document.querySelector('#tools .lang-slot select').offsetParent !== null), 'the language picker is in the menu');
  const small = await ev(() => [...document.querySelectorAll('#tools .link')].filter((b) => b.offsetParent !== null && b.getBoundingClientRect().height < 44).map((b) => b.id));
  assert(!small.length, 'the rows of the menu are at least 44 px high: ' + small.join(','));
  const bar1 = await ev(() => document.getElementById('top').getBoundingClientRect().height);
  assert(Math.abs(bar1 - bar0) < 1, 'the bar keeps its height with the menu open: ' + bar0 + ' / ' + bar1);
  await shot('menu-open');

  await key('Escape'); await settle();
  assert(!(await open()), 'Escape closes it');
  assert((await ev(() => document.activeElement.id)) === 't-menu', 'the focus is back on the button');

  await page.focus('#strip-kbd'); await ev(() => document.activeElement.blur());
  await key('m'); await settle();
  assert(await open(), 'M opens it');
  await page.mouse.click(195, 500); await settle();
  assert(!(await open()), 'a tap outside closes it');

  await page.click('#t-menu'); await settle();
  await page.click('#t-words'); await settle(300);
  assert(!(await open()), 'a tool pressed in it closes it');
  assert((await ev(() => window.womb.panel.kind)) === 'words', 'and does what it says');
  await key('Escape'); await settle();
  assert((await ev(() => document.activeElement.id)) === 't-menu', 'the panel gives the focus back to the menu button: ' + (await ev(() => document.activeElement.id)));

  // the Forces switch appears in c6 inside the menu, not in the bar: the bar does not grow
  assert(await ev(() => !document.getElementById('t-forces').hidden), 'c6 has the Forces switch');
  assert(!(await vis('#t-forces')), 'it is in the closed menu');

  // the clock's sentence, cut to two lines on a phone, is a button: Enter and Space show all of it and shut it again,
  // without touching the pause
  const cs = () => ev(() => { const c = document.getElementById('clock-sentence'); return { role: c.getAttribute('role'), exp: c.getAttribute('aria-expanded'), tab: c.tabIndex, open: c.classList.contains('open'), cut: c.scrollHeight > c.clientHeight + 1 }; });
  let c0 = await cs();
  assert(c0.cut && c0.role === 'button' && c0.exp === 'false' && c0.tab === 0, 'the cut clock sentence is a button for the keyboard ' + JSON.stringify(c0));
  const paused0 = await ev(() => window.womb.S.paused);
  await page.focus('#clock-sentence'); await key('Enter'); await settle();
  c0 = await cs();
  assert(c0.open && !c0.cut && c0.exp === 'true', 'Enter shows all of it ' + JSON.stringify(c0));
  await key('Space'); await settle();
  c0 = await cs();
  assert(!c0.open && c0.exp === 'false', 'Space shuts it again ' + JSON.stringify(c0));
  assert((await ev(() => window.womb.S.paused)) === paused0, 'and leaves the pause as it was');

  // for screen readers: the chapter's name is the page's heading (without the dot before it), the words over the picture
  // its main region; the rows of the chapter list read "6 The tube", not "6The tube"
  assert(await ev(() => { const n = document.getElementById('scene-name'); return n.getAttribute('role') === 'heading' && n.getAttribute('aria-level') === '1'; }), 'the chapter name is a level-1 heading');
  assert(await ev(() => document.getElementById('picture-words').getAttribute('role') === 'main'), 'the words over the picture are the main region');
  const rowName = await ev(() => { const r = document.querySelector('.chapter-list .row[data-chapter="6"]'); return r ? r.textContent : null; });
  assert(rowName && /^6\s\S/.test(rowName), 'a list row has a space between number and title: ' + JSON.stringify(rowName));

  // a small window: the compact chapter switch, and C opens its list at the current chapter
  await page.setViewportSize({ width: 1024, height: 768 });
  await ev(() => window.womb.goScene('c12')); await settle(600);
  assert(!(await vis('#t-menu')), 'no menu button in a 1024 px window');
  assert((await ev(() => document.getElementById('clock-sentence').getAttribute('role'))) === null, 'where the clock sentence fits, it is plain text');
  assert(await vis('#t-words'), 'the tools are in the bar there');
  assert(await vis('#ribbon .chip.cur') && !(await vis('#ribbon .chips')), 'the chapters are the compact switch at 1024 px');
  await ev(() => document.activeElement && document.activeElement.blur());
  await key('c'); await settle();
  assert(await vis('#chapter-list'), 'C opens the chapter list');
  const curRow = await ev(() => { const r = document.querySelector('#chapter-list [aria-current]').getBoundingClientRect(); const l = document.getElementById('chapter-list').getBoundingClientRect(); return r.top >= l.top - 1 && r.bottom <= l.bottom + 1; });
  assert(curRow, 'the list opens with the current chapter in view');
  await shot('menu-list-1024');
  await key('Escape'); await settle();
  assert(!(await vis('#chapter-list')), 'Escape closes the list');
  assert(!(await vis('#centre')), 'and opens nothing else (Escape with nothing open would open Center)');
  await page.setViewportSize({ width: 1280, height: 800 }); await settle(400);
  assert(await vis('#ribbon .chips'), 'at 1280 px the chapter chips are back');
};
