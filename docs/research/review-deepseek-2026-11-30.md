<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Outside review by DeepSeek, 2026-11-30

Requested by the project owner: a fresh perspective with out-of-the-box ideas,
realistic for a one-person, AI-assisted AGPL project without experts or paid
staff. Model `deepseek-flash` (DeepSeek V4.1 Flash), effort "high", one call;
it was given ten planning documents and eight research notes in full
(211,218 tokens) and the brief reproduced at the end. The text between the
rules is the model's answer, unedited. It is an opinion, not a finding: its
references to project documents were spot-checked (see "Checks" below), its
statements about the world were not.

---

## 1. First impression, in ten sentences

1. This is a research corpus with an atlas attached: the reading is the substance, the interactive piece is the hoped-for delivery vehicle, and the gap between the two is where the whole project currently lives.
2. The strongest thing is not the hand-drawn look or the timeline — it is the epistemic apparatus, and above all the decision in `DECISIONS.md` 4 to show "what was filmed" as a separate object from "what happens in the body".
3. That decision turns the famous rotating egg into a *reveal* rather than a correction, and it is the project's real asset: one sentence long, true, surprising, and — as far as the survey in `play-precedents.md` §B can tell — unoccupied by anyone making this for adults.
4. The second strongest thing is the discipline of the two fact sheets: setting on every number, "in a dish" written on screen, the ten questions in `first-chapter-scene-sheet.md` §6.
5. What worries me most is the ratio: fifteen planning documents and roughly thirty-three corpus notes against zero running code, with two prior prototypes that died in the *same documented way* — engine built, page never properly looked at (`mined-presentation-and-play.md` §2.6, M14, M18).
6. What worries me second is that the first chapter as scoped is 27 minutes of screen time, fourteen beats, two clocks, five line styles, two languages, a session mode, forty declared inventions and twenty-three contradictions to draw around; that is not a first chapter, it is a career.
7. What worries me third is that nowhere in these documents is there a record of one person meeting one artefact; every design decision — including every safety decision — is being made for an imagined user.
8. The safety architecture is careful, and in places derives a rule from literature that says the rule does not work; the documents notice this and keep it anyway, which I think is right, but it shows the section is built from what the lineage teaches rather than from what happens when someone opens the thing.
9. "The hand shows the standing" (`IDEAS.md` §5) is in unresolved conflict with the atlas's hardest-won finding — recorded in `mined-presentation-and-play.md` §4.2 and `prior-work-and-models.md` M1/A11 — that readers take image-level coding of epistemic status as an assertion of precision; both cannot be right, and the storyboard half-knows it.
10. My judgement: the material is strong enough to justify a much smaller, faster and stranger first thing than the one planned, and the plan's own history is the best evidence for that.

## 2. Where it is over-built, over-researched or over-constrained

**Cut.**

- **The two-language requirement.** Decision 11 doubles every string, every register entry, every safety screen — and doubles the hardest thing in the project, which is tone. Käppeli's non-blaming German is cited in `INFORMATION-NEEDS.md` §1 as the best source for exactly the wording you need; you are proposing to produce that wording in two languages, alone. Pick the one you actually write in. I am challenging decision 11.
- **The five line styles** (`first-chapter-storyboard-options.md` §3, "The hands"). Five is a taxonomy for a design document, not something a viewer can read. Two — ink and not-ink — is already at the edge of legibility. See §3 below for why the whole idea needs rethinking, not just reducing.
- **The first chapter's scope.** From fourteen beats to one to three. Decision 9 says "one chapter to a finished standard"; the chapter as written is a series.
- **Session mode as a designed mode.** It is the same piece with fewer controls and a bigger picture. Make it a later CSS-level difference, not a parallel design.
- **Permalinks** (decision 13) until there is something worth linking to.
- **The paths system** beyond IVF/ICSI. Chapter 1 is the only place where the paths differ structurally (`first-chapter-storyboard-options.md` §5a); everything else is a content promise you cannot keep for years.
- **The opening scene, from the critical path.** Not the scene itself — its *position*. If it is not in the first release, the lawyer, the host-policy question, the age question and the link-preview problem all leave the critical path at once (`SAFETY-AND-ETHICS.md` §7; `technology-and-precedents.md` §7.5).
- **The name, from the critical path.** Use a neutral working title in public and "Womb Surround" internally. Then `OPEN-QUESTIONS.md` 1 stops having a deadline, and you are not blocked on a courtesy call before you can publish anything.

