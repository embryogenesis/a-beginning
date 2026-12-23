// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The page "Reflection": HTML, not a drawing. Title, how to read it, what a beginning needs (Sills: lines set apart from the
// patterns), a table of contents, one section per stage (or
// circumstance), each with its lead sentence and a list of what schools say can come back later in life. Every line shows who
// says it, always; opening it shows the quotation, what research shows and does not, and where it is from. The words around the
// data are in text.js (REFLECTION_UI), the data in src/data/reflection.js. The shell (app.js) owns the address and the mode.

import { el, crayonMark } from './ui.js';
import { REFLECTION_UI as T } from './text.js';
import { tr, sentenceStart } from '../i18n/i18n.js';
import { quoteView } from '../i18n/data.js';

/**
 * buildReflection(root, {data, chapters, hrefOfSection(id), hrefOfChapter(n), onSection(id), onChapter(n), onSeen(id|null)})
 * Fills `root` (the scrolling region) once; returns {has(id), scrollTo(id, {focus}), top(), seen()}.
 */
export function buildReflection(root, { data, chapters, hrefOfSection, hrefOfChapter, onSection, onChapter, onSeen }) {
  root.innerHTML = '';
  root.setAttribute('aria-label', T.regionLabel);
  const page = el('div', 'rpage');
  const chapterOf = (n) => chapters.find((c) => c.n === n);
  const secEls = new Map(); // section id -> element, in the order of the page

  page.appendChild(el('h1', null, data.title));
  const intro = el('div', 'rintro');
  data.intro.forEach((p) => intro.appendChild(el('p', null, p)));
  page.appendChild(intro);

  // "How to read this": always visible, before any list, not collapsible
  const how = el('section', 'rhow');
  how.setAttribute('aria-labelledby', 'r-how');
  const hh = el('h2', null, T.howToReadTitle);
  hh.id = 'r-how';
  how.appendChild(hh);
  data.howToRead.forEach((p) => how.appendChild(el('p', null, p)));
  page.appendChild(how);

  // what a beginning needs, in general: set apart from the patterns, after the contents and before the stages; no chapter link
  let genEl = null; // appended after the contents, so the stages are one step from the top
  if (data.needs.length) {
    const nd = el('section', 'rgen');
    nd.id = 's-needs';
    nd.setAttribute('aria-labelledby', 'h-s-needs');
    const nh = el('h2', null, T.needsTitle);
    nh.id = 'h-s-needs';
    nh.tabIndex = -1;
    nd.appendChild(nh);
    nd.appendChild(list(data.needs, 'needs', 3)); // under an h2: the labels in a claim are h3
    genEl = nd;
    secEls.set('s-needs', nd);
  }

  // the contents: the stages in order, chapter numbers as on the ribbon; the school's four steps under Birth
  const nav = el('nav', 'rtoc');
  nav.setAttribute('aria-label', T.contentsLabel);
  nav.appendChild(el('h2', null, T.contents));
  const top = el('ul');
  let sub = null, lastChapter = null;
  if (data.needs.length) {
    const a = el('a', null, T.needsTitle);
    a.href = hrefOfSection('s-needs');
    a.dataset.section = 's-needs';
    a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); onSection('s-needs'); });
    const li = el('li');
    li.appendChild(el('span', 'n'));
    li.appendChild(a);
    top.appendChild(li);
  }
  for (const s of data.sections) {
    const a = el('a', null, s.title);
    a.href = hrefOfSection(s.id);
    a.dataset.section = s.id;
    a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); onSection(s.id); });
    const li = el('li');
    if (s.step) {
      if (!sub) { // the heading of the steps is the chapter's own name
        const g = el('li', 'rgroup');
        g.appendChild(el('span', 'n'));
        g.appendChild(el('span', 'gname', chapterOf(s.chapter).short));
        sub = el('ul', 'rsteps');
        g.appendChild(sub);
        top.appendChild(g);
      }
      li.appendChild(el('span', 'sn', String(s.step)));
      li.appendChild(a);
      sub.appendChild(li);
      continue;
    }
    sub = null;
    const number = s.chapter != null && s.chapter !== lastChapter ? String(s.chapter) : '';
    if (s.chapter != null) lastChapter = s.chapter;
    li.appendChild(el('span', 'n', number));
    li.appendChild(a);
    top.appendChild(li);
  }
  nav.appendChild(top);
  page.appendChild(nav);
  if (genEl) page.appendChild(genEl);

  // the sections
  for (const s of data.sections) {
    const sec = el('section', 'rsec');
    sec.id = s.id;
    const hid = 'h-' + s.id;
    sec.setAttribute('aria-labelledby', hid);
    const ch = s.chapter != null ? chapterOf(s.chapter) : null;
    if (ch) {
      const row = el('div', 'rrow');
      row.appendChild(el('span', 'eyebrow', T.chapterEyebrow(ch.n, ch.short) + (s.step ? ' · ' + T.stepEyebrow(s.step) : '')));
      const link = el('a', 'tochap', T.toChapter(ch.n));
      link.href = hrefOfChapter(ch.n);
      link.setAttribute('aria-label', T.toChapterLabel(ch.n, ch.title));
      link.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); onChapter(ch.n); });
      row.appendChild(link);
      sec.appendChild(row);
    }
    const h = el('h2', null, s.title);
    h.id = hid;
    h.tabIndex = -1;
    sec.appendChild(h);
    sec.appendChild(el('p', 'lead', s.lead));
    const plain = s.items.filter((i) => i.kind !== 'resource');
    const res = s.items.filter((i) => i.kind === 'resource');
    if (plain.length) sec.appendChild(list(plain, '', 3));
    if (res.length) {
      sec.appendChild(el('h3', 'reslab', T.resourceLabel));
      sec.appendChild(list(res, 'res', 4)); // under the h3 'reslab'
    }
    if (s.needs.length) {
      sec.appendChild(el('h3', 'needlab', T.needsLabel));
      sec.appendChild(list(s.needs, 'needs', 4));
    }
    page.appendChild(sec);
    secEls.set(s.id, sec);
  }

  // the closing words, then the works (collapsed)
  const closing = el('div', 'rclosing');
  data.closing.forEach((p) => closing.appendChild(el('p', null, p)));
  page.appendChild(closing);
  const works = el('details', 'rworks');
  works.appendChild(el('summary', null, T.sourcesTitle));
  const ol = el('ol');
  data.sources.forEach((w) => ol.appendChild(el('li', null, w)));
  works.appendChild(ol);
  page.appendChild(works);
  root.appendChild(page);

  // `level`: the level of the labels inside each opened claim, one below the heading the list stands under (no level skipped)
  function list(items, cls, level) {
    const ul = el('ul', 'claims' + (cls ? ' ' + cls : ''));
    for (const it of items) ul.appendChild(claim(it, cls === 'needs', 'h' + level));
    return ul;
  }

  /** One line: the statement and, directly with it, who says it; opened, the quotation, what research shows, the source. */
  function claim(it, isNeed = false, hl = 'h4') {
    const li = el('li', isNeed ? 'claim need' : 'claim');
    const d = el('details');
    const sm = el('summary');
    sm.appendChild(el('span', 'stmt', it.text));
    const who = el('span', 'who');
    who.appendChild(crayonMark(20, 11));
    who.appendChild(el('span', 'by', it.who));
    if (isNeed) who.appendChild(el('span', 'kind', T.needKind));
    else if (it.kind !== 'resource' && T.kinds[it.kind]) who.appendChild(el('span', 'kind', T.kinds[it.kind]));
    sm.appendChild(who);
    d.appendChild(sm);
    const more = el('div', 'more');
    if (it.quote) {
      // in the viewer's language; a translation is marked as one, with the original under it (decision 11)
      const q = quoteView(it.quote, it.quoteLang ?? 'en', it.quoteTr ?? null, it.quoteGloss ?? null);
      const bq = el('blockquote', 'rq', q.text);
      if (!q.note) bq.lang = q.lang;
      more.appendChild(bq);
      if (q.note) {
        more.appendChild(el('p', 'rnote', sentenceStart(q.note))); // a line of its own: a sentence
        more.appendChild(el(hl, null, tr('Original, in {language}', { language: T.langName(q.lang) })));
        const o = el('p', 'rorig', q.original);
        o.lang = q.lang;
        more.appendChild(o);
      }
    }
    if (it.research) {
      more.appendChild(el(hl, null, T.researchLabel));
      more.appendChild(el('p', 'rresearch', it.research));
    }
    more.appendChild(el('p', 'src', it.source));
    d.appendChild(more);
    li.appendChild(d);
    return li;
  }

  // ---- position: scroll to a section, and tell which one is in view
  let lock = null; // the scroll position of a jump we made: a scroll that stays there is not the viewer's
  const rootTop = () => root.getBoundingClientRect().top;
  function scrollTo(id, { focus = false } = {}) {
    const sec = secEls.get(id);
    if (!sec) return false;
    root.scrollTop += sec.getBoundingClientRect().top - rootTop() - 12;
    lock = root.scrollTop;
    if (focus) sec.querySelector('h2').focus({ preventScroll: true });
    return true;
  }
  function seen() {
    let id = null;
    const y = rootTop() + 110;
    for (const [k, sec] of secEls) { if (sec.getBoundingClientRect().top <= y) id = k; else break; }
    return id;
  }
  let queued = false;
  root.addEventListener('scroll', () => {
    if (lock != null && Math.abs(root.scrollTop - lock) < 3) return;
    lock = null;
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; if (!root.hidden) onSeen(seen()); });
  });
  return { has: (id) => secEls.has(id), scrollTo, seen, top: () => { root.scrollTop = 0; lock = 0; } };
}
