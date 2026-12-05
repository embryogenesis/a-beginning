// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The layer of forces (experimental, branch blechschmidt-forces): the arrows of Erich Blechschmidt's growth movements, one entry per arrow
// that is placed on a drawing. Everything here comes from corpus note 45 (womb-surround-corpus/notes/45-blechschmidt-fluid-movements-and-
// metabolic-fields.md): the direction and the kind from its arrow table (section 3), the grade of the placement from its section 4, the
// standing from its section 5, his words copied letter for letter from the note, which copied them from the extracts of his books.
//
// Fields
//   id        force.A25 (the note's block); a second placement of the same block gets a suffix (force.A25.c10)
//   arrow     the note's block, A01 .. A51
//   scene     c6 | c7 | c8 | c10
//   view      rung ids of the scene on which it shows (the view it belongs to)
//   range     [from, to] in the scene's own time unit (unit): the arrow shows between them and fades outside, by stage, never by clock
//             (c10 counts a stage from its own start to just before the next one: stage 13 is 13 to 13.99; c8's mark rests on a stage at its whole number)
//   unit      'hour' (c6, hours after the injection) | 'day' (c7) | 'stage' (c8, c10: Carnegie stage)
//   ramp      how far outside the range it fades, in the same unit
//   kind      FLOW | FP | GP | PULL | RES | BEND (the note's kinds; a placement may draw more than one kind: see the scene's forces())
//   name      at most six words
//   says      what he says happens, as his reading
//   attested  figure (shown in his figure of this stage and view) | words (described in words, no arrow in a figure of that stage and view)
//             | transferred (placed by us from a neighbouring stage or view)        as note 45 section 4 grades the placement
//   words     his words, verbatim, at most two sentences (strings copied from the note)
//   today     where present-day embryology stands, only where note 45 section 5 gives it for this arrow
//   source    book, chapter, his figure, extract line, note 45 block

const B1 = 'Blechschmidt, The Beginnings of Human Life (1977)';
const B2 = 'Blechschmidt and Gasser, Biokinetics and Biodynamics of Human Differentiation (1978)';
const B3 = 'Blechschmidt, The Ontogenetic Basis of Human Anatomy';