**Merge.**

- "Stories retired" (storyboard thread 4), "what was filmed" (decision 4) and the register's "myths and corrections" (`IDEAS.md` §7) are three names for one object. Make it one: *the corrections*.
- The two clocks at the egg, the ring in the corner and the real-duration counter are one control with a stated ratio, not four things. `OPEN-QUESTIONS.md` 8 is a design question masquerading as a technical one.
- Experiments E0–E7 collapse to two given no practitioner time: *look at it* (E0/E2) and *run it on the device* (E1). E3–E5 are answers to questions the first release does not ask.

**Postpone.**

- Every dataset and licence decision in `prior-work-and-models.md` §4 and `datasets-added-2026-11-29.md`. Nothing exists before day 15 and the first chapter is entirely authored; the inventory is irrelevant to the first thing you publish.
- The birth and first-hour chapters (`TIMELINE.md` 12–13). The corpus itself says the evidence is thinnest exactly where the journey declares it ends — no open film of the first hour, no labour sequence, snapshots only.
- The glossary, the layer-switching register, history marks. All good; all later.

**Treated as necessary that is not.**

- *A reproductive biologist's sign-off before anything is shown* (`SAFETY-AND-ETHICS.md` §7, `MEDICAL-RESEARCH-PLAN.md` §8 step 6). Substitute in §4 below.
- *A lawyer for the opening scene.* Substitute: don't show it in v1.
- *Clearing the name before going public.* Substitute: don't use the name in public.
- *A five-pair study plus a group plus solitary viewers* (`play-precedents.md` §H). Substitute in §4, idea 11.
- *WebGPU.* Substitute: 2D, or three.js. See §6.
- *The "reviewed by two or three practitioners" step inside E0.* As written it is unavailable; `TECHNOLOGY.md` §5 lists it as a condition of the experiment.

## 3. Where it is under-thought

**Order versus freedom.** The safety rules require a fixed sequence — blueprint first, difficulty opt-in, thresholds. The interaction model requires free movement — a map, a scrubbable timeline, permalinks, "jump to a moment" (`IDEAS.md` §3, §10). Nothing in the documents says which wins when they conflict. A practitioner sending a client a deep link to implantation has just bypassed "welcome first" and "the undisturbed sequence first". That is a real unexamined conflict, not a detail.

**The most likely outcome is not harm; it is indifference.** The documents worry about flooding, about trance, about collapse (`VISION.md`, "Slow, and not too slow"). The far likelier outcome for a curious adult is: mild interest, then the tab closes. Nothing in the safety apparatus, and nothing in the success criteria, addresses the ordinary failure of being boring.

**The words, not the picture.** Every safety rule is about the image. But the activating material in this field lives in the register — the imprint claims, "wantedness, belonging", the themes assigned to moments in `TIMELINE.md`. Text is more activating than a drawing of a blastocyst for most people, and the register is where the unsupported claims are. The apparatus is aimed at the wrong layer.

**Current pregnancy is not a path.** The history marks cover caesarean, IVF, early birth, twin, adopted (`DECISIONS.md` 13). The first screen names "anyone pregnant after a loss" (`SAFETY-AND-ETHICS.md` §3). Nothing addresses watching the birth chapter while thirty-eight weeks pregnant, which is the single highest-risk ordinary state for this content and the one you cannot detect and must not ask about.

**The corpus may be wider than it is deep.** Fifty papers in a day, notes written the same day, "a delegated reading" in `play-precedents.md` §C, abstract-only values flagged but used. The standing words mitigate this; they do not remove it. The specific risk of AI-assisted reading is a fact sheet that is internally consistent, confident and subtly wrong, with nobody able to check it. This is written down nowhere and it should be, in the same place as M14.

