<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Decisions

Standing decisions of the project owner, grouped by topic, each with what
follows from it. Where the owner's words are quoted they are marked; "our
handling" marks what the sessions added and the owner has not stated.

The texts the viewer reads are in `src/data/factoids.js` and
`src/data/hard.js`; this file holds the rules they follow, not the
texts.

## 1. Scope and audience

- **Interactivity is the point.** "There are already video journeys and books
  with 2D, the interactive element is what makes this unique." A film or a
  document is not the first product. Interactivity is concentrated on the
  important moments; the stretches between may simply be shown (a drawn
  passage that plays, pauses and can be stepped through).
- **Witness, not re-experience.** Third person, present eyes, the undisturbed
  sequence first. First-person exploration belongs to the session.
- **Who it is for first:** client and practitioner together, and groups.
  Solitary use is supported and designed defensively. Someone who is pregnant
  while using the piece is not specifically covered, "and that's fine": no
  separate path or screen.
- **Where the journey ends:** at the end of the first hour (breath, cord,
  placenta, skin to skin, the breast). The crying baby and the carried first
  year (Renggli, Janus) are outside the journey and may be referred to from
  the register.
- **The first thing built is the first chapter:** the meeting of sperm and
  egg through the first day (chapters 2-5 of `TIMELINE.md`, chapter 1 as its
  skippable prelude). Not a smaller release (one page, the egg alone).
- **The natural course comes first:** conception in the body and birth
  without intervention are the main line. The IVF/ICSI path is secondary and
  later (corpus note 33 holds its facts).
- **No printed material:** no printable plates, moment cards, cards or scale
  strip.
- **Language:** English is the source language. The piece is built so that
  further languages can be added; the interface language is one global
  choice, not shown side by side. A quotation is shown in the interface
  language; where that is a translation it is marked as one and the original
  is one step away (the reading protocol keeps each quotation in its original
  language with a gloss).
- **The user can mark their own history** (for example caesarean, IVF, born
  early, a twin, adopted) so that the piece offers the matching path. Marks
  are stored on the device only, can be changed or cleared at any time, and
  are never required.
- **Permalinks** carry a place in the piece (time, zoom, angle, layers on,
  language) and nothing about the person: no history marks, no notes, no
  stated intention. A link sent by a practitioner opens the same view for
  anyone.
- **Our own list of stations**, not Terry's twelve.
- **Form may differ by stage.** Where measured shapes exist a stage can be
  modelled in three dimensions; where they do not, it is drawn flat. Owner:
  "2D is fine for the steps of the journey where 3D modeling would be too
  difficult because too little data is available. Not the whole journey needs
  to be interactive, only the important moments." Our reading of the data:
  no measured shape exists for anything before day 15-17 after fertilisation
  (the first chapter, the days in the tube, hatching, implantation), nor for
  the pregnant uterus week by week, the sequence of birth or the first hour;
  measured shapes exist from the third week on (the embryo stages), for the
  fetus in mid and late pregnancy, and for the term uterus, a placental lobe
  and the adult organs.
- **Datasets and outlines.** Outlines traced from the NIH 3D Carnegie embryo
  meshes and the Virtual Human Embryo project, and outlines and positions
  measured or traced from any dataset under `models/` (de Bakker 2016, CC
  BY-NC-ND, included, and the others), may be shipped as plain coordinates. The owner's reason: the
  project derives facts (the shape of a specimen at a stage) and does not
  reuse the images. The datasets' own files, images and renderings are not
  shipped. Each dataset's credit is given as its licence asks (CC BY credit
  in the card's source line and in the module that holds the outlines).
- **Source material is shared:** `library/` (extracted texts) and `models/`
  (mirrored datasets) serve all projects; literature records live in
  `../prenatal-psychology-corpus/`.

## 2. The child and its periphery

The owner's view, which the project follows: **the placenta, the amniotic
sac, the membranes and the cord are part of the child.** Changes in them are
as relevant as changes in the embryo or fetus, even though these parts of the
body die at birth.

What follows:

- "The size of the child", "the growth of the child" and any zoom or scale
  that follows the child mean the whole, centre and periphery, unless a
  sentence says "the embryo proper" or "the fetus".
