<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

# Vision

## The brief, as given

An interactive prenatal-journey "anatomy" atlas on the web, built on WebGPU,
from the sperm's journey to the egg until birth. It opens with a drawn penis
in a vagina releasing sperm. A timeline from sperm and egg to birth that can
be paused and jumped, with the moments that pre- and perinatal psychology
considers significant highlighted. A 3D view, zoomable to cell level at the
beginning and to structure and organ level later. The first hours pass in
minutes of screen time so each step can be watched slowly, with special care
around the meeting of sperm and egg. A register shows quotations, short
insights and citations. It renders hand-drawn, unlike a typical anatomy atlas.
Real anatomical 3D datasets and the anatomy literature inform the project's own
modelling.

The purpose: to supplement prenatal therapy and real womb-surround sessions,
primarily after Ray Castellino and Franz Renggli; to invite people to slow
down and feel into how these developmental moments may have been for them and
for their parents, to take that into therapy; and to learn how a human being
develops before birth.

## Who uses it

1. **A client between sessions**, alone at a laptop or tablet. This is the
   hardest case and the design has to be safe for it.
2. **A client and a practitioner together**, in a session or on a video call:
   the atlas as a shared picture to point at.
3. **A womb-surround group** before or after turns: a projected image of the
   moment a turn touched.
4. **Parents expecting a child**, and parents wanting to understand a child
   already born.
5. **Practitioners in training**, who need the stage map, the vocabulary and
   the sources.
6. **The curious**, who come for embryology and stay for the questions.

Decided (`DECISIONS.md`, 3): first for client and practitioner together, and
for groups; solitary use is supported and designed defensively. Someone who
is pregnant while using the piece is not specifically covered; no separate
path or screen is designed for that case (`DECISIONS.md`, "after the outside
review", 4).

## What the reading changed about the brief

Four findings from the survey bear on the brief itself. They are stated here
and developed in the other documents.

**1. The tool's place is before and after the work, not instead of it.**
Castellino's own teaching is explicit that this material is activating, that
the method is a social one, and that it needs people: "Self-regulation does
not mean I go off and do it by myself." His 2020 classes also state a rule
against reliving, and his orientation practice says "Do not imagine anything.
See what you see." (notes 08, §5). The brief's "feel into how these moments
may have been for them" sits close to what he warns against doing alone. The
reconciliation proposed here: the atlas shows the journey as something to
*look at* — third person, present eyes, with the undisturbed sequence first —
and leaves the first-person exploration to the session. This was put to the project owner and decided
for watching; see `DECISIONS.md`, 2.

**2. The celebrated opening scene is partly not what happens.** The egg
turning under a crowd of dancing sperm is an observation from laboratory
dishes, popularised by the 1983 film *The Miracle of Life*. In the body few
sperm arrive, the cloud of cells around the egg probably prevents such
spinning, and what has been seen in living animals is slower and stranger: the
whole egg-and-cloud circling in the tube, carried by the mother's body, before
any sperm is there (notes 07). Van der Wal's hours-long standing "attraction
complex" is not supported; his reading of the meeting as mutual rather than as
penetration largely is. The scene can be more truthful and no less beautiful —
see `TIMELINE.md`.

**3. The literature already has the shape the register needs.** Every source
in the lineage, read carefully, pairs the wound with a resource: Emerson and
the Linns' "hurts and gifts", Castellino's "Blueprint first", Renggli's
correction of his own "one-sided picture", Menzam-Sills's pauses. The register
entry is a triple — *what happens / what it can mean / what helps* — and the
third line is never empty.

**4. The sources do not stand equally, and several contain passages that would
hurt the people this is for.** No claim linking a specific prenatal event to a
specific adult pattern rests on cited evidence; the field's own handbook says
so. Some sources blame mothers, call ICSI a rape at the cellular level, read
cot death as a child's wish, or derive homosexuality from birth trauma. The
earlier prototypes learned that a disclaimer in the text does not undo what the
image asserts. Standing has to be visible in how a thing is drawn.

## Principles

Drawn from the sources; each is traceable in the reading notes.

- **Welcome first.** Every moment opens with welcome and with the undisturbed
  sequence — what the lineage calls the blueprint. Nothing is introduced by its
  injury.
- **The wound never without the resource.** What helps is shown with the same
  weight as what can go wrong.
- **Say it once, then do not be shy.** One dialog before the journey says
  that it may bring up difficult emotions, that it is ideally not made alone,
  and what it contains; "not now" is an equal answer there. After that the
  hard parts — loss and risk figures, interventions — are shown plainly at
  their stage, without a question before each (decided 2026-12-03).
- **Pause.** One control, always visible, that stops everything and does not
  resume by itself.
- **Slow, and not too slow.** The default tempo is slow enough that nothing
  happening is tolerable. But Castellino's colleagues name a failure of going
  too slow — collapse — so the piece does not lull: no trance loops, and
  a resting view that never freezes.
- **Present eyes.** The viewer watches from today, at their present age. The
  atlas does not regress anyone, does not address the viewer as the embryo by
  default, and does not ask them to imagine.
- **No blame.** "It has never occurred to me that prenatal or birth trauma is
  the fault of parents" (Menzam-Sills). "C-section is a perfectly good way to
  be born" (Castellino). Every intervention may have saved a life.
- **Two voices, kept apart.** What the picture shows is biology, drawn with
  care. What the lineages read into it stands beside the picture, in the
  register, with its author and its standing.
- **Positions, not a doctrine.** Where sources contradict each other — womb as
  paradise or as first injury; when the soul arrives; whether catharsis helps —
  the register shows the positions side by side.
- **The line shows the standing.** In a piece rendered to look hand-drawn
  (nobody draws, `DECISIONS.md` 8) the kind of line — a set of procedural line
  styles — can say what kind of claim this is: measured, inferred, reported, a
  lineage's reading, our own invention.
- **The whole child.** The placenta, the sac, the membranes and the cord are
  part of the child; every chapter from implantation to birth shows what they
  are doing, and birth includes their end (`DECISIONS.md`, 2026-11-30, "the
  child includes its periphery").
- **The hand does something.** Interactivity is what makes the piece unique;
  a film or a document is not its first product (`DECISIONS.md`, "after the
  outside review", 1).
- **Nothing leaves the device.** Whatever a user notes stays local. No
  accounts, no tracking, no sharing prompts.
- **It points to people.** It says how to find a practitioner and does not
  present itself as a layer of support.

## What it is not

- Not a therapy, a regression tool, a guided-imagery programme or a diagnostic.
- Not a medical reference; not advice on pregnancy, birth or fertility
  treatment.
- Not an argument about when life or personhood begins. Both Blechschmidt and
  van der Wal are used in that argument; the atlas cites them and adopts
  neither position.
- Not a typical anatomy atlas: no glossy volume rendering, no labels on
  everything, no exhaustiveness.

## What success would look like

A practitioner can say to a client "look at implantation before we meet" and
trust that the client arrives curious and steady rather than flooded. A parent
can watch the first hour after birth and find words for what they want. A
student can check where a claim comes from and how well it stands. Someone who
was born by caesarean, or conceived by IVF, or lost a twin, or was not wanted,
finds their own path through the piece without being told what they missed.
