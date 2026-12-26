<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# A Beginning: Journey to Here — developer guide

The code of the journey: a drawn, playable passage from conception to the first hour after birth. This file is the guide
for changing it. The short rules for agents are in `AGENTS.md`; the editorial and content reference is in `docs/`
(`VISION`, `DECISIONS`, `SAFETY-AND-ETHICS`, `TIMELINE`, `CORRECTIONS`, `DIFFICULT-EXPERIENCES`, `LITERATURE-REVIEW`, and
`research/` for the two fact sheets the code cites). Reading notes cited as "corpus note NN §X" live in the corpus,
`prenatal-psychology-corpus/notes/`, a sibling of the repository (`$CORPUS_DIR` overrides).

Scope: the whole journey as a frame (chapters 0–13 in a ribbon, two clocks for age, the whole child's size, the band "what
comes through the cord", a shared time strip, the data of every chapter), sixteen scenes (`c0`, `s1` … `s7`, `c6` … `c13`),
the page "Reflection", flat drawing throughout, eleven languages, one ideal course only.

## Run it

    node tools/serve.mjs          # then open http://localhost:8137/ (or a chapter: http://localhost:8137/3-the-egg/)
    node tools/shot.mjs --url "?scene=s3&t=20&still=1&nodialog=1" --out shots/s3.png

The app has **no dependencies and no build step**: plain ES modules, one canvas, a little HTML. `package.json` exists
only for the headless browser that `tools/shot.mjs` uses. Nothing is loaded from the network: no fonts, no libraries, no
analytics.

Node 20.11 or later. The headless browser is Playwright's, a `.browsers/chrome-headless-shell-*` folder, or `$CHROME_PATH`;
it does not start inside a sandbox.

    npm run check                 # offline: chapter pages fresh, translations complete (strict), text lint, built catalogs fresh
    npm run check:corpus          # the voices, Reflection and Grossinger quotes against the corpus notes (needs the corpus)
    npm run golden -- --out DIR [--compare BASE] [--only c6,s3] [--perf]
    npm run golden:memo           # the label memo against direct drawing
    npm run walk                  # the whole passage, one picture per scene; npm run walk:phone at 390x844
    npm run acts [-- --all]       # the kept probe scripts in tools/acts
    npm run build                 # the deployable copy in dist/
    npm run a11y                  # axe-core audit of front page, dialog, a scene, "In words", About, Reflection
    npm run load                  # load time and bytes on a slowed connection, front page, a chapter, Reflection (tools/load.mjs)

`BROWSER=webkit` or `BROWSER=firefox` runs any shot.mjs script (the walk too) in Safari's engine or Firefox instead of
Chromium; install them once with `PLAYWRIGHT_BROWSERS_PATH=.browsers npx playwright install webkit firefox`. The page's
language is `en-US` unless `--locale` says otherwise: WebKit would otherwise take the machine's, and the acts expect English.
In WebKit the restored pictures of the permalink act can differ from the live ones by one step of a colour channel
(antialiasing), so outside Chromium its check (h) accepts a reduced picture within 2 of 255 instead of an identical one;
`PERMALINK_DUMP=<dir>` writes both pictures of a scene that differs.

Before a refactor make a golden baseline (`--out BASE`); after it, `--compare BASE` must list no changed picture. Golden
pictures are frozen (`still=1`), and a frozen picture draws its labels directly, so `npm run golden:memo` checks the label
memo on its own: every scene and rung drawn with kept label pictures, then directly, the two canvases compared (a few levels
at glyph edges are expected; a label drawn lighter, moved or resized fails).

Act scripts run only through `tools/shot.mjs --script` (or `npm run acts`); running `node tools/acts/walk.mjs` directly
does nothing and exits 0. Use shot.mjs's exit code.

## Languages

The interface speaks English (the source) and ten more languages: German, Spanish, French, Italian, Portuguese (Brazil),
Dutch, Polish, Russian, Japanese, Chinese (simplified). One global choice, never side by side (`docs/DECISIONS.md`).

Our own English in the app is American (color, labor, center, fertilization, 60%, commas and periods inside quotation
marks). Quoted words keep their authors' spelling. A new English string follows the same rule; its id is the text, so a
later spelling fix renames the key in every language (`tools/i18n/<lang>/*.json`). This file and the other documents use
British spelling.

- **Which language opens.** `?lang=de` in the address, else the viewer's last choice on this device (localStorage
  `a-beginning.lang`), else the browser's preferred languages, else English. A picker (the language names in their own
  language) sits on every screen. Choosing one writes `?lang=` into the address and reloads the page at the same chapter,
  moment and layers, without the dialog again.
- **How the words are found.** `src/i18n/i18n.js`: the message id is the English text itself. `tr('A few arrive')`,
  `tr('{n} have reached the shell', { n })`, `trn(n, '{n} day', '{n} days')` (plural forms by `Intl.PluralRules`),
  `trx('chapter', 'Before')` (the same English in another sense), `fmtNum(x)`, `midSentence(label)` (a label inside a
  sentence: English lowers it, German keeps its nouns), `breakPieces(text)` (where a line may break; Japanese and Chinese by
  `Intl.Segmenter`). `src/main.js` loads the catalog before any other module, so `tr()` works while a module is evaluated.
  The catalog comes in groups (see "Loading" below): what a module's words need is loaded before the module.
  Static words in `index.html` carry `data-i18n` / `data-i18n-attr`.