- Every chapter from implantation to birth shows what the periphery is doing;
  in days 7-13 it is where nearly all the growth is
  (`research/journey-fact-sheet-chapters-0-and-6-13.md` §2).
- Birth and Arrival include the end of that part of the body: the cord
  finishing, the placenta and membranes born. `post.placenta` is a moment of
  the child's, not only of the mother's third stage.
- Standing: the common origin from the fertilised egg is textbook consensus
  and is drawn as biology. The words "the child's own body" and "dies at
  birth" are van der Wal's reading, adopted here; where the piece says them it
  says whose words they are. The picture must not draw tissue continuity that
  is not there. Inside the lineage the same rule has an early form: Mott,
  "in effect the fetus and the placenta are not two organisms, but parts of a
  single one" (*The Universal Design of Creation*, 1964, pdf p. 332 [310];
  corpus note 77 §7, §10). The card `fact.11.things-before-people` sets it
  against Buchholz, who counts placenta, cord and fluid as things the child
  meets (corpus note 80).
- Sizes and changes of placenta, sac, membranes, yolk sac and cord by week
  come from corpus note 31.

## 3. What is shown, and how standing is marked

- **Nobody draws.** The piece only renders to look hand-drawn. No illustrator,
  no authored plates, no scanned pencil, brush or paper marks. Textures are
  generated or taken from openly licensed scans; nobody is commissioned. The
  lineage's own picture vocabulary (Evertz's catalogue, children's drawings)
  can inform shapes and colours but is not redrawn.
- **The hand-drawn look is a final pass over a plain, legible rendering** and
  can be switched off. The plain rendering is the accessible and
  reduced-motion version, the version that survives a video call, and the one
  a machine can check. The look is judged early, on a screen, by eye: a shader
  imitating watercolour tends to look like one.
- **The line shows the standing of a claim.** Procedural line styles mark
  measured, inferred, reported, a lineage's reading and our own invention
  (the seven hands, `DEVELOPMENT.md`). Nothing drawn claims more than the
  weakest thing it shows.
- **The picture shows the ideal case; the hard things are named.** Everything
  drawn or modelled is the undisturbed course: conception in the body, an
  unharmed pregnancy, a birth without intervention, a first hour without
  separation (what the lineage calls the blueprint). Potentially harmful
  experiences are named in words at their stage, with their figures and
  standing; they are not pictured: no drawn forceps, operation, incubator or
  violence. A person born by caesarean or conceived in the laboratory reads
  their history named at its stage beside the picture of the undisturbed
  course; separate drawn paths are not built. Because the picture shows one
  course, the text does not call it "normal" or "right" and does not present
  another course as what the viewer missed.
- **Biology always; each lineage a layer the viewer turns on.** Spiritual and
  cosmological readings are off by default. Difficult material is not a
  further layer or step inside a layer.
- **Layer defaults.** The Voices layer is shown by default on wide screens and
  off on phones and narrow windows (decided once when the page opens, for
  every way of arriving); the viewer's switch decides from then on, for the
  session. The Forces layer is shown by default wherever a chapter has arrows
  (c6, c7, c8, c10), on all screens; the viewer's switch turns it off and it
  stays off for the session. The info boxes "What these voices are" and
  "About these arrows" never open by themselves; they open from "About these"
  and from the button under the hint. The line under the hint ("Arrows:
  readings of preserved embryos ... not measurements.") is the standing notice
  while arrows are on show. Our handling: the address carries a layer only
  once the viewer has set it, in both states (`layer=voices` / `layer=none`,
  `voices=1` / `voices=0`, `forces=1` / `forces=0`); no parameter means the
  screen's default (Forces: on).
- **The dish and the body, two pictures side by side, "both real, in
  different places".** The body's version is the main scene (few sperm; the
  egg in its cloud circling slowly, carried by the tube). The dish scene is
  shown separately as "what was filmed"; van der Wal's reading goes in the
  register.
