<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Decisions

Decisions taken by the project owner, newest last. What is still undecided is
in [`OPEN-QUESTIONS.md`](OPEN-QUESTIONS.md). The reasoning behind each question
is in `VISION.md`, `LITERATURE-REVIEW.md`, `IDEAS.md` and `TECHNOLOGY.md`.

## 2026-11-29 — answers to the thirteen opening questions

| # | question | decision |
| --- | --- | --- |
| 1 | The name | **"Womb Surround" stays as a working title; ask the holders of the lineage before going public.** Superseded 2026-12-04: the project is named "A Beginning" (see the end of this file). |
| 2 | Witness or re-experience | **Witness.** Third person, present eyes, the undisturbed sequence first. First-person exploration belongs to the session. |
| 3 | Who it is for first | **Client and practitioner together, and groups.** Solitary use is supported and designed defensively. |
| 4 | The rotating egg | **The body's version is the main scene** (few sperm; the egg in its cloud circling slowly, carried by the tube). **The dish scene is shown separately as "what was filmed"**; van der Wal's reading goes in the register. |
| 5 | The opening scene | **A drawn sagittal cross-section of intercourse, anatomical and unerotic, as chapter 1 — not the first screen, and skippable.** |
| 6 | Where the journey ends | **At the end of the first hour**: breath, cord, placenta, skin to skin, the breast. |
| 7 | Which readings are shown | **Biology always; each lineage a layer the user turns on; spiritual and cosmological readings off by default; difficult material a further step inside any layer.** Superseded 2026-12-10 for the Voices layer only: it is shown by default on wide screens and off by default on phones (see the end of this file); Forces stays off until switched on (superseded 2026-12-13: Forces is on by default too, see the end of this file). |
| 8 | Who draws | **Nobody draws.** The piece only *renders* to look hand-drawn; possibly as an optional filter over a plain rendering. |
| 9 | How much first | **One chapter to a finished standard: the meeting of sperm and egg through the first day.** |
| 10 | Sound | **Silent by default. An opt-in layer later: the mother's heartbeat, her voice, and the mumbled surroundings** — the world outside as it reaches the womb. |
| 11 | Languages | **English and German from the start, as one global choice the user makes for the interface — not shown side by side.** *(Revised 2026-11-30: English first, German later.)* Built so that further languages can be added. |
| 12 | Relation to the earlier prototypes | **Start entirely fresh.** |
| 13 | Smaller matters | **Our own list of stations**, not Terry's twelve. **The user can mark their own history.** **No printable set of plates.** **Permalinks to a specific zoom, angle and point in time are in, if technologically feasible once the full design exists.** **No commits for now.** |

The readings of decisions 8, 11, 12 and 13 given below — the look as a
switchable final pass, textures generated or openly licensed, `library/` and
`models/` still shared, quotations in the interface language with the original
one step away, permalinks carrying nothing personal — were confirmed by the
project owner on the same day.

### What follows from them

**From 8 — nobody draws.**

- The illustrator, the authored plates and the paper-first experiment (E0)
  fall away. Of the four directions for the look, the sketchbook (L2) is out
  and the hybrid (L4) loses its authored plates. What remains is procedural:
  ink line and wash over forms (L1), brush dabs on forms (L3), or both by
  epoch.
- The risk named in the technology survey now carries the whole look: a shader
  imitating watercolour tends to look like one. The look therefore has to be
  judged early, on a screen, by eye — the lesson of the game prototype stands
  unchanged. The paper-first experiment is replaced by a **look-first**
  experiment: one still frame of one subject rendered several ways and looked
  at, before anything else is built.
- "Optional filter" is taken to mean: the scene has a plain, legible rendering
  underneath, and the hand-drawn look is a final pass that can be switched
  off. This has uses beyond taste: the plain rendering is
  the accessible and reduced-motion version, the version that survives a video
  call, and the one a machine can check.
- Material inputs to a procedural look — a paper grain, the shape of a brush
  mark — still have to come from somewhere. They are either generated or taken
  from openly licensed scans; nobody is commissioned.
- The idea that the drawing hand shows the standing of a claim (firm ink for
  measured, pencil for inferred, crayon for a lineage's reading) survives as a
  set of procedural line styles.
- The lineage's own picture vocabulary (Evertz's catalogue, children's
  drawings) can inform shapes and colours but is not redrawn by hand.

**From 12 — entirely fresh.**

- No code, types or tooling are taken over from `atlas/`, `game/` or
  `corpus/`. Their lessons are carried as lessons
  (`research/prior-work-and-models.md` §2).
