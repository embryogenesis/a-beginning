<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Mined from the sibling projects: presentation and play

Research-phase note for A Beginning, written 2026-11-30. It mines the
documentation of `atlas/`, `game/` and `corpus/` for anything that bears on
presenting a prenatal journey interactively and playfully: ideas, mechanics,
metaphors, images, interaction patterns, sound, pacing, how the standing of a
claim was shown, and what was tried and failed. It complements
`prior-work-and-models.md`, which covered structure, lessons and reusable
assets; those are not repeated here. No code, no architecture.

Sections 1–4 are findings, each with a file locator. Sections 5 and 6 are
this note's own assessment and proposals, and are marked so.

**What was read.** `atlas/docs/`: `EPISTEMOLOGY.md`, `STUDIED.md`, `studied/01`–`10`,
`THE-NAME.md`, `IDEAS.md`, `DECISIONS.md`, `REVIEW-2026-11.md`,
`ACCESSIBILITY.md`, `ROADMAP.md`, `INTEGRATION.md`; `atlas/README.md`,
`atlas/TASKS.md`. `game/`: `README.md`, `TASKS.md`, the main design spec in
full (`docs/superpowers/specs/2026-11-26-house-under-the-sea-design.md`,
cited below as "game spec §n"); the two other specs, the thirteen plans and
the `.superpowers/sdd/` reports were read for their prose by a delegated
reader whose findings were spot-checked against the files where they are
quoted. `corpus/src/data/views.ts` and `corpus/src/core/` for their ideas
only. A Beginning: `VISION`, `IDEAS`, `TIMELINE`, `SAFETY-AND-ETHICS`,
`DECISIONS`, `OPEN-QUESTIONS`, and `research/prior-work-and-models.md`.

**Not read.** The game's corpus-extraction plan (not about play); engine
plans 2–4 only skimmed (solver work); `atlas/docs/verify/` reports, except
where the files above quote them; the primary texts themselves — every
quotation in §3 is as the sibling file gives it and has not been checked
against the book for this note.

---

## 1. Catalogue of presentation and play ideas

Each entry: what it is; where it is written; status (**built**, **specified**
= written down and not built, **proposed** = listed as an idea, **dropped** =
tried or checked and withdrawn); what the documents say about how it worked;
and whether `a-beginning/docs/IDEAS.md` already has it (**yes / partly /
no**). Game entries are summarised here and described in full in §2.

### 1.1 From the game