- **The opening scene stays.** A drawn sagittal cross-section of intercourse,
  anatomical and unerotic, as chapter 1: not the first screen, skippable at
  any moment without comment. Owner: "It's what makes this realistic and
  slightly controversial, which is ok." Conception in violence exists and is
  said in one plain sentence there.
- **Sound** is an opt-in layer, later than the first chapter. It leads with
  what reaches the child (the mother's voice, her body's sounds, other
  voices, the surroundings; the heartbeat is not the first strand). Three
  strands can be switched separately: heartbeat, the mother's voice, muffled
  surroundings. Each is a reconstruction and is labelled as one. Owner: the
  womb is "not a drum" but also "not isolated from its environment". The
  piece shows contact from outside (a hand on the belly, a voice addressed to
  the child) as part of the journey.
- **Contact from outside, standing (corpus note 34).** Biology: the uterus is
  full of sound; outside voices arrive muffled and the mother's own voice
  strongest; fetuses move more while the mother strokes her belly (weeks
  21-33 from the last period, one laboratory, 23 fetuses, blind coding); light
  on the belly draws eye and head movements from week 26, and what passes the
  wall is dim and red (modelled only); the taste of her food is in the fluid
  and is learned; her position, speaking and state change the child's within
  seconds to minutes; newborns know her voice and things heard often before
  birth. The lineage's reading, shown with its name: that the child knows
  whose hand or voice it is, seeks the father's hands, feels addressed or
  takes in feelings as feelings. Against it: newborns show no preference for
  the father's voice, and the one study of the father's touch (abstract only)
  reports no father-specific effect. The contact practices (haptonomy, bonding
  analysis, prenatal singing) have no controlled study of the child. In one
  sentence: the child measurably responds to contact from outside; that it
  knows who has not been shown. Caption wording is in note 34 §13.
- **Chapter facts that hold against later correction** (sources in the
  corpus notes cited):
  - Chapter 0 egg numbers: one series for both ovaries from Wallace & Kelsey
    2010 (a model; per-ovary averages doubled by us; note 53), marks for first
    period and menopause with population medians, and a table "Chance of
    pregnancy by the woman's age" from two studies, never merged. The
    textbooks' "millions" before birth stays in the fetal-ovary view as the
    textbooks' figure; the hold-card says the two counts measure different
    things. No drawn band of textbook counts.
  - Chapter 2: sperm counted at five stations, each marked as textbook value,
    counted in ten women, or not counted; part lengths no source gives are
    marked as ours.
  - Chapter 3: no source times any stretch of the egg's way in a woman; all
    durations are ours and the clock says so (note 56).
  - Chapter 7: nothing appears before the day it is first described; where
    textbooks and specimens differ (the closing plug, where the first villi
    stand) the notes' figure is kept and the card says so. It ends with the
    child as it lies in the wall; chapter 8 draws it turned over (no streak at
    stage 6a, day-13 specimens; the streak appears at a stop of its own,
    stage 6b) and says so.
  - Chapter 10: the yolk sac and its stalk follow corpus note 55 (duct broken
    at about stage 15 after the tissue studies, a vessel remaining). Where
    textbooks and tissue studies differ the picture follows the studies and
    the hold-card names both.
  - Chapter 11: the child's outline stays dotted because every posture is
    ours; proportions come from the measured tables where they exist; "plays"
    (finger, voice, a light, a day) are answered only from the weeks at which
    they were measured (note 54).
  - Chapter 12: the body's birth is shown in five moments (head out, turning
    back, shoulders, body, feet) and the chapter ends with "Head out, then
    body"; chapter 13 opens with the child on her chest. From first wave to
    admission is drawn as not measured; hours count from admission as the
    sources do. Order of the body's birth is in Sills; the sideways bend of
    the trunk, the legs and feet are ours. Step 1 gives how often the back of
    the head lay left or right by ultrasound in labour (two studies; note 59)
    beside the MRI finding; the later-life patterns Sills ties to the side
    stand only on the Reflection page (note 48, H112, H113).

## 4. The difficult material