- `library/` (the extracted texts) and `models/` (the mirrored datasets) are
  source material shared by all three prototypes and remain in use.
- The literature records stay in `../prenatal-psychology-corpus/` as this project's
  own package.

**From 11 — one global language.** *(Revised 2026-11-30: English first; the two-language consequences below apply when German is added.)*

- Every piece of interface text and every register entry exists in English and
  German.
- Quotations: the reading protocol keeps each quotation in its original
  language with a gloss. In the interface a quotation is shown in the user's
  language; where that is a translation it is marked as one and the original
  is one step away.

**From 13 — marking one's own history; permalinks.**

- A user may mark their own history (for example: caesarean, IVF, born early,
  a twin, adopted) so that the piece offers the matching path. The marks are
  stored on the device only, can be changed or cleared at any time, and are
  never required.
- A permalink carries a place in the piece — time, zoom, angle, which layers
  are on, language — and **nothing about the person**: no history marks, no
  notes, no stated intention. A link sent by a practitioner must open the same
  view for anyone.
- Printable plates and moment cards are dropped.

**From 10 — sound.** *(Revised 2026-11-30, "after the outside review" point 5: the layer leads with what reaches the child — the mother's voice, her body's sounds, other voices, the surroundings; the heartbeat is no longer the first strand.)*

- The sound layer is opt-in and comes later than the first chapter. It has
  three strands that can be switched separately: heartbeat, the mother's
  voice, and muffled surroundings. Each is a reconstruction and is labelled as
  one.

**From 6 — the first hour.**

- The chapters "Arrival" (first breath, cord, placenta, skin to skin, finding
  the breast) are in scope. The crying baby and the carried first year
  (Renggli, Janus) are out of the journey itself and may be referred to from
  the register.

**From 9 — the first chapter.**

- The first thing built is the meeting of sperm and egg through the first day
  (chapters 2–5 of `TIMELINE.md`, with chapter 1 as its skippable prelude).
  It depends on none of the 3D datasets and exercises every hard problem: two
  tempi, the look, the register, the pacing, the two languages, permalinks.

## 2026-11-30 — the child includes its periphery

Stated by the project owner as a view the project follows: **the placenta,
the amniotic sac, the membranes and the cord are part of the child.** Changes
in them are as relevant as changes in the embryo or fetus, even though these
parts of the body die at birth.

### What follows

- "The size of the child", "the growth of the child" and any zoom or scale
  that "follows the child" mean the whole — centre and periphery — unless a
  sentence says "the embryo proper" or "the fetus".
- Every chapter from implantation to birth shows what the periphery is doing,
  not only the centre; in days 7–13 the periphery is where nearly all the
  growth is (`research/journey-fact-sheet-chapters-0-and-6-13.md` §2).
- Birth and Arrival include the end of that part of the body: the cord
  finishing, the placenta and membranes born. `post.placenta` is a moment of
  the child's, not only of the mother's third stage.
- Standing: the common origin from the fertilised egg is textbook consensus
  and is drawn as biology. The words "the child's own body" and "dies at
  birth" are van der Wal's reading, adopted here; where the piece says them
  it says whose words they are. The picture must still not draw tissue
  continuity that is not there.
- Research: sizes and changes of placenta, sac, membranes, yolk sac and cord
  by week are to be gathered (corpus note 31).

## 2026-11-30 — after the outside review

The project owner's answer to `research/review-deepseek-2026-11-30.md`, in
the owner's words where quoted.

1. **Interactivity is the point.** "There are already video journeys and
   books with 2D, the interactive element is what makes this unique." A film
   or a document is therefore not the first product; whatever is released
   first is something the hand does something in.
2. **The review's proposals are accepted, with one exception** ("agree with
   the proposals, except the 'no intercourse scene'"). *(Narrowed by the
   owner later the same day: see the table below — three proposals remain
   accepted.)*
3. **The intercourse scene stays.** "It's what makes this realistic and
   slightly controversial, which is ok." It is not taken off the critical
   path. Decision 5 stands as it was: drawn, sagittal, anatomical, unerotic,
   chapter 1, not the first screen, skippable.
4. **Someone who is pregnant while using the piece is not specifically
   covered, "and that's fine."** No separate path or screen is designed for
   that case; the general first screen stands.
