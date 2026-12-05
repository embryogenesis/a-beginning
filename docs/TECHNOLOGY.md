<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Technology

Options and the experiments that would decide between them. **No architecture
is chosen here.** The evidence, with URLs and access dates, is in
[`research/technology-and-precedents.md`](research/technology-and-precedents.md);
what the two earlier prototypes learned is in
[`research/prior-work-and-models.md`](research/prior-work-and-models.md). Facts
below are as surveyed on 2026-11-28.

## 1. Can it be WebGPU?

Yes, for the devices a practice is likely to have, with a graceful exit for
the rest.

- **iPad and iPhone:** WebGPU is on by default from iPadOS/iOS 26 (Safari 26,
  September 2025). An iPad that cannot be updated to iPadOS 26 has none, in any
  browser. Which hardware that excludes was not verified.
- **Mac:** Safari on macOS 26 and later; Chrome on older macOS.
- **Windows:** Chrome, Edge and Firefox on ordinary PCs; ARM laptops still
  behind a flag.
- **Linux, Android:** partial.
- Roughly 87 % of browsers in use report full support.

A person on an old tablet must still get something: at minimum the register,
still images of each moment and a film of each chapter. That fallback is also
the accessible version and the version that survives a video call, so it is
not wasted work.

## 2. Stack — three candidates

| | what | gains | costs |
| --- | --- | --- | --- |
| **S1 Raw WebGPU**, as in both prototypes | own renderer, WGSL shaders, two small helper libraries | total control of the final image, which is where a hand-drawn look lives; pixel-exact headless checks; smallest download | all mesh, morph and loading plumbing by hand; no WebGL fallback |
| **S2 three.js WebGPURenderer + TSL** | a scene-graph engine with a node-based shader language | loaders, morph targets, a WebGL2 fallback for part of the work, a community vocabulary for stylised rendering | renderer still officially experimental with frequent breaking releases; generated shaders; weaker headless testing |
| **S3 Raw core, borrowed tools** | S1 at run time; existing libraries at build time for converting and compressing models | small verifiable runtime without reinventing the asset tooling | still own renderer |

Babylon.js is the alternative if a full engine is wanted. Rust compiled to
WebAssembly was looked at and set aside: it changes the language of the
project and the download is large.

**A new risk for the testing approach.** Both prototypes verify what they draw
without a browser, using Deno. In October 2026 the Deno team announced it is
joining Cloudflare, with twelve months of fixes and then an end to
development. The existing harness keeps working for now; a new project should
keep its headless check independent of any one runtime. None of the headless
routes tests Safari's implementation; that needs a real device.

**Leaning,** to be confirmed by experiment E5: S3. The look depends on a
custom final pass in any case. By decision 12 the project starts entirely
fresh: whichever stack is chosen, no code is carried over from the earlier
prototypes — only their lessons, including that a renderer which can be run
and checked without a browser found faults that reading the code did not.

