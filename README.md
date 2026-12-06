<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# A Beginning: Journey to Here

*From conception to the first hour after birth. Until 2026-12-04 the project ran under the working title "Womb Surround", which is the name of Ray Castellino's workshop practice; see [`docs/DECISIONS.md`](docs/DECISIONS.md). The literature corpus keeps its name, Womb Surround Corpus.*

An interactive atlas of the prenatal journey, from the sperm and the egg to
birth and the first hour, for people doing pre- and perinatal work with a
therapist or in a womb-surround group. A slow, zoomable 3D view rendered to
look hand-drawn (nobody draws by hand), on
a timeline that can be paused and entered at any moment; beside it a register
of short quotations, insights and citations from the literature of the field,
each marked with what kind of claim it is and how well it stands.

It is the third prototype in this directory, after `atlas/` and `game/`. It
shares their `library/` and `models/` and has its own literature corpus in
[`../womb-surround-corpus/`](../womb-surround-corpus/).

**Status, 2026-12-03: research and planning only.** There is no code and no
architecture. What exists is a literature survey, a fact base, a technology
and precedent survey, a scene sheet and storyboard options for the first
chapter, a fact sheet for the other chapters, and the planning documents
below. The first thing to be built is the first chapter — the meeting of
sperm and egg through the first day, with the intercourse scene as its
skippable chapter 1 — in English first; German follows later
(`docs/DECISIONS.md`).

## Documents

| | |
| --- | --- |
| [`docs/VISION.md`](docs/VISION.md) | what this is for, who uses it, what it must and must not do |
| [`docs/LITERATURE-REVIEW.md`](docs/LITERATURE-REVIEW.md) | what was read, the lineages, where they agree and contradict, how well each stands |
| [`docs/TIMELINE.md`](docs/TIMELINE.md) | the journey moment by moment: what happens, what the literature highlights, the clocks, the screen-time problem |
| [`docs/IDEAS.md`](docs/IDEAS.md) | brainstorm: what such an atlas could look like, options weighed |
| [`docs/TECHNOLOGY.md`](docs/TECHNOLOGY.md) | technology options and the cheap experiments that decide between them |
| [`docs/SAFETY-AND-ETHICS.md`](docs/SAFETY-AND-ETHICS.md) | what a self-guided tool in this field owes its users; copyright, specimens, names |
| [`docs/INFORMATION-NEEDS.md`](docs/INFORMATION-NEEDS.md) | what still has to be gathered: texts, data, images, people, permissions |
| [`docs/MEDICAL-RESEARCH-PLAN.md`](docs/MEDICAL-RESEARCH-PLAN.md) | where the corpus is weak on medicine and anatomy, and the research to close it |
| [`docs/DECISIONS.md`](docs/DECISIONS.md) | what has been decided, and what follows from it |
| [`docs/OPEN-QUESTIONS.md`](docs/OPEN-QUESTIONS.md) | what is still undecided |
| [`docs/research/prior-work-and-models.md`](docs/research/prior-work-and-models.md) | the two earlier prototypes: lessons, reusable parts; inventory of the 3D datasets and their coverage |
| [`docs/research/datasets-added-2026-11-29.md`](docs/research/datasets-added-2026-11-29.md) | the second dataset sweep: what was mirrored, what is held for study only, what was found and not fetched, what exists nowhere (with the two search reports beside it) |
| [`docs/research/technology-and-precedents.md`](docs/research/technology-and-precedents.md) | WebGPU status, engines, hand-drawn rendering techniques, visual precedents, timeline UI, sound, trauma-informed design |

The reading notes behind the literature review and the fact sheets are in
`../womb-surround-corpus/notes/`, notes 01–34, with verified quotations
and locators.

## Licence

AGPL-3.0-or-later. See [`LICENSE`](LICENSE). Full texts of the literature are
not in any repository and must not be; see `../atlas/docs/LIBRARY.md`.