5. **Sound and the outside world.** The womb is "not a drum" but also "not
   isolated from its environment": prenatal psychology holds that the baby
   can perceive contact with its mother and with third parties from outside.
   The sound layer therefore leads with what reaches the child — the
   mother's voice, her body's sounds, other voices and the surroundings —
   and the piece shows contact from outside (a hand on the belly, a voice
   addressed to the child) as part of the journey. Standing: that sound and
   other voices reach the uterus is measured (corpus note 32 §8); that the
   child *perceives contact* with particular people is a claim of prenatal
   psychology and is shown as such until corpus note 34 has looked at the
   evidence.

**Addendum to point 5, after corpus note 34.** The evidence was read the
same day. What stands as biology: the uterus is full of sound, outside
voices arrive muffled and the mother's own voice strongest; fetuses move
more while the mother strokes her belly (weeks 21–33 from the last period,
one laboratory, 23 fetuses, blind coding); light on the belly draws eye and
head movements from week 26, and what passes the wall is dim and red
(modelled only); the taste of her food is in the fluid and is learned; her
position, her speaking and her state change the child's within seconds to
minutes; newborns know her voice and things heard often before birth. What
stays the lineage's reading, shown with its name: that the child knows
*whose* hand or voice it is, seeks the father's hands, feels addressed or
takes in feelings as feelings. Against it stand two findings: newborns show
no preference for the father's voice, and the one study of the father's
touch (abstract only) reports no father-specific effect. The contact
practices (haptonomy, bonding analysis, prenatal singing) have no
controlled study of the child. In one sentence: the child measurably
**responds** to contact from outside; that it knows **who** has not been
shown. Caption wording for both layers is drafted in note 34 §13.

### Which proposals of the review hold — corrected by the owner the same day

The owner corrected the session's first reading: "no scanned marks, English
language first, no printed material, focus on 'natural birth' with IVF
secondary, not a smaller first release but staying with the previous
suggestion there."

| proposal of the review | touches | outcome |
| --- | --- | --- |
| a much smaller first release (one page, the egg alone) | decision 9 | **rejected.** The first thing built stays the first chapter as already proposed: the meeting of sperm and egg through the first day, with the intercourse scene as its skippable chapter 1 (`research/first-chapter-storyboard-options.md`) |
| the owner's scanned pencil, brush and paper marks as the texture library | decision 8 | **rejected.** Decision 8 stands as it was: nobody draws; textures are generated or openly licensed |
| printed cards, a printed scale strip | decision 13 | **rejected.** No printed material |
| one language first | decision 11 | **English first.** German follows later; the piece is still built so that languages can be added |
| paths | decisions 3, 13 | **the natural course first** — conception in the body and birth without intervention as the main line; the IVF/ICSI path is secondary and comes later (corpus note 33 holds its facts) |
| flat (2D) drawing first, chosen for what an AI assistant can reliably build and debug | `TECHNOLOGY.md` §2 | **rejected** as a rule for the whole piece (owner, later the same day: "discard the flat drawing first idea"); **reconsidered on 2026-12-03**: flat drawing is fine for the stages where too little data exists to model in three dimensions — see the entry "flat where the data is thin, interactive where it matters" |
| "the hole in the paper": where nothing has been seen, the drawing stops and the paper shows | `IDEAS.md` §5 | **rejected** (owner, same message). How the not-known is drawn stays with `IDEAS.md` §5; the number of line styles is the storyboard's decision 5 and is open |
| the dish and the body as two pictures side by side, "both real, in different places" | decision 4 | accepted; not corrected |
| a public corrections log as the way others contribute | — | accepted; not corrected |
| the fact sheet published alongside the piece | — | accepted as an accompaniment (point 1); not corrected |
| a neutral public title until the lineage has been asked | decision 1 | not addressed; decision 1 stands (working title, ask before going public) |
| session mode, permalinks and history marks postponed | decisions 3, 13 | not addressed; they stay decided, and are not part of the first chapter's first build |
| a practitioner colleague looking at each step | — | the owner's to judge |

Decision 11 is hereby revised (English first). Decisions 8, 9 and 13 are
confirmed against the review. Of the review's ideas, three remain accepted:
the dish and the body side by side, a public corrections log, and the fact
sheet published alongside the piece.

## 2026-12-03 — factoids along the journey

Stated by the project owner: along the way the reading "identified certain
common narratives that turned out to be not biologically accurate (like
sperm count that reaches the egg, as only one example). These factoids will
be interesting to share with the user, at the relevant stage of the
journeys."

### What follows

- The common stories and what was found instead are part of the piece, each
  shown at the stage of the journey where it belongs — not gathered on a
  separate page only.