**The maker's own sustainability.** Two prototypes died inside a week of each other. There is no cadence, no reward, no deadline, no collaborator, no money, and a project designed to take years under a self-imposed epistemic burden. `VISION.md` describes what success looks like for users; nothing describes what a good week looks like for you.

**The practitioner's side.** `SAFETY-AND-ETHICS.md` §2 says the atlas "points to people" and never presents itself as support. But a practitioner who sends a client to it has no page telling them what to do when the client comes back activated. `VISION.md`'s success criterion ("arrives curious and steady") is a wish with no procedure attached for when it fails.

**AGPL is asserted, not argued.** Nowhere in these documents is there a reason for AGPL rather than, say, AGPL for code plus CC BY-SA for text. The most likely real use — a practitioner embedding a chapter in a paid training — is the one that licence friction makes awkward. I am challenging the licence decision, which the documents do not actually record as a decision. I am not a lawyer and I am not certain of the practical effect; it is worth one hour of reading the licence rather than none.

**The image-level coding contradiction** (IDEAS §5 vs the atlas's M1/A11). The storyboard's question 5 notices the symptom — "does measured-in-a-dish share the ink?" — and does not notice the disease.

## 4. Fifteen out-of-the-box ideas

Each: what it is, why it matters, how in days, what could go wrong, and where it sits against the safety rules.

### 1. Ship a film before you ship an app

**The idea.** The first published artefact is a three-to-five-minute rendered film of one moment — the egg and its cloud, carried — with chapter markers and no narration. Interactive comes second.
**Why it matters.** It removes the entire interaction, performance, device and language-of-the-interface risk from release one; it works on any device, through any video call, in any group; the look can be rendered offline at full quality with no tablet budget; and the "pre-rendered film fallback" is already named as a good idea in `TECHNOLOGY.md` §1 — you are just promoting the fallback to first product.
**In days.** A canvas animation rendered frame by frame headlessly, or a screen recording of a simple canvas at full size. Days, not weeks. AI will write the recording harness.
**Could go wrong.** A film has no pause-as-safety and no "nothing resumes by itself"; a video player autoplays and loops. It also has no answer to "gamified", which is the owner's brief.
**Safety.** Needs a change: no autoplay, a visible pause, and a non-looping end that rests.

### 2. Publish the fact sheet as the first object

**The idea.** Release `first-chapter-scene-sheet.md` — cleaned, illustrated with a handful of stills, in plain language — as the first public thing. The picture becomes the illustration of the map, not the map of the picture.
**Why it matters.** The atlas's own reviewers said the corpus was the contribution and the renderer was a demonstration working against it (`mined-presentation-and-play.md` §4.2). It is publishable almost now, it serves the students' audience in `VISION.md` directly, it is the artefact you can put in front of a biologist, and it makes the epistemic apparatus the product rather than the excuse.
**In days.** The content exists. A static page, a print stylesheet, one deposit to Zenodo for a citable DOI. Days to a fortnight.
**Could go wrong.** It is not what was asked for and it will feel like a retreat; the temptation is to keep polishing it forever, which is the same trap in a new costume.
**Safety.** Meets. It is the least activating possible form of the same content.

### 3. 2D before 3D

**The idea.** The first release is a 2D canvas drawing that moves — no camera, no 3D, no zoom except two fixed rungs.
**Why it matters.** A drawn thing is 2D; most of the shower-door problem in `TECHNOLOGY.md` §3 only exists because the drawing is stuck to a 3D object. 2D runs everywhere, is debuggable by a non-programmer with AI, and matches the look you actually want.
**In days.** Days per scene.
**Could go wrong.** You lose the zoomable atlas and the later anatomy chapters; you may have to rebuild in 3D and redo the look.
**Safety.** Meets — and it makes the "plain view" trivially available.

### 4. Your hand as texture, not as illustrator

**The idea.** Scan or photograph a page of your own pencil scribbles, brush marks, washes and a sheet of real paper. Use them as the stroke, grain and edge library. The *forms* stay procedural; the *marks* are yours.
**Why it matters.** `TECHNOLOGY.md` §3's risk is "a shader imitating watercolour looks like a shader imitating watercolour unless someone who paints directs it". You are the someone, and you do not have to draw a single anatomical structure to give the renderer your hand. This is compatible with decision 8 ("nobody draws") read literally.
**In days.** An afternoon with a phone camera and a scanner, then a few days of compositing.
**Could go wrong.** It can read as a filter over a render — which it is. The shower-door problem gets worse because real marks have real scale.
**Safety.** Meets.

### 5. "Find the differences": the dish versus the body

**The idea.** A two-panel still — the 1983 dish, with the crowd and the spinning egg, beside the body's version — with six or seven hotspots. Tap a difference and you get one line of what it is and how we know. No timeline, no 3D, no state.
**Why it matters.** It turns the project's single best piece of content (decision 4, `first-chapter-scene-sheet.md` §5 item 4) into its most game-like, most shareable, cheapest artefact, and it is the closest thing to a "gamified" object that does not collide with the no-score rule.
**In days.** Two stills and an SVG with hotspots. Days.
**Could go wrong.** It makes a quiz of a moment some people find hard; and for someone conceived by IVF the dish is not "wrong", it is theirs, so the framing must not be "spot the error".
**Safety.** Meets if the framing is "two pictures, both real, in different places" — needs a change from "find the mistakes".

### 6. The drawn-alive still

**The idea.** One page. A single drawing of one moment. Nothing moves except the line's boil, the paper grain, and one slow pulse at a rate tied to a breath. No camera, no zoom, no scrubber.
**Why it matters.** It is the cheapest possible answer to "is a drawing that is alive enough?" — the question the whole look rests on — and it sidesteps every technical risk at once. If it is not enough, no amount of engine will fix it, and you learn that in a week.
**In days.** Days.
**Could go wrong.** It may be genuinely too little to hold anyone, which is useful to know but bruising.
**Safety.** Meets.

### 7. The practitioner's cards

**The idea.** A folded A4 sheet or a small deck: one card per moment, each with a still, one line of biology, one line of the lineage, one line of what helps. Held in the hand during a session. No screen.
**Why it matters.** The lineage is explicit that the method is social (`VISION.md`, finding 1). A card in the practitioner's hand is closer to the method than a tablet on the table, it is the cheapest artefact imaginable, it produces the content the app later renders, and it can be tested this week.
**In days.** A design file and a copy shop. Days.
**Could go wrong.** It contradicts decision 13 ("no printable set of plates") — I am challenging that decision; a card is not a plate. It also cannot be handed out without the name and copyright questions, which is an argument for the neutral title.
**Safety.** Meets, and it is the version that cannot flood anyone.

### 8. The read-aloud script, not the client app

**The idea.** The deliverable is a short script a practitioner reads aloud while the picture is on screen — announcement, pause, return — written in the lineage's own pacing (`IDEAS.md` §8, the nine guided stretches).
**Why it matters.** It puts the voice where the method says the voice belongs, keeps the piece out of the client's hands when alone, and is the least dangerous possible use of the same content. It is also the fastest way to find out whether the pacing works: you can read it to a colleague tomorrow.
**In days.** An afternoon to write, a week to test with one practitioner.
**Could go wrong.** Practitioners may not want a script; it may read as prescriptive, which is the opposite of the training's ethos.
**Safety.** Meets — and it resolves the "solitary client" problem by making the default use social.

### 9. The corrections log, as the community surface

**The idea.** A public, citable log of "what we believed and then found otherwise" — one entry per correction, with the locator, the old claim and the new one — deposited to Zenodo with a DOI and fed by a plain issue template. Anyone can file a correction; nobody needs to touch code.
**Why it matters.** `IDEAS.md` §7 already likes "the corrections we had to make"; making it the *contribution surface* gives a stranger something to do that plays to your strength, and it is the one form of open contribution an AGPL project of this kind can actually sustain. It also turns the corpus into a citable object, which is what a specialist will respond to.
**In days.** A GitHub issue template, a static page, one deposit. Days.
**Could go wrong.** Nobody files anything; and a public corrections log invites the field's arguments into your inbox.
**Safety.** Meets.

### 10. AI as adversarial reader, then one email

**The idea.** Take the ten questions in `first-chapter-scene-sheet.md` §6. For each, run an AI instructed to answer *only* from the abstracts already cited in the corpus, and to say "not answerable from the material held" otherwise. What survives is an email of three questions to one author, not ten to a stranger.
**Why it matters.** It converts "we need a specialist" into "here are the three things no published abstract answers, could you point me at something" — which is a request an academic can answer in two minutes. `MEDICAL-RESEARCH-PLAN.md` §8 already plans to write to two labs; this makes that email short enough to get a reply.
**In days.** An afternoon of prompts; then weeks of waiting, which is fine.
**Could go wrong.** The AI will confidently answer some questions from memory rather than from the material. You have to check every answer against a locator, which is exactly the discipline the corpus already enforces.
**Safety.** Meets — it strengthens the fact base rather than adding a human gate.

### 11. The borrowed session

**The idea.** One practitioner you already know, one real session, whatever exists on the screen, and one sentence from them afterwards. No protocol, no consent form beyond their own, no recording, no data.
**Why it matters.** It is the cheapest realistic substitute for `play-precedents.md` §H's five pairs plus a group plus solitary viewers, and it is the thing whose absence killed both prior prototypes. You are an osteopath; you have colleagues; this is a phone call and a coffee.
**In days.** An afternoon, repeated after every increment.
**Could go wrong.** One person's reaction is not evidence; you will over-read it. Take the sentence, not the theory.
**Safety.** Meets, provided the client knows a colleague is looking at a picture, which is the practitioner's ordinary consent, not yours.

### 12. The waiting-room loop

**The idea.** One iPad in a practitioner's waiting room, unattended, showing only the resting view — the egg in its cloud, carried — on a loop, with nothing to touch and nothing to enter.
**Why it matters.** It is where the audience already is, it needs no distribution, it is a real use of the resting view that `IDEAS.md` §8 calls the island, and it tests whether a drawn thing is bearable in a room for ten minutes.
**In days.** A day.
**Could go wrong.** It becomes wallpaper; and unattended content in a therapy waiting room is a content decision the practitioner is making, not you.
**Safety.** Meets if it is only the resting view and never a chapter.

### 13. The hole in the paper

**The idea.** Where nobody has seen the thing, the drawing does not fade or change line style — it stops, and the paper shows. You can drag the drawing aside, like lifting a corner, and underneath is the blank paper with the source note printed on it.
**Why it matters.** It is a physical, memorable metaphor for epistemic status that does not depend on a viewer decoding five line styles, and it is cheap: two layers and a mask.
**In days.** Days.
**Could go wrong.** A hole in a womb image is its own kind of disturbing, and dragging the drawing aside may read as defacing it.
**Safety.** Needs a change: the reveal should be a hold, not a drag, and the hole should be offered, never discovered by accident.

### 14. The womb is not a drum

**The idea.** The sound layer's first strand is not the heartbeat. It is what was actually measured: the mother's voice and her bowel sounds, above a low rumble — the finding recorded in `OPEN-QUESTIONS.md` 14 (no heartbeat audible in eight of ten women in one source). Sixty seconds, built by convolving ordinary recordings with an openly licensed intrauterine impulse response (the one named in `technology-and-precedents.md` §6.1).
**Why it matters.** It is more honest, it is more surprising, and it retires a cliché the way the egg scene retires the dance. Nobody expects the womb to sound like a digestive system and a voice, and it happens to be what the sources say.
**In days.** A free convolution tool, one afternoon, plus the licensing check.
**Could go wrong.** It may be unlistenable; low frequencies do not reproduce on laptop speakers (the survey says so).
**Safety.** Needs a change to decision 10, which names the heartbeat as the first strand. I am challenging that ordering, not the strand.

### 15. The printed scale strip

**The idea.** A physical strip — a bookmark — printed with the sizes: grain of sand, hair's width, poppy seed, fingernail, hand. The viewer keeps it beside the screen.
**Why it matters.** It solves the scale problem off-screen, where it belongs, needs no code, and is a keepsake — which for a piece about being carried is not a trivial thing. It also partly answers `play-precedents.md` §B5's finding that people love a known-size comparison and read it as *their* baby: a strip is clearly general.
**In days.** An afternoon.
**Could go wrong.** It is another printable object, against decision 13, and it can look like merchandise.
**Safety.** Meets.

## 5. The smallest first release worth publishing

**What it is.** One page. One moment: *the egg in its cloud, carried by the tube* (`TIMELINE.md` chapter 3). A drawn egg, a cloud, a slow lap, two buttons for closer and further, one pause, one hold-to-see-standing. Underneath, the fact sheet for that single beat: every figure with its setting and its standing, and the two or three things nobody has seen, said plainly. One language. Neutral working title. AGPL for the code, the text under whatever licence you settle on. Published at one URL, announced once, in one place where the lineage's practitioners actually are.

**Deliberately absent.** Sperm. The parents. The meeting, the fusion, the first day. The timeline, the chapters, the map. Two clocks. Sound. The second language. Session mode. History marks. Permalinks. The register as a switchable layer. Every dataset. The name. The opening scene.

**Why this one.** It is the only beat where the body's version is genuinely beautiful and genuinely unobserved; it exercises the look, the standing apparatus, the honesty-about-blanks and the resting view in one go; it depends on none of the 3D data; and it is the picture a practitioner can be shown without explanation.

**Seven steps, each with the assumption it tests.**

1. **Draw it once, badly, on paper, in an afternoon.** Not for publication — for your own eye. *Tests: whether you can tell, by looking, that a drawn cell is alive. If you cannot, no shader will tell you.* (This is a challenge to decision 8 read strictly: nobody draws *for the product*; you may still hold a pencil to find the look.)
2. **Build a still page with that drawing, nothing moving.** Show it to one practitioner in one conversation. *Tests: whether the drawing is legible to someone who is not you.*
3. **Add one movement: the lap.** Watch it yourself for ten uninterrupted minutes. *Tests: whether slow motion reads as alive rather than as broken or as a screensaver.*
4. **Add the two rungs and the pause.** Take it to the same practitioner, in a real conversation, not a demo. *Tests: whether changing scale destroys the drawing — the shower-door problem at its smallest.*
5. **Write the fact sheet for that one beat and put it under the picture.** *Tests: whether the honesty apparatus reads as clarity to a non-specialist, or as hedging.*
6. **Publish, under a neutral title, with the invented-things list and the licence.** Announce it once. *Tests: whether anyone cares. This is the largest unknown in the project and the only one that cannot be resolved without publishing.*
7. **Only then choose the second beat**, from what the first one taught you. *Tests: whether the project has a shape as a series of moments or only as a timeline — which changes everything downstream.*

## 6. Three things I would do differently, three I would defend

**Differently.**

1. **Choose the stack for AI legibility, not for rendering control.** `TECHNOLOGY.md` §2 leans to S3 (raw WebGPU) because the look lives in a custom final pass. But for a non-programmer working with AI, the deciding factor is which stack the assistant knows well enough to debug its own output in. That is three.js or plain 2D canvas, by a wide margin, and probably 2D for the first release. The documents do not consider this at all, and it is the decision most likely to decide whether there is ever a second release.
2. **Publish the fact sheet first** (idea 2). It is the one object that is nearly finished, that serves an audience in `VISION.md` without any of the risk, and that the atlas's own reviewers said was the contribution. It also converts your "we need a specialist" problem into a document a specialist can respond to.
3. **Take the name and the opening scene off the critical path.** Neutral title in public, opening scene in v2. Both pending questions in `OPEN-QUESTIONS.md` (1) and `SAFETY-AND-ETHICS.md` §7 then stop blocking publication, and nothing in the first release needs either.

**Defend.**

1. **"Nobody draws" (decision 8).** Critics will say the look will fail without an illustrator, and they may be right about the ceiling. But the alternative you do not have is an illustrator; and an authored-plate approach makes every content change a re-commission, which for a project that revises its facts weekly is fatal. A procedural look that is merely good-enough is the only look you can iterate. (The texture idea in §4 is how you get your own hand into it without commissioning anyone.)
2. **No points, streaks, levels or completion.** You have the evidence in `play-precedents.md` §C, but you do not need it: a therapeutic-adjacent tool for adults with a streak is a different product with a different duty of care. Defend it as a boundary, not as an empirical finding.
3. **Witness, third person, present eyes (decision 2).** Critics — including people in the lineage — will call it cold and say it dodges the point. Defend it on the hardest case the documents themselves identify: the solitary client. Second person is the one design choice that can actually hurt someone alone, and the whole safety architecture exists because that case cannot be excluded.

## 7. Questions I would ask before anything else

1. Have you watched one person use any of this, in the room, since the atlas? What did they do that you did not expect?
2. Who is the one practitioner, by name, who will put something of this in front of a client in the next three months?
3. If you could keep only one moment from the whole journey, which is it?
4. What would you be willing to publish at twenty per cent of the thing in your head, if it could go out in six weeks?
5. Which language do you actually write in — the one where the tone comes easily?
6. What made you stop the atlas and the game, specifically, on the day you stopped? What is different now?
7. If no procedural rendering ever convinces you, is a plain drawn 2D piece acceptable, or is the 3D non-negotiable?
8. Is the therapeutic value in the picture, the words or the pacing? If you had to give up two, which survives?

---

## Checks (by the session that requested the review)

References the review makes to project documents, spot-checked:

- the labels M14, M18, M1 and A11 exist (`prior-work-and-models.md` §2;
  `mined-presentation-and-play.md` §1.2, §4.2);
- the openly licensed intrauterine impulse response is named in
  `technology-and-precedents.md` §6.2 (the review says §6.1);
- "no printable set of plates" is decision 13; the heartbeat as first sound
  strand is decision 10; the sound question is `OPEN-QUESTIONS.md` 14;
- "27 minutes of screen time" is the scene sheet's working split for
  chapters 1–5; "forty declared inventions" and "twenty-three
  contradictions" match the sheet's §4 and §5 in order of magnitude (39
  numbered items; 23 items).

