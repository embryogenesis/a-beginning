<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Prior work and models — inventory and lessons

Research-phase note for A Beginning, written 2026-11-28. It inventories the
two existing prototypes (`atlas/`, `game/`), the shared `corpus/`, the local
`library/` tooling and the mirrored datasets in `models/`, and records what
their own documents say went right and wrong. It proposes no architecture and
contains no code.

**How this was produced.** Read: `atlas/README.md`, `TASKS.md`, `AGENTS.md`,
`docs/{ARCHITECTURE,DECISIONS,DATA-SOURCES,VOLUMES,GEOMETRY,IDEAS,ROADMAP,REVIEW-2026-11,INTEGRATION,ACCESSIBILITY,DELIVERED,LIBRARY}.md`,
the first 160 lines of `EPISTEMOLOGY.md` plus its heading list, six
`docs/verify/` reports in part (`digital-fetus-library`, `amira-volumes`,
`fetal-series-sweep-repositories`, `fetal-series-sweep-collections`,
`lifespan-geometry-sources`, `nih3d-id-sweep`); `game/README.md`, `TASKS.md`,
the main design spec in part (§1, 2, 5, 6–9, 11, 22, 24) and the first lines
of every plan; `corpus/README.md`, `TASKS.md`, `types.ts`, `warrant.ts` and
outlines of `prenatal.ts`, `gestation.ts`, `lifestages.ts`, `carnegie.ts`,
`sources.ts`; every `models/*/README.md`, the `_local/` survey files, and
`nih3d-index`. Not read: `STUDIED.md`, `THE-NAME.md`, most of `EPISTEMOLOGY.md`,
most `verify/` reports, the game plans beyond their headers, the MANIFEST.json
files (the READMEs are generated from the same manifest). Three things were
checked against bytes rather than docs: the NIfTI headers of the CRP pregnancy
phantoms, the label table at the head of one Digital Fetus Library deck, and
the string table of `CRP_descriptive_info.xlsx`.

**Age convention used here.** `pf` = post-fertilisation (the convention of
`corpus/src/data/carnegie.ts`, where birth is day 266, and of
`prenatal-psychology-corpus/catalog/MOMENTS.md`). `GA` = gestational age from last
menstrual period = pf + 2 weeks. Where a source does not state its convention,
that is said.

---

## 1. What each prototype is

### 1.1 `atlas/` — "Embryogenesis"

**What it is.** A WebGPU atlas of the whole human lifespan (conception to
death) on one timeline, with one continuous zoom across forty-two decades of
scale (nucleon to cosmic horizon), overlaid with the structures of biodynamic
osteopathy: midlines, three tides, fulcra, zones A–D, and a million-particle
"fluid body". Its README says "This is not an anatomy atlas!". AGPL-3.0-or-later;
176 commits, 2026-11-20 to 2026-11-27; repository private, not deployed
(`DECISIONS.md`, "The atlas repository is private, and that is load-bearing").

**What it achieved** (`DELIVERED.md`, `README.md`):

- A running renderer in which every shader compiles and every scale renders.
- About 250 cited records in seven epistemic registers, 39 longform essays, a
  71-entry glossary, 77 sources, BibTeX/CSL export.
- Timeline with coloured register bands, scale ruler, info drawer with
  citations, 16 named views, 3D picking, shareable URLs, sonification, a
  rhythm oscilloscope, a performance panel with automatic quality ladder.
- Measured geometry on screen for three spans: six NIH Carnegie surface
  meshes (CS12–23), the KCL fetal heart, 26 CRP postnatal body phantoms with
  heart wall.
- A canvas text equivalent, keyboard navigation, reduced motion, computed
  contrast tests.
- A dataset-mirroring pipeline and four file-format readers (AmiraMesh,
  NIfTI, X3D, MCNP), plus a partial U3D reader.
- An external five-reviewer critique, recorded with verdicts.

**Where it stalled** (`TASKS.md`, `DELIVERED.md`, `REVIEW-2026-11.md`):

- **The embryo is still a stylised eight-parameter morph** except at six
  snap-point stages. Nothing before CS12 is measured geometry.
- **`fetal-boundary`: blocked.** Between CS23 and birth the body is the
  parametric morph; the only candidate measured deposit cannot be oriented
  left-right.
- **`gravid-body`: not started.** The mother is `sdHuman` with a uterus sphere
  unioned in; the cord is a schematic helix. The four CRP pregnancy phantoms
  are built as fields and "Nothing reads them".
- **The review's central finding was only partly answered.** Three of five
  reviewers concluded the corpus and verification apparatus are the
  contribution and the renderer "a demonstration of it that currently works
  against it".
- Two accessibility items need a human with assistive technology; German
  Blechschmidt terms unverified; about ten docs still describe pre-split paths.

**Stack and tooling.**

| | |
|---|---|
| Language / build | TypeScript ~7.0.2 strict, Vite ^8.3.8, Node ≥ 22, zero runtime dependencies |
| Tests | Vitest ^5.1.1 (+ jsdom); 35 test files; `npm run check` = `tsc --noEmit` + unit suite |
| Renderer | WebGPU only, no WebGL fallback. One full-screen SDF raymarcher (`field.wgsl`) serves seven scale layers; no depth buffer; everything emissive; layers composite coarse-to-fine; HDR `rgba16float` target, bloom, ACES. Compute pass advects ~1M particles; GPU atomics count boundary crossings |
| Zoom | Camera never dollies; zoom is `log10(metres across viewport)`; per-layer scale computed in f64 on the CPU |
| Shaders | 8 WGSL passes + 9 chunks, `#include` preprocessor with cycle detection; uniform block generated from one field list (TS setters and WGSL struct from the same declaration) |
| Measured geometry | Offline tools convert meshes/label volumes to SDF 3D textures, written outside the repository |
| Headless GPU verification | Deno with `--unstable-webgpu`, sandbox off: `check:shaders` (real driver compile), `check:render` (real renderer, 98 probes, pixel readback, brightness/coverage/clipping columns), `check:tide` |
| UI | Plain DOM, no framework |
| Licences | AGPL code; CC0 for authored geometry and stage descriptors; MIT for `tools/` |

### 1.2 `game/` — "The House Under the Sea"

**What it is.** A 2D WebGPU game about biodynamic osteopathy in the idiom of
*Crayon Physics Deluxe*: crayon on paper, a drawn stroke becomes a rigid body
that also blocks a simulated tide; the player's task is to stop doing. Eight
chapters planned. AGPL-3.0-or-later; 144 commits, 2026-11-26 to 2026-11-28.

**What it achieved** (`README.md`, spec §11, §22–24):

- Design spec approved; the corpus extracted into its own repository with
  history as "Phase 0".
- Engine foundations: staggered-grid fluid on the GPU (advection, viscosity,
  variable-coefficient Jacobi pressure solve), CPU rigid bodies as disc chains,
  two-way coupling, reachability pass, procedural paper grain, subtractive
  pigment / "light removes darkness" compositing, a rhythm ladder that reads
  rates from the corpus, five optional sensor channels (eye, posture, room
  sound, pressure, motion) with a privacy model.
- 273 unit tests, 44 GPU checks, nine probe scripts (spec §24.8).

**Where it stalled.** README status: "There is no game here yet, only the
pieces a game needs." No chapter exists. On 2026-11-27, after a day of fully
green checks, the owner opened the page and reported "nothing is moving,
nothing is breathing, nothing is happening … now i don't even know what this
is meant to be or become any more" (spec §24). Open at the time of reading:
the central chapter-3 mechanic is unresolved (a drawn house is four separate
bodies and the tide carries it apart, §11); the specified cursor drift was
never built (`TASKS.md`, `cursor-drift-specified-but-not-built`); the
`neutral` gate is inert (`field-settle-gate`), which blocks chapters 2 and 6;
the tide's shape fights the side walls (`tide-shape-fights-the-side-walls`).

