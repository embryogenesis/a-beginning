// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The shell: arrival, the dialog before the journey, and the
// scene frame (canvas, clock, rungs, pause, words, cards, factoids,
// what can be hard, thresholds, ribbon). Scenes know nothing of any of it;
// they get `env` (DEVELOPMENT.md, "Writing a scene").

import { readParams } from './params.js';
import { View } from './view.js';
import * as ui from './ui.js';
import { DIALOG, ARRIVAL, ABOUT_UI, VOICES_UI, CENTRE_UI, FORCES_UI, REFLECTION_UI } from './text.js';
import { buildReflection } from './reflection.js';
import { loadData } from '../i18n/data.js';
import { forceElements, forcesOnShow } from '../draw/forces.js';
import { MEDITATION } from '../data/meditation.js';
import { createHand, CRAYON_FONT } from '../draw/hand.js';
import { PALETTE } from '../draw/paper.js';
import { makeRng, hashStr } from '../draw/rng.js';
import { getScene, nextScene, sceneInfo, isScene, loadScene, loadAllScenes, CHAPTERS, chapterBuilt, chapterOf, REFLECTION_PAGE } from '../scenes/index.js';
import { ANCHOR_KEYS, chapterAtLocation, parseAnchor, addressOf, keptSearch, reflectionAtLocation, sectionOfHash } from './address.js';
import { fitTop } from './topfit.js';
import { createRenderer } from './draw.js';
import { createAddressBar } from './address-bar.js';
import { createSheet } from './modals.js';
import { layoutStrip, drawStrip, stripValue, stripReadout } from './strip.js';
import { ageWords, sizeWords, sizeStrip, bandLines } from './meta.js';
import { FACTOID_BY_ID } from '../data/factoids.js';
import { voicesForScene, VOICE_BY_ID, VOICE_THIN, loadVoices } from './voice-data.js';
import { orderVoices, fitText, shownText, voiceQuote, SIZES } from './voices.js';
import { tr, trx, onBeforeLangSwitch, consumeLangSwitch, translateDom, LANG } from '../i18n/i18n.js';
import { mountLangPickers } from '../i18n/picker.js';
const V_NOTCH = { w: 30, h: 27 }; // the corner of the voices' box that the small cross takes (24 px and a little air): the statement wraps round it

const $ = (id) => document.getElementById(id);
const STEP = 1 / 30; // fixed step for the address-bar fast-forward
const BOIL = 1.2; // seconds between re-seeds of the line ("a few per breath")
const BREATH = 4.5; // seconds
const HOLD_MS = 500;