Not checked or not supported by the documents:

- "two prototypes died inside a week of each other" — the documents give the
  dates of the reviews and of the owner's verdict on the game, not this;
- "fifty papers in a day" is accurate for 2026-11-29 (notes 22–28) and is
  the review's inference about depth, not a measured error rate;
- the AGPL passage is the reviewer's opinion; the licence was the owner's
  choice before this project's documents begin.

What the review did not take up, although it was in the material: the
decision that placenta, sac, membranes and cord are part of the child; the
due-date factoid; the laboratory path beyond one remark. Three of its ideas
lean on a practitioner colleague (11, 12, and step 2 and 4 of its release
plan), which stretches the stated constraint "no additional experts" — it
treats a colleague's hour as available.

## The brief as sent

> Below are the complete planning documents of a project with the working
> title "Womb Surround" … Please review it with a fresh perspective and give
> out-of-the-box ideas on how to improve the project. Hard reality of the
> project — every suggestion must fit it: one person, an osteopath and
> designer, not a professional programmer; built by "vibe coding" with AI
> coding assistants; no additional experts, no paid staff, no illustrator,
> no budget to speak of; free software under AGPL, open data where licences
> allow; AI help is plentiful, human specialist time is not available …
> decisions already taken are listed in DECISIONS.md; you may challenge them,
> but say clearly that you are doing so and why.

It then asked for: a first impression; what is over-built; what is
under-thought; at least twelve ideas not already in the documents, each with
feasibility, risk and fit with the safety rules; the smallest first release
with a sequence of steps; three things to do differently and three to
defend; and questions for the owner. It forbade invented sources.

## The owner's response, 2026-11-30

Recorded in `../DECISIONS.md`, "after the outside review": interactivity is
what makes the piece unique, so no film or document as first product; the
proposals are accepted except dropping the intercourse scene, which stays;
a pregnant user is not specifically covered, and that is fine; the womb is
"not a drum" but also not isolated — contact from outside belongs in the
journey.

Corrected by the owner the same day: no scanned marks, English first, no
printed material, the natural course first with IVF secondary, and no
smaller first release — the first chapter stays as already proposed. The
table of outcomes is in `../DECISIONS.md`.

Later the same day the owner also discarded "flat drawing first" and "the
hole in the paper".