**Stack and tooling.** Same base as the atlas (TypeScript ~7.0.2, Vite 8,
Vitest 5, Deno 2.9.8 for GPU probes, WebGPU only), plus one runtime
dependency, `@mediapipe/tasks-vision` (Apache-2.0), served locally. Uniform
generator and WGSL preprocessor were re-created rather than imported;
`test/boundary.test.ts` asserts the game imports nothing from `../atlas`.
Planning was done with spec and plan documents under `docs/superpowers/`
(3 specs, 13 plans, about 700 KB).

### 1.3 `corpus/`

Not a prototype but the part both depend on: about 250 cited records, the
register/warrant/citation types, `validateCorpus()`, the scale ladder, clocks,
timeline warp, subjects, permalinks, bibliography generators. Split out on
2026-11-23 and made its own repository on 2026-11-26 (95 commits of preserved
history). No runtime dependencies, no build step, 23 test files. One module
(`longform.ts`) still depends on Vite and the DOM (`corpus/TASKS.md`).

---

## 2. Lessons

Each item names the file and section it comes from.

### 2.1 Recorded as right

| # | Lesson | Source |
|---|---|---|
| R1 | **Register and citation on every record, enforced by a validator that runs in tests and at startup.** Never invent a page number, a quotation or a measurement; omit the field and say so. | `atlas/AGENTS.md` "The one rule that matters"; `corpus/src/data/types.ts` |
| R2 | **Warrant is a second axis, orthogonal to register**, with a default per register and written reasons for every override. "A citation proves someone said something; it does not grade the statement." | `REVIEW-2026-11.md` §1; `corpus/src/data/warrant.ts` |
| R3 | **Everything the project invents is tagged and listed exhaustively.** | `AGENTS.md`; `EPISTEMOLOGY.md` "Everything this project made up" |
| R4 | **Facts travel, expression does not.** Read, measure and cite any dataset; ship only what the licence permits. A licence verdict answers three questions separately: shippable, readable, citable. | `DATA-SOURCES.md` "How to state a verdict", "Where the line falls" |
| R5 | **Author own geometry from cited facts and dedicate it CC0.** It is parametric, so it is continuous in time, and every parameter is attributable. | `GEOMETRY.md` "The way out", "Why this is better than it sounds" |
| R6 | **Never interpolate geometry between measured specimens; crossfade appearance only.** Nearest measured shape is drawn unaltered. | `DECISIONS.md` "Nothing is interpolated…"; `VOLUMES.md` "Crossfade appearance…"; `REVIEW-2026-11.md` §4 |
| R7 | **Registration of measured geometry is rigid plus one uniform scale, never non-rigid, and is itself tagged as authored.** An unregistered volume is `undefined`, not identity. | `VOLUMES.md` "What a registration transform may contain" |
| R8 | **The licence gate is structural.** No dataset or voxel artefact enters the repository unless permitted; builders refuse rather than warn; a test fails if one appears. NC assets may be deployed non-commercially but not committed to an AGPL tree; ND assets may be mirrored verbatim but no adaptation may be published. | `DECISIONS.md` "NonCommercial assets…", "No voxel data…"; `REVIEW-2026-11.md` §6 |
| R9 | **Query repository APIs and read the licence field; do not trust web search or a paper's text.** Web search found none of eight verified deposits and twice misreported a licence. Re-verify the licence live before download. | `DATA-SOURCES.md` "Method note", "The mirrors" |
| R10 | **Read the bytes before building on a dataset.** Label names lie (CRP `Fetal Skin` is a bladder), headers lie (brain atlas `pixdim` is 1,1,1), file numbering lies (fetus library), descriptions lie (NIH "stage 23" on five of six entries), plausible totals hide mislabelling (CRP six-year heart). | `models/*/README.md` notes; `verify/digital-fetus-library.md` |
| R11 | **Headless pixel-readback verification through Deno catches what a syntax check cannot** (bind-group mismatch, misaligned offsets, invisible layer, saturating exposure). Run the npm script and read the exit code; never grep its output. | `AGENTS.md` "Verification"; `INTEGRATION.md` |
| R12 | **The render core takes a device and shader strings and never imports the DOM or the bundler**, which is what makes R11 possible. | `ARCHITECTURE.md` "Dependency rules"; `tools/README.md` |
| R13 | **Generated uniform layout from one declaration**; shared shader chunk for anything two passes must agree on. | `AGENTS.md` "Decisions that look wrong and are not" |
| R14 | **A text equivalent of the canvas built from the same state and pure functions the renderer uses**, throttled on discretised fields, naming register and warrant. | `ACCESSIBILITY.md` "What works" |
| R15 | **Task hygiene:** slugs not numbers; a task entry gains links, not paragraphs; done is deletion; docs state the current position, the git log holds history; no drifting counts in prose. | `DECISIONS.md` "Retire ordinal roadmap numbering"; `AGENTS.md` "Conventions" |
| R16 | **The library stays physically outside every repository**; phrase searches run against the flattened copy. | `docs/LIBRARY.md` |
| R17 | **Specimen provenance and consent are stated once, in the README.** | `DECISIONS.md` "Specimen provenance…"; `atlas/README.md` "Where the embryological data comes from" |
| R18 | **Corpus as its own repository once a second consumer exists**, with history preserved. | `DECISIONS.md` "Promote the corpus…" |
| R19 | **Game: "the hand carries the register."** In a hand-drawn piece, the drawing hand (crayon / pencil / a third hand) signals the kind of claim; citations sit as marginalia in real DOM. | game spec §1, §7, §9 |
| R20 | **Game: a 25-word cap per quotation enforced by a test**, public-domain sources preferred where interchangeable. | game spec §8 risk 4 |

### 2.2 Recorded as mistakes

