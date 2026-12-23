<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Journey fact sheet — chapter 0 and chapters 6–13

> **Research record.** Written before the scenes were built and kept because
> the scene code cites it as a source. Its numbers and note locators stand.
> Some documents it names (`datasets-added`, `play-precedents`,
> `mined-…`, `IDEAS.md`, `INFORMATION-NEEDS.md` and other planning papers)
> were removed before release and survive only in the repository history;
> what was decided from them is in [`../DECISIONS.md`](../DECISIONS.md).

The lighter companion to [`first-chapter-scene-sheet.md`](first-chapter-scene-sheet.md)
(chapters 1–5). It condenses what the reading notes hold for the rest of the
journey in [`../TIMELINE.md`](../TIMELINE.md) — Before; Down the tube;
Hatching and implantation; The first form; Being found; Becoming a body; In
the womb; Birth; Arrival; and the band "what comes through the cord" — so
that the overall design (the form of the timeline, the zoom ladder across
the whole journey, what each chapter can honestly show) can be decided. For
the owner, a designer and a modeller. It adds no source. Every number is
copied from a corpus note or a research document and carries its locator.

Written 2026-11-30. No architecture, no code, no sound design (decision 10).
Where this sheet has a number of its own — a conversion, a compression
factor, a ranking — it is marked **mine**.

How this sheet was made: notes 07 and 13 and the research documents named in
§0 were read directly; notes 14, 18, 20, 21, 23, 24, 26, 27, 28, 29 and 30
were read through figure extractions made for this sheet that copy each value
with its note and section. Locators therefore point at the notes, never at
the extraction. A value that matters for a build decision should be checked
at its locator before it is drawn.

## 0. Conventions

### Standing words

As in the scene sheet §0, unchanged, with one addition for this half of the
journey (fixed specimens):

| standing | means | notes' tags |
| --- | --- | --- |
| **measured in women** | measured in or from a living woman's body or a living fetus in her (ultrasound, MRI, urine hormone, registry at birth) | [HV] `measured` |
| **measured on fixed specimens** | measured on embryos or fetuses that were dead and preserved (Carnegie collection, Hertig–Rock series, England's and Nilsson's specimens) — shrunken and possibly distorted (§3) | [HV] in notes 13 and 18 counts hysterectomy specimens; here they are called fixed, because what was measured was preserved tissue |
| **measured in human cells in a dish** | human embryos or tissue in a laboratory (IVF time-lapse, extended culture, engineered endometrium) | [HT] `measured` |
| **seen in mice / in monkeys / in other animals** | the species is named every time | [A:species] |
| **textbook consensus** | a round textbook value whose own source is not given | [R], `claimed` at textbook authority (note 13 §1) |
| **cited, unchecked** | a primary figure known only through an abstract or a review | `cited` |
| **modelled** | a value from a calculation or a model, not an observation | `modelled` |
| **contested** | sources disagree, or the only source is doubtful | `contested` |
| **refuted** | shown wrong by the sources read | `refuted` |
| **a lineage's reading** | what a school of practice says it means — always with whose it is | `biokinetic`, `biodynamic`, `psychological`; warrants `reported` / `claimed` |
| **to be invented** | no source gives it; the project decides it and lists it publicly (`../SAFETY-AND-ETHICS.md` §5) | `artistic` / `invented` |
| **mine** | the arithmetic or suggestion of this sheet's author | `inferred` (mine) |

A row may carry two words ("measured in women; cited, unchecked").

### Age conventions — stated for every figure

Four zeros occur in the notes. Every figure below says which one it uses.

| label used here | zero | who uses it |
| --- | --- | --- |
| **PF** (days or weeks post-fertilisation) | fertilisation | embryology textbooks, Carnegie staging, O'Rahilly & Müller, Sadler's fetal table; the project's own timeline (note 07 head; note 07 §4 last row) |
| **PO** (days post-ovulation) | the estimated day of ovulation | Wilcox 1988 and 1999 (implantation, early loss), Jukic 2013 (length of pregnancy). Ovulation and fertilisation differ by up to about a day (note 26 §3) |
| **hpi** (hours post-insemination / post-injection) | sperm added to eggs in a dish (IVF) or injected (ICSI) | all dish time-lapse (notes 07 §2, 20, 26). Conventional IVF runs about 1–1.5 h later than ICSI (note 07 §2) |
| **GA** (weeks of gestation, from the last period; also "menstrual" or "postmenstrual" age) | first day of the last menstrual period | obstetrics, ultrasound, WHO and INTERGROWTH charts, de Vries's movement studies, cord and fluid registries, term and due date (notes 07 §4, 23 §2a, 27 §2a, 30) |

**Conversion (the notes' rule: GA ≈ PF + 2 weeks, note 07 head; note 13 head
"GA ≈ PF + 14 d"; `core/timeline.ts` (days + 14) / 7, `mined-corpus-records
§5.2`).** The rule assumes a 28-day cycle with ovulation on day 14; for any
one woman it can be off by days (note 30, dating; detailed in chapter 12).

| PF day | PF week (completed) | GA week (completed) | what sits there (for orientation) |
| --- | --- | --- | --- |
| 0 | 0 | 2 | fertilisation |
| 5–6 | 0 | 2 | hatching |
| 14 | 2 | 4 | expected period missed; streak about to appear |
| 21 | 3 | 5 | first somites; heart fields (pre-2010 ages) |
| 28 | 4 | 6 | limb buds; first beats seen by ultrasound in dated pregnancies begin to be reported (chapter 8) |
| 42 | 6 | 8 | hand plates, foot plates |
| 56 | 8 | 10 | end of the embryonic period |
| 70 | 10 | 12 | |
| 112 | 16 | 18 | |
| 140 | 20 | 22 | |
| 154 | 22 | 24 | |
| 182 | 26 | 28 | |
| 245 | 35 | 37 | start of "term" |
| 266 | 38 | 40 | the calculated date (280 days from the last period) |
| 280 | 40 | 42 | end of "term" |

Rules of the sheet: a figure stated in one convention is never silently moved
into the other; where this sheet converts, the converted value is marked
**mine**. "Week 20" without a convention is an error to be fixed at the
source, not guessed.

### Screen time and the size of the screen