**G1. Stopping as the verb; the slow rhythm as the reward.** Busy input makes
the page beat fast; stillness lets the slow tide through. Game spec §2–§3,
§15–§16. *Specified; the rhythm ladder is built and tested* (§11: "the
inversion the spec argues for … is implemented and tested"). Corrected twice:
the tide is "uncovered" by stillness, not produced by it (§15), and what one
perceives is "the part you are not already moving with" (§16). IDEAS.md:
**partly** (§8 "No streaks, no progress bar, no completion"; §6 "Stillness is
allowed"), but no mechanic in which the viewer's own calm changes the picture.

**G2. The game never says what is rewarded.** The owner's ruling: "the user
needs to playfully discover on their own that stillness/non-doing is the
goal." A sensor label may say what is sensed, "never what is rewarded": "The
page listens to the room" is allowed; "Stay quiet to reach the Long Tide" is
"the same sensor and a ruined game" (`specs/2026-11-27-disturbance-channels-design.md`
§1, §2). Also from Jealous via that spec §2: "It is popular to tell students
to back off when using too much force. This accomplishes no education."
*Specified; labels built.* IDEAS.md: **no** — and it runs the other way: Womb
Surround's rule is "say what is coming" (IDEAS §8).

**G3. No reproach in any wording.** Lines on the page describe and never
advise, with no numbers and no comparatives: "Your eyes are searching the
page." / "You are pressing into the paper." — "…too hard" is not allowed.
Source sentences: "Do not worry about hurting anyone. Being overly shy can
create problems" and "Self-ridicule is destructive" (channels design §1a;
`plans/2026-11-27-disturbance-channels.md`). *Built as text and as a test;
not yet wired into the running page* (delegated reader, Task 14 report).
IDEAS.md: **partly** (VISION "No blame" concerns parents, not the viewer).

**G4. Seaweed hands as the only feedback on the player's state.** "Held
still, they frond with the field. Moved, they stiffen into crayon mittens …
**No number is displayed.**" Game spec §2. *Specified; a text line under the
canvas is built* ("Your hands rest, fronding like seaweed." / "Your hands are
settling." / "Your hands are busy.", `plans/2026-11-26-engine-part-5.md`
Task 15). IDEAS.md: **no**.

**G5. The resting hand is carried.** When the pointer rests, the point of
attention drifts with the water: nothing for three minutes, a barely visible
movement, then "a slow 'dance' across the screen". Game spec §17. *Specified,
never built*; the owner waited twenty minutes for it (`game/TASKS.md`
`cursor-drift-specified-but-not-built`, which calls it "the single clearest
'something is alive here' signal the piece has available"). IDEAS.md: **no**.

**G6. Two timescales of quiet.** The fine disturbance a player makes dies in a
second or two; the large wake takes minutes; one physical rule gives both.
Purpose: "so a player sees that stopping changes something long before
anything else in the design rewards them" (`plans/2026-11-27-viscosity.md`,
goal). Game spec §18. *Built.* IDEAS.md: **no**.

**G7. The player's own wake as the decoy.** One's own disturbance is meant to
look like the tide until it settles — after Jealous's Woozle story: "It is
very possible to track our own footprints and believe we are watching a
treatment" (channels design §1a). *Built as a ripple and found unworkable*:
at its wavelength "the decoy could never have worked, whatever its amplitude"
(game spec §18; `TASKS.md` `agitation-magnitude-unmeasured`). IDEAS.md: **no**.

**G8. Chapters, one mechanic each, no score, no timer, no failure state,
then a free page.** Game spec §4, §9. *Specified; no chapter built.* Reason:
"a puzzle turns palpation into a trick; a pure sandbox teaches the player
nothing about the gestures". Later widened: chapters may be different games
(§12). IDEAS.md: **partly** (chapters with dwell, §3; no scores, §11).

**G9. The player's own earlier strokes come back as the walls of the dark
room** (chapter 5, *The False Room*): "The only antagonist in the game is
accumulated agenda"; "erase, or outlast. Both work". Game spec §4.
*Specified.* IDEAS.md: **no**.

**G10. Help arrives in another hand after effort has failed** (chapter 7):
"A second pair of seaweed hands draws itself at the edge of the skin, in a
hand that is not the player's". Game spec §4. *Specified.* IDEAS.md:
**partly** (§2 "Receiving": "you stand where it ends and receive the one who
has come through").

**G11. Footprints that turn out to be one's own**, and **the patient's side**
("you do not act, you are acted upon"). Game spec §12. *Recorded, not
designed.* IDEAS.md: **no** / **partly** (§2 "As" position, held back).

**G12. The deepest reward is found by walking away.** In a visible but
unfocused window the sea keeps running; "a pulse the player comes back to
find". No message on return: "a congratulatory message on return would
destroy it" (channels design §4.6). Game spec §14. *Window-blur gate built.*
IDEAS.md: **partly** (§8 "Look up"; "The long version").

**G13. Patience is lost slowly, never all at once.** "A hard reset would make
one twitch at minute nine cost the whole ten"; a lapse costs a multiple of
its own length. Game spec §17. *Specified.* IDEAS.md: **no**.

**G14. Five optional senses — eyes, posture, room sound, pressure, device
motion — each its own choice**, off by default, processed locally, the sensor
switched off (camera light out) when disabled, all suspended when the window
is not in front. "With several channels enabled, the reward state is harder
to reach … Turning one off is not a concession." `game/README.md`; channels
and eye-movement specs. *Mostly built; camera channels not confirmed live;
never tested by hand with a real camera or microphone* (delegated reader,
Task 14 report). IDEAS.md: **no**.

**G15. Configurable stillness, "Not a difficulty setting: the same page,
reached from a different body."** Gentle thresholds for tremor
(`plans/2026-11-26-engine.md`, `stillness.ts` comment; game spec §7).
*Built.* IDEAS.md: **no**.

**G16. Reduced motion lowers amplitude, not rhythm**: "the rhythm is the
content" (game spec §7). *Specified.* IDEAS.md: **partly** (§5 "the plain
view … for reduced motion").

**G17. Pigment darkens; light removes darkness.** Wax sits in procedural
paper grain; moving water lifts the page's brightness. After Sutherland's
"something that you turn on in this dark room and the darkness disappears"
(game spec §5.2). *Built.* Measured on screen: light alone gave "4.4 luma out
of 255 … a faint shimmer … not 'breathing'" (§24.7). IDEAS.md: **partly**
(§5 L1, paper grain).

**G18. Coloured dye glowing through the paper** — the owner's "lava lamp or
oil-based projectors"; "the paper stays and the dye glows through it". Game
spec §13. *Decided, not built.* IDEAS.md: **no**.

**G19. As stillness deepens, the drawing recedes and the sea comes forward**:
"the living Tide dominates the awareness while forms move to the background"
(Jealous, game spec §3). *Specified.* IDEAS.md: **partly** (§7 "Text thins
as intensity rises").

**G20. A blank page shows no tide.** "On a blank page there is nothing for
the tide to be perceived through … Any chapter that opens on an empty page
has to put something in the water, or ask the player to." Game spec §24.7.
*Finding from failure.* IDEAS.md: **no**.

**G21. The deepest state must not be a frozen picture.** "A player who
achieves the deepest state is looking at a frozen page, which is
indistinguishable from a crashed one"; the sources call stillness "dynamic".
Game spec §13, §16. *Open.* IDEAS.md: **partly** (§6 "too slow has its own
failure").

**G22. Make the slight thing plain.** "Transcribing that imperceptibility
*literally into pixels per second* … reproduces a blank screen … The
amplitude itself must be plain." Game spec §24.2. *Lesson.* IDEAS.md: **no**.

**G23. A "What this asserts" page.** Game spec §1, §8 risk 5. *Specified.*
IDEAS.md: **partly** (`SAFETY-AND-ETHICS.md` §3, first screen).

**G24. The hand carries the register; citations in the margin; 25 words per
quotation.** Game spec §1, §5.4, §9. *Specified; quotation test specified.*
IDEAS.md: **yes** (§5, §7).

**G25. Showing a disagreement instead of resolving it.** Where two lineages
disagree whether the twenty-minute pulse is a fourth rhythm, the game takes
the smaller reading and "can carry a margin note saying that another lineage
calls this a separate tide, which displays the disagreement instead of hiding
it". Also: Attlee's objection to the game's own central mechanic "must carry
it in the margin" (game spec §5.4, §14). *Decided.* IDEAS.md: **yes**
(§7 "Positions side by side").

### 1.2 From the atlas

**A1. One timeline, warped.** Conception to death on one axis, blended
linear/logarithmic so that "the first sixty days … take up about 44 % of the
width" (`corpus/src/core/timeline.ts` header; `EPISTEMOLOGY.md` "The timeline
warp", listed as invented). *Built.* IDEAS.md: **partly** (§3 "Logarithmic
line", secondary).

**A2. Two clocks, and a third for the interface.** Biographical time ("where
on the lifespan we are looking") and tidal time ("at `tideRate = 1` it is real
seconds, so a Long Tide cycle genuinely takes 100 seconds to watch. Scrubbing
biographical time does not advance it"); a wall clock "drives UI animation
only" (`corpus/src/core/clock.ts`). *Built.* IDEAS.md: **partly** (§3 "The
egg's clock"; `OPEN-QUESTIONS.md` 8).

**A3. A rhythm that never stops but is not always visible.** `detectability`
separate from `amplitude`, after Becker's two unreconciled statements: "A
model that stopped the oscillator would assert something Becker does not; one
that ran it at constant visibility would assert the other thing he does not"
(`clock.ts`; `STUDIED.md` Tier 1). *Built.* IDEAS.md: **no** (nearest: §5
"Draw the not-knowing").

**A4. Hold a still point by hand** (`s` key), pause (`space`), step one fixed
step (`n`), step a day or a week with arrows (`atlas/README.md` "Controls").
*Built.* IDEAS.md: **partly** (pause).

**A5. Powers-of-ten zoom with a ruler of named rungs**, each with a sentence:
"A typical somatic cell, ~10 µm; the human oocyte, 120 µm, is the largest";
"Morula and blastocyst, ~0.15 mm — unchanged in size from the zygote";
"Gastrulation and the primitive streak happen in about a millimetre"
(`corpus/src/core/scales.ts`). *Built.* IDEAS.md: **partly** (§4 scale bar
of known things, semantic zoom).

**A6. A gallery of named views**, "entry points for someone who does not know
where to look", each identical to a permalink: "The zygote, 120 µm",
"Cleavage", "The blastocyst cavity", "The bilaminar disc", "The primitive
streak, at 1 mm", "Four limb buds", "A fetus at 20 weeks"
(`corpus/src/data/views.ts`). *Built.* IDEAS.md: **partly** (§10 permalinks).

**A7. Two bodies, nested.** "before birth there are two bodies, nested"; the
mother's body is the frame the embryo is placed in (`corpus/src/core/subjects.ts`
header). *Built, but the mother stayed a stylised figure with a sphere for a
uterus* (`atlas/TASKS.md` `gravid-body`). IDEAS.md: **yes** (§4 "Always a way
back out to the mother's body").

**A8. Switch a whole register off "and look at what remains".**
`EPISTEMOLOGY.md` "The seven registers". *Built.* IDEAS.md: **yes** (§7
layers).

**A9. Standing drives strength; kind drives colour.** Warrant sets how
strongly a thing renders (measured 1.0 … refuted 0.2), "nothing below
`reported` may render at full strength", and "`refuted` material stays visible
enough to read and too faint to be mistaken for live science"
(`EPISTEMOLOGY.md` "The warrant salience numbers"). *Built.* IDEAS.md:
**partly** (§7 "Standing visible at a glance").

**A10. A field may only light what is no better established than itself.**
"A continuous field may light objects of its own warrant or weaker, and may
not light measured geometry" (`DECISIONS.md`, first entry). *Built.*
IDEAS.md: **no** (VISION has the principle in prose: "Nothing in the picture
should claim more than the weakest thing it shows").

**A11. Measured and authored shapes drawn alike, the difference said in
words**: a visual mark "would assert a precision neither has", because fixed
specimens shrink by around 31 % and up to 50 % (`DECISIONS.md`; `atlas/README.md`
"Measured and authored geometry look the same"). *Decided.* IDEAS.md:
**contradicts** — IDEAS §5 proposes "a firm ink line for what is measured".

**A12. A text version of the picture, from the same state**, naming register
and warrant, rewritten only when something meaningful changes
(`ACCESSIBILITY.md` "What works"). *Built; never heard through a screen
reader.* Limit stated: it "describes layers and scale, not shape or motion".
IDEAS.md: **no**.

**A13. Overlapping claims are not hidden**: a click on six co-linear midlines
returns the measured one first and "the rest as `alternatives`"
(`atlas/README.md` 3a; `EPISTEMOLOGY.md` "The picking priority order").
*Built.* IDEAS.md: **partly** (positions side by side).

**A14. The flash at conception, two readings at one instant, not joined.**
The zinc spark (cell biology) and the lineage's "conception ignition" shown at
t = 0 side by side; "the resemblance is in the *language* … not evidence that
either explains the other" (`studied/02` §3; `STUDIED.md` item 8, "the
source's own merge is the exhibit"). *Built.* IDEAS.md: **partly**
(`TIMELINE.md` "Zinc leaves in a burst"; IDEAS §7 lists "the flash" among
myths).

**A15. A band carrying its own disagreement**: ignitions drawn with a flag for
which members belong to the older two-member model (`STUDIED.md` item 1).
*Built.* IDEAS.md: **partly** (`TIMELINE.md` proposes the three ignitions as
an overlay).

**A16. A timeline of the ideas themselves** — who introduced which concept,
when — because "*when and by whom a claim was introduced* is strong evidence
about its standing" (`studied/06` §5; `provenance.ts`). *Built.* IDEAS.md:
**partly** (§7 glossary "with who coined each"; "The corrections we had to
make").

**A17. Residue and claim kept apart**: what an embryonic movement left behind
(anatomy) versus what is said to be still happening; the caveat quoted from
inside the tradition — Liem: "the ideas presented above are hypothetical in
nature and refer to highly subjective perceptions of the tissue dynamics" —
because "a quotation shows that the qualification is internal to the
literature. It is both more accurate and harder to wave away"
(`EPISTEMOLOGY.md` "The persistence layer's split"). *Built.* IDEAS.md:
**partly** (§6 "Gestures that return … as *their* reading").

**A18. Quality, not only rate.** Becker: "I'm not too much interested in the
rate … I am mainly interested in the quality of it"; a second, unitless axis
on the rhythm display, "labelled as vocabulary, not data" (`studied/06` §2).
*Built.* IDEAS.md: **no**.

**A19. Light belongs to the water.** The medium glows; surfaces give up what
the water receives; off by default; strength capped by the standing of the
claim (`studied/10`; `EPISTEMOLOGY.md` "The luminous medium — built").
*Built.* IDEAS.md: **no**.

**A20. Sonification with its arbitrariness on screen.** Each rhythm
multiplied by 2000 to be heard; "the only thing in it with any claim to
meaning is the *ratio* between the three voices … The panel says this on
screen" (`EPISTEMOLOGY.md` "The sonification"). *Built.* IDEAS.md:
**partly** (§9 sound labelled as reconstruction).

**A21. A "complete case" panel** — one organism (*C. elegans*) where every
cell's history is measured — "explicitly to calibrate how far the human
material is from it" (`studied/08`). *Proposed.* IDEAS.md: **partly** (§5
"Draw the not-knowing").

**A22. A graded comparison panel** whose grades are the content, and a
test that fails if a resemblance is ever graded "formal" without a written
defence (`studied/07`; `EPISTEMOLOGY.md` "The five comparison axes").
*Built.* IDEAS.md: **partly** (§7 positions side by side).

**A23. The heart's own four movements**: "transparency like an open fish
net, stretching into a tube, looping and torsioning into an S shape, and
bending and folding upside down" (Shea, `studied/01` §1). *Built.* IDEAS.md:
**partly** (`TIMELINE.md` heart moment; IDEAS §6 "inward to a centre at the
heart").

**A24. Weekly "growth gestures"** (van der Wal via Shea): week one
"Compression / Rolling / Cracking" (`studied/01` §6). *Proposed, tier 3.*
IDEAS.md: **partly** (§6 "A sequence of reversals").

**A25. Position → form → structure**, a filter showing what is "still at the
position stage on day N" across organs (`studied/01` §7, with the warning
that it is "an overclaim typical of this literature"). *Proposed.* IDEAS.md:
**no**.

**A26. Limb rotation as a gesture**: arms turn out, legs turn in; van der
Wal: "Heart and hands are oriented 'here', while feet and umbilical cord are
oriented 'there'" (`studied/05` §3). *Proposed.* IDEAS.md: **no**.

**A27. Birth as a double spiral** (Korpiun): "A body that spirals around its
central axis slides better through a tight passage than one that does not"
(`studied/03` §6; `IDEAS.md` tier 2 item 4, "Verified"). *Proposed, not
built; source not registered.* IDEAS.md: **partly** (`TIMELINE.md`
"turning … mother and child working the same way").

**A28. Withdrawn: the umbilical reversal at birth.** The idea that the cord's
pulsation flips direction at birth was dropped because "Umbilical vessels
**constrict and cease** … nothing reverses"; the real reversals of the first
breath are through the ductus arteriosus and across the foramen ovale
(`STUDIED.md` "Item 16 is withdrawn"; "one feature removed before it was
built, on evidence"). *Dropped.* IDEAS.md: **no**.

**A29. Withdrawn from public release: the "vitality curve"**, which coupled
trauma and treatment events to the tide's strength; reviewers called it "the
first thing a practitioner screenshots" (`REVIEW-2026-11.md` "Accepted in
principle, deferred"). *Built, listed for removal.* IDEAS.md: n/a — a
warning (see §5).

**A30. Dismissed: a biology-only default.** The atlas opens with every
register on, because hiding some "would imply the hidden registers are less
real rather than differently warranted" (`DECISIONS.md` "No
morphological-only default"). *Decision.* IDEAS.md: A Beginning decided the
other way for spiritual readings (`DECISIONS.md` 7).

**A31. Where the specimens came from: said once, in the README, not in the
picture**, with the project's own admission that the glow does what Nilsson's
lamp did — "material whose acquisition involved death or extraction is
presented luminous and alive-reading, and the viewer is not told …"
(`DECISIONS.md` "Specimen provenance…"; `EPISTEMOLOGY.md` "The Nilsson
photographs"). *Decision, self-criticised, "Recorded here without a
remedy".* IDEAS.md: **partly** (`SAFETY-AND-ETHICS.md` §6).

**A32. A field of light inside the body** — Sutherland's sheet lightning and
lighthouse images, which the atlas's rule "a field may light and may not
alter what it lights" was later found to match (`EPISTEMOLOGY.md` "The image,
and why the agreement with the renderer is a coincidence"). *Finding,
labelled a coincidence.* IDEAS.md: **no**.

### 1.3 From the corpus, in plain words

- **Three clocks** (A2): where in a life we are; the speed the rhythms run at,
  real seconds by default; and the clock that only animates the interface.
  Keeping the first two apart is "the single most important thing about this
  simulator" (`clock.ts` header).
- **The warped line** (A1): early days get most of the width because "That
  is a choice about what the atlas is for, not a fact about time"
  (`EPISTEMOLOGY.md`).
- **The scale ladder** (A5): zoom is a number of metres across the screen,
  not a distance travelled; each rung carries one plain sentence about what
  lives at that size.
- **Stillness that wanders**: the still point drifts on its own, "biased to
  arrive near the turn of the Long Tide — which is where the literature puts
  the still point. This is the project's own model" (`clock.ts`).

---

## 2. The game: how "The House Under the Sea" was meant to play

The game entries of §1 (G1–G25) in their context.
Everything here is from the game spec unless another file is named. Status
throughout: **specified; engine partly built; no chapter exists**
(`game/README.md`: "There is no game here yet, only the pieces a game
needs").

### 2.1 What it is and what the player is

- **The premise.** A page "a child could have made" that "asks the player to
  do the one thing the tradition says the practitioner must do: *stop
  doing*" (spec, opening). The player is in the **practitioner's** position:
  two hands placed on a sea, listening. One chapter idea inverts this and
  makes the player the patient (§12, "The patient's side": "you do not act,
  you are acted upon").
- **The central object** is Sutherland's frame-house suspended in mid-ocean,
  with rooms, open doorways and a garage — a cranium with its spinal canal,
  "and is also exactly what a child draws with a crayon". "Sutherland's
  instruction is *'in your imagination, take the frame of a house'*: he asks
  the reader to draw it. The game makes the player draw it." (§1)
- **What it asserts.** Every drawn thing is either a first-person report,
  carried as a report, or the project's own invention, carried as such. A
  *What this asserts* page says it is not training and not a medical device
  (§1, §8 risk 5).

### 2.2 What the hands do

Four verbs in the drawing chapters (§2), "this chapter-family's default, not
a contract":

| verb | input | effect |
| --- | --- | --- |
| place | click | sets a hand; at most two; once set, they stay |
| draw | drag with the crayon tip | the stroke becomes a solid body *and* an obstacle the sea cannot pass |
| erase | drag with the crayon's other end | removes strokes, lets the sea through again |
| attend | mouse wheel | changes the depth of listening, Zones A→D; "Not zoom" |

- **The only feedback on the player's own state is the drawn hands.** They are
  seaweed, after Jealous: "allowing our hands to be passive, like seaweed
  under the influence of the tide". "Held still, they frond with the field.
  Moved, they stiffen into crayon mittens. That is the whole feedback channel
  for the player's own state. **No number is displayed.**" (§2)
- **The pleasure of the reference game is turned against the player.**
  "*Crayon Physics Deluxe*'s pleasure — my scribble became real — is kept
  intact and then turned against the player: a stroke is an agenda, it is
  physically real, it falls and swings and collides, and it stops the tide
  dead." (§2)
- **Crayon Physics was the reference for look, not mechanics** (§12, owner's
  clarification): chapters may be entirely different games; only the
  crayon-on-paper look is shared.

### 2.3 Progression, reward, failure

- **The rhythm ladder is the reward structure, and it is inverted.** Busy
  play makes the page beat fast (the cranial rhythm, 8–14 a minute, which the
  sources call an effect of the examining hand); settling brings the mid tide;
  stillness brings the Long Tide (about 100 s); deeper still, no rate at all.
  "The fast rhythm is the failure signal and the slow one the reward — the
  inversion of every rhythm game, and a consequence of the sources rather
  than a decision." (§3)
- **As stillness deepens, the drawing fades and the sea gains contrast**:
  "the living Tide dominates the awareness while forms move to the
  background" (Jealous, quoted §3).
- **Three invented meters** — stillness, a slower "neutral" that also needs
  the sea itself to have settled ("so letting go of the mouse is not
  sufficient"), and an accumulating "potency" — all declared invented and
  tunable (§3). The field-settled half was never wired (`TASKS.md`
  `field-settle-gate`).
- **Eight pages, each "one page of paper, one mechanic, one completion
  predicate read out of the simulation. No score. No timer. No failure
  state."** (§4):
  0 *Our Hands* — place two hands; discover that moving them stops everything;
  done when the hands have been still long enough to frond, "with no text".
  1 *Every Drop Knows the Tide* — a drop "will not be pushed"; held still, it
  moves "with something not drawn"; the tide comes from outside.
  2 *The Sea Around Us* — find the field's balance point, "findable only by
  not hunting".
  3 *The House Under the Sea* — draw a house; "The trap closes here. A closed
  house stops the tide at its walls … No stroke solves it; the player must
  erase doorways."
  4 *The Fluid Body* — the house dissolves into one fluid body; a contested
  term enters "in a different hand", in pencil.
  5 *The False Room* — the paper darkens and "the player's own strokes from
  earlier chapters return as the walls of the void. The only antagonist in
  the game is accumulated agenda." Completion: "erase, or outlast. Both work,
  which is the point."
  6 *The Waiting Room* — "There is nothing to do and nothing to find."
  Completion: sustained stillness with no input, "long enough that a player
  will reach for the mouse".
  7 *The Other Pair of Hands* — a disturbance that does not resolve; the
  player exhausts themselves; the game detects stillness *after* failed
  effort, and "A second pair of seaweed hands draws itself at the edge of
  the skin, in a hand that is not the player's, and does what the player
  could not."
  Then *The Sea*: an endless free page, "nothing to complete".
- **Why chapters and not a puzzle or sandbox** (§9): "a puzzle turns
  palpation into a trick; a pure sandbox teaches the player nothing about the
  gestures".
- **Two further chapter ideas, recorded not designed** (§12): *the
  footprints* — tracks appear, the player follows them, they multiply, "and
  they turn out to be the player's own" (after the Winnie-the-Pooh Woozle
  story in Jealous's teaching); and *the patient's side*.
- **Failure is not a state but a texture.** The player's own wake is meant to
  be mistakable for the tide and to take minutes to settle, so that chasing
  it is the error (§13, §18; `TASKS.md` `agitation-magnitude-unmeasured`).
  "Patience decays rather than resetting": a twitch at minute nine does not
  cost all nine minutes, because "self-ridicule is destructive" (§17).

### 2.4 Pacing

- **Risk named in the spec: boredom.** "Chapters 0–3 inside ten minutes;
  every chapter answers stillness within five seconds." (§8 risk 3)
- **Two timescales, from the owner** (§18): "one will not see the cursor
  moving until they rest for minutes, but the visual noise should become
  quieter slowly but visibly almost immediately when you stop doing." Fine
  ripples die in about a second; the large wake takes minutes. The fast
  quietening is "the breadcrumb" that makes the slow reward bearable.
- **The drifting attention point** (§17, the owner's idea; *specified, never
  built*): when the hand rests, the point of attention is carried by the sea.
  "delay the first movement for minutes, then move very very little; progress
  until it over time becomes a fluid, still very slow 'dance' across the
  screen 'with the tides'. users really need to display patience." Three
  minutes to the first movement, ten to the dance. Called "the first mechanic
  that *teaches* while withholding … You perceive the tide by being moved by
  it." "The full arc of this piece is about an hour."
- **The deepest reward is found by walking away** (§14): the twenty-minute
  pulse "is reached **by walking away** … a pulse the player comes back to
  find". Browsers barely run hidden tabs, so it works only in a visible,
  unfocused window — "exactly the practitioner's position: watching without
  acting."

### 2.5 The two model corrections that changed the design

- **"The tide is not produced by stillness. It is uncovered by it."** (§15)
  The first model made the tide appear as the player stilled; the owner
  pointed out the tides are "constantly" moving and the work is "tuning into
  them … making them visible". "Tune in" occurs 1194 times in 50 held files.
- **"Perception is difference, and the player is a floating log"** (§16). The
  owner: "do we depict "reality" or "what we happen to perceive". i opt for
  the latter"; and "it's like becoming a log in water, just floating on top of
  it". The resulting rule: "**What you perceive of a movement pattern is the
  part you are not already moving with.**" Resisting costs; moving with the
  water costs nothing. Fronding seaweed "is not still".

### 2.6 What happened when someone looked

- **The owner's verdict, 2026-11-27** (§24): "i can draw lines, and the text
  changes a bit, but nothing is moving, nothing is breathing, nothing is
  happening … honestly now i don't even know what this is meant to be or
  become any more."
- **Why** (§24.1–24.2): the sea moved three pixels a second; it moved only in
  a stripe an eighth of the page wide; and the drift had never been built
  while the owner waited twenty minutes for it. The principle drawn:
  "Transcribing that imperceptibility *literally into pixels per second* does
  not reproduce the practitioner's experience. It reproduces a blank screen.
  … What has to be hard is **keeping** the tide perceptible … The amplitude
  itself must be plain."
- **"On a blank page there is nothing for the tide to be perceived
  through."** (§24.7) Light alone added "4.4 luma out of 255", "a faint
  shimmer … not 'breathing'". "Any chapter that opens on an empty page has to
  put something in the water, or ask the player to."
- **The reward state threatened to be a frozen picture** (§13): "A player who
  achieves the deepest state is looking at a frozen page, which is
  indistinguishable from a crashed one", while the sources call stillness
  "dynamic". Left as "a chapters-level question" (§16).
- **The house itself did not hold** (§11): "A drawn house is four separate
  rigid bodies, and the tide takes it apart"; the central chapter's mechanic
  was never resolved.

### 2.7 Accessibility and consent in the game

- "**Stillness thresholds are configurable, with a stated default and an
  explicit gentler setting.** A game whose win condition is not moving is
  hostile to anyone with tremor or involuntary movement." (§7)
- Reduced motion reduces amplitude "but **not** rhythm: the rhythm is the
  content" (§7).
- Quotations are real text in the margin, readable by assistive technology;
  a 25-word cap per quotation is enforced by a test (§5.4, §7).

### 2.8 The senses, the words on the page, and consent

From the channels and eye-movement specs and their plans and reports
(delegated reading; the quotations below were checked against the files).

- **Five optional senses** feed one disturbance figure: eye movement
  ("hunting"), head and shoulder sway, room loudness, pen pressure, device
  shaking. All are off at first run and switched one by one; "Not a single
  'sensors' switch and not a difficulty tier" (channels design §1). They add
  up without a cap, on the owner's ruling: "in reality, practitioners also
  need to face all external sources of noise too" (§1, §3).
- **Labels say what is sensed, never what pays**: "The page watches your eyes
  move", "The page listens to the room", "The page feels how hard you press"
  (§2). The game "never says what the goal is" (§1).
- **Eyes closed cost nothing** and are reported as their own state; eyes
  open and settled is described, after Becker: "now do it with your eyes
  open" (`specs/2026-11-27-eye-movement-design.md`). "The distinction is
  descriptive and never gating" (eye-movement design).
- **Leaving the window is not penalised.** An early draft charged the player
  for looking away; the owner corrected it and blur now suspends every sensor
  (channels design §4.6).
- **A broken sensor is told apart from a quiet player**: it shows its reason
  beside its label and stays off (channels design §5, per delegated reader).
- **Privacy**: processing on the device; nothing sent or kept beyond a few
  numbers; disabling a channel stops the sensor itself; "The toggle list is
  the one place the game must be plain, because consent" requires it
  (channels design §2). The README adds that face tracking "degrades in low
  light and on dark skin" (`game/README.md`).
- **Not tested by a person**: no channel was ever checked by hand with a real
  camera or microphone (delegated reader, Task 14 report).
- **Sound**: the game's module map lists "WebAudio drone and tide — no audio
  files" (game spec §5.3); no sound design is written anywhere in the game
  documents.

---

## 3. Images and metaphors that could carry scenes

Quotations are copied from the sibling files, which quote their sources;
locators are the ones those files give. Bold emphasis inside quotations in the
files is omitted here. Registers follow the atlas's usage; "artistic" here
means a literary or natural-history image rather than a claim. None of these
has been checked against the primary texts for this note.

### 3.1 The house, the sea, the drop

| image | author | quotation and locator (as given in the sibling file) | register | where it could sit (own suggestion) |
| --- | --- | --- | --- | --- |
| The house in mid-ocean with open doorways | Sutherland | "Now, in your imagination, take the frame of a house to represent the walls of the brain and then suspend that house in mid-ocean. Notice that, like the house, the walls of the brain have rooms within. Then notice that there are open doorways as well as a little extension that might be called the walls of a garage connected with the house that can represent the spinal canal." — *Teachings in the Science of Osteopathy* (`studied/10`) | biodynamic | the membranes and the fluid inside and outside them; but see §5 on the periphery body |
| One body of fluid inside and out | Sutherland | "The fluid has the same constancy within the ventricles as it does without. There is the same body of fluid all around the brain as within the chambers of the brain." — *Teachings* (`studied/10`) | biodynamic | the amniotic sea; the egg's fluid world in the tube |
| The glass house | Jealous | "The House Under the Sea is like glass … the sea is luminous, The House is transparent to the light … it passes through undiminished. Feel the transparency of the soma." — *An Osteopathic Odyssey*, entry for 23 November, "Glass House" (`studied/10`) | biodynamic | the transparent zona; light drawn in the medium, not on the embryo |
| Entering as a guest | Jealous | "Here we enter a House under the Sea. We are a guest. We rest." — entry on Third Level Stillness, *Odyssey* (`studied/10`) | biodynamic | the viewer's stance as witness; a resting place |
| The glass bowl that breathes | Jealous | "This bowl of water is filled absolutely to the brim. And it's a glass bowl. It's transparent to the tide. And the bowl is breathing. And the fluid is breathing. And it is balanced in its motion upon its stillness." — CRI No. 2 (`studied/10`) | biodynamic | the uterus as a full, breathing bowl moved by the mother's breath |
| Seaweed hands | Jealous | "allowing our hands to be passive, like seaweed under the influence of the tide" — *Our Hands* (`jealous-audio-transcripts`, 32) (game spec §2) | biodynamic | the viewer's pointer at rest; the cilia of the tube |
| The constant body of water | Becker | "one constant body of water with myriads of interchanging patterns in constant motion" (game spec §4, chapter 2, `becker-stillness-2000`) | biodynamic | the tube and the uterus as moving water |
| Every drop, and waves versus tide | Carson | the chapter-1 epigraph and its continuation, "compared with the tide the wind-created waves are surface movements" — `carson-sea-1951` (game spec §5.4) | artistic (natural history) | fast tail beats as waves, the mother's slow rhythms as tide |
| The other breath | Jealous | "there is this other breath. And I don't need to come up for air." — audio 45, "the drowning passage" (game spec §4, chapter 5) | biodynamic | a life in fluid before the first breath; must stay in the register, see §5 |
| Liquid light | Jealous / Pediatrics | "the other pair of hands is inside the child / inside in a pool of liquid light." — Pediatrics Two (game spec §4, chapter 7) | biodynamic | the lineage's reading beside the embryo, in its own hand |
| The pebble in the pond | Sills | the expansion "has the quality of a pebble being dropped into a pond every 20 minutes" — p. 400 (game spec §14) | biodynamic | the egg's calcium pulse, every 10–35 minutes (fact base), as a ring spreading through the egg |
| The turn, not the pulse | Ridley on the slime mould | "This pulse of life moves in one direction, and then reverses directions for fifty seconds each phase" (game spec §16) | biodynamic (reporting biology) | tubal waves that reverse; the egg's lap in the tube |
| Disappearing by synchronising | Milne | the cranial wave "in meditation … slows to its lower limits, where it synchronizes with the breath. It is reduced or may disappear altogether." (game spec §16) | biodynamic | why a rhythm the viewer moves with can drop out of view |
| Turbulence hides | Jealous, Phase Two | "The fluids then cannot be seen clearly because of the turbulence." (game spec §16, from `atlas/docs/verify/rates-as-effects.md`) | biodynamic | — |
| No rate at all | Jealous, *Rates No. 1* | "And then we come to a point of balance of neutrality in the perceptual field where there's no rate at all. And that's the beginning of a whole other dimension of activity." (game spec §16) | biodynamic | — |
| Emergence, not creation | Attlee | "as the system becomes settled, you may feel the gradual emergence of the gentle rise and fall" — `attlee-integration-2019` (game spec §15) | biodynamic | a picture that comes up out of the paper as the viewer settles |
| Not making it happen | Becker | "you don't make it happen when it is good, and you also don't make it not happen when it isn't." — `becker-stillness-2000` (game spec §15); "It's not something you do or look for." — *Life in Motion* (`studied/06` §1) | biodynamic | the viewer cannot speed what the mother's body does |
| Tracking one's own footprints | Jealous, Phase 2 §15 | "It is very possible to track our own footprints and believe we are watching a treatment." (channels design §1a) | biodynamic | the myths strand: following the "winning sperm" |

### 3.2 Light

| image | author | quotation and locator | register |
| --- | --- | --- | --- |
| Light removing darkness | Sutherland | "something that you turn on in this dark room and the darkness disappears" (game spec §5.2, from `atlas/docs/verify/sutherland-light-images.md`) | biodynamic |
| The lighthouse | Sutherland, as given by Marris | "It is like the beam that goes out from the Lighthouse: It lights up the ocean but does not touch it. Sometimes I call it a 'fluid within a fluid', or the 'liquid light'." (`EPISTEMOLOGY.md` "The image, and why…"; "Lighthouse" does not occur in *Teachings*) | biodynamic |
| Sheet lightning | Sutherland | "Do you know anything about sheet lightning? You see its manifestation all through the cloud, but it doesn't touch the cloud." — *Teachings* (`EPISTEMOLOGY.md`) | biodynamic |
| The conception flash read as ignition | Menzam-Sills | "Exciting new research may scientifically confirm this ignition of light as the sperm enters the ovum. … The brightness of the spark created through this process … is apparently associated with the likelihood of survival of eggs observed during in vitro fertilization." — *The Breath of Life* (`studied/02` §3) | biodynamic, beside the measured zinc spark (Duncan et al. 2016) |
| The spark and the midline | Sills | "As the spark is set off in the third ventricle, the quantum midline intensifies in radiance and the conception, heart, and umbilical centers along it ignite in synchrony." — FCB1 ch. 20 (`studied/02` §4) | biodynamic |
| Flashes in turn at the organiser | Weaver | "I did not see more than one unit in a cluster light at any one time: one unit of a cluster lighting, then another, then another, in a spiraling sequence: I think the sequence formed in each cluster... was that of an angular spiral." — *Biography of Unas*, ch. XIV, "This I Saw" (`studied/03` §4) | cosmological (visionary report) |

### 3.3 The forming body

| image | author | quotation and locator | register |
| --- | --- | --- | --- |
| The heart's four movements | Shea | "transparency like an open fish net, stretching into a tube, looping and torsioning into an S shape, and bending and folding upside down within the context of PR, with stillness at the center of the folding" — *The Biodynamic Heart*, ch. 25 (`studied/01` §1) | biokinetic sequence with a biodynamic gloss |
| The heart begins | Shea | "The heart is complete... The heart starts to beat now (twenty-two days postfertilization)" — colour plates (`studied/01` §1) | biokinetic |
| A lentil | Shea and Agneessens | "the initial position of the heart is somewhere between the face and the neck in an incredibly small embryo no bigger than a lentil" — Vol. 5, ch. 3 (`studied/01` §7) | biokinetic |
| The first week's gesture | van der Wal via Shea | "Week one is associated with: Compression / Rolling / Cracking (cracks appear in the shell of the zona pellucida)" — Vol. 5, ch. 3 (`studied/01` §6) | biokinetic, phenomenological reading |
| Hands to the heart, feet to the cord | van der Wal | "Heart and hands are oriented 'here', while feet and umbilical cord are oriented 'there'." — *Foundations of Morphodynamics*, ch. 10 (`studied/05` §3) | anthroposophic (Goetheanistic) reading over a morphological rotation |
| Forces before bodies | Liem, after Jealous and Deora | "1. Implantation der Blastozyste im Endometrium: rhythmische Bewegung der Interstitialflüssigkeit, formative Kräfte, jedoch keine formativen Körper." / "1. Implantation of the blastocyst in the endometrium: rhythmic movement of interstitial fluid; formative forces, but no formative bodies yet." — *Leitfaden Viszerale Osteopathie* §1.3.2 (`studied/05` §13) | biokinetic description, biodynamic claim |
| A movement come to rest | Liem | a sense organ such as the ear as "a movement that has come to rest" — *Foundations*, ch. 24 (`studied/05` §11) | biodynamic |
| The membranes belong to the embryo | van der Wal | "In prenatal life they are part of the human body, of the human embryonic organism" — Liem and van den Heede, ch. 10 (`EPISTEMOLOGY.md` "The periphery body") | biokinetic (recorded so by the atlas) |
| The embryo is not past | van der Wal | "This shows that the embryonic way of being is not in the past, is not a phase in our life we left behind. It is alive and active" — *Foundations*, ch. 10 (`studied/05` §2) | anthroposophic |
| Spiralled water | Conrad, quoted by Menzam-Sills | "The cosmos is spiraled water. The embryo is spiraled water." — *The Breath of Life* (`studied/02` §8) | biodynamic (borrowed from Continuum) |
| Growth before function | Blechschmidt | "growth functions precede all higher functions. The achievements of the embryo are always the precursors of all subsequent accomplishments. As such the former growth functions constitute the natural plan for all adult functions." — *The Ontogenetic Basis of Human Anatomy*, ch. 1 (`THE-NAME.md`; `EPISTEMOLOGY.md`) | biokinetic |
| A tendon as a trace | Blechschmidt | "an aggregation of inner tissue cells, which are initially unspecialized, grow more slowly in one particular direction than the adjacent tissue. In this manner the inner tissue cell aggregation exerts a growth resistance on the neighboring tissue." — *Biokinetics*, ch. 17 (`EPISTEMOLOGY.md`) | biokinetic |
| Bone as a monument to flow | Lee, quoting Schwenk | "The bone has raised a monument in 'stone' to the flowing movement from which it originates." — Lee, *Interface*, ch. 4 (`studied/03` §8) | biokinetic reading, qualitative tradition |
| The body spirals through | Korpiun | "A body that spirals around its central axis slides better through a tight passage than one that does not... The body must present at least one and possibly several L1 pivot points between the opposing spiral movements of the head and pelvis." — *Cranio-sacral-SELF-waves* (`studied/03` §6; pivot later verified as T12–L1, `IDEAS.md` tier 2) | biokinetic |
| Coiling becomes the labyrinth | Weaver | "They must control the coiling and the uncoiling, the spiraling and unspiraling... The spiraling has become involved within them... They have their labyrinths." — *After Those Days*, ch. XXX (`studied/03` §3) | cosmological |

### 3.4 Womb, world, birth, death (THE-NAME)

| image | author | quotation and locator | register |
| --- | --- | --- | --- |
| The body as a placenta | Still, 1910 | "Is not this physical form, this intellectual man, a placenta in principle? A placenta for the purpose of constructing a greater being which we will call life? What is death but a birth from the second placenta to which life has been attached? If this philosophy is true, death is only the delivery of the finished life whose perfection is far superior to the intellectual man, the maternal house of construction, which is left behind." — *Osteopathy: Research and Practice* | cosmological |
| Three births | Druelle, in van der Wal's course material | "Tatsächlich werden wir dreimal geboren. Bei der Empfängnis (das erste Bewusstsein). Unsere nächste Geburt ist unser erster Tod: die Geburt." | cosmological |
| Born into a new outer body | van der Wal, Dornach 1997 | "Werden wir nicht in die Welt wie in einen neuen Außenleib hineingeboren …?" | cosmological (asked, not asserted) |
| Birth and death as one movement | van der Wal, 2019 addendum to *Die Sprache des Embryos* | "Geboren werden und Sterben, Geburt und Tod, zwei Seiten, zwei Aspekte einer ähnlichen, von derselben Bewegung?" | cosmological |
| Tied and untied | Liem | "What is connected in conception, is disconnected ('untied', separated) in the moment of dying (excarnation)." | cosmological (sober form) |
| To remain embryo | van der Wal | "Denn eines der vielen Geheimnisse des Menschen ist es, Embryo zu bleiben!" | anthroposophic |
| The womb-house | Sanskrit temple sanctum | *garbha-gṛha*, "womb-house"; with the Norse "to return to the mother's womb" (reportedly) and Welsh *marwysgafen*, "giving back to the Sea-Mother" | cultural; THE-NAME: "its distribution is precisely why it should not be read as a convergence of insight" |
| The embryo in us – us the embryo | the project's GitHub organisation description | "the embryo in us – us the embryo" — "The dash … marks a reversal, not an elaboration." | artistic (the project's own phrase) |

### 3.5 Self-qualifications worth quoting beside a picture

The atlas found these more valuable than any claim (`STUDIED.md`, "The most
valuable material is where a tradition qualifies itself"):

- Sutherland, as recounted by Jealous: "In 1954, she asked Dr. Sutherland,
  what's moving this system, what's fluctuating the fluids? And he said, I
  don't know." (`EPISTEMOLOGY.md`, `biodynamic`)
- Liem: "the ideas presented above are hypothetical in nature and refer to
  highly subjective perceptions of the tissue dynamics" (`EPISTEMOLOGY.md`)
- Liem on Burr's frog egg: "the frog's egg should not be taken as a
  representative example for the development of symmetry in higher animals
  and humans." (`EPISTEMOLOGY.md`)
- Soesman: "Eine etwas phantastische Geschichte, werden Sie sagen; mit
  Verschiebungen kann man natürlich alles erklären!" (`studied/07` addendum)
- Becker: "I do not feel it occur in every patient, and I do not induce it to
  begin its rhythmic pattern … I do not know when it will make itself
  manifest." (`corpus/src/core/clock.ts`)

---

## 4. How standing and uncertainty were shown

### 4.1 What the atlas built

- **Two axes, kept apart.** *Register* says what kind of claim a thing is and
  drives colour, the dash pattern of a midline, the border of the info drawer
  and a toggle per register (`EPISTEMOLOGY.md` "The seven registers").
  *Warrant* says how well it stands — seven values from measured to refuted
  and invented — and drives visual strength; "nothing below `reported` may
  render at full strength" (`REVIEW-2026-11.md` §1). A default warrant per
  register, and every exception carries a written reason
  (`prior-work-and-models.md` R2 covers the mechanism).
- **The rule for light**: a field may light only what stands no better than
  itself (A10).
- **Measured and authored shapes drawn alike**, the difference in words only
  (A11). The stated cost: "a reader looking only at the image cannot tell
  which stages have specimen-derived surfaces" (`DECISIONS.md`).
- **The caveat travels with the record.** The prenatal-psychology caveat is
  "the one the interface shows every time one of these records is opened":
  "This lineage's claims about encoded memory of prenatal and birth events
  are not established by controlled evidence. … Recovered-memory methods in
  this field have a documented history of iatrogenic confabulation."
  (`EPISTEMOLOGY.md`, `psychological`)
- **Caveats from inside the tradition rather than from the project** (A17,
  §3.5).
- **Disagreements kept visible**: two ignition models in one band (A15); two
  incompatible tide geometries "a seam between two lineages, not a correction
  of one by the other" (`EPISTEMOLOGY.md` "Why two of the three rings were
  withdrawn"); a numeric conflict between Moore and England "left
  unresolved", "because averaging two sources into a number neither states is
  precisely what this project forbids" (`EPISTEMOLOGY.md` "What an
  independent check of the CC0 stage data found").
- **The text equivalent names register and warrant** in a sentence, e.g.
  "This is a Biodynamic osteopathy claim (register: biodynamic), warrant
  reported — first-person report, no instrument reaches it."
  (`ACCESSIBILITY.md`)
- **Colour never the only channel**: register also carried by dash pattern,
  drawer label and the band's spoken name (`ACCESSIBILITY.md`).
- **Contested visual features default off and are capped**: the luminous
  medium "defaults to off, with a test pinning that, so a reader chooses it
  instead of meeting it", and its strength follows the warrant table
  (`EPISTEMOLOGY.md` "The luminous medium — built").
- **Zero counts with their scope**: every absence ("Still never writes …")
  states which books were searched, because "A partial corpus produces
  absences that are facts about the corpus" (`EPISTEMOLOGY.md` "What a zero
  count can and cannot support").
- **The game's version**: the drawing hand shows the kind of claim — crayon
  for the lineage's report, pencil for a term that is not the lineage's own,
  a third hand for the game's inventions; the margin names source and locator
  (game spec §1).

### 4.2 What reviewers criticised

From `REVIEW-2026-11.md` (five machine reviews, recorded with verdicts):

- **The converged finding**: "The disclaimers are in the text; the image is
  in the glow." Sharpest form, the historian: "Placing a Steiner septennium
  band and a Carnegie stage on the same logarithmic timeline, in the same
  additive GPU pass, with the same glow and particles, is synthesis at the
  level of the image. … The comparison was never left to the reader; it was
  composed for them." The project's verdict: "Hue is a category signal. It
  cannot carry confidence."
- **"A citation proves someone said something; it does not grade the
  statement."** → the warrant axis.
- **A sceptic's word without a source**: "poor reliability" stood uncited;
  "a sceptical claim without a citation is as unverifiable as a credulous
  one."
- **The objection with no full answer**, the osteopath: "The tradition
  describes attentional, qualitative phenomena. The atlas turns them into an
  advected velocity field with stagnation points, as if a practitioner's
  hands were CFD probes." And: "a first-person phenomenon drawn as a
  volumetric fluid will always be read as physical, regardless of how many
  disclaimers surround it." The reviewers' remedy: "explicitly diagrammatic
  overlays: glyphs, quotes, timings, not continuous volumetric fields
  coextensive with measured geometry." The atlas answered only the coupling
  half (A10).
- **The vitality curve** (A29): coupling trauma and treatment events to the
  tide's strength implies a treatment effect.
- **A biology-only default** was recommended and later dismissed (A30).
- **What the reviewers said to keep**: "It is not the visualisation. It is
  the epistemic-register-as-first-class-type with automated provenance checks
  and working corrections".
- **The project's own later criticism** (not a reviewer's): the emissive look
  repeats Nilsson's "rhetorical operation" — death-derived material "presented
  luminous and alive-reading" (A31); "the project's discipline lives in its
  prose and its types, and the image keeps making claims of its own"
  (`EPISTEMOLOGY.md` "The Nilsson photographs").

### 4.3 The list of invented things, as a pattern

`EPISTEMOLOGY.md` "Everything this project made up" is declared "Complete
list. If something visible is not derived from a cited source, it is here. If
you find something not on this list that should be, that is a bug". Its
entries follow one shape: **what is sourced, then what is invented, then why
the invention was chosen.** Examples of the kinds of thing listed:

- shapes and sizes of drawn fields (ring radii, speeds, widths), with "What
  is sourced: the three rates … What is invented: the ring radii …";
- every coefficient of a scalar whose *qualitative* shape follows the
  sources (the potency scalar);
- the numbers that make something legible (boundary conductances; Zone D
  "in metres" — "this project's deliberate literalisation");
- the stylised bodies ("A legible proxy. Nothing is traced from a scan");
- the look: "The palette, the exposure, the bloom, the tone curve … All
  chosen by eye";
- the sound: the transposition factor "is arbitrary";
- interface judgements: the order in which overlapping claims surface ("a
  judgement, and worth naming as one");
- the timeline warp ("a choice about what the atlas is for");
- the salience numbers themselves ("Those numbers are invented … the ordering
  itself embeds a judgement");
- the rule tables (which material counts as claim and which as anatomy).

The game kept the same discipline for its meters (`register: artistic`,
`warrant: invented`, game spec §3) and added a lesson about invented numbers
on screen: derive each from "a distance or a ratio against something a reader
can picture" (§17), and "A check on whether a registered number is big
enough cannot take its bar from that same number" (§24.11). Seven constants
were found wrong; "two of them were found by a human eye" (`game/TASKS.md`
`nobody-looks-at-the-page`).

---

## 5. Transfer against the safety rules — own assessment

**This section is this note's assessment, not a finding of the sibling
documents.** The rules are those of `VISION.md` "Principles",
`SAFETY-AND-ETHICS.md` §2 and §4–5, `IDEAS.md` §8 and §11, and `DECISIONS.md`
2, 7, 10. Verdicts: **meets**, **meets if changed**, **collides**.

### 5.1 Transferable, with small changes

| idea | rule it meets | what would have to change |
| --- | --- | --- |
| G6 two timescales of quiet | "Slow, and not too slow"; no lulling | Nothing in principle. The viewer gets an answer within seconds of stopping, so the slow passage is bearable without a trance loop. |
| G20 a blank page shows no movement; put something in the water | slow tempo made perceptible | Nothing. The cloud cells around the egg, the fluid in the tube and the cilia already carry the water's movement (`TIMELINE.md` opening 5). |
| G21 the resting state must stay alive | "no trance loops"; "a place to rest … one step away" | The resting view (IDEAS §8 "island") must keep a slow, visible life — the egg's lap, the mother's pulse — and must not lock into an identical loop, which is the trance risk. |
| G22 make the slight thing plain | honesty about standing | The *speed* can be honest and the *visibility* still plain: a real-duration counter (IDEAS §3) states the true tempo while the picture stays legible. |
| G3 no reproach in wording | "No blame"; "no shame" for the viewer | Extend the rule from parents to the viewer: no "too fast", "you missed", "try again" anywhere. |
| G15 gentle thresholds as "the same page, reached from a different body" | access; no punishment | Only relevant if anything responds to the viewer's stillness at all (see G1). |
| G16 reduced motion lowers amplitude, keeps rhythm | "the plain view … for reduced motion" (IDEAS §5) | None; but the mother's pulse must remain readable as a rhythm when motion is reduced. |
| G24, G25 the hand carries the register; disagreements in the margin | "The hand shows the standing"; "Positions, not a doctrine" | Already in IDEAS. Note the game's distinction: a term that is not the lineage's own gets a different hand from the lineage's own report. |
| A2 three clocks; A3 the rhythm never stops but its visibility varies | `OPEN-QUESTIONS.md` 8 (two tempi at the egg); "Draw the not-knowing" | Use the separation literally: the egg's pulse runs in real time on its own clock while the viewer scrubs another; a rhythm whose human timing is unknown keeps running and is drawn faint, not stopped. |
| A5 scale rungs with one sentence each; A6 named views | IDEAS §4, §10; `DECISIONS.md` 13 permalinks | None. The rung sentences are already in the needed form ("the human oocyte, 120 µm, is the largest"). |
| A9 strength follows standing; A10 a field may light only what stands no better | "Nothing in the picture should claim more than the weakest thing it shows" | In a drawn piece, strength becomes line weight and wash density instead of brightness; a lineage's reading may tint only its own marks, never the biology drawing. |
| A12 a text version from the same state | access; the plain view | Add what the atlas's version lacked: shape and motion, not only layers. |
| A14 the conception flash, two readings at one instant, not joined | "Two voices, kept apart"; "spiritual … off by default" | The biology (zinc release, seen in human eggs in a dish) is the picture; the ignition reading appears only when that layer is on, in its own hand, and labelled as the lineage's. "In a dish" stays on screen. |
| A16 a timeline of the ideas | "The corrections we had to make"; glossary "with who coined each" | None; it serves the student path. |
| A17 the caveat quoted from inside the tradition | "Two voices"; no indicative "the embryo feels" | None. |
| A20 sonification with its arbitrariness stated | sound opt-in, each strand "labelled as reconstruction" (`DECISIONS.md` 10) | Only if sound ever sonifies anything other than the three decided strands; otherwise not needed. |
| A23 the heart's four movements; A26 hands to the heart, feet to the cord | biology first; the reading as a layer | The movements are drawn as biology; Shea's "stillness at the center" and van der Wal's "here / there" go in the register. A26's reading is anthroposophic and belongs with the lineage layers. |
| A28 the withdrawn umbilical reversal | biology first; correct what people carry | The Arrival chapter should show the reversals that happen (ductus arteriosus, foramen ovale) and say plainly that the cord does not reverse; the lineage's claim of a reversal at "birth ignition" belongs in the register, marked as not the anatomy. |
| G12 found by looking away | "Look away from the screen a lot" | Fits unusually well — the piece keeps its slow pace when the viewer looks up, and nothing on return congratulates. **Must change:** if the viewer has paused, nothing runs while they are away ("nothing resumes by itself"). |

### 5.2 Transferable only if changed

| idea | rule it touches | the collision | what would have to change |
| --- | --- | --- | --- |
| G5 the resting hand is carried | "Say what is coming … moves only after" (IDEAS §8); pause "does not resume by itself" | An unannounced drift moves the view without the viewer's act. | Opt-in, announced ("the view will now be carried by the tube"), stopped by the pause, and applied to the *view*, not to a cursor standing for the viewer's body. |
| G1 stopping as the verb, slow rhythm as reward | "No streaks, no progress bar, no completion"; "not too slow — collapse"; anyone with dissociation history (`SAFETY-AND-ETHICS.md` §3) | A reward for stillness trains the viewer to go quiet and stay quiet in front of activating material — close to the trance the lineage warns of, and it turns calm into a performance. | Keep only the weak form: the picture becomes legible when the viewer stops scrubbing (G6), with no deeper reward, no hidden state and no completion. |
| G2 never saying what is rewarded | "Say what is coming"; consent before difficult passages | Withholding is the game's core and the opposite of A Beginning's announcing rule. | Do not transfer. Everything that responds to the viewer says so. |
| G4 seaweed hands as the viewer's mirror | present eyes; no regression | A drawn stand-in for the viewer's own hands near an embryo makes the viewer a participant in the scene, and in birth an attending hand. | If used at all, the pointer is a neutral mark outside the body drawing, never a hand on the embryo or the mother. The "other pair of hands" (G10) is better carried by the people actually present in a scene (midwife, mother, father). |
| G10 help arriving in another hand | "The wound never without the resource"; titration | In the game, help is earned by exhausted effort, i.e. the design produces struggle first. | Help (resource, receiving hands, the way back out) is visible from the start, not unlocked by failure. |
| G13 patience lost slowly | no rewards, no penalties | There is nothing to lose in A Beginning. | Transfer only the principle for a "long version" (IDEAS §3): leaving a slow passage and coming back resumes where it was. |
| G18 dye glowing through paper, lava lamp | the look stays drawn; warm reds of the inside (IDEAS §5) | Strong colour in motion is mood-setting, close to "music that tells the user what to feel" (IDEAS §9). | Colour belongs to the scene (blood, membranes), not to an emotional state; no colour that follows the viewer. |
| G19 the drawing recedes as the sea comes forward | "Text thins as intensity rises" | Fading the biology in favour of a field asserts the field. | Only the register text thins; the biology drawing does not yield to a lineage's field. |
| A19 light belongs to the water | Nilsson caution (A31); standing honesty | A glowing womb fluid makes the scene read as the lineage's "luminous sea" and as alive-and-lit in the way the atlas criticised in itself. | Off by default, drawn in the lineage's hand when on, never brightening the embryo drawing. |
| A11 measured and authored drawn alike | IDEAS §5 "a firm ink line for what is measured" | Direct contradiction between the atlas's reasoned decision and A Beginning's proposal. | Decide explicitly. The atlas's reason (fixed specimens shrink by up to half, so a measured outline is not closer to the living embryo) applies from chapter 8 on; days 0–14 have no measured geometry, so the first chapter does not force the choice. |
| G9 one's own strokes return as walls of a dark room | welcome first; choice before difficult material | Confronting the viewer with their own earlier traces as a void is a designed difficult passage, unannounced. | Do not transfer. |
| G11 footprints that are one's own | myths told "kindly — people love these stories" (IDEAS §7) | As a revelation ("it was you all along") it can read as a trick played on the viewer. | Possible for the myths strand only — e.g. the race, followed and found to be a story — announced and gentle, never about the viewer's own history. |

### 5.3 Collisions — do not transfer as they stand

| idea | rule | why |
| --- | --- | --- |
| G11 the patient's side, "you are acted upon" | witness, third person (`DECISIONS.md` 2); no second-person birth | It is the "As" position by another name. |
| G14 eye, posture, room and pressure sensing | "Nothing leaves the device"; no tracking; the solitary client in crisis | Even fully local, a camera and microphone watching a person meet activating material is surveillance of a vulnerable state; and the game itself recorded that face tracking "degrades … on dark skin". Not for A Beginning. |
| G7 one's own disturbance as a decoy | "Say what is coming"; no tricks | A deception, by design. |
| A29 the vitality curve | no blame; "may have saved a life"; no outcome claims | The general warning for A Beginning: **never couple an event to the vitality of the picture** — no dimming of the embryo when the mother is stressed, no brightening after a "good" birth. That is where mother-blame and outcome claims would enter through the image. |
| The inverted rhythm ladder (G1) applied to the womb | no blame | Making a fast rhythm the "failure" sign would, in a prenatal scene, put a value on the mother's pulse and breath. Rhythms in the womb are hers and are shown as fact, not as a signal about anyone's state. |
| Still, Druelle and van der Wal on birth as death (§3.4) | death imagery "elemental images only" (`SAFETY-AND-ETHICS.md` §4) | Off the picture entirely; at most in a cosmological layer that is off by default, never in the birth chapter itself. |
| The twenty-minute walk-away "reward" (G12) as a deepest state | "No completion" | Transfer the looking-away courtesy (5.1), not the reward. |

### 5.4 Two cautions carried over without an idea attached

- **Synthesis at the level of the image** (§4.2) applies to the house in the
  sea (§3.1): drawing the amniotic sac as Sutherland's open house, or the
  membranes as continuous with the embryo, would draw the lineage's reading
  as the anatomy. The atlas forbade exactly this for the periphery body: "The
  claim must not become visual continuity between embryo and membranes"
  (`EPISTEMOLOGY.md` "The periphery body").
- **"Someone has to look"** (game spec §24.8): every pacing constant
  proposed below is unfinished until a person — ideally a practitioner and a
  client — has watched it.

---

## 6. Candidate interaction ideas — own proposals

**These are this note's proposals, not findings.** Each names the source that
prompted it and has been shaped to the rules in §5. None has been tried.

1. **"The drop will not be pushed" — the sperm are carried.** In chapter 2 a
   viewer who drags at the sperm changes nothing; the waves of the uterus,
   drawn as the mother's movement, carry them to the tube within a minute.
   The race retires itself without a caption saying so. Prompted by game
   chapter 1 (game spec §4) and `TIMELINE.md` opening 3. Announced beforehand
   ("the mother's body will carry them"); no failure state.
2. **Let the tube carry the view.** In chapter 3, an opt-in "be carried"
   control lets the view drift with the egg and its cloud as the tube moves
   them — announced, stopped by the pause, and the view, not a stand-in for
   the viewer. Prompted by G5 (game spec §17) and `TIMELINE.md` opening 5
   ("the mother's doing").
3. **Quiet within seconds, the slow thing within minutes.** When the viewer
   stops scrubbing, the fast detail (tail beats, flicker of the cloud) settles
   visibly within a second or two, and the slow pulse of the egg becomes the
   thing that stands out. Prompted by G6 (game spec §18) and `TIMELINE.md`
   difficulty 2.
4. **Two clocks on the page at the egg.** A small real-time clock for the
   egg's pulse runs on its own while the main timeline is scrubbed or paused
   on another clock; "this takes about seven hours; you are watching it in
   ninety seconds" (IDEAS §3) sits between them. Prompted by A2
   (`corpus/src/core/clock.ts`) and `OPEN-QUESTIONS.md` 8.
5. **While you looked away.** If the piece is playing and the viewer looks
   away (the window loses focus but stays visible), it keeps its slow pace;
   on return a line in the margin says plainly what happened — "the egg
   pulsed three times" — with no praise. If paused, nothing runs. Prompted by
   G12 (game spec §14, the pebble count; channels design §4.6) and IDEAS §8
   "Look up".
6. **A resting place that is never a still frame.** The "island" (IDEAS §8)
   is the egg in its cloud on its slow lap with the mother's pulse — always
   moving a little, never an identical loop. Prompted by G21 (game spec §13,
   §16).
7. **Something in the water from the first frame.** Every scene opens with a
   visible carrier of the medium's motion — the cloud cells, a few flecks in
   the tube fluid, the cilia — so stillness of the viewer never means a blank
   picture. Prompted by G20 (game spec §24.7).
8. **Faint where nobody knows, never stopped.** Rhythms and events with no
   human measurement (the egg's lap in a woman's tube, the zona crossing's
   duration) are drawn running but in a lighter, unfinished line, with the
   setting on screen ("seen in mice"). Prompted by A3 (`clock.ts`
   detectability) and IDEAS §5 "Draw the not-knowing".
9. **The flash at fusion, two hands.** At fusion, the burst of zinc is drawn
   as biology ("in human eggs, in a dish"); with the lineage layer on, the
   "first ignition" appears beside it in the lineage's hand, not joined.
   Prompted by A14 (`studied/02` §3).
10. **Receiving hands that are already there.** In Birth and Arrival the
    resource is drawn from the start, not earned: the hands that will receive
    the baby are visible before emergence, in the scene, drawn in a different
    hand from the biology. Prompted by G10 (game spec §4, chapter 7) and
    IDEAS §2 "Receiving".
11. **The first breath's real reversals.** At Arrival, the flow through the
    still-open ductus arteriosus turns round for a time, the pressure
    difference between the two atria reverses and presses the flap of the
    foramen ovale shut (flow there stops; it does not turn round), and the
    cord's vessels narrow and stop (wording corrected against
    `atlas/docs/verify/tier2-cardiac-placental.md` item 16, mainstream
    reviews, no primary paper read); a margin note says the cord does not
    reverse, and the lineage's "birth ignition" reversal stays in the
    register. Prompted by A28 (`STUDIED.md` item 16).
12. **Gestures drawn as growth, read in the margin.** In weeks 3–8 the heart's
    four movements (net, tube, S, folding) and the limbs' turning — arms out,
    legs in — are drawn as growth, never as hinges; Shea's "stillness at the
    center of the folding" and van der Wal's "Heart and hands are oriented
    'here' …" appear only in the register. Prompted by A23 and A26
    (`studied/01` §1, `studied/05` §3) and IDEAS §6 "Growth, never hinges".
