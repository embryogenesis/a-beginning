// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The HTML parts of the shell: panel (cards, words, legend, stories, what can
// be hard), factoid markers, ribbon, clock buttons. No scene logic here.

import { STANDINGS, STANDING_INFO, drawContour, drawStroke, blobPoints } from '../draw/hand.js';
import { PALETTE } from '../draw/paper.js';
import { makeRng } from '../draw/rng.js';
import { HARD_BY_ID } from '../data/hard.js';
import { FACTOIDS } from '../data/factoids.js';
import { VOICES_UI, FORCES_UI } from './text.js';
import { tr, trn, trx, langName } from '../i18n/i18n.js';
import { quoteView } from '../i18n/data.js';
import { voiceQuote } from './voices.js';

const $ = (id) => document.getElementById(id);

export function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

/** Append text with *italics* rendered, without innerHTML. */
export function rich(parent, text) {
  for (const part of String(text).split(/(\*[^*]+\*|`[^`]+`)/)) {
    if (!part) continue;
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) parent.appendChild(el('em', null, part.slice(1, -1)));
    else if (part.startsWith('`') && part.endsWith('`') && part.length > 2) parent.appendChild(el('code', null, part.slice(1, -1)));
    else parent.appendChild(document.createTextNode(part));
  }
  return parent;
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** A small canvas with a hand sample drawn on it. */
function sample(w, h, draw) {
  const c = document.createElement('canvas');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  c.width = Math.round(w * dpr);
  c.height = Math.round(h * dpr);
  c.style.width = w + 'px';
  c.style.height = h + 'px';
  const g = c.getContext('2d');
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.setAttribute('aria-hidden', 'true');
  draw(g);
  return c;
}

function standingSample(standing, w = 84, h = 22) {
  return sample(w, h, (g) => {
    const pts = [];
    for (let k = 0; k <= 8; k++) pts.push([6 + k * ((w - 12) / 8), h / 2 + Math.sin(k * 0.95) * 4.5]);
    drawStroke(g, makeRng(11), pts, { standing, scale: 1, tag: false });
  });
}

function blobSample(standing, w = 112, h = 46) {
  return sample(w, h, (g) => {
    const pts = blobPoints(makeRng(5), 32, h / 2, 24, 15, 0.1, 10);
    drawContour(g, makeRng(21), pts, { standing, scale: 1, wash: PALETTE.apricot, washAlpha: 0.3, tag: false });
    const w2 = [];
    for (let k = 0; k <= 5; k++) w2.push([66 + k * 8, h / 2 + 7 + Math.sin(k) * 5]);
    drawStroke(g, makeRng(8), w2, { standing, scale: 1, tag: false });
  });
}

/** The crayon mark that goes with everything that is a school's reading or a voice: a short stroke in the second hand. */
export function crayonMark(w = 26, h = 14) {
  const c = sample(w, h, (g) => {
    const pts = [];
    for (let k = 0; k <= 5; k++) pts.push([3 + k * ((w - 6) / 5), h / 2 + Math.sin(k * 1.1 + 0.5) * (h * 0.22)]);
    drawStroke(g, makeRng(31), pts, { standing: 'lineage', scale: 1, tag: false, crayon: PALETTE.layer, weight: 0.85 });
  });
  c.classList.add('cmark');
  return c;
}

/** The mark and the words "a school's reading", for lists and cards. */
export function schoolTag() {
  const s = el('span', 'school');
  s.appendChild(crayonMark());
  s.appendChild(el('span', null, VOICES_UI.schoolsReading));
  return s;
}

/** The small mark of a voice that is a sentence invented by us: a dotted outline round the word "invented". */
export function inventedBadge() {
  return el('span', 'vinv', VOICES_UI.inventedMark);
}

// ------------------------------------------------------------------- panel

export function makePanel() {
  const root = $('panel');
  let prevFocus = null;
  const api = {
    kind: null,
    id: null,
    isOpen: () => !root.hidden,
    /** build(body) fills the body. */
    show(kind, id, title, build, { focus = true } = {}) {
      if (root.hidden) prevFocus = document.activeElement;
      root.innerHTML = '';
      const close = el('button', 'close', '×');
      close.type = 'button';
      close.setAttribute('aria-label', tr('Close'));
      close.addEventListener('click', () => api.hide());
      const h = el('h2', null, title);
      h.id = 'panel-title';
      root.append(close, h);
      const body = el('div', 'body');
      root.appendChild(body);
      build(body);
      root.hidden = false;
      root.setAttribute('role', kind === 'words' ? 'region' : 'dialog');
      root.setAttribute('aria-labelledby', 'panel-title');
      api.kind = kind;
      api.id = id;
      document.querySelectorAll('#tools .link:not(.layer)').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      const tool = { words: 't-words', legend: 't-legend', stories: 't-stories', hard: 't-hard' }[kind];
      if (tool) $(tool).setAttribute('aria-expanded', 'true');
      // Safari does not focus a clicked button: the tool that opened the panel takes the focus back instead
      if (tool && (!prevFocus || prevFocus === document.body)) prevFocus = $(tool);
      if (focus) close.focus({ preventScroll: true });
      root.scrollTop = 0;
    },
    hide() {
      if (root.hidden) return;
      root.hidden = true;
      api.kind = null;
      api.id = null;
      document.querySelectorAll('#tools .link:not(.layer)').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      // a tool in the phone's menu is hidden again once the menu has closed: the focus goes to the menu's button
      const back = prevFocus && document.contains(prevFocus) ? (prevFocus.offsetParent === null && prevFocus.closest('#tools') ? document.getElementById('t-menu') : prevFocus) : null;
      if (back) back.focus({ preventScroll: true });
      prevFocus = null;
    },
    body: () => root.querySelector('.body'),
  };
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); api.hide(); }
  });
  return api;
}

// ------------------------------------------------------------------- cards

/** The "how we know" card of one drawn element. */
export function cardBody(body, e) {
  body.appendChild(rich(el('p'), e.what));
  const info = STANDING_INFO[e.standing];
  const st = el('div', 'stand');
  st.appendChild(standingSample(e.standing));
  st.appendChild(el('span', null, e.standingWords ?? info.name));
  body.appendChild(st);
  if (e.setting) {
    body.appendChild(el('h3', null, tr('Setting')));
    body.appendChild(rich(el('p'), e.setting));
  }
  body.appendChild(el('h3', null, tr('How we know')));
  body.appendChild(rich(el('p'), e.how));
  if (e.source) {
    body.appendChild(el('h3', null, tr('Source')));
    body.appendChild(rich(el('p', 'src'), e.source));
  }
}

export function factoidBody(body, f) {
  if (f.lineage) body.appendChild(schoolTag());
  if (f.corrects && f.story) {
    body.appendChild(el('h3', null, tr('A story you may have arrived with')));
    body.appendChild(rich(el('p'), f.story));
  }
  body.appendChild(el('h3', null, f.corrects ? tr('What was found') : f.lineage ? tr('What is said') : tr('A finding')));
  body.appendChild(rich(el('p'), f.display));
  body.appendChild(el('h3', null, tr('How we know')));
  body.appendChild(rich(el('p'), f.how));
  if (f.notKnown) {
    body.appendChild(el('h3', null, tr('Not known')));
    body.appendChild(rich(el('p'), f.notKnown));
  }
  if (f.source) body.appendChild(rich(el('p', 'src'), f.source));
}

function readingHead(text) {
  const p = el('p', 'reading-head');
  p.appendChild(crayonMark(20, 11));
  p.appendChild(document.createTextNode(text));
  return p;
}

export function hardBody(body, scene) {
  const ids = scene.hard ?? [];
  const list = ids.map((id) => HARD_BY_ID[id]).filter(Boolean);
  if (!list.length) body.appendChild(el('p', null, tr('Nothing is listed for this scene yet.')));
  // a long list is grouped under the stage it belongs to; a short one stays flat
  const stages = [...new Set(list.map((h) => h.stage).filter(Boolean))];
  const grouped = list.length > 4 && stages.length > 1;
  let last = null;
  for (const h of list) {
    if (grouped && h.stage !== last) { body.appendChild(el('h3', 'stage', h.stage)); last = h.stage; }
    const d = el('div', 'hard-item');
    if (h.lineage) d.appendChild(schoolTag());
    d.appendChild(el('b', null, cap(h.name)));
    d.appendChild(rich(el('p'), h.what));
    if (h.reading) {
      d.appendChild(readingHead(h.lineage ? tr('A school’s reading, not a finding about the child') : tr('What some writers of prenatal psychology say; their reading, not a finding about the child')));
      d.appendChild(rich(el('p', 'reading'), h.reading));
    } else if (h.lineage) {
      d.appendChild(readingHead(tr('This is a school’s reading, not a finding about the child')));
    }
    if (h.source) d.appendChild(rich(el('p', 'src'), h.source));
    body.appendChild(d);
  }
}

/** The title of the legend panel: counts the hands. */
export const legendTitle = () => (STANDINGS.length === 7 ? tr('The seven hands') : trn(STANDINGS.length, 'The {n} hand', 'The {n} hands'));

export function legendBody(body, onOpening) {
  body.appendChild(el('p', null, tr('The line says how well a thing is known. Color belongs to the picture and says nothing about it. Nothing is drawn as if it were better known than the weakest thing it shows.')));
  const ul = el('ul');
  for (const st of STANDINGS) {
    const li = el('li', 'row');
    li.appendChild(blobSample(st));
    const d = el('div');
    d.appendChild(el('b', null, STANDING_INFO[st].name));
    d.appendChild(el('br'));
    d.appendChild(document.createTextNode(STANDING_INFO[st].manner));
    li.appendChild(d);
    ul.appendChild(li);
  }
  body.appendChild(ul);
  const b = el('button', 'btn', tr('Read the opening note again'));
  b.type = 'button';
  b.style.marginTop = '8px';
  b.addEventListener('click', onOpening);
  body.appendChild(b);
}

export function storiesBody(body, shownIds, onOpen, here = false) {
  body.appendChild(el('p', 'note', here ? tr('What this scene has to say, in the order it came up.') : tr('Everything that has come up so far, in the order of the journey.')));
  const ids = FACTOIDS.filter((f) => shownIds.has(f.id));
  if (!ids.length) body.appendChild(el('p', null, tr('Nothing yet. A small dot appears at the top left when the scene has something to say.')));
  const list = el('div', 'elist');
  for (const f of ids) {
    const b = el('button', 'btn');
    if (f.lineage) b.appendChild(schoolTag());
    b.appendChild(document.createTextNode(f.display.length > 96 ? f.display.slice(0, 94).trimEnd() + '…' : f.display));
    b.type = 'button';
    b.addEventListener('click', () => onOpen(f));
    list.appendChild(b);
  }
  body.appendChild(list);
}

export function wordsBody(body, text, elements, onCard, voiceText = '') {
  const p = el('p', 'words-text', text);
  body.appendChild(p);
  const vp = el('p', 'words-voice');
  vp.hidden = !voiceText;
  if (voiceText) { vp.appendChild(crayonMark(20, 11)); vp.appendChild(document.createTextNode(voiceText)); }
  body.appendChild(vp);
  if (elements.length) {
    body.appendChild(el('h3', null, tr('Things here you can ask about')));
    const list = el('div', 'elist');
    for (const e of elements) {
      const b = el('button', 'btn', e.label);
      b.type = 'button';
      b.addEventListener('click', () => onCard(e));
      list.appendChild(b);
    }
    body.appendChild(list);
  }
  return { p, vp };
}

/** The words that stand for the voice on show, marked as a voice (for "In words"); an invented one says so first. */
export function voiceWords(v) {
  if (!v) return '';
  const q = voiceQuote(v);
  if (v.invented) return tr('A voice, shown beside the picture, invented by us, not a quotation. {text} {who}. Not a finding about the child.', { text: q.text, who: cap(v.speakerWords) });
  return q.note
    ? tr('A voice, shown beside the picture, said by {who} (words as the source gives them, not a finding about the child): {text} ({note})', { who: v.speakerWords, text: q.text, note: q.note })
    : tr('A voice, shown beside the picture, said by {who} (words as the source gives them, not a finding about the child): {text}', { who: v.speakerWords, text: q.text });
}

// ------------------------------------------------------------ the voices

const shownText = (v) => voiceQuote(v).text;

/** What these voices are (the note that opens only from "About these" or the layer's panel; never by itself). */
export function layerNoteBody(body, { onAll, onOff }) {
  for (const t of VOICES_UI.note) body.appendChild(el('p', null, t));
  const row = el('div', 'vpanel-row');
  const a = el('button', 'btn', VOICES_UI.all);
  a.type = 'button';
  a.addEventListener('click', onAll);
  const o = el('button', 'btn', VOICES_UI.offButton);
  o.type = 'button';
  o.addEventListener('click', onOff);
  row.append(a, o);
  body.appendChild(row);
}

/** The card of one voice: the whole statement, the original if translated, who speaks, the setting, who placed it, the source.
 *  An invented one says so at the top, shows the passage it rests on ("What the source tells:", with its English gloss if there is one,
 *  otherwise the original marked as German) and then the same lines. */
export function voiceCardBody(body, v) {
  const tag = el('p', 'vstanding');
  if (v.invented) tag.appendChild(inventedBadge()); else tag.appendChild(crayonMark(26, 14));
  tag.appendChild(document.createTextNode(v.invented ? VOICES_UI.cardStandingInvented : VOICES_UI.cardStanding));
  body.appendChild(tag);
  const vq = voiceQuote(v);
  const q = el('blockquote', v.invented ? 'vquote invented' : 'vquote', vq.text);
  body.appendChild(q);
  originalAfter(body, vq);
  if (v.invented) {
    body.appendChild(el('h3', null, VOICES_UI.whatSourceTells));
    const bv = quoteView(v.basis, v.basisLang ?? 'en', v.basisTr ?? null, null);
    const bq = el('blockquote', 'vbasis', bv.text);
    bq.lang = bv.note ? document.documentElement.lang : bv.lang;
    body.appendChild(bq);
    originalAfter(body, bv);
  }
  body.appendChild(el('h3', null, tr('Who speaks')));
  body.appendChild(el('p', null, cap(v.speakerWords)));
  body.appendChild(el('h3', null, trx('voice', 'About'))); // what the voice speaks of, not the About box
  body.appendChild(el('p', null, cap(v.moment)));
  if (v.setting) {
    body.appendChild(el('h3', null, tr('Setting')));
    body.appendChild(rich(el('p'), v.setting));
  }
  if (v.assignedBy) {
    body.appendChild(el('h3', null, tr('Who placed it at this stage')));
    body.appendChild(rich(el('p'), v.assignedBy));
  }
  body.appendChild(el('h3', null, v.invented ? tr('Where the passage is from') : tr('Where it is from')));
  body.appendChild(el('p', null, v.who));
  body.appendChild(rich(el('p', 'src'), v.source));
}

/**
 * Under a quotation shown in translation: the note that says so and the original, in its own language (decision 11: the
 * original one step away). Nothing when the quotation is shown as the source has it.
 */
export function originalAfter(body, qv) {
  if (!qv.note) return;
  body.appendChild(el('p', 'note', qv.note));
  body.appendChild(el('h3', null, tr('Original, in {language}', { language: langName(qv.lang) })));
  const o = el('p', 'vorig', qv.original);
  o.lang = qv.lang;
  body.appendChild(o);
}

/** "All voices here": the scene's statements grouped by moment, each openable. */
export function voicesBody(body, { list, thin, currentId, onOpen, onNote, onOff }) {
  if (!list.length) body.appendChild(el('p', null, VOICES_UI.noneHere));
  else body.appendChild(el('p', 'note', trn(list.length, 'One statement is held for this scene, grouped by what they speak of.', '{n} statements are held for this scene, grouped by what they speak of.')));
  if (thin) body.appendChild(el('p', 'vthin', thin));
  let last = null;
  let box = null;
  for (const v of list) {
    if (v.moment !== last) {
      body.appendChild(el('h3', 'stage', cap(v.moment)));
      box = el('div', 'elist');
      body.appendChild(box);
      last = v.moment;
    }
    const b = el('button', 'btn vitem');
    b.type = 'button';
    if (v.id === currentId) b.setAttribute('aria-current', 'true');
    const t = shownText(v);
    if (v.invented) b.appendChild(inventedBadge());
    b.appendChild(document.createTextNode(t.length > 100 ? t.slice(0, 98).trimEnd() + '…' : t));
    b.appendChild(el('span', 'vwho', cap(v.speakerWords)));
    b.addEventListener('click', () => onOpen(v));
    box.appendChild(b);
  }
  const row = el('div', 'vpanel-row');
  const a = el('button', 'btn', VOICES_UI.noteTitle);
  a.type = 'button';
  a.addEventListener('click', onNote);
  const o = el('button', 'btn', VOICES_UI.offButton);
  o.type = 'button';
  o.addEventListener('click', onOff);
  row.append(a, o);
  body.appendChild(row);
}

// ------------------------------------------------------------ ribbon/clock

/**
 * The journey ribbon. Wide screens: one chip per chapter (number and short name; narrower screens
 * show the name only on the current chapter), and under it the scenes of the current chapter when
 * it has more than one. Phones: [previous] [current chapter, opens the list] [next] and the same
 * scene chips. The list names every chapter, with the scenes of the current one inside it.
 * `extra` ({id, short, title, label}) is a place after the last chapter that has no number ("Reflection"): a chip set apart
 * by a small gap, a row in the list, one step on from the last chapter in the phone form; mark(extra.id) makes it current.
 * Returns {mark(sceneId)}.
 */
export function buildRibbon(container, { chapters, scenes, built, onJump, extra = null }) {
  container.innerHTML = '';
  const first = (c) => c.scenes[0];
  const chips = el('div', 'chips');
  const chipOf = new Map();
  chapters.forEach((c) => {
    const b = el('button', 'chip chap' + (built(c) ? '' : ' unbuilt'));
    b.type = 'button';
    b.dataset.chapter = String(c.n);
    b.appendChild(el('span', 'n', String(c.n)));
    b.appendChild(document.createTextNode(' ')); // the name is what the chip shows, "0 Before"; the full title is its description
    b.appendChild(el('span', 'nm', c.short));
    b.title = built(c) ? c.title : tr('{title} — not built yet', { title: c.title });
    b.addEventListener('click', () => onJump(first(c)));
    chips.appendChild(b);
    chipOf.set(c.n, b);
  });
  if (extra) {
    const b = el('button', 'chip chap refl');
    b.type = 'button';
    b.dataset.chapter = extra.id;
    b.appendChild(el('span', 'nm', extra.short));
    b.setAttribute('aria-label', extra.label);
    b.title = extra.title;
    b.addEventListener('click', () => onJump(extra.id));
    chips.appendChild(b);
  }
  // the scenes of the current chapter
  const inner = el('div', 'scene-chips');
  inner.setAttribute('role', 'group');
  // phone form
  const compact = el('div', 'compact');
  const prev = el('button', 'chip arrow', '‹');
  const next = el('button', 'chip arrow', '›');
  const cur = el('button', 'chip cur');
  for (const b of [prev, next, cur]) b.type = 'button';
  prev.setAttribute('aria-label', tr('Previous chapter'));
  next.setAttribute('aria-label', tr('Next chapter'));
  cur.setAttribute('aria-expanded', 'false');
  cur.setAttribute('aria-haspopup', 'true');
  compact.append(prev, cur, next);
  const list = el('div', 'chapter-list');
  list.hidden = true;
  list.id = 'chapter-list';
  cur.setAttribute('aria-controls', 'chapter-list');
  container.append(chips, compact, inner, list);

  let curId = null;
  const setList = (open) => {
    list.hidden = !open;
    cur.setAttribute('aria-expanded', String(open));
    if (open) { const on = list.querySelector('[aria-current]'); if (on) on.scrollIntoView({ block: 'nearest' }); } // opens at the current chapter
  };
  cur.addEventListener('click', () => setList(list.hidden));
  const go = (id) => { setList(false); onJump(id); };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !list.hidden) { e.preventDefault(); setList(false); cur.focus(); } }); // used: the shell's Escape opens nothing else
  document.addEventListener('pointerdown', (e) => { if (!list.hidden && !container.contains(e.target)) setList(false); });

  function mark(sceneId) {
    curId = sceneId;
    const onExtra = !!extra && sceneId === extra.id;
    const ci = onExtra ? chapters.length : chapters.findIndex((c) => c.scenes.includes(sceneId));
    const c = chapters[ci] ?? null;
    const key = onExtra ? extra.id : c ? String(c.n) : '';
    chips.querySelectorAll('.chip').forEach((b) => {
      if (key && b.dataset.chapter === key) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    chips.dataset.current = key;
    // scenes inside the chapter
    inner.innerHTML = '';
    inner.hidden = !c || c.scenes.length < 2;
    if (c && c.scenes.length > 1) {
      inner.appendChild(el('span', 'lab', tr('In this chapter')));
      c.scenes.forEach((id, k) => {
        const s = scenes(id);
        const b = el('button', 'chip scene' + (s.built ? '' : ' unbuilt'), s.short ?? s.title);
        b.type = 'button';
        b.dataset.scene = id;
        b.setAttribute('aria-label', s.built ? tr('Scene {k} of {n}: {title}', { k: k + 1, n: c.scenes.length, title: s.title }) : tr('Scene {k} of {n}: {title} (not built yet)', { k: k + 1, n: c.scenes.length, title: s.title }));
        b.title = s.title;
        if (id === sceneId) b.setAttribute('aria-current', 'step');
        b.addEventListener('click', () => go(id));
        inner.appendChild(b);
      });
    }
    // phone form
    cur.textContent = onExtra ? extra.title : c ? `${c.n} · ${c.title}` : '';
    cur.title = onExtra ? extra.title : c ? c.title : '';
    const last = chapters.length - 1 + (extra ? 1 : 0); // the place of the last stop: the extra one when there is one
    prev.disabled = ci <= 0;
    next.disabled = ci < 0 || ci >= last;
    prev.onclick = () => { if (ci > 0) go(first(chapters[ci - 1])); };
    next.onclick = () => { if (ci < chapters.length - 1) go(first(chapters[ci + 1])); else if (extra && ci === chapters.length - 1) go(extra.id); };
    // the openable list
    list.innerHTML = '';
    chapters.forEach((ch) => {
      const row = el('button', 'row' + (built(ch) ? '' : ' unbuilt') + (c && ch.n === c.n ? ' on' : ''));
      row.type = 'button';
      row.dataset.chapter = String(ch.n);
      row.appendChild(el('span', 'n', String(ch.n)));
      row.appendChild(document.createTextNode(' ')); // read "0 Before", not "0Before" (a flex row draws no space for it)
      row.appendChild(el('span', 'nm', built(ch) ? ch.title : tr('{title} (not built yet)', { title: ch.title })));
      if (c && ch.n === c.n) row.setAttribute('aria-current', 'step');
      row.addEventListener('click', () => go(first(ch)));
      list.appendChild(row);
      if (c && ch.n === c.n && ch.scenes.length > 1) {
        ch.scenes.forEach((id) => {
          const s = scenes(id);
          const sb = el('button', 'row sub' + (id === sceneId ? ' on' : ''), s.title);
          sb.type = 'button';
          sb.dataset.scene = id;
          if (id === sceneId) sb.setAttribute('aria-current', 'step');
          sb.addEventListener('click', () => go(id));
          list.appendChild(sb);
        });
      }
    });
    if (extra) {
      const row = el('button', 'row refl' + (onExtra ? ' on' : ''));
      row.type = 'button';
      row.dataset.chapter = extra.id;
      row.appendChild(el('span', 'n'));
      row.appendChild(el('span', 'nm', extra.title));
      if (onExtra) row.setAttribute('aria-current', 'step');
      row.addEventListener('click', () => go(extra.id));
      list.appendChild(row);
    }
  }
  return {
    mark, closeList: () => setList(false), get current() { return curId; },
    // the keyboard (src/shell/app.js): one chapter back or on, as the arrows of the compact form; the list, where it is shown
    step: (dir) => { const b = dir < 0 ? prev : next; if (!b.disabled) b.onclick(); },
    toggleList: () => { if (cur.offsetParent !== null) { setList(list.hidden); if (!list.hidden) cur.focus(); } },
  };
}

export function buildClock(container, scene, current, onPick) {
  container.innerHTML = '';
  for (const c of scene.clocks) {
    const b = el('button', 'btn', c.label);
    b.type = 'button';
    b.dataset.clock = c.id;
    b.setAttribute('aria-pressed', String(c.id === current));
    b.addEventListener('click', () => onPick(c.id));
    container.appendChild(b);
  }
}

/**
 * The one quiet marker at the edge: it appears when a story or finding becomes available in the scene and opens a
 * short list of those available here. No counts, no badges. Returns {show(), dim(bool)}.
 */
export function makeMarker(container, onOpen) {
  container.innerHTML = '';
  const b = el('button', 'marker');
  b.type = 'button';
  b.hidden = true;
  b.setAttribute('aria-label', tr('Something worth knowing here. Open the list.'));
  b.appendChild(el('i', null, '·'));
  b.addEventListener('click', onOpen);
  container.appendChild(b);
  return {
    el: b,
    reset() { b.hidden = true; b.classList.remove('read'); },
    show() { b.hidden = false; },
    dim(on) { b.classList.toggle('read', !!on); },
  };
}

// ------------------------------------------------------------ the layer of forces

/** What these arrows are (the note that opens only from its button in the line under the hint). */
export function forcesNoteBody(body, { onOff }) {
  for (const t of FORCES_UI.note) body.appendChild(el('p', null, t));
  const row = el('div', 'vpanel-row');
  const o = el('button', 'btn', FORCES_UI.offButton);
  o.type = 'button';
  o.addEventListener('click', onOff);
  row.appendChild(o);
  body.appendChild(row);
}

/** The card of one arrow: its name, what he reads there, the crayon line's standing, the setting, how well this placement is attested,
 *  his words, where present-day embryology stands (only where the data has it), the source. */
export function forceCardBody(body, f) {
  const A = FORCES_UI.by[f.by] || null; // the second author's own wording where the mark is his; Blechschmidt's marks keep the first
  body.appendChild(el('p', null, f.says));
  if (f.limits) body.appendChild(el('p', null, f.limits));
  if (f.directed === false) body.appendChild(el('p', null, FORCES_UI.noDirection));
  if (f.approximate) body.appendChild(el('p', null, FORCES_UI.notDrawn));
  const tag = el('p', 'vstanding');
  tag.appendChild(crayonMark(26, 14));
  tag.appendChild(document.createTextNode(FORCES_UI.cardStanding));
  body.appendChild(tag);
  body.appendChild(el('h3', null, tr('Setting')));
  body.appendChild(el('p', null, A ? A.setting : FORCES_UI.setting));
  body.appendChild(el('h3', null, tr('How we know')));
  body.appendChild(el('p', null, f.directed === false && f.attested === 'figure' ? FORCES_UI.attestedLineFigure : (A ? A.attested : FORCES_UI.attested)[f.attested]));
  body.appendChild(el('h3', null, FORCES_UI.hisWords));
  f.words.forEach((w, i) => {
    const qv = quoteView(w, f.lang ?? 'en', f.wordsTr?.[i] ?? null, null);
    const bq = el('blockquote', 'vquote', qv.text);
    body.appendChild(bq);
    originalAfter(body, qv);
  });
  if (f.today) {
    body.appendChild(el('h3', null, FORCES_UI.today));
    body.appendChild(el('p', null, f.today));
  }
  body.appendChild(el('h3', null, tr('Source')));
  body.appendChild(el('p', 'src', f.source));
}
