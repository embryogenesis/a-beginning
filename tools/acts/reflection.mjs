// SPDX-License-Identifier: AGPL-3.0-or-later
// @act url=?x=1 size=1280x800 secs=16
// The chapter "Reflection" (no number, after chapter 13): the chip, its address, the page, the claims and who says them, the
// lines on what a beginning needs (set apart from the claims: in general after the contents, by stage after the patterns), the
// links to the chapters, the way in by address (the dialog is not bypassed), the keyboard, and leaving and coming back.
//   node tools/shot.mjs --url "?x=1" --script tools/acts/reflection.mjs --out shots/reflection-end.png
//   node tools/shot.mjs --url "?x=1" --size 390x844 --script tools/acts/reflection.mjs --out shots/reflection-phone-end.png
// Pictures: shots/refl-<name>.png (shots/refl-phone-<name>.png on a narrow viewport).
// (run with the sandbox off: the headless browser cannot start inside it)

import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { ready, tool, toolShown } from '../lib/site.mjs';

const assert = (c, m) => { if (!c) throw new Error('assert: ' + m); };

export default async (page, shot) => {
  const { REFLECTION } = await import(pathToFileURL(resolve(import.meta.dirname, '../../src/data/reflection.js')).href);
  const origin = new URL(page.url()).origin;
  const vp = page.viewportSize();
  const phone = vp.width < 700;
  const ev = (f, a) => page.evaluate(f, a);
  const settle = (ms = 300) => page.waitForTimeout(ms);
  const name = (n) => `refl-${phone ? 'phone-' : ''}${n}`;
  const path = () => ev(() => location.pathname);
  const hash = () => ev(() => location.hash);
  const mode = () => ev(() => window.womb.S.mode);
  const key = (k) => page.keyboard.press(k);
  const chip = async (n) => { // a chapter's chip, or on a phone the openable list
    if (!phone) return page.click(`#ribbon .chip.chap[data-chapter="${n}"]`);
    await page.click('#ribbon .chip.cur');
    await page.click(`#chapter-list .row[data-chapter="${n}"]`);
  };
  const scrollSection = (id) => ev((i) => { const r = document.getElementById('reflection'); const s = document.getElementById(i); r.scrollTop += s.getBoundingClientRect().top - r.getBoundingClientRect().top - 12; }, id);

  // ---- arrival, dialog, the journey
  await page.click('#begin');
  await page.click('#dlg-begin');
  await settle(500);
  assert((await mode()) === 'scene', 'the journey is open');

  // ---- the chip: after 13, no number
  if (!phone) {
    const chips = await ev(() => [...document.querySelectorAll('#ribbon .chips .chip.chap')].map((b) => ({ n: b.dataset.chapter, hasNumber: !!b.querySelector('.n'), text: b.textContent, label: b.getAttribute('aria-label') })));
    assert(chips.length === 15, 'fifteen chips: 0..13 and Reflection, got ' + chips.length);
    const last = chips[14];
    assert(chips[13].n === '13' && last.n === 'reflection', 'the chip comes after 13');
    assert(!last.hasNumber && last.text === 'Reflection', 'the chip has no number and says Reflection: ' + JSON.stringify(last));
    assert(chips.slice(0, 14).every((c) => c.hasNumber), 'the others keep their numbers');
    const gap = await ev(() => { const a = document.querySelector('#ribbon .chip[data-chapter="13"]').getBoundingClientRect(), b = document.querySelector('#ribbon .chip.refl').getBoundingClientRect(); return b.left - a.right; });
    assert(gap >= 12, 'a small gap before the chip: ' + gap);
  } else {
    await page.click('#ribbon .chip.cur');
    const rows = await ev(() => [...document.querySelectorAll('#chapter-list .row:not(.sub)')].map((r) => ({ n: r.dataset.chapter, num: r.querySelector('.n').textContent })));
    assert(rows.length === 15 && rows[14].n === 'reflection' && rows[14].num === '', 'the list ends with Reflection, without a number');
    await page.keyboard.press('Escape');
  }

  // ---- 13 -> next arrow reaches Reflection on a phone; the keyboard order puts the chip after 13 on a wide screen
  await ev(() => window.womb.goScene('c13'));
  await settle(300);
  if (phone) {
    await page.click('#ribbon .chip.arrow:last-child');
    await settle(400);
    assert((await mode()) === 'reflection', 'the next arrow from chapter 13 opens Reflection');
    await ev(() => window.womb.goScene('c13'));
    await settle(300);
  } else {
    await page.focus('#ribbon .chip[data-chapter="13"]');
    await key('Tab');
    assert(await ev(() => document.activeElement.classList.contains('refl')), 'Tab after chip 13 reaches the Reflection chip');
  }

  // ---- the chip opens the page
  await chip('reflection');
  await settle(500);
  assert((await mode()) === 'reflection', 'the chip opens the page');
  assert((await path()) === '/reflection/', 'its address is /reflection/: ' + (await path()));
  assert(await page.isVisible('#reflection h1'), 'the title shows');
  assert((await page.textContent('#scene-name')) === 'Reflection', 'the bar names it');
  assert((await page.title()) === 'Reflection — A Beginning: Journey to Here', 'the document title');
  assert(await ev(() => !!document.querySelector('#ribbon .chip.refl[aria-current="step"]')) || phone, 'the chip is current');
  if (phone) assert((await page.textContent('#ribbon .chip.cur')) === 'Reflection', 'the compact bar names Reflection');
  assert((await ev(() => document.activeElement.id)) === 'reflection', 'the page has the focus, so the keys scroll it');
  await shot(name('top'));

  // ---- what is hidden or inert there
  for (const id of ['t-words', 't-legend', 't-stories', 't-hard', 't-voices', 't-forces', 'controls', 'meta', 'hint', 'markers', 'threshold', 'panel', 'voices', 'forces-line', 'strip-kbd', 'b-pause', 'clock-btns']) {
    assert(!(await page.isVisible('#' + id)), `#${id} is not shown on the page`);
  }
  assert(await toolShown(page, '#t-centre'), 'Centre stays');
  const layers0 = await ev(() => ({ v: window.womb.S.layer, f: window.womb.S.forces })); // the layer of voices starts on on a wide screen
  await ev(() => { document.getElementById('t-voices').click(); document.getElementById('t-forces').click(); document.getElementById('t-words').click(); });
  await key('v'); await key('Space');
  assert((await ev(() => window.womb.S.layer)) === layers0.v && (await ev(() => window.womb.S.forces)) === layers0.f, 'the switches do nothing there');
  assert(!(await page.isVisible('#panel')), 'no panel opens there');
  assert((await ev(() => window.womb.S.paused)) === false, 'Space did not pause anything');

  // ---- the page: how to read first, then the lists
  const order = await ev(() => {
    const r = (s) => document.querySelector(s).getBoundingClientRect();
    const how = document.querySelector('.rhow');
    return { howTop: r('.rhow').top, howBottom: r('.rhow').bottom, firstList: r('.rsec .claims').top, gen: r('.rgen').top, genBottom: r('.rgen').bottom, details: !!how.closest('details'), toc: r('.rtoc').top, ps: how.querySelectorAll('p').length, vis: getComputedStyle(how).display };
  });
  assert(order.vis !== 'none' && !order.details, 'How to read this is shown and cannot be folded');
  assert(order.howBottom <= order.toc && order.toc < order.gen && order.genBottom <= order.firstList, 'How to read this, then the contents, then what a beginning needs, then the lists');
  assert(order.ps === REFLECTION.howToRead.length, 'every how-to-read sentence is there');
  const howText = await page.textContent('.rhow');
  for (const t of REFLECTION.howToRead) assert(howText.includes(t), 'how-to-read text: ' + t.slice(0, 40));
  const introText = await page.textContent('.rintro');
  for (const t of REFLECTION.intro) assert(introText.includes(t), 'intro text: ' + t.slice(0, 40));
  assert(REFLECTION.intro.length === 3 && (await ev(() => document.querySelectorAll('.rintro p').length)) === 3, 'the opening has three paragraphs');
  assert(introText.includes('We are all responsible.'), 'the opening says it: We are all responsible.');
  const closingFirst = await ev(() => document.querySelector('.rclosing p').textContent);
  assert(closingFirst === REFLECTION.closing[0] && closingFirst.startsWith('Sills does not read a life off its beginning'), 'the Sills closing paragraph comes first');
  assert(REFLECTION.closing[1].startsWith('Thomas Harms, who has worked with crying babies') && REFLECTION.closing.length === 5, 'the Harms paragraph follows it, before the older ones');

  // ---- what a beginning needs, in general: after How to read this, before the contents, no chapter link
  assert(REFLECTION.needs.length === 20, '20 general needs in the data');
  const gen = await ev(() => { const g = document.querySelector('.rgen'); return { h: g.querySelector('h2').textContent, n: g.querySelectorAll('.claim.need').length, link: !!g.querySelector('.tochap'), prev: g.previousElementSibling.className, next: g.nextElementSibling.className, who: [...g.querySelectorAll('.claim.need')].map((c) => ({ st: c.querySelector('.stmt').textContent, by: c.querySelector('.who .by').textContent, open: c.querySelector('details').open, kind: c.querySelector('.who .kind').textContent })), bg: getComputedStyle(g.querySelector('.claim.need')).backgroundColor, bgp: getComputedStyle(document.querySelector('.rsec .claim')).backgroundColor }; });
  assert(gen.h === 'What a beginning needs' && gen.n === 20 && !gen.link && gen.prev === 'rtoc' && gen.next !== 'rtoc', 'the general needs: title, 20 lines, no chapter link, after the contents and before the stages: ' + JSON.stringify({ ...gen, who: 0 }));
  gen.who.forEach((w, i) => assert(!w.open && w.st === REFLECTION.needs[i].text && w.by === REFLECTION.needs[i].who && w.kind === 'what it needs', 'general need ' + i + ': text and who show unopened'));
  assert(gen.bg !== gen.bgp, 'a need has its own tint: ' + gen.bg + ' vs ' + gen.bgp);
  assert(REFLECTION.needs.slice(-2).every((n) => /does not break|can still be given|was not given/.test(n.text)), 'the two lines on what fails early and what can still be given come last');
  await ev(() => document.querySelector('.rintro').scrollIntoView());
  await ev(() => { document.getElementById('reflection').scrollTop += 0; });
  await ev(() => document.querySelector('.rgen').scrollIntoView({ block: 'start' }));
  await settle(150);
  await shot(name('needs-general'));
  await ev(() => { const r = document.getElementById('reflection'); r.scrollTop = 0; });
  await settle(150);
  await shot(name('needs-top'));

  // ---- every section with its item count; who without opening
  let nItems = 0, nNeeds = 0;
  for (const s of REFLECTION.sections) {
    const got = await ev((id) => { const sec = document.getElementById(id); return sec ? { n: sec.querySelectorAll('.claim:not(.need)').length, nn: sec.querySelectorAll('.claim.need').length, h: sec.querySelector('h2').textContent, lead: sec.querySelector('.lead').textContent, link: (sec.querySelector('.tochap') || {}).textContent ?? null, toc: !!document.querySelector(`.rtoc a[data-section="${id}"]`) } : null; }, s.id);
    assert(got, 'section present: ' + s.id);
    assert(got.n === s.items.length, `${s.id}: ${s.items.length} items, got ${got.n}`);
    assert(got.nn === s.needs.length, `${s.id}: ${s.needs.length} needs, got ${got.nn}`);
    nNeeds += s.needs.length;
    assert(got.h === s.title && got.lead === s.lead, `${s.id}: title and lead`);
    assert(got.toc, `${s.id}: in the contents`);
    assert(s.chapter == null ? got.link === null : got.link === `to chapter ${s.chapter}`, `${s.id}: link to its chapter: ${got.link}`);
    nItems += s.items.length;
  }
  assert(nItems === 154, '154 items');
  assert(nNeeds === 44 && nNeeds + REFLECTION.needs.length === 64, '44 needs by stage and 20 in general');
  const lastKinds = await ev(() => [...document.querySelectorAll('.rsec')].every((sec) => { const kids = [...sec.querySelectorAll('.claims:not(.needs), .reslab')].map((e) => e.className); const i = kids.indexOf('reslab'); return i < 0 || kids.slice(i + 1).every((c) => c === 'claims res'); }));
  assert(lastKinds, 'the resources come last, under their label');
  const nres = await ev(() => document.querySelectorAll('.reslab').length);
  assert(nres === REFLECTION.sections.filter((s) => s.items.some((i) => i.kind === 'resource')).length, 'a label for each section that has resources: ' + nres);
  assert((await page.textContent('.reslab')) === 'Where it went well, or was met later', 'the label of the resources');
  const empty = await ev(() => { const sec = document.getElementById('s-10'); return { claims: sec.querySelectorAll('.claim').length, lead: sec.querySelector('.lead').textContent.length > 20 }; });
  assert(empty.claims === 0 && empty.lead, 'chapter 10: the lead sentence only');

  const whoCheck = await ev(() => {
    const out = [];
    for (const sec of document.querySelectorAll('.rsec')) for (const c of sec.querySelectorAll('.claim:not(.need)')) {
      const d = c.querySelector('details'), w = c.querySelector('.who .by'), r = w.getBoundingClientRect();
      out.push({ open: d.open, who: w.textContent, shown: r.width > 0 && r.height > 0 && w.closest('summary') !== null, st: c.querySelector('.stmt').textContent });
    }
    return out;
  });
  const flat = REFLECTION.sections.flatMap((s) => s.items);
  assert(whoCheck.length === flat.length, 'all claims counted');
  whoCheck.forEach((w, i) => {
    assert(!w.open, 'closed at first: ' + i);
    assert(w.shown && w.who === flat[i].who && w.st === flat[i].text, `item ${i}: the statement and who says it show without opening`);
  });

  // ---- the contents: Birth with its four steps indented
  const toc = await ev(() => ({ steps: [...document.querySelectorAll('.rtoc ul.rsteps a')].map((a) => a.dataset.section), group: document.querySelector('.rtoc .gname').textContent, indent: (() => { const a = document.querySelector('.rtoc ul.rsteps a').getBoundingClientRect().left, b = document.querySelector('.rtoc a[data-section="s-12-onset"]').getBoundingClientRect().left; return a - b; })() }));
  assert(JSON.stringify(toc.steps) === JSON.stringify(['s-12-1', 's-12-2', 's-12-3', 's-12-4']) && toc.group === 'Birth' && toc.indent > 20, 'the four steps are indented under Birth: ' + JSON.stringify(toc));
  await ev(() => document.querySelector('.rtoc').scrollIntoView());
  await settle(150);
  await shot(name('toc'));

  // ---- opening one: quotation, research, source
  const withResearch = flat.findIndex((it) => it.research && it.quote && it.quoteLang === 'en');
  const ri = withResearch;
  await ev((i) => { for (const d of document.querySelectorAll('.claim details[open]')) d.open = false; document.querySelectorAll('.claim:not(.need) details')[i].scrollIntoView({ block: 'center' }); }, ri);
  const sumSel = (i) => ev((k) => { const s = document.querySelectorAll('.claim:not(.need) summary')[k]; const r = s.getBoundingClientRect(); return { x: r.left + 40, y: r.top + 10 }; }, i);
  const p1 = await sumSel(ri);
  await page.mouse.click(p1.x, p1.y);
  await settle(150);
  const opened = await ev((i) => { const c = document.querySelectorAll('.claim:not(.need)')[i]; return { open: c.querySelector('details').open, q: (c.querySelector('.rq') || {}).textContent, research: (c.querySelector('.rresearch') || {}).textContent, src: (c.querySelector('.src') || {}).textContent, h4: [...c.querySelectorAll('.more :is(h3, h4)')].map((h) => h.textContent), vis: c.querySelector('.more').getBoundingClientRect().height > 0 }; }, ri);
  const it = flat[ri];
  assert(opened.open && opened.vis, 'a click opens the item');
  // the outline has no gaps: no heading is more than one level below the one before it (the labels in a claim are h3 under a
  // section's h2, h4 under its h3 'reslab' / 'needlab')
  const skip = await ev(() => { let prev = 1; for (const h of document.querySelectorAll('#reflection :is(h1, h2, h3, h4, h5, h6)')) { const l = +h.tagName[1]; if (l > prev + 1) return h.tagName + ' after h' + prev + ': ' + h.textContent; prev = l; } return null; });
  assert(!skip, 'no heading level skipped: ' + skip);
  assert(opened.q === it.quote && opened.src === it.source && opened.research === it.research, 'quotation, research and source show');
  assert(opened.h4.includes('What research shows and does not'), 'the research under its plain label');
  await shot(name('opened'));
  await ev(() => { for (const d of document.querySelectorAll('.claim details[open]')) d.open = false; });

  // ---- needs by stage: under their own label, after the patterns and after the "went well" lines
  for (const s of REFLECTION.sections.filter((x) => x.needs.length)) {
    const o = await ev((id) => {
      const sec = document.getElementById(id);
      const kids = [...sec.children].map((e) => e.className + (e.tagName === 'H3' ? ':' + e.textContent : ''));
      const lab = sec.querySelector('.needlab'), ul = sec.querySelector('.claims.needs');
      const lastPlain = [...sec.querySelectorAll('.claims:not(.needs)')].pop();
      return { kids, label: lab && lab.textContent, after: !!lab && lastPlain.getBoundingClientRect().bottom <= lab.getBoundingClientRect().top && lab.getBoundingClientRect().bottom <= ul.getBoundingClientRect().top, n: ul.querySelectorAll('.claim.need').length, res: !!sec.querySelector('.reslab'), resBeforeNeeds: !sec.querySelector('.reslab') || sec.querySelector('.claims.res').getBoundingClientRect().bottom <= lab.getBoundingClientRect().top, shown: [...ul.querySelectorAll('.claim.need')].map((c) => ({ st: c.querySelector('.stmt').textContent, by: c.querySelector('.who .by').textContent, w: c.querySelector('.who .by').getBoundingClientRect().width })) };
    }, s.id);
    assert(o.label === 'What this time needs from those around it' && o.after && o.resBeforeNeeds && o.n === s.needs.length, `${s.id}: needs under their label after the patterns and the went-well lines: ` + JSON.stringify(o.kids));
    o.shown.forEach((w, i) => assert(w.w > 0 && w.st === s.needs[i].text && w.by === s.needs[i].who, `${s.id}.needs[${i}]: text and who show unopened`));
  }
  assert((await ev(() => document.querySelectorAll('.needlab').length)) === REFLECTION.sections.filter((x) => x.needs.length).length, 'one label per section with needs');
  await scrollSection('s-13');
  await settle(150);
  await shot(name('arrival'));
  await ev(() => { const l = document.querySelector('#s-13 .needlab'), r = document.getElementById('reflection'); r.scrollTop += l.getBoundingClientRect().top - r.getBoundingClientRect().top - 70; });
  await settle(150);
  await shot(name('arrival-needs'));
  const ni = await ev(() => { const c = document.querySelector('#s-13 .claim.need summary'); const r = c.getBoundingClientRect(); return { x: r.left + 40, y: r.top + 10 }; });
  await page.mouse.click(ni.x, ni.y);
  await settle(150);
  const nopen = await ev(() => { const c = document.querySelector('#s-13 .claim.need'); return { open: c.querySelector('details').open, q: (c.querySelector('.rq') || {}).textContent, src: (c.querySelector('.src') || {}).textContent, research: !!c.querySelector('.rresearch') }; });
  assert(nopen.open && nopen.q === REFLECTION.sections.find((x) => x.id === 's-13').needs[0].quote && nopen.src === REFLECTION.sections.find((x) => x.id === 's-13').needs[0].source && !nopen.research, 'an opened need shows its quotation and source');
  await shot(name('need-opened'));
  await ev(() => { for (const d of document.querySelectorAll('.claim details[open]')) d.open = false; });
  // a need with a German quotation: the gloss, the original marked as German (the caesarean section has three)
  const cs = REFLECTION.sections.find((x) => x.id === 's-12-caesarean');
  const dn = cs.needs.findIndex((x) => x.quoteLang === 'de');
  assert(dn >= 0 && REFLECTION.needs.some((x) => x.quoteLang === 'de'), 'needs with German quotations exist');
  await ev((k) => { const c = document.querySelectorAll('#s-12-caesarean .claim.need')[k]; c.scrollIntoView({ block: 'start' }); }, dn);
  const dp = await ev((k) => { const r = document.querySelectorAll('#s-12-caesarean .claim.need summary')[k].getBoundingClientRect(); return { x: r.left + 40, y: r.top + 10 }; }, dn);
  await page.mouse.click(dp.x, dp.y);
  await settle(150);
  const dnd = await ev((k) => { const c = document.querySelectorAll('#s-12-caesarean .claim.need')[k]; return { q: c.querySelector('.rq').textContent, orig: c.querySelector('.rorig').textContent, lang: c.querySelector('.rorig').lang, note: (c.querySelector('.rnote') || {}).textContent, h4: [...c.querySelectorAll('.more :is(h3, h4)')].map((h) => h.textContent) }; }, dn);
  assert(dnd.q === cs.needs[dn].quoteGloss && dnd.orig === cs.needs[dn].quote && dnd.lang === 'de' && /^translated from German/i.test(dnd.note) && dnd.h4.includes('Original, in German'), 'a need with a German quotation shows its gloss and the original marked German');
  await ev((k) => { const r = document.getElementById('reflection'), c = document.querySelectorAll('#s-12-caesarean .claim.need')[k]; r.scrollTop += c.getBoundingClientRect().top - r.getBoundingClientRect().top - 120; }, dn);
  await settle(100);
  await shot(name('need-german'));
  await ev(() => { for (const d of document.querySelectorAll('.claim details[open]')) d.open = false; });
  assert(await ev(() => document.querySelector('.rtoc a').dataset.section) === 's-needs', 'the contents begin with What a beginning needs');

  // ---- a German quotation: the gloss, the original marked as German
  const di = flat.findIndex((x) => x.quoteLang === 'de');
  await ev((i) => { document.querySelectorAll('.claim:not(.need) details')[i].scrollIntoView({ block: 'start' }); }, di);
  const p2 = await sumSel(di);
  await page.mouse.click(p2.x, p2.y);
  await settle(150);
  const de = await ev((i) => { const c = document.querySelectorAll('.claim:not(.need)')[i]; return { q: c.querySelector('.rq').textContent, orig: c.querySelector('.rorig').textContent, lang: c.querySelector('.rorig').lang, note: (c.querySelector('.rnote') || {}).textContent, h4: [...c.querySelectorAll('.more :is(h3, h4)')].map((h) => h.textContent) }; }, di);
  assert(de.q === flat[di].quoteGloss && de.orig === flat[di].quote && de.lang === 'de', 'a German quotation shows its gloss and the original marked German');
  assert(/^translated from German/i.test(de.note) && de.h4.includes('Original, in German'), 'it says so');
  await ev((i) => { const r = document.getElementById('reflection'), c = document.querySelectorAll('.claim:not(.need)')[i]; r.scrollTop += c.getBoundingClientRect().top - r.getBoundingClientRect().top - 30; }, di);
  await settle(100);
  await shot(name('german'));
  await ev(() => { for (const d of document.querySelectorAll('.claim details[open]')) d.open = false; });

  // ---- a long section, the steps
  await scrollSection('s-9');
  await settle(150);
  await shot(name('long'));
  await scrollSection('s-12-caesarean');
  await settle(150);
  await shot(name('caesarean'));
  await scrollSection('s-12-2');
  await settle(150);
  await shot(name('step2'));
  const addr = await hash();
  assert(addr === '#s-12-2', 'the address follows the section in view: ' + addr);

  // ---- the address follows the section being read (a scroll by the viewer)
  await page.mouse.move(vp.width / 2, vp.height / 2);
  await page.mouse.wheel(0, 1400);
  await settle(500);
  const h2 = await hash();
  assert(/^#s-/.test(h2) && h2 !== '#s-12-2', 'scrolling on changes the anchor: ' + h2);
  const seen = await ev(() => { const r = document.getElementById('reflection').getBoundingClientRect().top + 110; let id = null; for (const s of document.querySelectorAll('.rsec')) if (s.getBoundingClientRect().top <= r) id = s.id; return id; });
  assert('#' + seen === h2, `the anchor names the section in view: ${seen} vs ${h2}`);
  const hist = await ev(() => history.length);
  await ev(() => { document.getElementById('reflection').scrollTop = 0; });
  await settle(500);
  assert((await hash()) === '' && (await path()) === '/reflection/', 'at the top the anchor is gone');
  assert((await ev(() => history.length)) === hist, 'reading adds no history entries');

  // ---- a contents link: scrolls, writes the anchor, moves the focus
  await page.click('.rtoc a[data-section="s-7-twin"]');
  await settle(300);
  assert((await hash()) === '#s-7-twin', 'a contents link writes its anchor');
  assert((await ev(() => document.activeElement.closest('section') && document.activeElement.closest('section').id)) === 's-7-twin', 'and moves the focus to the section');
  const topOff = await ev(() => document.getElementById('s-7-twin').getBoundingClientRect().top - document.getElementById('reflection').getBoundingClientRect().top);
  assert(topOff >= 0 && topOff < 60, 'the section stands at the top: ' + topOff);

  // ---- "to chapter 7" opens chapter 7; the chip bar returns; Back returns to the section
  await page.click('#s-7-twin .tochap');
  await settle(600);
  assert((await mode()) === 'scene' && (await ev(() => window.womb.S.scene.id)) === 'c7', 'to chapter 7 opens chapter 7');
  assert((await path()) === '/7-hatching/', 'at its address: ' + (await path()));
  assert(await page.isVisible('#ribbon') && (phone ? await page.isVisible('#ribbon .chip.cur') : await page.isVisible('#ribbon .chip.chap[data-chapter="7"][aria-current="step"]')), 'the chapter bar is back, chapter 7 current');
  assert(await page.isVisible('#controls') && await toolShown(page, '#t-words'), 'the tools and the controls are back');
  assert(!(await page.isVisible('#reflection')), 'the page is gone');
  assert((await page.title()) === 'Hatching — A Beginning: Journey to Here', 'the document title names the chapter: ' + (await page.title()));
  await page.goBack();
  await settle(600);
  assert((await mode()) === 'reflection' && (await path()) === '/reflection/', 'Back returns to the page');
  assert((await hash()) === '#s-7-twin', 'at the section it was left at (' + (await hash()) + ')');
  const back = await ev(() => document.getElementById('s-7-twin').getBoundingClientRect().top - document.getElementById('reflection').getBoundingClientRect().top);
  assert(back >= 0 && back < 80, 'scrolled to it: ' + back);
  await page.goForward();
  await settle(500);
  assert((await mode()) === 'scene', 'Forward returns to chapter 7');

  // ---- leaving to another chapter and coming back by the chip
  await chip('reflection');
  await settle(400);
  assert((await mode()) === 'reflection' && (await ev(() => document.getElementById('reflection').scrollTop)) === 0, 'the chip opens at the top, where How to read this is');
  await chip(3);
  await settle(500);
  assert((await path()) === '/3-the-egg/' && (await ev(() => window.womb.S.scene.id)) === 's3', 'a chapter chip leaves the page');
  assert(await toolShown(page, '#t-voices'), 'the switches are back');
  await ev(() => window.womb.goScene('c0'));
  await settle(300);

  // ---- no overlap with the bars; no sideways overflow
  await chip('reflection');
  await settle(300);
  for (const id of [null, 's-9', 's-12-caesarean', 's-across']) {
    if (id) await scrollSection(id); else await ev(() => { document.getElementById('reflection').scrollTop = 0; });
    const g = await ev(() => {
      const r = document.getElementById('reflection'), t = document.getElementById('top').getBoundingClientRect(), rr = r.getBoundingClientRect();
      const ch = document.querySelector('#ribbon .chips').getBoundingClientRect();
      return { regionTop: rr.top, barBottom: t.bottom, regionBottom: rr.bottom, vh: innerHeight, overflowX: r.scrollWidth - r.clientWidth, docX: document.documentElement.scrollWidth - innerWidth, chipsBottom: ch.bottom };
    });
    assert(g.regionTop >= g.barBottom - 1, `the page starts below the bars (${g.regionTop} vs ${g.barBottom})`);
    assert(g.regionBottom <= g.vh + 1 && g.overflowX <= 1 && g.docX <= 1, 'no sideways overflow: ' + JSON.stringify(g));
  }

  // ---- the end: the closing words and the works, collapsed, then opened
  await ev(() => { const r = document.getElementById('reflection'); r.scrollTop = r.scrollHeight; });
  await settle(200);
  const w0 = await ev(() => ({ open: document.querySelector('.rworks').open, n: document.querySelectorAll('.rworks li').length, closing: document.querySelector('.rclosing').textContent }));
  assert(!w0.open && w0.n === REFLECTION.sources.length, 'the works are collapsed and all there');
  for (const t of REFLECTION.closing) assert(w0.closing.includes(t), 'closing text: ' + t.slice(0, 40));
  await shot(name('end-closed'));
  await page.click('.rworks summary');
  await ev(() => { const r = document.getElementById('reflection'); r.scrollTop = r.scrollHeight; });
  await settle(200);
  assert(await ev(() => document.querySelector('.rworks').open), 'the works open');
  await shot(name('end'));

  // ---- the keyboard alone: from the page to an item, open and close it
  await ev(() => { document.getElementById('reflection').scrollTop = 0; document.getElementById('reflection').focus(); });
  let n = 0;
  while (n++ < 140 && !(await ev(() => document.activeElement.tagName === 'SUMMARY' && !document.activeElement.closest('.rworks')))) await key('Tab');
  assert(n < 140, 'Tab reaches an item (after ' + n + ' presses)');
  const k0 = await ev(() => ({ open: document.activeElement.parentElement.open, text: document.activeElement.textContent }));
  await key('Enter');
  assert(await ev(() => document.activeElement.parentElement.open), 'Enter opens the item');
  await key('Space');
  assert(!(await ev(() => document.activeElement.parentElement.open)) && !k0.open, 'Space closes it again');
  await key('Space');
  assert(await ev(() => document.activeElement.parentElement.open), 'Space opens it');
  assert(await ev(() => !!document.activeElement.parentElement.querySelector('.src')), 'its source shows');
  // Tab order from the chips: the chips, then Centre, then the page (contents first)
  console.log('keyboard: first item reached after', n, 'Tab presses');

  // ---- by address: the dialog first, then the page at the section
  await page.goto(origin + '/reflection/#s-12-2', { waitUntil: 'load' }); await ready(page);
  await settle(600);
  assert(await page.isVisible('#dialog'), 'by its address the dialog "Before you begin" comes first');
  assert((await page.textContent('#dlg-title')) === 'Before you begin', 'the same dialog');
  assert((await mode()) === 'reflection', 'the page is behind it');
  await shot(name('dialog'));
  await page.click('#dlg-begin');
  await settle(400);
  assert(!(await page.isVisible('#dialog')), 'the dialog closes');
  assert((await hash()) === '#s-12-2' && (await path()) === '/reflection/', 'the anchor stays: ' + (await hash()));
  const off = await ev(() => document.getElementById('s-12-2').getBoundingClientRect().top - document.getElementById('reflection').getBoundingClientRect().top);
  assert(off >= 0 && off < 60, '#s-12-2 opens scrolled to its section: ' + off);
  await shot(name('anchor'));

  // ---- the old query form
  await page.goto(origin + '/index.html?scene=reflection#s-9', { waitUntil: 'load' }); await ready(page);
  await settle(600);
  assert(await page.isVisible('#dialog'), '?scene=reflection also shows the dialog first');
  await page.click('#dlg-begin');
  assert((await mode()) === 'reflection', '?scene=reflection opens the page');
  const off9 = await ev(() => document.getElementById('s-9').getBoundingClientRect().top - document.getElementById('reflection').getBoundingClientRect().top);
  assert(off9 >= 0 && off9 < 60, 'and its anchor works: ' + off9);
  await ev(() => { document.getElementById('reflection').scrollTop = 0; });
  await settle(500);
  assert((await ev(() => location.search)) === '?scene=reflection', 'the query form stays as it is: ' + (await ev(() => location.search)));
  await page.goto(origin + '/index.html?scene=reflection&nodialog=1', { waitUntil: 'load' }); await ready(page);
  await settle(400);
  assert(!(await page.isVisible('#dialog')) && (await mode()) === 'reflection', 'nodialog=1 skips the dialog (developer flag)');
  await chip(5);
  await settle(400);
  assert((await mode()) === 'scene', 'from the query form a chip leaves the page');
  await chip('reflection');
  await settle(300);
  assert((await mode()) === 'reflection', 'and returns');
  console.log('reflection: ok');
};