- This settles the journey-wide half of the "gamified" question (storyboard
  decision 4) in favour of the thread the storyboard called "the stories one
  arrived with": content the viewer meets along the way, the same for
  everyone, nothing stored, nothing counted.
- Source and upkeep: the entries come from `CORRECTIONS.md` and the corpus
  notes; the catalogue placed by stage is `FACTOIDS.md`. A factoid carries
  its setting and standing like every other statement (in a dish, in mice,
  measured in women, not known).
- The tone rules already decided apply: the story is told kindly, never as
  the viewer's mistake; no new myth is put in the old one's place. (The
  session first added that loss and risk factoids would be "offered, not
  shown unasked"; the owner overruled that the same day — next entry.)

## 2026-12-03 — say it once, then do not be shy

Stated by the project owner: "rework safety-and-ethics: present loss and risk
figures and other difficult elements; we want to present a dialog before the
journey starts to warn that it might bring up difficult emotions, that
people should ideally not do it alone, etc — but we don't want to be shy
later during the journey."

### What follows

- **One dialog before the journey** carries the warning: difficult emotions
  may come up; ideally not alone; what the journey contains; what to do if
  it becomes too much. Its answers are "begin" and "not now".
- **After it, the piece is not shy.** Loss and risk figures, interventions,
  the parents' meeting and the other hard parts are shown at their stage,
  plainly, like everything else. No yes / no / not now question before each
  hard passage; no separate "difficult" layer; no repeated warnings.
- **Decision 7 is revised in one clause.** "Difficult material a further
  step inside any layer" no longer holds. The rest of decision 7 stands:
  biology always; each lineage a layer the viewer turns on; spiritual and
  cosmological readings off by default.
- **What stays, because it is not shyness:** the witness position (decision
  2); the pause that is always there and never resumes by itself; the plain
  line saying what a scene shows; no blame of parents and no verdict on
  anyone's own conception or birth; setting and standing on every
  statement; the intercourse scene skippable (decision 5).
- `SAFETY-AND-ETHICS.md` §1–§4 are rewritten accordingly; `FACTOIDS.md`
  shows loss and risk factoids at their stage, marked "difficult" for the
  designer's eye only.

## 2026-12-03 — flat where the data is thin, interactive where it matters

Stated by the project owner: "I reconsidered: 2D is fine for the steps of
the journey where 3D modeling would be too difficult because too little data
is available. Not the whole journey needs to be interactive, only the
important moments."

### What follows

- **The form may differ by stage.** Where measured shapes exist, a stage can
  be modelled in three dimensions; where they do not, it is drawn flat. The
  piece does not have to be one continuous 3D scene.
- **Interactivity is concentrated.** The important moments are interactive;
  the stretches between them may simply be shown — a drawn passage that
  plays, pauses and can be stepped through. Point 1 of "after the outside
  review" (interactivity is what makes the piece unique) stands for those
  moments; it no longer means every part responds to the hand.
- **Where the data is thin** (from `research/prior-work-and-models.md` §4.4
  and the two fact sheets): no measured shape exists for anything before day
  15–17 after fertilisation — the whole first chapter, the days in the tube,
  hatching and implantation; nor for the pregnant uterus week by week, the
  sequence of birth, or the first hour. Measured shapes exist from the third
  week on (the embryo stages), for the fetus in mid and late pregnancy, and
  for the term uterus, a placental lobe and the adult organs. This is the
  session's reading of which stages fall on which side; the owner did not
  list them.
- **Consequence for the first build, to confirm:** the first chapter —
  sperm and egg through the first day — rests on no three-dimensional data
  at all, so by this decision it may be drawn flat, with its important
  moments interactive.
- **Which moments are "important"** is not yet listed. The candidates are
  the highlighted moments of `TIMELINE.md`; for the first chapter the
  storyboard's scenes carry them (being carried; the egg in its cloud; the
  arrival of a few; the crossing; the touch and joining; the first pulse).
- `TECHNOLOGY.md`'s stack and look questions are narrowed by this, not
  answered: the look experiment now has to cover a flat drawn scene as well
  as a rendered 3D one, and the two have to sit together.

## 2026-12-03 — the traumatic material is included

Asked whether "not shy" was meant to include the atrocity imagery of Grof's
sources, the project owner answered: "yes, include this and other 'typical'
traumatic interventions/experiences."

### What follows

- **Grof's imagery is in**, the violent material of the third matrix
  included. The earlier rule "elemental images only; never the atrocity
  material" is reversed.