- **Say it once, then do not be shy.** Owner: "present loss and risk figures
  and other difficult elements; we want to present a dialog before the
  journey starts to warn that it might bring up difficult emotions, that
  people should ideally not do it alone, etc — but we don't want to be shy
  later during the journey."
  - One dialog before the journey carries the warning (rules in
    `SAFETY-AND-ETHICS.md` §3). Answers: "begin" and "not now".
  - After it, loss and risk figures, interventions, the parents' meeting and
    the other hard parts are shown at their stage, plainly. No question before
    each hard passage; no separate "difficult" layer; no repeated warnings.
  - What stays, because it is not shyness: the witness position; the pause
    that is always there and never resumes by itself; the plain line saying
    what a scene shows; no blame of parents and no verdict on anyone's own
    conception or birth; setting and standing on every statement; the
    intercourse scene skippable.
- **The traumatic material is included.** Owner: "yes, include this and other
  'typical' traumatic interventions/experiences."
  - Grof's imagery is in, the violent material of the third matrix included
    (reverses the earlier "elemental images only"). It is presented as reports
    of adults in LSD and breathwork sessions, not as what a child lives
    through.
  - The traumatic interventions and experiences the field typically names are
    in, each at its stage: before and around conception, in the womb, in
    labour and birth, in the first hour. Catalogue: `DIFFICULT-EXPERIENCES.md`;
    what each intervention physically is comes from obstetric sources (corpus
    note 35).
  - Our handling: the interventions and events themselves are biology and
    obstetrics and are shown in the main line; what a lineage says they mean
    or leave behind, and the images reported in regression and in Grof's
    sessions, are shown in that lineage's layer, in its own words, with their
    standing (`claimed`, `reported`).
  - Unchanged: witness position; no blame of parents; no claim that a prenatal
    or birth event causes an adult trait (`SAFETY-AND-ETHICS.md` §5), so
    Grof's and Janov's links to adult character and illness stay out; short
    quotation with locator, since the texts are in copyright.
- **Responsibility, not blame.** Owner: "this is not about 'blame' but about
  clearly stating responsibility — not of the parents, but of the supporting
  environment and society around a beginning. Directness and clarity over
  false taboos. A child, a parent, a family needs a nurturing, holding
  environment. We are all responsible."

## 5. Voices

- **Voices may include sentences invented by us** from a narrated experience
  in a source, each marked as invented and showing the passage it rests on.
  Rules (corpus note 46): first person, in English, at most 35 words, plain
  spoken words; every feeling, image and event in it is in the passage; no
  added fact, physiology, interpretation or moral; a hard thing is neither
  smoothed away nor added; one concrete person, never a generalisation.
- **Where the mark shows:** the who-line reads "Invented by us, after ..."
  with a small dotted mark, in the strip beside the picture, in the list of
  voices, on the card and in the words read aloud; the card shows "What the
  source tells:" with the passage and the source line. A verbatim voice never
  carries the mark. Corpus note 46 holds the entries added to note 40's;
  `tools/verify-voices.mjs` fails when an invented voice's passage is not in
  the note or the note does not mark it invented.