export const FORCES = [
  // ------------------------------------------------------------------------------------------------------------- c6
  { id: 'force.A01', arrow: 'A01', scene: 'c6', view: ['dish', 'inside'], range: [20, 27], unit: 'hour', ramp: 2, kind: 'FLOW',
    name: 'The circuit inside the one cell',
    says: 'Blechschmidt reads a closed circuit inside the one-cell egg: matter moves from the cell’s outer skin toward the nucleus and, changed there, back to the skin.',
    attested: 'figure',
    words: ['This circuit represents a rearrangement of submicroscopic molecules which migrate from the limiting membrane towards the nucleus and after having been chemically changed, return to the membrane.'],
    source: `${B2}, ch. 1, his Fig. 1-1, extract line 229; corpus note 45 A01` },
  { id: 'force.A03', arrow: 'A03', scene: 'c6', view: ['dish', 'inside'], range: [27, 38.3], unit: 'hour', ramp: 2, kind: 'GP',
    name: 'Two cells press on each other',
    says: 'He reads the two cells as clinging together and pressing on each other, a pressure that comes from the movements of matter inside them.',
    attested: 'figure',
    words: ['The arrowheads represent the reciprocal pressure of the cells to each other which results from metabolic movements.'],
    today: 'That cells of the early embryo stick together is standard; his reading of it as suction is not tested.',
    source: `${B2}, ch. 1, his Fig. 1-2, extract line 231; corpus note 45 A03` },
  { id: 'force.A04', arrow: 'A04', scene: 'c6', view: ['dish', 'inside'], range: [101.7, 120], unit: 'hour', ramp: 2, kind: 'FP',
    name: 'Fluid collects and presses outward',
    says: 'He reads fluid released from the cells as gathering in the middle, off to one side, and pressing outward on the cells of the thin side.',
    attested: 'figure',
    words: ['This causes an eccentric cavity to form in the ovum rather than a central symmetrical one.'],
    today: 'The cavity of the blastocyst and its thick and thin sides are standard; his account of the pressure is not tested.',
    source: `${B2}, ch. 2, his Fig. 2-1, extract line 249 (text at line 251); corpus note 45 A04` },

  // ------------------------------------------------------------------------------------------------------------- c7
  { id: 'force.A07', arrow: 'A07', scene: 'c7', view: ['child', 'door'], range: [7, 9.4], unit: 'day', ramp: 0.4, kind: 'FLOW',
    name: 'Lining substance flows into the egg',
    says: 'Blechschmidt reads the cells of the lining at the contact as breaking down, and their substance as flowing into the thick outer wall of the egg as its food.',
    attested: 'figure',
    words: ['The substances released thereby serve as nourishment for the ovum (exotrophe).'],
    today: 'Implantation itself is standard; his account of the mother’s cells being destroyed rests on clinical experience that he does not cite.',
    source: `${B1}, ch. 3, extract line 291; his Fig. 2-4 in ${B2}, line 265; corpus note 45 A07` },
  { id: 'force.A08', arrow: 'A08', scene: 'c7', view: ['disc'], range: [7, 8.6], unit: 'day', ramp: 0.4, kind: 'RES',
    name: 'The amnion holds the disc back',
    says: 'He reads the first amnion as holding back the growth of the disc, so that the disc bulges the other way, toward the yolk-sac side.',
    attested: 'figure',
    words: ['Because of the growth resistance of the amnion, the ectoderm and adjacent thin endoderm protrude convexly in the direction of least resistance, toward the blastocoel.'],
    source: `${B2}, ch. 2, his Fig. 2-3, extract line 263 (text at line 283); corpus note 45 A08` },
  { id: 'force.A09', arrow: 'A09', scene: 'c7', view: ['disc'], range: [7.4, 9], unit: 'day', ramp: 0.4, kind: 'FLOW',
    name: 'Fluid enters the amniotic space',
    says: 'He describes fluid from the cells beside it as flowing into the new space over the disc. He adds that nobody has observed this.',
    attested: 'words',
    words: ['Fluid from the adjacent cells flows into the anlage of the dorsal entoblast chamber', 'Observable evidence for this assumption is still lacking.'],
    source: `${B2}, ch. 2, extract lines 259 and 285; corpus note 45 A09` },
  { id: 'force.A11', arrow: 'A11', scene: 'c7', view: ['child'], range: [11.5, 13], unit: 'day', ramp: 0.4, kind: 'FP',
    name: 'Fluid presses in the new cavity',
    says: 'He reads the loose tissue inside the egg as filling with fluid whose pressure pushes the cells apart until a cavity opens.',
    attested: 'figure',
    words: ['Here, the cell membranes surrounding the fluid pools become thin and finally burst.'],
    source: `${B1}, ch. 3, extract line 295; his Fig. 3-1 in ${B2}, line 301; corpus note 45 A11` },
  { id: 'force.A12', arrow: 'A12', scene: 'c7', view: ['child'], range: [12, 13], unit: 'day', ramp: 0.4, kind: 'FLOW',
    name: 'Matter flows along the stalk',
    says: 'Blechschmidt reads matter as flowing from the outer wall, along the loose tissue and through the connecting stalk, to the disc.',
    attested: 'figure',
    words: ['The intercellular substances in the early inner tissue (mesoblast) do not stagnate but flow along the neighboring limiting tissue.'],
    today: 'Not tested in human embryos, as far as we know.',
    source: `${B2}, ch. 3, extract line 313; his Fig. 2.10 in ${B3}, line 395; corpus note 45 A12` },

  // ---------------------------------------------------------------------------------------------- c8, the whole child
  { id: 'force.A12.c8', arrow: 'A12', scene: 'c8', view: ['body', 'whole'], range: [6, 8], unit: 'stage', ramp: 0.35, kind: 'FLOW',
    name: 'Matter flows along the stalk',
    says: 'Blechschmidt reads matter as flowing from the outer wall through the connecting stalk to the disc, mostly along the surfaces of the loose tissue.',
    attested: 'figure',
    words: ['The intercellular substances in the early inner tissue (mesoblast) do not stagnate but flow along the neighboring limiting tissue.'],
    today: 'Not tested in human embryos, as far as we know.',
    source: `${B2}, ch. 3, extract line 313; his Fig. 2.10 in ${B3}, line 395; corpus note 45 A12` },

  // ---------------------------------------------------------------------------------------------- c8, the disc from the back
  { id: 'force.A14', arrow: 'A14', scene: 'c8', view: ['plan'], range: [6, 6.6], unit: 'stage', ramp: 0.35, kind: 'GP',
    name: 'Headward growth, held at the edges',
    says: 'He reads the upper layer of the disc as growing mainly headward on each side of the midline, while the slower growth of the tissue at its edges holds the sides in.',
    attested: 'figure',
    words: ['Divergent arrows represent main growth directions of the expansion dome. Convergent arrows indicate retarded growth of the marginal mesoblast.'],
    today: 'The shapes he draws are standard; the force reading is his.',
    source: `${B2}, ch. 4, his Fig. 4-2, extract line 345; corpus note 45 A14` },
  { id: 'force.A19', arrow: 'A19', scene: 'c8', view: ['plan'], range: [8, 10.4], unit: 'stage', ramp: 0.35, kind: 'BEND',
    name: 'The groove borders roll in',
    says: 'He describes the two borders of the neural groove as rolling in toward the midline until they close into a tube.',
    attested: 'words',
    words: ['Closure involves the rolling-in of the neural groove borders.'],
    today: 'Present-day embryology accepts that mechanical forces, from cells changing shape and from the tissue at the sides, help close the neural tube. His explanation by wedge-shaped cells and water is not tested.',
    source: `${B2}, ch. 5, extract line 429 (his dorsal figures, 5-3, carry no arrows); corpus note 45 A19` },
  { id: 'force.A24', arrow: 'A24', scene: 'c8', view: ['plan'], range: [11, 12], unit: 'stage', ramp: 0.35, kind: 'RES',
    name: 'Short vessels hold the skin down',
    says: 'Blechschmidt reads the short branches of the aortae as holding the skin down between the somites, so that furrows form.',
    attested: 'figure',
    words: ['Convergent arrows show the restraining function of aorta and metameric branches.'],
    today: 'Present-day embryology explains how somites form by a segmentation clock and signals. His mechanical reading is not tested.',
    source: `${B2}, ch. 6, his Fig. 6-5, extract line 495; corpus note 45 A24` },

  // ---------------------------------------------------------------------------------------------- c8, the disc cut across
  { id: 'force.A16', arrow: 'A16', scene: 'c8', view: ['section'], range: [8, 8.4], unit: 'stage', ramp: 0.35, kind: 'RES',
    name: 'The rod restrains the surface above',
    says: 'He reads the slowly growing rod in the middle as holding back the growth of the surface layer over it, so that the layer sinks into the groove.',
    attested: 'figure',
    words: ['It consequently has a braking (restraining) function against the ectoderm of the expansion dome with its growing surface.'],
    today: 'Present-day embryology explains the groove and the axis by signals from the node and the rod. He rejects that explanation, and his mechanical reading is not tested.',
    source: `${B1}, ch. 5, extract line 399; his Fig. 5-1 in ${B2}, line 385; corpus note 45 A16` },
  { id: 'force.A19.c8s', arrow: 'A19', scene: 'c8', view: ['section'], range: [9, 10.4], unit: 'stage', ramp: 0.35, kind: 'BEND',
    name: 'The groove borders roll in',
    says: 'Blechschmidt describes the borders of the neural groove as rolling in toward the midline, which closes the groove into the neural tube.',
    attested: 'figure',
    words: ['Closure involves the rolling-in of the neural groove borders.', 'Upper arrows show the movement establishing the neural tube.'],
    today: 'Present-day embryology accepts that mechanical forces, from cells changing shape and from the tissue at the sides, help close the neural tube. His explanation by wedge-shaped cells and water is not tested.',
    source: `${B2}, ch. 5, extract line 429 and his Fig. 5-2, line 387; corpus note 45 A19` },
  { id: 'force.A20', arrow: 'A20', scene: 'c8', view: ['section'], range: [9, 9.6], unit: 'stage', ramp: 0.35, kind: 'FLOW',
    name: 'Nutrients along the sides, waste out',
    says: 'He reads nutrients as running along the side tissue from the chorionic cavity toward the disc, and waste products as being released into the body cavity.',
    attested: 'figure',
    words: ['Lateral half-headed arrows indicate the parathelial supply of nutrients from the chorionic cavity. Katabolites are released into the coelomic cavity.'],
    today: 'Not tested in human embryos, as far as we know.',
    source: `${B2}, ch. 5, his Fig. 5-2, extract line 387; corpus note 45 A20` },
  { id: 'force.A21', arrow: 'A21', scene: 'c8', view: ['section'], range: [10, 10.6], unit: 'stage', ramp: 0.35, kind: 'FP',
    name: 'Fluid presses in the body cavity',
    says: 'He reads the body cavity, which opens where the layers part, as filling with fluid that presses on its walls, with the heart tube forming on its wall.',
    attested: 'figure',
    words: ['Arrowheads represent the fluid pressure in the cavities.'],
    today: 'The body cavity and the place of the heart tube are standard; the force reading is his.',
    source: `${B2}, ch. 5, his Fig. 5-6, extract line 421; corpus note 45 A21` },
  { id: 'force.A24.c8s', arrow: 'A24', scene: 'c8', view: ['section'], range: [11, 12], unit: 'stage', ramp: 0.35, kind: 'RES',
    name: 'The somite’s covering holds it in',
    says: 'Blechschmidt reads the covering of each somite, and the aorta beside it, as holding back the growth of the somite so that it rounds.',
    attested: 'figure',
    words: ['Convergent arrows indicate the restraining function of the somite capsule and aorta.'],
    today: 'Present-day embryology explains how somites form by a segmentation clock and signals. His mechanical reading is not tested.',
    source: `${B2}, ch. 6, his Fig. 6-4, extract line 479; corpus note 45 A24` },

  // ---------------------------------------------------------------------------------------------- c8 and c10, the body from the side
  { id: 'force.A25.c8', arrow: 'A25', scene: 'c8', view: ['side'], range: [11, 13], unit: 'stage', ramp: 0.35, kind: 'RES',
    name: 'The aortae bridle the growing brain',
    says: 'Blechschmidt reads the paired aortae, short and lying below the neural tube, as holding back its lengthening, so that the head bends down over the heart.',
    attested: 'figure',
    words: ['As soon as the aortae bridle the ventral aspect of the expanding brain, the brain bends in a concave manner over the heart which is very large in this period.'],
    today: 'The bend of the head and the growth of the brain parts are in the textbooks. The aortae as the cause of the bend are his reading alone.',
    source: `${B2}, ch. 8, his Fig. 8-3, extract line 581 (text at line 579); corpus note 45 A25` },
  { id: 'force.A39.c8', arrow: 'A39', scene: 'c8', view: ['side'], range: [12, 13], unit: 'stage', ramp: 0.35, kind: 'RES',
    name: 'Held-back skin where the limb starts',
    says: 'He reads short veins and arteries beside the trunk as holding back the skin at the spot where a limb bud begins, so the bud rises beside it.',
    attested: 'figure',
    words: ['Convergent arrows indicate location of hindered surface growth of ectoderm (placode region)'],
    today: 'Present-day embryology explains the outgrowth of the limb bud by signalling from the skin. His mechanical reading is not tested.',
    source: `${B2}, ch. 12, his Fig. 12-4, extract line 881; corpus note 45 A39` },

  { id: 'force.A25.c10', arrow: 'A25', scene: 'c10', view: ['body'], range: [11, 13.9], unit: 'stage', ramp: 0.35, kind: 'RES',
    name: 'The aortae bridle the growing brain',
    says: 'Blechschmidt reads the paired aortae, short and lying below the neural tube, as holding back its lengthening, so that the head bends down over the heart.',
    attested: 'figure',
    words: ['As soon as the aortae bridle the ventral aspect of the expanding brain, the brain bends in a concave manner over the heart which is very large in this period.'],
    today: 'The bend of the head and the growth of the brain parts are in the textbooks. The aortae as the cause of the bend are his reading alone.',
    source: `${B2}, ch. 8, his Fig. 8-3, extract line 581 (text at line 579); corpus note 45 A25` },
  { id: 'force.A39.c10', arrow: 'A39', scene: 'c10', view: ['body'], range: [12, 14.9], unit: 'stage', ramp: 0.35, kind: 'RES',
    name: 'Held-back skin where the limb starts',
    says: 'He reads short veins and arteries beside the trunk as holding back the skin at the spot where a limb bud begins, so the bud rises beside it.',
    attested: 'figure',
    words: ['Convergent arrows indicate location of hindered surface growth of ectoderm (placode region)'],
    today: 'Present-day embryology explains the outgrowth of the limb bud by signalling from the skin. His mechanical reading is not tested.',
    source: `${B2}, ch. 12, his Fig. 12-4, extract line 881; corpus note 45 A39` },
  { id: 'force.A28', arrow: 'A28', scene: 'c10', view: ['body'], range: [12, 14.9], unit: 'stage', ramp: 0.35, kind: 'BEND',
    name: 'The heart moves down the body',
    says: 'Blechschmidt reads the heart, with the large vessel above it and the organs of the trunk, as moving down the body, away from the head.',
    attested: 'figure',
    words: ['Arrow shows the direction of movement (descent) of the heart and ventral aorta.'],
    today: 'That the heart descends is standard; the force reading is his.',
    source: `${B2}, ch. 8, his Fig. 8-4, extract line 585 (text at line 583); corpus note 45 A28` },
  { id: 'force.A36', arrow: 'A36', scene: 'c10', view: ['body'], range: [13, 17.9], unit: 'stage', ramp: 0.35, kind: 'PULL',
    name: 'The yolk sac pulls the gut',
    says: 'He reads the yolk sac, growing outward, as pulling the middle of the gut with it into a loop that lies in the cord.',
    attested: 'figure',
    words: ['Because of this, the midgut is pulled by the yolk sac thus forming the umbilical loop (primary intestinal loop).'],
    today: 'The gut does lie in the cord for a time, and that is standard; the pull by the yolk sac is his reading.',
    source: `${B2}, ch. 7, his Fig. 7-1, extract line 535 (text at line 531); corpus note 45 A36` },
  { id: 'force.A40', arrow: 'A40', scene: 'c10', view: ['body'], range: [14, 23.99], unit: 'stage', ramp: 0.35, kind: 'BEND',
    name: 'The limbs tilt toward the trunk',
    says: 'Blechschmidt reads the vessels as reining in the young arm and leg, so that they tilt toward the trunk, the arm toward the liver and the leg toward the cord.',
    attested: 'figure',
    words: ['In this manner they rein the young extremities and tilt them toward the trunk.'],
    today: 'The posture is standard; the vessels’ rein as its cause is his reading.',
    source: `${B1}, ch. 6, extract line 659; his Fig. 12-6 in ${B2}, line 889; corpus note 45 A40` },
  { id: 'force.A34', arrow: 'A34', scene: 'c10', view: ['body'], range: [17, 23.99], unit: 'stage', ramp: 0.35, kind: 'GP',
    name: 'The brain grows against its covering',
    says: 'He reads the brain as growing upward and forward, where the skin and its covering give little resistance, and as being held back at its base by the thicker covering.',
    attested: 'figure',
    words: ['Once again mesenchymal tissue is encountered which becomes stretched during growth and functions as a restrainer in this instance against the brain.'],
    today: 'Skull and brain are known to shape each other in disease; the bands of covering as the cause of the brain’s form are not tested.',
    source: `${B2}, ch. 9, his Fig. 9-12, extract line 683 (text at line 681); corpus note 45 A34` },
  { id: 'force.A30', arrow: 'A30', scene: 'c10', view: ['body'], range: [19, 23.99], unit: 'stage', ramp: 0.35, kind: 'PULL',
    name: 'The brain rises, the heart sinks',
    says: 'He reads the brain as rising and the heart as sinking in relation to each other, which lengthens the face that lies between them.',
    attested: 'figure',
    words: ['The space between these two prominences increases as the brain ascends (in relation to the heart) and the heart descends (in relation to the brain).'],
    today: 'The proportions of the head and face are standard; the force reading is his.',
    source: `${B2}, ch. 10, his Fig. 10-5, extract line 783 (text at line 787); corpus note 45 A30` },
];

export const FORCE_BY_ID = Object.fromEntries(FORCES.map((f) => [f.id, f]));
export const forcesForScene = (id) => FORCES.filter((f) => f.scene === id);

/** How much of an arrow shows at `v` (0..1): full inside its range, fading over `ramp` outside it. By stage, never by the clock. */
export function forceFade(f, v) {
  const [lo, hi] = f.range, r = f.ramp || 0.35;
  const s = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  return s(lo - r, lo, v) * (1 - s(hi, hi + r, v));
}