- **The traumatic interventions and experiences the field typically names
  are in**, each at its stage: before and around conception, in the womb, in
  labour and birth, and in the first hour. The catalogue is
  `DIFFICULT-EXPERIENCES.md`; what each intervention physically is comes
  from obstetric sources (corpus note 35).
- **How it is carried** — the session's reading, to be corrected if wrong:
  the interventions and events themselves are biology and obstetrics and are
  shown in the main line; what a lineage says they *mean* or leave behind,
  and the images reported in regression and in Grof's sessions, are shown in
  that lineage's layer, in its own words, with the standing they have
  (`claimed`, `reported`). Grof's imagery is presented as reports of adults
  in LSD and breathwork sessions, not as what a child lives through.
- **Unchanged:** the witness position — the piece describes and shows, it
  does not put the viewer through it (decision 2); no blame of parents; no
  claim that a prenatal or birth event causes an adult trait
  (`SAFETY-AND-ETHICS.md` §5), so Grof's and Janov's links to adult
  character and illness stay out; short quotation with locator, since the
  texts are in copyright.
- *(Answered the same day — next entry: nothing of it is drawn.)*

## 2026-12-03 — the pictures show the ideal case; the hard things are named

Stated by the project owner: "the journey in images and 3D models is the
'ideal case' with no trauma. The stages name potentially harmful experiences
but don't draw them in imagery."

### What follows

- **Everything drawn or modelled is the undisturbed course**: conception in
  the body, an unharmed pregnancy, a birth without intervention, a first
  hour without separation. This is what the lineage calls the blueprint.
- **The potentially harmful experiences are named, in words, at the stage
  where they belong** — loss, interventions, complications, separation, the
  experiences prenatal psychology calls traumatic, Grof's imagery — with
  their figures and their standing. They are not pictured: no drawn forceps,
  no drawn operation, no drawn incubator, no drawn violence.
- This fixes how the two decisions before it are carried: "not shy" is a
  rule for the text; the picture stays with the ideal case.
- It also settles the form of the paths for now: a person born by caesarean
  or conceived in the laboratory reads their history named at its stage,
  beside the picture of the undisturbed course. Separate drawn paths
  (`TIMELINE.md`, "Paths through the same timeline") are not built. Whether
  the laboratory conception, which is not a harm, is ever drawn stays with
  the earlier decision: secondary and later.
- **A wording duty that follows** (the session's addition, from
  `SAFETY-AND-ETHICS.md`): because the picture shows only one course, the
  text must not call it the "normal" or the "right" one, and must not present
  another course as what the viewer missed.

## 2026-12-04 — the name is "A Beginning"

- The project is renamed from the working title "Womb Surround" to **"A Beginning"**; its directory is `a-beginning/`. This replaces
  decision 1 of 2026-11-29. The subtitle that goes with it: "From conception to the first hour after birth."
- The literature corpus keeps its name, **Womb Surround Corpus**, and its directory `prenatal-psychology-corpus/`.
- "Womb surround" in these documents from now on means only Castellino's practice, never this project. Dated research notes written
  before the change have had the project's name replaced; quotations and the outside review of 2026-11-30 are left as written.
- The question of asking the holders of the lineage for the name falls away. Whether to tell them of the piece, and of the use of
  Castellino's exercise as the model for the centring text, stays open (`OPEN-QUESTIONS.md` 1).

## 2026-12-04 — outlines traced from the NIH and Virtual Human Embryo models may be shipped

- Outlines traced from the NIH 3D Carnegie embryo meshes and from the Virtual Human Embryo project behind them may be shipped in the
  prototype. The owner's reason: the project derives facts (the shape of a specimen at a stage) and does not reuse the images.
- The CC BY credit is still given, in the card's source line and in the module that holds the outlines.
- Widened the same day to **all datasets** under `models/` (de Bakker 2016 and the others): outlines and positions measured or
  traced from them may be shipped as plain coordinates. The datasets' own files, images and renderings are not shipped. Each
  dataset's credit is given as its licence asks.


## 2026-12-05 — voices may include sentences invented by us

