<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Working on A Beginning

Rules for anyone changing this project, person or coding agent. The how-to for
the code is [`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md); the editorial
reference is in [`docs/`](docs/). Read [`docs/SAFETY-AND-ETHICS.md`](docs/SAFETY-AND-ETHICS.md)
and [`docs/DECISIONS.md`](docs/DECISIONS.md) before changing anything a viewer
reads or sees.

## Where things are

- The site, at the top level: `index.html`, plain ES modules on one canvas, no
  build step, no runtime dependencies. The numbered folders (`0-before/` …) and
  `reflection/` are generated chapter pages. `src/scenes/` one module per scene, `src/draw/` the
  hands and figures, `src/shell/` the page around the picture, `src/data/`
  facts, hard things, voices, Reflection, `src/i18n/` the language layer and
  built translations, `tools/` checks and the translation workflow.
- `docs/` — vision, safety and ethics, standing decisions, the timeline, the
  literature review, the corrections, the catalogue of difficult experiences,
  and two research fact sheets the scenes cite.
- `../prenatal-psychology-corpus/notes/` — the reading notes every fact and
  quotation rests on ("corpus note NN §X"). Read-only from here: never edit the
  corpus or the library texts, not even to fix a scanning error; report it.

## Content rules

1. **Never invent a figure, a quotation, a page number or a source.** Every
   number shown is taken from a corpus note or a doc, with its setting (in
   women, in a dish, in mice, preserved specimens, not known) and its locator.
   If it is not there, it is not shown as a fact. A missing locator stays
   missing; mark it, do not guess it.
2. **Standing is carried by the line.** Seven hands in `src/draw/hand.js`
   (`woman`, `dish`, `animal`, `specimen`, `invented`, `unseen`, `lineage`);
   nothing drawn claims more than the weakest thing it shows. What we made up
   (tempo, path, colour, count) goes in the scene's `invented` list and is drawn
   dotted.
3. **The seams between lineages stay visible.** Biology, a school's reading and
   a person's words are never merged into one statement. A school's reading
   carries the school's name and is shown in crayon, apart from the drawing;
   it never says in the indicative what the child feels.
4. **The pictures show the undisturbed course; hard things are named in
   words**, at their stage, never drawn. The drawn course is never called
   normal or right.
5. **Responsibility, not blame.** Name hard things plainly. Where responsibility
   is the subject, name the supporting environment and society (partner,
   family, helpers, institutions), never stop at the parent. No "nobody is to
   blame" formulas and no piled-up disclaimers. Keep out predictions of illness
   or fate, wrong physiology and insulting labels.
6. **The child includes its periphery**: cloud and shell, later sac, placenta,
   membranes and cord. Sizes, growth and zoom are of the whole child; say
   "embryo proper" or "fetus" when only the centre is meant.
7. **Draw the living child.** Specimens are dead and fixed: figures from them
   keep that label; prefer living measurements (ultrasound, dish time-lapse)
   where they exist; apply a shrinkage correction only if a source gives one.
   Outlines and positions measured or traced from the datasets under
   `models/`, the de Bakker atlas included, may be shipped as plain
   coordinates, with each dataset's credit as its licence asks; the datasets' own files and images are not shipped
   (`docs/DECISIONS.md` §1).
8. **One warning, once**, in the dialog before the journey; no consent
   questions after it. Pause stops everything and nothing resumes by itself.
   Reduced motion is respected. No sound, no accounts, no cookies, nothing
   loaded from other sites.
9. **Quotations are verbatim**, in the author's spelling and punctuation, with
   their source. `npm run check:corpus` checks them against the notes.

## Language

- Interface and content text is American English. Docs, code comments and
  READMEs are British English. Quoted words keep their authors' spelling.
- Every user-facing string goes through `tr()` / `trx()` / `trn()`; the English
  text is the message id. Translations are informal and accurate, keep the
  field's technical terms, and avoid stock machine phrasing. The corpus, docs
  and READMEs are not translated. Workflow: `docs/DEVELOPMENT.md`, "Languages".
- Changing an English string changes its id: carry the change into every
  language (`node tools/i18n.mjs extract`, then `check --stale`) in the same
  change.
- Tone of viewer text: plain, concrete, no hedging stacks, no flourishes.

## Before calling a change done

From the top of the repository:

    npm run check            # pages, translations, text lint, built catalogues
    npm run check:corpus     # quotations and voices against the corpus
    node tools/golden.mjs --out <dir-before>       # 144 frozen pictures, before the change
    node tools/golden.mjs --out <dir-after> --compare <dir-before>
    npm run golden:memo      # label pictures against fresh drawing
    npm run walk             # every scene, desktop; walk:phone for 390×844

The browser checks run headless Chrome (Playwright) and fail on any console
error. Act scripts in `tools/acts/` do nothing when run with plain `node`; run
them through `tools/shot.mjs --script` or `npm run acts`, and read the exit
code. A change to drawing is checked by looking at the pictures, not only by
the exit code.

## Reporting

The owner reads results as a designer and practitioner. Report what changed in
the piece — what a viewer sees, reads or does — in plain words; keep
measurements and mechanisms for commit messages and the docs.