- **The data.** `src/i18n/data-fields.js` lists the fields of `src/data/*.js` a viewer reads; `src/i18n/data.js` puts their
  translations in place at load. Our own words are replaced. A quotation keeps its original and gets its translation beside
  it (`<field>Tr`); `quoteView()` shows it in the viewer's language, marked "translated from …", with the original one step
  away (the cards, Reflection, the forces' "His words"). A quotation already in the viewer's language is shown as it is.
  Sources and citations are not translated.
- **Writing new words.** Wrap every word a viewer reads in `tr()` with literal English (never a variable, except data
  fields; a deliberate exception carries `// i18n-ok`); no English glued from pieces (one message with `{placeholders}`);
  never compare displayed text in logic. `node tools/i18n.mjs untranslated <file>` lists literals that look unwrapped (it
  skips single lower-case words: check labels by hand).
- **Translations.** `tools/i18n/<lang>/*.json` (`{"English": "translation"}`), the terms and tone of each language in
  `tools/i18n/glossary/<lang>.md`. `node tools/i18n.mjs extract` (all English messages, by group, into
  `tools/i18n/messages.json`), `check [lang] [--strict] [--nums] [--stale]` (missing, stale, broken placeholders or plural
  forms), `todo <lang> <group>` (what is left, with context), `build [--check]` (writes `src/i18n/<lang>/*.js`, which the
  page loads; `build-static.mjs` runs it). A message without a translation shows in English. A change to an English sentence
  makes its translations stale: `check` lists them and they must be redone. `check --nums` lists translations whose digits
  differ from the English: a pointer for a second look, not a rule ("3 億" for 300 million, "jaren negentig" for the 1990s are
  right).
- **Words on the canvas.** Translations run longer (German, French) or have no spaces (Japanese, Chinese), so a scene never
  sizes or breaks text by counting characters: `src/draw/measure.js` (`textWidth`, `wrapText`, `joinLines`, `thinLabels`)
  measures in the font the words are drawn in. `wrapText` keeps the character limit for English, so English breaks where it
  was laid out to. Labels near an edge, and tick words that would touch, give way by measure. The top bar folds by measure too
  (`fitTop()` in `src/shell/app.js`, from `src/shell/topfit.js`: chapter names, then the compact chapter switch, then the
  tool labels). Up to 1180 px wide the chapters are always the compact switch; on a phone (up to 700 px) the tools and the
  language picker sit behind the menu button, so nothing is left to fit there.
- **Adding a language.** A code in `src/i18n/locales.js`, the JSON files and a glossary under `tools/i18n/<lang>/`, `check`,
  `build`. Every language so far runs left to right: `loadLang` sets `dir="ltr"`. A right-to-left language needs `dir` per
  locale, the canvas text path (labels are drawn glyph by glyph) and the CSS checked; none of that is built.
- **Checking a language.** The walk in any language, pictures kept out of `shots/`:
  `SHOTS_DIR=$TMPDIR/walk-fr node tools/shot.mjs --url "?x=1&lang=fr" --size 390x844 --script tools/acts/walk.mjs --out $TMPDIR/walk-fr/end.png`.

## Rules every file here follows

These come from `docs/DECISIONS.md` and `docs/SAFETY-AND-ETHICS.md`; read those when in doubt.

1. **Never invent a figure.** Every number, duration, size or count shown on screen is copied from the docs
   (`docs/TIMELINE.md`, `docs/research/first-chapter-scene-sheet.md`,
   `docs/research/journey-fact-sheet-chapters-0-and-6-13.md`, the factoids in `src/data/factoids.js`) with its setting
   (woman / dish / mouse) and its source. If the docs do not have it, it is not shown as a fact.
2. **What we made up is marked as made up.** Tempo, path, colour, how many are drawn: each scene lists these in its
   `invented` array, and they are drawn in the "invented" hand (dotted pencil).
3. **Standing is carried by the line.** Seven hands, in `src/draw/hand.js`:

   | standing id | meaning | drawn as |
   | --- | --- | --- |
   | `woman` | measured in women | firm ink contour, closed, with wash |
   | `dish` | measured in human cells in a dish | the same ink, with *in a dish* written small beside it |
   | `animal` | seen in animals; textbook value without stated basis; inferred | pencil, lighter, open at the ends, species written beside it |
   | `specimen` | measured on preserved specimens (which shrink in fixing) | the same pencil, with *preserved specimens* written beside it |
   | `invented` | our tempo, path, colour, number | dotted pencil |
   | `unseen` | nobody has seen it | white paper, thin outline, the words *nobody has seen this* |
   | `lineage` | a school's reading, or words people said or wrote about their beginnings, and sentences invented by us, marked | crayon in a second hand and its own colour (ultramarine), never touching the biology drawing |

   Nothing drawn claims more than the weakest thing it shows.
4. **The pictures show the ideal course; hard things are named in words, never drawn.** Loss, risk figures, interventions
   and difficult experiences appear as text at the stage where they belong, without asking again. The pictured course is
   never called "normal" or "right".
5. **One warning, once**, in the dialog before the journey. After that no consent questions. Going on from one scene to
   the next is the viewer's own act.
6. **The child includes its periphery** (cloud, zona; later sac, placenta, membranes, cord). Sizes and zooms are of the
   whole child, never of the fetus alone.
7. **Interactivity is the point**, but only at the moments that matter. A tap only points and leaves a ring. A hold asks
   "how do we know?".
8. Pause stops everything and nothing resumes by itself. Reduced motion is respected. Every scene can say in words what it
   is showing.
9. No sound. No accounts, no storage beyond this device.
10. **Quotations are verbatim and checked.** Every quotation in `src/data/` (voices, Reflection, forces, Grossinger stories)
    occurs in its corpus note character for character; where the app deliberately differs from a note (scan errors,
    misprinted quote marks) the difference and its reason are in `tools/lib/corrections.mjs`. Never edit a quotation, and
    never present a sentence of ours as one. Checks: `npm run check:corpus`.
11. **Material from Grossinger, *Embryogenesis* (2000; corpus note 41)** is marked by what it is. What is checked goes in as
    biology. Textbook retellings carry the words "textbooks describe … not checked against a primary source". His own
    readings are stories marked as his, with his name, quoted verbatim (`node tools/verify-grossinger-quotes.mjs` checks the
    quotations against the note). A story that retires a common story says in "how we know" that the common story is still
    found in books as recent as 2000.

## Loading

The page loads what it shows, not the whole journey (measured with `npm run load`, 1.6 Mbit/s, 150 ms, 4x CPU, 2026-12-21:
front page in English 6.8 s and 1011 KB before, 2.9 s and 216 KB after; in German 10.3 s and 1557 KB before, 4.0 s and 337 KB after).

- **Scenes.** `src/scenes/index.js` knows every scene's id and name (`ORDER`, `sceneInfo`) without its code. `loadScene(id)`
  loads a scene's words in the viewer's language (its catalog group), then its module with the figures it imports;
  `getScene(id)` returns it once loaded. The name in `index.js` must equal the module's `title` (a console error otherwise).
  The shell (`whenLoaded` in `app.js`) loads a scene before entering it, keeps the old picture until then, honours only the
  latest request, and once a scene is up loads the next one on the journey in the background. On page load the one scene
  the address names (chapter 0 for the front page's picture) is loaded before anything is shown.
- **Words.** `tools/i18n.mjs build` writes `src/i18n/<lang>/index.js` as one loader per group. `loadLang` loads
  `START_GROUPS` (shell, figures and the data not marked `lazy` in `data-fields.js`); `loadGroups` the rest. A message is
  placed in a group by where it is used: in an eager group if any uses it; else in the one scene that uses it; a message
  two scenes share goes to `figures`, so that each finds it whichever comes first.
- **Data.** Voices and Reflection are `lazy` in `data-fields.js`: `loadData(group)` in `src/i18n/data.js` loads one with its
  words. The voices (`src/shell/voice-data.js`) come with the first scene; the front page loads them in the background.
  Reflection's text loads when the page is shown.
- **Checks.** `tools/shot.mjs` and the golden pictures wait for `window.womb` (set once the first scene is in);
  `shot.mjs` then loads every scene (`window.womb.loadAll()`) so that acts move between scenes without waiting;
  `--lazy` leaves that out and exercises the loading itself.

## Checking by eye

Machine checks pass on pictures that show nothing, so the check here is a picture: `tools/shot.mjs` loads the real page in
a headless browser, can act on it, saves a PNG and fails on any console error. Any scene state must be reachable from the
address bar (the query form `?scene=…&t=…&clock=…&rung=…&still=1&nodialog=1&seed=…`, or a chapter path with an anchor, see
"The address bar") so that a frame can be reproduced exactly.

The walk and the contact sheet:

    node tools/shot.mjs --url "?x=1" --script tools/acts/walk.mjs --out shots/walk-end.png                   # desktop, 16 pictures
    node tools/shot.mjs --url "?x=1" --size 390x844 --script tools/acts/walk.mjs --out shots/walk-phone-end.png
    node tools/contact.mjs --png      # shots/contact.html (and contact.png): the sixteen desktop pictures in order

The walk goes arrival, dialog, then every scene: one hold-card, one story (the marker and its list), "In words", the scene's
play once, one picture at a telling moment (`shots/walk-<id>.png`, `walk-phone-<id>.png`), "Go on". `WALK_ONLY=c8,c9` limits
it to some scenes.

## What is where

    index.html, src/main.js, src/style.css   the page; main.js only calls the shell
    src/draw/hand.js     the procedural hand: seven standings, contour, stroke, wash, label, tap ring
    src/draw/paper.js    paper ground, grain, the small warm PALETTE
    src/draw/rng.js      seeded random numbers, smoothstep
    src/draw/geom.js     pure helpers every figure and scene shares: TAU, DEG, lerp, clamp, clamp01, smoothstep, smooth01 (unclamped),
                         three hashes kept apart on purpose (hashSin, hashSin2, hash01), polygons (ellipsePoly, polyCentroid, chaikin,
                         pointInPoly), mixHex, Catmull-Rom (catmullPoint, catmull)
    src/draw/measure.js  text width and line breaks in the font the words are drawn in (memoized)
    src/draw/forces.js   the arrows and lines of the layer of forces
    src/shell/           app.js (frame, input, loop, scene actions, insets, seek, env.strip, the voices' wiring, the address bar, the About box),
                         ui.js (panels, markers, the journey ribbon, the voices' card and lists), view.js (rungs), params.js (the query form),
                         address.js (the pretty form: chapter path and anchor; the page /reflection/), address-bar.js (writing the address:
                         one `write(url, push)`), draw.js (the renderer: draws a frame only when something changed), topfit.js (the top bar's
                         folding by measure), modals.js (the shared sheet behind the centring page and About), reflection.js (the page
                         "Reflection"), text.js (dialog, About, the words of the voices layer), strip.js (the shared time strip),
                         meta.js (age words, size words and strip, the band), voices.js (order and fit of the voices)
    0-before/ … 13-arrival/, reflection/   one directory per chapter and one for the page "Reflection", each an index.html with
                         <base href="../"> (generated; keep them in the tree)
    src/scenes/          index.js (registry; ORDER, CHAPTERS with each chapter's `slug`, chapterOf), state.js (grab/put for state()/restore();
                         the clock hold after a drag or key: holdFor, holdKey, clockFree, holdReset; the `reached` latch: latchReached,
                         reachedBit, reachedFrom; fitRung and spanFor), stir.js (the stirred fluid and its flecks, s3 and s4), labels.js
                         (keeping a word on the picture: mostlyOn, inside), c0.js, s1.js .. s7.js, c6.js .. c13.js (the scenes; the two
                         longest in parts that keep the scene's id: c11-geo.js and c11-cards.js; c12-geom.js, c12-plan.js, c12-panels.js,
                         c12-cards.js), the figure modules (table below), hands.js and figuresheet.js (the test sheets)
    src/data/            forces.js (the layer of forces: the arrows of corpus note 45 and four marks of note 47), factoids.js (chapters 0-13,
                         the band, "across the whole journey"; factoidsForChapter), hard.js (every stage of the difficult-experiences
                         catalogue; hardForChapter), voices.js (generated; voicesForScene, voicesForChapter), reflection.js (generated),
                         meditation.js (the centring meditation: title, credit, the full text and the short form)
    src/i18n/            i18n.js, locales.js, data.js, data-fields.js, picker.js, and the built catalogs <lang>/*.js (generated by tools/i18n.mjs build)
    tools/acts/          act scripts for tools/shot.mjs: walk.mjs (the whole passage, one picture per scene; also with --size 390x844),
                         keys (keyboard only, also the centring sheet), fps and forces-fps (frame rates), hash (determinism probe), voices
                         (the layer, scene by scene), permalink (the pretty addresses: Back, anchor edits, every scene saved, reloaded and
                         compared), free (the picture's area with and without the layer), about, reflection, forces, c0-walk / c0-live, and
                         the probes the scene comments name (c10-stages, c10-zoom, c12-fit, c12-prof, s4-hold). An act may start with
                         `// @act url=... size=WxH secs=N`; shot.mjs then needs no --url or --size. One-off probes are not kept: write one in
                         $TMPDIR, run it with shot.mjs --script, and keep it only if a comment or this file cites it.
    tools/lib/           site.mjs (what every tool shares: the root, the corpus path, the local server, the browser, console errors, the act
                         header), corrections.mjs (where the app deliberately differs from a corpus note, each with its reason; the verify-*
                         tools apply it and compare everything else to the character)
    tools/data/          reflection.json (the compiled text of the page "Reflection")
    tools/i18n/          the translations <lang>/*.json, glossary/<lang>.md, messages.json
    tools/               shot.mjs (pictures), serve.mjs, gen-pages.mjs (the chapter directories; `--check` fails when they are stale),
                         lint-text.mjs, contact.mjs (the contact sheet of the walk), run-acts.mjs (npm run acts), build-static.mjs,
                         i18n.mjs, gen-favicon.mjs, gen-voices.mjs and verify-voices.mjs (the data of the voices from corpus notes 40 and
                         46, and the check that it is verbatim and that every invented voice is marked), gen-reflection.mjs and
                         verify-reflection.mjs (the data of the chapter "Reflection" from tools/data/reflection.json, and the check against
                         corpus notes 48 to 52), verify-grossinger-quotes.mjs, c6-zona-ratio.py (the zona measurement chapter 6 cites), and
                         the Python tracers and measurers the figure files cite (c10-montage, measure-*, trace-*)
    tools/golden.mjs     regression pictures: every scene at three rungs, frozen, wide and phone, English and German;
                         --compare <dir> lists the pictures that changed (a refactor must change none); --perf times each scene

**Figure modules** (`src/scenes/`, each with an `// OWNER:` line in its header). Shared modules have no chapter in their
name; owned ones are `figures-<chapter noun>[-<part>].js`. Pure helpers live in `src/draw/geom.js`, not here.

| module | owner | imported by |
|---|---|---|
| figures.js | shared: egg, cloud, sperm | c0, c6, s2-s7, figuresheet, figures2, figures-early, figures-egg, figures-egg-meeting |
| figures2.js | shared: conceptus, whole child, fetus side view | c9, figuresheet |
| figures-egg.js | shared by s3-s7: the egg and what it wears | s3-s7, figures-egg-firstday |
| body.js | shared: fetus, newborn, cord, placenta | c11, c12, c13, figures-womb, figuresheet |
| forces-body.js | shared: arrows on the body from the side | c8, c10 |
| figures-before.js | c0 | c0 |
| figures-parents.js | s1 | s1 |
| figures-sperm.js | s2 | s2 |
| figures-egg-way.js | s3 | s3 |
| figures-egg-meeting.js | s4, s5 | s4, s5 |
| figures-egg-firstday.js | s7 | s7 |
| figures-early.js | c6, c7 | c6, c7, figures-hatching |
| figures-hatching.js | c7 | c7, figures-first-form |
| figures-first-form.js | c8 | c8 |
| figures-form.js | c8 | c8 |
| figures-body.js | c10 | c10, c8, figures-form |
| figures-cord.js | c10 | c10, c11 |
| figures-womb.js | c11 | c11 |
| figures-birth.js | c12 | c12, figures-parents, figures-womb |

Scene ids: `c0`, `s1` … `s7`, `c6` … `c13` (the journey in this order), `hands`, `figures`. The page "Reflection" is not a
scene (see its section); `reflection` is accepted by `?scene=` and `goScene`.

### The address bar

Two forms. The page picks one when it opens.

**Pretty form** (opened at `/`, or at a chapter path without `scene=`): the path is the chapter, `/<n>-<slug>/`, the slug
being the chapter's `slug` in `CHAPTERS` (`0-before 1-parents 2-carried 3-the-egg 4-meeting 5-first-day 6-the-tube 7-hatching
8-first-form 9-found 10-a-body 11-womb 12-birth 13-arrival`); the root `/` is the arrival screen. What the viewer set by hand
is the anchor, `key=value` pairs joined by `&`, defaults left out, so an untouched chapter is just `/3-the-egg/`:

    /4-meeting/#part=2&t=41&clock=hours&zoom=1&voices=1

| key | meaning |
| --- | --- |
| `part` | chapters with more than one scene only: the 1-based place of the scene in the chapter; left out for the first (`/4-meeting/#part=2` is s5, `/5-first-day/#part=2` is s7) |
| `t` | the scene's own seconds (`S.t`: wall seconds, pauses not counted); on opening the shell plays the scene to it |
| `clock` | clock id; left out when it is the scene's default |
| `zoom` | rung index; left out when it is the default (written even then once a scene's own opening glide has run, so that the link does not glide again) |
| `voices` | `1` / `0` = the layer of voices is on / off. Written only once the viewer has set it (in both states); without it the screen's default holds |
| `forces` | the same for the layer of forces |
| `age` | `ga` = the age shown "since the last period" (left out for "since conception") |
| anything else | the scene's own state (see "Scene state in the address"), written only once the viewer has changed something by hand in this scene (the clock, the zoom, the strip, a drag, an action) |

Behaviour: entering a scene by hand (ribbon, "Go on", Begin) does `history.pushState`, so Back and Forward move between
chapters (`popstate`); a change within the scene replaces the entry with `history.replaceState` (at once on pause, on the end
of a drag or scrub, on a clock, zoom, layer or action; otherwise about once a second while running). Editing the anchor by
hand, or following a link that differs only in the anchor (`hashchange`), applies it without a reload. Opening a permalink
shows the dialog "Before you begin" once (unless `nodialog=1`), with the chapter in the linked state paused behind it;
Begin lets it move (with reduced motion it stays paused, as every scene does). With `nodialog=1` it opens paused. The query is
kept as it is (`?nodialog=1`, `?seed=7` …); `scene t clock rung layer voice card panel` are not carried over. Every address
the app writes is absolute and built from the root it found when it loaded (`document.baseURI`), so the app works under any
sub-path (`/womb/3-the-egg/`).

**Query form** (opened with `?scene=`; every tool depends on it, so it never changes and the page never rewrites the address
to the pretty form; if both are present the query wins):
`?scene=s3&t=20&clock=hours&rung=1&still=1&nodialog=1&seed=7&reduced=1&card=egg&panel=hard&layer=voices&voice=2`.
`card` is an element id of the scene or a factoid id (`card=voice` opens the voice on show); `panel` is
`words | legend | hard | stories | centre` (with the layer on also `voices` = "All voices here" and `note` = what the voices
are). `layer=voices` / `layer=none` turn the layer of voices on / off (without it the screen's default holds); `forces=1` /
`forces=0` the layer of forces; `voice` is a voice id or a number from 1 in the scene's order. The developer flags `still`,
`nodialog`, `seed`, `reduced`, `card`, `panel`, `redraw=always` (draw every frame, to compare against the on-demand drawing),
`nomemo=1` (labels drawn directly, not from the label memo) and `memo=1` (keep label pictures even when frozen; used by
`golden --memo`) exist only in the query. Scene-private keys stay in the query too (`s5`: `fold=1`, `run=…`; c12:
`c12=2:0.55`). `?scene=hands` is the test sheet of the seven hands; `?scene=figures` the test sheet of the shared figures
(rungs: sperm, egg and cloud, days 1 to 6, the whole child, side view). Without `scene` the page opens at the arrival screen.

**A deployable copy.** `node tools/build-static.mjs [out-dir]` writes the site as plain files (default `dist/`, not kept in
the tree): `index.html`, the chapter directories, `reflection/`, and the scripts and stylesheet in one folder named after a
hash of their contents (`assets-<hash>/`; nothing inside it is renamed or rewritten). The pages point at that folder, so it
can be cached for good and a browser never mixes scripts of two versions; `_headers` and `.htaccess` carry the two cache
rules (the hashed folder immutable for a year, everything else revalidated). They also carry the security headers on every response: a Content-Security-Policy that allows only the site's own
files (no inline script or style attribute, no eval, no data: URL; keep it so), `X-Content-Type-Options`,
`Referrer-Policy: no-referrer` and a `Permissions-Policy`. The copy also holds `404.html` (with `404.css`; its links are
root-absolute, since it is shown at any address), `robots.txt`, `llms.txt` (for language models: what the piece is, where its data lies, and a request to download it in bulk from GitHub instead of crawling the site) and `og-image.jpg`, the link preview (1200x630, the arrival screen
without its controls). `--plain` keeps the folder as `src/` and writes no rules. `--base /a-beginning/` builds for a
sub-folder of the host (default `/`): the pages need nothing, their addresses being relative, but the 404 page's links,
`ErrorDocument` in `.htaccess` and the paths in `_headers` are read from the domain root and get the prefix. The live copy
at berührungen.com sits at `/a-beginning/`: `npm run build -- --base /a-beginning/`. `robots.txt` and `llms.txt` count only at the
domain root, so in a sub-folder they do nothing unless the root's own files point to them. `node tools/shot.mjs --site dist …` runs
any check against the copy.

**Static hosting.** `node tools/gen-pages.mjs` writes one directory per chapter (`0-before/index.html` …) and
`reflection/index.html`: `index.html` with `<base href="../">` and a comment saying it is generated;
`node tools/gen-pages.mjs --check` exits 1 when one is missing or stale (run it after editing `index.html` or the chapter
list). Nothing else is needed on a plain static host; the host should redirect `/3-the-egg` to `/3-the-egg/`, as
`tools/serve.mjs` does. `tools/serve.mjs` and `tools/shot.mjs` serve the directories and answer 404 for anything that is
not a file.

## Writing a scene

One file per scene, `src/scenes/sN.js` or `cN.js`, plus the figure module it owns. Take the shared pieces instead of copying
them: maths from `src/draw/geom.js`; for a scene with a time strip, the clock hold and the `reached` latch from `state.js`
(`holdFor`, `clockFree`, `holdReset`, `latchReached`, `reachedBit`). Changing a shared file (`index.js`, `src/shell/*`,
`src/draw/*`, `src/data/*`) is a change for every chapter: run the golden check against a baseline. Read `src/scenes/s3.js`
first: it is the reference scene.

A scene file default-exports a **scene object**: plain data plus `create(env)`.

    export default {
      id: 'c8', chapter: 8, title: 'The first form', blurb: '…', built: true,
      hint: 'one short line, shown ~8 s on entering (optional)',
      thresholdText: 'The words beside "Go on" once done() is true',
      clocks: [                     // up to three; rate = world seconds per wall second
        { id: 'beat',  label: "A tail's beat", rate: 0.05, sentence: 'One second here is a twentieth of a second there.' },
        { id: 'real',  label: 'As it happens', rate: 1,    sentence: 'One second here is one second there.' },
        { id: 'hours', label: 'The hours',     rate: 600,  sentence: 'One second here is ten minutes there.' },
      ],
      defaultClock: 'real',
      rungs: [                      // named zoom levels, far to near
        { id: 'cloud', label: 'The cloud', x: 0, y: 0, span: 1500, spanUm: null },
        { id: 'egg',   label: 'The egg',   x: 0, y: 0, span: 300, follow: 1, spanUm: 300 },
      ],
      defaultRung: 0,
      factoids: [{ id: 'fact.4.few-at-the-egg', at: 20 }],  // `at` = seconds since the scene began (wall time, not paused)
      hard: ['hard.con.struggle'],  // ids in src/data/hard.js (or hardIdsForChapter(8)); shown as text under "What can be hard here"
      invented: ['what you made up: tempo, path, count, colour …'],  // public list; keep it true
      create(env) {
        return {
          update(dt, env) { this.t = (this.t ?? 0) + dt * env.clock.rate; },   // dt = WALL seconds
          draw(g, env) {                                                      // g = 2D context in WORLD units
            env.hand.blob(0, 0, 55, 55, { key: 'egg', standing: 'dish', wash: env.palette.apricot });
          },
          elements(env) {           // what can be held, and listed for the keyboard
            return [{ id: 'egg', label: 'The egg', standing: 'dish',
              shape: { type: 'circle', x: 0, y: 0, r: 55 },
              what: 'The egg.', setting: 'human eggs in a dish', how: 'Measured …', source: 'sheet beat 5; note 29 §6' }];
          },
          describe(env) { return 'Words for what is on screen now.'; },
          done(env) { return env.t > 60; },
          // optional: focus() -> {x, y}  (a rung with follow > 0 centres on it)
          //           onDrag({phase:'start'|'move'|'end', x, y, dx, dy, sx, sy, scale}, env)
          //           onHold({x, y, sx, sy, scale}, env) -> true to consume the hold (no card)
          //           actions(env) -> [{id, label, pressed?, disabled?}] and onAction(id, env): ordinary buttons in the control bar
          //           voiceMoment(env) -> string | null: for the layer of voices, which part of the scene the picture is at
          //           forces(env) -> [...]: for the layer of forces (see its section)
          //           state() -> {key: number} and restore(obj, env): what the viewer set by hand, for the address (see below)
        };
      },
    };

**`env`** (one object, updated every frame; do not keep copies): `width, height, dpr`; `t` seconds since the scene began
(wall, pauses excluded); `clock {id,label,rate,sentence}`; `seed`; `rng` (a seeded generator for `create`: `rng()`,
`rng.range(a,b)`, `rng.int(n)`, `rng.gauss()`); `boil` (integer, changes about every 1.2 s, 0 under reduced motion /
`still=1`); `breath` (0..1, period 4.5 s); `reduced`, `still`, `paused`; `view {x, y, span, scale, cx, cy, rungIndex, settled}`
(`scale` = CSS px per world unit, already smoothed between rungs; `cx, cy` = screen position of the view centre); `palette`;
`hand`; `free {x0, y0, x1, y1, w, h, cx, cy}` (the area guaranteed clear for the picture, CSS px: see "The regions"; never
read the DOM or CSS variables), `regions` (the rest of the screen) and `insets {top, bottom, left, right}` (only the two
bars: the header's foot and the controls' top); `toWorld(sx, sy)`, `toScreen(x, y)`; `screen((g, free) => {...})` runs a
block in screen pixels (CSS px, hand at scale 1) so that text and gauges can sit in the free area.

### The regions

The shell lays the screen out once; scenes keep to it.

- `env.free` is the picture's own area: it already leaves out the header, one row for the hint and the age line, the age
  and size column (open, on a wide screen), an open panel's column (a wide screen, 1000 px and more: the panel stands at the
  right under the age block and ends above the strip; on a phone it hangs from the top bar down to the strip and covers the
  picture, never the strip), and the bottom stack. `env.view.scale` and `rung.span` count across the shorter
  side of `free`; the camera centres on it. A scene that fits its own camera (`updateRungs(env)`, called by the shell before
  each frame and after each seek) fits to `free`, never to the window.
- The bottom stack, from the controls up, each in its own row: the controls; the "Go on" box (only once the scene is done);
  the band line (scenes that have `band()`; the row is as tall as the longest text so far); the scene's own time strip (the
  scene says how many 74 px rows it needs with `stripRows: n`, a number or `(width, height) => n`). `env.regions.strip` =
  `{x0, x1, y0, y1, line}` (`line` is where `env.strip` puts its line by default), `.band`, `.goOn`, `.controls`, `.top`,
  `.row` (the hint row), `.meta` (the age and size block, or null) are in CSS px. The free area glides when a row appears
  (the "Go on" box) or a panel opens or closes; under reduced motion and in seeks it jumps.
- `env.regions.voices` is the margin of the layer of voices, or null when the layer is off: `{x0, x1, y0, y1, mode}`. With
  the layer on the shell takes it out of `env.free`: a column at the left on a screen 1000 px wide or more (`mode: 'col'`,
  220-268 px, the free area starts 26 px after it) or a row above the strip's row on a phone or a narrow window (`mode: 'row'`,
  as tall as the voice needs, at most 114 px on a phone; the free area ends above it). A scene needs to do nothing: it fits to
  `env.free` as always. It never draws there.
- The control bar: Pause is at the right end of it (the last control in the Tab order; on a phone at the right end of the
  first row). While paused nothing moves by itself (clocks, ambient motion, the boil, the voices), but the viewer's own hand
  still works: dragging the strip, the arrow, Home, End and Page keys on it, a drag on the picture, a scene's action buttons
  (Earlier / Later ...), Go closer and Step back. After such a change the shell runs one step of no time (`update(0, env)`),
  so a scene must apply strip and drag changes either in `onChange` / `onDrag` / `onAction` or in an `update` that works with
  dt = 0, and must not read the pause itself.
- Top right: the age (one line, or the size if there is no age). It opens to both counts, the switch and the size strip; open
  by default on a wide screen, where the picture keeps out of the column; one line on a phone, where opening it covers the
  picture only while open.
- The one quiet marker at the left edge appears when a story or finding becomes available and opens a short list of the ones
  available in this scene. No counts, no badges. "Worth knowing" in the header lists all that have come up.
- A scene with `updateRungs(env)` has its camera settled after `?t=` seeks, so `still=1` pictures are right.

**Actions and the opening**

- `actions(env)` is asked about four times a second and after each press; the shell makes one button per entry in the control
  bar (keyboard- and touch-operable; `pressed` sets `aria-pressed`; `disabled` greys it) and calls `onAction(id, env)`. Use it
  for plays that must not depend on a hold or a drag (S5 "Turn the page" and "Another crossing", S6 "Show one wave", S7
  "Earlier/Later in the day"). Drags and holds keep working beside them.
- `opening: {rung, at}` on the scene object: the scene opens on `defaultRung` (the framing the previous scene ended on) and
  after `at` seconds the camera goes to `rung` by itself, unless the viewer has already moved it (S4, S5, S7).
- `hint` is one short line (about 80 characters). It leaves after 8 s or at the first drag (a tap leaves it; under reduced
  motion it waits for the first drag or Resume) and comes back for 8 s whenever the viewer pauses. The same row says, for a
  moment, "Hold anything to ask how we know." after a tap on something that answers a hold, and the zoom level's name after
  a step of the zoom where the name is not shown beside the buttons (a phone; a scene with its own buttons).
- Each factoid belongs to one scene. Once opened anywhere it does not announce itself again.
- Seek (`?t=`, `simulate()` in `src/shell/app.js`) takes whole 1/30 s steps and then the exact remainder, so the scene time is
  the asked one at any clock rate; the scale bar's fade is decided at once. Same URL, same pixels (check with
  `tools/acts/hash.mjs`).

**The journey: chapters, age, size, band, the strip** (all optional; the shell does the drawing and the words)

- *Chapters.* The journey has chapters 0–13 (`CHAPTERS` in `src/scenes/index.js`: number, short name on the ribbon, title,
  scene ids). Chapters 1–5 are the first chapter's seven scenes (1 = s1, 2 = s2, 3 = s3, 4 = s4 and s5, 5 = s6 and s7). The
  passage runs c0 → s1 … s7 → c6 … c13; "Go on" follows it. A scene carries `chapter: n`. Chapters with several scenes show
  them as a second row of chips under the ribbon; up to 1180 px wide (a phone, a small window) the ribbon is a compact form
  (previous, current chapter with an openable list, next; the list opens at the current chapter). A new chapter needs only
  its own file.
- *The phone's top bar.* Up to 700 px wide the top bar is the title, the menu button (☰, `#t-menu`, "Menu") and the
  chapter switch. The tools (In words, How it's drawn, Worth knowing, What can be hard here, Voices, Forces, A quiet moment) and the language
  picker are the menu's dropdown, one per row, over the picture: the bar keeps one height whatever a scene adds. A tool
  pressed in it closes it; so do Escape, a tap outside and the button again. A panel opened from it gives the focus back to
  the menu button.
- *The phone's controls.* Up to 700 px: the scene's own buttons in a row of their own (when it has any); then one row of
  the zoom pair as − and + (their words, "Step back" and "Go closer", stay their names for screen readers), the clocks (a
  long clock name takes two lines rather than a row more; only where even that does not fit, as with three German clocks,
  do they take two rows, two to a row: `fitClocks()` in app.js) and Pause, as wide as the longer of "Pause" and "Resume" so
  the row keeps its size when the label changes (`labelPause()`); under it the clock's sentence on one line (a tap, Enter
  or Space shows all) and About. The zoom level's name (`#rung-name`) is hidden from sight but not from screen readers, and
  said in the hint row on each step. On a wider screen, a scene's own buttons and the clocks are set apart by a dotted line.
- *Data of the chapter.* `factoidsForChapter(n)` (its own, the band's for chapters 8–13, and the "across the whole journey"
  ones that reach it), `ownFactoidsForChapter(n)`, `bandFactoids()` from `src/data/factoids.js`; `hardForChapter(n)` and
  `hardIdsForChapter(n)` from `src/data/hard.js`. A scene lists the ids it uses (`factoids: [{id, at}]`,
  `hard: hardIdsForChapter(12)`); the hard panel groups a long list under its stage headings (`stage`), shows `what` first
  and, apart from it, `reading` (what a school of prenatal psychology says, with whose reading it is; `lineage: true` marks
  an entry that is wholly a reading). Never show a `reading` as a fact about the child.
- *Age: two clocks.* `age(env) -> {days} | {weeks}`, optional `uncertain: true`. Always **since fertilisation** (embryology
  counts so; pregnancy and clinics count from the last period, two weeks more: a 28-day cycle with ovulation on day 14, which
  can be off by days for one woman). The shell shows it quietly at the top right in plain words with a switch "since
  conception" / "since the last period" and writes "about" when `uncertain` is set (use it where the source does not say
  which zero it uses, or counts from ovulation). From chapter 6 on every scene should give one. A source's own convention is
  never silently moved: put the source's figure in the card and let `age` carry the conversion.
- *The whole child's size.* `size(env) -> {wholeMm, innerMm?, wholeLabel?, innerLabel?, innerName?, setting, source,
  standing?, standingWords?, how?}`. Millimetres; `wholeMm` and `innerMm` may be a number or `[low, high]`. Sizes are of the
  whole child (placenta, sac, membranes and cord included); `innerMm` is the embryo or fetus (`innerName` names it, e.g. "the
  disc inside"). The shell prints a line of words ("The whole child: …"), the setting beside it, and a small true-proportion
  log strip from 0.1 mm to 1 m with a filled mark (whole) and a ring (inner); a click opens its card (setting, source). Give
  only measured values, with their setting; if you give nothing, nothing is shown. `standing` (default `woman`) sets the hand
  of the mark: use `specimen` for preserved specimens (the hand writes the words itself).
- *The band "what comes through the cord"* (chapters 8–13). `band(env) -> {text, standing}`: one line of words about what
  reaches the child now, under a stroke in the hand of its standing, at the bottom of the free area. Dates are in the chapter
  table's band paragraph: plasma and gland secretions first; the mother's blood among the villi only from about weeks 10–12
  from the last period. Return `null` when there is nothing to say.
- *The time strip.* `env.strip({from, to, value, ticks: [{at, label, up}], unitLabel, readout?, standing?, onChange(v, phase),
  x0?, x1?, y?, until?, max?, step?, alpha?, interactive?, key?})`, called in `draw`. A line with labelled ticks and a mark,
  drawn in screen pixels in the hand of `standing` (default `dish`); `value` is where the mark stands; `until` stops the drawn
  line early; `x0, x1, y` place it (CSS px; default: along the bottom of the free area), `readout` replaces the words
  `"<unitLabel>: <value>"`. A drag that starts on the strip moves the mark (`onChange(value, 'start' | 'move' | 'end')`)
  before it can reach your `onDrag`; one invisible slider over it takes the arrow keys (`'key'`, `step` per press, Shift ×5,
  PageUp/PageDown ×10, Home/End) and tells screen readers the value, with the label of a tick the mark stands on. A scene
  that draws its own readout (and passes `readout: ' '`) gives the slider its words in `ariaLabel` and `ariaValue` (c11).
  The keys ↑ / ↓ move it from anywhere in the scene ("The keyboard"). Nothing moves unless the scene does it in `onChange`;
  hold still while it is moved (S7 sets its `dragAt`). It returns `{x0, x1, y, xOf(value)}`.
- *Shared figures, second set* (`src/scenes/figures2.js`, read-only; see the comments at its top for the hands and the
  locators): `drawConceptus(env, {x, y, stage, key, tag, rot, hatch, hatchAngle})` with `stage` one of `CONCEPTUS_STAGES`
  (egg, cells2, cells4, cells8, morula, blastocyst, hatching) in micrometres, the shell and cells in the `dish` hand and the
  cavity and inner cell mass dotted; `drawWholeChild(env, {x, y, unit, sacMm, amnionMm, embryoMm, yolkMm, placentaMm,
  placentaThickMm, cordMm, villi, placentaAngle, curl, headFrac, limbs, …})` (sizes in millimetres, `unit` world units per
  mm, a part with no size is not drawn, outlines dotted unless the scene passes `standing`); `drawFetusSide(env, {x, y,
  length, headFrac, curl, limbs, angle, flip, eye, tail, standing})`, a flat side-view silhouette, invented in shape; it
  returns the places where a cord or stalk attaches. The sheet `?scene=figures` has them (rungs "Days 1 to 6", "The whole
  child", "Side view").

### The layer of voices

On by default on wide screens, off on phones; `src/data/voices.js`, `src/shell/voices.js`.

What it is: things people said or wrote about their own beginnings, and sentences invented by us. Corpus note 40 holds
statements said in regression sessions (verbatim, with locators); corpus note 46 adds constellation work, primal therapy and
breathwork, dreams, small children's words as their parents or practitioners reported them (speaker `second-hand`), artists'
and authors' own accounts, practitioners telling of their own births, and a number of sentences invented by us. Never evidence
of what a child goes through; the layer says so in its own note, and every statement is marked with who says it. It is the
"lineage" standing: crayon, a second hand, ultramarine (`PALETTE.layer`), in a margin of its own, never drawn into the picture.

- *Data.* `VOICES`, one object per statement: `id` (`voice.<chapter>.<n>`; those of note 40 keep their numbers, in order, and
  those of note 46 continue the numbering per chapter: ids are used in addresses), `chapter` (0-13), `scenes` (scene ids;
  chapter 4 is s4/s5, 5 is s6, s7 has none), `moment` (plain words, shown under the voice), `phase` (the key a scene's
  `voiceMoment` can return), `text` (verbatim, original language; for an invented voice our sentence, in English), `lang`,
  `gloss` (the note's English gloss, verbatim; the margin shows the gloss with "translated from German" and the card has the
  original), `speaker` (`client` | `author-self` | `paraphrase` | `second-hand` | `invented`) and `speakerWords` (the words
  shown: "a client, in regression", "a two-year-old boy, as his mother told it", "Invented by us, after a therapist's account
  of a client" ...), `notRegression` (dreams, children's statements, autobiographies, talks), `setting`, `assignedBy` (who
  placed it at this stage), `quality` (the note-writer's own label; not shown), `who`, `source`. An invented voice also has
  `invented: true`, `basis` (the narrated passage it rests on, verbatim, in `basisLang`, `en` | `de`; no English gloss of a
  German basis is held). Helpers: `voicesForScene(id)`, `voicesForChapter(n)`, `VOICE_BY_ID`, `VOICE_THIN` (remarks on stages
  with few statements; the counts in them are computed). The file is generated: `node tools/gen-voices.mjs` writes it from the
  two notes (the moments, phases and scenes of note 46's entries are the table `M46` in that script, guarded by the first
  words of each text). The generator applies the typesetting corrections of `tools/lib/corrections.mjs` to the notes and
  sets our own words around the quotations (moment, who speaks, setting, assigned by, quality) in American spelling and
  punctuation; the quotations and source lines stay as the notes have them. Voices taken from later reading notes (52, 57,
  58, 60 to 66) are held in note 46 under their own source ids. `node tools/verify-voices.mjs` checks that every verbatim
  `text` and `gloss` occurs in its note character for character, that every invented voice's basis occurs in note 46 and its
  text stands there under `kind: invented (ours)`, that no verbatim voice does, that every blockquote of either note is one
  voice, that ids run on, and that an entry whose source row in note 46 names one of the reading notes 60 to 66 occurs in
  that note too (text and gloss, part by part at ` … `).
- *Invented voices.* Marked wherever a voice shows, so that one is told from a quotation at first sight: the who-line reads
  "Invented by us, after ..." with a small dotted outline round the word "invented" (`.vinv`) in the strip beside the picture,
  in the list "All voices here" and at the top of the card; a dotted pencil line (the `invented` hand) runs under the
  statement in the strip; the aria text and "In words" begin "Invented by us, not a quotation" / "A voice ..., invented by us,
  not a quotation"; the card shows "What the source tells:" with the basis (a German one marked as German) and the source
  line. A verbatim voice never carries any of these.
- *The hook.* A scene may have `voiceMoment(env) -> string | null`, a key that voices carry in `phase`: c7
  `wall | implanting`, c11 `floating | cord | crowding` (voices also carry `twin`, `mother`), c12
  `onset | opening | canal | emergence`, c13 `breath | cord | held`, s2 `start | way | waiting`. The voices of the scene come
  in the note's order with those of the current phase first, then the rest; nothing is sorted by how strong it is. Without the
  hook the scene's voices are in the note's order.
- *Behaviour.* The default is decided once, when the page opens: on if the window is 1000 px wide or more (the margin is then
  a column at the left), off on a phone or a narrow window (it would be a row that takes picture height); it is not flipped
  by resizing or rotating. It holds in every chapter and for every way of arriving. The switch "Voices" in the top bar
  (`aria-pressed`) turns it on or off; what the viewer chose stays from scene to scene in the session. Once the viewer has set
  it the address carries it in both states (`layer=voices` / `layer=none` in the query form, `voices=1` / `voices=0` in the
  anchor); without the parameter the screen's default holds, so a copied address restores what the viewer had on any device.
  The note "What these voices are" never opens by itself: it opens only from "About these" (five short paragraphs; the voice
  itself still marks every invented sentence). One voice at a time, set as text on the page (not drawn: text zoom, reader view, selection and
  screen readers reach it) in the crayon's handwriting font, in the lines `fitText` fitted to the margin in the largest size
  that fits (a long one is cut with "..." and whole in the card; a line still wraps if the viewer's text size makes it
  longer); the canvas draws only the margin's edge and, under an invented one, the dotted line. Under it who speaks and what
  it is placed at; for screen readers that and the hint to open it are the statement's description, and an invented one
  begins with "Invented by us, not a quotation:". "Another voice" and the back button, or the key `v` and `Shift+V`, move by hand. Turning the layer on,
  entering a chapter and "Another voice" each show a voice of the chapter picked at random (none twice until all have been
  shown); while the layer is open another random one fades in every 20 seconds, never while paused or behind a dialog, and
  not while it is being read: the pointer on the margin, the keyboard's focus in it (`:focus-visible`; a click's focus does not
  count), or its card or list open. The next comes 8 s after the reading ends. In a
  still picture (`still=1`) the order is the note's, so that a picture can be repeated. A tap or click on the voice, a hold, Enter or Space opens
  its card (with a mouse its words can also be selected; a click that ends a selection opens nothing); "All voices here" lists the scene's statements by moment (and says so where there are few); "In words" carries
  the voice, marked as a voice (or as invented).
- *Marks elsewhere.* Entries of "What can be hard here" and stories with `lineage: true`, and the `reading` parts of hard
  entries, carry the crayon mark and the words "a school's reading".
- *Text.* Everything the viewer reads is in `src/shell/text.js` (`VOICES_UI`; a few sentences about the layer are in the
  dialog before the journey) and in the data. `tools/lint-text.mjs` also reads the words around the statements (not the
  statements).
- *Check.* `tools/acts/voices.mjs` walks the layer, scene by scene, at both sizes; `tools/acts/free.mjs` prints the free area
  with and without it.

### The layer of forces

On by default wherever a scene has arrows, on every screen; `src/data/forces.js`, `src/draw/forces.js`,
`src/scenes/forces-body.js`.

What it is: arrows, and two kinds of line, for the growth movements, "fluid" flows and restraints that Erich Blechschmidt
read from series of sections through preserved embryos (corpus note 45: his arrow table by stage, the grade of each
placement, the standing), and, in four marks, for the same kind of reading by a later author in his line, Jean-Paul Höppner
(*Life as a Verb*, 4th ed. 2025; corpus note 47: finds H04, H05, H08, H09). Two authors' readings, inferred from shapes,
never a measurement: Höppner's rest on preserved embryos and on Blechschmidt's reconstructions of them, drawn by him as
schematics, and he did not see them in living embryos. The "lineage" standing: crayon, ultramarine, over the picture only
when the viewer turns the layer on, never in the ink or pencil hands. Every mark names its author on its card; Blechschmidt's
marks must not read as Höppner's, nor his as Blechschmidt's.

- *Data.* `FORCES`, one entry per arrow placed: `id` (`force.A25`, a second placement `force.A25.c10`), `arrow` (the note's
  block), `scene`, `view` (rung ids), `range` + `unit` (`hour` c6, `day` c7, `stage` c8 and c10; c10 counts a stage from its
  start to just before the next) + `ramp` (it fades in and out by stage, never by the clock), `kind` (FLOW FP GP PULL RES BEND;
  CORR for A18), `directed: false` (he names the force here but gives it no direction: a line without a head),
  `approximate: true` (the part is not drawn in this scene: a thin, lighter mark placed roughly) with `placed` (the landmarks
  the rough place was derived from), `by` (absent = Blechschmidt, note 45; `hoeppner` = note 47: the card, the setting and the
  "How we know" line follow it), `name` (at most six words), `says` (his reading, in plain words; Höppner's start with his
  name), `limits` (only where a mark has one: a plain sentence the card adds about what the drawing cannot show), `attested`
  (`figure` he shows it at this stage and view | `words` he describes it | `transferred` we placed it from a neighbour; as note
  45 section 4 grades the placement), `words` (the author's own words, verbatim from the note of its author, at most two
  sentences; three for Höppner's), `today` (where present-day embryology stands, only where the note gives it), `source`.
  Nothing is added that the note does not hold; a direction is never invented: where the note gives none, the mark is a line
  without a head, and where it gives no force (A05, the zona) nothing is drawn.
- *The scene method.* `forces(env) -> [{id, from:[x,y], to:[x,y], via?:[[x,y]...], kind, spread?, alpha}]` in the scene's own
  world units, anchored to the places the scene draws with (c8: the disc's outline, groove, `sectionPlaces`, the stalk of
  `geomA`, the side view's `bodyAt`; c10: `bodyAt`'s neural tube, heart, head, limb buds, cord; c7: `implantGeometry`; c6: the
  cells `drawEarlyConceptus` returned), so that the arrows move with the drawing. `placeForces(sceneId, viewId, value,
  {id: () => items})` picks the arrows of the view and the stage. `draw` is untouched; the shell draws the items after it.
- *The signs* (his key, note 45 section 2d): FLOW a tailed arrow with dashes running along it (on `env.t`: still while paused
  and under reduced motion); FP a small free arrowhead (fluid pressure); GP an arrow with a bar at its tail, fanning with
  `spread` (growth, faster than its surroundings); PULL a thick arrow (growth pull); RES two arrows toward each other from
  `from` and from `to` (slower growth, a restraint), with the BEND arrow where the note gives the bend that results; BEND a
  curved arrow along `via`. His outlined arrow (main direction of growth) is not used. Two marks are ours: a **line without a
  head**, in the crayon colour and weight of the arrows, for a force he names without a direction (`directed: false`), and a
  **thin line** (weight 0.34 of the arrows', lighter, smaller head where it has one) for a part the drawing does not show
  (`approximate: true`), placed roughly from the landmarks named in `placed`. `placeForces` adds `directed` and `thin` to each
  item; a RES item may carry `reach` (a pair that presses from its two ends). Their cards say "He names this force here but
  gives it no direction, so it is drawn as a line." and "The part this concerns is not drawn here; the thin line marks roughly
  where it lies." On c10's body rung the thin marks fade when more than about eight signs lie on the body and are left out on
  a phone. A small legend of the signs on show stands at the lower right of the picture. c10's face rung carries A27, A31, A32
  (placed on the front face's features, kept by `draw` in `_ffBox`/`_ff` and converted to the world), the hand rung A41 (the
  digit rays of the two plates, from `handParams`).
- *Behaviour.* The switch "Forces" in the top bar, after Voices, only in scenes that have `forces(env)` (c6, c7, c8, c10);
  `aria-pressed`; independent of Voices. On by default for every way of arriving and every screen size; the switch turns it
  off, and off stays off for the session across chapters. Address: no parameter = on; once the viewer has set the layer by
  hand it is written in both states (`forces=1` / `forces=0` in the anchor and in the query). On: the arrows over the picture,
  a line under the hint (a row of its own, taken out of the free area; the standing notice) with the button "About these
  arrows" (the note, seven sentences, opens only from that button, never by itself), a hold on an arrow (or on its name in "In
  words") opens its card (name, what he reads, "Drawn in the crayon line: one author's reading", Setting, How we know, His
  words, where present-day embryology stands, Source), and "In words" gains a sentence per arrow on show. Off: nothing is
  drawn, nothing is asked of the scene, the same pixels and texts as without the layer. Text: `FORCES_UI` in
  `src/shell/text.js` and the data file; `tools/lint-text.mjs` reads both.
- *Placed and left out.* Placed: c6 dish (A01 A03 A04); c7 (A07 A08 A11 A12, A09); c8 plan, section, whole child and side
  views; c10 body rung (a phone keeps A25 A28 A40 A34), face and hand rungs. Left out, with the reason in the data or the
  note: A02 and A05 (no direction), A06 (the drawn egg lies free in the cavity), A10 and A13 (transferred or tiny), A15 (node
  and rod not placed on the lengthways cut), hidden structures (A33, A35, A37, A38, A42 to A51 where not drawn thin).
  Höppner's marks (`by: 'hoeppner'`): H04 c8 plan view, stages 6.7 to 8.4 (`figure`): the stream inside the disc, four arrows
  from the tail end toward the head end, fanning out; a mark of its own, not a second direction on A12 (Blechschmidt's flow
  along the stalk keeps its id, content and author; H04 begins where A12 ends, inside the disc). H05 c8 body and whole-child
  views, stages 6.5 to 7.5 (`words`; resolves A17, left out for lack of a direction): two curved arrows, the tail end down
  toward the yolk sac, the head end up into the amnion; the drawing keeps the disc flat there, and the card says so. H08 c8
  side view, stage 11 to 11.4, and c10 body rung, stage 11 (`words`; resolves A22): a pair of curved arrows by the heart; the
  shift to the left is not drawn (a side view cannot show it) and the card says so. H09 c10 body rung, stages 13 to 23.99
  (`words`, thin, `approximate`, `placed` from the heart and the liver; left out on a phone with the other thin marks): the
  diaphragm plate seen edge-on between heart and liver; the angle between his three pictures is ours; c10 ends at his last
  picture, and what he adds (the space behind the plate becoming the chest cavity) is in the card, not drawn. Not placed from
  note 47: H06, H07, H10 to H12, H01 to H03 (nothing to draw, no stage, no new direction, or a posture).
- *Standing.* Never drawn or worded as a measurement or a fact. Note 45 section 5 gives what is accepted today (mechanical
  forces in the closing of the neural tube), what is explained otherwise (signalling) and what is contradicted; the cards say
  it only where the note does.
- *Tools.* `tools/acts/forces.mjs` (on by default, hidden where there are no arrows, the note closed until its button, the
  address silent until the switch is used and then explicit in both states, the card by a real hold, off gives the same pixels
  as a fresh off state; also `--size 390x844`; and the check on the words: every quoted sentence of every mark occurs word for
  word in the corpus note of its author, note 47 for `by: 'hoeppner'` and note 45 for the rest), `tools/acts/forces-fps.mjs`
  (frame rates with the layer off and on), the permalink case (h) in `tools/acts/permalink.mjs`, the Tab / Enter / Space path
  of the switch in `tools/acts/keys.mjs`. Picture:
  `node tools/shot.mjs --url "?scene=c8&nodialog=1&still=1&rung=3&t=218" --out shots/forces-c8.png` (c8's `t` on the weeks
  clock: stage = 6 + t * 0.01466).

### The chapter "Reflection"

No number; `src/data/reflection.js`, `src/shell/reflection.js`, `REFLECTION_UI` in `src/shell/text.js`, `#reflection` in
`index.html`.

What it is: a page after chapter 13 that lists what schools of prenatal and birth psychology say can repeat later in life when
a stage was overwhelming and never met (ways of relating and behaving, the body, struggles, sentences people say), by stage.
Every line is a school's claim, never a finding about the child; it shows who says it (always), and opening it shows the
quotation (a German one with its English gloss and the original marked German), what research shows and does not where there
is a line on it, and the source. What a well-met passage is said to leave comes last in each section, under its own label.
"How to read this" stands before the lists and cannot be folded.

Besides the patterns the page holds a different kind of line: **needs**, what a beginning needs from those around it, and
whose it is to give (the mother's own holding, the partner, the carers, the society), from Franklyn Sills (*Being and
Becoming*, 2009; corpus note 49), Thomas Harms (corpus note 50; German with an English gloss) and Franz Ruppert with
co-authors (*Frühes Trauma*, 2014; corpus note 51; German with an English gloss); a few lines from Kafkalides (corpus note
52). Needs are authors' statements, not claims about later life, and they are shown apart: general needs in a section "What a
beginning needs" after the contents and before the stages (the first entry of the contents; no chapter link; the two lines
that what fails early does not break a person's being and that what was not given can still be given later come last), and
stage needs inside their section, after the patterns and after "Where it went well, or was met later", under the small label
"What this time needs from those around it". A need shows its text and who says it (the school's blue), always; opening it
shows the quotation and the source. A need has its own look: a tinted ground (`--paper-hi`), a brick rule at its left edge,
and the words "what it needs" where a pattern has its kind. The opening has three paragraphs (the second and third, from
Sills, say who holds a beginning and what it needs; "We are all responsible" stands there), and the closing words begin with
Sills's, then Harms's (what fails a beginning is a widespread social deafness, not a private matter), then the older two.
Further lines from notes 49, 50, 51 and 52 stand among the patterns in their sections, and from the notes read in December
2026 (60 to 66): Boadella's three layers (The first form), Brekhman's snakes (The cord round the neck), Grof on the planned
cesarean (with his own qualifier) and on what a well-met birth and the return to the mother's belly leave (Cesarean; Head out,
then body; Arrival), Jane English's resource side of the cesarean, Somé's missing welcoming village (Arrival), Alberti's
placenta that carried the unwanted child (Not being wanted); and two needs, Somé's village receiving a pregnancy (Found) and
Leboyer's slow hands (Arrival).

- *Wired as a mode of the shell, not a scene.* `S.mode === 'reflection'`, with `S.scene` and `S.inst` null: nothing in `ORDER`
  or `CHAPTERS` changes, so the walk, the keys and the permalink acts that iterate scenes are untouched. `body.reflecting`
  hides the tools (In words, How it's drawn, Worth knowing, What can be hard here, Voices, Forces), the controls, the age block, the
  hint, the marker and the panel; their handlers do nothing in this mode (Centre stays). The canvas draws only the paper.
  `enter()` of any scene leaves the mode.
- *The ribbon.* `buildRibbon(..., {extra})` adds the chip "Reflection" after 13, without a number, set apart by a gap and a
  dotted rule; on a phone it is a row at the end of the list and the next step after chapter 13. `goScene('reflection')`
  opens it. The chip opens at the top, where "How to read this" is.
- *Address.* `/reflection/` (a directory made by `tools/gen-pages.mjs`, which `--check` covers), `/reflection/#s-12-2` for a
  section (the section ids of the data), and `?scene=reflection` (with the same anchor). The anchor follows the section in
  view or the one chosen (`replaceState`; leaving to a chapter and Back returns to it). The dialog "Before you begin" comes
  first for either address (`nodialog=1` skips it, as everywhere). Each section with a chapter has the link "to chapter N".
- *Data.* `tools/data/reflection.json` (the compiled text, resting on corpus notes 48 to 52 and 60 to 66; a line names its entry in
  `note48`, `note49`, `note50`, `note51` or `note52` (a line from two entries joins them: "T17, T52"), or, for notes 60 to 66,
  which have no entry ids, the number of its candidate in the note's "Candidates for A Beginning" (`note64: "C10"`); a section's `needs[]`
  and the top-level `needs[]` hold the needs: `{text, who, quote, [quoteLang, quoteGloss,] source, note49 | note50 | note51}`;
  a German need shows as a German pattern does) -> `node tools/gen-reflection.mjs` -> `src/data/reflection.js` (generated; do
  not edit). `node tools/verify-reflection.mjs` checks that every quotation and gloss occurs in its note character for
  character (whitespace normalised) and that every cited entry exists; for note 51 and notes 60 to 66 the German quotation only (its gloss is
  ours). The JSON is the source: an edit made only in the generated file is lost at the next run (on 2026-12-21 fifty such
  edits, the American spelling and punctuation of the text and one OCR correction, were carried back into the JSON). A quotation that is not found is reported, never changed. `tools/lint-text.mjs` reads the words around the
  quotations.
- *Act.* `tools/acts/reflection.mjs` (desktop and `--size 390x844`): the general needs after the contents, the stage needs
  under their label after the patterns, a need's who unopened and its quotation opened, a need with a German quotation (gloss
  shown, original marked German), and the three-paragraph opening; the walk ends with a visit.

### The centring meditation

`src/data/meditation.js`, `CENTRE_UI` in `src/shell/text.js`, `#centre` in `index.html`.

A quiet sheet the viewer can open before the journey and at any time in it. Before the journey: "Not now" in the dialog
"Before you begin" opens it, and closing it returns to that dialog (nothing is paused there, because nothing runs). In the
journey: "A quiet moment" in the top bar (it was "Center"), after Voices, reachable by Tab and Enter, or Shift pressed alone, or Escape with nothing open ("The keyboard"). In a scene, opening it pauses the journey; closing
it (Escape, or "Return to the journey") leaves the journey paused with Pause showing "Resume". The sheet covers the whole page
on the paper ground and shows the whole text at once: a title, the paragraphs in one well-spaced column, an optional credit
line, then the line "If something came up, write it down." The column scrolls inside the sheet with a visible scrollbar
(wheel, touch, arrows, PageUp/PageDown, Space; the text has focus, and Space does not toggle the pause). No steps, no timer,
no sound. `MEDITATION = { title, credit, paragraphs, short }`: the full text before the journey, the short form in a scene.
The two places in the body are called bottom and top, with below (the ground) and above (the space over the head) added; the
credit line keeps the reference to Castellino's exercise, whose own wording is not used. Address: `?scene=s3&nodialog=1&panel=centre`.
`tools/acts/keys.mjs` covers it from the dialog and in a scene.

### Scene state in the address

`state()` and `restore(s, env)`, optional; `src/scenes/state.js` has `grab` and `put`.

A permalink must restore what is on screen. The shell restores the scene's seconds by playing it to `t` at the clock in the
address (`simulate`), which is exact only if the clock and the zoom never changed and nothing was dragged. So once the viewer
has touched the scene, the shell also writes `state()` into the anchor, and after the replay calls `restore(s, env)` and one
step of no time. Rules:

- `state()` returns a small plain object of numbers (or short strings): the scene's own world time (`T`, `D`, `w` …), the
  position of whatever the viewer moved (a fold, a stage, a stroke), the sticky `reached` flag as `r`, and what is animated by
  hand and would not come back from a replay (a wave on show, a mark set by the viewer: its age, so that it fades on
  schedule). Not the wall seconds (`life` is the shell's `t`), not what `create` makes from the seed, not anything `draw` can
  compute. Keys must not be `part t clock zoom voices forces age` (a scene's world seconds is `wt` where `t` is taken).
- `restore(s, env)` gets values from an address anyone can edit: every key may be missing or wrong. Clamp (`put`), ignore what
  is not a finite number, clear what is absent (a demo that is not in `s` is not running), recompute what depends on the
  values (`reached`, the sperm of S2), set `dragAt` back to a time that does not hold the clock. It runs once, after the
  replay; it must not read the pause.
- Both are plain data in and out: no DOM, no clock, no `Math.random`. A scene without them is restored by the replay alone.

Restored exactly (the picture is the same to the pixel, checked by `tools/acts/permalink.mjs`): the world time and manual
position of every scene, the clock, the zoom, the layers, the age count. Restored only nearly: the sperm of S2 pulled by a
drag (they are let go), the stirs of S3 and S4 (let go), the tail phases of s2's crowd and the rungs' label fades when the
clock was changed late (they come from the replay at the last clock), a drag in c10 and a voice in c11 (only while they still
show: their age is kept), the ring of a tap (never kept), the viewer's open panels and the age block's open state.

### The About link and box

`ABOUT_UI` in `src/shell/text.js`, `#about` and `#about-link` in `index.html`, `src/shell/app.js`.

One link, "About", small type in `--soft`, stands at the bottom of every view and `placeAbout()` (called from `layout()`)
moves the one element: under "Begin" on the arrival screen, at the end of the clock group in the control bar (Pause stays the
last control) in a chapter, and as the last thing on the page "Reflection", after the list of works. It opens a box in the
look of the dialog (description, the source code link to github.com/embryogenesis/a-beginning, "report an error" to its
issues, "Contact and imprint" with the imprint and privacy links, the no-cookies line, "Literature" with the link to the literature corpus (github.com/embryogenesis/prenatal-psychology-corpus), "Datasets" with the credit and
licence of every dataset an outline or measurement is taken from, the version, "Close"). A new dataset gets its entry in
`ABOUT_UI.datasets`. The version is `VERSION` in `src/version.js`: `dev` in the working tree; `npm run build` writes the day of the build into its copy as `vYYYYMMDD`. The box joins
`S.modal` (nothing advances, the picture's keys and pointer do nothing), traps Tab, closes with Escape, its button or a click
on the backdrop, and returns focus to the link; it changes neither address nor scene. Its links (the repository, the association's site, the
datasets and their licences) are the only links that leave the page: `target="_blank" rel="noopener noreferrer"`, never followed by an act.
`tools/acts/about.mjs` checks all of it (also `--size 390x844`). On a phone, where the clock row is full (c12, s5), the link
takes a line of its own under the controls (about 26 px).

### The keyboard

Every control is reachable by Tab, Enter and Space. The first Tab stop of a chapter is "Skip to Pause", seen only while it
has the focus. These shortcuts work on every screen size; the interface does not list them (it stays quiet), this section
does. All in `src/shell/app.js` (the handler after "The keyboard"), none while a sheet or the dialog is open (they have their
own keys), none with Ctrl, Cmd or Alt held, and no letter while the focus is in a field (the language list types ahead).

| Key | What it does | Where |
|---|---|---|
| Space | pause / resume (on a focused button Space presses that button instead) | a scene |
| ← or P | the previous chapter (from Reflection: chapter 13) | a scene, Reflection |
| → or N | the next chapter (from chapter 13: Reflection) | a scene, Reflection |
| 0 – 9 | that chapter, at its first scene, as its chip does (10–13 have no key of their own) | a scene, Reflection |
| C | open or close the chapter list (where the compact switch is shown, up to 1180 px) | a scene, Reflection |
| Shift, alone | open the centring sheet (pressed and let go within 600 ms, no other key or click in between) | a scene |
| Escape | close what is open: the centring sheet, About, a panel or card, the chapter list, the menu; the dialog read again; before the journey, the dialog back to the front page. With nothing open in a scene: open the centring sheet (so Escape opens and closes it); a sheet opened by Escape or Shift gives the focus to no button when it closes, so Space then resumes | everywhere |
| ↑ / ↓ | the time strip later / earlier, one step (Shift: five); not while the focus is in a panel, the chapter list, a field or on the strip itself (which takes them anyway) | a scene with a time strip |
| + / − | go closer / step back | a scene |
| V / Shift+V | another voice / the previous one | a scene, Voices on |
| W | In words, open or close | a scene |
| H | How it's drawn (the seven hands), open or close | a scene |
| K | Worth knowing (the stories that have come up), open or close | a scene |
| F | Forces on or off (where the scene has the layer) | a scene |
| M | the menu (phone) | a scene |
| ← → ↑ ↓, PageUp/PageDown, Home/End | along the time strip, while it has the focus (Shift: five steps) | the strip |

The arrows leave the chapter alone while the focus is on the strip, in a field or in the language list. An Escape that
closes something (the chapter list marks it with `preventDefault`, a panel stops it) never also opens the centring sheet. In the centring
sheet and About the arrows, PageUp/PageDown and Space scroll the text. `tools/acts/keys.mjs` checks them.

### Things that are not obvious

- *World units are yours.* A rung's `span` is how many world units fit across the shorter side of the free area; `spanUm`
  says how many real micrometres that span is, **only where the docs measured it**. `spanUm: null` means no scale bar at that
  rung. The shell draws the bar (firm ink, since it is a measure) and picks the round length. S3 uses micrometres as world
  units, which makes sizes honest.
- *Your scene owns its world time.* `update(dt)` gets wall seconds; advance your own time by `dt * env.clock.rate`. Things
  that should stay alive at any clock (specks, breathing) advance by plain `dt`, as S3's `life`. Under the clock setting "The
  hours" a lap that takes minutes must still read; decide per scene.
- *`draw` must be a pure function of state and env.* Never call `Math.random` or read the time in `draw`. The same seed and
  `t=` must give the same pixels (check: `tools/acts/hash.mjs`). Use `env.rng` in `create` and `env.boil` via the hand.
- *Give every shape a `key`.* The hand seeds its wobble from (seed, key, boil); without a key the n-th call of the frame is
  used and wobble jumps when the order changes.
- *Standing is the line.* `env.hand.contour(pts, o)`, `blob(cx,cy,rx,ry,o)`, `stroke(pts, o)`, `wash(pts, o)`,
  `label(text,x,y,o)`, `mark`, `blobPoints`, `offscreen(box)`. `o.standing` is one of
  `woman dish animal specimen invented unseen lineage` (see the table above). `dish`, `animal` and `unseen` write their words
  beside the shape when it is big enough (`tag: false` suppresses, `tag: 'text'` overrides, `tagSide`, `note`, `species`).
  `wash: true | colour` adds the wash (crayon hatch for `lineage`). Line weight and wobble are in screen pixels: do not scale
  them yourself. Colour is yours: take it from `env.palette`; the standing never changes with it.
- *Weakest thing wins.* A shape that combines a measured and an invented part is drawn in the weaker hand. Anything you made
  up goes in `invented` and is drawn dotted.
- *Cull.* The hand skips shapes entirely off screen, but a wash of a huge polygon still costs; test the far and near rungs
  (`tools/acts/fps.mjs`).
- *`elements(env)`* is called at every hit-test and when the list opens; shapes are in world units and may move:
  `circle {x,y,r}`, `ring {x,y,r0,r1}`, `rect {x0,y0,x1,y1}`, `ellipse {x,y,rx,ry}` (no slop), `poly {pts}` or
  `{polys:[…]}`, `paths {paths, r}`. Later entries lie on top. Tiny shapes get 14 px of slop. Every element needs `what`,
  `how`, `source` and, if you can, `setting`; a `standingWords` string overrides the plain-words name of the standing ("Seen
  in living mice").
- *A tap only points.* The shell makes the ring; you get nothing for a tap (on something that answers a hold, the hint row
  says how to ask). A hold (500 ms) opens the card of the topmost element, and a pencil ring closes round the finger while it
  is under way (only where something answers it); on empty paper it asks nothing. Your own play goes through `onDrag` (and, rarely, `onHold`).
- *Factoids.* Ids from `src/data/factoids.js` and the second at which the marker appears. Place two to four; they never pause
  or block. `describe(env)` should change only when the picture changes in kind. It is read twice: in "In words" (a polite live region
  on the description only, rewritten at most every 5 s as the scene runs) and, with the band line, in a hidden paragraph that
  opens the scene's main region (`#scene-desc`; not live, read when reached).
- *Reduced motion.* The shell starts the scene paused and skips glides and boil; read `env.reduced` if your scene also has
  ambient motion of its own.
- *Shared figures* (`src/scenes/figures.js`, read-only): `drawEgg(env, {x, y, key, tag, gap, polarBody, zonaTint})`,
  `makeCloudCells(env.rng)` + `drawCloud(env, {x, y, cells, life, loosen, stirAt})`, and
  `drawSperm(env, {x, y, angle, phase, mag, key, color})` (always in pencil, `SPERM_STANDING`: its shape and size are
  textbook; a scene's count, path or colour for it is invented and gets its own dotted line, never a dotted sperm; below ~140
  px length the head is drawn larger and darker so that it reads) draw the egg, cloud and sperm the same in every scene;
  constants (`EGG_R`, `ZONA_T`, `SPERM_*` ...) carry their locators in comments. World units are um. Draw the cloud before the
  egg. Optional extras default off; the gap, polar body and zona tint are invented. See `?scene=figures`.
- *Never call the pictured course "normal" or "right"*, and never draw loss, risk or intervention: put them in `hard` (text
  only).

## Performance

Measured in headless Chrome at 1280x800 with software raster (`npm run golden -- --perf`), so absolute numbers are higher
than on a laptop with a GPU; the ratios hold. Script is 2 to 5 ms a frame in every scene; the rest of a frame is the browser
painting the canvas (strokes, washes, the paper). The figure modules themselves are 0.1 to 3.6 % of a frame; caching their
geometry would not pay. The hand is 7 to 17 %.

- **Draw only when something changed.** Every scene's `draw` is a function of its state (probe: three direct draws of a paused
  frame hash the same in all scenes). So `src/shell/draw.js` draws a frame only after something marked it dirty (layout,
  clock, pause, input, a font arriving, the tab coming back) and for 8 frames after that, because a few caches (labels in
  c10, layers in c8 and c12) draw an element directly the first time and from a picture later. A scene whose `draw` reads
  anything that changes outside its state breaks this: a paused picture will not update. `?redraw=always` draws every frame,
  to compare.
- **The paper.** The ground gradient is painted once per size and copied; the grain pattern is made once per canvas.
- **Text.** `measure.js` memoizes widths and line breaks; the number formatters and the segmenter are made once per language.
- **Labels.** A hand-drawn label is drawn glyph by glyph, which is costly. The shell's hand keeps a picture of each label it
  has drawn (keyed by everything the label depends on, including the boil) and draws the picture next time; between boils it
  builds a few of the next boil's pictures ahead. A picture differs from a direct label by at most 3 levels at glyph edges, so
  the memo is off under `still=1` and reduced motion; `?nomemo=1` turns it off, `?memo=1` keeps it on in a frozen picture.
  A change to what a label depends on must go into the memo key; `npm run golden:memo` catches a label drawn wrong.
- **Checks.** `npm run golden -- --perf` times every scene; `tools/acts/fps.mjs` and `forces-fps.mjs` give frame rates;
  `tools/acts/hash.mjs` the determinism of a frame.

## The scenes

Sixteen scenes, walked from the arrival to the end of chapter 13. What each shows, in one line, and what the play is:

- **c0 Before.** The egg fixed at the centre, at every zoom. The line runs from week 4 after the daughter's own fertilisation,
  in her mother's womb, through her birth (her mother moves aside and leaves the picture) to her age of 51: she lies, sits,
  stands, grows and ages round the egg; the father comes in once she is grown. Closer: the womb or pelvis, the ovary as a night
  sky of egg cells, the one egg; and the ten weeks of a sperm. Figures in `figures-before.js`; checks `tools/acts/c0-walk.mjs`,
  `c0-live.mjs`.
- **S1 The parents' meeting.** Two bodies in section; the uterus rises, the gel sets and loosens. Play: drag, clocks.
- **S2 Carried, then waiting.** A crowd of sperm carried up in waves; a few wait in the tube. Play: drag touches sperm.
- **S3 The egg's own way.** The egg in its cloud on a loop seen in mice. Play: drag stirs the water.
- **S4 A few arrive.** Six sperm, three work through the cloud to the shell. Play: drag, the camera follows.
- **S5 Through the shell.** One sperm crosses the shell. Play: "Turn the page", "Another crossing".
- **S6 The touch, the joining, the first pulse.** Head taken in over 37 minutes (dish); a calcium wave. Play: "Show one wave".
- **S7 The first day, and rest.** The day in the dish beside the tube's white picture. Play: the shared strip, "Later".
- **c6 Down the tube.** Cleavage to the blastocyst in a dish beside the egg carried in the tube. Play: the strip of hours.
- **c7 Hatching and implantation.** Days 5 to 12 in a dish, in preserved specimens and in a woman (three lanes under the
  picture). Play: the strip, "Later day", "Try to choose the place" (it cannot be chosen).
- **c8 The first form.** Stages 6 to 13 in three drawings: the whole child, the disc from the back, the disc cut across. Play:
  the strip of stages.
- **c9 Being found.** Her count and its count side by side, with the sac measured on scans. Play: the day on her line.
- **c10 Becoming a body.** Days 35 to 58 (the line reaches back to 30): limbs, face, first movement. Play: the strip; a drag
  across the wall of the sac.
- **c11 In the womb.** Weeks 10 to 40 with her body around, the placenta and cord, the beating marks. Play: the strip, "Stroke
  her belly", "Her voice", "A voice outside".
- **c12 Birth.** One birth in section: the opening, then the head's way, with small plans of what was measured. The head's way
  is marked in the four steps of a school (Emerson, Sills, Castellino; corpus note 44): crayon marks and names on the strip,
  the step named beside the picture, a dotted plane across the canal (top, middle, bottom of the pelvis), the head's turning
  back and the shoulders in the small plan. Play: the strip (hours, then the course drawn), "Earlier step" / "Later step",
  "One wave now" (the opening). The reading of each step (what the school says it imprints) shows only with the layer of
  voices on, as "a school's reading": a crayon line and a card. Pelvic shapes and their supposed correlates are not shown.
- **c13 Arrival.** The first hour and a half after birth, on her chest. Play: the strip, "Earlier/Later". A crayon line over
  the strip carries the school's fourth step through the hour (card "The school's fourth step"). The last scene: no "Go on".

## Known limits

- Phones: the header is four rows tall and the controls two or three; with a strip and a band the picture area is about 300
  px tall (c8, c9, c12 are the tightest). The clock sentence shows two lines; a tap shows all.
- With the layer of voices on (a phone's choice), a phone loses 70-120 px of picture (the free area of the tightest scenes,
  c7, c8, c9 and c12, falls to about 170-190 px; `tools/acts/free.mjs` prints the sizes); c12's small plans are then crowded.
  The voices' margin on a phone shows two lines of a long statement, the rest in the card.
- c12: on a phone the plate is small; the folded limbs in the canal are still busy. c11: at term the cord is behind the arm.
- c12, the school's four steps: the marks on the line and the pace of the steps are ours (the strip's position is not the
  drawing's station; `uOf` maps one to the other); the plane lines and the shoulder bar are drawn, not scanned; on a phone the
  strip carries only the numbers of the steps and the planes have no labels; with the layer on, a phone shows "a school's
  reading, hold here" and the reading in its card; "One wave now" is on the first page only (the controls would wrap).
- c13: the mother is drawn in the same dotted hand as the child; the pillow and the bed are quiet washes.
- c8: B and C (the disc from the back, cut across) are small beside A; at their small size their labels crowd. The heart's
  first tissue and the germ cells on the yolk sac are a few pixels across at the first rung; they read at "The body inside its
  sac". c10: the gut's small coil reads as speckle at the whole-child rung.
- The first scenes' hard lists were curated scene by scene and differ from the chapter table (s3, s5, s7).
- The cloud of cells is not carried into c6 (a faint gel stands for it for the first hours).
- The shared figures are schematic; the fetus silhouette is not anatomical.
- S5 with the page open on a phone: the body's picture is small. S2 on a phone: the crowd is small.
- Two statements differ between sources: the turning of the egg ("one to three times a minute" in `fact.4.the-dance`; "one
  turn in 0.4-2 minutes" in S5's cards). Both are shown as the sources give them. The whole child at day 7 is 0.3-0.45 mm in
  the docs; c7's card says which two specimens and their longest sides. The placenta's weight is 500-600 g (textbook) in c11
  and c12 and 650-700 g untrimmed in c13; each card says which.
- Ages: c8 shows the middle of the 1987 and the 2010 ages; the other chapters count from fertilisation as stated in their
  cards.
- While paused, a scene's glides (s5 "Turn the page", s6 "Show one wave") do not run: they are plays in time, not moves along
  a timeline.
- The crayon handwriting uses a handwriting face the system has (Bradley Hand, Segoe Print, Chalkboard SE ... then `cursive`);
  no font is loaded.
- Not built: sound, scanned hand marks, session mode, alternatives to the course drawn, the layers of other lineages,
  right-to-left languages.