- Voices may include sentences invented by us from a narrated experience in a source; each is marked as invented and shows the passage it rests on. Said by the owner.
- The rules for such a sentence (corpus note 46): first person, in English, at most 35 words, plain spoken words; every feeling, image and event in it is in the passage; no added fact, physiology, interpretation or moral; a hard thing is neither smoothed away nor added; one concrete person, never a generalisation.
- Where it shows: the who-line reads "Invented by us, after …" with a small dotted mark, in the strip beside the picture, in the list of voices and on the card, and in the words read aloud; the card shows "What the source tells:" with the passage and the source line. A verbatim voice never carries the mark. Corpus note 46 holds the 162 entries added to note 40's 99 (130 verbatim, 32 invented); `tools/verify-voices.mjs` fails when an invented voice's passage is not in the note or the note does not mark it invented.

## 2026-12-06 — a chapter "Reflection", without a number, follows the journey

Said by the owner:
- Add a chapter "Reflection", which does not carry a number in the navigation bar. It lists potential prenatal-psychology "repetitions", behaviour patterns and struggles later in life around unprocessed birth events, from the different stages.

- (Later the same day.) From the page's opening text these are dropped: the paragraph beginning "Every line is the claim of a named author or school", the paragraph beginning "The struggles come first", and from "How to read this" the sentences on the schools disagreeing about stages, on no mother, father or helper having done wrong (with the Menzam-Sills quotation), and on the patterns not being fixed.
- In general: this is not about "blame" but about clearly stating responsibility — not of the parents, but of the supporting environment and society around a beginning.
- Directness and clarity over false taboos. A child, a parent, a family needs a nurturing, holding environment. We are all responsible. (Corpus note 48 reworded accordingly: section "Frame".)