export async function start() {
  const P = readParams();
  const canvas = $('stage');
  const ctx = canvas.getContext('2d');
  const reduced = P.reduced || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (reduced || P.still) document.body.classList.add('reduced'); // no CSS animation either

  // ------------------------------------------------------------- state
  const S = {
    mode: 'arrival', // 'arrival' | 'scene' | 'reflection' (the page "Reflection": HTML, no scene; S.scene and S.inst are null)
    scene: null,
    inst: null,
    t: 0, // scene wall seconds (not counting pause)
    boilTime: 0,
    paused: reduced,
    modal: false, // the dialog is open: nothing advances
    avail: new Set(), // factoids available in this scene
    collected: new Set(), // this session: everything that has announced itself
    opened: new Set(), // this session: factoids actually opened (they never announce themselves again)
    thresholdShown: false,
    taps: [],
    clockId: 'real',
    hintUntil: 0,
    sceneHint: '', // the scene's own hint, shown again on Pause (flashHint)
    holdAt: null, // a hold under way on something that answers it: {x, y, born, ms}, for its ring (draw.js)
    conv: 'pf', // how age is counted first: 'pf' since conception, 'ga' since the last period
    metaOpen: window.innerWidth >= 700, // the age and size block: open (desktop) or one line (phone); from chapter 8 to 12 one line by default (metaDefault); the viewer's choice
    metaSet: false, // the viewer has opened or folded the block by hand: that choice then holds for the session, in every chapter
    snapFree: true, // the next layout puts the free area in place at once (no glide)
    strip: null, // the time strip a scene drew this frame: {spec, L}
    layer: window.innerWidth >= 1000, // the layer of voices: on by default where the margin is a column at the left (the wide layout), off on a phone or narrow window; decided once when the page opens; the viewer's switch wins for the session
    layerSet: false, // the viewer (or an address that names it) has set the layer: the address then carries it, on or off
    forces: true, // the layer of forces: on by default wherever a scene has arrows, on every screen; the viewer's switch wins for the session
    forcesSet: false, // the viewer (or an address that names it) has set the layer of forces: the address then carries it, on or off
    fItems: [], // the arrows drawn in the last frame
    vWall: 0, // wall seconds, paused or not: the voices' own clock
    v: { list: [], i: 0, moment: null, changedAt: -1e9, fade: 1, fadeRate: 0.4, geom: null, cache: null }, // the voice on show
    touched: false, // the viewer has changed something by hand in this scene (clock, zoom, strip, drag, action): the address then carries the scene's own state
  };
  // the address bar (DEVELOPMENT.md, "The address bar"): the pretty form is written only when the page was not opened with ?scene=
  const A = { pretty: false, ready: false, busy: false, last: '', at: 0, search: '' };
  const view = new View();
  const panel = ui.makePanel();
  const hasForces = () => !!(S.mode === 'scene' && S.inst && S.inst.forces);
  const addr = createAddressBar({ S, A, view, hasForces });
  const marker = ui.makeMarker($('markers'), () => (panel.kind === 'stories' && panel.id === 'here' ? panel.hide() : openHere()));
  const insets = { top: 0, bottom: 0, left: 0, right: 0 }; // free area, CSS px (env.insets)
  let screenMode = false;
  let W = 0, H = 0, dpr = 1;

  const env = {
    width: 0, height: 0, dpr: 1,
    t: 0, rate: 1, clock: { id: 'real', label: '', rate: 1, sentence: '' },
    seed: P.seed, rng: makeRng(P.seed), boil: 0, breath: 0.5,
    reduced, still: P.still, paused: S.paused,
    view: { x: 0, y: 0, span: 1000, scale: 1, cx: 0, cy: 0, rungIndex: 0, settled: true, spanUm: null },
    palette: PALETTE,
    hand: null,
    insets,
    free: { x0: 0, y0: 0, x1: 0, y1: 0, w: 0, h: 0, cx: 0, cy: 0 }, // the area guaranteed clear for the picture, CSS px (screen space)
    regions: { // everything else the shell puts over the screen, each in its own place (CSS px; DEVELOPMENT.md, "The regions")
      top: { y0: 0, y1: 0 }, row: { x0: 0, x1: 0, y0: 0, y1: 0 }, meta: null,
      strip: { x0: 0, x1: 0, y0: 0, y1: 0, line: 0 }, band: { x0: 0, x1: 0, y0: 0, y1: 0 },
      goOn: { x0: 0, x1: 0, y0: 0, y1: 0 }, controls: { y0: 0, y1: 0 },
      voices: null, // the margin of the voices layer when it is on: {x0, x1, y0, y1, mode: 'col' | 'row'}; null when off
    },
    toWorld: null, toScreen: null, screen: null, strip: null,
  };
  env.hand = createHand(ctx, () => ({ seed: env.seed, boil: env.boil, scale: screenMode ? 1 : env.view.scale }), { memo: !P.nomemo });
  // a frozen picture (still, reduced motion) is drawn once on a change: nothing stands long enough for a kept picture to pay, and the
  // resting picture is then the very one the direct drawing makes (a kept picture differs from it by up to 3 levels in the glyph edges)
  if ((P.still && !P.memo) || reduced) env.hand.memo = false; // ?memo=1 keeps it on in a frozen picture: tools/golden.mjs --memo
  // helpers so that scenes never read the DOM: screen <-> world, and a screen-space drawing block
  env.toWorld = (sx, sy) => { const v = env.view; return [(sx - v.cx) / v.scale + v.x, (sy - v.cy) / v.scale + v.y]; };
  env.toScreen = (x, y) => { const v = env.view; return [v.cx + (x - v.x) * v.scale, v.cy + (y - v.y) * v.scale]; };
  /** env.screen((g, free) => { env.hand.label('text', free.x0 + 12, free.y1 - 10) }): draws in CSS pixels, the hand at scale 1. */
  env.screen = (fn) => {
    if (screenMode) return fn(ctx, env.free);
    screenMode = true;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    try { return fn(ctx, env.free); } finally { ctx.restore(); screenMode = false; }
  };

  /** env.strip({from, to, value, ticks, unitLabel, standing, onChange, ...}): the shared time strip (DEVELOPMENT.md, "Writing a scene"). */
  env.strip = (spec) => {
    const L = layoutStrip(spec, env.free, env.regions);
    S.strip = { spec, L };
    env.screen((g) => drawStrip(env.hand, spec, L, PALETTE));
    return { x0: L.x0, x1: L.x1, y: L.y, xOf: (v) => L.x0 + ((L.x1 - L.x0) * (v - spec.from)) / (spec.to - spec.from) };
  };

  // ------------------------------------------------------------ layout
  // The regions (DEVELOPMENT.md, "The regions"). From the bottom: the controls, the "Go on" box (only once the scene is
  // done), the band line (scenes that have one), the scene's own time strip (scenes that declare `stripRows`),
  // and above them the free area. At the top: the header, then one row (the hint, the marker, the age line) and,
  // on a phone, a second row for the hint. The age and size block, open, is a column at the right on a wide screen.
  const markDirty = () => renderer.markDirty(); // (the renderer is made below, with the draw code; layout() runs only after it)
  const STRIP_ROW = 74;
  let freeTarget = { x0: 0, y0: 0, x1: 0, y1: 0 };
  function layout() {
    markDirty(); // a layout is a change of what the picture is drawn into (size, regions, language, panels)
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = window.innerWidth;
    H = window.innerHeight;
    // resizing clears the canvas: only when the size really changed
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    env.width = W; env.height = H; env.dpr = dpr;
    const r = (e) => e.getBoundingClientRect();
    const R = env.regions;
    const inScene = !$('frame').hidden;
    placeAbout();
    if (inScene) fitTop($('frame'), $('ribbon').querySelector('.chips'), $('tools'));
    if (inScene) {
      insets.top = Math.max(0, r($('top')).bottom - 4);
      insets.bottom = S.mode === 'reflection' ? 0 : Math.max(0, H - r($('controls')).top - 4); // the controls are hidden on the page "Reflection"
      document.documentElement.style.setProperty('--rtop', Math.round(r($('top')).bottom) + 'px');
    } else if (!$('arrival').hidden) {
      insets.top = r(document.querySelector('#arrival .lede')).bottom + 4;
      insets.bottom = Math.max(0, H - r(document.querySelector('#arrival .caption')).top + 4);
    }
    const phone = W < 700;
    const sceneOn = inScene && S.mode === 'scene' && S.scene;
    const hasMeta = sceneOn && !$('meta').hidden;
    const hasHint = sceneOn && !!$('hint').textContent;
    // the top: one row (desktop) or an age row and a hint row (phone)
    // (the hint's own height counts: a longer language may need a line more; the hint is observed, so a change lays out again)
    const hintNeed = hasHint ? $('hint').offsetHeight : 0;
    const rowH = !sceneOn ? 0 : phone ? (hasMeta ? 30 : 0) : Math.max(32, hintNeed + 4);
    const hintH = !sceneOn ? 0 : phone ? (hasHint ? Math.max(36, hintNeed + 2) : 0) : 0;
    let right = W - insets.right;
    let metaRect = null;
    if (hasMeta) {
      const m = r($('meta'));
      metaRect = { x0: m.left, x1: m.right, y0: m.top, y1: m.bottom };
      if (!phone && S.metaOpen) right = Math.min(right, m.left - 10); // open on a wide screen: a column the picture keeps out of
    }
    R.top = { y0: 0, y1: insets.top };
    R.meta = metaRect;
    R.row = { x0: insets.left, x1: W - insets.right, y0: insets.top, y1: insets.top + rowH + hintH };
    // the bottom stack, from the controls upward
    const cTop = H - insets.bottom;
    R.controls = { y0: cTop, y1: H };
    const thr = $('threshold');
    const goOnH = sceneOn && !thr.hidden ? Math.round(r(thr).height) + 8 : 0;
    const goY0 = cTop - (goOnH ? goOnH + 8 : 0);
    R.goOn = { x0: insets.left, x1: W - insets.right, y0: goY0, y1: cTop - (goOnH ? 8 : 0) };
    const hasBand = sceneOn && !!(S.inst && S.inst.band);
    let bandH = 0;
    if (hasBand) {
      let bnd = null;
      try { bnd = S.inst.band(env); } catch (e) { /* the scene's own error shows when it draws */ }
      const bl = bnd && bnd.text ? bandLines(bnd.text, W) : { size: phone ? 12.5 : 14, lines: [] };
      S.bandLines = Math.max(S.bandLines || 1, bl.lines.length, 1); // held for the scene, so that the picture does not jump
      bandH = S.bandLines * (bl.size + 5) + 14;
    }
    const bandY0 = goY0 - bandH;
    R.band = { x0: insets.left, x1: W - insets.right, y0: bandY0, y1: goY0 };
    const rows = sceneOn ? (typeof S.scene.stripRows === 'function' ? S.scene.stripRows(W, H) : S.scene.stripRows ?? 0) : 0;
    const stripH = Math.round(rows * STRIP_ROW);
    const stripY0 = bandY0 - stripH;
    R.strip = { x0: insets.left, x1: W - insets.right, y0: stripY0, y1: bandY0, line: stripH ? stripY0 + 46 : stripY0 - 30 };
    fitClockSentence();
    // an open panel (In words, a card, a list): on a wide screen a column at the right, under the age block and above the
    // strip, which the picture keeps out of (it glides aside, as for the voices' margin); on a phone it hangs from the top
    // bar down to the strip, which stays in sight. Its place is set here, in CSS variables (style.css, #panel)
    const pnl = $('panel');
    if (sceneOn) {
      const wideP = !phone && W >= 1000;
      const pTop = wideP ? Math.round(Math.max(insets.top + 6, metaRect ? metaRect.y1 + 8 : 0)) : Math.round(insets.top + 4);
      const pMax = Math.round(Math.max(phone ? 220 : 260, stripY0 - pTop - 8));
      pnl.style.setProperty('--panel-top', pTop + 'px');
      pnl.style.setProperty('--panel-max', pMax + 'px');
      if (wideP && !pnl.hidden) right = Math.min(right, W - 12 - Math.min(410, W - 24) - 14);
    }
    freeTarget = sceneOn
      ? { x0: insets.left, y0: insets.top + rowH + hintH, x1: right, y1: stripY0 - 4 }
      : { x0: insets.left, y0: insets.top, x1: W - insets.right, y1: H - insets.bottom };
    // the margin of the voices: a column at the left (wide screens) or a row above the strip (phones, narrow windows),
    // taken out of the free area so that a voice never touches the drawing
    // the layer of forces: one line under the hint (a row of its own, taken out of the free area)
    const fOn = sceneOn && S.forces && !!(S.inst && S.inst.forces);
    const fl = $('forces-line');
    if (fl.hidden === fOn) fl.hidden = !fOn;
    if (fOn) {
      fl.style.left = (phone ? 8 : 48) + 'px';
      fl.style.top = freeTarget.y0 + 2 + 'px';
      fl.style.maxWidth = Math.max(160, right - (phone ? 8 : 48) - 8) + 'px';
      // as tall as its words need (three lines on a phone in English, more in a longer language), never less than the old row
      const fh = Math.max(phone ? 34 : 22, fl.offsetHeight + 4);
      freeTarget.y0 += fh;
    }
    let vRect = null;
    if (sceneOn && S.layer) {
      if (W >= 1000) {
        const mw = Math.round(Math.max(220, Math.min(268, W * 0.2)));
        vRect = { x0: insets.left + 10, x1: insets.left + 10 + mw, y0: freeTarget.y0 + 2, y1: freeTarget.y1 - 2, mode: 'col' };
        freeTarget.x0 = vRect.x1 + 26;
      } else {
        // as tall as this voice needs (the statement in at most two or three lines, the words under it, one row of buttons)
        const cap = phone ? 114 : 126, btnH = phone ? 34 : 38, gap = 6;
        const metaH = Math.max(14, $('voice-meta').offsetHeight || 28);
        const cv = currentVoice();
        const textMax = Math.max(24, cap - metaH - btnH - 2 * gap);
        const fit = cv ? fitText(shownText(cv), W - insets.left - insets.right - 24, textMax, SIZES.row, 1.18, V_NOTCH) : null;
        const mh = Math.min(cap, (fit ? Math.ceil(fit.lines.length * fit.lh + 6) : 20) + metaH + btnH + 2 * gap);
        vRect = { x0: insets.left + 10, x1: W - insets.right - 10, y0: freeTarget.y1 - mh - 2, y1: freeTarget.y1 - 2, mode: 'row' };
        freeTarget.y1 = vRect.y0 - 6;
      }
    }
    R.voices = vRect;
    $('voices').hidden = !vRect;
    if (S.snapFree || env.still || reduced || seeking) { applyFree(1); S.snapFree = false; }
    placeVoices();
    const fr = $('frame').style;
    for (const [k, v] of Object.entries({ '--top': insets.top, '--bottom': insets.bottom, '--rowh': rowH, '--hint-top': insets.top + (phone ? rowH : 2) })) {
      fr.setProperty(k, v + 'px');
      document.documentElement.style.setProperty(k, v + 'px');
    }
    // the hint sits between the marker and the age line; on a phone it has a row of its own
    const hint = $('hint').style;
    if (phone) { hint.left = hasMeta ? '8px' : '44px'; hint.right = '8px'; }
    else { hint.left = '48px'; hint.right = (hasMeta ? Math.max(48, W - metaRect.x0 + 8) : 48) + 'px'; }
  }
  /** Move the free area toward its target (k = 1: at once). Scenes read env.free every frame, so a change glides. */
  function applyFree(k) {
    const f = env.free, t = freeTarget;
    if (!f.w || k >= 1) { f.x0 = t.x0; f.y0 = t.y0; f.x1 = t.x1; f.y1 = t.y1; }
    else for (const key of ['x0', 'y0', 'x1', 'y1']) { f[key] += (t[key] - f[key]) * k; if (Math.abs(t[key] - f[key]) < 0.4) f[key] = t[key]; }
    f.w = f.x1 - f.x0; f.h = f.y1 - f.y0; f.cx = (f.x0 + f.x1) / 2; f.cy = (f.y0 + f.y1) / 2;
  }
  /** The one link "About" stands at the bottom of whichever view is up: under "Begin", after the clock in the controls, at the end of the page "Reflection". */
  function placeAbout() {
    const l = $('about-link');
    const to = !$('arrival').hidden ? $('arrival')
      : S.mode === 'reflection' ? document.querySelector('#reflection .rpage')
      : document.querySelector('#controls .clock');
    if (to && l.parentElement !== to) to.appendChild(l);
  }
  // A window resize fires the 'resize' event and the observer of the bars at once: one layout for both, in the next animation
  // frame. A resize empties the canvas, so the picture is drawn again in the same callback (no blank frame between).
  let layoutQueued = false;
  function layoutSoon() {
    if (layoutQueued) return;
    layoutQueued = true;
    requestAnimationFrame(() => { layoutQueued = false; layout(); renderer.render(performance.now()); });
  }
  window.addEventListener('resize', () => { S.snapFree = true; S.bandLines = 0; labelPause(); layoutSoon(); });
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(layoutSoon);
    ['top', 'controls', 'meta', 'threshold', 'hint', 'panel'].forEach((id) => ro.observe($(id))); // the panel: its column, while open
  }
  // fonts that arrive late change the words on the canvas; a returning tab redraws once
  if (document.fonts) { document.fonts.addEventListener('loadingdone', () => { labelPause(); markDirty(); }); document.fonts.ready.then(() => { labelPause(); markDirty(); }); }
  document.addEventListener('visibilitychange', () => markDirty());

  function updateViewEnv() {
    const f = env.free;
    const availH = Math.max(80, f.h);
    const availW = Math.max(80, f.w);
    const base = Math.min(availW, availH);
    const c = view.cur;
    const span = Math.exp(c.ls);
    env.view = {
      x: c.x, y: c.y, span, scale: base / span,
      cx: f.cx, cy: f.cy,
      rungIndex: view.rungIndex, settled: view.settled,
      spanUm: view.rung ? view.rung.spanUm : null,
    };
  }

  /** The camera in place for the layout as it is now: scenes that fit their rungs to the free area (updateRungs) are asked first. */
  function settle() {
    if (!S.inst) return;
    updateViewEnv();
    if (S.inst.updateRungs) { try { S.inst.updateRungs(env); } catch (e) { console.error(e); } }
    view.update(0, S.inst);
    updateViewEnv();
  }

  // ------------------------------------------------------------ scenes
  function setClock(id) {
    const c = S.scene.clocks.find((k) => k.id === id) ?? S.scene.clocks[0];
    S.clockId = c.id;
    markDirty();
    env.clock = c;
    env.rate = c.rate;
    ui.buildClock($('clock-btns'), S.scene, c.id, (id) => { if (id !== S.clockId) S.touched = true; setClock(id); flushAddress(); });
    $('clock-sentence').textContent = c.sentence;
    fitClockSentence();
    fitClocks();
  }

  /** The clock buttons share one row with the zoom pair and Pause; a long name takes two lines (style.css). Only where even
   *  that does not fit (three German clocks beside "Fortsetzen") do the buttons take two rows, rather than run under Pause */
  function fitClocks() {
    const el = $('clock-btns');
    el.classList.remove('wrap');
    if (el.scrollWidth > el.clientWidth + 1) el.classList.add('wrap');
  }

  // the clock's sentence: a phone shows two lines and a tap shows all (style.css). Where it is cut (or opened), it is a
  // button for the keyboard and for screen readers too; where it fits, plain text
  // landmarks for screen readers: in a scene the chapter's name is the page's heading and the words over the picture are its
  // main region; on Reflection the page has its own <main> and <h1>, and these step aside
  function sceneLandmarks(on) {
    const n = $('scene-name'), w = $('picture-words');
    if (on) { n.setAttribute('role', 'heading'); n.setAttribute('aria-level', '1'); w.setAttribute('role', 'main'); }
    else { n.removeAttribute('role'); n.removeAttribute('aria-level'); w.removeAttribute('role'); }
  }

  function fitClockSentence() {
    const cs = $('clock-sentence'), open = cs.classList.contains('open');
    cs.title = cs.textContent;
    if (open || cs.scrollHeight > cs.clientHeight + 1) {
      cs.tabIndex = 0; cs.setAttribute('role', 'button'); cs.setAttribute('aria-expanded', String(open));
    } else { cs.removeAttribute('tabindex'); cs.removeAttribute('role'); cs.removeAttribute('aria-expanded'); }
  }

  function sceneRngSeed(id) { return (P.seed * 2654435761 + hashStr(id)) >>> 0; }

  // The age and size block: open by default on a wide screen, one line on a phone; from chapter 8 to chapter 12 one line by default on every
  // screen (the owner's word), open again by default in chapter 13. A click on its first line opens or folds it.
  const metaDefault = (id) => { const n = chapterOf(id)?.n; return window.innerWidth >= 700 && !(n >= 8 && n <= 12); };
  const TITLE = ARRIVAL.title; // the full name (a chapter's own page comes with that chapter's title already set)
  function enter(id, { rung, clock, instant = true, mode = 'scene', skipOpening = false } = {}) {
    leaveReflection();
    const scene = getScene(id);
    S.scene = scene;
    S.mode = mode;
    // the tab's title: the chapter, then the piece (as the page Reflection has it); the front page keeps the full name
    { const ch = chapterOf(id); document.title = mode === 'scene' && ch ? tr('{chapter} — {piece}', { chapter: ch.short, piece: TITLE }) : TITLE; }
    env.frontPage = mode !== 'scene'; // the picture behind the title: a scene leaves its small notes out there
    if (!S.metaSet) { const o = metaDefault(id); if (o !== S.metaOpen) { S.metaOpen = o; metaSig = ''; } }
    S.t = 0; S.boilTime = 0;
    S.avail = new Set();
    S.thresholdShown = false;
    S.openingDone = skipOpening;
    S.touched = false;
    $('threshold').hidden = true;
    marker.reset();
    S.bandLines = 0;
    panel.hide();
    env.rng = makeRng(sceneRngSeed(id));
    env.t = 0;
    setClock(clock ?? scene.defaultClock);
    S.inst = scene.create(env);
    $('t-forces').hidden = !S.inst.forces; // the switch shows only in scenes that have arrows
    const rungIndex = typeof rung === 'number' ? Math.max(0, Math.min(scene.rungs.length - 1, rung)) : Math.max(0, scene.rungs.findIndex((r) => r.id === rung));
    view.rung = scene.rungs[0];
    view.set(scene, rung == null ? scene.defaultRung : rungIndex, S.inst, instant);
    $('scene-name').textContent = scene.title;
    sceneLandmarks(true);
    ribbon.mark(id);
    S.strip = null;
    // one short line; leaves after ~8 s or at the first touch (under reduced motion it waits for the first touch or Resume)
    S.sceneHint = scene.hint ?? '';
    $('hint').textContent = reduced ? tr('Motion is reduced: the picture waits. Resume to let it move.') : S.sceneHint;
    $('hint').classList.remove('gone');
    S.hintUntil = performance.now() + (reduced ? 1e9 : 8000);
    metaSig = '';
    updateMeta();
    buildActions();
    refreshControls();
    S.snapFree = true;
    layout();
    settle();
    startVoices();
  }

  function showFrame(on) {
    $('frame').hidden = !on;
    layout();
  }

  // A scene's code loads the first time it is entered (src/scenes/index.js): until it is in, the picture on screen stays as
  // it is. Only the latest request counts (a second click while the first scene is still loading wins). Once a scene is up,
  // the next one on the journey loads in the background, so that "Go on" never waits.
  let wanted = 0, voicesIn = false; // the voices come with the first scene entered (voice-data.js)
  const whenLoaded = (id, then) => {
    const ticket = ++wanted;
    const go = () => { if (ticket === wanted) { then(); prefetchAfter(id); } };
    if (getScene(id) && voicesIn) { go(); return Promise.resolve(); }
    return Promise.all([loadScene(id), loadVoices()]).then(() => { voicesIn = true; go(); }, (e) => console.error(`scene ${id} did not load`, e));
  };
  const idle = (f) => (window.requestIdleCallback ? window.requestIdleCallback(f, { timeout: 2000 }) : setTimeout(f, 200));
  function prefetchAfter(id) {
    const nx = nextScene(id);
    if (nx && !getScene(nx.id)) idle(() => loadScene(nx.id).catch(() => { /* tried again when entered */ }));
  }

  /** The viewer goes to a scene (ribbon, "Go on", Begin): the address gets a new history entry, so Back returns. */
  function goScene(id, opts = {}) {
    if (id === REFLECTION_PAGE.id) { wanted++; return Promise.resolve(goReflection()); }
    return whenLoaded(id, () => {
      $('arrival').hidden = true;
      showFrame(true);
      enter(id, opts);
      pushAddress();
    });
  }

  function backdrop(mode) {
    whenLoaded('c0', () => { if (!$('arrival').hidden) enter('c0', { rung: 0, clock: 'decades', mode }); });
  }

  // Deterministic seek: whole fixed steps, then the exact remainder as one last step, so the
  // scene time is `seconds` to the last bit whatever the clock rate. Nothing here reads a clock.
  let seeking = false;
  // The most a seek will run: 30 minutes (54 000 fixed steps). The longest stretch a scene sets itself is 120 s of wall time
  // (s2, s3, s6: `e.t >= 100 | 120` in done()); the other chapters run on their own clocks, and a sitting that reaches a
  // chapter's end takes a few minutes; an address with t=3600 (or t=1e9, which would hang the page) is hand-made.
  const MAX_SEEK = 1800;
  function simulate(seconds, state = null) {
    seconds = Math.min(seconds, MAX_SEEK);
    seeking = true;
    const n = Math.floor(seconds / STEP + 1e-9);
    for (let i = 0; i < n; i++) step(STEP);
    const rest = seconds - n * STEP;
    if (rest > 1e-6) step(rest);
    if (state && S.inst.restore) {
      // what the viewer set by hand (DEVELOPMENT.md, "Scene state in the address"): the scene puts it back, then one step of no time
      try { S.inst.restore(state, env); } catch (e) { console.error(e); }
      step(0);
      if (S.thresholdShown && !S.inst.done(env)) { S.thresholdShown = false; $('threshold').hidden = true; }
    }
    seeking = false;
    updateMeta();
    buildActions(); // the buttons follow the state at once: the 0.25 s timer in frame() would leave them stale for a moment (and a picture taken then would differ from run to run)
    S.snapFree = true;
    layout();
    settle();
    startVoices();
    renderer.resetBar(); // the scale bar is re-decided at the next draw, not faded by the number of frames
  }

  // one scene step: wall dt
  function step(dt) {
    S.t += dt;
    S.boilTime += dt;
    env.t = S.t;
    updateBoil();
    S.inst.update(dt, env);
    if (S.mode === 'scene') {
      checkOpening();
      checkFactoids();
      checkThreshold();
    }
  }

  function updateBoil() {
    if (env.still || reduced) { env.boil = 0; env.breath = 0.5; return; }
    env.boil = Math.floor(S.boilTime / BOIL);
    env.breath = 0.5 + 0.5 * Math.sin((2 * Math.PI * S.boilTime) / BREATH);
  }

  // a scene may open on the framing the last one ended on and, after a moment, go to another rung by itself
  // (scene.opening = {rung, at}); only if the viewer has not moved the camera in the meantime
  function checkOpening() {
    const o = S.scene.opening;
    if (!o || S.openingDone || S.t < o.at) return;
    S.openingDone = true;
    if (view.rungIndex !== S.scene.defaultRung) return;
    const i = S.scene.rungs.findIndex((r) => r.id === o.rung);
    if (i < 0) return;
    view.set(S.scene, i, S.inst, reduced || seeking);
    refreshControls();
  }

  function checkFactoids() {
    for (const f of S.scene.factoids ?? []) {
      if (S.t >= f.at && !S.avail.has(f.id)) {
        S.avail.add(f.id);
        if (S.opened.has(f.id)) continue; // already read somewhere: it does not announce itself again
        S.collected.add(f.id);
        marker.show();
        marker.dim(allRead());
      }
    }
  }

  const allRead = () => [...S.avail].every((id) => S.opened.has(id));

  function checkThreshold() {
    if (S.thresholdShown || !S.inst.done(env)) return;
    S.thresholdShown = true;
    const box = $('threshold');
    box.innerHTML = '';
    const nx = nextScene(S.scene.id);
    const p = ui.el('p', null, S.scene.thresholdText || tr('This stretch is done.'));
    box.appendChild(p);
    if (nx) {
      const b = ui.el('button', 'btn big', tr('Go on'));
      b.type = 'button';
      b.addEventListener('click', () => goScene(nx.id));
      box.appendChild(b);
    }
    box.setAttribute('role', 'status');
    box.hidden = false;
    layout();
  }

  // the hint row for a while: the scene's hint again (on Pause), or a word on how to ask (a tap on something that answers a hold)
  function flashHint(text, ms) {
    if (S.mode !== 'scene' || !text) return;
    const h = $('hint');
    if (h.textContent !== text) { h.textContent = text; layout(); }
    h.classList.remove('gone');
    S.hintUntil = performance.now() + ms;
  }

  // ----------------------------------------------------------- controls
  function setPaused(v) {
    const was = S.paused;
    S.paused = v;
    env.paused = v;
    markDirty();
    if (!v && reduced) S.hintUntil = 0;
    if (v && !was && !reduced && !S.modal) flashHint(S.sceneHint, 8000); // a pause brings the scene's hint back for a while
    labelPause();
    flushAddress();
  }

  /** Pause / Resume: the label says the state (no aria-pressed, which would read "Resume, pressed"); the button is as wide as the
   *  longer of the two, so the row of controls (and with it the picture) keeps its size when the label changes ("Fortsetzen") */
  function labelPause() {
    const b = $('b-pause');
    b.style.minWidth = '';
    let w = 0;
    for (const t of [tr('Pause'), tr('Resume')]) { b.textContent = t; w = Math.max(w, b.getBoundingClientRect().width); }
    b.textContent = S.paused ? tr('Resume') : tr('Pause');
    b.dataset.paused = String(S.paused);
    if (w > 0) b.style.minWidth = Math.ceil(w) + 'px';
    fitClocks();
  }

  function setRung(i) {
    if (!S.scene) return;
    const n = S.scene.rungs.length;
    const k = Math.max(0, Math.min(n - 1, i));
    if (k === view.rungIndex) return;
    S.touched = true;
    view.set(S.scene, k, S.inst, reduced);
    refreshControls();
    flushAddress();
    if (panel.kind === 'words') openWords(false);
    // where the zoom level's name is not shown beside the buttons (a phone, a scene with its own buttons), the hint row says
    // it for a moment
    if ($('rung-name').offsetWidth <= 1) flashHint(S.scene.rungs[k].label, 2500);
  }

  // scene actions: ordinary buttons made from scene.actions(env) -> [{id,label,pressed?,disabled?}]
  let actionIds = '';
  /** A manual change along a timeline (strip, drag, key, Earlier/Later) while the scene is paused or still: one step of no
   *  time, so that the scene applies it (its update runs) and the next frame draws the new moment. Nothing else moves. */
  function nudge() {
    if (!S.inst || S.mode !== 'scene' || !(S.paused || env.still)) return;
    markDirty();
    try { step(0); } catch (e) { console.error(e); }
    updateMeta();
    buildActions();
    refreshWords();
  }

  function buildActions() {
    const box = $('actions');
    let list = [];
    try { list = (S.inst && S.inst.actions && S.inst.actions(env)) || []; } catch (e) { console.error(e); }
    const ids = list.map((a) => a.id).join('|');
    if (ids !== actionIds) {
      actionIds = ids;
      box.innerHTML = '';
      for (const a of list) {
        const b = ui.el('button', 'btn', a.label);
        b.type = 'button';
        b.dataset.action = a.id;
        b.addEventListener('click', () => {
          if (b.disabled || !S.inst || !S.inst.onAction) return;
          S.inst.onAction(a.id, env);
          S.touched = true;
          nudge();
          buildActions();
          flushAddress();
        });
        box.appendChild(b);
      }
    }
    box.hidden = !list.length;
    $('controls').classList.toggle('has-actions', list.length > 0);
    for (const a of list) {
      const b = box.querySelector(`[data-action="${a.id}"]`);
      if (!b) continue;
      if (b.textContent !== a.label) b.textContent = a.label;
      b.disabled = !!a.disabled;
      if (a.pressed == null) b.removeAttribute('aria-pressed'); else b.setAttribute('aria-pressed', String(!!a.pressed));
    }
  }


  // ---------------------------------------------------------- the voices
  // A layer, on by default on wide screens and off on phones (the viewer's switch decides from then on): things people said or wrote about their beginnings, and sentences invented by us, marked (src/data/voices.js),
  // one at a time in a margin of their own, written in the crayon hand. Nothing here ever draws into the free area.
  const cap1 = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  const voiceKey = () => {
    try { return (S.inst && S.inst.voiceMoment && S.inst.voiceMoment(env)) || null; } catch (e) { console.error(e); return null; }
  };
  const currentVoice = () => S.v.list[S.v.i] ?? null;

  /** The viewer's switch, or the address bar. The note on what the voices are never opens by itself: only from "About these". */
  function setLayer(on, { fromUrl = false } = {}) {
    S.layerSet = true;
    if (S.layer === on) return;
    S.layer = on;
    document.body.classList.toggle('layer-voices', on);
    const b = $('t-voices');
    b.setAttribute('aria-pressed', String(on));
    addr.setParam('layer', on ? 'voices' : 'none'); // written once the viewer has set it, in both states; no parameter = the device's default
    if (!on) {
      if (['voices', 'voice', 'layer'].includes(panel.kind)) panel.hide();
      S.v.geom = null;
      S.v.sceneId = null; // turning the layer on again brings a new random voice
    }
    layout();
    if (on) startVoices();
    refreshWords();
    if (!fromUrl) flushAddress();
  }

  /** The scene's voices in a random order (in a still picture: in the note's order, so that a picture can be repeated). */
  function shuffledVoices(sceneId) {
    const l = [...orderVoices(sceneId, null)];
    if (env.still) return l;
    for (let k = l.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [l[k], l[j]] = [l[j], l[k]];
    }
    return l;
  }

  /** A voice of the chapter, picked at random (on entering, on turning the layer on). A seek within the scene keeps the voice. */
  function startVoices() {
    if (!S.layer || !S.scene || S.mode !== 'scene') return;
    if (S.v.sceneId === S.scene.id && S.v.list.length) { showVoice(); return; }
    S.v.sceneId = S.scene.id;
    S.v.list = shuffledVoices(S.scene.id);
    S.v.i = 0;
    S.v.moment = null;
    S.v.changedAt = S.vWall;
    S.v.fade = reduced || env.still || seeking ? 1 : 0;
    S.v.fadeRate = 0.4; // about two and a half seconds
    showVoice();
  }

  /** ?voice=voice.12.3 or ?voice=2 (the second of the scene's order): which voice shows first. */
  function pickVoice(which) {
    if (which == null || !S.layer) return;
    let i = S.v.list.findIndex((v) => v.id === which);
    if (i < 0 && /^\d+$/.test(which)) { // a number counts in the note's order, whatever the shuffle
      const inOrder = orderVoices(S.scene.id, null);
      const v = inOrder[Math.min(inOrder.length - 1, Math.max(0, Number(which) - 1))];
      i = S.v.list.indexOf(v);
    }
    if (i < 0) return;
    S.v.i = i;
    S.v.fade = 1;
    showVoice();
  }

  /** "Another voice" and back: the viewer's hand. The list is in a random order, so the next one is a random one
   *  that has not been shown yet; when all have been shown the list is shuffled again. */
  function stepVoice(dir, slow = false) {
    if (!S.layer || S.mode !== 'scene' || S.v.list.length < 2) return;
    const n = S.v.list.length;
    if (dir > 0 && S.v.i === n - 1 && !env.still) {
      const cur = currentVoice();
      S.v.list = shuffledVoices(S.scene.id);
      if (S.v.list[0] === cur) S.v.list.push(S.v.list.shift());
      S.v.i = 0;
    } else S.v.i = (S.v.i + dir + n) % n;
    S.v.changedAt = S.vWall;
    S.v.fade = reduced || env.still ? 1 : slow ? 0 : 0.1;
    S.v.fadeRate = slow ? 0.4 : 2.5;
    showVoice();
  }

  /** The voices' own clock and fade. While the layer is open another random voice of the chapter comes every 20 seconds,
   *  slowly; never while paused or behind a dialog. */
  function tickVoices(dt) {
    S.vWall += dt;
    if (S.layer && S.v.fade < 1) S.v.fade = reduced ? 1 : Math.min(1, S.v.fade + dt * S.v.fadeRate);
    if (!S.layer || S.mode !== 'scene' || S.paused || S.modal || env.still) return;
    // while it is being read, the clock of the next change stands still at 12 s: the next comes 8 s after the reading ends
    if (readingVoice()) { S.v.changedAt = Math.max(S.v.changedAt, S.vWall - 12); return; }
    if (S.vWall - S.v.changedAt < 20) return;
    stepVoice(1, true);
  }

  /** Fill the margin's words for the voice on show and set the statement in the box. */
  function showVoice() {
    const on = S.layer && S.mode === 'scene' && !!S.scene;
    $('voices').hidden = !on;
    if (!on) { S.v.geom = null; return; }
    const v = currentVoice();
    const t = $('voice-text');
    $('voice-none').hidden = !!v;
    $('voice-none').textContent = v ? '' : VOICES_UI.noneHere;
    $('voice-who').hidden = !v;
    $('voice-moment').hidden = !v;
    t.hidden = !v;
    $('v-back').disabled = $('v-next').disabled = S.v.list.length < 2;
    if (v) {
      const q = voiceQuote(v);
      $('voice-lang').hidden = !q.note;
      $('voice-lang').textContent = q.note ?? '';
      const who = $('voice-who');
      who.textContent = '';
      if (v.invented) who.appendChild(ui.inventedBadge()); // the small mark: an invented sentence is told apart at first sight
      who.appendChild(document.createTextNode(cap1(v.speakerWords)));
      $('voice-moment').textContent = '';
      const lab = document.createElement('span');
      lab.className = 'lab';
      lab.textContent = tr('Placed at: ');
      $('voice-moment').append(lab, document.createTextNode(v.moment));
      t.dataset.id = v.id;
      if (v.invented) t.dataset.invented = '1'; else delete t.dataset.invented;
      // for screen readers: the statement is the button's own text (placeVoices); who said it, where it is placed and how to
      // open it are its description
      $('voice-hint').textContent = v.invented ? VOICES_UI.holdHintInvented : VOICES_UI.holdHint;
      t.removeAttribute('aria-label');
      t.setAttribute('aria-describedby', 'voice-lang voice-who voice-moment voice-hint');
    } else $('voice-lang').hidden = true;
    S.v.cache = null;
    layout(); // in a row the margin is as tall as this voice needs, and the free area follows
    if (panel.kind === 'words') refreshWords();
  }

  /** Put the margin where layout() decided and set the statement in its box (a column or a row). */
  function placeVoices() {
    const R = env.regions.voices;
    const box = $('voices');
    if (!R || !S.layer || box.hidden) { S.v.geom = null; return; }
    const st = box.style;
    st.left = R.x0 + 'px'; st.top = R.y0 + 'px'; st.width = R.x1 - R.x0 + 'px'; st.height = R.y1 - R.y0 + 'px';
    box.dataset.mode = R.mode;
    const v = currentVoice();
    if (!v) { S.v.geom = null; return; }
    // the statement takes what the margin leaves after the words and buttons under it, and no more than it needs
    const tx = $('voice-text');
    tx.style.flex = '1 1 auto';
    tx.style.height = '';
    const box0 = tx.getBoundingClientRect();
    if (box0.height < 16 || box0.width < 40) { S.v.geom = null; return; }
    const fit = fitText(shownText(v), box0.width, box0.height, SIZES[R.mode], R.mode === 'row' ? 1.18 : 1.3, V_NOTCH);
    const hh = Math.ceil(fit.lines.length * fit.lh + 6);
    tx.style.flex = '0 0 auto';
    tx.style.height = hh + 'px';
    const tr2 = tx.getBoundingClientRect();
    const g = { ...fit, x: tr2.left, y: tr2.top, w: tr2.width, h: hh };
    S.v.geom = g;
    // the statement is text on the page, not in the picture (text zoom, reader view, selection, screen readers reach it):
    // the lines as fitted, in the crayon's hand; each line may still wrap if the viewer's text size makes it longer
    const sig = [v.id, g.size, g.lh, ...g.lines].join('|');
    if (tx.dataset.sig !== sig) {
      tx.dataset.sig = sig;
      tx.style.fontFamily = CRAYON_FONT;
      tx.style.fontSize = g.size + 'px';
      tx.style.lineHeight = g.lh + 'px';
      tx.textContent = '';
      // an invented sentence is told apart first, for screen readers too (on screen the mark and the dotted line do it)
      if (v.invented) { const m = document.createElement('span'); m.className = 'sr-only'; m.textContent = tr('Invented by us, not a quotation:') + ' '; tx.appendChild(m); }
      const sep = LANG === 'ja' || LANG.startsWith('zh') ? '' : ' '; // read as one text: a space between lines, none in Japanese or Chinese
      g.lines.forEach((l, i) => {
        if (i && sep) tx.appendChild(document.createTextNode(sep));
        const span = document.createElement('span');
        span.className = 'vl';
        span.textContent = l;
        tx.appendChild(span);
      });
    }
  }

  function openVoices() {
    panel.show('voices', 'voices', VOICES_UI.allTitle, (body) => ui.voicesBody(body, {
      list: voicesForScene(S.scene.id), thin: VOICE_THIN[S.scene.id] ?? null, currentId: (currentVoice() || {}).id,
      onOpen: openVoice, onNote: openVoiceNote, onOff: () => setLayer(false),
    }));
  }
  function openVoice(v) {
    panel.show('voice', v.id, VOICES_UI.cardTitle, (body) => ui.voiceCardBody(body, v));
  }
  function openVoiceNote() {
    panel.show('layer', 'layer', VOICES_UI.noteTitle, (body) => ui.layerNoteBody(body, { onAll: openVoices, onOff: () => setLayer(false) }));
  }

  $('t-voices').addEventListener('click', () => { if (S.mode === 'scene') setLayer(!S.layer); });
  $('v-next').addEventListener('click', () => stepVoice(1));
  $('v-back').addEventListener('click', () => stepVoice(-1));
  $('v-close').setAttribute('aria-label', VOICES_UI.closeLabel);
  $('v-close').title = VOICES_UI.closeLabel;
  $('v-close').addEventListener('click', () => { if (S.mode === 'scene') { setLayer(false); $('t-voices').focus({ preventScroll: true }); } });
  $('v-all').addEventListener('click', () => (panel.kind === 'voices' ? panel.hide() : openVoices()));
  $('v-about').addEventListener('click', () => (panel.kind === 'layer' ? panel.hide() : openVoiceNote()));
  // a tap or click on the voice, a hold, Enter or Space opens its card (a hold opens it while the finger is still down; the
  // click that follows it then does nothing more)
  {
    const vt = $('voice-text');
    let timer = 0, held = false;
    const clear = () => clearTimeout(timer);
    const open = () => { const v = currentVoice(); if (v) openVoice(v); };
    vt.addEventListener('pointerdown', () => { clear(); held = false; timer = setTimeout(() => { held = true; open(); }, HOLD_MS); });
    for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) vt.addEventListener(ev, clear);
    vt.addEventListener('click', () => { if (held) { held = false; return; } if (String(window.getSelection() || '').trim()) return; open(); }); // words being selected: no card
    vt.addEventListener('contextmenu', (e) => e.preventDefault());
    vt.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); open(); } });
  }
  // the voice being read stays: the pointer on the margin, the keyboard in it, or its card or list open (tickVoices)
  let vHover = false;
  $('voices').addEventListener('pointerenter', () => { vHover = true; });
  $('voices').addEventListener('pointerleave', () => { vHover = false; });
  const kbdIn = (el) => { const a = document.activeElement; return !!a && el.contains(a) && a.matches(':focus-visible'); }; // the keyboard's focus, not a click's
  const readingVoice = () => vHover || kbdIn($('voices')) || panel.kind === 'voice' || panel.kind === 'voices';

  // ---------------------------------------------------------- the forces
  // A second layer, on by default wherever a scene has arrows: arrows of two authors' readings (mostly Blechschmidt's, four Höppner's), placed by each scene's forces(env) in its own
  // world units and drawn over the picture in the crayon hand (src/draw/forces.js, data in src/data/forces.js).
  const forcesNow = () => {
    if (!S.forces || !hasForces()) return [];
    try { return S.inst.forces(env) || []; } catch (e) { console.error(e); return []; }
  };
  /** The viewer's switch, or the address bar. The note "About these arrows" never opens by itself: only from its button in the line. */
  function setForces(on, { fromUrl = false } = {}) {
    S.forcesSet = true;
    if (S.forces === on) return;
    S.forces = on;
    $('t-forces').setAttribute('aria-pressed', String(on));
    addr.setParam('forces', on ? '1' : '0'); // written once the viewer has set it, in both states; no parameter = on
    if (!on && ['force', 'forcesnote'].includes(panel.kind)) panel.hide();
    if (!on) S.fItems = [];
    layout();
    refreshWords();
    if (!fromUrl) flushAddress();
  }
  function openForcesNote() {
    panel.show('forcesnote', 'forcesnote', FORCES_UI.noteTitle, (body) => ui.forcesNoteBody(body, { onOff: () => setForces(false) }));
  }
  function openForce(f) {
    panel.show('force', f.id, f.name, (body) => ui.forceCardBody(body, f));
  }
  /** One sentence for each arrow on show, for "In words". */
  const forcesWords = () => (S.forces && hasForces() ? forcesOnShow(forcesNow()).map((f) => { const lead = f.approximate ? FORCES_UI.wordsLeadThin : f.directed === false ? FORCES_UI.wordsLeadLine : FORCES_UI.wordsLead, A = FORCES_UI.by[f.by]; const by = A ? (f.approximate ? FORCES_UI.leadByThin : f.directed === false ? FORCES_UI.leadByLine : FORCES_UI.leadByWords)(A.lead) : lead; return tr('{lead}{name}. {first}', { lead: by, name: f.name, first: f.says.split(/(?<=\.)\s+|(?<=。)/)[0] }); }).join(' ') : '');
  const describeAll = () => { const t = S.inst.describe(env), w = forcesWords(); return w ? `${t} ${w}` : t; };
  // for screen readers, first in the scene's main region: what the picture shows (the scene's description) and the band line
  // under it, both otherwise only drawn. Not a live region: it is read when reached, not announced as it changes; rewritten
  // at most every 5 s (from the frame loop, every second)
  let sceneDescAt = 0, sceneDescOf = null;
  function refreshSceneDesc() {
    const p = $('scene-desc');
    if (S.mode !== 'scene' || !S.inst) { if (p.textContent) p.textContent = ''; sceneDescOf = null; return; }
    if (sceneDescOf === S.inst && performance.now() - sceneDescAt < 5000) return; // a new scene: at once
    sceneDescOf = S.inst;
    let band = null;
    try { band = S.inst.band ? S.inst.band(env) : null; } catch (err) { band = null; }
    let t = '';
    try { t = describeAll(); } catch (err) { t = ''; }
    const txt = [t, band && band.text].filter(Boolean).join(' ');
    sceneDescAt = performance.now();
    if (txt !== p.textContent) p.textContent = txt;
  }
  $('t-forces').textContent = FORCES_UI.switchLabel;
  $('t-forces').title = FORCES_UI.switchTitle;
  $('forces-text').textContent = FORCES_UI.line;
  $('f-about').textContent = FORCES_UI.aboutButton;
  $('t-forces').addEventListener('click', () => { if (S.mode === 'scene') setForces(!S.forces); });
  $('f-about').addEventListener('click', () => (panel.kind === 'forcesnote' ? panel.hide() : openForcesNote()));

  function refreshControls() {
    if (!S.scene) return;
    const n = S.scene.rungs.length;
    $('b-back').disabled = view.rungIndex <= 0;
    $('b-closer').disabled = view.rungIndex >= n - 1;
    $('rung-name').textContent = S.scene.rungs[view.rungIndex].label;
    labelPause();
    $('b-closer').hidden = $('b-back').hidden = n < 2;
    $('rung-name').hidden = n < 2;
  }

  const toggleClockSentence = () => { $('clock-sentence').classList.toggle('open'); fitClockSentence(); };
  $('clock-sentence').addEventListener('click', toggleClockSentence); // a phone shows two lines; a tap shows all
  $('clock-sentence').addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && $('clock-sentence').getAttribute('role') === 'button') { e.preventDefault(); e.stopPropagation(); toggleClockSentence(); }
  });
  $('b-pause').addEventListener('click', () => setPaused(!S.paused));
  $('skip-pause').addEventListener('click', () => $('b-pause').focus()); // the first Tab stop of a chapter: straight to Pause
  $('b-closer').addEventListener('click', () => setRung(view.rungIndex + 1));
  $('b-back').addEventListener('click', () => setRung(view.rungIndex - 1));
  const inScene = (f) => () => { if (S.mode === 'scene') f(); }; // the tools mean nothing on the page "Reflection"
  $('t-words').addEventListener('click', inScene(() => (panel.kind === 'words' ? panel.hide() : openWords(true))));
  $('t-legend').addEventListener('click', inScene(() => (panel.kind === 'legend' ? panel.hide() : openLegend())));
  $('t-stories').addEventListener('click', inScene(() => (panel.kind === 'stories' ? panel.hide() : openStories())));
  $('t-hard').addEventListener('click', inScene(() => (panel.kind === 'hard' ? panel.hide() : openHard())));
  // ------------------------------------------------ the centring meditation
  // A quiet sheet over everything (src/data/meditation.js): the whole text at once (the short form in a scene), no timer, no sound.
  // Opening it in a scene pauses the journey; closing it leaves the journey paused. Before the journey (from "Not now" in the dialog)
  // nothing is paused, because nothing is running.
  function centreFill() {
    $('centre-title').textContent = MEDITATION.title;
    const t = $('centre-text');
    t.innerHTML = '';
    const ps = S.mode === 'scene' && MEDITATION.short ? MEDITATION.short : MEDITATION.paragraphs; // the short form during the journey
    ps.forEach((p) => t.appendChild(ui.el('p', null, p)));
    $('centre-credit').textContent = MEDITATION.credit ?? '';
    $('centre-note').textContent = CENTRE_UI.notebook;
    $('centre-page').setAttribute('aria-label', CENTRE_UI.sheetLabel);
  }
  const centre = createSheet(S, {
    root: 'centre', trigger: 't-centre', scroller: 'centre-page',
    controls: () => [$('centre-page'), $('centre').querySelector('.lang-slot select'), $('centre-close')].filter(Boolean),
    // opened by a key (Escape, Shift): no element gets the focus back, so Space pauses and resumes again, not reopens the sheet
    returnTo: (opener) => (opener === 'key' ? null : opener && !opener.hidden ? opener : (S.mode === 'scene' ? $('t-centre') : $('dlg-no'))),
    before: () => { if (S.mode === 'scene') { if (panel.isOpen()) panel.hide(); setPaused(true); } },
    fill: () => { $('centre-close').textContent = S.mode === 'scene' ? CENTRE_UI.close : CENTRE_UI.closeAtDoors; centreFill(); },
  });
  const openCentre = (opener = null) => centre.open(opener);
  const closeCentre = () => centre.close();
  $('t-centre').textContent = CENTRE_UI.button;
  $('t-centre').title = CENTRE_UI.buttonTitle;
  $('t-centre').addEventListener('click', () => (centre.isOpen() ? closeCentre() : openCentre($('t-centre'))));

  // ------------------------------------------------ the phone's menu: the tools and the language behind one button
  // The tools stay where they are in the page; on a phone the style sheet shows them only while the menu is open. A tool
  // pressed in it closes it (the language list does not: choosing reloads the page); Escape, a tap outside and Menu again too.
  const menuOpen = () => $('frame').classList.contains('menu-open');
  function setMenu(open) {
    $('frame').classList.toggle('menu-open', open);
    $('t-menu').setAttribute('aria-expanded', String(open));
  }
  $('t-menu').addEventListener('click', () => setMenu(!menuOpen()));
  $('tools').addEventListener('click', (e) => { if (menuOpen() && e.target.closest('button')) setMenu(false); });
  document.addEventListener('pointerdown', (e) => { if (menuOpen() && !$('tools').contains(e.target) && !$('t-menu').contains(e.target)) setMenu(false); });
  $('centre-close').addEventListener('click', closeCentre);

  // ------------------------------------------------ About: what this is, the imprint, the privacy policy
  // A box in the look of the dialog. It joins S.modal (nothing advances, the picture's keys and pointer do nothing) and
  // changes neither the address nor the scene. Focus goes into the box and comes back to the link.
  const about = createSheet(S, {
    root: 'about', trigger: 'about-link', scroller: 'about-box',
    controls: () => [...$('about').querySelectorAll('select, a[href], button')],
    returnTo: () => $('about-link'), refuseWhenModal: true,
  });
  const openAbout = () => about.open();
  const closeAbout = () => about.close();
  function aboutFill() {
    $('about-title').textContent = ABOUT_UI.title;
    const t = $('about-text');
    t.innerHTML = '';
    ABOUT_UI.paragraphs.forEach((p) => t.appendChild(ui.el('p', null, p)));
    $('about-contact').textContent = ABOUT_UI.contactTitle;
    const ext = (spec) => { const a = ui.el('a', null, spec.label); a.href = spec.href; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };
    const al = $('about-alina'); al.innerHTML = ''; al.appendChild(ext(ABOUT_UI.alina)); al.lang = 'de';
    const ad = $('about-address');
    ad.innerHTML = '';
    ABOUT_UI.address.forEach((line) => { ad.appendChild(document.createTextNode(line)); ad.appendChild(document.createElement('br')); });
    ad.appendChild(ext(ABOUT_UI.site));
    const lead = (id, spec) => { const p = $(id); p.innerHTML = ''; p.append(spec.lead + ' '); p.appendChild(ext(spec)); };
    lead('about-source', ABOUT_UI.source);
    lead('about-report', ABOUT_UI.report);
    const pv = $('about-privacy');
    pv.innerHTML = '';
    pv.appendChild(ext(ABOUT_UI.imprint));
    pv.append(' · ');
    pv.appendChild(ext(ABOUT_UI.privacy));
    $('about-cookies').textContent = ABOUT_UI.noCookies;
    $('about-corpus-title').textContent = ABOUT_UI.corpusTitle;
    lead('about-corpus', ABOUT_UI.corpus);
    $('about-datasets-title').textContent = ABOUT_UI.datasetsTitle;
    $('about-datasets-lede').textContent = ABOUT_UI.datasetsLede;
    const dl = $('about-datasets');
    dl.innerHTML = '';
    for (const d of ABOUT_UI.datasets) {
      const li = ui.el('li', null);
      li.append(d.what + ': ');
      li.appendChild(ext({ label: d.cite, href: d.href }));
      li.append('. ');
      li.appendChild(ext(d.licence));
      li.append('.');
      dl.appendChild(li);
    }
    $('about-version').textContent = ABOUT_UI.version;
    $('about-close').textContent = ABOUT_UI.close;
  }
  aboutFill();
  $('about-link').textContent = ABOUT_UI.link;
  $('about-link').addEventListener('click', openAbout);
  $('about-close').addEventListener('click', closeAbout);
  $('about').addEventListener('click', (e) => { if (e.target === $('about')) closeAbout(); }); // a click on the backdrop

  const ribbon = ui.buildRibbon($('ribbon'), {
    chapters: CHAPTERS, scenes: sceneInfo, built: chapterBuilt, onJump: (id) => goScene(id),
    extra: { id: REFLECTION_PAGE.id, short: REFLECTION_UI.chip, title: REFLECTION_UI.title, label: REFLECTION_UI.chipLabel }, // after chapter 13, no number
  });

  // ------------------------------------------------- age, size (the top right)
  // One line (the age, or the size if there is no age) that opens to both counts, the switch and the size strip.
  // Open by default on a wide screen, where it is a column the picture keeps out of; one line on a phone, where
  // opening it covers the picture for as long as it is open.
  let metaSig = '';
  function updateMeta() {
    const box = $('meta');
    if (!S.inst || S.mode !== 'scene') { box.hidden = true; return; }
    let age = null, size = null;
    try {
      age = S.inst.age ? S.inst.age(env) : null;
      size = S.inst.size ? S.inst.size(env) : null;
    } catch (e) { console.error(e); }
    const aw = ageWords(age);
    const sw = sizeWords(size);
    const sig = JSON.stringify([aw, S.conv, sw, size && [size.wholeMm, size.innerMm, size.standing], S.metaOpen]);
    if (sig === metaSig) return;
    metaSig = sig;
    const hadFocus = box.contains(document.activeElement) ? document.activeElement.dataset.conv ?? (document.activeElement.classList.contains('size') ? 'size' : 'pill') : null;
    box.innerHTML = '';
    box.classList.toggle('open', S.metaOpen);
    if (!aw && !sw) { box.hidden = true; return; }
    const first = aw ? (S.conv === 'pf' ? aw.pf : aw.ga) : sw[0];
    const pill = ui.el('button', 'pill');
    pill.type = 'button';
    pill.setAttribute('aria-expanded', String(S.metaOpen));
    pill.setAttribute('aria-controls', 'meta-more');
    pill.setAttribute('aria-label', (S.metaOpen ? (sw ? tr('{first}. Fold away: both counts of age and the size.', { first: cap1(first) }) : tr('{first}. Fold away: both counts of age.', { first: cap1(first) })) : (sw ? tr('{first}. Show more: both counts of age and the size.', { first: cap1(first) }) : tr('{first}. Show more: both counts of age.', { first: cap1(first) }))));
    pill.appendChild(ui.el('span', null, first[0].toUpperCase() + first.slice(1)));
    pill.appendChild(ui.el('i', null, S.metaOpen ? '▴' : '▾'));
    pill.addEventListener('click', () => { S.metaOpen = !S.metaOpen; S.metaSet = true; metaSig = ''; updateMeta(); layout(); });
    box.appendChild(pill);
    const more = ui.el('div', 'more');
    more.id = 'meta-more';
    more.hidden = !S.metaOpen;
    if (aw) {
      const a = ui.el('div', 'age');
      a.setAttribute('role', 'group');
      a.setAttribute('aria-label', tr('Age of the child'));
      const second = S.conv === 'pf' ? aw.ga : aw.pf;
      a.appendChild(ui.el('div', 'l2', second[0].toUpperCase() + second.slice(1)));
      const sw2 = ui.el('div', 'sw');
      for (const [id, label] of [['pf', tr('since conception')], ['ga', tr('since the last period')]]) {
        const b = ui.el('button', null, label);
        b.type = 'button';
        b.dataset.conv = id;
        b.setAttribute('aria-pressed', String(S.conv === id));
        b.addEventListener('click', () => { S.conv = id; metaSig = ''; updateMeta(); });
        sw2.appendChild(b);
      }
      a.appendChild(sw2);
      more.appendChild(a);
    }
    if (sw) {
      const b = ui.el('button', 'size');
      b.type = 'button';
      b.appendChild(ui.el('div', 's1', sw[0])); // the button's name is its visible lines, then the hidden line of what it does
      if (sw[1]) b.appendChild(ui.el('div', 's2', sw[1]));
      if (sw[2]) b.appendChild(ui.el('div', 's3', sw[2]));
      b.appendChild(ui.el('span', 'sr-only', tr('Open how this is known.')));
      b.appendChild(sizeStrip(size));
      b.addEventListener('click', () => {
        const e = {
          id: 'size', label: tr('The size of the whole child'), standing: size.standing ?? 'woman', standingWords: size.standingWords,
          what: [sw[0], sw[1]].filter(Boolean).join('. ') + '.',
          setting: size.setting,
          how: size.how ?? tr('Everything that grew from the fertilized egg counts as the child: the embryo or fetus together with its placenta, sac, membranes and cord. The scale line runs from 0.1 millimeter to 1 meter, true in proportion; the filled mark is the whole child, the ring the embryo or fetus.'),
          source: size.source,
        };
        panel.show('card', 'size', e.label, (body) => ui.cardBody(body, e));
      });
      more.appendChild(b);
    }
    box.appendChild(more);
    box.hidden = false;
    if (hadFocus) {
      const f = box.querySelector(hadFocus === 'size' ? '.size' : hadFocus === 'pill' ? '.pill' : `[data-conv="${hadFocus}"]`);
      if (f) f.focus({ preventScroll: true });
    }
  }

  // -------------------------------------------------------------- panels
  function elements() {
    try {
      const list = S.inst.elements(env) ?? [];
      return S.forces && S.inst.forces ? list.concat(forceElements(forcesNow())) : list; // the arrows lie on top
    } catch (e) { console.error(e); return []; }
  }
  function openCard(e) {
    if (e.force) { openForce(e.force); return; }
    panel.show('card', e.id, e.label, (body) => ui.cardBody(body, e));
  }
  function openFactoid(f) {
    S.collected.add(f.id);
    S.opened.add(f.id);
    marker.dim(allRead());
    panel.show('factoid', f.id, f.corrects ? tr('A story you may have arrived with') : f.lineage ? tr('A reading') : tr('A finding'), (body) => ui.factoidBody(body, f));
  }
  function openHard() {
    panel.show('hard', 'hard', tr('What can be hard here'), (body) => ui.hardBody(body, S.scene));
  }
  function openLegend() {
    panel.show('legend', 'legend', ui.legendTitle(), (body) => ui.legendBody(body, () => showDialog({ reopen: true })));
  }
  function openStories() {
    panel.show('stories', 'stories', tr('Worth knowing'), (body) => ui.storiesBody(body, S.collected, openFactoid));
  }
  function openHere() {
    const ids = new Set(S.avail);
    panel.show('stories', 'here', tr('Here'), (body) => ui.storiesBody(body, ids, openFactoid, true));
  }
  let wordsEl = null, wordsVoiceEl = null, wordsText = '', wordsVoice = '';
  const voiceText = () => (S.layer ? ui.voiceWords(currentVoice()) : '');
  function openWords(focus) {
    wordsText = S.scene ? describeAll() : '';
    wordsVoice = voiceText();
    panel.show('words', 'words', tr('In words'), (body) => {
      const w = ui.wordsBody(body, wordsText, elements(), openCard, wordsVoice);
      wordsEl = w.p;
      wordsVoiceEl = w.vp;
      wordsEl.setAttribute('aria-live', 'polite'); // only the description: the heading, the voice and the buttons are not re-read
    }, { focus });
  }
  // `ticking`: called from the frame loop (every second): the description, which changes as the scene runs, is rewritten
  // (and so announced) at most every 5 s; a change of scene, rung or voice rewrites it at once
  let wordsAt = 0;
  function refreshWords(ticking = false) {
    if (panel.kind !== 'words' || !wordsEl) return;
    const t = describeAll();
    if (t !== wordsText && (!ticking || performance.now() - wordsAt >= 5000)) { wordsText = t; wordsEl.textContent = t; wordsAt = performance.now(); }
    const vt = voiceText();
    if (vt !== wordsVoice) {
      wordsVoice = vt;
      wordsVoiceEl.textContent = '';
      if (vt) { wordsVoiceEl.appendChild(ui.crayonMark(20, 11)); wordsVoiceEl.appendChild(document.createTextNode(vt)); }
      wordsVoiceEl.hidden = !vt;
    }
  }

  // ------------------------------------------------------------- input
  const toWorld = env.toWorld;

  function inPoly(poly, x, y) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  }

  function segDist(x, y, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy;
    const t = l2 ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / l2)) : 0;
    return Math.hypot(x - (a[0] + t * dx), y - (a[1] + t * dy));
  }
  function hitTest(sx, sy) {
    const [x, y] = toWorld(sx, sy);
    const slop = 14 / env.view.scale;
    const list = elements();
    for (let i = list.length - 1; i >= 0; i--) {
      const s = list[i].shape;
      if (!s) continue;
      let hit = false;
      if (s.type === 'circle') hit = Math.hypot(x - s.x, y - s.y) <= s.r + slop;
      else if (s.type === 'ring') { const d = Math.hypot(x - s.x, y - s.y); hit = d >= s.r0 - slop && d <= s.r1 + slop; }
      else if (s.type === 'rect') hit = x >= s.x0 - slop && x <= s.x1 + slop && y >= s.y0 - slop && y <= s.y1 + slop;
      else if (s.type === 'poly') hit = (s.polys ?? [s.pts]).some((p) => inPoly(p, x, y));
      else if (s.type === 'ellipse') hit = ((x - s.x) / s.rx) ** 2 + ((y - s.y) / s.ry) ** 2 <= 1; // {x, y, rx, ry}: the oval itself (no slop, as the 20-gon it replaced)
      else if (s.type === 'paths') hit = s.paths.some((p) => { for (let k = 1; k < p.length; k++) if (segDist(x, y, p[k - 1], p[k]) <= s.r + slop) return true; return false; });
      if (hit) return list[i];
    }
    return null;
  }

  // the shared time strip: a drag that starts on it moves its mark (before it reaches the scene's onDrag)
  const stripOn = () => S.strip && S.strip.spec.onChange && S.strip.spec.interactive !== false && (S.strip.spec.alpha ?? 1) > 0.3;
  function stripHit(x, y) {
    if (!stripOn()) return false;
    const { L } = S.strip;
    return x >= L.x0 - 14 && x <= L.x1 + 14 && y >= L.y - 34 && y <= L.y + 34;
  }
  function stripDrag(phase, x) {
    if (!stripOn()) return;
    const { spec, L } = S.strip;
    spec.onChange(stripValue(spec, L, x), phase, env);
    S.touched = true;
    nudge();
    if (phase === 'end') flushAddress();
  }
  const stripKey = $('strip-kbd');
  // a key on the time strip: its slider's own keys, and Up / Down from anywhere in the scene (the keydown handler below).
  // Returns whether the key moved it
  function stripMove(key, shift) {
    if (!stripOn()) return false;
    const { spec, L } = S.strip;
    const step = spec.step ?? (L.max - spec.from) / 50;
    const v = spec.value;
    let to = null;
    if (key === 'ArrowRight' || key === 'ArrowUp') to = v + step * (shift ? 5 : 1);
    else if (key === 'ArrowLeft' || key === 'ArrowDown') to = v - step * (shift ? 5 : 1);
    else if (key === 'PageUp') to = v + step * 10;
    else if (key === 'PageDown') to = v - step * 10;
    else if (key === 'Home') to = spec.from;
    else if (key === 'End') to = L.max;
    if (to == null) return false;
    spec.onChange(Math.max(spec.from, Math.min(L.max, to)), 'key', env);
    S.touched = true;
    nudge();
    flushAddress();
    return true;
  }
  stripKey.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (stripMove(e.key, e.shiftKey)) { e.preventDefault(); e.stopPropagation(); }
  });
  let stripKeySig = '';
  function syncStripKey() {
    if (!stripOn()) { if (!stripKey.hidden) stripKey.hidden = true; return; }
    const { spec, L } = S.strip;
    // the slider's words: spec.ariaValue / spec.ariaLabel where the scene draws its own readout (c11), else the strip's; the
    // named moment the mark stands on (a tick within half a step) is read with the value, as it is seen over the line
    const step = spec.step ?? (L.max - spec.from) / 50;
    const at = (spec.ticks ?? []).find((t) => t.label && Math.abs(t.at - spec.value) <= step / 2 + 1e-9);
    const txt0 = (spec.ariaValue ?? stripReadout(spec)).trim();
    const txt = at ? (txt0 ? txt0 + '; ' + at.label : at.label) : txt0;
    const label = spec.ariaLabel || spec.unitLabel || tr('Time strip');
    const sig = [L.x0, L.x1, L.y, spec.from, L.max, Math.round(spec.value * 100), txt, label].join('|');
    if (sig === stripKeySig && !stripKey.hidden) return;
    stripKeySig = sig;
    stripKey.hidden = false;
    const s = stripKey.style;
    s.left = L.x0 - 8 + 'px'; s.top = L.y - 14 + 'px'; s.width = L.x1 - L.x0 + 16 + 'px'; s.height = '28px';
    stripKey.setAttribute('aria-label', label);
    stripKey.setAttribute('aria-valuemin', String(spec.from));
    stripKey.setAttribute('aria-valuemax', String(L.max));
    stripKey.setAttribute('aria-valuenow', String(Math.round(spec.value * 100) / 100));
    stripKey.setAttribute('aria-valuetext', txt);
  }

  const pointers = new Map();
  let down = null, holdTimer = 0, pinch = null, lastWheel = 0;

  function dragEvent(phase, p, dx = 0, dy = 0) {
    const [wx, wy] = toWorld(p.x, p.y);
    const [px, py] = toWorld(p.x - dx, p.y - dy);
    return { phase, x: wx, y: wy, sx: p.x, sy: p.y, dx: wx - px, dy: wy - py, scale: env.view.scale };
  }

  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointerdown', (e) => {
    if (S.mode !== 'scene' || S.modal) return;
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    clearTimeout(holdTimer);
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), done: false };
      down = null;
      return;
    }
    down = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, held: false, last: { x: e.clientX, y: e.clientY }, strip: stripHit(e.clientX, e.clientY) };
    // something here answers a hold (a drawn element, or the scene's own onHold): the ring shows the hold under way
    down.holdable = !down.strip && (!!S.inst.onHold || !!hitTest(e.clientX, e.clientY));
    S.holdAt = down.holdable ? { x: e.clientX, y: e.clientY, born: performance.now(), ms: HOLD_MS } : null;
    holdTimer = setTimeout(() => {
      S.holdAt = null;
      if (!down || down.moved) return;
      down.held = true;
      const p = { x: down.x, y: down.y };
      const [wx, wy] = toWorld(p.x, p.y);
      if (S.inst.onHold && S.inst.onHold({ x: wx, y: wy, sx: p.x, sy: p.y, scale: env.view.scale }, env)) { S.touched = true; nudge(); flushAddress(); return; }
      const hit = hitTest(p.x, p.y);
      if (hit) openCard(hit); // holding where nothing is asks nothing
    }, HOLD_MS);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (!pinch.done && d > pinch.d * 1.3) { pinch.done = true; setRung(view.rungIndex + 1); }
      else if (!pinch.done && d < pinch.d * 0.77) { pinch.done = true; setRung(view.rungIndex - 1); }
      return;
    }
    if (!down || down.id !== e.pointerId) return;
    if (!down.moved && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 9) {
      down.moved = true;
      clearTimeout(holdTimer);
      S.holdAt = null;
      S.hintUntil = 0; // the first drag sends the hint away (a tap leaves it)
      if (down.strip) stripDrag('start', e.clientX);
      else if (S.inst.onDrag) { S.inst.onDrag(dragEvent('start', { x: down.x, y: down.y }), env); S.touched = true; nudge(); }
    }
    if (down.moved) {
      const dx = e.clientX - down.last.x, dy = e.clientY - down.last.y;
      down.last = { x: e.clientX, y: e.clientY };
      if (down.strip) stripDrag('move', e.clientX);
      else if (S.inst.onDrag) { S.inst.onDrag(dragEvent('move', { x: e.clientX, y: e.clientY }, dx, dy), env); nudge(); }
    }
  });
  const up = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    clearTimeout(holdTimer);
    S.holdAt = null;
    if (!down || down.id !== e.pointerId) return;
    const d = down;
    down = null;
    if (e.type === 'pointercancel') return;
    if (d.moved) {
      if (d.strip) stripDrag('end', e.clientX);
      else if (S.inst.onDrag) { S.inst.onDrag(dragEvent('end', { x: e.clientX, y: e.clientY }), env); nudge(); flushAddress(); }
      return;
    }
    if (d.held) return;
    // a tap only points: a ring that fades; on something that answers a hold, the hint row says how to ask
    S.taps.push({ x: e.clientX, y: e.clientY, born: performance.now() });
    if (S.taps.length > 8) S.taps.shift();
    if (d.holdable && !reduced) flashHint(tr('Hold anything to ask how we know.'), 4000);
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', (e) => {
    if (S.mode !== 'scene' || S.modal) return;
    e.preventDefault();
    const now = performance.now();
    if (now - lastWheel < 650 || Math.abs(e.deltaY) < 4) return;
    lastWheel = now;
    setRung(view.rungIndex + (e.deltaY < 0 ? 1 : -1));
  }, { passive: false });

  // The keyboard (the list is in docs/DEVELOPMENT.md, "The keyboard"; the interface does not show it).
  // typing, or on a button/link: Space then belongs to the element (it presses the button), not to the shell's pause
  function isTyping(t) { return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.tagName === 'BUTTON' || t.tagName === 'A'); }
  // a field that takes letters and arrows itself (the language list types ahead); the strip's slider takes the arrows
  const inField = (t) => !!t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable);
  const takesArrows = (t) => inField(t) || (!!t && t.getAttribute && t.getAttribute('role') === 'slider');
  // a visible button, or a tool in the closed phone menu (its key works without opening the menu)
  const press = (id) => { const b = $(id); if (b && !b.hidden && (b.offsetParent !== null || b.closest('#tools'))) b.click(); };
  // Shift alone opens the centring sheet: pressed and let go with no other key or click in between, within 600 ms
  let shiftAt = 0;
  window.addEventListener('pointerdown', () => { shiftAt = 0; }, true);
  window.addEventListener('keydown', (e) => {
    shiftAt = e.key === 'Shift' && !e.ctrlKey && !e.metaKey && !e.altKey ? (e.repeat ? shiftAt : performance.now()) : 0;
    if (e.key === 'Escape' && menuOpen()) { setMenu(false); $('t-menu').focus(); return; }
    if (e.key === 'Escape' && panel.isOpen()) { panel.hide(); return; }
    // Escape with nothing left to close (the chapter list has just closed itself if it was open: defaultPrevented) opens
    // Center, as Shift alone does; Escape again closes it (modals.js)
    if (e.key === 'Escape' && !e.defaultPrevented && S.mode === 'scene' && !S.modal && !inField(e.target)) { e.preventDefault(); openCentre('key'); return; }
    if (S.layer && S.mode === 'scene' && !S.modal && (e.key === 'v' || e.key === 'V') && !e.ctrlKey && !e.metaKey && !e.altKey
        && !inField(e.target)) { e.preventDefault(); stepVoice(e.shiftKey ? -1 : 1); return; }
    if (S.modal || e.ctrlKey || e.metaKey || e.altKey) return;
    if (S.mode !== 'scene' && S.mode !== 'reflection') return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    // chapters, in a scene and on the page Reflection: the arrows (not where the focus takes them) and P / N
    if ((k === 'ArrowLeft' || k === 'ArrowRight') && !e.shiftKey && !takesArrows(e.target)) { e.preventDefault(); ribbon.step(k === 'ArrowLeft' ? -1 : 1); return; }
    // the time strip, in a scene that has one: Up later, Down earlier (Shift: five steps), not where the focus scrolls with them
    if ((k === 'ArrowUp' || k === 'ArrowDown') && S.mode === 'scene' && !takesArrows(e.target) && !(e.target.closest && e.target.closest('#panel, #chapter-list'))
        && stripMove(k, e.shiftKey)) { e.preventDefault(); return; }
    if (inField(e.target)) return;
    if (k === 'p' || k === 'n') { e.preventDefault(); ribbon.step(k === 'p' ? -1 : 1); return; }
    if (k === 'c') { e.preventDefault(); ribbon.toggleList(); return; }
    // 0-9: that chapter, at its first scene, as its chip does (10-13 have no key of their own: the arrows, N / P, the list)
    if (k.length === 1 && k >= '0' && k <= '9') {
      const ch = CHAPTERS.find((c) => c.n === Number(k));
      if (ch && chapterBuilt(ch)) { e.preventDefault(); ribbon.closeList(); if (!(S.mode === 'scene' && S.scene && S.scene.id === ch.scenes[0])) goScene(ch.scenes[0]); }
      return;
    }
    if (S.mode !== 'scene') return;
    if (k === 'w') press('t-words');
    else if (k === 'h') press('t-legend');
    else if (k === 'k') press('t-stories'); // Worth knowing
    else if (k === 'f') press('t-forces');
    else if (k === 'm') press('t-menu');
    else if (isTyping(e.target)) return;
    else if (k === ' ') { e.preventDefault(); setPaused(!S.paused); }
    else if (k === '+' || k === '=') setRung(view.rungIndex + 1);
    else if (k === '-') setRung(view.rungIndex - 1);
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'Shift' && shiftAt && performance.now() - shiftAt < 600 && S.mode === 'scene' && !S.modal && !inField(e.target)) {
      shiftAt = 0;
      openCentre('key');
      return;
    }
    if (e.key === ' ' && S.mode === 'scene' && !S.modal && !isTyping(e.target)) e.preventDefault();
  });

  // -------------------------------------------------- arrival / dialog
  function fillArrival() {
    const a = $('arrival');
    a.querySelector('h1').textContent = ARRIVAL.title;
    // the short name of the piece in the top bar of every chapter and of Reflection: a link back to the front page
    $('home-link').textContent = ARRIVAL.short;
    $('home-link').title = ARRIVAL.homeTitle;
    a.querySelector('.lede').textContent = ARRIVAL.lede;
    a.querySelector('.caption').textContent = ''; // kept empty: the picture's lower edge is measured from it
    a.querySelector('.small').textContent = '';
    $('dlg-title').textContent = DIALOG.title;
    const t = $('dlg-text');
    t.innerHTML = '';
    DIALOG.paragraphs.forEach((p) => t.appendChild(ui.el('p', null, p)));
  }
  let dialogThen = null;
  let dialogKeys = null; // the dialog's own keys while it is up: Tab stays inside, Escape closes where there is somewhere to go
  function showDialog({ reopen = false, then = null, fromArrival = false } = {}) {
    dialogThen = then;
    S.modal = true;
    const opener = document.activeElement;
    $('dialog').hidden = false;
    $('dlg-begin').textContent = reopen ? tr('Close') : tr('Begin');
    $('dlg-no').hidden = reopen;
    const hide = () => {
      $('dialog').hidden = true;
      S.modal = false;
      window.removeEventListener('keydown', dialogKeys, true);
      dialogKeys = null;
    };
    $('dlg-begin').onclick = () => {
      hide();
      if (!reopen && dialogThen) dialogThen();
      // read again from the legend: the focus goes back to where it was
      if (reopen && opener && opener.isConnected && opener !== document.body) opener.focus({ preventScroll: true });
    };
    if (dialogKeys) window.removeEventListener('keydown', dialogKeys, true);
    dialogKeys = (e) => {
      if (e.defaultPrevented || $('dialog').hidden || !$('centre').hidden) return; // the meditation over it has its own keys (and has just used this one)
      if (e.key === 'Escape') {
        // read again: Escape closes it; before the journey from the front page: back to the front page; by a chapter's
        // address there is nowhere else to go, so it stays
        e.preventDefault(); e.stopPropagation();
        if (reopen) $('dlg-begin').click();
        else if (fromArrival) { hide(); showArrival(); }
        return;
      }
      if (e.key === 'Tab') {
        const bs = [$('dialog').querySelector('.lang-slot select'), $('dlg-begin'), $('dlg-no')].filter((b) => b && !b.hidden && b.offsetParent !== null);
        const at = bs.indexOf(document.activeElement);
        const to = e.shiftKey ? (at <= 0 ? bs.length - 1 : at - 1) : (at < 0 || at >= bs.length - 1 ? 0 : at + 1);
        e.preventDefault(); e.stopPropagation(); bs[to].focus({ preventScroll: true });
      }
    };
    window.addEventListener('keydown', dialogKeys, true);
    // "Not now" leads to the centring meditation; closing it comes back to this dialog, which stays open underneath.
    $('dlg-no').onclick = () => openCentre($('dlg-no'));
    // the text is read from the top: on a small screen the sheet scrolls, and focusing the button below it would scroll it to the end
    $('dlg-begin').focus({ preventScroll: true });
    $('dlg-title').parentElement.scrollTop = 0; // the scrolling box around the text
  }

  function showArrival() {
    showFrame(false);
    $('arrival').hidden = false;
    backdrop('arrival');
    layout();
    $('begin').focus({ preventScroll: true });
  }
  $('begin').addEventListener('click', () => {
    $('arrival').hidden = true;
    showDialog({ then: () => goScene('c0'), fromArrival: true }); // the journey starts at the very beginning
  });

  // -------------------------------------------------------------- draw
  const renderer = createRenderer({
    ctx, env, S, forcesNow, syncStripKey, reduced, always: P.redraw === 'always',
    onVoiceFade: (css) => $('voices').style.setProperty('--vfade', css),
  });
  // Anything the viewer does may change the picture: a frame is drawn for it (a drag that is already moving a running
  // scene needs no mark, a paused one does). Taps, keys, wheel and presses on the buttons; the moves only while a pointer is down.
  for (const ev of ['pointerdown', 'pointerup', 'pointercancel', 'keydown', 'keyup', 'wheel', 'click']) window.addEventListener(ev, () => markDirty(), { capture: true, passive: true });
  window.addEventListener('pointermove', () => { if (pointers.size) markDirty(); }, { capture: true, passive: true });

  let last = performance.now(), acc = 0, wordsTimer = 0, actionsTimer = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    let running = false;
    if (S.inst) {
      if (!env.still && !reduced) applyFree(1 - Math.exp(-dt * 9));
      else applyFree(1);
      updateViewEnv();
      if (S.inst.updateRungs) { try { S.inst.updateRungs(env); } catch (e) { console.error(e); } }
      view.update(dt, S.inst);
      updateViewEnv();
      running = !S.paused && !S.modal && !env.still;
      if (running) step(dt);
      tickVoices(dt);
      actionsTimer += dt;
      if (actionsTimer > 0.25) { actionsTimer = 0; buildActions(); updateMeta(); }
      if (running && now - A.at > 1000) flushAddress();
      wordsTimer += dt;
      if (wordsTimer > 1) { wordsTimer = 0; refreshWords(true); refreshSceneDesc(); }
      $('hint').classList.toggle('gone', performance.now() > S.hintUntil || panel.isOpen());
    }
    if (renderer.due(running)) renderer.render(now);
  }

  // ------------------------------------------------------ the page "Reflection"
  // A chapter without a number after chapter 13: what schools of prenatal psychology say can repeat later in life, by stage. It is
  // not a scene (no canvas work, no clocks, no rungs, no strip): the shell has a mode of its own, S.mode === 'reflection', in which
  // the page (src/shell/reflection.js) fills the area under the bars, S.scene and S.inst are null, and everything that belongs to a
  // scene (the tools, the layers, the controls, the age block, the panel) is hidden by `body.reflecting` and unreachable. The
  // address is /reflection/ with the section in view as the anchor (#s-12-2), written with replaceState as the viewer reads; the
  // chip from a chapter opens at the top, where "How to read this" stands.
  let page = null;
  const reflEl = $('reflection');
  const reflUrl = (id) => addr.reflUrl(id);
  const writeReflection = (id, push) => addr.writeReflection(id, push);
  function leaveReflection() {
    if (S.mode !== 'reflection') return;
    document.body.classList.remove('reflecting');
    reflEl.hidden = true;
    document.title = TITLE;
  }
  /** Show the page (from the ribbon, an address, Back); `id` is a section to open at, else the top. */
  function showReflection(id = null, { focus = false } = {}) {
    S.mode = 'reflection';
    S.scene = null;
    S.inst = null;
    S.strip = null; S.fItems = []; S.v.geom = null; S.touched = false;
    panel.hide();
    marker.reset();
    $('threshold').hidden = true;
    $('hint').textContent = '';
    $('meta').hidden = true;
    metaSig = '';
    $('arrival').hidden = true;
    $('frame').hidden = false;
    document.body.classList.add('reflecting');
    $('scene-name').textContent = REFLECTION_UI.title;
    sceneLandmarks(false);
    document.title = REFLECTION_UI.documentTitle;
    ribbon.closeList();
    ribbon.mark(REFLECTION_PAGE.id);
    if (!page) {
      page = buildReflection(reflEl, {
        data: REFLECTION, chapters: CHAPTERS,
        hrefOfSection: (sid) => reflUrl(sid),
        hrefOfChapter: (n) => (A.pretty ? addressOf(CHAPTERS.find((c) => c.n === n), [], A.search) : '#'),
        onSection: (sid) => { page.scrollTo(sid, { focus: true }); writeReflection(sid); },
        onChapter: (n) => goScene(CHAPTERS.find((c) => c.n === n).scenes[0]),
        onSeen: (sid) => writeReflection(sid),
      });
    }
    reflEl.hidden = false;
    layout();
    if (id && page.has(id)) page.scrollTo(id); else page.top();
    if (focus) reflEl.focus({ preventScroll: true });
  }
  /** The viewer goes to the page by hand (the chip, the list on a phone): a new history entry, opened at the top. */
  function goReflection() {
    const ticket = ++wanted;
    return loadReflection().then(() => {
      if (ticket !== wanted) return;
      showReflection(null, { focus: true });
      writeReflection(null, true);
    });
  }
  // the text of the page Reflection is loaded the first time the page is shown
  let REFLECTION = null;
  const loadReflection = () => loadData('reflection').then((m) => { REFLECTION = m.REFLECTION; }, (e) => console.error('Reflection did not load', e));
  // an anchor edited by hand, in the old query form (the pretty form's own listeners are in applyLocation)
  window.addEventListener('hashchange', () => {
    if (A.pretty || S.mode !== 'reflection' || !page) return;
    const id = sectionOfHash();
    if (id && page.has(id)) page.scrollTo(id); else page.top();
  });

  // ------------------------------------------------------ the address bar (writing it: address-bar.js)
  const flushAddress = () => addr.flush();
  const pushAddress = () => addr.push();

  /** The scene a chapter's address names (its part). openLinked loads it, then openLinkedNow opens it in the state its
   *  anchor says (the page load, Back/Forward, an edited anchor). */
  const linkedPart = (ch, a) => ch.scenes[Math.max(1, Math.min(ch.scenes.length, Math.floor(Number(a.part)) || 1)) - 1];
  const openLinked = (ch, a, o) => whenLoaded(linkedPart(ch, a), () => openLinkedNow(ch, a, o));
  function openLinkedNow(ch, a, { pause = false } = {}) {
    const sc = getScene(linkedPart(ch, a));
    const t = Math.max(0, Number(a.t) || 0);
    const clock = sc.clocks.some((c) => c.id === a.clock) ? a.clock : undefined;
    const zoom = a.zoom != null && a.zoom !== '' && Number.isInteger(Number(a.zoom)) ? Math.max(0, Number(a.zoom)) : undefined;
    const st = {};
    for (const [k, v] of Object.entries(a)) if (!ANCHOR_KEYS.includes(k)) st[k] = v !== '' && Number.isFinite(Number(v)) ? Number(v) : v;
    S.conv = a.age === 'ga' ? 'ga' : 'pf';
    A.busy = true; // nothing is written to the address while it is being read
    try {
      $('arrival').hidden = true;
      showFrame(true);
      enter(sc.id, { rung: zoom, clock, skipOpening: zoom != null });
      const openingRung = sc.opening ? sc.rungs.findIndex((r) => r.id === sc.opening.rung) : -1;
      S.touched = Object.keys(st).length > 0 || clock != null || (zoom != null && zoom !== openingRung);
      if (pause || a.t != null) setPaused(true);
      if (a.voices === '1' || a.voices === '0') setLayer(a.voices === '1', { fromUrl: true });
      if (a.forces === '1' || a.forces === '0') setForces(a.forces === '1', { fromUrl: true });
      simulate(t, S.touched && Object.keys(st).length ? st : null);
      settle();
      refreshControls();
    } finally { A.busy = false; }
    A.last = location.href;
  }

  /** Back, Forward, or an edited anchor: the address says what to show. */
  function applyLocation() {
    if (!A.pretty || !A.ready || location.href === A.last) return;
    closeAbout();
    A.last = location.href;
    if (reflectionAtLocation()) { // Back or Forward to the page "Reflection", or its anchor edited by hand
      $('dialog').hidden = true;
      S.modal = false;
      const ticket = ++wanted;
      loadReflection().then(() => {
        if (ticket !== wanted) return;
        A.busy = true;
        try { showReflection(sectionOfHash()); } finally { A.busy = false; }
      });
      return;
    }
    const ch = chapterAtLocation();
    if (ch) { openLinked(ch, parseAnchor()); return; }
    if (S.mode === 'scene' || S.mode === 'reflection') { // the root: the arrival screen again
      $('dialog').hidden = true;
      S.modal = false;
      panel.hide();
      showArrival();
    }
  }
  window.addEventListener('popstate', applyLocation);
  window.addEventListener('hashchange', applyLocation);

  // ------------------------------------------------------------- start
  // the one scene the page opens with is loaded before anything is shown (the front page's picture is chapter 0; the page
  // Reflection needs none); every other scene loads when it is entered
  const firstScene = (() => {
    if (P.scene && isScene(P.scene)) return P.scene;
    if (P.scene === REFLECTION_PAGE.id || reflectionAtLocation()) return null;
    const ch = chapterAtLocation();
    if (ch) return linkedPart(ch, parseAnchor());
    return P.nodialog ? 's3' : 'c0';
  })();
  // with a scene to show at once, its voices too (the front page shows none: they load while the viewer reads it);
  // the page Reflection by its address: its text
  const onFront = !P.scene && !P.nodialog && !reflectionAtLocation() && !chapterAtLocation();
  await Promise.all([
    firstScene && loadScene(firstScene),
    firstScene && !onFront && loadVoices().then(() => { voicesIn = true; }),
    !firstScene && loadReflection(),
  ]).catch((e) => console.error('the first scene did not load', e));
  if (onFront) idle(() => loadVoices().then(() => { voicesIn = true; }).catch(() => { /* tried again with the first scene */ }));
  fillArrival();
  layout();
  requestAnimationFrame((t) => { last = t; frame(t); });

  const directScene = P.scene && isScene(P.scene) ? P.scene : null;
  const queryRung = P.rung == null ? undefined : (Number.isNaN(Number(P.rung)) ? P.rung : Number(P.rung));
  /** The one-shot openers of the query (developer flags): a panel, a card. */
  function openFromQuery() {
    if (P.panel === 'words') openWords(false);
    else if (P.panel === 'legend') openLegend();
    else if (P.panel === 'hard') openHard();
    else if (P.panel === 'stories') openStories();
    else if (P.panel === 'voices' && S.layer) openVoices();
    else if (P.panel === 'note' && S.layer) openVoiceNote();
    else if (P.panel === 'centre') openCentre();
    if (P.card) {
      if (P.card === 'voice') { const v = currentVoice(); if (v) openVoice(v); }
      else if (P.card.startsWith('fact.')) { const f = FACTOID_BY_ID[P.card]; if (f) openFactoid(f); }
      else { const e = elements().find((x) => x.id === P.card); if (e) openCard(e); }
    }
  }
  // the language picker on every screen (src/i18n/picker.js); a change of language reloads the page at this place
  mountLangPickers();
  onBeforeLangSwitch(() => { flushAddress(); return { dialogPending: !$('dialog').hidden && $('dlg-no').hidden === false }; });
  // after a change of language the viewer has already passed the dialog "Before you begin": it is not shown again
  const noDialog = P.nodialog || consumeLangSwitch();
  const directReflection = P.scene === REFLECTION_PAGE.id && !directScene; // ?scene=reflection
  const linkedReflection = !directScene && !directReflection && reflectionAtLocation(); // /reflection/
  const linkedChapter = directScene || directReflection || linkedReflection ? null : chapterAtLocation();
  A.pretty = !directScene && !directReflection; // opened with ?scene=: the address is left as it is
  A.search = keptSearch();
  document.body.classList.toggle('layer-voices', S.layer); // the default of this screen, decided once
  $('t-voices').setAttribute('aria-pressed', String(S.layer));
  $('t-forces').setAttribute('aria-pressed', String(S.forces)); // on by default
  if (P.layer && !directScene && !linkedChapter) setLayer(P.layer === 'voices', { fromUrl: true }); // ?layer=... at the root
  if (directScene) {
    $('arrival').hidden = true;
    showFrame(true);
    enter(P.scene, { rung: queryRung, clock: P.clock ?? undefined });
    setPaused(S.paused);
    if (P.layer) setLayer(P.layer === 'voices', { fromUrl: true });
    if (P.forces != null) setForces(P.forces, { fromUrl: true });
    if (P.t > 0) simulate(P.t);
    settle();
    refreshControls();
    pickVoice(P.voice);
    openFromQuery();
    if (!noDialog && P.scene !== 'hands') showDialog({ then: () => {} });
  } else if (directReflection || linkedReflection) {
    // the page "Reflection" by its address: the dialog "Before you begin" comes first, as for every way in
    A.busy = true;
    try { showReflection(sectionOfHash()); } finally { A.busy = false; }
    if (!noDialog) showDialog({ then: () => reflEl.focus({ preventScroll: true }) });
  } else if (linkedChapter) {
    // a chapter permalink: the chapter in the linked state, paused, behind the dialog (once); Begin lets it move (with
    // reduced motion it waits, as every scene does)
    openLinked(linkedChapter, parseAnchor(), { pause: true });
    pickVoice(P.voice);
    openFromQuery();
    if (!noDialog) showDialog({ then: () => { if (!reduced) setPaused(false); } });
  } else if (P.nodialog) {
    goScene('s3', { rung: queryRung });
    if (P.layer) setLayer(P.layer === 'voices', { fromUrl: true });
    if (P.forces != null) setForces(P.forces, { fromUrl: true });
  } else {
    showArrival();
    if (P.t > 0) simulate(P.t);
  }
  A.ready = true;
  A.last = location.href;
  if (A.pretty && !linkedChapter && S.mode === 'scene') flushAddress(); // ?nodialog=1 at the root: the address becomes the chapter's

  // a handle for act scripts and the console
  // for the tools: `dirty()` after setting a scene's state from outside (an act writing inst.s), since the shell draws only on a change
  // `loadAll()`: every scene's code at once, for checks that walk through them without waiting
  window.womb = { S, env, view, panel, goScene, simulate, dirty: markDirty, loadAll: loadAllScenes };
}