- **What was not taken from lineage books (Makichen, note 57; Newton, note
  58; Ruppert, note 51; Kafkalides, note 52; Harms, note 50):** words a
  clairvoyant says a spirit child spoke, sentences invented by us for infants
  in therapy (a therapist's reading of a baby is not put into the baby's
  mouth), doctrine, anything that explains a loss, an illness or a death as
  chosen or consoles with what nobody can know, predictions of illness or fate,
  inherited-rejection categories, readings of sexuality. Taken: the authors'
  quoted words of parents and clients with their setting (for Newton the
  hypnotist's question), and stories marked as readings that begin "Not a
  finding". The same bar (only what is substantially new) applies to further
  books.

## 6. Factoids

Along the journey the reading identified common narratives that are not
biologically accurate (the number of sperm that reach the egg is one example).
Owner: "These factoids will be interesting to share with the user, at the
relevant stage of the journeys."

- A factoid is a common story, or a widely repeated figure, set beside what
  the reading found, or a finding surprising enough to be told where no story
  opposes it. Each is shown at the stage where the biology shows it, the same
  for everyone, nothing stored, nothing counted. Not gathered on a separate
  page only.
- Entries come from `CORRECTIONS.md` and the corpus notes. Displayed texts:
  `src/data/factoids.js`; difficult material: `src/data/hard.js`.
- **Tone rules.** The story is told kindly, as something people carry, never
  as the viewer's mistake. No new myth goes in the old one's place. Every
  display text says its setting and standing (in a dish, in mice, in ten
  women, not known). Nothing says in the indicative what the child feels.
  Nothing tells a viewer what their own conception, gestation or birth was
  like. Loss and risk figures are shown plainly, without commentary, at their
  stage.
- **Held back** (left out because the support is abstract-only and contested,
  or contested with no measured source):
  - How often a twin is lost early (`fixed.vanishing-twin`): "up to 30 %" is
    uncited; "one in eight begin as twins" is cited, unchecked; no primary
    rate is held.
  - Whether the unborn child tells its mother's voice from a stranger's
    (`open.voice-direction`): heart-rate direction does not replicate; most
    studies abstract-only.
  - A preference for face-like light patterns (`open.face-pattern`):
    criticised, then reproduced in direction in small, partly unblinded
    groups.
  - One week for the onset of hearing (`open.hearing-onset`): 16, 19 or 24
    weeks by method.
  - Movement lengthening the cord (`open.cord-winding`): cited and disputed in
    the same papers.
  - Which share of identical twins share one sac (`open.monoamniotic`): about
    4 % against 1-2 %.
  - "Only 4 % are born on the date": cited by one paper from another whose
    abstract does not contain it (note 30 §11); the measured 5 % is used
    instead.
  - A day-night rhythm from 20 weeks: contested (note 27 §2a, §3e).
  - A week when pain begins: contested; "Do not put a pain onset on timeline"
    (note 14 §3).
  - Whether the father's touch differs from a stranger's, and "interactive"
    touch: one abstract each (note 34 §2, rows 1.9-1.10); used only as "not
    shown" in `fact.11.whose-hand`.

## 7. The Reflection page

- A chapter "Reflection", without a number in the navigation bar, follows the
  journey, as a chip set apart from the numbered ones, at `/reflection/` (old
  form `?scene=reflection`; a section as the anchor, `#s-12-2`). It lists
  potential prenatal-psychology "repetitions", behaviour patterns and
  struggles later in life around unprocessed birth events, from the different
  stages. It is a page of text, not a scene: no drawing, no clocks, no zoom,
  no layers.
- Every line is the claim of a named author or school and is shown as one:
  who says it stands with the statement and is never hidden; the school's
  crayon mark and colour mark the line; opening it shows the quotation (a
  German one with its English gloss), a line on what research shows and does
  not where research bears on it, and the source. None is a finding about the
  child and none a proven cause.
- A pattern enters only with a source in the library or the corpus (corpus
  note 48 holds the entries, H01 to H113; `tools/verify-reflection.mjs` fails
  when a quotation is not in the note or an entry does not exist). A quotation
  is never edited.
- Kept out of the viewer text: predictions of illness or fate, wrong
  physiology, insulting labels (note 48 lists them). What a source says a
  parent felt or did is not kept out for being hard to say; it is written so
  that it does not stop at the parent but names what the surroundings owed.
  The sources' diagnostic words are given as plain descriptions or kept with
  the author's name. "Many roads", "many show none" and "not a diagnosis" are
  said before the lists; the closing words are the authors' own limits.
- "How to read this" is always shown, before the lists, and cannot be folded
  away; it is the notice on this page, so there is no second dialog. The
  dialog "Before you begin" still comes first when the page is opened by its
  address.
- Lines on what a beginning needs from those around it (Sills, note 49;
  Harms, note 50) are shown apart from the patterns, generally (after the
  contents list) and by stage (after the patterns). What a well-met passage is
  said to leave comes last in each section, under its own label. Order and
  stages follow the journey; chapter 12's four steps stand under Birth.
- The chip from a chapter opens at the top of the page (where the notice is);
  each section has a link "to chapter N".
- From Ruppert (note 51) and Kafkalides (note 52) only what was substantially
  new was taken, on the owner's word.
- The same bar for the notes read in December 2026 (60 to 66), 2026-12-21:
  eight patterns (Boadella, Brekhman, Grof three times, Jane English, Somé,
  Alberti) and two needs (Somé, Leboyer). Grof's later-life picture of the
  planned cesarean is shown with his own words that it rests on "first
  clinical impressions that require further validation". Grof's link between
  forceps and needing help for the "final push" was not taken (the piece
  already says this of the third step and of forceps); nor his reading that a
  pregnancy replays the mother's own beginning (no Reflection kind fits it, and
  Renggli's line on parents' openness through a pregnancy stands already).
  Somé's cosmology of a soul's "contract", her predictions of violence and
  illness, and Leboyer's and Grof's predictions of later fate stay out.