**Added 2026-12-03.** The outside review of 2026-11-30 proposed flat (2D)
drawing first, chosen for what an AI assistant can reliably build and debug.
The owner considered it and rejected it ("discard the flat drawing first
idea", `DECISIONS.md`, "Which proposals of the review hold"). **Reconsidered the same
day** (`DECISIONS.md`, "flat where the data is thin, interactive where it
matters"): flat drawing is fine for the stages where too little data exists
to model in three dimensions, and only the important moments need to be
interactive. So the piece need not be one continuous 3D scene: stages before
about day 15, the pregnant uterus by week, birth and the first hour have no
measured shapes and may be drawn flat; stages with measured shapes may be
modelled. The stack and look questions (§2, §3; `OPEN-QUESTIONS.md` 4–5) are
narrowed by this, not answered: the look has to work for a flat drawn scene
and a rendered one, and the two have to sit together. No code exists yet.

## 3. The look — how hand-drawn can a live 3D scene be?

The survey weighs thirteen technique families (outlines, stroke rendering,
hatching, watercolour and paper simulation, painterly filters, pencil shaders,
distance-field modelling, splats, brush particles, layered 2.5D illustration,
authored 3D strokes from Blender, frame-by-frame animation). Its four overall
directions are described in `IDEAS.md` §5. Points that bear on the choice:

- **Soft bodies suit distance fields.** Eggs, cells, blastocysts and early
  embryos are blobby; shapes defined as distance fields merge, divide and morph
  smoothly, which meshes do badly. Cost on a tablet is the unknown.
- **The "shower-door" problem.** A paper texture or stroke pattern fixed to the
  screen looks like a pane of glass the scene moves behind; fixed to the
  objects it swims when the camera zooms. Every hand-drawn real-time piece has
  to solve this, and a piece that zooms across five orders of magnitude has it
  worse than most.
- **A "boiling" line** (strokes redrawn slightly differently several times a
  second) reads as hand-made, but can also read as nervous. Its rate could be
  tied to a breath rather than a frame count.
- **A shader imitating watercolour looks like a shader imitating watercolour**
  unless someone who paints directs it.
- **Authored drawings would be the only certain route to "hand-drawn" — and
  are ruled out** (`DECISIONS.md`, 8: nobody draws; the piece only renders to
  look hand-drawn, possibly as a switchable filter). The look is therefore
  entirely procedural and must be judged by eye on rendered frames from the
  first day. A plain rendering underneath the stylised pass doubles as the
  accessible, video-call-proof and machine-checkable version.

## 4. Models — what the real anatomy can and cannot give

From the inventory (`research/prior-work-and-models.md` §4–5):

- **Nothing exists before about day 15.** Gametes, fertilisation, cleavage,
  blastocyst, hatching and implantation have no 3D data at any licence. The
  entire opening — the part the brief cares most about — is modelled from
  literature and laboratory imaging.
- **Weeks 3–8 are the best covered:** Carnegie-stage reconstructions with up
  to 123 named structures, though the most complete set (de Bakker) may be
  studied and measured but not redistributed or adapted for publication. Openly
  licensed: outer surfaces at six stages, heart interiors, and one multi-organ
  set in a format not yet decoded.
- **Weeks 9–13 are thin; there is no week-by-week fetal body surface at any
  licence.** For the fetal period the richest material is 46 CT scans of real
  pregnant abdomens with uterus, placenta, cord, fluid and fetal skeleton
  labelled — showing how a fetus actually lies and how much room it has.
- **Birth: nothing.** No model of labour, descent, rotation or moulding.
- **The mother:** one reference woman at four stages of pregnancy; no tube, no
  cervix, no non-pregnant uterus, no pelvis as a birth canal.

**Added 2026-11-29** (`research/datasets-added-2026-11-29.md`). The list above
was the position before a second sweep; four of its five points shift:

- *Before day 15* there is still no 3D data of the body, but there is now
  measured material from the laboratory dish: the 3D tail beat of 135 human
  sperm; the beat in thickening fluid; living human eggs with the zona
  outlined; labelled pictures of every cleavage stage; the hour of sixteen
  events from fertilisation to hatching for 704 embryos; one living human
  blastocyst filmed in 3D over days 5–7. For days 6–21 the section images of
  the classic specimens are on disk for study (all rights reserved).
- *The fetal period* now has a week-by-week series, weeks 22–38: a trunk and
  a brain per week with organs labelled. Still no whole body with limbs.
- *The mother* now has a uterus, tubes, ovaries and a pelvis as surfaces (from
  a 59-year-old woman, not pregnant), the uterus and cervix of five women at
  term, and one lobe of a placenta with its villous tree.
- *Birth* has two bony pieces — a female pelvis and a fetal skull base — and
  still no model of labour. No vagina, cervix in labour, penis or testis
  exists as open data; the opening scene will be authored from atlases.

What "informing our own modelling" then means, concretely (survey §8.6):
measure proportions, positions and which structures exist at each stage;
model our own forms from that understanding (nobody draws, `DECISIONS.md` 8);
cite the specimen. Rules
carried over from the atlas: read the bytes of a dataset before trusting its
labels (several lie); never blend the geometry of two measured specimens and
present the result as measured; a licence verdict answers three separate
questions — may it be shipped, read, cited.

## 5. Experiments, cheapest first

From the survey §9.3, in the order they remove uncertainty. E0, E1 and E7 are
independent and could start at once.

| | experiment | decides | effort |
| --- | --- | --- | --- |
| **E0** | **Look first.** One still subject — a sperm at the zona, in the cell cloud — rendered in several procedural manners (ink line and wash; pencil and hatching; brush dabs) beside the plain rendering, as single frames. Looked at by the project owner and two or three practitioners before anything moves. (Replaces the paper-first experiment: nobody draws.) | whether a rendering can pass as hand-made at all, and which manner | days |
| **E1** | **Tablet reality check.** One page: two soft bodies dividing, with a paper-and-line final pass, run for thirty minutes on the oldest iPad likely to be used and on a recent one. | whether the soft-body approach is viable on real devices | 2–3 days |
| **E2** | **Thirty seconds of zoom and morph, three ways** of anchoring paper and line; viewed full-screen and through a video call. | the answer to the shower-door problem; whether boil reads as breath or as noise | 2 days |
| **E3** | **One stage from data.** One Carnegie stage turned into our own stylised form; blended with its neighbour two ways. | mesh or volume at organ scale; whether blending looks like growth or like ghosting | 3–4 days |
| **E4** | **The same picture from three runtimes** without a browser. | the verification path after Deno | 1 day |
| **E5** | **The E1 page rebuilt in three.js.** | S1/S3 against S2, with evidence | 2 days |
| **E6** | **Timeline on paper.** Three paper timelines with the real list of moments; five people asked to "go to implantation" and "how long did that take?" | the timeline's form | 1–2 days |
| **E7** | **The opening scene, three treatments**, reviewed with practitioners; in parallel, permission requests for datasets and a licence audit. | the default opening; what may go beyond reference use | little work, weeks of waiting |

Two lessons from the game prototype belong here, in its own words: every
machine check passed and nothing was visible; and the engine was built before
anyone had looked at a page. E0 exists so that this project looks first.

By decision 9 the experiments are run on the first chapter's subjects — sperm,
egg, cell cloud, zona — and E3 (a stage from data) waits until a later
chapter needs it.

## 6. Other matters surveyed

- **Hosting and the opening scene.** A website needs no app-store review.
  Hosts differ on sexual content; an anatomical cross-section in an
  educational work is inside every policy read, but automated filters and
  link previews judge the first frame. The survey's suggestion: do not put the
  scene on the landing page. This is not legal advice; German youth-protection
  law was not researched.
- **Privacy:** no accounts, no analytics, notes stored only on the device,
  installable for offline use.
- **Accessibility:** a text equivalent built from the same state as the
  picture (the atlas has this); reduced-motion mode; captions for any audio;
  the fallback of §1.
- **Sound:** what recordings of the womb exist and under which licences.
- **Languages:** English first; German later; built so that languages can be
  added (`DECISIONS.md`, "Which proposals of the review hold", revising
  decision 11).