| # | Mistake | Source |
|---|---|---|
| M1 | **"The disclaimers are in the text; the image is in the glow."** Additive emissive rendering with register carried by hue made a refuted law and a measured stage look like the same kind of object. Hue is a category signal and cannot carry confidence. | `REVIEW-2026-11.md` "The one finding all five reviews converged on" |
| M2 | **Provenance was mistaken for warrant** until the review; the validator checked only that a citation resolved. | `REVIEW-2026-11.md` §1 |
| M3 | **A sceptical claim without a citation** ("poor reliability") stood for months; the real figure (ICC −0.02) was stronger. "An absence of checking that happened to look like rigour." | `REVIEW-2026-11.md` §2 |
| M4 | **Licences read by name instead of by text, in the restrictive direction.** NC and ND were treated as one restriction; "restricted" was read as "unusable"; a CC0 fetal heart atlas was recorded as DUA-gated; a CC BY deposit sat as "unverified". | `DATA-SOURCES.md` opening, "Redistributable verbatim…", "The fetal period"; `GEOMETRY.md` opening |
| M5 | **Geometry that could not be seen was reported visible.** A heart unioned into a body SDF contributed at most 8 of 255. "Any claim that it will be visible wants an A/B probe." | `ARCHITECTURE.md` "No depth buffer"; `DECISIONS.md` "Each heart is drawn as its own pass" |
| M6 | **Two layers drew the same organism** (maternal layer's conceptus and the embryo layer) a hand's breadth apart late in gestation; fixed with a special case, "there is no general mechanism". | `ARCHITECTURE.md` "Two layers may not draw the same object" |
| M7 | **A verification run looked healthy while 20 device errors per frame went unreported** for four commits, because output was grepped. | `AGENTS.md` "Verification" |
| M8 | **The roadmap became four document kinds at once** (573 lines; one item 266 of them); ordinal numbering meant three things; test counts in prose were wrong four times. | `DECISIONS.md` "Retire ordinal roadmap numbering"; `AGENTS.md` |
| M9 | **German field names were drafted without the text** and none of nine could be found in it. | `types.ts` `nameDeVerified`; `TASKS.md` `german-field-names` |
| M10 | **The CS9 spatial transcriptome has no usable coordinates in the files**; a coordinate reading was built and withdrawn. | `models/cs9-…/README.md` |
| M11 | **Eleven retries of a failing upload** where a two-second 1 MB test would have discriminated the hypotheses. | `DATA-SOURCES.md` "The mirror that needed a fast connection" |
| M12 | **Mirror READMEs are generated at download time**; editing manifest notes and pushing published stale, wrong age claims. | project memory `mirror-readme-regeneration` |
| M13 | **`library/flat/` lagged `library/extracted/`**, so a probe reported a source silent when the file had not been searched. | project memory `library-flat-may-lag-extracted` |
| M14 | **Game: every machine check passed and nothing was visible.** "Not one [fault] was found by the 273 unit tests, the 44 GPU checks, or any of the five probes." Rule adopted: a change to any constant the appearance depends on "is finished when someone has looked at the running page." | game spec §24.8; `game/TASKS.md` `nobody-looks-at-the-page` |
| M15 | **Game: fidelity to a text about imperceptibility produced an imperceptible artefact.** "Transcribing that imperceptibility literally into pixels per second does not reproduce the practitioner's experience. It reproduces a blank screen." | game spec §24.2 |
| M16 | **Game: a behaviour specified in a document was reported as designed without stating it was unbuilt**; the owner waited twenty minutes for it. | `game/TASKS.md` `cursor-drift-specified-but-not-built` |
| M17 | **Game: a constant registered without a sanity check on what it means on screen** (tide amplitude wrong by three orders of magnitude; the arithmetic redone wrong three times); a quantity derived in several places diverged; a check took its pass bar from the number under test; probes passed on configurations that never exercised the path. | game spec §22, §24.4, §24.10, §24.11; `TASKS.md` `reach-cold-start-bound`, `readback-path-untested` |
| M18 | **Game: engine built before any page a person could look at**; spec risk 2 ("Prototype the look on a single page before any chapter exists") was listed and the first human look came after the engine. | game spec §8, §24 |

### 2.3 The November external review

Five independent critical reviews by DeepSeek v4-pro (`REVIEW-2026-11.md`).

- **Converged finding:** M1 above.
- **Accepted and implemented:** warrant axis (R2); reliability numbers with
  citations (M3); imprint windows held at `claimed` after a 518-paper survey
  found null results.
- **Accepted and binding:** no interpolation between specimens (R6); a
  verification test needs a control arm that must fail; licence gate is
  architectural (R8); cheap missing tests (codegen divergence, reader fuzz
  fixtures, blend-convention probe, redistribution test).
- **Accepted in principle, deferred:** cut the "vitality curve" before any
  public release (it couples trauma and treatment events to tidal amplitude
  and implies a treatment effect); split corpus from viewer (later done);
  replace the stylised human with real anatomy.
- **Later dismissed:** a morphological-only default with contested registers
  opt-in (`DECISIONS.md` "No morphological-only default" — it "would imply
  the hidden registers are less real rather than differently warranted").
  The review file itself still calls it "the right default"; the two
  documents disagree and `DECISIONS.md` is the later one.
- **No full answer:** "a first-person phenomenon drawn as a volumetric fluid
  will always be read as physical, regardless of how many disclaimers surround
  it." Both reviewers recommended diagrammatic overlays (glyphs, quotes,
  timings) instead of continuous fields coextensive with measured geometry.
  The atlas answered narrowly: a continuous field may light objects of its own
  warrant or weaker, never stronger (`DECISIONS.md` first entry).
- **What reviewers said was worth keeping:** "It is not the visualisation. It
  is the epistemic-register-as-first-class-type with automated provenance
  checks and working corrections."
- **A process note the file records about itself:** one objection ("there is
  no test directory") was an artefact of the digest sent for review — "a
  review can only be as good as the material given to it".

### 2.4 What the docs say to do differently next time

1. Let warrant drive salience and register drive category; do not rely on
   text to undo what the image asserts (`REVIEW-2026-11.md`; `warrant.ts`
   `salienceFor()`).
2. Treat "will it be visible" as a claim needing an A/B frame, and treat any
   appearance constant as unfinished until a person has looked
   (`ARCHITECTURE.md`; game spec §24).
3. When a deposit is licence-closed, the next step is to extract its citable
   facts before filing it (`DATA-SOURCES.md` "This makes a standing rule").
4. When a search for data starts from "the largest collection must have
   published something", read the recorded negatives first: Kyoto (45,000
   specimens, no published geometry), MorphoSource and HuBMAP (no human
   embryonic or fetal body content), Great Ormond Street (not shareable)
   (`verify/fetal-series-sweep-collections.md`; `DATA-SOURCES.md` "Confirmed
   absent").
5. Derive a quantity in one place with its derivation written above it; a
   check must not take its bar from the number it checks (game spec §24.10–11).
6. State plainly what is unbuilt (game `TASKS.md`).
7. For a hand-drawn piece, the game's unexecuted risk mitigation stands as
   written: prototype the look on a single page first (game spec §8).

---

## 3. Reusable assets

Coupling is stated per item. "Portable" means it imports nothing from a
renderer and has no runtime dependency.

### 3.1 Corpus records (`corpus/src/data/`)

| Module | Content | Relevance | Coupling |
|---|---|---|---|
| `carnegie.ts` | 23 Carnegie stages with pf day ranges (overlapping by design), size in metres with `sizeKind`, somite ranges, landmarks; nine fetal checkpoints to pf day 259; `stageAt()` | Direct: the morphological spine of a prenatal timeline | Portable. Fetal `fetal-w*` sizes carry `TODO(verify)` (`verify/morphology-atlases.md` §3). Labels "week N" are pf, not GA |
| `stageDescriptors.ts` | 17 cited stage descriptors, CC0 | Direct: authored-geometry inputs per stage | Portable, CC0. No licence sweep currently covers it (`atlas/TASKS.md` `corpus-provenance-sweep`) |
| `gestation.ts` | Fundal height (McDonald's rule), amniotic fluid volume bands by week, cord length at term 0.5–0.6 m, placental mass 400–600 g, placenta:fetus 1:6, implantation site, which tissues are conceptus-derived vs maternal | Direct: almost the only maternal-side data held | Portable. Amniotic bands carry a `TODO(verify)`; fundal height takes GA weeks |
| `prenatal.ts` | 13 imprint windows from pre-conception (pf −30) to neonatal (pf 296) with Grof matrices, `PRENATAL_CAVEAT`, `PRENATAL_METHODOLOGY_NOTE` | Direct: the pre- and perinatal psychology register, already held at warrant `claimed` with the reasons | Portable. Places labour at pf 266–272 |
| `lifestages.ts` | Postnatal periods; seven teratogenic critical periods (pf weeks 3–16) | Critical periods direct; postnatal out of scope | Portable |
| `blechschmidt.ts`, `strainFields.ts`, `forces.ts`, `morphodynamics.ts` | Metabolic fields with day ranges, strain kinds, growth directions | Useful for "growth gestures" per stage | Portable; German names flagged unverified |
| `cardiac.ts`, `cardiacVolumes.ts`, `volumes.ts`, `meshes.ts`, `phantoms.ts`, `fetalBodies.ts` | Records describing each measured dataset: stage, licence union, measured orientation frames, derived fetal weeks with `FETAL_AGE_BASIS` | Direct as dataset metadata | Portable; file paths assume the `models/` layout |
| `glossary.ts`, `sources.ts`, `provenance.ts`, `longform/` | 71 glossary entries; 77+ sources with stable ids; 39 essays | Sources and glossary direct; essays mostly osteopathic | `longform.ts` depends on Vite `import.meta.glob` and builds DOM nodes |
| `tides.ts`, `zones.ts`, `midlines.ts`, `sbs.ts`, `palpation.ts`, `anthroposophy.ts`, `fieldTraditions.ts` | Biodynamic and anthroposophic material | Peripheral unless A Beginning carries those registers | Portable |

### 3.2 Type, citation and validation apparatus

- `types.ts`: `Register` (7 values), `Source`, `Citation {sourceId, locator?, quote?}`, `Lineage`, `Day` (pf, birth = 266), `Period`, `Stage`, `ImprintWindow`, `ScaleRung`, `GlossaryEntry`, `Subject`. Portable.
- `warrant.ts`: `Warrant` (7 values, ordered), `REGISTER_DEFAULT_WARRANT`, `WARRANT_OVERRIDES` with mandatory reasons, `warrantFor()`, `salienceFor()`, `FIXED_SPECIMEN_SCOPE` (the shrinkage caveat that travels with any fixed-specimen dimension), `WARRANT_LABELS`. Portable.
- `validateCorpus()` in `index.ts`: dangling source ids, uncited records, duplicate source ids, unknown warrants, overrides without reasons, impossible licence combinations. Portable.
- `VolumeLicence` discriminated union (`volumes.ts`) and the mirror manifest's licence classes: encode shippable / may-enter-repository / attribution. Portable.
- `tools/gen-bibliography.ts`, `gen-bibtex.ts` (Deno): Markdown, BibTeX, CSL-JSON from the source list. Coupled to the corpus source shape only.
- Coupling caveat for all of the above: the register set was designed for six lineages. A Beginning's "side register of quotes and citations" may need a different or smaller set; the *mechanism* (typed register, orthogonal warrant, enforced citation, override-with-reason) is what transfers, and `REGISTER_DEFAULT_WARRANT` is "the most contestable thing in this file" by its own comment.

### 3.3 Timeline and scale-ladder logic (`corpus/src/core/`)

- `timeline.ts`: `warp`/`unwarp` (non-linear timeline so gestation is not a sliver of a lifespan), `ticks`, `formatBioTime`, `gestationalWeeks`. Portable. The warp parameters are listed as invented (`EPISTEMOLOGY.md` "The timeline warp").
- `scales.ts`: `SCALE_RUNGS`, `nearestRung`, `layerWeight`, `layerScale`, `formatMetres`; zoom as log10 metres. Portable. The rung list spans −15.2 to +27.2; a cell-to-pelvis piece uses roughly −5 to 0.
- `subjects.ts`: `uterusGeometry(t, mother)`, `embryoPose`, `placentaPose`, `cordLength`, `IMPLANTATION_DAY = 8`. Portable, but the shapes are stylised and several factors are tagged artistic in `gestation.ts`.
- `clock.ts`: biographical clock plus tide clocks. The biographical half is reusable; tide phases are atlas-specific.
- `permalink.ts`: state encode/decode. Reusable pattern; format is explicitly unstable.
- `stageAt()` in `carnegie.ts`: resolves overlapping stage boundaries explicitly.

### 3.4 Mirror tooling (`atlas/tools/`, MIT)

- `mirror.ts` + `mirror/manifest.ts`: declarative, resumable, licence-aware mirroring from Figshare, Zenodo, Dataverse, NIH 3D, plain HTTP; re-verifies the licence live and aborts on mismatch; SHA-256 per file; generates README with attribution wording and MANIFEST.json; routes files over 100 MB to release assets. Self-contained, MIT. Fifteen entries; one (`crl-2025-fetal-brain-atlas`) is declared but has no directory under `models/`.
- `push-mirrors.sh`; `probe-nih3d-sweep.ts` (the id sweep behind `nih3d-index`).
- Caveat M12: regenerate after editing notes.

### 3.5 Format readers and builders (`atlas/tools/`, MIT)

| Tool | Reads | Recorded traps |
|---|---|---|
| `amira.ts`, `probe-amira.ts` | AmiraMesh label and grey volumes (`HxByteRLE`; `HxZip` reported unimplemented in `DATA-SOURCES.md`) | Label value is position in the Materials block, not the `Id` field; units inferred as µm; every volume anisotropic |
| `nifti.ts`, `probe-nifti.ts` | NIfTI incl. gzip | Brain atlas header carries no physical scale; some label files carry no affine |
| `x3d.ts` | X3D meshes | — |
| `mcnp.ts` | MCNP lattice decks | Refuses repeat shorthand; twin label sets 210–234 |
| `u3d.ts`, `probe-u3d.ts` | U3D container from 3D-PDFs | The Hikspoors meshes use an undocumented Adobe/Right Hemisphere extension block: scene graph, organ names, counts and quantisation ranges are readable; **vertex and index streams are not decoded** |
| `library/h5read.py`, `rdsread.py` | `.h5ad` without HDF5 dependency; R serialisation | — |
| `edt.ts`, `sdf.ts`, `voxelise.ts`, `build-*-sdf.ts` | Distance transforms and SDF builders | Outputs refused inside the repository (`outputPath.ts`, `repoGuard.ts`) |
| `probe-mesh-orientation.ts`, `probe-handedness.ts`, `probe-fetal-pose.ts`, `probe-fetus-ages.ts`, `fetalAge.ts` | Orientation and age derivation | Left-right is not determinable from a symmetric external surface |

All MIT; the self-contained ones are listed in `tools/README.md`. `validate-shaders.ts` and `smoke-render.ts` import `src/` and are a combined AGPL work if copied with those imports.

### 3.6 Library tooling (`atlas/tools/library/`, MIT, self-contained)

`epubtxt.py`, `flatten.py`, `flatgrep.py`, `freqcount.py`, `classify_ijpppm.py`. `library/` itself (683 MB, not in git) holds corpora `blech`, `cranio`, `spirit`, `spirit-aurobindo`, `wal`, `upl`, `morph`, `prenatal`, `trauma`, `steiner`, `ijpppm` (518 papers of the prenatal-psychology journal). The `morph` and `prenatal` corpora and `ijpppm` bear directly on A Beginning. Caveat M13.

### 3.7 Shaders and renderer parts

| Part | Where | Coupling |
|---|---|---|
| Uniform layout generator | `atlas/src/gpu/globals.ts`; re-created in `game/src/gpu/globals.ts` | Small, self-contained pattern |
| WGSL preprocessor with cycle check | `atlas/src/gpu/preprocess.ts`; game copy | Self-contained |
| Device acquisition, headless shader validation, smoke-render harness, render probes | `atlas/src/gpu/device.ts`, `tools/validate-shaders.ts`, `smoke-render.ts`, `render-probes.ts`; `game/tools/*` | Pattern transfers; the scripts import their own renderer |
| Feature seam (`RenderFeature`, failure isolation) | `atlas/src/render/features.ts` | Tied to the atlas pass graph |
| Log-zoom camera, layer weights | `atlas/src/render/camera.ts`, `layers.ts` | Tied to the fixed-distance, no-depth-buffer design |
| Draw-order picking with register-ordered alternatives | `atlas/src/render/picking.ts` | Exists because there is no depth buffer |
| SDF embryo morph, measured-SDF sampling | `atlas/src/shaders/chunks/embryo.wgsl`, `measured.wgsl`, `src/gpu/measured*.ts`, `phantom*.ts` | Emissive raymarch look; the atlas look is the opposite of hand-drawn |
| Procedural paper grain; pigment-multiplies / light-removes-darkness compositing | `game/src/shaders/grain.wgsl`, `composite.wgsl`, `src/paper/paper.ts` | The only existing non-photorealistic rendering in the workspace; 2D only |
| Stroke simplification and disc chains | `game/src/crayon/` | 2D, pure TypeScript |

Coupling summary: the atlas renderer is built around emissive additive SDF raymarching with no depth buffer and no occlusion; `ARCHITECTURE.md` records that an object inside another is invisible within one draw. Its parts are reusable as verified patterns (generator, preprocessor, headless harness) rather than as a renderer for organ-level anatomy with a drawn look. No outline, hatching or toon shading exists in either prototype.

### 3.8 Accessibility work

- `atlas/src/render/sceneDescription.ts` + `src/ui/textEquivalent.ts`: text equivalent from renderer state, `role="status"`, throttled. Pattern portable; content tied to atlas layers. It "describes layers and scale, not shape or motion".
- `src/ui/a11y.ts`, `a11y.css`, `cameraKeys.ts`, `dock.ts`: live region with throttling, keyboard orbit/pan, tablist dock, focusable timeline bands with sentence-form accessible names, skip link, reduced motion via uniform, computed WCAG contrast tests (`test/a11y.test.ts`). Mostly portable plain DOM.
- Not done anywhere: screen-reader walkthrough, real 400 % zoom reflow, touch gestures and pinch zoom, keyboard playhead drag, reduced transparency (`ACCESSIBILITY.md` "What does not work yet").
- Game spec §7 adds one requirement relevant to a therapy-adjacent audience: thresholds that depend on stillness must be configurable.

---

## 4. 3D model inventory

All paths are under `/Users/m0/data/projects/embryogenesis/models/`. "Deposit size" is the size stated in the mirror README; on-disk size includes `.git`. Licence wording is the mirror README's; attribution text is in each README's "Attribution" block.

### 4.1 Mirrored datasets

| # | Dataset (path) | What / modality | Species | Age covered (convention) | Formats, deposit size | Resolution | Labelled structures | Licence → permits | Known problems recorded |
|---|---|---|---|---|---|---|---|---|---|
| 1 | de Bakker 2016, 3D Atlas of Human Embryology (`debakker-2016-3d-atlas/`) | Whole-embryo label volumes segmented from ~15,000 histological sections of Carnegie Collection specimens; 3D-PDFs | Human | CS7, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 20, 21, 23 — pf days ~15–60. No CS14, 19, 22 | 14 `.am` labels, 14 `.tif` labels, 14 `.pdf` (0.51 GB); 28 grey volumes 11.77 GB local only; 12.28 GB total | Anisotropic; XY 0.32–24.8 µm, Z 2.7–143.6 µm (unit inferred, not stated) | 11 (CS8) to 123 (CS23) materials; body surface at 13 of 14 stages; Terminologia Embryologica names | **CC BY-NC-ND 4.0.** Verbatim non-commercial redistribution with attribution: yes. Adaptations: may be made locally, may not be published. May not enter an AGPL repository. Measurements and TE label names are facts and may be cited. Contact `3Dembryo@amc.nl` | Third-party Carnegie permissions on top; consent undocumented; host publishes no checksums; grey volumes use unimplemented `HxZip`; TIFF "resolution" field is a trap |
| 2 | Faber 2021 cardiac volumes (`faber-2021-cardiac-volumes/`) | Heart-only label volumes + immunostain grey volumes; 3D-PDFs; histology reconstruction | Human | CS10, 11, 12, 13, 14, 15, 16, 18, 20, 23 — pf days ~22–60 | 20 `.am`, 10 `.pdf`; 2.22 GB (8 files as release assets) | XY 0.90–3.61 µm, Z 6.9–10.0 µm (inferred) | 13–45 cardiac materials per stage; CS13 has 25 real structures among ~220 entries; compact and trabecular myocardium separate; **no body surface** | **CC BY 4.0.** Share, adapt, commercial use, with credit, licence link and indication of changes. May enter an AGPL repository | Label value is block position, not `Id`; inconsistent file suffixes; specimens from induced abortions (Tartu), no consent for this re-use |
| 3 | Hikspoors 2021 stage PDFs (`hikspoors-2021-stage-pdfs/`) | Whole-embryo multi-organ interactive 3D-PDFs (U3D inside) | Human | CS9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 23 — pf days ~19–60 | 12 `.pdf`, 1 `.mp4`; 135 MB. Extracted streams in `_local/u3d/` (187 MB) | Mesh; CS13 ~37 materials; 492 meshes across the 12 files | Organ names readable from the scene graph | **CC BY 4.0** (all twelve items checked) | Vertex/index streams are in an undocumented extension codec and are **not decoded**; usable today only by viewing and measuring in a PDF reader |
| 4 | NIH 3D Carnegie embryo meshes (`nih3d-carnegie-embryo-meshes/`) | Watertight external surface meshes, from Virtual Human Embryo sections | Human | CS12, 14, 16, 18, 20, 23 — pf days ~26–60 | 6 `.x3d` + 6 `.zip`; 33 MB | Surface mesh | **None** — external surface only | **CC BY 4.0** per NIH metadata on all six | **Rights chain not clean**: derived from the all-rights-reserved Virtual Human Embryo; three readings, none established. Five of six descriptions wrongly say "stage 23". Left-right not determinable from the surface. Fixation shrinkage (CS16: 10.5 mm after fixation) |
| 5 | CS9 spatial transcriptome (`cs9-2025-spatial-transcriptome/`) | Stereo-seq + scRNA-seq of one embryo | Human | CS9 — pf days ~19–21 | 2 `.h5ad`, 2 `.rds`; 1.61 GB | 96,837 spots, 13 sections | 22 annotated cell types | **CC BY 4.0** | **No usable spatial coordinates in the `.h5ad`**; section spacing unstated; `.rds` uninspected. Not geometry as held. No ethics statement in the deposit |
| 6 | Tan 2026 monkey CS9/10 atlas (`monkey-cs910-2026-spatial-atlas/`) | 3D spatial transcriptome from 82 cryosections | **Cynomolgus monkey** | CS9–10 (authors' staging) | 1 `.zip`, 1 `.txt`; 135 MB | — | not inspected | **CC BY 4.0** | Not human; stage labels not interchangeable. Comparative use only |
| 7 | Rulle 2018 neurenteric canal (`rulle-2018-neurenteric-canal/`) | Supplementary figures | Human | Around notochord formation (stage not stated in the mirror README) | 7 `.pdf`, 3 `.jpg`, 1 `.docx`; 91 MB | — | **No meshes or volumes** | **CC BY 4.0** | Figures only |
| 8 | Kalisch-Smith 2025 umbilical vasculature (`kalisch-smith-2025-umbilical/`) | Image stack of rendered 3D models of early umbilical vessels | Human | "across Carnegie stages" — stages not listed in the mirror README | 1 multi-page `.tif`; 17.9 MB | Image data | None; needs segmentation to yield centrelines or a surface | **CC BY 4.0** | An image stack, not geometry |
| 9 | Bastiaansen 2024 4D embryonic brain atlas (`brain4d-2024-embryonic-brain-atlas/`) | In-vivo 3D-ultrasound intensity templates, one per day | Human | **GA days 56–90** (LMP) = pf days ~42–76 = GA weeks 8–12 | 35 `.nii.gz`; 335 MB | 128³; true voxel 0.11 mm (day 56) to 0.40 mm (day 90), from the paper only | **None** — intensity template; the paper's ventricle/cerebellum segmentations are not in the deposit | **CC BY-NC 4.0.** Adaptation and redistribution of adaptations permitted non-commercially with attribution. May not enter an AGPL repository | Headers carry no physical scale; brain only |
| 10 | Digital Fetus Library 2022 (`fetuslib-2022-digital-fetus-library/`) | 46 patient-specific pregnant phantoms from low-dose CT (maternal abdomen, lower chest to pubic symphysis) | Human | Paper: **8–35 weeks** (convention not stated in the notes read; the derivation treats them as GA). File numbering cannot be joined to the paper's age table (5 of 27 agree). **Derived, `inferred`: GA 15.8–38.4 weeks for 30 decks; 16 decks below 14 weeks get no week** (fetal volumes 6–43 cm³) | 46 MCNP text decks; 2.06 GB | 2 × 2 × 1 mm | 136 labels declared. Maternal 10–94 incl. Uterine wall 88, Uterine cont. 89, Placenta 90, Umbilical cord 91, Amniotic fluid 92, "Vesicule vitelline" 93, Vagina 40, Ovaries 86, bone groups 46–63. Fetal 110–134 (25) incl. skeleton 111, brain 113, heart 119, skin 128; twins 210–234 | **CC BY 4.0** | Ages lost (above). **Fetus cannot be oriented left-right** (four checks fail). Only body contour, skeleton and brain are patient-segmented; all other fetal organs are scaled anchor organs placed by hand (heart is 0.56–0.62 % of body in every deck). Every fetus has both ovaries and testes. Nine decks share one unscaled 3.8 cm³ brain |
| 11 | CRP 2025 reference phantoms (`crp-2025-reference-phantoms/`) | Whole-body voxel phantoms: NURBS from CT of 22 patients, normalised to reference organ masses | Human | 26 postnatal (0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 18 y and adult, both sexes) + **4 pregnancy phantoms** of one adult female. Mirror README: "states stages, not gestational ages". The deposit's spreadsheet string table does contain `pregWeeks` values **8, 16, 25, 35 weeks** (checked here; convention unstated, row mapping not checked cell by cell) | 30 `.nii`, 2 `.xlsx`; 572 MB | 2 mm isotropic; pregnancy phantoms ~270 × 130 × 869 voxels | 58 named organ rows; ~20 further ids unnamed. Pregnancy: Placenta 90, Umbilical cord 91, Amniotic fluid 92, Fetal Soft Tissue 110, Fetal Brain 113, Fetal Heart 119, "Fetal Skin" 127 | **CC BY 4.0** | "Fetal Skin" is a 457-voxel token, off by one (a bladder); fetal boundary is `Fetal Soft Tissue`. **Placenta absent at one of four stages; cord 0 → 39 → 225 → 3 voxels**: not a series. Fetal heart absent at stage 0. Six-year male heart mislabelled. No stature or mass stated. Reference models, not individuals. No ethics statement |
| 12 | Uus 2022 fetal heart atlas (`uus-2022-fetal-heart-atlas/`) | Population-averaged black-blood MRI templates (normal + three arch anomalies) with labels; one 4D bright-blood cine | Human | **GA 29–34 weeks** per the paper (third trimester); not stated in the files | 9 `.nii.gz` + label text; 75 MB | 0.6 mm isotropic, 166 × 178 × 182; cine 25 phases | 19 populated labels: four chambers (blood pools), 14 vessels, trachea. **No myocardium, no whole-heart label** | **CC0 1.0.** No conditions; credit is courtesy | One timepoint; label indices non-contiguous; label file has no affine; anomaly atlases are a disease cohort; README says 29 controls, paper 28 |
| 13 | Uus 2024 fetal body atlas (`uus-2024-fetal-body-atlas/`) | Population-averaged T2w MRI template of the fetal trunk with organ labels | Human | **Not stated** (17 fetuses, single template) | 3 `.nii.gz`, 1 colourmap; ~10.4 MB | not recorded in the README | 10 organ ROIs (lungs, liver, stomach, spleen, kidney pelvis, kidney parenchyma, bladder, thymus, gallbladder, adrenals) + a lung parcellation without colourmap. **No heart, no body outline** | **CC0 1.0** | One template; no age; branch-pinned URL |
| 14 | Rodero 2021 four-chamber heart meshes (`fourchamber-2021-heart-meshes/`) | 20 adult tetrahedral heart meshes from CT | Human | **Adult** — outside the prenatal range | 20 `.tar.gz` (VTK), 2 `.csv`; 1.53 GB | ~1 mm edge | 24 element labels, fibre vectors | **CC BY 4.0** | Shape model itself not in this deposit; "healthy" means asymptomatic |
| 15 | NIH 3D index (`nih3d-index/`) | **Metadata only**: 16,294 catalogue entries | — | — | `index.json`, `index.csv`, 2 `.md`; 22 MB | — | — | **CC0** (the index; each entry keeps its own licence) | No model files; licences as the host API returned them, unverified per entry |

### 4.2 Local, unpublished working data (`models/_local/`, 3.5 GB)

Built SDFs for Faber CS10–23 and the NIH meshes (`sdf/`, 213 MB), CRP body and heart SDFs (`crp-sdf/`), fetal heart SDF (`fetal-heart/`), extracted U3D streams (`u3d/`), survey outputs (`fetuslib-survey.txt`, `fetal-ages.ts.txt`, `phantom-records.txt`), the NIH sweep (`nih3d-sweep.json`), WHO fetal-growth workbook (`who/`), and partial downloads of two deposits not mirrored as repositories: the KCL 0.55 T fetal atlas (`fetal-sweep/kcl055/`: label volumes for GA weeks 22, 30, 38 and the centiles workbook only) and the KCL heart atlas.

### 4.3 Recorded in the docs but not held

These are verified as existing in `DATA-SOURCES.md` or `docs/verify/`; none is under `models/`.

| Source | What | Age | Licence as recorded | Status |
|---|---|---|---|---|
| KCL 0.55 T fetal MRI atlases | Weekly trunk templates, 9 organ labels, no heart, no body mask | GA 22–38, 17 weekly points | CC0 | 3 of 17 label volumes in `_local/` |
| CRL-2025 fetal brain atlas | Weekly brain templates, 124 regions | GA 21–37 | CC BY 4.0 | In the mirror manifest, not on disk |
| dHCP fetal brain atlas | Brain | GA 21–36 | CC0 | Not mirrored |
| Kaiser 2024 fetal chondrocranium (BioStudies S-BSST1227) | Contrast micro-CT of isolated heads; STL of cartilage and bone separately | 13–19 weeks, one per week (convention not recorded) | CC0 | Not mirrored (18.5 GB) |
| HDBR Atlas | Whole-fetus micro-CT/MRI volumes; embryo models CS12–23 | 8, 9, 10, 11, 14 pcw whole body; 13, 21 pcw brain | CC BY-NC-SA 4.0; bulk data on request; attribution `HDBR Atlas (https://hdbratlas.org)` | Needs an email; unlabelled volumes |
| Michigan/Duke Multi-Dimensional Human Embryo | MRI, eight organ groups segmented | CS13–23 except 21 | CC BY-NC-SA 4.0 | Not mirrored |
| UCL fetal face shape model | 184 face surfaces from 3D ultrasound | GA 24–34 | CC BY 4.0 | Not mirrored; size normalised away |
| NIH 3D `3DPX-003412` | "11 week fetal ultrasound" watertight surface, 73k triangles | 11 weeks (convention unstated) | CC BY-SA | Downloaded and measured once; not to scale; handedness unresolvable |
| NIH 3D entries seen in the index only | Uterus, Female (`020996`); Fallopian Tube L/R (`020964/5`); Ovary L/R (`020979/80`); Pelvis, Female (`020984`); Placenta, Full Term (`020985`); Female Pelvis with Perineal Structures and Musculature (`017321`); Pelvis Bone Set, Adult Female (`014841`, NC-SA); Female Pelvis with L4/L5 and femur (`015843`, NC-SA); 28 GW fetal skull, facial bones and cranial base (`003377`, NC-SA); 26-week fetal occipital bone (`003365`, NC-SA); Gestational brains 23/30/37 weeks (`002766`, CC BY-SA); Placental blood pool (`003108`, CC BY-SA); Uterus SimLab (`023523`) | Adult / term / as titled | CC-BY unless noted, **as listed by the index, not verified per entry** | **Not downloaded, not inspected, provenance unknown.** Leads only |
| Boyd Collection (Loke CTR, Cambridge) | 2D scans of placenta-in-situ histological sections with fetal CRL | CRL 20–220 mm, ~8.5 to beyond 27 weeks | Permission for "illustrative and teaching purposes", not a licence | 2D only |
| Placental spatial omics (Zenodo 10981713; Arutyunyan S-BIAD615) | Molecular imaging | Weeks 7–11 (Zenodo) | CC BY 4.0 | Not geometry |
| Closed or all-rights-reserved | Virtual Human Embryo (all 23 stages); ESHRE atlas (oocyte to blastocyst); CS6 pregastrula spatial atlas; Pan et al. CS12–23; Kyoto Collection; Great Ormond Street fetal micro-CT | — | No redistribution | Readable and citable where accessible; facts already extracted for three (`verify/licence-closed-fact-extraction.md`) |

### 4.4 Coverage by developmental week

Columns are post-fertilisation weeks (GA = +2). `●` labelled 3D geometry held; `○` held but unlabelled, heart-only, intensity-only, or not decodable; `·` nothing. Carnegie stage to day mapping follows `carnegie.ts`.

| Dataset | wk 1–2 (d 0–14, CS1–6) | wk 3 (d 15–21, CS7–9) | wk 4 (CS10–13) | wk 5–6 (CS14–17) | wk 7–8 (CS18–23) | wk 9–11 | wk 12–19 | wk 20–27 | wk 28–36 | birth (wk 38) |
|---|---|---|---|---|---|---|---|---|---|---|
| de Bakker (NC-ND, local use only) | · | ● CS7, 8, 9 | ● CS10–13 | ● CS15, 16, 17 | ● CS18, 20, 21, 23 | · | · | · | · | · |
| Hikspoors (CC BY, not decoded) | · | ○ CS9 | ○ CS10–13 | ○ CS14–17 | ○ CS18, 20, 23 | · | · | · | · | · |
| Faber (CC BY, heart only) | · | · | ○ CS10–13 | ○ CS14–16 | ○ CS18, 20, 23 | · | · | · | · | · |
| NIH meshes (CC BY, surface only) | · | · | ○ CS12 | ○ CS14, 16 | ○ CS18, 20, 23 | · | · | · | · | · |
| CS9 transcriptome (no coordinates) | · | ○ | · | · | · | · | · | · | · | · |
| 4D brain atlas (NC, intensity, brain) | · | · | · | · | ○ from pf d 42 | ○ to pf d 76 | · | · | · | · |
| Digital Fetus Library (CC BY, ages inferred, unorientable) | · | · | · | · | ○ 16 undated small decks, somewhere in the first trimester | ○ (same) | ● from pf ~13.8 | ● | ● to pf ~36.4 | · |
| CRP pregnancy phantoms (CC BY) | · | · | · | ○ "8 weeks" if GA | · | · | ○ "16 weeks" | ○ "25 weeks" | ○ "35 weeks" | · |
| KCL fetal heart (CC0) | · | · | · | · | · | · | · | ● pf 27 | ● to pf 32 | · |
| KCL fetal body 3 T (CC0, age unstated) | · | · | · | · | · | · | ? | ? | ? | · |
| CRP newborn phantoms (CC BY) | · | · | · | · | · | · | · | · | · | ● age 0, after birth |

**Gaps, verified against the directories and READMEs:**

1. **Fertilisation to CS6 (pf days 0–14): nothing.** No gamete, zygote,
   cleavage, morula, blastocyst, hatching or implantation geometry of any
   kind is held. The earliest specimen is de Bakker's CS7 (pf ~day 15–17,
   embryonic disc 0.81 × 0.60 × 0.21 mm bounding box, 12 materials). The only
   dataset recorded anywhere for the pre-implantation span is the ESHRE atlas
   (all rights reserved, not held); the only one for CS6 is a closed-access
   spatial transcriptome. The expectation in the brief holds, with one
   precision: CS7 is covered, CS6 and earlier are not.
2. **CS7–CS9 (week 3) is covered only by a non-redistributable source.** de
   Bakker is CC BY-NC-ND; Hikspoors CS9 is CC BY but undecoded; the CS9
   transcriptome has no coordinates. No openly licensed, readable geometry
   exists before Faber's CS10 heart and the NIH CS12 surface.
3. **No openly licensed labelled whole-embryo organ geometry at any stage.**
   The CC BY sets are heart-only (Faber), surface-only (NIH) or undecoded
   (Hikspoors).
4. **CS14, CS19, CS22**: absent from de Bakker; CS14 exists in Faber (heart),
   Hikspoors and NIH; CS19 and CS22 exist nowhere.
5. **pf weeks 9–13 (GA 11–15): thin.** Only the brain intensity atlas to pf
   day 76 and sixteen undated fetus-library decks.
6. **No week-indexed whole-fetus body surface, at any licence** — the
   conclusion of `verify/fetal-series-sweep-repositories.md`, unchanged.
7. **Birth itself: nothing.** No labour, no fetal descent, no moulding, no
   newborn-in-pelvis model.

### 4.5 Maternal side, placenta, cord, membranes, birth: exactly what exists

| Structure | Held | Not held |
|---|---|---|
| **Maternal whole body in pregnancy** | CRP `preg0–3`: one reference adult female at four stages, 2 mm, CC BY, whole body head to foot. Built as body/heart fields; unused by the atlas. | Any continuous or weekly series |
| **Uterus** | Digital Fetus Library labels 88 `Uterine wall`, 89 `Uterine cont.` in 46 patient abdomens (2 × 2 × 1 mm, ages inferred). CRP pregnancy phantoms follow the same numbering scheme per the docs; their uterine labels were not checked here. Atlas: a sphere. Corpus: fundal height by week | A non-gravid uterus; cervix; endometrium or decidua; any implantation-site geometry |
| **Uterine tube, ovary** | Fetus library declares label 86 `Ovaries` (population per deck not recorded in the docs read) | Any tube geometry. NIH index lists Fallopian Tube and Ovary entries (CC-BY as indexed), not downloaded |
| **Maternal pelvis** | Bone voxels inside the CRP whole-body phantoms (2 mm) and the fetus-library abdomens (bone groups 46–63, not named as pelvis) | A separate pelvis model; pelvic floor; ligaments. NIH index lists several female pelvis entries, not downloaded |
| **Placenta** | Fetus library label 90, present in all 46 decks. CRP label 90, present at three of four stages and recorded as "not a series". Corpus: term mass, mass ratio, implantation site | Villous structure, cotyledons, maternal/fetal faces, spiral arteries (text only, `verify/tier2-cardiac-placental.md`). Boyd sections are 2D and permission-only |
| **Umbilical cord** | Fetus library label 91, present in 35 of 46 decks, at 2 × 2 × 1 mm. CRP label 91: 0 / 39 / 225 / 3 voxels, unusable. Kalisch-Smith: one image stack of early umbilical vasculature. Corpus: term length. Atlas: schematic helix | Cord vessels as geometry; coiling; insertion |
| **Membranes and fluid** | Amniotic fluid label 92 as a volume (fetus library, 39 of 46 decks; CRP all four). Fetus library declares 93 "Vesicule vitelline" (yolk sac; population not recorded). Corpus: amniotic fluid volume bands | Amnion and chorion as surfaces; chorionic cavity; decidual layers |
| **Fetal skull** | Fetus library label 111 `Fetal skeleton`, patient-segmented from CT, includes the skull but is not separated from the rest; 2 × 2 × 1 mm. CRP newborn phantoms carry a `Bone` label at 2 mm | Sutures, fontanelles, moulding. Chondrocranium atlas (13–19 weeks, CC0, STL) and NIH 28 GW skull (NC-SA) exist and are not held |
| **Birth** | The five largest fetus-library decks (2,061–2,999 cm³, derived GA ~33–38 weeks) are the only held data in which a near-term fetal skeleton and the maternal pelvic bones co-occur in situ. They are static pre-labour CT, the fetus cannot be oriented left-right, and the resolution is 2 × 2 × 1 mm | Any model of labour, cardinal movements, descent, rotation, crowning, placental separation, first breath. One textual lead: Korpiun's "opposing spiral movements of the head and pelvis" with pivot at T12–L1 (`IDEAS.md` tier 2 item 4), verified against the source but the source is not yet registered |
| **Gametes and conception** | Nothing | Everything |

The brief's expectation that the maternal side is thin holds. The one qualification: the Digital Fetus Library is richer on the maternal side than the atlas docs' focus on the fetal boundary suggests — 46 real gravid abdomens with uterine wall, uterine contents, placenta, cord and fluid labelled — and the orientation problem that blocks the fetus was recorded for the fetus, not for the mother.

---

## 5. Implications for hand-drawn modelling per stage

The atlas's own position (R4, R5) applies directly: any of these datasets,
whatever its licence, may be opened, looked at, measured and cited; a drawn
or authored shape made from that understanding is the project's own work.
What differs by licence is only what may be redistributed or traced into a
published derivative.

### 5.1 What the inventory can inform

| Stage span | What to look at | What it gives | Caveats that travel with it |
|---|---|---|---|
| CS7–CS9 (pf days 15–21): disc, primitive streak, notochord, first somites, heart tube | de Bakker CS7, 8, 9 label volumes and 3D-PDFs (local, NC-ND: study and measure only); Hikspoors CS9 PDF in a 3D-capable reader; Rulle figures for the neurenteric canal; CS9 cell-type list as a named inventory of tissues | Proportions, layer relationships, which structures exist at each stage (12, 11 and 21 materials) | Single specimens; fixation and sectioning shrinkage of unquantified direction (`FIXED_SPECIMEN_SCOPE`); pathologic specimens are common in the Carnegie collection |
| CS10–CS23 (pf days 22–60): folding, heart looping, limb buds, face, organogenesis | Hikspoors PDFs (CC BY, multi-organ, viewable); de Bakker label volumes (up to 123 named structures); Faber for heart interior incl. compact/trabecular myocardium (CC BY, readable now); NIH surfaces for outer form at CS12, 14, 16, 18, 20, 23 (CC BY, readable now) | Organ-level form and position per stage; outer silhouette; cardiac chambers and cushions | Left-right of the NIH surfaces is derived, not measured; nothing may be interpolated between stages and presented as measured; three specimens are shared between NIH and de Bakker (CS16 #6517, CS20 #462, CS23 #9226) and are the only like-for-like pairs |
| pf weeks 6–11: early fetal head | 4D brain atlas intensity volumes | In-vivo growth of the head and brain by day; the only living-tissue series held | Intensity only; scale from the paper's formula, not the header |
| Fetal period: body habitus, fetal attitude in the uterus, relation of fetus to placenta, cord, fluid and uterine wall | Digital Fetus Library decks, ordered by fetal volume | 46 real in-utero configurations: how a fetus lies, how much room there is, where the placenta sits, at sizes from 6 cm³ to 3 litres | Ages inferred from mass (± about two weeks); left-right unknown; internal fetal organs are placed anchors, not that fetus's own; 2 × 2 × 1 mm |
| Fetal heart and great vessels, third trimester | KCL heart atlas labels and cine | Four chambers, ductus arteriosus, arch, venous returns — the fetal circulation's actual layout; a beating cine | Blood pools, not walls; one age window (GA 29–34) |
| Fetal trunk organs | KCL body atlas (3 T), and the 0.55 T weekly series if fetched | Organ positions and relative sizes; weekly organ volumes GA 22–38 | No outline, no heart, age of the 3 T template unstated |
| The mother at four points | CRP pregnancy phantoms | Whole-body silhouette and abdominal growth of one reference woman at (per the spreadsheet) 8, 16, 25, 35 weeks | A normalised reference model; placenta and cord labels unusable |
| Newborn proportions | CRP age-0 phantoms | Body, skin, bone, brain, heart at 2 mm | Reference model, postnatal |
| Dimensions and timings for any stage | `carnegie.ts`, `stageDescriptors.ts` (CC0), `gestation.ts`, `lifestages.ts` critical periods | Cited sizes, somite counts, landmarks, fundal height, fluid volume, cord length, placental mass | Fetal checkpoint sizes carry `TODO(verify)`; state GL vs CRL |

### 5.2 What must be modelled from literature alone

Nothing in `models/` informs these; the `library/` `morph` corpus (England,
Nilsson, Moore, Sadler, per `verify/morphology-atlases.md`) and the primary
literature are the only basis.

1. **Gametes and their histories**: oocyte, cumulus, zona pellucida, sperm
   structure, spermatogenesis, ovulation and fimbrial pickup.
2. **The tubal journey and fertilisation**: sperm transport and attrition,
   capacitation, zona binding and acrosome reaction, membrane fusion, cortical
   reaction, pronuclei and syngamy.
3. **Cleavage to blastocyst** (CS1–3): cell counts and arrangement, compaction,
   cavitation, inner cell mass and trophoblast.
4. **Hatching and implantation** (CS4–5): apposition, invasion, lacunae, first
   contact with maternal blood; decidua.
5. **Bilaminar disc, amnion, yolk sac, chorionic cavity** (CS5–6, week 2).
6. **Uterine tube, non-gravid uterus, cervix, endometrial cycle.**
7. **Placental architecture and its development**; spiral-artery remodelling;
   the membranes as surfaces.
8. **Umbilical cord structure** beyond the one early-vasculature image stack.
9. **Maternal pelvis and pelvic floor as birth canal; fetal skull sutures,
   fontanelles and moulding; the mechanics of labour and birth; placental
   delivery; the first breath and circulatory transition.** (The circulatory
   transition has a verified textual treatment in
   `verify/tier2-cardiac-placental.md`, item 16.)
10. **Any stage CS19 and CS22**, and any whole-fetus surface with a stated
    week, if those are wanted as measured rather than authored.

A caution carried over from `verify/morphology-atlases.md` §4: the Nilsson
photographs, which shaped the public image of the embryo, are recorded there
as a register case — the books do not disclose specimen sources, and a
"constructed womb" concern is supported by what they do disclose. Images of
that kind are references for what has been shown, not measurements.

### 5.3 Open points for whoever continues

- The CRP spreadsheet's `pregWeeks` (8, 16, 25, 35) contradicts the mirror
  README's "no day or week index"; the row mapping and the age convention
  should be read from the workbook and the paper before either is quoted.
- The NIH 3D index entries for uterus, tubes, ovaries, female pelvis and
  term placenta have never been opened. They are the cheapest unexamined lead
  for the maternal side; per R9 and R10 their licences and contents need
  checking at the entry, and the rights chain behind the Carnegie meshes shows
  an NIH `CC-BY` field is not the end of the question.
- The Digital Fetus Library's maternal labels (uterus, placenta, cord, fluid,
  bones) have been counted for presence but not examined as shapes.
- The Kaiser chondrocranium atlas (CC0, STL, 13–19 weeks) is the one openly
  licensed fetal skull series recorded and is not mirrored.
- Hikspoors remains the only CC BY multi-organ whole-embryo geometry and is
  blocked on an undocumented mesh codec.