Screen times are the proposals in `TIMELINE.md` (chapter table). Compression
= real duration ÷ screen time; magnification = screen size ÷ real size, with
the screen taken as about 30 cm across (a tablet at arm's length), as in the
scene sheet. Both are **mine** throughout.

### Figures the older projects carry and the notes overrule

From `mined-corpus-records §4.1` (corpus) and `mined-atlas-verify-reports §5`
(atlas). These numbers are still in `atlas/`, `corpus/`, textbooks, and in
places in `TIMELINE.md` and `MOMENTS.md`. Do not take them over.

| # | what the older material says | what holds | locator |
| --- | --- | --- | --- |
| 1 | Carnegie stage ages CS6 13–15, CS7 15–17, CS8 17–19, CS9 19–21, CS10 22–23 … CS23 56–60 d PF (pre-2010 scheme; UNSW table, note 07 §2d) | O'Rahilly & Müller 2010: CS6 "16–18?", CS7 "18–21?", CS8 21–25, CS9 25–27, CS10 "28–30?", CS11 28–30, CS12 29–31, CS13 30–33, CS14 33–35, CS15 35–37, CS16 37–40, CS17 39–42, CS18 42–45, CS19 45–47, CS20 47–50, CS21 49–52, CS22 52–55, CS23 53–58 d PF; the 1987 stage 6–10 ages "probably 3–5 days too young"; Streeter's Horizons (England 1983) run 8–10 days early from stage ≈14 | note 18 §3k; `mined-corpus-records §4.1` #1; `mined-atlas-verify-reports §1.4, §2` |
| 2 | first heartbeat "day 22" (Larsen; corpus `FIRST_BEAT_DAY`; `MOMENTS.md` `emb.heart` "d 21–23") | by ultrasound in dated pregnancies, first beats somewhere between day 20 and day 35 PF; "day 22" is the early edge of that window, not a measured onset; tied to CS10 under the 1987 ages, which the 2010 revision moves to "28–30?" | note 29 §10 ("Question 9"; `TIMELINE.md` cites it as "§9"); note 18 §5; `mined-corpus-records §4.1` #2 |
| 3 | umbilical cord "50–60 cm" at term (Sadler; corpus `cord-length-term`; note 07 §2f) | median at 40 weeks GA 57.5–62 cm by sex and birth order, 5th–95th percentile about 40–85 cm (Linde 2018); "'50–60 cm' is the lower half of normal, not the normal range" | note 07 §2f; note 23 §3, §8 item 4; note 27 §10 row "cord length at birth"; note 21 §8 |
| 4 | quickening placed at PF weeks 16–20 (corpus window days 112–140) | the LMP-stated range was put on the PF axis without shifting: ≈ 2 weeks late. Quickening 14–22 wk GA (Einspieler 2021) | `mined-corpus-records §4.1` #11; note 27 §10 row "quickening" |
| 5 | preterm < 259 d, post-term > 294 d, viability < 154 d applied to PF days | these are 37, 42 and 22 GA weeks × 7 applied to PF days: each threshold two weeks off | `mined-corpus-records §4.1` #13 |
| 6 | fundal height rule applied to PF weeks | "fundal heights in this model run about two weeks behind the clinical rule of thumb" (corpus's own admission) | `mined-corpus-records §1.7` |
| 7 | WHO estimated fetal weight indexed by "gestational week" without convention | Kiserud's ages are GA from the last period, confirmed by crown–rump length | `mined-corpus-records §4.1` #18; note 23 §2a |
| 8 | disc "roughly a millimetre across" when the streak appears (day 13) | CS6 0.2 mm (1987) / greatest length 0.3 mm (2010); 1–1.5 mm is CS8 | `mined-corpus-records §4.1` #4; note 18 §3k |
| 9 | amniotic fluid bands by week (30–100 mL at wk 12 … 400–900 at wk 40) | "recalled from the study's reported shape", TODO(verify) in the corpus itself; the notes compute from Brace & Wolf's equation (chapter 11) | `mined-corpus-records §4.1` #10; note 07 §2e; note 27 |
| 10 | fetal crown–rump lengths for PF weeks 12–36 (120 … 355 mm) | flagged "TODO(verify) interpolations" by the corpus itself; WHO gives no CRL or crown–heel length; Sadler's 4-week bins and England's per-week specimens are the only sources (chapter 11) | `mined-corpus-records §1.6, §4.1` #17; `mined-atlas-verify-reports §1.4` |
| 11 | labour "onset 266–270 d, passage 270–271, emergence 271–272" (corpus); first stage "12 h / 7 h", second stage "50 / 20 min" (Moore, note 07 §2f) | Zhang 2010: nulliparous first stage from 2–2.5 cm a median 8.4 h (95th percentile 20 h); second stage medians 0.6 h without and 1.1 h with epidural | note 07 §2f; note 24 §2; `mined-corpus-records §4.1` #12 |
| 12 | early loss "70 %" and more; "25 % survive to birth" (lineage sources) | 31 % of hormone-detected pregnancies lost, 22 % before clinical recognition (Wilcox 1988, n = 198); fertilisation to birth about 40–60 % (`modelled`, Jarvis); loss before implantation not measurable | note 26 §2; note 23 §4; `../SAFETY-AND-ETHICS.md` §4 |
| 13 | vanishing twin "up to 30 % of fertilizations" (Peschek, Handbook p. 510) | uncited, `contested` | note 06 (via `mined-corpus-records §4.1` #16); `mined-atlas-verify-reports §5` #5 |
| 14 | head-flexion dates "day 29 (CS10)", "day 33 (CS14)" (Liem) | mixed convention: fits the 2010 ages, not the 1987 ones the same corpus uses | `mined-corpus-records §4.1` #3; `mined-atlas-verify-reports §1.6, §5` #11 |
| 15 | eyelids fused "until roughly week 20" / reopen PF wk 24 / open PF wk 28 (corpus, inconsistent) | eyelid opening 26 wk (de Vries & Fong 2006) or blinking 23–26 wk (Einspieler 2021); conventions as given in note 27 | `mined-corpus-records §4.1` #15; note 27 §10 row "eye movements" |
| 16 | birth at day 266 and labour from day 266 to 272 in the same corpus | internal six-day inconsistency; the calculated date is a middle, not a day (chapter 12) | `mined-corpus-records §4.1` #12; note 30 |
| 17 | "two-week slips" in general | any week figure from the psychological literature or the older prototypes whose convention is not stated is shown with that uncertainty (`TIMELINE.md` "Three difficulties", fourth) | — |

---

## 1. The chapters

### Chapter 0 — Before

**What happens.** The egg each person came from was formed while their mother
was a fetus inside their grandmother: in a daughter's fetal ovary the germ
cells multiply into millions, enter the first division of meiosis, stop in
it, and are each wrapped in a single layer of cells. Most are lost again
before birth; of the rest, a few hundred are ever released, one per cycle,
over twelve to fifty years. On the father's side nothing is nested: sperm are
made new from puberty, over about two to two and a half months before they
are used, at hundreds of millions a day. The parents meet, or do not; the
wish, or its absence, is part of the field the lineage describes, but it has
no biology of its own. The chapter is the only one whose real time runs to
decades; it can only be shown as a fold in the timeline (`TIMELINE.md`
"Three generations in one body").

**Figures**

| quantity | value and unit | age convention | species | setting | n | standing | locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| first germ cells recognisable in the yolk-sac wall | "before week 4" — "the week was not read from the text; to verify" | PF | human | fixed specimens (textbook) | — | textbook consensus; unverified | `MOMENTS.md` `fet.egg-cells` (Larsen 6e ch. 1) |
| germ cells migrate to the back wall of the body | "Between 4 and 6 weeks" | PF | human | textbook | — | textbook consensus | `MOMENTS.md` `fet.egg-cells` (Larsen) |
| germ cells multiply in a female fetus | "from only a few thousand to nearly 7 million", "from the second through the fifth month" | PF | human | textbook | — | textbook consensus | `MOMENTS.md` (Carlson ch. 1) |
| peak number | ~7 million at 5 months (Larsen, Sadler, Carlson) or the 6th month (Moore) | PF (months) | human | textbook | — | textbook consensus; disagreement | note 12 §2.7 |
| entry into meiosis, arrest, wrapping (primordial follicle) | from "12 weeks"; all by "5 months" | PF | human | textbook | — | textbook consensus | `MOMENTS.md` (Larsen) |
| arrest "almost immediately" (Larsen) or "in the early months after birth" (Carlson) | — | — | human | textbook | — | contested | `MOMENTS.md` |
| egg cells at birth | 700,000–2 million (Larsen); 600,000–800,000 (Sadler); ~2 million (Carlson, Moore); 200,000 per ovary (Singh) | at birth | human | textbook; the one stated basis is Baker 1970 | — | contested | note 12 §2.7; `MOMENTS.md` |
| egg cells at puberty | ~400,000 (Larsen, Webster) vs ~40,000 (Sadler, Carlson, Singh) vs 200,000–400,000 (Moore) — "an order-of-magnitude disagreement" | puberty | human | textbook | — | contested | note 12 §2.7 |
| eggs released over a life | ~400 (Carlson, Moore, Singh); "fewer than 500" (Sadler) | — | human | textbook | — | textbook consensus | note 12 §2.7 |
| waiting time in arrest | twelve to fifty years | — | human | textbook | — | textbook consensus | `MOMENTS.md` (Carlson; note 12 §2.7) |
| duration of sperm formation | "about 74 days" (Larsen); "approximately 74 days" (Sadler); "64 days" (Carlson; Clermont 1963 the classical source); "64–74 days" (Singh); "around 64 days" (Webster); "etwa zwei Monate" (Moore) | before ejaculation | human | textbook | — | textbook consensus; disagreement | note 12 §2 (spermatogenesis paragraph) |
| sperm produced | "approximately 300 million sperm cells are produced daily" | — | human | textbook (Sadler p. 32) | — | textbook consensus | note 12 §2 |
| pre-ovulatory follicle | "almost 2 cm" (Carlson), "25 mm or more" (Sadler), "bis zu 2,5 cm" (Moore); note 12 uses 20–25 mm | cycle | human | textbook | — | textbook consensus | note 12 §2.7 |
| ovulation after the start of the LH surge | about 38 h (Larsen), about 36 h (Moore), 28–36 h (Carlson); "all agree on ~1.5 days" | cycle | human | textbook | — | textbook consensus | note 12 §2.7 |
| rupture | "not explosive"; the egg in its cumulus "is slowly extruded" | — | human | textbook | — | textbook consensus | note 12 §2.7 (Larsen) |
| fertile days | six, ending on the estimated day of ovulation (Wilcox) | days before ovulation | human | measured in women | — | measured in women | note 29 §7 (via scene sheet §0) |
| egg fertilisable after release | "less than 1–2 days" (Yanagimachi 2022); "12- to 24-h window" (Chang 2026) | from ovulation | human | review | — | cited, unchecked | note 07 §2a |
| the parents' wish, intention before conception | Chamberlain, the transpersonal wing around Grof: a prenate "held to carry some intention or awareness of the parents before fertilisation"; corpus window day −30 to 0, −30 "not stated as sourced" | — | — | session reports | — | a lineage's reading (`psychological` / `claimed`) | `mined-corpus-records §1.1, §2.1` |

**Real duration and size; screen (mine).** Real duration: about 64–74 days
for the sperm (note 12 §2); for the egg, its mother's fetal months plus
twelve to fifty years of arrest — counting from the grandmother's pregnancy,
roughly 13 to 51 years (**mine**: the waiting time plus about one year). On
the proposed 3 minutes: 74 days ≈ 6.4 × 10⁶ s, compression ≈ ×36,000; 50
years ≈ 1.6 × 10⁹ s, compression ≈ ×9 × 10⁶ (**mine**). Real size: from the
germ cell (no size given in the notes) through a follicle of 20–25 mm (note
12 §2.7) to three nested bodies (metres); the egg itself ~0.15 mm with zona
(note 07 §2a). Magnification runs from ×1 (bodies on a 30 cm screen, about
×0.2 for a standing adult) to ×2,000 for a 0.15 mm egg filling the screen
(**mine**). The chapter is a montage, not a continuous zoom: no one scale
holds it.

**Shapes and films for the eye.**
`hra-2022-reproductive-reference-organs` — ovaries, tubes, uterus, male and
female pelvis as surfaces; caution: the woman was 59, non-gravid
(`datasets-added §1`). `bodyparts3d-4.0` — adult male incl. testis,
epididymis, seminal vesicle, prostate (`datasets-added §4`). No shape of a
fetal ovary, a follicle, a germ cell or ovulation exists in the holdings
(`prior-work-and-models §4.4`, gap 1; §4.5 "Gametes and conception:
Nothing").

**Must be invented.** The fetal ovary at cell scale; germ-cell migration as
movement; the look and size of follicles and their cells; the three nested
bodies as a picture; the parents (who they are, how they are drawn); the
passage of decades on screen; all colour.

**Must not be shown as fact.**

- that an egg carries its grandmother's experience — "No study shows that an
  egg cell carries experience; that reading stays `claimed`" (`MOMENTS.md`
  `fet.egg-cells`);
- any count as a single number — the atlas shows "millions" and "a few
  hundred" (`MOMENTS.md`);
- Emerson's "sorority" of eggs leaving at conception, Castellino's
  "ancestral imprinting" (both `claimed`; `MOMENTS.md`);
- a pre-conception intention or awareness of the prenate (`claimed`;
  `mined-corpus-records §2.1`); Sills's "quantum midline" at a "notional two
  weeks before fertilisation" ("the biodynamic literature gives no day
  count", `mined-corpus-records §1.1`);
- a grandmother's suffering as damage to anyone (`MOMENTS.md` cautions;
  `../SAFETY-AND-ETHICS.md` §4).

**Paths that branch here.**

- Donor egg: the nested grandmother is the donor's mother (`MOMENTS.md`).
- Donor sperm, IVF/ICSI: the sperm side is unchanged as biology; the meeting
  later happens in a dish (`TIMELINE.md` "Paths").
- A son: no nested third generation; his germ cells settle in the same
  weeks but sperm are made new from puberty (`MOMENTS.md`).
- Adoption: the biological and the raising parents differ; no biology
  differs.
- Conception in violence, not wanted: no biological difference; the chapter
  and chapter 1 are skippable without comment (`../SAFETY-AND-ETHICS.md` §4).

**Open contradictions.**

- Egg cells at birth: 200,000 per ovary to 2 million (note 12 §2.7).
- Egg cells at puberty: ~40,000 vs ~400,000 (note 12 §2.7).
- Sperm formation: 64 vs 74 days (note 12 §2); `TIMELINE.md` and `MOMENTS.md`
  carry only 74.
- Arrest in meiosis: "almost immediately" vs "early months after birth"
  (`MOMENTS.md`).
- Week of the first recognisable germ cells: not read from the text
  (`MOMENTS.md`, "to verify").

### Chapter 6 — Down the tube

**What happens.** The fertilised egg divides inside its shell (the zona)
without growing: about one division every twelve hours in the dish, not in
neat doublings — two cells, a short-lived three, then four; five to eight
spread over some seven hours; then a long quiet day. From about eight cells
the cells flatten against each other and their outlines vanish
(compaction). A cavity opens within hours of compaction and fills; the
inner cells gather at one pole (the future embryo), the outer ones become a
thin wall (the future placenta). Meanwhile the tube, by muscle and cilia,
carries it — the embryo does not steer; an unfertilised egg travels the
same way in the same three to four days. The only living human pictures of
these days are from the dish; the only body specimens are four fixed ones,
one of them in the tube.

**Figures**

| quantity | value and unit | age convention | species | setting | n | standing | locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 cells (t2) | median 27.0 h (5th–95th 22.7–34.9) | hpi (ICSI) | human | dish (Gomez, incl. discarded embryos) | 689 | measured in human cells in a dish | note 20 §2b |
| 4 cells / 8 cells | 39.3 h (33.5–49.8) / 56.8 h (47.6–80.1) | hpi | human | dish | 649 / 601 | dish | note 20 §2b |
| intervals | t2→t3 11.5 h; t3→t4 1.0 h; t4→t5 12.0 h; t4→t8 16.5 h; t8→morula 35.5 h | hpi | human | dish | 424–641 | dish | note 20 §2b |
| morula (compaction complete) | 93.8 h (80.6–110.3); IST "optimal" 81.3–96.0 h | hpi | human | dish | 560 | dish; cited | note 20 §2b, §3b |
| cavity starts / full / expanded blastocyst | 101.7 h / 110.3 h / 113.3 h (5th–95th up to 135.3) | hpi | human | dish | 519 / 468 / 386 | dish | note 20 §2b |
| the same in euploid embryos (Bayram) | morula 88.9 h; full blastocyst 109.9 h | hpi | human | dish | 340 | dish (cited in note 07) | note 07 §2c; note 20 §8 |
| blastocysts by day formed (all frozen blastocysts, not live-birth embryos) | day 4 0.7 %, day 5 64.0 %, day 6 33.8 %, day 7 1.6 %; expanded at 98.4 / 112.4 / 131.6 / 151.2 h | hpi | human | dish (Coticchio) | 9,609 | dish; the Istanbul 2025 label "live birth" is wrong | note 26 §5b, §5e; note 20 §3b |
| IVF vs ICSI clock | pronuclei ≈1 h later after IVF; IVF 1.5 ± 1.1 h behind beyond 2 cells | hpi | human | dish | — | cited | note 20 §3a |
| spread | 5th–95th widens from ≈4 h (polar body) to ≈30–40 h (blastocyst) | hpi | human | dish | 704 | mine-of-note-20 (`inferred`) | note 20 §8 |
| cleavage in the body | "not much faster than one division per day" | days post-ovulation | human | fixed specimens + dish | 6 | fixed specimens | note 18 §3 stage 2 |
| specimen 8698 | 2 cells, in the tube, 1½–2½ d; fresh 178.5 µm → fixed 122 × 88 → sectioned 111.6 × 75 µm | days post-ovulation | human | fixed specimen (hysterectomy) | 1 | fixed; age inferred | note 18 §2d |
| specimen 8904 | 12 cells, in the uterine cavity, 3 d; fresh 172.8 µm → 115.2 µm fixed | days post-ovulation | human | fixed | 1 | fixed | note 18 §2d |
| specimen 8794 | 58 cells (5 embryonic), uterine, ≈4 d; fresh 230 × 190 µm → 101 × 73 µm sectioned | days post-ovulation | human | fixed | 1 | fixed | note 18 §2d |
| specimen 8663 | 107 cells (8 embryonic, 69 mural, 30 polar), uterine, ≈4½ d, no zona; fresh 153 × 115 µm → 91.6 × 83.3 µm | days post-ovulation | human | fixed | 1 | fixed | note 18 §2d |
| arrival in the uterus | "during the third or fourth day after ovulation, when probably 8-12 cells are present" (O'Rahilly & Müller 1987); textbooks ≈3 d (Moore) to ≈4 d (Sadler, Webster) | days post-ovulation / PF | human | fixed specimens; textbook | — | fixed specimens; textbook consensus | note 18 §3 stage 2; note 13 §2 |
| unfertilised egg in the tube | retained ~72 h in the ampulla, in the uterus ~80 h after ovulation | h from LH peak as stated | human | women (abstract) | — | cited, unchecked | note 29 §11 (CRO78) |
| tubal transport | "usually takes 3 to 4 days, whether or not fertilization occurs"; slow ampulla ≈72 h, isthmus ≈8 h | days | human | textbook | — | textbook consensus | note 13 §4 (Carlson) |
| tubal cilia beat | 16–19 Hz (video) or 5.3 ± 0.2 Hz (photometric) — "values differ ×3 by method" | — | human | explants of tube | 2 + 2 | measured ex vivo | note 29 §11, §13 |
| blastocyst diameter, day 5 | ~155–158 µm (means by outcome group) | 110 h post-ICSI | human | dish, donor eggs | 378 | dish | note 29 §9 (TEN24) |
| size before and after fixation | morula ≈175 µm fresh, ≈120 µm fixed (31 %); "as much as 50 percent" | stage 2 | human | fixed vs fresh | — | fixed specimens | note 18 §3 stage 2; `mined-atlas-verify-reports §2` |
| zona thickness | egg 19.5 ± 2.2 µm; 11–25 µm (33 eggs); day 3 15.2 ± 2.9 µm; thinning by day 3 (one study) vs no change (another) | egg / day 3 | human | dish | 33 | cited, unchecked; contested | note 29 §11, §13 |
| collapse and re-expansion | "Approximately one in four blastocysts" | day 5–7 | human | dish | — | cited | note 20 §3c |
| twinning by early split | separation of early blastomeres ≈ one third of identical twins → two chorions, two amnions | stage 2 | human | textbook / ORM87 | — | textbook consensus | note 18 §3 stage 2; note 13 §3 |
| early pregnancy factor in the mother's serum | within 36–48 h (Carlson) or 24–48 h (Moore) | h after fertilisation | human | textbook | — | textbook claim; standing in primary literature not checked | note 13 §4 |

**Real duration and size; screen (mine).** Real duration: about 110 h
(fertilisation to full blastocyst, dish medians) ≈ 4 × 10⁵ s; on 5 min,
compression ≈ ×1,300 — a division every 12 h becomes one every ~33 s on
screen. Real size: constant at 0.1–0.2 mm (`TIMELINE.md`), living ~0.155 mm
at day 5 (dish), fixed 0.09–0.12 mm. A 0.15 mm embryo filling a 30 cm
screen is ×2,000; the tube (10–12 cm, note 13 §4) on the same screen is ×2.5.
The chapter therefore has two scales that cannot be shown at once: the
embryo (×2,000) and its carrier (×2.5), a factor of ~800 apart.

**Shapes and films for the eye.** `gomez-2022-timelapse` (704 embryos,
films, seven focal planes; CC BY-NC-SA) and its annotations — in a dish,
mixed with discarded embryos; `presacan-2024-humanembryo2` (labelled
pictures, days 1–5) — in a dish; `sbiad915-human-embryo-compaction` (3D cell
shapes, 8–16 cells) — in a dish; `sbiad2325-human-blastocyst-lightsheet`
(the only 3D film of a living human blastocyst, days 5–7) — in a dish;
`sbiad1398-human-blastocyst-confocal-nodal` — fixed, days 5–7;
`sbiad2533-mouse-oviduct-cilia` — the tube, mouse; `hra-2022-reproductive-
reference-organs` — the tube of a non-gravid 59-year-old; ESHRE atlas —
closed (`datasets-added §1, §2, §4`). **No shape at all:** the embryo in a
human tube; tubal fluid; the tube's lumen and folds in a woman; the
uterotubal junction; arrival in the uterus.

**Must be invented.** Where in the tube the embryo is, hour by hour; how it
moves (rolled, carried, still); the tube's lumen, fluid, light and colour;
the moment of entry into the uterus; the embryo's look in the body (all
pictures are dish or fixed); the camera's relation to a carrier 800 times
larger.

**Must not be shown as fact.**

- the embryo steering, choosing or "deciding" its way — transport is by the
  tube; an unfertilised egg travels the same (note 13 §5, "not supported");
- "uterine milk" in the tube; neuropeptides "stacked like a stalactite";
  "core starvation" as the reason for hatching (note 13 §5);
- "cells divide every twenty-four hours" (partly right only for the first
  two divisions; note 13 §5);
- a 16-cell morula at 3 days as a specimen ("no specimen exists", note 18
  §2f);
- dish hours as hours in the body: "Every hour … is a property of embryo +
  incubator, not of embryo + tube" (note 20 §9);
- "blastocyst bliss" or "aloneness" as the embryo's experience (lineage's
  reading, `TIMELINE.md` "Highlighted moments").

**Paths.** IVF/ICSI: these days happened in an incubator; the dish films
are literally this person's beginning (`TIMELINE.md` "Paths"); clock ≈1 h
apart between IVF and ICSI (note 20 §3a). Twin: an early split gives two
chorions and two amnions (note 18 §3 stage 2). Loss: 4 of 8 free-lying
Hertig specimens abnormal; the "30 % pre-implantation loss" built on them
has a bootstrap interval of −28 % to 73 % (note 18 §7);
loss before implantation cannot be measured (note 23 §4). Ectopic: no rate
in the notes read.

**Open contradictions.**

- Cells at day 3: 6–12 (Larsen) vs 12–16 (Sadler); one specimen (8904, 12
  cells) supports Sadler (note 18 §5).
- Arrival day 3 (Moore) vs day 4 (Sadler) (note 13 §2).
- Zona thinning by day 3: yes (one study) vs no (another) (note 29 §13).
- Fixed specimen 8794 fresh 230 × 190 µm at day 4 vs dish 158 µm at day 5:
  not reconciled by the notes.

### Chapter 7 — Hatching and implantation

**What happens.** In the dish the blastocyst squeezes out of its shell on
day 5–6 and leaves it behind empty; in the body nobody has seen this — the
one specimen without a zona was 4½ days old, and the next is already
attached at 7 days. It lies free in the uterine secretion for about two
days, then touches the lining with the pole that carries the inner cells —
the future back, not a forehead. Its outer layer fuses into a
many-nucleated sheet that works its way in; by day 8–9 it lies inside the
wall and the hole is closed by a plug. Spaces open inside that sheet
(lacunae) — made by the embryo, not found — and from about day 9 they meet
the mother's small vessels, first with "an ooze", mostly plasma; at 11–12
days the maternal blood shows as a broken red ring about 1 mm across.
Meanwhile the inner cells become a two-layered disc with the amniotic
cavity above and the yolk sac below. The mother's urine shows the embryo's
hormone 6–12 days after ovulation in pregnancies that last.

**Figures**

| quantity | value and unit | age convention | species | setting | n | standing | locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| hatching in the dish | day 5 "still hatching"; hatched with "Empty zona" by 6 d.p.f. | PF days | human | dish (Molè 2025) | — | dish | note 20 §7b, §10 |
| hatching onset (time-lapse) | median 138.2 h — "annotated in only 5 videos — useless as a hatching time" | hpi | human | dish | 5 | dish | note 20 §2b |
| duration of one hatching | ~7 h 25 min, through a crack after slight collapse | — | human | dish | **1** | dish | note 29 §9 |
| begun hatching by day-5 transfer | 57.01 % of implanted vs 43.37 % of non-implanted | day 5 | human | dish | 378 | dish | note 29 §9 |
| hatching in the body | "contradicted as a date for hatching in vivo": no specimen between 4½ d (8663, zona gone) and 7 d | days post-ovulation | human | fixed specimens | — | fixed specimens | note 18 §5 row 5 |
| in-vitro emergence (older data) | "about 6-7 days"; 140–160 h | days / h | human | dish | — | dish | note 18 §3 stage 3 |
| attachment estimate | "about 5½ to 6 days" (Hertig 1956); stage 4 (attaching) has **no human specimen** | days post-ovulation | human | estimate from fixed specimens | 0 | fixed specimens; inferred | note 18 §3 stage 4, §4.2 |
| dish: apposition / adhesion / into the stroma | ≈6–7 d / ≈7 d / peak 8 d (≈46 %; 6 d ≈1–2 %, 7 ≈22 %, 9 ≈26 %, 10 ≈4 %); below the surface by 10 d | PF days | human | dish with engineered endometrium | 86 transferred, 52 implanted | dish | note 20 §7b |
| hormone signal in the mother (first urinary hCG > 0.015 ng/ml) | 6–12 d after ovulation in the 141 pregnancies lasting ≥ 6 weeks from the last period; 118 of 141 (84 %) on days 8–10; live births mean 9.1 d; early losses 6–18 d, mean 10.5 | days post-ovulation | human | measured in women (daily urine) | 189 | measured in women | note 26 §3b |
| early loss by day of that signal | ≤ 9 d: 13/102 (13 %); 10 d: 14/53 (26 %); 11 d: 12/23 (52 %); > 11 d: 9/11 (82 %) | days post-ovulation | human | women | 189 | measured in women | note 26 §3b |
| what the signal marks | invasion, not attachment; "implantation has never been directly observed in humans" | — | — | — | — | measured in women | note 26 §3a |
| specimen 8225 / 8020 (7 d) | conceptus 0.120 × 0.306 × 0.330 mm / 0.125 × 0.300 × 0.450 mm; disc 0.036 × 0.078 × 0.090 / 0.044 × 0.092 × 0.126 mm; superficial, epithelium eroded | days post-ovulation | human | fixed (hysterectomy) | 1 each | fixed | note 18 §2d, §4.4 |
| 8155 (8 d) | 0.150 × 0.210 × 0.306 mm; "nearly complete nidation" | days post-ovulation | human | fixed | 1 | fixed | note 18 §2d |
| 9-day specimens | 0.207–0.310 × 0.404–0.498 × 0.422–0.582 mm; lacunae coalesced, joined to sinusoids; "relatively little maternal blood, and that mostly plasma" | days post-ovulation | human | fixed | 3 | fixed | note 18 §2d, §4.3 |
| 7700, "Hertig–Rock 12-day ovum" | 0.835 × 0.540 × 0.948 mm; disc 0.165 × 0.045 × 0.204 mm; lacunar blood visible grossly | days post-ovulation | human | fixed | 1 | fixed | note 18 §2d |
| the red ring | "a discontinuous red circle about 1 mm in diameter" | 11–12 d | human | fixed (gross) | — | fixed | note 18 §3 stage 5 |
| growth across the chapter | disc ≈0.1 → ≈0.2 mm; whole conceptus ≈0.3–0.45 → ≈1.5–2.6 mm (day 7 → 13) | days post-ovulation | human | fixed | — | note 18's reading (`inferred`) | note 18 §6 |
| depth into the wall | no mm values; 7 d superficial, 8 d interstitial, 13 d "not completely embedded", dome-shaped | — | human | fixed | — | fixed | note 18 §4.4 |
| site | normal ova on the posterior wall 12 of 17, anterior 5; "all … in the upper half of the uterine cavity"; no correlation with the side of the corpus luteum | — | human | fixed | 26 implanted | fixed | note 18 §2e |
| decidua at the site, stage 6 | "generally between 3 and 12 mm" | stage 6 | human | fixed | — | fixed | note 18 §3 stage 6 |
| endometrial thickness (textbooks) | 5–7 mm (Singh) vs 4–5 mm (Moore), both uncited | secretory phase | human | textbook | — | contested | note 13 §3 |
| day 10 | no specimen | — | human | — | 0 | gap | note 18 §5 row 10 |
| twinning by inner-cell-mass split | "probably accounts for most instances of monozygotic twinning" → one chorion, two amnions; disc split after the amnion forms → one amnion, ≈4 % of identical twins; conjoined ≈1 in 400 identical pregnancies | stages 3–5 | human | ORM87 (Bulmer 1970) | — | textbook consensus | note 18 §3 stages 3, 5 |
| abnormal implanted specimens | 9 of 26 (34.6 %) | 7–14 d | human | fixed | 26 | fixed | note 18 §4 list (c) |

**Real duration and size; screen (mine).** Real duration day 5 → 12: 7 days
≈ 6 × 10⁵ s; on 8 min, compression ≈ ×1,260. Real size: blastocyst 0.15 mm
→ whole conceptus ~1 mm at 12 d (fixed), disc 0.1–0.2 mm throughout. On a
30 cm screen: the 1 mm conceptus is ×300, the disc ×1,500–3,000, the red
ring ×300; the uterus (7–8 cm, note 13 §4) ×4. Here size changes by an
order of magnitude for the first time, but only in the surroundings — the
embryo proper barely grows.

**Shapes and films for the eye.** `sbiad2325` living blastocyst to day 7 —
in a dish; `sbiad1398` — fixed, days 5–7; Virtual Human Embryo section
images CS4, 5a–c, 6 — fixed, all rights reserved, local study only; UNSW
pages with Hertig–Rock specimens — copyright unclear; `human-organ-atlas-
hipct` uterus — not gravid (`datasets-added §2, §4`). **No shape at all:**
"days 7–14 in three dimensions: implantation site, lacunae, the embryo in
the wall" (`datasets-added §5`); "Fertilisation to CS6 (pf days 0–14):
nothing" as geometry (`prior-work-and-models §4.4` gap 1); the empty zona in
a uterus; any living implantation.

**Must be invented.** Hatching in the body (where the hole opens, how long,
what happens to the shell); the two free days in the uterine cavity; how
the embryo comes to face the wall; the lacunar network in 3D (number and
size of lacunae per day "not given", note 18 §4.3); depth in millimetres;
the look of the living site (the only colours are stains and one gross red
ring); the flow of the mother's blood into the spaces.

**Must not be shown as fact.**

- the embryo exploring or "seeking a privileged site" near the tube it came
  from (textbooks silent; note 13 §5);
- "tendrils find lacunae of maternal blood" — the spaces are the embryo's
  own (note 13 §5);
- a shared mother–embryo syncytium, "two kinds of nuclei in one cytoplasm"
  (not supported; note 13 §5);
- contact through the forehead — it is the future back (note 13 §5;
  `TIMELINE.md` highlighted moments);
- blood-filled lacunae at day 9 (Moore; "overstated", note 18 §5);
- hatching on day 5 as a fact about the body (note 18 §5 row 5);
- "the ICM rotates to face the decidua" (Webster, uncited; note 18 §4.5);
- the lineage's welcome/rejection, Peschek's four uterus qualities
  ('Hawaii', 'North Pole', 'Sahara', 'garbage dump') — `claimed`, no stated
  criteria (`mined-corpus-records §2.1`);
- implantation loss "40–70 %", "two-thirds never implant", "upwards of
  70 %" (note 13 §5; note 26 §9).

**Paths.** IVF: embryo transferred at day 3 or 5; for single frozen day-5
blastocysts implantation 51.7 %, live birth 33.6 %, "chemical" loss 9.7 %
(day-6 blastocysts 25.2 / 13.2 / 18.3 %) (note 26 §5d); IVF implantation
detected 6–13 d after egg retrieval (note 26 §3, cited). Twin: see table;
in vitro two inner cell masses are rare, "splitting of the ICM is unlikely
to occur until after embryo transfer" (note 20 §3c). Loss: 22 % of
hormone-detected pregnancies end before clinical recognition (43 of 198),
31 % in total (62 of 198) (note 26 §2c). Ectopic: tubal specimens exist in
the collections (note 18 list (c)); no rate in the notes read.

**Open contradictions.**

- Attachment: Hertig 5½–6 d vs dish ≈7 d: the dish runs ≈1–2 days late on
  the Hertig ages (note 20 §9).
- First syncytium in the dish: day 8 (Shahbazi) vs day 10–12 (Deglincerti)
  (note 26 §4e).
- Epiblast cells at day 11–12: ~3× apart between the two dish studies
  (note 26 §4e).
- Origin of amnion and yolk sac: Hertig & Rock (trophoblast) vs culture
  evidence (epiblast, hypoblast) (note 18 list (b); note 20 §10).
- Implantation complete: day 6–9 (Larsen), 10 (Moore), 10–12 (Carlson),
  11–12 (Sadler) (note 13 §2).

### Chapter 8 — The first form

**What happens.** At the tail end of the flat disc a line appears (the
primitive streak); cells slip through it and spread between the two layers,
making three. A rod grows forward from its head end (the notochordal
process), the neural plate rises above it, and the streak withdraws as the
plate advances. Blood islands form first outside the embryo — on the yolk
sac, in the stalk — and paired heart tubes fuse into one that loops. The
flat disc rises out of its plane and curls into a C; the stalk that ties it
to the chorion becomes the cord. First beats are seen by ultrasound from
about 20–23 days after fertilisation at the earliest, in most embryos by the
end of week 5; the onset itself has never been watched. Every shape and
every day number in this chapter comes from dead, fixed embryos, and the
day numbers were revised upward in 2010 by days.

**Figures**

| quantity | value and unit | age convention | species | setting | n | standing | locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Carnegie stages 6–13 | see §2 and the re-ageing table in chapter 10; 1987 vs 2010 ages: CS6 13 vs "16–18?", CS7 16 vs "18–21?", CS8 18 ± 1 vs 21–25, CS9 20 ± 1 vs 25–27, CS10 22 ± 1 vs "28–30?", CS11 24 ± 1 vs 28–30, CS12 26 ± 1 vs 29–31, CS13 28 vs 30–33 d | PF | human | fixed specimens; 2010 ages from ultrasound lengths | 407 embryos (2010) | fixed specimens; ages `contested` for 6–10 | note 18 §3k |
| 2010 authors on weeks 2–3 | "Where stages 5b, 5c, 6, and 7 fit into weeks 2 and 3, however, is unclear at the present time. Stage 10 is likely to be 4 rather than 3 weeks as formerly thought" | — | human | — | — | quoted | note 18 §3k |
| streak first | "during stage 6"; in 7801 a 0.04 mm streak in a 0.25 mm disc | 13–13½ d (1987) / 16–18? (2010) | human | fixed | 1 | fixed | note 18 §4.8 |
| streak at most | "does not exceed about 50 percent of the total length of the embryonic disc"; max absolute ≈0.7 mm (stage 8) | stage 7/8 | human | fixed | 14 | fixed | note 18 §3 stage 7 |
| greatest length by stage (1987 / 2010 mean) | CS6 0.2 / 0.3 mm; CS7 0.4 / 0.6; CS8 1–1.5 / 1.1; CS9 1.5–2.5 / 1.4; CS10 1.5–3 / 2.1; CS11 2.5–4.5 / 3.2; CS12 3–5 / 3.9; CS13 4–6 / 4.9 mm | — | human | fixed | 407 | fixed | note 18 §3k |
| disc at 3 weeks | 1.5–2 mm (ORM87 fig. 0-2), "not 2.5 mm" | 1987 ages | human | fixed | 81 | fixed | note 18 §5 row 21 |
| chorion | ≈10 mm at stage 8; ≈25 mm at 4 weeks | 1987 ages | human | fixed | 86 | fixed | note 18 §3 stage 8, intro |
| neural groove | first visible sign of the nervous system, stage 8 | 18 ± 1 d (1987) / 21–25 (2010) | human | fixed | 4 | fixed | note 18 §3 stage 8 |
| somites | stage 9 1–3 pairs; stage 10 4–12; 11 13–20; 12 21–29; 13 ≥ 30; Sadler: 3–4 pairs/day (Larsen) or ≈3/day | stages | human | fixed; textbook | — | fixed; textbook | note 18 §3k; note 13 §2 |
| stage 9 shape | "shaped like the sole of a shoe"; "A closed circulation, however, is not yet present" | 20 ± 1 d (1987) / 25–27 (2010) | human | fixed | 5 (2010) | fixed | note 18 §3 stage 9 |
| heart contraction (specimen view) | "believed to commence at the beginning" of stage 10 or at the end of stage 9 — a belief from fixed specimens | 22 ± 1 d (1987) / 28–30? (2010) | human | fixed | — | belief | note 18 §3 stage 10 |
| first beats by ultrasound | onset slots 20–23 d (two studies) to 27–35 d; window 20–35 d PF (34–49 gestational days) | PF (review's conversion GA − 14) | human | measured in women (transvaginal ultrasound, mostly IVF-dated, 1990s) | 8 studies | measured in women; window `inferred` by the review | note 29 §10 (Männer & Sedmera 2022) |
| first beats, one series | none before day 34 from the last period (0/65); day 35: 2/13; day 36: 16/19; all by day 37 | days from LMP | human | women, normal pregnancies | 426 examinations | measured in women; cited, unchecked (abstract) | note 29 §10 (Britten 1994) |
| first beats, IVF | from 25 days after egg retrieval; 5-day spread; later onset → higher miscarriage risk | days after follicle aspiration | human | women, IVF | — | cited, unchecked | note 29 §10 (Schats 1990) |
| embryo length at first beats | 1.6–6 mm | — | human | women, ultrasound | — | cited | note 29 §10 |
| heart rate at onset | 65–~130 bpm; "first rates 65–99 bpm, not the later ~170"; at onset "a peristaltic tube, not a four-chambered beat" | — | human | women, ultrasound | — | cited | note 29 §10, §13 |
| onset of circulation | "no direct observations on the onset of circulation have been made in human embryos"; textbook day 21–23 "extrapolated from animals and from the CS-10 age" | — | human | — | — | review statement | note 29 §10 |
| blood islands | first extraembryonic; angioblasts at 11–12 d; on the yolk sac at stage 6a | days post-ovulation | human | fixed | — | fixed | note 18 §4.9 |
| twinning windows | streak marks "the loss of the capacity to twin" (corpus glossary); identical twins after about day 13 rare and often conjoined (corpus) | — | human | textbook | — | textbook consensus | `mined-corpus-records §1.4` |
| sensitive periods | CNS weeks 3–16 (highest 3–7); heart 3–6; limbs 4–8; eyes 4–8 | PF weeks | human | textbook (Moore) | — | textbook consensus | `mined-corpus-records §1.5` |

**Real duration and size; screen (mine).** Real duration: weeks 2–4 PF,
about 21 days ≈ 1.8 × 10⁶ s; on 8 min, compression ≈ ×3,800. Real size: disc
0.2 mm → embryo ~5 mm (fixed), chorion to ≈25 mm. On a 30 cm screen: 0.2 mm
is ×1,500; 5 mm is ×60; the 25 mm chorion ×12. This is the steepest zoom of
the journey: a factor of 25 in the embryo's length in three weeks, and a
second factor between embryo and chorion. If the day axis uses 2010 ages,
the chapter shifts later by 3–8 days and its end runs into chapter 10.

**Shapes and films for the eye.** `debakker-2016-3d-atlas` CS7–13 label
volumes — fixed, CC BY-NC-ND, local study only; `hikspoors-2021-stage-pdfs`
CS9–13 — fixed, CC BY, streams not decoded; `faber-2021-cardiac-volumes`
CS10–13 — fixed, heart only; `nih3d-carnegie-embryo-meshes` CS12 — fixed,
surface only, rights chain unclean; `cs9-2025-spatial-transcriptome` — no
coordinates; `monkey-cs910-2026-spatial-atlas` — monkey;
`rulle-2018-neurenteric-canal` — figures only;
`kalisch-smith-2025-umbilical` — image stack of early cord vessels; Virtual
Human Embryo CS6–9 and HDBR stage pages CS7–10 — closed
(`prior-work-and-models §4.1, §4.4`; `datasets-added §2`). **No shape at
all:** CS6 and earlier as geometry; any open, readable geometry before
Faber's CS10 heart (`prior-work-and-models §4.4` gap 2); any living embryo
before pf day 42 (`mined-atlas-verify-reports §2`); the heart's first beat;
blood starting to flow; folding as a movement.

**Must be invented.** All movement between stages (cell flow through the
streak, rise of the neural folds, folding, heart looping) — "author the
movement in between and say so" (§3); the beat at onset (rate known only as
65–~130 bpm, form "a peristaltic tube"); flow of blood; transparency and
colour of the living embryo (only "faintly visible through the thin,
translucent body wall" and "an opaque white spot", note 18 §3); the day
axis inside 1987–2010 uncertainty.

**Must not be shown as fact.**

- "day 22" (or "day 21") as the measured first heartbeat — it is the early
  edge of an ultrasound window (note 29 §10–11; note 18 §5 row 21);
- the streak on "day 15" — "belongs to neither chronology; it is a textbook
  interpolation" (note 18 §5);
- the streak rising "as if from nowhere" as an uprising force (Sills,
  Menzam-Sills): a visible rise at the node, but the cell flow is inward
  (note 13 §5);
- Shea's four-stage heart ("transparency like an open fish net"…) as
  embryology — his own vocabulary, biodynamic (`mined-atlas-verify-reports
  §1.5`); Sills's "primal midline" and "ignition" at the heart — biodynamic
  `reported` (`mined-corpus-records §1.5`);
- the C-curve in fixed specimens as the living shape — curvatures and
  dorsal concavity partly artefact (note 18 §3 stages 9–10);
- Lake's first-trimester "maternal-fetal distress" without placental
  buffering — "a clinical hypothesis built from session material"
  (`mined-corpus-records §2.1`); Peschek's "predisposition for a later heart
  attack" from the parents' reaction (`claimed`, same).

**Paths.** Twin: identical twins with one amnion arise around here (stage
5); conjoined from a partly duplicated disc (8727) (note 18 §3 stage 8).
IVF: heartbeat timing is best known from IVF-dated pregnancies; whether it
differs from natural conception is open (note 29 §12 item 10). Loss: later
onset of the heartbeat goes with higher miscarriage risk (note 29 §10,
Schats). Ectopic: tubal embryos of stages 7–9 exist in the collections (note
18 list (c)).

**Open contradictions.**

- Stage ages 1987 vs 2010 (3–8 days) for CS6–10 (note 18 §3k).
- 2010 internal: stages 8 and 9 "21–25 / 25–27" in the table vs "probably
  24 and 26" in the conclusions; stage 10 "28–30?" equals stage 11 (note 18
  §4 list (b)).
- Heartbeat: ultrasound window 20–35 d PF vs specimen-stage belief at CS10
  (22 ± 1 d 1987 / 28–30? d 2010) — not resolved by the notes (note 29 §11).
- Node before streak (Jirásek) vs streak in stage 6 (note 18 §3 stage 6).
- First blood: day 13 (England) vs 17 (Larsen) vs "3 weeks" (Sadler) (note
  13 §6 item 10).

### Chapter 9 — Being found

**What happens.** Biologically, "being found" is a hormone crossing a
threshold in the mother's urine or blood, then a sac and later a flicker on
an ultrasound screen. The hormone is made by the embryo's outer layer once
it has invaded the lining and reaches the mother through the lacunae. The
period that does not come is due around day 14 after fertilisation; a test
can turn positive from about then, and implantation bleeding at that time
can be taken for a period. The social event — who notices, who is told, how
it is received — has no measurement in the notes at all; the lineage gives
it its own weight (Castellino's triad conception–implantation–discovery).
The chapter is therefore the parents' event placed over chapter 8, not a
station of the embryo (`TIMELINE.md` "Proposed changes": "Treat
`emb.discovery` as undated").

**Figures**

| quantity | value and unit | age convention | species | setting | n | standing | locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| first urinary hCG (> 0.015 ng/ml) | 6–12 d after ovulation in pregnancies lasting ≥ 6 weeks, 84 % on days 8–10 | days post-ovulation | human | measured in women | 141 | measured in women | note 26 §3b |
| hCG in clinical pregnancies | detectable in half by cycle day 25, 80 % by cycle day 28 | cycle days from LMP | human | women (daily urine) | 155 | measured in women | note 26 §2c |
| early losses never noticed | 22 % (43 of 198) of hormone-detected pregnancies ended before clinical recognition; 32 of 43 never reached 2 ng/ml | — | human | women | 198 | measured in women | note 26 §2c |
| expected period | day ≈14 PF (cycle day ≈28); implantation bleeding may be taken for a period | PF / cycle day | human | textbook | — | textbook consensus | note 13 §4 |
| urine strip positive | "Am Ende der zweiten Woche" (Moore); radioimmunoassay "By the end of the second week" (Sadler) | PF | human | textbook | — | textbook consensus | note 13 §4 |
| usual testing | "usually no tests are done before the menstrual period has been missed for a week" — embryo at the end of its third week | PF | human | Nilsson 1986 | — | textbook | note 13 §4 |
| sac on transvaginal ultrasound | end of week 2 / start of week 3 PF, "oder fünf Wochen nach dem Beginn der letzten Monatsblutung" | PF / LMP | human | textbook | — | textbook consensus | note 13 §4 |
| first heartbeat on ultrasound | from LMP day 34–37 (Britten); window 20–35 d PF (34–49 gestational days) | LMP / PF | human | women | 426 exams | measured in women; cited | note 29 §10 |
| nausea | may start at the end of week 3, "der Beginn ist jedoch höchst variabel" | PF | human | textbook | — | textbook consensus | note 13 §4 |
| ultrasound dating precision (CRL) | "to within 5 days either way in 95 % of cases" | — | human | consensus (ISUOG) | — | consensus | note 30 §5 row 4.1 |
| dating scan offered | 11+2 to 14+1 weeks (NICE) | GA | — | guideline | — | consensus | note 30 §5 row 4.5 |
| the social event | no source in the notes | — | — | — | — | no source | note 13 §5 ("textbooks silent") |
| lineage: discovery at 4–5 weeks (Terry) or day 22 with the heartbeat (Menzam-Sills, Sills) | "4–5 weeks" fits only as GA; day 22 coincides with the textbook heartbeat, not with any test | — | — | — | — | a lineage's reading | note 13 §5 |

**Real duration and size; screen (mine).** Real duration: from a possible
positive test at about day 10–14 PF to the first heartbeat on ultrasound at
about day 20–35 PF; the social event can come at any time later (`TIMELINE.md`
"weeks 3–6"). Three weeks ≈ 1.8 × 10⁶ s on 3 min: ×10,000. Size: the embryo
of chapter 8 (0.2–5 mm); the sac on ultrasound and the test strip are the
only things the parents see. The natural scale here is the parents' bodies
and rooms (metres), not the embryo.

**Shapes and films for the eye.** None. No ultrasound film or picture of an
early sac or first heartbeat is held (`datasets-added`;
`prior-work-and-models §4.4`).

**Must be invented.** Everything social: who, where, when, how it is told;
the parents' reaction; the look of a test; the look of an early scan.

**Must not be shown as fact.**

- the embryo registering the parents' reaction; Lake's "maximally exposed
  to the mother's own anxiety" before the placenta; Peschek's heart-attack
  predisposition (`claimed`; `mined-corpus-records §2.1`);
- one "day of discovery": the biology gives a spread (6–12 d for the
  hormone, 20–35 d for the heartbeat) and the social event is undated.

**Paths.** IVF: a blood test is usually scheduled after transfer; IVF
implantation is detected 6–13 d after egg retrieval (note 26 §3, cited).
Loss: one in five hormone-detected pregnancies ends before anyone knows
(note 26 §2c); reported plainly, never thrown at the viewer
(`../SAFETY-AND-ETHICS.md` §4). Not wanted: named without figures and
without judgement (same §4). Twin: two sacs or one may be seen; vanishing
twin (chapter 11).

**Open contradictions.**

- Discovery "4–5 weeks" (Terry) vs biology from day 10–14 PF: a convention
  slip (note 13 §5).
- First heartbeat window vs textbook day 22 (chapter 8).

### Chapter 10 — Becoming a body

**What happens.** In four weeks the curled embryo of about 5 mm becomes a
recognisably human one of about 30 mm. Arm buds come a stage before leg
buds; hand plates, then finger rays, then free fingers; the face closes from
its swellings; the head flexes forward over the heart; the gut loops out
into the cord and stays there into the fetal weeks. Growth runs at about a
millimetre a day. The first movements seen in a living embryo start late
in this chapter: a sideways bend of head or rump at about 7 weeks from the
last period (about 5 weeks after fertilisation), then startles and whole-body
movements. The heart rate climbs from about 94 to 166 beats a minute over
these weeks. Every shape is from fixed specimens; the only living series is
an ultrasound brain atlas from 8 weeks GA.

**Figures — Carnegie stages 11–23, 1987 vs 2010** (note 18 §3k; fixed
specimens; greatest length; 2010 n in brackets; 2010 is newer and from
ultrasound lengths)

| stage | hallmark (1987) | 1987 age (d PF) | 2010 age (d PF) | 1987 length (mm) | 2010 mean (range) mm, n |
| --- | --- | --- | --- | --- | --- |
| 11 | 13–20 somite pairs; rostral neuropore closing | 24 ± 1 | 28–30 | 2.5–4.5 | 3.2 (1.4–5), 20 |
| 12 | 21–29 pairs; upper limb buds | 26 ± 1 | 29–31 | 3–5 | 3.9 (3–5.4), 21 |
| 13 | ≥ 30 pairs; four limb buds; lens disc | 28 | 30–33 | 4–6 | 4.9 (3.9–6), 22 |
| 14 | lens pit; tapering arm buds | 32 | 33–35 | 5–7 | 6.5 (4.9–8.2), 37 |
| 15 | lens vesicle; nasal pits; hand plate | 33 | 35–37 | 7–9 | 7.8 (6–11), 24 |
| 16 | retinal pigment; auricular hillocks; foot plate | 37 | 37–40 | 8–11 | 9.6 (7–12.2), 36 |
| 17 | finger rays | 41 | 39–42 | 11–14 | 12.2 (10–14.5), 27 |
| 18 | toe rays; eyelid folds; nipples | 44 | 42–45 | 13–17 | 14.9 (11.7–17.2), 33 |
| 19 | trunk straightening | 47½ | 45–47 | 16–18 | 18.2 (15.5–21.5), 21 |
| 20 | arms bent at elbows | 50½ | 47–50 | 18–22 | 20.7 (18–23), 15 |
| 21 | fingers longer; hands nearly meet | 52 | 49–52 | 22–24 | 22.9 (20–26.4), 17 |
| 22 | eyelids encroach | 54 | 52–55 | 23–28 | 25.5 (23.4–27.5), 15 |
| 23 | head rounded; limbs long | 56½ | 53–58 | 27–31 | 28.8 (23–32.2), 21 |

**Other figures**

| quantity | value and unit | age convention | species | setting | n | standing | locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| rule of thumb, ≈3–33 mm | age in days ≈ GL + 29; growth ≈1 mm/day, stages 11–23 | PF (2010) | human | fixed + ultrasound | — | fixed specimens | note 18 §3k |
| Streeter's Horizons (England 1983) | run 8–10 days early from stage ≈14 — compare by stage, never by day | — | human | fixed | — | fixed specimens | `mined-atlas-verify-reports §1.4` |
| size disagreements between texts | 12–18 % at CS12, 14, 17, 19; CS17 "genuinely soft across the literature" | — | human | fixed | — | contested | `mined-atlas-verify-reports §2` |
| first movement (sideways bend of head or rump, ~1 s) | 7 weeks + 2 days | postmenstrual (IVF-dated) | human | women, transvaginal ultrasound | 18 | measured in women | note 27 §3b |
| "just discernible movement" | 7+4 to 8+5 | postmenstrual | human | women, ultrasound | 11 | measured in women | note 27 §2b |
| startle / general movement / hiccup | first 8+1 / 8+3 / 8+5 (earliest of 11) | postmenstrual | human | women | 11 | measured in women | note 27 §2b |
| isolated arm, head rotation | 9+2, 9+3 | postmenstrual | human | women | 11 | measured in women | note 27 §2b |
| general movements with variation | from about 9–10 weeks (Lüchinger: 1 week later than de Vries) | postmenstrual | human | women | 18 | measured in women | note 27 §3b |
| heart rate | 94 → 166 bpm, LMP days 34–56 | days from LMP | human | women, ultrasound | 426 exams | cited, unchecked (abstract) | note 29 §10 (Britten) |
| heart rate peak | rises to 63 postmenstrual days / 22 mm, then falls (no bpm in the notes) | postmenstrual days | human | women, ART | 185 embryos | cited | note 29 §10 (WIS94) |
| head flexion | 150° (day 29, "CS10") → 105° (day 33, CS14) → 50° (undated) | as stated | — | osteopathic textbook (Liem) | — | a lineage's reading; no primary citation | `mined-corpus-records §1.5`; `mined-atlas-verify-reports §1.6` |
| midgut out into the cord and back | days 48–51 → 66–77 | PF (pre-2010 scheme) | human | textbook | — | textbook consensus | `mined-corpus-records §1.7, §3.3` |
| sensitive periods | limbs 4–8; eyes 4–8; ears 4–9; palate 6–9; external genitalia 7–9 | PF weeks | human | textbook (Moore) | — | textbook consensus | `mined-corpus-records §1.5` |
| embryonic/fetal boundary | day 60 "is terminology, not a biological transition" | PF | — | corpus note | — | consensus | `mined-corpus-records §1.5` |
| fixed vs living length | living (ultrasound) "usually 1 to 5 mm longer" (Drumm & O'Rahilly 1977); in-vivo CRL ~60 % of fixed GL before day 33, equal after day 40 (Dickey & Gasser 1993) | — | human | living vs fixed | — | contested | `mined-atlas-verify-reports §2` |

**Real duration and size; screen (mine).** Real duration: weeks 5–8 PF, 28
days ≈ 2.4 × 10⁶ s; on 6 min, compression ≈ ×6,700. Real size: 5 → 30 mm
(fixed). On a 30 cm screen: ×60 → ×10. The best-covered span, and the first
in which the whole embryo can stay on one screen at one camera distance
while it grows sixfold.

**Shapes and films for the eye.** `debakker-2016-3d-atlas` CS13, 15–18, 20,
21, 23 — fixed, up to 123 labelled structures, NC-ND local only;
`hikspoors-2021-stage-pdfs` CS13–18, 20, 23 — fixed, CC BY, undecoded;
`faber-2021-cardiac-volumes` — fixed, heart only;
`nih3d-carnegie-embryo-meshes` CS12, 14, 16, 18, 20, 23 — fixed, outer
surface, CS16 10.5 mm after fixation, rights chain unclean;
`brain4d-2024-embryonic-brain-atlas` — **living**, 3D ultrasound brain, GA
days 56–90 (≈ PF 42–76), intensity only; HDBR section films CS13–20 —
closed (`prior-work-and-models §4.1, §4.4`; `datasets-added §2`). **No
shape at all:** CS19 and CS22 anywhere; CS14 in de Bakker; any living whole
embryo; movement.

**Must be invented.** All transitions between stages; the first movements
as drawn movement (rates exist only from about 8 weeks GA, chapter 11); the
heartbeat's form; skin colour and translucency; the position of the embryo
in its sac and against the yolk sac.

**Must not be shown as fact.**

- a blend of two specimens as a body ("never interpolated between two
  measured specimens", `mined-corpus-records §5.5`; §3 below);
- Blechschmidt's ten metabolic fields and growth forces as observed
  movement — `biokinetic` / `inferred`, their positions and magnitudes
  "this project's own invention, register `artistic`" (`mined-corpus-records
  §3.1`); "pulsatory undulation" at heart rate, hedged twice by Blechschmidt
  (§3.2);
- the head-flexion curve as embryology (osteopathic source, no primary
  table; dates fit 2010 ages, not 1987);
- van der Wal's "structural form pole"/"growing process pole" as anatomy
  (his phenomenological reading; `mined-atlas-verify-reports §1.6`);
- Nilsson-style luminous embryos "floating freely" — dead material lit and
  posed (`mined-atlas-verify-reports §6`).

**Paths.** Twin: two embryos in one or two sacs (chapter 11). Loss: most
clinical miscarriages are recognised around here or later — recognised
losses in Wilcox's cohort at a mean of 11 weeks GA (6–24) (note 26 §2c);
"10–20 % of clinically recognised pregnancies end in miscarriage" (note 23
§4e). IVF: dating by transfer is exact; first-movement dates (Lüchinger) come
from IVF pregnancies (note 27 §3b).

**Open contradictions.**

- Stage ages 1987 vs 2010, and Horizons 8–10 days early (above).
- CS17, CS19 sizes across texts (`mined-atlas-verify-reports §1.4`).
- First movement 7+2 (Lüchinger) vs 7+4 (de Vries) GA; breathing 8.1 wk
  (Lüchinger) vs 10+2 (de Vries), unconfirmed (note 27 §3b).
- Fixed vs living length: living longer by 1–5 mm vs living ~60 % of fixed
  before day 33 (`mined-atlas-verify-reports §2`).

### Chapter 11 — In the womb

**What happens.** For seven months the fetus grows from a few centimetres
and a few grams to about half a metre and three and a half kilograms, and
the fluid around it rises to a peak near 33–34 weeks GA and falls again.
Its whole movement repertoire — startles, hiccups, breathing movements,
hand to face, yawns, sucking and swallowing — is present by 15 weeks GA;
afterwards what changes is how often, not what. Movement comes in bouts
with pauses that before 20 weeks rarely exceed about 13 minutes and near
term reach 45; true behavioural states appear only from about 36–38 weeks.
The mother usually feels movement from somewhere between 14 and 22 weeks
GA. The fetus responds to sound from about 19–24 weeks, low tones first;
the womb is loud at low frequencies with the mother's own body. Space
closes in: by 22–25 weeks it can no longer lie on its back, feet nearly
always on the wall. In a daughter, every egg cell she will ever have is
formed in these months (chapter 0). In twins, the first touch through the
membranes comes from 9–13 weeks GA.

**Figures — movement, states, senses** (GA = postmenstrual unless stated;
all measured in women by ultrasound unless stated)

| quantity | value and unit | age convention | species | setting | n | standing | locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| all 16 patterns present | by 15 weeks; "no major changes between 8 and 20 weeks in the appearance" | GA | human | women | 11 | measured in women | note 27 §2b |
| first appearance (earliest of 11) | hand–face 10+0; breathing 10+2; jaw opening 10+4; yawn 11+3; sucking and swallowing 12+4; eye movements "incidentally from 18 to 20 weeks" | GA | human | women | 11 | measured in women | note 27 §2b |
| older dates (Piontelli) overruled | yawn "not before 15 wk" → 11+3; swallowing → 12+4; startle peak 13 → 9 wk | GA | human | women | 30/week | contested; note 27 wins | note 14 §1; note 27 §10 |
| general movements, share of time | median 2 % at 8 wk → 12.5 % at 10 wk; plateau 11.5–15.5 % (10–19 wk); 9 % at 21, 7 % at 29, 4 % at 37 wk | GA | human | women | 12 | measured in women | note 27 §2c |
| hiccups | median "about 100 occurrences per hour" 11–17 wk; interval 1–3 s | GA | human | women | 12 | measured in women | note 27 §2c |
| breathing movements | median 208/h at 19 wk (56–586); interval 2–3 s at 10–11 wk → < 1 s after 15 wk | GA | human | women | 12 | measured in women | note 27 §2c |
| "moves approximately once per minute during the second half of gestation" | — | GA | human | women | — | cited | note 27 §6c |
| longest quiet, before 20 wk | "should last no longer than about 13 min"; longest pause between general movements median ~5 min | GA | human | women | 12 | measured in women / cited | note 27 §2c |
| near term | longest inactivity 45 min; quiet state median 20 min, up to 75; four states recur "Every 90 min"; states first reported at 38 wk, then 36 | GA | human | women | — | cited | note 27 §3a, §3c |
| diurnal rhythm | from "as early as 20 weeks" (cited) vs no difference by time of day at 13 and 20 wk (n = 10) | GA | human | women | 10 | contested | note 27 §2a, §3e |
| what the mother feels | trunk and limbs together 82 %; limbs only 56 %; movements > 3 s 83.9 %, < 1 s 51.1 % | — | human | women | — | cited | note 27 §3a |
| quickening | 14–22 wk (Einspieler); "after 16–18 weeks of pregnancy" (de Vries) | GA | human | women | — | cited | note 27 §10 row "quickening" |
| movement and the fetus's own heart rate | coupling r 0.098 at 20 wk → 0.267 at 38 wk; lag 5 s | GA | human | women (Lima) | 195 | measured in women | note 27 §6b |
| fetal heart rate by week | **no values in the notes** after the embryonic rise (94 → 166 bpm to LMP day 56) | — | — | — | — | no source | note 27 §2.9 list; note 29 §10 |
| hearing, responses | one fetus to 0.5 kHz at 19 wk; 96 % to 0.25 and 0.5 kHz by 27 wk; 1.0 kHz at 29; 3.0 kHz at 31; 100 % at 33–35 wk | GA | human | women | 450 | cited | note 27 §5e (Hepper & Shahidullah 1994) |
| hearing onset | a range 16–24 wk depending on method; "functional by the start of the third trimester" | GA | human | women | — | cited; contested as a single date | note 27 §5e |
| sound in the uterus | sheep: < 0.1 kHz up to 90 dB SPL; human (in labour, by the fetal neck): 60 dB at 0.1 kHz, < 40 dB at 0.2 kHz and above | — | sheep / human | hydrophone | — | cited; no weighting, no bandwidth | note 27 §5a |
| outside sound reaching in | < 0.2 kHz little reduction (< 5 dB), sometimes enhanced; ~20 dB less up to 4 kHz | — | human and sheep | — | — | cited | note 27 §5b |
| speech | "probably only the low-frequency components (below 0.5 kHz) and only when the airborne signal exceeds about 60 dB"; vowels yes, consonants "largely unavailable" | — | sheep-based | modelled | — | modelled | note 27 §5d |
| the mother's own voice | no measured level in any paper read | — | — | — | — | no source | note 27 §5d |
| memory of a sound | recognition of a TV tune "between 30 and 37 weeks"; gone by 21 days after birth without exposure | GA | human | women / newborns | not given | cited | note 27 §4 |
| eyelids | cannot open before 23–24 wk (Piontelli); opening from 26 wk (de Vries & Fong); blinking 23–26 wk (Einspieler) | GA | human | women | — | contested | note 14 §1; note 27 §3a, §3c |
| space | by 22–25 wk "can no longer lie supine"; "one or both feet almost invariably in contact with the uterine wall" | GA | human | women | — | measured in women | note 14 §6 |
| pain | "Do not put a pain onset on timeline"; thalamocortical connections first seen 26–34 wk (RCOG, cited) | — | — | — | — | contested | note 14 §3 |

**Figures — growth, fluid, cord** (GA from the last period)

| quantity | value and unit | age convention | species | setting | n | standing | locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| estimated weight, P50 (P5–P95) | 14 wk 90 g (73–109); 20 wk 330 (271–399); 24 wk 665 (548–803); 28 wk 1189 (977–1429); 32 wk 1901 (1548–2276); 36 wk 2745 (2205–3277); 40 wk 3617 (2849–4312) | GA (LMP confirmed by CRL) | human | women, ultrasound, 10 countries; weight is a formula (Hadlock), not weighed | 1,362 women | measured in women (biometry); modelled (weight) | note 23 §2e |
| head circumference P50 | 14 wk 100 mm; 20 wk 173; 28 wk 264; 32 wk 296; 36 wk 321; 40 wk 342 | GA | human | women | 1,362 | measured in women | note 23 §2e |
| femur P50 | 14 wk 13 mm; 20 wk 32; 28 wk 52; 40 wk 73 | GA | human | women | 1,362 | measured in women | note 23 §2e |
| INTERGROWTH-21st | within ~1–4 % of WHO to 34 wk; at 40 wk HC −8, AC −13 mm | GA | human | women, 8 countries | 4,321 | measured in women | note 27 §7 |
| birthweight, weighed, P50 at 40 wk | girls 3,336 g, boys 3,519 g — 100–230 g below the formula weight; "do not mix the two series" | completed GA week | human | women | 1,319 | measured in women | note 23 §2f |
| crown–rump length | Sadler 4-week bins (PF): 9–12 wk 5–8 cm … 37–38 wk 35–36 cm; England's single specimens week 8 33 mm, 9 44, 10 60, 13 90, 17 150, 18 160, 19 180, 23 225, 24 228 mm (PF, late ones "often based on the last menstrual period") | PF | human | textbook; fixed specimens | 1 each | textbook; fixed specimens | note 07 §2e; `mined-atlas-verify-reports §1.4` |
| body length by week | "No source held gives body length by week"; WHO and INTERGROWTH give no CRL or crown–heel length | — | — | — | — | no source | note 07 §2e; note 23 §2d |
| head share | ≈½ of CRL at the start of month 3; ≈¼ of crown–heel length at birth ("compares a sitting height against a standing one") | PF | human | textbook | — | textbook consensus | `mined-corpus-records §1.6` |
| amniotic fluid, median (2.5th–97.5th) | 8 wk 12 mL (4–30); 12 wk 59; 16 wk 180 (70–462); 20 wk 373; 24 wk 591; 28 wk 773; 33 wk 873 (340–2,243); 36 wk 837; 40 wk 670 (261–1,722) | "weeks' gestation" (undefined) | human | pooled from 12 studies (hysterotomy, dye dilution); values computed from the paper's equation | 705 | modelled from measured | note 27 §8 |
| fluid, measured at term | median 450 mL (250–953) | GA not given | human | women at elective caesarean | 17 | measured in women | note 23 §7 |
| cord length at birth, median (5th–95th) | 28 wk 40.5–42.1 cm; 32 wk 46.3–49.0; 36 wk 51.9–55.5; 40 wk 57.5 (39.7–82.7) first girl … 62.1 (43.2–85.4) later boy | GA at birth (ultrasound in 97 %) | human | registry, Norway, measured after birth | 797,096 | measured | note 23 §3 Addendum |
| cord, Finland | term medians boys 60.2, girls 57.7 cm; fastest growth 31–39 wk, 1.4–1.9 cm/week | GA | human | registry | 47,284 | measured | note 27 §9 |
| cord at weeks 17–21 | "probably extrapolated" — do not use as measured | — | — | — | — | contested | note 23 §3 Addendum |
| cord round a body part, at birth | 20.67 %; 6.99 % at 22–27 wk, 22.92 % at ≥ 42 wk | GA at birth | human | registry | 856,300 | measured | note 23 §3c |
| true knot | 1.32 % | at birth | human | registry | 856,300 | measured | note 23 §3c |
| twin contact through the membranes | monochorionic "occasionally … as early as 9 weeks"; all monochorionic pairs by 12 wk, dichorionic from 12–13 wk; about one third of all movements by 20–25 wk | GA | human | women, ultrasound | 30 pairs | measured in women | note 14 §4 |
| twins born | mean 36w5d (dizygotic), 35w3d (monozygotic) in her cohort | GA | human | cohort | 30 pairs | measured | note 14 §4 |
| vanishing twin | "About one in eight of all natural pregnancies begin as twins … only 2 per cent" delivered as twins; "possibly … as many as 50 per cent of all twin gestations" | — | human | cited by Piontelli | — | cited, unchecked | note 14 §4 |
| viability | "Feten sind ab 22 Wochen nach der Befruchtung prinzipiell lebensfähig" | PF (as Moore states it) | human | textbook | — | textbook consensus | note 07 §2e |
| spiral arteries | ~200 µm → 500–2000 µm at the mouth (5–10-fold); over the first 20–22 weeks; entry jet slowed from 2–3 m/s to ~10 cm/s | GA (convention not stated) | human | measured; flow modelled | — | measured / modelled | `mined-atlas-verify-reports §1.5` |
| uterine blood flow | ≈513 ± 127 mL/min at 20 wk → ≈970 ± 193 at 38 wk | GA | human | — | — | "NOT re-verified; 'illustrative range'" | `mined-atlas-verify-reports §1.5` |
| placenta at term | 15–25 cm across, ~3 cm thick, 500–600 g (Sadler); 400–600 g, about one sixth of fetal weight (Moore) | term | human | textbook | — | textbook consensus | note 07 §2f; `mined-corpus-records §1.7` |
| placenta, inside | syncytial skin "approx. 3 µm"; fetal capillaries median 4.4–6.8 µm; maternal pores ~60–80 µm, necks ~30 µm; villi 0.64–0.65 of volume | term | human | fixed, perfused cotyledons, synchrotron | 2 analysed | measured on fixed tissue | note 21 §4c |

**Real duration and size; screen (mine).** Real duration: PF weeks 9–38,
29 weeks ≈ 1.75 × 10⁷ s; on 10 min, compression ≈ ×29,000 — a 1-minute
movement rhythm becomes ~2 ms. Real size: crown–rump 5 → 36 cm (TIMELINE),
weight 90 g → 3.6 kg (GA 14 → 40). On a 30 cm screen: ×6 → ×0.8; the
mother's abdomen (about 30–40 cm, no source) would need ×1 or less. Rhythms
compete as in chapter 5, but slower: fetal movement bouts (seconds to
minutes), quiet periods (5–45 min), states (90 min), the mother's day.

**Shapes and films for the eye.** `uus-2024-lowfield-fetal-atlases` —
trunk and brain template every week GA 22–38, CC0, population averages;
`crl-2025-fetal-brain-atlas` GA 21–37; `fetuslib-2022-digital-fetus-library`
— 46 real pregnant abdomens from CT with uterine wall, placenta, cord,
fluid; ages inferred from mass (± about two weeks), fetus cannot be
oriented left–right, internal organs placed by hand; CRP pregnancy phantoms
(4 stages, "not a series"); `uus-2022-fetal-heart-atlas` GA 29–34 (blood
pools); `kaiser-2024-chondrocranium` 13–19 weeks (fixed heads from
terminations, consent waiver); `nih3d-fetal-skull-female-pelvis` skull base
~28 weeks, no vault; `louwagie-2020-term-uterus-cervix-models` — five
term uteri, before labour, lying down; placenta: `barapatre-2025` (delivered
cotyledon), `tun-2021` (synchrotron), Human Organ Atlas placenta
(`datasets-added §1, §4`; `prior-work-and-models §4.1, §4.5`). **No shape
at all:** a week-indexed whole-fetus body surface "at any licence"; PF weeks
9–13 (GA 11–15) "thin"; a pregnant uterus week by week; membranes, decidua,
spiral arteries, the cord's coiling (`prior-work-and-models §4.4` gaps 5–6;
`datasets-added §5`).

**Must be invented.** Body length between Sadler's bins (no source); the
fetus's position in the uterus by week; the cord's course and coiling; the
membranes; the look of the fluid and the light inside; every movement as a
drawn movement (rates and first dates exist, kinematics do not); the
mother's body from outside (only fundal height by rule); the sound inside
as a sound (levels unweighted, mixed species).

**Must not be shown as fact.**

- fetal "play", V-signs, emotion on the face ("neither gesture has a
  meaning"; no emotion labels on expressions) (note 14 list (b));
- startles as pacemakers of movement ("no special relationship", note 27
  §2c);
- one "womb loudness" — 90 dB is sheep, the human figures are from labour,
  no weighting (note 27 §5g); "pelvis resonates at 2500–3000 Hz"
  (unsupported, note 27 §10 row "mother's voice by spine and pelvis bone conduction");
- the fetus recognising "its mother" — a familiar sound, not a person (note
  27 §4); prenatal music benefits ("not confirmed with any certainty", §5e);
- a pain onset (note 14 §3);
- cord "50–60 cm" as the normal range (§0 table, row 3); a cord round the
  neck "throughout pregnancy" (counts are at birth, note 23 list (b));
- twins kissing or fighting across the membranes (myth, note 14 list (b));
  vanishing-twin mourning as fact (Piontelli: "evidence far too scanty");
- quickening as "mutual recognition" (`claimed`; `mined-corpus-records
  §2.1`); "third trimester crowding" as the good womb turning bad (Grof's
  reading, `MOMENTS.md` `grof.bpm1`).

**Paths.** Twins: contact table above; monochorionic monoamniotic twins ~50
% mortality, delivered ~week 34; twin–twin transfusion ~15 % of
monochorionic diamniotic pairs (Piontelli, cited); no twin growth, fluid or
cord standards in the notes (note 27 list (c)). Prematurity: viability from
about 22 weeks PF (Moore); hearing responses by 27 weeks; premature Moro
complete from 34 weeks, suck-swallow integrated 34–36 (note 14 list (c)).
Loss: stillbirth at term 1.1–3.2 per 1000 across studies (note 30 §8a);
long cord, knots and entanglement raise the odds of death in the womb
(knot at term 0.86 % vs 0.20 % perinatal death; note 23 §3d). IVF: no
difference in these figures stated in the notes.

**Open contradictions.**

- Startle peak 9 wk (de Vries) vs 13 wk (Piontelli); hiccup in all fetuses
  (de Vries) vs 22 % (Lu, 11–14 wk) (note 27 §2g).
- Eye opening: 23–24 vs 26 wk; blinking 23–26 (above).
- Hearing onset 16 vs 19 vs 24 wk (note 27 §5e).
- Fluid peak: 931 mL at 33.8 wk vs 873 mL at ~33 wk vs a plateau 22–39 wk
  (note 27 list (b)).
- Cord after 41 weeks: Linde rises ~1.4 cm/week; Georgiadis flat (note 27
  §9).
- Corpus lutein support: 11–12 weeks (Larsen) vs placenta takes over by
  week 16 (Webster) (note 13 §4).

### Chapter 12 — Birth

**What happens.** Labour starts by a trigger nobody has identified in
humans; in mice a signal from the fetal lungs starts it, in humans that is
a hypothesis. The calculated date is a middle: healthy pregnancies dated
from a measured ovulation differ by about five weeks. In the first stage the
cervix opens, slowly up to about 6 cm and faster after; in the second, the
head descends, turns (in the MRI women, mostly to face the placenta side and
to occiput anterior at the middle of the pelvis) and extends under the pubic
bone. The skull bones slide over each other at the coronal and lambdoid
sutures and the head shortens front to back by up to 15 mm; the brain takes
a "sugar loaf" shape. The bony pelvis barely widens; the sacrum and coccyx
move back and the pelvic floor inverts from a hammock to a funnel. All
pictures of the second stage come from eight births scanned lying on the
back under epidural; birth itself has never been imaged in an MRI.

**Figures**

| quantity | value and unit | age / time convention | species | setting | n | standing | locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| due date | 280 days from the first day of the last period | LMP | — | convention | — | consensus | note 30 §2 |
| length from ovulation | median 268 d; middle half 262–275; healthy term births "ranged from 247 to 284 days - a span of 37 days" | days from ovulation | human | women (hormone-dated) | 125 | measured in women | note 30 §3a |
| same women from LMP | median 285 d (P10 269, P90 308) | LMP | human | women | 125 | measured in women | note 30 §3a |
| born on the date | 5 %; ~66 % within 7 days (spontaneous labour) | LMP / ultrasound | human | one Australian district | 18,708 | measured; abstract only | note 30 §4 row 3.1 |
| spontaneous labours by week (England 2019–20) | ≤ 31 wk 2.4 %; 32–36+6 5.3 %; 37 5.1 %; 38 12.1 %; 39 25.4 %; 40 32.5 %; 41 16.2 %; ≥ 42 0.9 % (policy-truncated) | GA (scan) | human | registry (NICE) | not given | measured | note 30 §4 row 3.4 |
| term | early 37+0–38+6; full 39+0–40+6; late 41+0–41+6; post-term ≥ 42+0 | GA | — | Spong 2013 (labels); ACOG 579 (post-term ≥ 42+0) | — | consensus | note 30 §6 row 5.3; note 78 SPO13 |
| breathing trouble or transient tachypnoea after planned caesarean | 8.2 % at 37 wk, 3.4 % at 39 wk; NICU 12.8 vs 5.9 % | GA | human | women (13,258 elective repeat caesareans) | 13,258 | measured | note 30 §7a |
| added stillbirths per 1000 if the pregnancy continues one more week | 37→38: 0.11; 38→39: 0.16; 39→40: 0.42; 40→41: 0.69; 41→42: 1.66; 42→43: 3.18 (one in 9058 … 604 … 315) | GA | human | 13 cohort studies | 15,124,027 pregnancies | measured | note 30 §8a |
| induction at 41 wk vs waiting | pooled perinatal deaths 1 vs 8 (~2,280 per arm); two thirds to three quarters of waiting women went into labour by themselves before 42 wk | GA | human | two RCTs | 4,561 | measured | note 30 §8b |
| who starts labour | lung surfactant protein signal: mouse; human "hypothesis"; "no source claims the trigger of human labour is known" | — | mouse / human | — | — | seen in mice; contested in humans | note 30 §7b |
| first stage, nulliparas, from admission at 2–2.5 cm to 10 cm | median 8.4 h (95th 20.0); from 4–4.5 cm 5.3 h (16.4) | h from admission | human | US records, spontaneous onset, normal outcome; epidural 84 %, oxytocin 47 % | 4,247 / 5,550 | measured in women | note 24 §2d |
| cm by cm, nulliparas | 4→5 1.3 h (95th 6.4); 5→6 0.8 (3.2); 6→7 0.6 (2.2); 7→8 0.5; 8→9 0.5; 9→10 0.5 (1.8) — medians "must not be summed" | h | human | as above | 25,624 | measured in women | note 24 §2c |
| active labour | "often did not start until 6 cm or later"; no Friedman-type slowing before full dilatation (note's wording) | — | human | as above | — | measured in women; wording `inferred` | note 24 §2e |
| second stage, medians (95th) | first baby 1.1 h (3.6) with epidural, 0.6 h (2.8) without; second baby 0.4 / 0.2 h; third+ 0.3 / 0.1 h | h | human | as above | 25,624 / 16,755 / 16,219 by parity | measured in women | note 24 §2c |
| older figures | first stage "mean 12 h nullipara, 7 h multipara"; second "50 / 20 min" (Moore, older data) | — | human | textbook | — | refuted as a norm by Zhang | note 07 §2f |
| contractions, active phase | every 2–4 min, 60–90 s, 30–50 mmHg above a resting tone of ~8–14 mmHg; with pushing 80–150 mmHg | — | human | intrauterine catheter (via search summaries) | — | cited, unchecked | note 07 §2f |
| uterine waves outside pregnancy | 0.33–6.0 per min by cycle phase (cited); **no pregnancy or labour data** in the review | — | human | cine-MRI, non-pregnant | 365 | cited | note 21 §3a |
| head moulding, second stage | front-to-back shortening 1.83–15.16 mm (median 11.64); overlap greatest at coronal and lambdoid sutures; never at the sphenoid sutures; fontanelles shrink, sphenoid fontanelle enlarges | second stage, before pushing | human | MRI in women, supine, epidural | 7 | measured in women | note 21 §2b–c |
| which bone rides over which at the coronal suture | text: parietal under frontal "in all cases"; table: frontal under parietal in 5 of 7 — "not settled" | — | human | MRI | 7 | contested | note 21 §2c |
| moulding after birth | persisted on examination in 2 of 7 | at birth | human | clinical | 7 | measured | note 21 §2e |
| brain | "sugar loaf" in all 7; CSF shifted toward the skull base | second stage | human | MRI | 7 | measured (qualitative) | note 24 §3b |
| rotation | 6 of 7 "rotated to face their placentas"; all LOA at the upper level except one OP; OA at the lower level | second stage | human | MRI | 7 | measured (categorical) | note 24 §3b, §5c |
| descent | 23.07–53.79 mm; angle of progression 17.6–48.5° | second stage | human | MRI | 7 | measured | note 21 §2a |
| pelvis | no lateral widening; front–back diameters +0.78–0.80 cm; "the pelvis behaved as a rigid ring"; pelvic floor "compressed and inverted into a concave shape" | pre-labour → second stage | human | MRI | 7 | measured in women (one range "arithmetically impossible as printed") | note 24 §5d–e |
| the one filmed extension | "extension started as soon as the occiput was in close contact with the inferior margin of the symphysis pubis", then ran together with descent; "extension was a very late movement"; birth not imaged | second stage, 45 min of imaging | human | open MRI, epidural, 37 5/7 wk, 2585 g | 1 | measured (visual) | note 28 §2c |
| cardinal movements as a sequence | "No paper has a measured time sequence" | — | — | — | 8 births | inferred (textbook) | note 24 §6d; note 28 §3 |
| placenta delivered | ~15 min in 90 % (Moore); ~30 min after the child (Sadler) | after birth | human | textbook | — | textbook consensus | note 07 §2f |

**Real duration and size; screen (mine).** Real duration: from admission at
2–2.5 cm, median about 8.4 h + 0.6–1.1 h ≈ 9–9.5 h for a first baby; at the
95th percentiles over 20 h (**mine**, summing stage medians as an order of
size only — the note warns medians are not additive). On 8 min: ×70 (9 h) to
×180 (24 h); a contraction every 2–4 min becomes one every 1–3 s. Real size:
the head ~34 cm round, ~10 cm across (WHO P50 HC 342 mm, BPD 96 mm at 40
wk, note 23 §2e); the pelvic inlet a little over 10 cm (obstetric conjugate
"12±1.1", units inferred cm, note 24 §4). On a 30 cm screen, the pelvis is
×1–2; a moulding shift of 2–15 mm is 0.6–5 mm on screen at ×3.

**Shapes and films for the eye.** `louwagie-2020-term-uterus-cervix-models`
— term, before labour, lying down; `nih3d-fetal-skull-female-pelvis` —
skull without vault (no sutures, fontanelles or moulding), pelvis with
enlargement factors to be measured; the five largest Digital Fetus Library
decks — the only near-term fetus and maternal pelvis together, static,
pre-labour, unorientable; `nih3d-other/` female pelvis with perineal
muscles — rights chain unclear (`datasets-added §1, §2`;
`prior-work-and-models §4.5`). **No shape at all:** "no descent, rotation,
pelvic-floor or cardinal-movement dataset"; "a fetal skull vault with
sutures and fontanelles; moulding as data (Ami 2019 published pictures and
numbers, no deposit)"; vagina and cervix (`datasets-added §5`).

**Must be invented.** The whole movement of descent and rotation in time
(eight snapshots exist); flexion, restitution, shoulders, body; the
mother's posture other than supine; contractions as visible movement of the
uterus; the cervix opening as a shape; the order of events at crowning; the
child's experience (no source).

**Must not be shown as fact.**

- the seven cardinal movements as a measured sequence (note 24 §6d);
- "softness" of the skull as the mechanism — sliding and overlap at named
  sutures (note 21 list (d));
- Zhang's curve as "normal labour" for everyone: selected on good outcome,
  epidural 71–84 %, oxytocin 45–47 % (note 24 list (b)); "Zhang showed no
  deceleration phase" (he never uses the word);
- "the baby's lungs send the signal" (mouse; note 30 §7b); "a late baby is
  taking its time" or "the calendar does not matter" — the stillbirth
  gradient goes with it (note 30 §11; `TIMELINE.md` factoid);
- Korpiun's "infant performs upward of sixty percent of the labor" (no
  source, `mined-atlas-verify-reports §1.12`);
- Grof's matrices as what the child lived (`claimed`; since 2026-12-03 his
  imagery is included in his layer, as reports of adults in sessions); the MRI births as "the" birth — research protocol,
  supine, epidural (note 24 list (b)).

**Paths.** Caesarean, planned or after labour began: "may have saved a
life" first; no path presents vaginal birth as what was missed
(`../SAFETY-AND-ETHICS.md` §4). In the MRI series 2 of 7 needed an
emergency caesarean at full dilatation, one after failed forceps (note 21
§2b). Induction: at 41 weeks fewer perinatal deaths in trials (above); at
39 weeks fewer caesareans in first pregnancies (ARRIVE 18.6 vs 22.2 %; note
30 §8b). Epidural: second stage about twice as long in medians (above).
Prematurity: 2.4 % + 5.3 % = 7.7 % (**mine**) of spontaneous labours before 37 weeks (England, above).
Twins: born 3–4 weeks earlier on average (note 14 §4); no twin labour data.
Stillbirth: reported plainly by the weekly increments above.

**Open contradictions.**

- Coronal overlap direction (note 21 §2c).
- Pre-labour MRI timing: three versions; parity of patient 4 vs 6 (note 24
  list (b)).
- Coccyx moving back or forward, both stated (note 24 §5d).
- Parity and maternal age effects on length: opposite directions across
  cohorts (note 30 §3c).
- "Only 4 % on the date" (cited) vs 5 % (measured) (note 30 §4).

### Chapter 13 — Arrival

**What happens.** The baby cries at once, for about two minutes; the cry
helps clear the airways. The cord goes on carrying blood for a while — in
the one trial in the notes it was cut at a median of 45 seconds in the
conventional arm and 180 in the Leboyer arm. Laid naked on the mother's
chest, the baby rests, wakes, opens its eyes within minutes, becomes active
at about 8 minutes, looks at the breast and then, later, at the mother's
face, crawls (in three quarters of the babies, median 36 minutes), licks
and touches the nipple, and about half begin to suckle within the
recording, at a median of an hour; all fall asleep, at a median of 70
minutes. The placenta follows within about 15–30 minutes. Medicines given
in labour slow the sequence without abolishing it; separation in the first
minutes goes with fewer correct first feeds.

**Figures**

| quantity | value and unit | time convention | species | setting | n | standing | locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| birth cry | onset 0 (0–0); stops median 2 (2–4) min | min after birth | human | video, Stockholm, spontaneous term births | 28 | measured | note 28 §5c–d |
| relaxation | 2 (2–4) min; "less than a minute" if undisturbed | min | human | as above | 24 | measured | note 28 §5c |
| awakening: eyes open | 3.5 (1–7) min | min | human | as above | 28 | measured | note 28 §5c |
| active phase | 8 (4–12) min | min | human | as above | 28 | measured | note 28 §5c |
| looks at breast / at mother | 15 (0–53) / 15.5 (11.5–21.5) min; breast looks peak 11–20 min, face 21–30 min | min | human | as above | 25 / 24 | measured | note 28 §5c–d |
| rooting; hand to mouth | 17 (12.8–23.5); 18 (9–31) min | min | human | as above | 25; 28 | measured | note 28 §5c |
| resting | 18 (13–26.5) min, recurring between activities | min | human | as above | 25 | measured | note 28 §5c |
| crawling | 36 (18–54) min; 21 of 28 crawled | min | human | as above | 21 | measured | note 28 §5c |
| familiarisation (licking, touching areola) | onset 43 (29–62) min; lasts mean 14 min (1–45) | min | human | as above | 18 | measured | note 28 §5c–d |
| suckling | 62 (43.5–90.3) min; 15 of 28 suckled during recording | min | human | as above | 15 | measured | note 28 §5c |
| sleeping | 70 (52.5–79) min | min | human | as above | 28 | measured | note 28 §5c |
| (all values median and interquartile range of first appearance among infants who showed it) | | | | | | | note 28 §5c |
| movements to reach the breast; took the breast | mean 19.0 (SD 7.8) min; mean 49.0 (SD 22.2) min | min | human | observation, Sweden, not randomised | 38 (contact group) | measured | note 28 §4d |
| separated after 15–20 min vs uninterrupted | correct sucking within 2 h 7 of 34 vs 24 of 38 | first 2 h | human | not randomised | 72 | measured (association) | note 28 §4e |
| pethidine in labour | correct sucking 8 of 40 vs 23 of 32 without; 25 of 26 non-suckers exposed | first 2 h | human | not randomised | 72 | measured (association) | note 28 §4e |
| meperidine (time to areola) | +78 (minutes inferred), p = 0.0006 | — | human | regression | 28 | measured; fragile model | note 28 §5e |
| medicated babies | "can successfully go through the nine stages and self-attach" — "can" holds, "as reliably" does not | — | human | review, no reference | — | cited | note 28 §10 |
| cord clamping | Leboyer arm median 180 s (30–375); control median 45 s (2–80) | s after birth | human | RCT, Hamilton 1977 | 54 | measured | note 28 §7b |
| residual placental blood; baby's Hb at 24 h | 68 vs 53.5 mL (P = 0.09); 19.3 vs 19.6 g/100 mL | — | human | RCT | 54 | measured | note 28 §7e |
| placental transfusion | up to ~25 mL/kg within 3 min; mean 81 mL (50–163); arterial flow ~20–25 s, venous up to ~3 min | after birth | human | review summary | — | cited, unchecked | note 07 §2f |
| first breath | inspiratory pressure −52 ± 26 cmH₂O, inspired volume 38 ± 18 mL; ~35 mL lung fluid squeezed out in vaginal birth; magnitudes contested between studies | first breath | human | via search summaries | — | cited; contested | note 07 §2f |
| circulation after birth | umbilical vessels close in seconds–minutes; foramen ovale minutes–hours (never fuses in ~25–30 %); ductus arteriosus functional 24–96 h | after birth | human | reviews | — | textbook consensus | `mined-atlas-verify-reports §1.5` |
| catecholamines in the newborn | "a level 20 times higher than that of a resting adult" | at birth | human | review, cited | — | cited | note 24 (Widström 2019) |
| Leboyer trial | no difference in alertness (40 vs 27 min), crying (6 vs 7.5 min), Brazelton, Bayley at 8 months; Leboyer babies cooler at 15–60 min (no value below 35 °C); first stage 7.5 vs 14 h | first hour; months | human | RCT, both arms gentle | 54 | measured | note 28 §7e |
| fourth stage (recovery) | ~2 h | after birth | human | textbook | — | textbook consensus | note 07 §2f |

**Real duration and size; screen (mine).** Real duration: the sequence runs
past the hour — sleep at a median of 70 min, three quarters by 79 min. One
hour on 6 min is ×10; to cover 90 min, ×15. This is the only chapter in
which real time is within an order of magnitude of screen time after
chapter 1. Real size: a newborn ~49–50 cm long (INTERGROWTH term length 49.4
cm, note 27 §7) on its mother's chest: magnification ×0.3–0.6 on 30 cm.

**Shapes and films for the eye.** None held: "no open film of the first
hour after birth" (`datasets-added §5`); CRP newborn phantom at age 0 is the
only newborn body (`prior-work-and-models §4.4`). The one image of a
placenta leaving is two MRI frames in one birth (note 28 §2c).

**Must be invented.** The room, light, temperature, hands, voices; the
cord's pulsing and its stopping as a visible event; the placenta's
separation and delivery; the baby's crawl as movement (onset times only, no
kinematics or durations except cry, relaxation, familiarisation); the
mother's posture; after a caesarean, everything (no timings).

**Must not be shown as fact.**

- "within the golden hour" as a norm — holds for about half (suckling
  median 62 min, 13 of 28 not suckling; note 28 list (b));
- a "critical period" for bonding; separation or medication changing later
  bonding (not measured beyond 2 h; note 28 list (b));
- Leboyer's warm, silent birth as proven better, or babies who "do not need
  to cry" (note 28 §7–8);
- Sills's umbilical "reversal" at birth as blood flow — umbilical vessels
  constrict and stop; real reversals are at the ductus and the atrial
  septum (`mined-atlas-verify-reports §1.5`);
- Renggli's "within ¾ hour (Righard)" → "on average about 50 minutes,
  widely spread" (note 28 §10);
- Grof's fourth matrix as what the baby lived (`claimed`, `MOMENTS.md`).

**Paths.** Caesarean: the notes have no first-hour timings after a
caesarean; skin to skin on the mother or the other parent "as soon as both
are safe" is advice, not a measurement (note 28 list (c)). Medicated labour:
slower, not abolished (above). Prematurity, incubator: not covered by these
notes (Widström 38–42 weeks); kangaroo care named in
`../SAFETY-AND-ETHICS.md` §4 without figures here. Twins: not covered.
Separation, adoption: the association above; repair years later is the
lineage's resource, not measured.

**Open contradictions.**

- Widström 2019 "about an hour and a half" to sleep vs Widström 2011 median
  70 min (note 24 "Further findings from notes 22–28").
- "Lie looking about 20 minutes before moving" (lineage) vs active phase at
  8 min (note 28 list (b)).
- Recording end in Widström 2011: at suckling vs "up to 120 min"; sleep
  onset given for all 28 (note 28 §5a, §5d).
- Leboyer trial: "56 randomly assigned" vs 55 in the text (note 28 §7a).

### The band — what comes through the cord

**What happens.** From about day 9–12 the mother's blood seeps into the
embryo's lacunae; through the spiral arteries, remodelled over the first
20–22 weeks, it comes to bathe the villi slowly, at millimetres per second
or less, separated from the fetal blood by a skin about 3 µm thick. Oxygen,
food and hormones cross; the mother's heartbeat does not set the fetus's.
Measured links between the mother's mood and the fetus are weak: distress
and her circulating cortisol barely correlate, and the clearest coupling
runs the other way — the fetus moves, and within seconds the mother's heart
rate and skin conductance shift slightly. The lineage reads the cord as an
emotional channel; that reading is `claimed`.

**Figures**

| quantity | value and unit | convention | species | setting | n | standing | locator |
| --- | --- | --- | --- | --- | --- | --- | --- |
| first maternal blood | 9 d: "relatively little maternal blood, and that mostly plasma"; 11–12 d red ring ≈1 mm | days post-ovulation | human | fixed | — | fixed specimens | note 18 §4.3 |
| no arterial openings yet | "no direct arterial openings into the intervillous space are found in presomite embryos" | stage 8 | human | fixed | — | quoted | note 18 §3 stage 8 |
| spiral arteries; inflow | see chapter 11 | GA | human | — | — | measured / modelled | `mined-atlas-verify-reports §1.5` |
| maternal blood in the villous sponge | velocities 0–1670 µm/s, means 7–10 µm/s (model of a 0.2 mm³ block); in-vivo MRI slow < 0.5 mm/s, fast > 1 mm/s (cited) | term | human | modelled on fixed tissue | 2 | modelled | note 21 §4d |
| umbilical vein | carries blood to the fetus, saturation ≈ 70–90 %; "no reversal before birth" | fetal | human | reviews | — | textbook consensus | `mined-atlas-verify-reports §1.5` |
| mother's heart rate ↔ fetal heart rate | "no systematic association within ±100 s at any GA" | GA 20–38 | human | women (Lima) | 195 | measured in women | note 27 §6b |
| fetal movement → mother's heart rate / skin conductance | r 0.037–0.045 / 0.044–0.057; fetal movement leads by 2–3 s; < 1 % of variance | GA 20–36 | human | women | 195 | measured in women | note 27 §6b–c |
| maternal distress ↔ circulating cortisol | not significantly associated; shared variance "approximately 3%" before amniocentesis | pregnancy | human | review (cited) | — | cited | note 24 (DiPietro 2012) |
| acute maternal challenge | transiently suppresses fetal movement, recovery after; fetal response within seconds | GA 20–38 | human | women (cited) | — | cited | note 24 (DiPietro 2012) |
| anxiety at 19 wk and child's grey matter at 6–9 years | lower regional density in 21 clusters (peak t 3.5–7.0); not at 25 or 31 wk; no hormone measured | GA | human | association, MRI in children | 35 | measured (association) | note 24 (Buss 2010) |
| placental gene methylation | maternal stress in the second trimester associated with HSD11B2 methylation, then lower fetal coupling | second trimester | human | association | 61 | cited (via Assmann) | `mined-corpus-records §2.1` |
| severe maternal stress | fetus "Hyperactive … for 2-8 hours, followed by reduced motility for up to 72 hours" | — | human | review, no n | — | cited | note 27 §3c |
| substances | nicotine, alcohol, methadone, barbiturates, benzodiazepines decrease movement; SSRIs dose-related increase | — | human | review | — | cited | note 27 §3c |
| pethidine half-life | 3.0–4.5 h in the mother, 13–23 h in the infant (62 h for normeperidine) | — | human | cited | — | cited | note 28 §4f |
| epidural fentanyl | "A placental transfer of 90%" | — | human | review, cited | — | cited | note 24 (Widström 2019) |
| sound through the body | mother's heartbeat and bowel sounds on the belly; bowel "on average, 5 'loud' bowel sounds per second"; no calibrated levels | GA 13–40 | human | stethoscopes on the abdominal skin | 50 | measured (relative) | note 21 §7 |

**Real duration and size (mine).** The band runs from about day 9 (first
maternal plasma) to the clamping of the cord (seconds to minutes after
birth), about 38 weeks; its scales run from a 3 µm skin and 4–7 µm
capillaries to a 15–25 cm placenta and a 40–85 cm cord. No zoom shows both;
it is a layer, not a scene.

**Shapes for the eye.** Placenta: `barapatre-2025-placental-cotyledon-microct`
(delivered lobe), `tun-2021-placenta-synchrotron` (fixed, perfused),
Human Organ Atlas placenta; cord: Digital Fetus Library label 91 (35 of 46
decks, 2 mm), `kalisch-smith-2025-umbilical` (early vessels, image stack)
(`prior-work-and-models §4.5`). **No shape:** cord vessels as geometry,
coiling, insertion; spiral arteries; decidua (`datasets-added §5`).

**Must be invented.** What is drawn as crossing (no image of molecules is
measured); flow speed on screen; the cord's coiling and pulse.

**Must not be shown as fact.**

- "stress hormones flood the baby"; "toxic"; regional brain imagery tied to
  mood; mother-blame of any kind (note 24 §10; `../SAFETY-AND-ETHICS.md` §4);
- the fetus registering maternal affect as encoded memory ("umbilical
  affect") — `claimed` (`mined-corpus-records §2.1, §2.4`);
- mother and fetus "beating together" (no heart-rate synchrony; note 27
  §6c);
- Lake's unbuffered first-trimester exposure (`claimed`);
- the cord as a dose line; show "two-way traffic and variable, not dose"
  (note 24 §10).

**Open contradictions.**

- Corpus/atlas (Monk 2016 "raises confidence") vs notes (DiPietro: cortisol
  barely tracks distress) (`mined-atlas-verify-reports §5` #8).
- Movement stretches the cord: "cited, 'disputed'" (note 21 §6; note 23
  list (b)).

---

## 2. The whole journey on one table

Material for the timeline form and a zoom ladder. Time in both conventions
(conversion mine where marked †); size of the child as the notes give it;
"scene scale" is the field of view a scene needs to show its subject whole
(**mine**, from the sizes); "rhythm" is the fastest and the slowest
measured rhythm that dominates the stage. The mother's own heart rate and
breathing have **no values in the notes read** — a gap for the sound layer
and for any "two clocks" design (§4).

| span | PF | GA (LMP) | size of the child | scene scale (mine) | dominant rhythms (measured) | locator |
| --- | --- | --- | --- | --- | --- | --- |
| fertilisation, first day | 0–26 h | 2w0d–2w1d† | ~0.15 mm with zona | 0.3 mm (×1,000 on 30 cm) | sperm tail ~19 Hz free-swimming; egg's calcium pulse every 10–35 min, ~2 min each | scene sheet; note 29 §11 |
| down the tube | d 1–4 | 2w1d–2w4d† | 0.1–0.2 mm; ~155–158 µm living at day 5 (dish) | embryo 0.3 mm / tube 12 cm | one division ~every 12 h (dish); tubal cilia 5–19 Hz (explants) | note 20 §2b; note 29 §11 |
| hatching, free in the uterus | d 5–6 | 2w5d–2w6d† | ~0.15–0.2 mm | 0.5 mm / uterus 8 cm | blastocyst collapse and re-expansion (~1 in 4; no period given) | note 20 §3c |
| implantation | d 6–12 | 2w6d–3w5d† | conceptus 0.3 → ~1 mm; disc 0.1–0.2 mm (fixed) | 2 mm | hormone signal day 6–12 after ovulation (mother) | notes 18 §2d, 26 §3b |
| disc, streak, notochord | d 13–17 (1987) / 16–21 (2010) | 3w6d–4w3d† / 4w2d–5w0d† | 0.2–0.6 mm | 1 mm (chorion ~5–10 mm) | — (no living observation) | note 18 §3k |
| neural plate, somites, heart tube | d 18–23 (1987) / 21–30 (2010) | 4w4d–5w2d† / 5w0d–6w2d† | 1–3 mm | 5 mm | somites ~3 pairs/day (textbook); first beats from d 20–35, 65–~130 bpm at onset | notes 13 §2, 18 §3k, 29 §10 |
| becoming a body | wk 4–8 | wk 6–10 | 3 → 30 mm | 5 → 50 mm | heart 94 → 166 bpm (LMP days 34–56); first movement at GA 7+2; growth ~1 mm/day | notes 18 §3k, 27 §3b, 29 §10 |
| early fetus | wk 9–13 | wk 11–15 | CRL 5–9 cm (Sadler bins); 90 g at GA 14 | 15 cm | movement bouts 1–4 min; hiccups ~100/h; longest quiet ≤ ~13 min | notes 07 §2e, 23 §2e, 27 §2c |
| mid fetus | wk 14–24 | wk 16–26 | CRL 9–23 cm; 144 → ~900 g | 30 cm | moves about once a minute; movement–own heart coupling r 0.10 (20 wk); quickening 14–22 wk GA; hearing from 19–24 wk GA | notes 23, 27 §5e, §6 |
| late fetus | wk 25–34 | wk 27–36 | CRL 24–34 cm; 1–2.7 kg | 40 cm | general movements 7 % (29 wk) → 4 % (37 wk) of time; quiet up to 45 min | note 27 §2c, §3a |
| term | wk 35–38(–40) | wk 37–40(–42) | CRL 35–36 cm; ~3.3–3.6 kg; cord ~58–62 cm | 50 cm | behavioural states recur every ~90 min (from 36–38 wk); coupling r 0.27 (38 wk) | note 27 §3a, §6b |
| labour, first stage | hours | — | head ~34 cm round | pelvis 15–20 cm | contractions every 2–4 min, 60–90 s (cited); cervix 0.5–1.8 h per cm (medians) | notes 07 §2f, 24 §2c |
| labour, second stage | 0.1–1.1 h (medians) | — | head shortens up to 15 mm | pelvis | contractions ~5 per 10 min with pushing (cited) | notes 07 §2f, 21 §2b, 24 §2c |
| first hour | 0–90 min | — | ~49–50 cm | mother's chest, 60 cm | cry ~2 min; stages at minutes 2, 8, 15, 36, 43, 62, 70 (medians) | note 28 §5c |

Proportions for a zoom ladder (**mine**; rewritten 2026-11-30 after the
project owner's reminder that placenta, membranes and cord count as part of
the child, `../DECISIONS.md`). The first version of this paragraph measured
only the embryo proper and found two plateaus. Measured as the whole child —
centre and periphery — only one of them stands:

| span | the centre (embryo, fetus) | the whole child (with shell, sac, placenta, cord) | locator |
| --- | --- | --- | --- |
| days 0–6 | ~0.15 mm | ~0.15 mm, inside the zona; ~155–158 µm living at day 5 (dish) | chapter 6; note 29 §9 |
| days 7–13 | disc ≈0.1 → ≈0.2 mm | ≈0.3–0.45 → ≈1.5–2.6 mm (fixed) | chapter 7; note 18 §6 |
| stage 8 to "4 weeks" (1987 ages) | 1–5 mm | chorion ≈10 mm → ≈25 mm (fixed) | chapter 8; note 18 §3 |
| term | CRL 35–36 cm; ~49–50 cm long | placenta 15–25 cm across, ~3 cm thick, 400–600 g; cord ~58–62 cm (range 40–85 cm); the sac lines the whole uterus | chapter 11; note 07 §2f; note 23 |

- **Days 0–6 are a true plateau**: the whole child stays the size of the egg.
- **Days 7–13 are not.** The centre doubles while the whole grows five- to
  eightfold (my arithmetic from the row above); the periphery is where the
  growing happens, which is `IDEAS.md` §4's "outside-in" view.
- **The last ten weeks are not a plateau either** (added after corpus note
  31, §10): from week 32 to week 40 from the last period the placenta as
  born goes from a median of 450 g to 670 g (Danish registry, untrimmed), and
  its inner surface about doubles, from 5.5 to 11.3 m², with the length of
  its capillaries rising from 114 to 325 km (fixed tissue, group means). The
  fetus's length changes little in that span; the periphery's inner surface
  does not.
- **Until about ten weeks the outer shell is larger than the centre**: the
  living sac measures 46.5 mm across when the embryo is 34.5 mm long (note
  31 §10). The fixed "chorion 10 → 25 mm" in the table above is an outer
  measure on shrunken specimens and is not the same boundary.
- From the 0.15 mm egg to the newborn is ~3.5 decades of length for the
  centre; the periphery reaches the scale of the uterus long before the
  centre does. A view that follows only the fetus therefore understates the
  child in every chapter up to birth, and misses that at birth the larger
  part of that body by area is left behind.

Standing: that placenta, membranes and cord come from the fertilised egg and
not from the mother (except the decidual part of the placenta) is textbook
`consensus` (`mined-corpus-records.md` §4.2, Sadler); calling them the
child's own body, which dies at birth, is van der Wal's reading and the
project's adopted view, and is worded as such where it is said.

## 3. Where the fixed-versus-living limit bites

The atlas's rule: "never blend two specimens"; measured shapes are shown at
their own stage, the movement between them "is authored, and declared so";
three kinds of geometry — specimen (`measured`), population reference
(`inferred`), interpolation (`artistic`) — and "What must not happen is a
seam the image hides" (`mined-atlas-verify-reports §2`). Shrinkage: morula
~175 → ~120 µm on fixation (31 %), "as much as 50 percent" in some;
sectioned reconstructions "approximately 25 percent" more; the two
living-versus-fixed comparisons disagree in direction (living 1–5 mm longer;
or living CRL ~60 % of fixed before day 33, equal after day 40); whether
shrinkage is the same in every direction is "addressed by nothing found";
shape is distorted too (same §2).

| chapter | what the picture rests on | how much the limit bites | the rule in practice (mine) |
| --- | --- | --- | --- |
| 0 | textbooks; no images of fetal ovaries held | low for shape (nothing to blend); high for counts (contested) | draw "millions" and "a few hundred"; ovary at cell scale wholly authored |
| 6 | living embryos in a dish (films, 3D light-sheet) + 4 fixed body specimens | dish embryos are alive but outside a mother: "a property of embryo + incubator"; fixed specimens 35–55 % smaller than fresh (8698: 178.5 → 111.6 × 75 µm; 8794: 230 × 190 → 101 × 73 µm) | use the living dish films for shape and timing, say "in a dish"; never scale the four body specimens as living sizes; the tube scene is authored |
| 7 | dish to day 14 (no blood, no uterus or engineered one); fixed Hertig specimens days 7–13; nothing living in the body | highest: hatching and attachment never observed in a woman; implanted ova "impossible … to measure accurately" unfixed; scale-up "unknown for implanted ones" (note 18 §4 list (d)); the flattened cavity at 7–8 d "part biology, part handling" | show the dish sequence as "in a dish" and the specimen stages as "after death and fixation", side by side, with the gap labelled; authored movement between them |
| 8 | fixed Carnegie specimens only; ages re-assigned in 2010 | high: shapes shrunken and curved partly by artefact ("marked curvatures … may be assumed to be artifactual"); ages contested by 3–8 days; no living image before pf day 42 | one specimen per stage, never morphed; the curve shown with its doubt; day labels with both age schemes or a range |
| 9 | no shapes | none (nothing to show) | parents' scene authored entirely |
| 10 | fixed specimens (best coverage) + one living brain ultrasound atlas from GA day 56 | medium: shapes exist for most stages but none for CS19, CS22; living vs fixed length disagree; size disagreements 12–18 % between texts at four stages | stage-by-stage specimens, authored transitions; the living brain atlas as a check on head proportion from week 6 PF |
| 11 | living: ultrasound biometry (population curves), MRI atlases (population templates), 46 CT abdomens (individuals, ages inferred) | low for size (living measurements), high for shape between GA 11–15 and for any single body by week (none exists) | population curves for size; templates are "nobody's body" (`inferred`); CT decks shown as individuals, never averaged into a series |
| 12 | 8 MRI births (snapshots, supine, epidural); term uteri before labour | high for movement: snapshots only, no sequence; the bodies are living | snapshots as stills with their conditions; the movement between them authored and labelled |
| 13 | video observation (onset times, n = 28) | low for timing, total for shape (no film held) | timings as measured; every body and gesture authored |

## 4. The ten largest gaps

Ranked by how much closing them would change the picture (ranking mine).

1. **Nothing of days 1–14 has been seen in a woman's body** — not the
   embryo in the tube, hatching, attachment or invasion ("implantation has
   never been directly observed in humans", note 26 §3a). Changes chapters
   6–7 entirely. Closable by: nobody at present; partly by a specialist
   (reproductive biologist) on what the dish cannot show, and by the closed
   Hertig sections (`datasets-added §2`).
2. **No measured sequence of the cardinal movements** — eight snapshots,
   all supine under epidural; birth itself not imaged (note 24 §6d, note 28
   §3). Closable by: a film (the Bamberg cine, not held) and the Ami/Maran
   group's data on request; an obstetric specialist for the order.
3. **No week-indexed whole-fetus body shape and no body length by week** —
   WHO and INTERGROWTH give no CRL or crown–heel length; "No week-indexed
   whole-fetus body surface, at any licence" (note 23 §2d;
   `prior-work-and-models §4.4` gap 6). Closable by: a paper (a CRL and
   length standard, e.g. INTERGROWTH's CRL chart, named as not held in note
   27 list (a)); datasets on request (HDBR, KCL weekly series).
4. **Carnegie ages 1987 vs 2010, and with them the heartbeat day** — 3–8
   days for stages 6–10; ultrasound heartbeat window 20–35 d vs stage-10
   belief (note 18 §3k; note 29 §11). Moves chapter 8 and the edge of 10.
   Closable by: papers (Wisser 1994 and O'Rahilly & Müller 2010 in full) and
   an embryologist.
5. **The fetal heart rate by week, and the mother's heart rate and
   breathing** — no values in the notes beyond 94 → 166 bpm to LMP day 56
   (note 29 §10; note 27 list (a)). These are the journey's obvious
   "second clock" and the sound layer's first strand (decision 10).
   Closable by: papers (fetal heart-rate nomograms; maternal physiology in
   pregnancy) — easy.
6. **Days 7–14 in three dimensions** — implantation site, lacunae per day,
   depth in mm, the empty zona (`datasets-added §5`; note 18 §4.3–4.4).
   Closable by: the Virtual Human Embryo sections (closed, local study) and
   Hertig & Rock in full (paper); a specialist for reconstruction.
7. **The first hour as film, and after caesarean or medicated birth** — no
   open film; no timings after caesarean (note 28 list (a)). Closable by: a
   film (the Widström/Healthy Children Project recordings, rights to ask)
   and papers on caesarean skin-to-skin.
8. **Calibrated sound inside the uterus, and the mother's voice** — levels
   unweighted, sheep or labour-derived; no measured level of the mother's
   voice (note 27 §5). Closable by: papers (Querleu 1988, Richards 1992,
   Gagnon 1992 — named, not held).
9. **The pregnant uterus, membranes and cord as shapes over time** — no
   week-by-week uterus; cord coiling and insertion; spiral arteries
   (`datasets-added §5`; `prior-work-and-models §4.5`). Closable by: the
   Digital Fetus Library decks used as individuals (dataset held), papers on
   cord coiling; an obstetric radiologist.
10. **GA weeks 11–15 and the kinematics of fetal movement** — data "thin"
    (`prior-work-and-models §4.4` gap 5); first dates and rates exist,
    trajectories do not (note 27). Closable by: a film (4D ultrasound
    recordings), a specialist in fetal neurology (Einspieler group).

11. **The periphery by week** — placenta (weight, area, thickness), the
    sac and the chorionic cavity, the yolk sac's size and fading, the
    membranes fusing, have only term or single-stage values in the notes.
    Given the project's view that these are part of the child, this ranks
    with gap 3. Closable by: papers (ultrasound sac and placenta charts,
    placental weight standards by week) — searched in corpus note 31.

Smaller, named in the chapters: hatching duration (n = 1), cumulus and
tubal fluid, amniotic fluid primary tables (Brace & Wolf not held), the
trigger of labour, placental separation timing, pain onset.

## 5. Proposed changes to `TIMELINE.md` and `MOMENTS.md`

Listed only; not applied. Each follows from the notes named.

**`TIMELINE.md`**

1. Chapter table, row 0: "74 days" → "64–74 days" (note 12 §2).
2. Row 7: "0.1–0.2 mm" → disc 0.1–0.2 mm, whole conceptus to ~1 mm by day 12
   (fixed; note 18 §2d); "earliest 3D specimen is day 15–17" → add "(CS7;
   18–21? days on the 2010 ages)" (note 18 §3k); data column: "dish to day
   14; fixed specimens days 7–13; nothing in a living woman".
3. Row 8: "weeks 2–4, 0.2–5 mm" holds on the 1987 ages; on the 2010 ages CS13
   (4–6 mm) is 30–33 d, i.e. week 5 (note 18 §3k) — show the range.
4. Row 12: "hours" → "first labour from 2–2.5 cm median 8.4 h (95th 20 h) to
   full dilatation, second stage 0.6–1.1 h" (note 24 §2); data: "eight
   second-stage MRI births, snapshots" (notes 24, 28), not "literature
   only".
5. Row 13: "1 h" → the sequence runs to sleep at a median 70 min (note 28
   §5c); "films of self-attachment" — none held (`datasets-added §5`).
6. "Three difficulties", the fifth: add that the heartbeat day moves with
   the re-ageing and that ultrasound puts first beats at 20–35 d PF (note
   29 §10).
7. Highlighted moments, `emb.heart`: locator "corpus note 29 §9" → "§10"
   (the heartbeat is question 9 but section 10; §9 is the blastocyst).
8. Highlighted moments, `imp.implantation`: "contact with the mother's
   blood only from days 10–12" → "first maternal plasma about day 9, blood
   visible as a ring at 11–12 days (fixed specimens); the hormone signal 6–12
   days after ovulation" (note 18 §4.3; note 26 §3b).
9. Highlighted moments, `imp.hatching`: add "seen only in a dish (day 5–6);
   never in the body" (note 18 §5; note 20 §10).
10. `fet.senses` "the best-evidenced bond before birth": the notes have no
    measured level of the mother's voice in the uterus; recognition is of a
    familiar sound (note 27 §4–5) — reword or source.
11. `post.self-attachment` "the undisturbed first hour": about half suckle
    within the recording, median 62 min (note 28 §5c).
12. `post.cord`: add clamping 45 s vs 180 s (one trial, note 28 §7b).
13. `birth.stage2` "descent and rotation": measured only as snapshots (note
    24 §6d).
14. "Proposed changes to the moment list": add `post.self-attachment`
    timings as sub-moments (below); add the medicated-labour and caesarean
    first-hour path with "no timings measured" (note 28 list (c)).
15. Factoid bullet on Naegele: already corrected in the text; keep "do not
    attribute the 28-day/day-14 assumption to Naegele" (note 30 §13).

**`MOMENTS.md`** (seed table; times are PF by its header)

1. Header: "superseded by note 07 §2" → by notes 18, 20, 26, 29 for days
   0–30 and notes 23, 27, 30 for the fetal period.
2. `pre.sperm-origin` "−74 d" → "−64 to −74 d" (note 12 §2).
3. `tube.morula` / `tube.blastocyst`: "arrival in the uterus" belongs to the
   morula (3–4 d post-ovulation, 8–12 cells; note 18 §3 stage 2); dish
   morula 89–94 hpi, full blastocyst 103–110 hpi (notes 20, 26).
4. `imp.hatching` "d 5–6": dish only; body unobserved (note 18 §5).
5. `imp.implantation` "d 6–12": split into attachment (≈5½–6 d estimate;
   dish ≈7 d), invasion (hormone signal 6–12 d post-ovulation, 84 % on days
   8–10), first maternal plasma (≈9 d), lacunar blood ring (11–12 d) (notes
   18, 20, 26).
6. `emb.gastrulation` "wk 3": streak at 13 d (1987) or 16–18? d (2010)
   (note 18 §3k).
7. `emb.heart` "d 21–23" → "first beats by ultrasound 20–35 d (window);
   day 22 the early edge" (note 29 §10–11).
8. `emb.neurulation` "wk 3–4" and `emb.folding` "wk 4": add the 2010 shift
   (CS8 21–25, CS10 28–30? d) (note 18 §3k).
9. `fet.movement` "wk 7–16": these are GA weeks in a PF table — first
   movement GA 7+2 = PF ~5+2; all patterns by GA 15 = PF ~13 (note 27 §2b,
   §3b).
10. `fet.senses` "wk 16–26": hearing responses from GA 19–24, near-complete
    for low tones by GA 27 (note 27 §5e) — state the convention.
11. `fet.third-trimester` "wk 27–38": add behavioural states from GA 36–38,
    no supine position from GA 22–25 (notes 14 §6, 27 §3a).
12. `birth.onset` "wk 38–40": PF 38 = GA 40; 74.1 % of spontaneous labours
    begin at GA 39+0–41+6 (note 30 §4).
13. `post.cord` "minutes": clamping 45–180 s in one trial; transfusion up to
    ~3 min (notes 28 §7b, 07 §2f).
14. `post.self-attachment` "first hour" → nine stages with medians: cry 0,
    relaxation 2, eyes open 3.5, active 8, look at mother 15.5, crawl 36,
    familiarisation 43, suckling 62, sleep 70 min (note 28 §5c).
15. Add: `imp.hcg` (hormone signal, 6–12 d post-ovulation); `emb.first-
    movement` (GA 7+2); `fet.twin-contact` (GA 9–13); `fet.quickening`
    (GA 14–22); `fet.hearing` (GA 19–27); `fet.states` (GA 36–38);
    `post.placenta` (15–30 min, textbook; already proposed); `post.first-look`
    (15.5 min).
16. `fet.egg-cells`: "before week 4 (to verify)" still unverified (note 12;
    `mined-corpus-records §1.1`).
