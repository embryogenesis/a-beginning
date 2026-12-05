<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Open questions

What is still undecided. Answered questions are recorded in
[`DECISIONS.md`](DECISIONS.md) and removed from here.

## For the project owner

1. **Whether and when the holders of the lineage are told of the piece.** The
   name question is settled: the project is "A Beginning" since 2026-12-04
   (`DECISIONS.md`), so nobody has to be asked for the name "Womb Surround".
   Still open: whether Mary Jackson and Tara Blasco (Castellino's school) are
   shown the piece, at what stage, and whether the rights holder is asked
   about the centring text modelled on Castellino's exercise.
2. **Who reviews before anyone outside sees it.** `SAFETY-AND-ETHICS.md` §7
   proposes practitioners from the lineage, people with the lived histories
   the paths address, a lawyer for the opening scene, and a reproductive
   biologist for the first chapter. None is available: the project is one
   person with no experts on call (`research/review-deepseek-2026-11-30.md`,
   "The brief as sent"). The substitutes named so far — the ten questions in
   `research/first-chapter-scene-sheet.md` §6, the public corrections log, a
   practitioner colleague's look (the owner's to judge) — leave the lawyer's
   look at the opening scene and the reading of each path open.
3. **Whether the user's history marks choose a path automatically, or only
   offer one.** Marking is decided; what the piece does with a mark is not.
   History marks are not part of the first chapter's first build
   (`DECISIONS.md`, "Which proposals of the review hold").

Added 2026-11-30 (numbered on, so that references to items 4–12 stay valid):

13. **The ten storyboard decisions for the first chapter**
    ([`research/first-chapter-storyboard-options.md`](research/first-chapter-storyboard-options.md)
    §7, each with a recommendation). Status after the owner's statements of
    2026-11-30:

    | # | decision | status | what settles it, in `DECISIONS.md` |
    | --- | --- | --- | --- |
    | 1 | shape: passage of scenes (A) or one continuous place (B) | open | the scope is settled — "the first chapter as already proposed: the meeting of sperm and egg through the first day, with the intercourse scene as its skippable chapter 1" — the shape is not |
    | 2 | the chapter's first picture: the egg at rest, or a door page | open | — |
    | 3 | order: the sperm's way before the egg's | partly settled | "chapters 2–5 of `TIMELINE.md`, with chapter 1 as its skippable prelude" (From 9) puts the parents' meeting first; `TIMELINE.md` numbers the sperm's way (2) before the egg's (3), but the order of viewing, and whether the egg is seen first as the resting place, was not addressed |
    | 4 | "gamified" across the journey: the stories thread only, or also something stored | partly settled | "Interactivity is the point" ("after the outside review", 1) settles play within each scene; the journey-wide thread and any storage beyond history marks are open |
    | 5 | line styles: does "measured in a dish" share the ink of "measured in women" | open | "the number of line styles is the storyboard's decision 5 and is open" (review table, "the hole in the paper") |
    | 6 | the guess: at the cervix, moved to the tube count, or none | open | — |
    | 7 | crossing into the touch in session mode: both hands or the practitioner's alone | deferred | session mode stays decided but is "not part of the first chapter's first build" (review table) |
    | 8 | the two clocks at the egg: corner ring or alternation | open | — (item 8 below) |
    | 9 | the laboratory path: a door visible to everyone, or only through the history mark | partly settled | "the IVF/ICSI path is secondary and comes later" (review table, "paths"); history marks are not in the first build; the door's visibility is open |
    | 10 | the dish "dance": a fold within S5, or only from the stories page | settled in substance | decision 4, "The dish scene is shown separately as 'what was filmed'", and the accepted "the dish and the body as two pictures side by side, 'both real, in different places'": it is shown in the scene, beside the body's version. Who opens it in session mode is deferred with session mode |

14. *(answered 2026-11-30: the sound layer leads with what reaches the
    child — voice, the mother's body, other voices, the surroundings;
    `DECISIONS.md`, "after the outside review", point 5.)*
15. *(answered 2026-11-30: `DECISIONS.md`, "Which proposals of the review
    hold" — no scanned marks, English first, no printed material, the
    natural course first with IVF secondary, the first chapter as already
    proposed.)*

Added 2026-12-03, created by the decisions of 2026-11-30:

16. **How the not-known is drawn.** "The hole in the paper" was rejected;
    `DECISIONS.md` leaves the question with `IDEAS.md` §5, whose "draw the
    not-knowing" ("leave the paper white and say so") and the storyboard's
    line style "white paper with a thin outline and the words *nobody has
    seen this*" are close to the rejected idea. What replaces it, or how it
    differs, is open.
17. **When German is added**, and whether the German lines already drafted
    in the storyboard are kept as the start of it. English is first; German
    "follows later" without a date.
18. **The public corrections log and the published fact sheet** are
    accepted; where they live, in what form, and from when, is open.

16. **Which moments are the "important" ones that are interactive**, and
    whether the first chapter is drawn flat (it rests on no 3D data) —
    `DECISIONS.md`, "flat where the data is thin, interactive where it
    matters".

17. *(answered 2026-12-03: nothing of the difficult material is drawn; the
    pictures show the ideal case and the stages name the rest —
    `DECISIONS.md`.)*

## To be settled by experiment or design

4. **Which procedural look.** Nobody draws, so the look is ink line and wash,
   brush dabs, or the two by epoch — and it has to pass as hand-made. Settled
   by looking at rendered frames (`TECHNOLOGY.md` §5, E0). Narrowed on
   2026-12-03: stages without measured shapes may be drawn flat, so the look
   has to work for a flat scene and for a rendered 3D one, side by side.
5. **Which stack.** Raw WebGPU with borrowed build tools is the leaning; an
   engine is the alternative (`TECHNOLOGY.md` §2, E5). Narrowed on
   2026-12-03: not every stage needs three dimensions, and only the
   important moments need to respond to the hand; no code exists yet.
6. **The form of the timeline.** Chapters with dwell is the proposal
   (`IDEAS.md` §3; `TECHNOLOGY.md` §5, E6).
7. **Permalinks.** They are in if technologically feasible once the full
   design exists; feasibility is judged then. Not part of the first
   chapter's first build.
8. **How the two tempi at the egg are shown** — the tail at 10–20 beats a
   second against the egg's pulse every 10–35 minutes (`TIMELINE.md`).
9. **The wording of the first screen** and of every passage into difficult
   material, in English first; German later (`SAFETY-AND-ETHICS.md` §3).

## To be settled by further reading or by asking

10. **Human figures for the opening scene**: the size of the cell cloud, how
    many sperm reach the egg, how long zona crossing and fusion take
    (`INFORMATION-NEEDS.md` §3). Searched 2026-11-30 (corpus note 29):
    crossing and joining times now have human dish figures; the size of the
    cloud and the number of sperm at the egg in a woman have no source and go
    on the invented list. Ten questions for a reproductive biologist are in
    `research/first-chapter-scene-sheet.md` §6.
11. **Who first used the term "womb surround".**
12. **Medicine and anatomy.** The corpus is weak here, most of all for the
    first two weeks, which no 3D dataset covers. The plan is in
    [`MEDICAL-RESEARCH-PLAN.md`](MEDICAL-RESEARCH-PLAN.md); every source it
    names is a lead still to be verified.
