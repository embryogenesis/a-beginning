// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?x=1 size=1280x800 secs=7
// The link "About" and its box (imprint, privacy policy): the link is on the arrival screen, in a chapter (c9) and at the end
// of the page "Reflection"; the box has the heading, the five address lines and the two links (new tab, no referrer); it closes
// with Escape, with its button and with a click on the backdrop; focus goes in and comes back to the link; Tab stays inside; with
// it open the picture's keys do nothing to the scene. The links are never followed.
// (The anchor of a running scene moves about once a second by itself, so only path and query are compared.)
//   node tools/shot.mjs --url "?x=1" --script tools/acts/about.mjs --out shots/about-end.png
//   node tools/shot.mjs --url "?x=1" --size 390x844 --script tools/acts/about.mjs --out shots/about-phone-end.png
// Pictures: shots/about-<where>[-phone]-open.png and -link.png
// (run with the sandbox off: the headless browser cannot start inside it)

const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };

export default async (page, shot) => {
  const vp = page.viewportSize();
  const sfx = vp.width < 700 ? '-phone' : '';
  const key = (k) => page.keyboard.press(k);
  const ev = (f, a) => page.evaluate(f, a);
  const settle = (ms = 300) => page.waitForTimeout(ms);
  const foreign = [];
  const origin = new URL(page.url()).origin;
  page.on('request', (r) => { if (new URL(r.url()).origin !== origin) foreign.push(r.url()); });
  page.on('popup', (p) => foreign.push('popup ' + p.url()));
  const sceneState = () => ev(() => { const { S, view } = window.womb; return JSON.stringify({ id: S.scene && S.scene.id, mode: S.mode, paused: S.paused, rung: view.rungIndex, clock: S.clockId, layer: S.layer, path: location.pathname + location.search }); });
  const linkVisible = async () => {
    const r = await ev(() => { const l = document.getElementById('about-link'); const b = l.getBoundingClientRect(); const cx = b.x + b.width / 2, cy = b.y + b.height / 2; const top = document.elementFromPoint(cx, cy); return { w: b.width, h: b.height, inView: b.bottom <= innerHeight + 1 && b.top >= 0, on: top === l, size: parseFloat(getComputedStyle(l).fontSize), color: getComputedStyle(l).color }; });
    assert(r.w > 20 && r.h > 20 && r.inView && r.on, 'the About link is visible, in the window and not covered: ' + JSON.stringify(r));
    assert(r.size <= 14, 'the link is small type: ' + r.size);
  };

  async function box(where) {
    await linkVisible();
    await shot(`about-${where}${sfx}-link`);
    const before = await sceneState();
    await page.click('#about-link');
    await settle(200);
    assert(await page.isVisible('#about'), where + ': the box opens');
    assert((await ev(() => document.activeElement.id)) === 'about-box', where + ': focus moves into the box');
    assert((await ev(() => { const d = document.getElementById('about-box'); return d.getAttribute('role') === 'dialog' && d.getAttribute('aria-modal') === 'true' && document.getElementById(d.getAttribute('aria-labelledby')).textContent; })) === 'About', where + ': dialog, modal, labelled "About"');
    assert((await page.textContent('#about h2')) === 'About', where + ': heading');
    assert((await page.textContent('#about h3')) === 'Contact and imprint', where + ': sub-heading');
    const lines = await ev(() => [...document.getElementById('about-address').childNodes].filter((n) => n.nodeName !== 'BR').map((n) => n.textContent.trim()));
    assert(JSON.stringify(lines) === JSON.stringify(['Moritz Bartl', 'Traum und Verantwortung e.V.', 'Postfach 81 02 43', '81902 München', 'www.traum-und-verantwortung.de']), where + ': the five address lines ' + JSON.stringify(lines));
    assert((await ev(() => getComputedStyle(document.getElementById('about-address')).fontStyle)) === 'normal', where + ': the address is not italic');
    assert((await ev(() => document.getElementById('about-address').tagName)) === 'ADDRESS', where + ': <address>');
    const links = await ev(() => [...document.querySelectorAll('#about a')].map((a) => [a.textContent, a.getAttribute('href'), a.getAttribute('target'), a.getAttribute('rel')]));
    // the links in the order of the box: source, report, the dedication, the association's site, imprint, privacy; the literature corpus; then the datasets and their licences
    const head = [
      ['github.com/embryogenesis/a-beginning', 'https://github.com/embryogenesis/a-beginning/'],
      ['report an error', 'https://github.com/embryogenesis/a-beginning/issues'],
      ['Für Alina', 'https://www.youtube.com/watch?v=Zj0sd4i_2AE'],
      ['www.traum-und-verantwortung.de', 'https://www.traum-und-verantwortung.de/'],
      ['Imprint', 'https://www.traum-und-verantwortung.de/kontakt/'],
      ['Privacy policy', 'https://www.traum-und-verantwortung.de/datenschutz/'],
      ['github.com/embryogenesis/prenatal-psychology-corpus', 'https://github.com/embryogenesis/prenatal-psychology-corpus/'],
    ];
    assert(JSON.stringify(links.slice(0, head.length).map((l) => l.slice(0, 2))) === JSON.stringify(head), where + ': the links ' + JSON.stringify(links));
    assert(links.every((l) => l[2] === '_blank' && l[3] === 'noopener noreferrer'), where + ': every link opens apart, without referrer');
    const text = await page.textContent('#about');
    assert((await ev(() => { const t = document.getElementById('about-corpus-title'); return t.textContent === 'Literature' && t.compareDocumentPosition(document.getElementById('about-cookies')) & Node.DOCUMENT_POSITION_PRECEDING && t.compareDocumentPosition(document.getElementById('about-datasets-title')) & Node.DOCUMENT_POSITION_FOLLOWING; })), where + ': "Literature" sits between the imprint and the datasets');
    for (const s of ['free software under the GNU Affero General Public License, version 3 or later', 'told from the child’s side', 'This site sets no cookies and loads nothing from other sites.']) assert(text.includes(s), where + ': text has "' + s + '"');
    await shot(`about-${where}${sfx}-open`);

    // Tab stays inside: the language list, every link, Close, and round again; Shift+Tab goes back
    const seq = [];
    const langId = await ev(() => document.querySelector('#about .lang-slot select').id); // the language list in the corner comes first
    for (let i = 0; i < links.length + 3; i++) { await key('Tab'); seq.push(await ev(() => document.activeElement.id || document.activeElement.textContent)); }
    const want = [langId, ...links.map((l) => l[0]), 'about-close', langId];
    assert(JSON.stringify(seq) === JSON.stringify(want), where + ': Tab stays in the box ' + JSON.stringify(seq));
    await key('Shift+Tab');
    assert((await ev(() => document.activeElement.id)) === 'about-close', where + ': Shift+Tab wraps back');

    // the picture's keys do nothing from behind the box
    for (const k of ['Space', 'ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', '+', '-', 'v', 'Home', 'End', 'PageDown']) { await page.focus('#about-box'); await key(k); }
    const t0 = await ev(() => window.womb.S.t);
    await settle(700);
    assert((await ev(() => window.womb.S.t)) === t0, where + ': the scene does not advance while the box is open');
    assert((await sceneState()) === before, where + ': scene state unchanged with the box open: ' + before + ' vs ' + (await sceneState()));
    assert(await page.isVisible('#about'), where + ': still open after those keys');

    // Escape closes, focus returns to the link
    await key('Escape');
    assert(!(await page.isVisible('#about')), where + ': Escape closes');
    assert((await ev(() => document.activeElement.id)) === 'about-link', where + ': focus back on the link (Escape)');
    // the button closes
    await key('Enter');
    assert(await page.isVisible('#about'), where + ': Enter on the link opens it');
    await page.click('#about-close');
    assert(!(await page.isVisible('#about')), where + ': the button closes');
    assert((await ev(() => document.activeElement.id)) === 'about-link', where + ': focus back on the link (button)');
    // the backdrop closes
    await page.click('#about-link');
    await page.mouse.click(3, 3);
    assert(!(await page.isVisible('#about')), where + ': a click on the backdrop closes');
    assert((await ev(() => document.activeElement.id)) === 'about-link', where + ': focus back on the link (backdrop)');
    assert((await sceneState()) === before, where + ': scene state and address unchanged after closing');
  }

  // ---- arrival
  assert(await page.isVisible('#arrival'), 'the arrival screen is up');
  await box('arrival');
  assert((await ev(() => document.querySelector('#arrival > #about-link') != null)), 'on the arrival screen the link is a child of it');

  // ---- a chapter (c9), and the Space key means nothing while the box is open but pauses again once it is closed
  await page.click('#begin');
  await page.click('#dlg-begin');
  await settle(500);
  await ev(() => window.womb.goScene('c9'));
  await settle(600);
  assert((await ev(() => window.womb.S.scene.id)) === 'c9', 'c9 is up');
  assert(await ev(() => document.querySelector('#controls .clock > #about-link') != null), 'in a chapter the link ends the clock group of the controls');
  assert(await ev(() => { const bs = [...document.querySelectorAll('#controls button')].filter((b) => !b.hidden && b.getBoundingClientRect().width); return bs[bs.length - 1].id === 'b-pause'; }), 'Pause is still the last control of the bar');
  await box('c9');
  {
    const p0 = await ev(() => window.womb.S.paused);
    await ev(() => document.activeElement.blur()); // keep focus off buttons: Space on the page pauses (no Escape here: with nothing open it opens Center)
    await key('Space');
    assert((await ev(() => window.womb.S.paused)) === !p0, 'after closing, Space toggles the pause again');
    await key('Space');
  }

  // ---- the page Reflection
  await ev(() => window.womb.goScene('reflection'));
  await settle(600);
  assert((await ev(() => window.womb.S.mode)) === 'reflection', 'the page Reflection is up');
  await ev(() => { const r = document.getElementById('reflection'); r.scrollTop = r.scrollHeight; });
  await settle(200);
  assert(await ev(() => { const l = document.getElementById('about-link'); const last = document.querySelector('#reflection .rpage').lastElementChild; return last === l && l.previousElementSibling.classList.contains('rworks'); }), 'the link is the last thing on the page, after the list of works');
  await box('reflection');

  // nothing left the site, no link was followed
  assert(foreign.length === 0, 'no request to another site and no popup: ' + foreign.join(' '));
  assert((await ev(() => document.cookie)) === '', 'no cookie');
  console.log('about: ok');
};