## 8. Name and chapters

- The project is named **"A Beginning: Journey to Here"**; subtitle "From
  conception to the first hour after birth." The full name stands where the
  piece names itself: the front page, the document title, the headings of the
  READMEs. Tab title: "<chapter> — A Beginning: Journey to Here" in every
  chapter and on Reflection (short chapter names of the bar); the front page
  carries the full name alone. In running text and in the directory name
  (`a-beginning/`) the short form "A Beginning" stays. The top bar of every
  chapter and of Reflection begins with the short name "A Beginning", a link
  to the front page.
- The literature corpus keeps its name, Womb Surround Corpus, and directory
  `prenatal-psychology-corpus/`. "Womb surround" in the documents means only
  Castellino's practice, never this project. Whether to tell the lineage's
  holders of the piece, and of the use of Castellino's exercise as the model
  for the centring text, is not settled.
- The front page shows chapter 0 behind the title (the three figures and the
  egg on its arc of years, without words, line or numbers).
- Chapter 0 keeps the egg on its arc between the figures; a redesign around an
  egg at the centre with a life growing around it was built and reverted on
  the owner's word.

## 9. Legal and site

- A small "About" link at the bottom of all pages opens a box with a short
  project description, the contact and imprint (Moritz Bartl, Traum und
  Verantwortung e.V., Postfach 81 02 43, 81902 München,
  www.traum-und-verantwortung.de) and a link to the privacy policy at
  https://www.traum-und-verantwortung.de/datenschutz/.
- Our handling: the two links to the association's site are the only links
  that leave the site; they open in a new tab with `noopener noreferrer`. The
  page loads nothing from other sites and sets no cookies.
- Nothing leaves the device (see `SAFETY-AND-ETHICS.md` §2).
- A deployable copy is written by `tools/build-static.mjs` (plain files, the
  scripts and stylesheet in one folder named after a hash of their contents).
  Hashing each file's name was not done: it would mean rewriting every import
  on each export.
- A public corrections log is the way others contribute; the fact sheet is
  published alongside the piece.

## 10. Not to be built

Rejected by the owner; do not propose again.

| idea | where it stands |
| --- | --- |
| an illustrator; hand-drawn or authored plates; the sketchbook look; authored plates in a hybrid look; a paper-first experiment | nobody draws (§3) |
| the owner's scanned pencil, brush and paper marks as the texture library | textures are generated or openly licensed (§3) |
| printable plates, moment cards, printed cards, a printed scale strip: any printed material | §1 |
| English and German as equals from the start | English is the source language, others added later (§1) |
| a much smaller first release (one page, the egg alone) | the first chapter stays the first build (§1) |
| dropping the intercourse scene | it stays (§3) |
| a film or a document as the first product | interactivity is the point (§1) |
| flat (2D) drawing as the rule for the whole piece | allowed only for stages where too little data exists to model in 3D (§1) |
| "the hole in the paper": where nothing has been seen, the drawing stops and the paper shows | rejected; the not-known is drawn in the `unseen` hand (white paper, thin outline, "nobody has seen this") |
| a separate path or screen for someone pregnant now | §1 |
| a yes / no / not now question before each hard passage; difficulty as a separate chosen layer; repeated warnings | §4 |
| drawn trauma: forceps, operations, incubators, violence | §3 |
| drawn separate paths for caesarean or laboratory conception | §3 |