Our handling (not the owner's words):
- It sits after chapter 13 as a chip without a number, set apart from the numbered ones, at `/reflection/` (old form `?scene=reflection`; a section as the anchor, `#s-12-2`). It is a page of text, not a scene: no drawing, no clocks, no zoom, no layers.
- Every line is the claim of a named author or school, and is shown as one: who says it stands with the statement and is never hidden; the school's crayon mark and colour mark the line; opening it shows the quotation (a German one with its English gloss), a line on what research shows and does not where research bears on it, and the source. None is a finding about the child and none a proven cause.
- A pattern enters only with a source in the library or the corpus (corpus note 48 holds the entries, H01 to H113; `tools/verify-reflection.mjs` fails when a quotation is not in the note or an entry does not exist). A quotation is never edited.
- Kept out of the viewer text are predictions of illness or fate, wrong physiology and insulting labels (corpus note 48 lists them). What a source says a parent felt or did is not kept out for being hard to say (superseded handling: the first version avoided it); it is written so that it does not stop at the parent but names what the surroundings owed; the sources' diagnostic words are given as plain descriptions or kept with the author's name; "many roads", "many show none" and "not a diagnosis" are said before the lists, and the closing words are the authors' own limits.
- "How to read this" is always shown, before the lists, and cannot be folded away; it is the notice on this page, so there is no second dialog. The one dialog "Before you begin" still comes first when the page is opened by its address.
- Lines on what a beginning needs from those around it, from Sills's *Being and Becoming* (corpus note 49), are shown apart from the patterns, generally (after the contents list, so that the stages are one step from the top; moved there on the owner's word) and by stage (after the patterns); and the opening now states it (the owner's words "We are all responsible" stand in it).
- Needs and patterns from Thomas Harms's books (corpus note 50) were added: 30 needs and 10 pattern lines, shown as Sills's are, with his German quotations and their English glosses; a closing paragraph from him follows Sills's. Three first-person sentences invented for infants in baby therapy were proposed and not taken (a therapist's reading of a baby is not put into the baby's mouth).
- From Franz Ruppert's *Frühes Trauma* (with 15 co-authors; corpus note 51) only what was substantially new was taken, on the owner's word: five needs lines, two patterns, one voice.
- From Athanassios Kafkalides's *The Knowledge of the Womb* (sessions with psychedelic drugs in his psychiatric practice; corpus note 52) the same bar was applied, on the owner's word: one pattern (unwanted for one's sex), two needs lines (a welcome that does not hang on the child's sex; a pregnant woman not pressed into sex), three voices. His predictions of illness, his category of inherited rejection and his reading of sexuality were not taken.
- Order and stages follow the journey; chapter 12's four steps stand under Birth, the interventions and circumstances where the text places them. What a well-met passage is said to leave comes last in each section, under its own label. The chip from a chapter opens at the top of the page (where the notice is), not at that chapter's section; each section has a link "to chapter N".

## 2026-12-06 — the name in full: "A Beginning: Journey to Here"

Said by the owner:
- Refinement of the project name: "A Beginning: Journey to Here".

Our handling (not the owner's words):
- The full name stands where the piece names itself: the front page, the document title, the headings of the two READMEs. In running text and in the directory name (`a-beginning/`) the short form "A Beginning" stays. The corpus keeps its own name.

## 2026-12-06 — "Before you begin" shortened

Said by the owner:
- Drop from "Before you begin": the sentences on the invented voices, on many voices being painful and some violent, and on the layer staying off until turned on; and the paragraph "Extra care applies if you are in crisis now, recently bereaved of a child or a pregnancy, pregnant after a loss, in fertility treatment, or have a history of psychosis or dissociation."

Our handling (not the owner's words):
- (Superseded 2026-12-10: the Voices layer now starts on on wide screens, off on phones, and its note "What these voices are", which used to open by itself the first time the layer was switched on in a session, opens only from "About these".) The Voices layer still starts off, the invented voices are still marked where they show, and the note "About these" still says what the voices are; only the dialog no longer says it.
- (Same day.) Added by the owner at the end of the paragraph on strong feelings: "This is an invitation to meet them."
- (Same day.) The tab's title is "<chapter> — A Beginning: Journey to Here" in every chapter and on the page Reflection (the full name, on the owner's word); the front page carries the full name alone. Said by the owner; the short chapter names of the bar are used.

## 2026-12-10 — an About link and box, with imprint and privacy link

Said by the owner:
- A small "About" link at the bottom of all pages that opens a box with a short project description, the contact information and imprint (Moritz Bartl, Traum und Verantwortung e.V., Postfach 81 02 43, 81902 München, www.traum-und-verantwortung.de) and a link to the privacy policy at https://www.traum-und-verantwortung.de/datenschutz/. Our handling (not the owner's words): the two links to the association's site are the only links that leave the site; they open in a new tab without a referrer (`noopener noreferrer`), and the page itself still loads nothing from other sites and sets no cookies.
- On the owner's word the Voices layer is shown by default on wide screens and off by default on phones and narrow windows (decided once when the page opens, in every chapter and for every way of arriving); the viewer's switch decides from then on, for the session. This supersedes "lineage layers off by default" for Voices only (decision 7 and the 2026-12-06 line "The Voices layer still starts off"); the Forces layer stays off until switched on (superseded 2026-12-13: Forces is on by default too, see the end of this file). Its info box "What these voices are" no longer opens by itself (neither at the start nor on switching the layer on): it opens only from "About these". Two paragraphs were dropped from that box, on the sentences we wrote ourselves and on painful against pleasant (the marking of each invented voice on the voice itself stays). Our handling (not the owner's words): the address carries the layer only once the viewer has set it, in both states (`layer=voices` / `layer=none` in the query form, `voices=1` / `voices=0` in the anchor); no parameter means the screen's default; the paragraph of "Before you begin" on Voices now says what they are and that the switch turns them on and off.
- Chapter 0 ("Before") carries egg numbers on its line of years, on the owner's word: one series for both ovaries from Wallace & Kelsey 2010 (a model; per-ovary averages doubled by us; corpus note 53), marks for the first period and menopause with population medians, and a table "Chance of pregnancy by the woman's age" opened by the button "The numbers" (two columns from two studies, never merged). A first version with a drawn band of textbook counts was dropped on the owner's word. The textbooks' "millions" before birth stays in the fetal-ovary view as the textbooks' figure; the hold-card says that the two counts measure different things.
- Chapter 2 ("Carried") was redrawn with the organs of the way in more detail, the count of sperm at five stations (each with what it is: textbook value, counted in ten women, not counted), and a fourth, closest view of one sperm with its parts; part lengths no source gives are marked as ours.
- Chapter 11 ("Womb") was enriched on the owner's word from corpus note 54: the movements by week, the plays (finger, voice, a light, a day) answered only from the weeks at which they were measured, the changes of skin, hair and room; the child is one jointed figure with proportions from the measured tables where they exist, its outline still dotted because every posture is ours. Six story texts were corrected from the same note.
- Chapter 10 ("A body"): the cord is drawn as one tube from the umbilical ring to the placenta side, its root taken from the body's outline; the yolk sac and its stalk follow corpus note 55 (duct broken at about stage 15 after the tissue studies, a vessel remaining; living sizes; free of the outer wall). Where textbooks and tissue studies differ the picture follows the studies and the hold-card names both.
- Chapter 1 ("Parents"): organs and bones redrawn for anatomical accuracy at the same level of detail; her bones are the traced outlines of the birth chapter, his are ours; the MRI findings are unchanged.
- Chapter 3 ("The egg") became a journey: release, pick-up by the fringes, the way through the funnel, held in the wide part (the loop seen in mice). No source times any stretch in a woman; all durations are ours and the clock says so (corpus note 56).
- The front page shows chapter 0 behind the title (the three figures and the egg on its arc of years, without words, line or numbers), in place of chapter 3; on the owner's word.
- The top bar of every chapter and of Reflection begins with the short name "A Beginning", a link back to the front page; on the owner's word.
- Chapter 0 ("Before"): a redesign around an egg that stays at the centre while a life grows around it (with an inward zoom and the ovary as a night sky) was built and, on the owner's word, completely reverted to the design with the egg on its arc between the figures. Nothing of it remains in the code.
- Chapter 11 ("Womb"): the mother is drawn as a standing woman in profile whose belly line follows the measured tape heights; the womb's size was brought to those heights and to chapter 12's womb at term. Her outline and her width before term are ours.
- Chapter 12 ("Birth"), on the owner's word: the child's movements were refined through the school's four steps, and the body's birth is shown as five moments (head out, turning back, shoulders, body, feet). The chapter ends with "Head out, then body": the way onto her chest is not shown, and chapter 13 opens with the child on her chest. The opening and the head's way are one course on one line of time, from the first wave to the child born; the stretch from the first wave to admission is drawn as not measured, and the hours count from admission as the sources do. The order of the body's birth is in Sills; the sideways bend of the trunk, the legs and feet are ours.
- On the owner's word (2026-12-13) the Forces layer is shown by default wherever a chapter has arrows (c6, c7, c8, c10), on all screens, phones included, for every way of arriving; the viewer's switch turns it off and off stays off for the session. Its note "About these arrows" no longer opens by itself, neither at the start nor on switching the layer on; it opens only from its button in the line under the hint. This supersedes "lineage layers off by default" for Forces as well (decision 7, the 2026-12-10 entry on Voices which left Forces off, and the earlier once-per-session note); the line under the hint ("Arrows: readings of preserved embryos ... not measurements.") is the standing notice while arrows are on show. Our handling (not the owner's words): the address carries the layer only once the viewer has set it, in both states (`forces=1` / `forces=0`, in the query and in the anchor); no parameter means on, so an old address without it, which meant off, now means on.
- Chapter 10's closer view centres on the embryo (its outline by stage), not on the stretch to the yolk sac; on the owner's word.
- Two lineage books were mined for Voices and stories on the owner's word: Makichen's *Spirit Babies* (corpus note 57) and Newton's *Journey of Souls* (corpus note 58). Taken: 46 voices (parents' and clients' own words as the authors quote them, each with its setting; for Newton the hypnotist's question) and 7 stories marked as readings that begin "Not a finding". Not taken: words a clairvoyant says a spirit child spoke, sentences invented by us, doctrine, anything that explains a loss, an illness or a death as chosen or consoles with what nobody can know.
- The voices' box has a small cross in its top right corner that closes the layer as the switch does; the statement wraps round it. On the owner's word.
- The age and size block is one line by default from chapter 8 to chapter 12 and opens on a click; it is open by default again in chapter 13 (and, on wide screens, in chapters 0 to 7). On the owner's word.
- Chapter 7 ("Hatching") has its own drawing from day 5 to day 13, after the descriptions of the implanting specimens: nothing appears before the day it is first described; where textbooks and the specimens differ (the closing plug, where the first villi stand) the notes' figure is kept and the card says so. It ends with the child the way it lies in the wall; chapter 8 draws it turned over, and the closing words say so.
- Chapter 10's closer views (body, face, hand and foot) are each fitted to the free area and checked by stepping through them.
- Chapter 12, step 1, says that the back of the head may lie toward her left or her right, with how often each was found by ultrasound in labour (two studies; corpus note 59) beside the MRI finding and the school's names. The later-life patterns Sills ties to the side stand on the Reflection page (corpus note 48, H112 and H113), not in the chapter.
- A deployable copy is written by `tools/build-static.mjs`: plain files, the scripts and stylesheet in one folder named after a hash of their contents. Hashing each file's name was not done: it would mean rewriting every import on each export. A favicon (the egg in its shell) was added.
- Chapter 8 ("First form") opens on the child as chapter 7 ends, turned over: no streak (stage 6a, the day-13 specimens), the first villi at one pole, the outer sac at 1.25 x 1.04 mm. The streak appears at a stop of its own (stage 6b). On the owner's word.

