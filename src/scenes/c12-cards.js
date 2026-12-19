// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 12 - Birth: the cards and the description (split out of c12.js; its header there holds the sources).
// What belongs here: elements() (the cards that open when something is held: shape, what, setting, how, source) and describe() (the
// sentence for a screen reader). Mixed into the scene object (`...CARDS` in c12.js create()), so `this` is the scene. Mostly tr() text with its
// source citations, which stay with it.

import { tr } from '../i18n/i18n.js';
import { ellipsePoly, lerp, smoothstep } from '../draw/geom.js';
import { textWidth } from '../draw/measure.js';
import { pelvisGeom } from './figures-birth.js';
import { bandW, lean, pathAt, toW, wombPoly } from './c12-geom.js';
import { DIVISION, PHASES, SIDE_WORDS, SUB, SUB_WORDS, T_FULL, X_ADM, X_FULL } from './c12-plan.js';

export const CARDS = {
  // ------------------------------------------------------------ cards
  elements(e) {
    const G = this.G(), C = this.geom(G);
    const PGm = pelvisGeom();
    const els = [];
    const sh = (pts) => ({ type: 'poly', pts: pts.map(toW) });
    const mp = (polys) => ({ type: 'poly', polys: polys.map((P) => P.map(toW)) });
    const shr = (p) => this.shr(p, G);
    const wave = G.W > 0.15;
    const tl = (sx, sy) => { const p = e.toWorld(sx, sy); return { x: p[0], y: p[1] }; };

    const lipA = G.full ? 0 : 1 - smoothstep(9.2, 10, G.cm);
    if (!G.full && G.T < 3) {
      els.push({
        id: 'onset', label: tr('What starts labor'), standing: 'unseen',
        shape: (() => { const c = toW(lean([-232, -318])); return { type: 'circle', x: c[0], y: c[1], r: 42 }; })(),
        what: tr('Nobody knows what starts labor in women.'),
        setting: tr('mice (the signal), women (only ideas)'),
        how: tr('In mice a signal from the maturing lungs starts it. In women that is one idea beside others, such as the placenta or the aging of the membranes. A woman’s pregnancies do tend to last alike, and a share of the length seems to come from the child. No source claims the trigger in women is known.'),
        source: 'corpus note 30 §3b, §3c, §7b',
      });
    }
    els.push(
      {
        id: 'womb', label: wave ? tr('The womb, in a wave') : tr('The womb'), standing: 'invented',
        shape: sh(wombPoly(G.sq).map(shr)),
        what: wave ? tr('A wave is passing: the wall of the womb tightens and the pressure inside rises.') : tr('The womb at term, cut down the middle, holding the child, its fluid and the placenta. In labor its wall tightens in waves. Its height is drawn at the symphysis-to-fundus height of 38 cm (the middle of women at 40 weeks), measured over the belly; it leans forward above the brim, in front of her spine. No source says how far the fundus drops as the child goes down, so it is not drawn dropping.'),
        setting: tr('the outline is drawn by us; fundal height measured over the belly (4,239 women, 8 countries; the 3rd to 97th range is 34 to 42 cm); the waves are measured in women with a pressure catheter (cited, unchecked)'),
        how: tr('In the active phase a wave comes every 2 to 4 minutes, lasts 60 to 90 seconds and raises the pressure by 30 to 50 mmHg above a resting level of about 8 to 14; with pushing it reaches 80 to 150. These figures reach us second-hand and are not checked. One abstract gives about 69 seconds for a wave. The height of the marker in the gauge and the spacing drawn (one every three minutes) are ours. What the child’s own body does in a wave is not drawn: no figure for it is shown here.'),
        source: 'corpus note 07 §2f; corpus note 32 §7; corpus note 37 (INTERGROWTH-21st fundal height)',
      },
      {
        id: 'sac', label: G.rup > 0.02 ? tr('The sac (membranes), opened') : tr('The sac (membranes)'), standing: 'animal',
        shape: sh(bandW(C.sac.line, 6)),
        what: tr('The sac that holds the child and its waters: two thin layers, the amnion inside and the chorion outside, grown together into one, lining the wall of the womb and covering the face of the placenta, where the cord leaves from inside it. It grows from the fertilized egg, as the child, the cord and the placenta do: it is the child’s own tissue.') + (G.born > 0.5 ? ' ' + tr('After the birth it stays inside, still joined at the rim of the placenta, and is born with it in the next chapter.') : G.rup > 0.02 ? ' ' + tr('It has opened over the cervix; the torn rim lies against the child as it passes, and the rest stays lining the womb.') : tr('')),
        setting: tr('thicknesses: term membranes in mechanical studies (cited in a modeling paper); the two layers seen as one line on ultrasound in women at 37 to 42 weeks; the drawn line is ours'),
        how: tr('The chorion is about 188 micrometers thick and the amnion about 44; the thin amnion is the strong one (these figures are cited second-hand). On ultrasound of 325 women the two layers had grown into a single line in every one at 37 to 42 weeks. The double line here is drawn many times thicker than the real sac, about a fifth of a millimeter, so that it can be seen; its course is ours. Its area at term has not been measured.'),
        source: 'corpus note 31 §5, §3c; corpus note 13 (amnion and chorion)',
      },
      {
        id: 'placenta', label: tr('The placenta'), standing: 'invented',
        shape: sh(C.PG.outline),
        what: tr('The child’s organ of exchange, lying against the wall of the womb. It is still in place in this picture.'),
        setting: tr('term; textbook sizes; the place is drawn by us'),
        how: tr('At term it is 15 to 25 cm across, about 3 cm thick and weighs 500 to 600 g (a textbook value without a stated basis). Where it lies on the wall is not given here; the side shown is our choice. Its birth belongs to the next chapter.'),
        source: 'corpus note 07 §2f',
      },
      {
        id: 'cord', label: tr('The cord'), standing: 'invented',
        shape: sh(bandW(C.cord.map(([x, y]) => [x, y]), 9)),
        what: tr('The cord joins the child’s belly to the placenta. It runs through the birth canal beside the child and stays joined until the next chapter.'),
        setting: tr('lengths: 797,096 cords measured after birth (Norway); coils: delivered cords'),
        how: tr('At 40 weeks the median length is 57.5 to 62 cm; the middle 90 percent run from about 40 to 85 cm. About one coil every 5 cm, most often twisted to the left. The path and slack drawn here are ours.'),
        source: 'corpus note 23 §3; corpus note 31 §6c',
      },
      {
        id: 'child', label: tr('The child’s body'), standing: 'animal',
        shape: mp([C.B.trunk, C.B.polys.legN, C.B.polys.armN, C.B.polys.shankN, C.B.polys.footN]),
        what: G.born > 0.5 ? tr('The child, born: wholly out of her, lying clear of her between her thighs, the cord from its navel still running back into her to the placenta. The legs, folded inside, stretch as they come out.') : tr('The child, drawn the way a term child is taught to lie: back bowed to her front, chin on the chest, a hand on the chest, thighs drawn up with the knees bent, the cord from the navel. Its head turns about the long axis as it comes down, the shoulders staying slanted behind it, so that the head is seen first from behind and the side, then in profile with the face toward her back; once born, the head turns back and on with the shoulders, and the face is seen whole.'),
        setting: tr('taught from examination and models, and measured on newborns; filmed from inside only once, by MRI (37 5/7 weeks, the birth itself not imaged); this figure is drawn by us in pencil, not traced from that film'),
        how: tr('Sizes: head 342 mm round, 96 mm across, 125 mm from crown to chin; thigh bone 73 mm and upper arm bone 64 mm at 40 weeks (the shafts only); belly 363 mm round; about 50 cm from head to heel. The lower leg, forearm, hand and foot take the rest of the length, and the angle of every joint is ours, as is the way the body follows the head. Only one birth has been filmed from inside, and that stopped before the head was out.'),
        source: 'corpus note 23 §2e and tables 9-10; corpus note 37; corpus note 24 §6d; corpus note 28 §3',
      },
      {
        id: 'head', label: tr('The child’s head'), standing: 'animal',
        shape: sh(C.B.head),
        what: G.mold > 0.2 ? tr('The head, shortened a little from front to back, seen from the side, the seams between the skull bones doubled where they ride over each other.') : tr('The head, seen from the side, with the seams between the skull bones and the two soft spots (fontanelles): the diamond at the front of the crown, the small triangle at the back.'),
        setting: tr('MRI of the second stage in 7 women, lying down, under epidural; ultrasound sizes at 40 weeks (1,362 women)'),
        how: tr('The skull bones slide over each other at their seams; the head shortened from front to back by 1.8 to 15.2 mm (median 11.6), and the brain took a loaf shape. Which bone lies over which at the front seam is not settled. At birth the molding was still there in 2 of the 7. Circumference at 40 weeks: 342 mm; across, 96 mm (median). The drawn length front to back (about 12 cm), the face and the ear are ours. In six of the seven the child turned to face the placenta. The places of the seams and soft spots follow textbook anatomy of a newborn skull and were not measured here.'),
        source: 'corpus note 21 §2a–§2e; corpus note 24 §3b; corpus note 23 §2e',
      },
      {
        id: 'pelvis', label: tr('The hip bone and the pubic joint'), standing: 'specimen',
        shape: mp([PGm.hip.out, PGm.sag.sym]),
        what: tr('One hip bone seen from the middle: the wing of the ilium with its crest above, the sharp ischial spine, the sitting bone below, the hole between the pubic and sitting bones, and the pubic bone in front, where the two meet in the joint (cut here down the middle). The line along the inside is the brim.'),
        setting: tr('traced from the CT of one adult woman, bone only (no cartilage, no flesh), enlarged by about an eighth; the brim line and the places of the spine and the sitting bone are read by eye from the same scan'),
        how: tr('The outline is hers, drawn about an eighth larger than she is. From the promontory to the back of the top of the pubic joint she measures 10.7 cm; the mean in 401 women scanned at 36 to 38 weeks is 12 cm (plus or minus 1.1), and in 75 women in China 12.3. A term head is about 9.6 cm across and 11.6 cm front to back (ultrasound at 40 weeks); drawn in profile it would not pass her canal at her own size, so the bones are enlarged to the mean front-to-back width, and her side-to-side widths become larger than the mean. Even so the head fills the canal, with a few millimeters to spare and a touch at the tailbone. In seven women scanned in the second stage the bony pelvis did not widen sideways: it behaved as a rigid ring. Her pose here is our choice; the scanned women lay flat.'),

        source: 'NIH 3D Print Exchange 3DPX-014841, Pelvis Bone Set, Female (Mateo, Brenan, Granite; USUHS), CC BY-NC-SA 4.0, traced with tools/trace-birth-outlines.py; corpus note 24 §4, §5d; corpus note 37 §7 (pelvic diameters); corpus note 23 §2e, note 27 §7 (the head)',
      },
      {
        id: 'sacrum', label: tr('The sacrum and the tailbone'), standing: 'specimen',
        shape: mp([PGm.sag.sac, PGm.sag.sacB]),
        what: tr('The sacrum is five bones fused into one, curved hollow to the front, with the promontory at its top where the lowest lumbar bone meets it. Cut down the middle, its front wall and the thin back wall enclose the canal for the nerves; the tailbone (coccyx) hangs from its end. Short strokes mark the cut bone.'),
        setting: tr('traced from the same CT of one adult woman, bone only; its small nodding and the tailbone giving way are taught; measured in seven women by MRI in the second stage, lying down, under epidural'),
        how: tr('In those seven women the distance from the lower pubic joint to the tailbone grew by 0.78 cm (spread 0.41; range 0.48 to 1.35) and the distance from the tailbone to the promontory by 0.80 cm (spread 0.30), though the second figure cannot be right as printed. The paper says the tailbone was pushed backward, and also that it swings forward relative to the sacrum: which, and why, is not settled. While the head passes the outlet the lower sacrum and the tailbone are drawn moved back, by up to about 1 cm, inside the measured range; the dotted line is where they rest. When and which way they move is ours. This tailbone is short; tailbones vary a great deal.'),
        source: 'corpus note 24 §5d–§5e; NIH 3D 3DPX-014841, traced',
      },
      {
        id: 'spine', label: tr('The lumbar spine'), standing: 'specimen',
        shape: mp([PGm.sag.l4, PGm.sag.l4sp, PGm.sag.l4sp2, PGm.sag.l5sp, ...PGm.up.map((u) => u.body), ...PGm.discs]),
        what: tr('The five lumbar bones, cut down the middle: each body in front, its arch and spine behind, and the discs between them. The fifth sits on the sacrum and the fourth above it are hers, traced; the three above are copies of her fourth, stepped up a gentle curve because she is half sitting up.'),
        setting: tr('the same CT, bone only; the discs are drawn by us as the space between the bones; the copies above the fourth and the curve of the spine are ours'),
        how: tr('Lying back tips the pelvis against the spine; how far her back curves in labor is not measured here. The scene’s tilt is ours.'),
        source: 'NIH 3D 3DPX-014841, traced; corpus note 24 §5',
      },
      {
        id: 'her', label: tr('Her body'), standing: 'invented',
        shape: sh([...this.body(G).front, ...this.body(G).seat.slice().reverse()]),
        what: tr('The mother, half sitting up with her knees raised, seen from her right side and cut down the middle below the ribs: the wall of her belly over the womb, the pubic mound, the opening of the vagina, the perineum, the buttock on the bed, the lower back, the thigh.'),
        setting: tr('drawn by us; no outline of a laboring woman exists as data'),
        how: tr('Her pose and her outline are ours. Above the pelvis her outline is the one the next chapter draws. The scanned women lay on their backs.'),
        source: 'corpus note 24 §5; corpus note 37',
      },
      {
        id: 'floor', label: tr('The floor of the pelvis'), standing: 'invented',
        shape: sh(bandW([PGm.arch, C.inner[Math.round(C.inner.length * 0.7)].l, C.inner[Math.round(C.inner.length * 0.7)].r, PGm.tip], 10)),
        what: G.funnel > 0.4 ? tr('The floor, now a funnel.') : tr('The floor of the pelvis, a hammock under the head. As the head comes down it is pressed into a funnel.'),
        setting: tr('MRI in 7 women, lying down, under epidural'),
        how: tr('The floor was compressed and turned into a concave shape. How far and when is not timed. Its drawn form is ours.'),
        source: 'corpus note 24 §5d–§5e',
      },
    );
    const SGc = C.sac;
    if (SGc.fluidA > 0.3) els.push({
      id: 'waters', label: SGc.fore && G.cm > 4.5 ? tr('The waters and the forewaters') : tr('The waters'), standing: 'woman',
      shape: mp([ellipsePoly(SGc.fluidPt[0], SGc.fluidPt[1], 14, 14, 12), ...(SGc.fore ? [bandW(SGc.fore, 7)] : [])]),
      what: tr('The fluid round the child inside the sac, drawn as a very pale wash.') + (SGc.fore ? ' ' + tr('Below the head the sac and a little of the fluid, the forewaters, bulge into the opening cervix.') : ''),
      setting: tr('the amount: women at an elective cesarean at term; where it comes from: a review of studies in women and sheep'),
      how: tr('At term it is a median of 450 mL (250 to 953; 17 women). Near term most of it comes from the child, as urine, about 700 to 900 mL a day, and the child swallows some of it back, so it is renewed roughly once a day. The shape of the bulge below the head and how much it bulges as the cervix opens are ours.'),
      source: 'corpus note 23 §7; corpus note 31 §7',
    });
    if (lipA > 0.3) {
      const d = G.cm * 10;
      els.push({
        id: 'cervix', label: tr('The cervix'), standing: 'invented',
        shape: (() => { const P0 = pathAt(395), n = [-Math.sin(P0.a), Math.cos(P0.a)], dd = d / 2 + 14; return sh([[P0.x + n[0] * (dd + 30), P0.y + n[1] * (dd + 30) - 26], [P0.x + n[0] * (dd + 30), P0.y + n[1] * (dd + 30) + 16], [P0.x - n[0] * (dd + 30), P0.y - n[1] * (dd + 30) + 16], [P0.x - n[0] * (dd + 30), P0.y - n[1] * (dd + 30) - 26]]); })(),
        what: tr('The neck of the womb, which thins and opens in the first stage.'),
        setting: tr('first labors, US records; the shape is ours'),
        how: tr('From admission at 2 to 2.5 cm to full opening (10 cm) took a median of 8.4 hours (95th percentile 20; 4,247 labors with spontaneous onset and a good outcome; 84 percent had an epidural and 47 percent oxytocin). Step by step the medians were 4 to 5 cm 1.3 h, 5 to 6 0.8, 6 to 7 0.6, then 0.5 h each to 10; these medians must not be added up. Active labor often began only at 6 cm or later. How the cervix looks as it opens is not measured; the shape and the pace between the two ends are ours.'),
        source: 'corpus note 24 §2c–§2e',
      });
    }
    if (G.full || G.T > 6) els.push({
      id: 'breaking', label: tr('The waters breaking'), standing: 'woman',
      shape: mp([bandW(SGc.rim[0], 7), bandW(SGc.rim[1], 7), ...(SGc.trick ? [SGc.trick] : []), ...(SGc.fore ? [bandW(SGc.fore, 7)] : [])]),
      what: G.rup > 0.02 ? tr('The sac opens over the cervix and the waters drain away quietly. It is drawn here near full opening, as the course pictured implies; when it happens varies widely, and in some births the sac stays whole until the child is out.') : tr('The sac is still whole. In this picture it opens near full opening; when it happens varies widely.'),
      setting: tr('1,001 uncomplicated births at term in the 1930s, before the sac was commonly opened by hand (an abstract quoted second-hand); 447 first labors in Korea (abstract only); 7 women scanned by MRI in the second stage'),
      how: tr('In the old series the sac stayed whole until full opening in 40 percent, broke before regular pains in 31 percent, and lasted only to 4 to 7 cm in 29 percent (some of those opened by hand). In the Korean labors it broke before 4 cm in about a quarter. Of the seven women scanned in the second stage, six had broken waters; in the seventh the whole sac was seen at full opening, bulging down toward the perineum. Before labor a zone of the sac over the cervix is weaker than the rest. No source read gives how often a child is born in the unbroken sac. The moment drawn, the tear and the way the fluid leaves are ours.'),
      source: 'corpus note 31 §5; corpus note 21 §1; corpus note 24 §3b',
    });
    // the small plan (an inset or, along the canal, the large page): the whole line
    {
      const pp = this.panels(this.layout(e.free), G).find((q) => q.id === 'plan');
      const a = tl(pp ? pp.x : -99, pp ? pp.y : -99), b = tl(pp ? pp.x + pp.w : -99, pp ? pp.y + pp.h : -99);
      const planCard = {
        id: 'plan', label: tr('The head from below'), standing: 'invented',
        what: tr('The pelvis seen from below, from her feet, front up, at the level the head has reached (the top, the middle, the bottom), with the head turning: slanted at the top, straight to the front at the bottom. Its crown with the two soft spots shows where the face is: toward the brow end, the front soft spot (diamond); toward the back of the head, the small one (triangle).') + (G.full ? '' : ' ' + tr('In the first stage the head lies above the top of the pelvis and sinks onto it.')),
        setting: tr('bone traced from the CT of one adult woman (a slab at each level, bone only); the head’s places from MRI of the second stage in 7 women, lying down, under epidural'),
        how: tr('At the upper level every child but one lay with the back of the head to the front and her left; at the lower level the back of the head was straight to the front. Six of seven had turned to face their placentas. Textbooks show a fixed series of turns; no study has timed them, and nobody has scanned the head turning back and the shoulders turning after it is born. The angles drawn are ours. At the middle and the bottom the bones do not close round the opening: the line round it is drawn by us, closing the gap the ligaments close in life; the three levels have their own planes, which are ours too. The sac is not drawn in this view.'),
        source: 'corpus note 24 §3b, §5c, §6d; NIH 3D 3DPX-014841 (CC BY-NC-SA 4.0), traced',
      };
      // step 1: the two sides the head can enter with (corpus note 59), the card of the plan says how each is known
      const sideCard = G.full && G.ph === 0 ? {
        label: tr('The head from below: two sides'), standing: 'woman',
        what: tr('The top of the pelvis seen from below, from her feet, front up. The head comes in with the back of it toward her left, as drawn in this chapter, or toward her right, drawn faint: the same way in, the other way round. Both are common; neither is called the right one here.'),
        setting: tr('ultrasound across the belly in women already in the first stage of labor, two hospitals (165 women in India, 196 in Ghana); MRI of 7 women at full opening, lying down, under epidural; bone traced from the CT of one adult woman'),
        how: tr('In the first stage, ultrasound found the back of the head toward her left in 98 of 165 women and in 116 of 196 (about 59 in 100 in each study), toward her right in 66 of 165 and 75 of 196 (38 to 40 in 100), the rest straight to her front or her back. The papers count each position; the sums by side and the bars, drawn to the two studies taken together (214 and 141 of 361), are ours. The scans of seven women at full opening are another kind of evidence, a later moment and too few for a share: six had the back of the head toward her left front, one toward her back, none toward her right. What midwives and doctors write: LOA, LOT, LOP for the back of the head toward her left (to the front, the side, the back), ROA, ROT, ROP toward her right. The school names the two a left and a right birth lie, after Emerson, by the side of the child’s head that lies against her spine; Sills writes that some form of the left one “is seen in 50–55 percent of births,” citing a textbook of 1986 that is not held here. From either side the back of the head then turns to her front: from her left one way, from her right the mirror way. How far it turns depends on whether it starts toward her front, her side or her back; no source held says one side turns further than the other. Not known from these sources: the side before admission, and the side of each at the birth. The faint outline’s angle and place are ours.'),
        source: 'corpus note 59 (Shetty et al. 2014; Wiafe et al. 2019; Sills, Foundations in Craniosacral Biodynamics 2, ch. 4 and 5; Agustoni 14.2); corpus note 24 §5c; corpus note 44 §1c, §3',
      } : null;
      if (pp) els.push({ ...planCard, ...(sideCard || {}), shape: { type: 'rect', x0: a.x, y0: a.y, x1: b.x, y1: b.y } });
      if (!pp && this.e.view.rungIndex === 3) {
        const Ar = this.layout(e.free).area, u = tl(Ar.x0, Ar.y0 + 20), w = tl(Ar.x1, Ar.y1);
        els.push({ ...planCard, ...(sideCard || {}), id: 'plan-big', shape: { type: 'rect', x0: u.x, y0: u.y, x1: w.x, y1: w.y } });
      }
    }
    // the one line: its stretches and how each is known; the stretch before admission has a card of its own
    const LoP = this.layout(e.free), PL = this.phaseLayout(e, e.free, LoP);
    const Rs = e.regions.strip, nr = e.free.w < 600;
    const sx0 = Rs.x0 + (nr ? 40 : 60), sx1 = Rs.x1 - (nr ? 30 : 110), sX = (x) => lerp(sx0, sx1, x);
    const box = (x, y, w, hh) => { const a = tl(x, y), b = tl(x + w, y + hh); return { type: 'rect', x0: a.x, y0: a.y, x1: b.x, y1: b.y }; };
    els.push({
      id: 'line', label: tr('The line, from the first wave to the child born'), standing: 'woman',
      shape: box(sX(X_ADM), Rs.line - 24, sx1 - sX(X_ADM), 34),
      what: tr('One line for the whole birth: the first waves, the opening from admission to full opening, the waters breaking, then the second stage in the four steps a school of birth work names, and the moments of the last, to the child born.'),
      setting: tr('US hospital records of first labors that began by themselves and ended well (the hours); a school’s division (the steps); the moments in the order taught to midwives and doctors'),
      how: tr('How much of the line each stretch gets is ours. From admission at 2 to 2.5 cm to full opening the records give a median of 8.4 hours (one in twenty took more than 20), and the times by which half had reached each centimeter: 3.2 hours for 4 cm, 6.0 for 6 cm, 7.1 for 8 cm; between those marks the line is straight. The second stage took a median of 1.1 hours with an epidural and 0.6 without; on the line it is drawn far wider than its time so that its steps can be seen, and how it divides among the steps and moments is ours: no study has a measured time sequence of the movements. The waters are drawn breaking near full opening; when they break varies widely.'),
      source: 'corpus note 24 §2c, §2d, §6d; corpus note 28 §3; corpus note 31 §5; corpus note 44',
    });
    els.push({
      id: 'before-admission', label: tr('From the first wave to admission'), standing: 'woman',
      shape: box(sX(0) - 4, Rs.line - 24, sX(X_ADM) - sX(0) + 8, 48),
      what: tr('From the first wave to admission at about 2 cm: not measured. The line is drawn dotted and broken here, and no hour is written on it.'),
      setting: tr('the US records count from admission; no study held times labor from its first wave'),
      how: tr('The hours here are counted from admission at 2 to 2.5 cm, as the records count them: when labor began is rarely observed, and the curves in those records were counted back from full opening. An older textbook gives a mean of 12 hours for the whole first stage of first labors, counted from regular painful waves less than ten minutes apart; it comes from older data and is no longer held as a norm, and it cannot be set against the 8.4 hours, which start at admission and come from other women. The few waves drawn here, far apart, short and weaker at first, how open the cervix is at the first wave, and how long this stretch takes on the screen are ours.'),
      source: 'corpus note 24 §2b, §2d; corpus note 07 §2f',
    });
    // the school's four steps: the marks on the line, the name beside the picture, and (layer on) the reading
    const cardS = (ph) => ({
      standing: 'lineage', standingWords: tr('A school’s division of birth into four steps, shown as theirs'),
      what: (ph ? tr('Step {n} of the school’s four, “{name}.” {reading} {own} What midwives and doctors call the head’s movements here: {mid}.', { n: ph.n, name: ph.name, reading: ph.reading, own: ph.ownLong, mid: ph.mid }) : tr('The school’s four steps, marked on the line of the second stage: 1 Entering the pelvis, 2 Down and turning, 3 Under the pubic bone, 4 Head out, then body.')),
      setting: tr('a teaching division by where the head is in the pelvis, devised by Emerson and Sills (in Sills’s own account), retold by his students; Emerson’s own text of it is not held; the readings are drawn from adults’ sessions, nothing in them is measured'),
      how: DIVISION + ' ' + tr('Its first stage begins with the first contractions, so it also covers the opening; it is marked here from full opening, where the head’s way is drawn step by step. Its fourth runs on past the placenta, into bonding. The marks on the line and the pace of the steps are ours: no study has timed these steps. This is one course, the one most often described; there are others, and the school itself describes them.'),
      source: 'corpus note 44 (sections 1c, 3, 4 and 5); Sills, Foundations in Craniosacral Biodynamics 2, ch. 4 and 5',
    });
    els.push({ id: 'phases', label: tr('The school’s four steps'), ...cardS(G.full ? PHASES[G.ph] : null), shape: box(sX(X_FULL), Rs.line + 6, sx1 - sX(X_FULL), 24) });
    if (G.full) {
      const pr = this.panels(LoP, G).find((q) => q.id === 'ruler');
      const c = tl(pr ? pr.x : -99, pr ? pr.y : -99), d = tl(pr ? pr.x + pr.w : -99, pr ? pr.y + pr.h : -99);
      if (pr) els.push({
        id: 'ruler', label: tr('How long the second stage took'), standing: 'woman',
        shape: { type: 'rect', x0: c.x, y0: c.y, x1: d.x, y1: d.y },
        what: tr('In first labors the second stage took a median of 0.6 hours without an epidural and 1.1 hours with one.'),
        setting: tr('US hospital records, first babies, spontaneous onset and a good outcome; 25,624 first births in all'),
        how: tr('The 95th percentile was 2.8 hours without and 3.6 hours with an epidural. The second stage on the line is drawn in the median with an epidural, 1.1 hours: about a minute at “The hours.” How it divides among the steps is ours.'),
        source: 'corpus note 24 §2c',
      });
      const ph = PHASES[G.ph];
      els.push({ id: 'phase-now', label: tr('Step {n}: {name}', { n: ph.n, name: ph.name }), ...cardS(ph), shape: box(PL.blk.x, PL.blk.y, PL.blk.w, PL.blk.h) });
      // what happens in this step: the child, her body; how each is known
      const CT = LoP.text.cap, capW = Math.min(CT.w, Math.max(60, ...CT.lines.map((l) => Math.max(l.length * CT.size * 0.52, textWidth(l, CT.size)))));
      const sub = G.ph === 3 && G.sub >= 0 ? SUB[G.sub] : null;
      els.push({
        id: 'now', label: sub ? tr('Now: {name}', { name: sub.low }) : tr('What happens in step {n}', { n: ph.n }), standing: 'animal',
        shape: box(CT.x, CT.y - CT.size, capW, Math.max(1, CT.lines.length) * CT.lh + 4),
        what: tr('The child. {child} Her body. {her}', { child: sub ? SUB_WORDS[sub.id] : ph.child, her: ph.her }),
        setting: tr('the order of the movements: Sills’s account of the four stages and the textbook order midwives and doctors are taught, from examination and models; seen from inside only in snapshots (MRI of seven women in the second stage, lying down, under epidural) and in one filmed birth (MRI, 37 5/7 weeks, stopped before the head was out)'),
        how: ({
          0: tr('Measured: at the top of the pelvis the back of the head lay toward her left front in six of seven women scanned at full opening, in one toward her back. Not measured: how the head comes down into the pelvis; Sills writes that it ends “fully engaged in the birth canal.” Whether the head tilts to pass the promontory is not drawn: no text held measures it. The movement in a wave is ours. The head can also come in with the back of it toward her right: in two studies by ultrasound in the first stage of labor, about 6 in 10 women had it toward her left and about 4 in 10 toward her right (165 and 196 women). That is a different kind of evidence from the seven scanned at full opening; the course drawn is the left one, the other side is shown faint in the small plan.'),
          1: tr('Measured: all six heads recorded at the lowest level had the back of the head to her front; six of seven children turned to face the placenta; the head shortened front to back by 1.8 to 15.2 mm (median 11.6). Not measured: when and how fast it turns. That the shoulders stay slanted is Sills’s account and Zamurut’s, not a measurement. From her left, as drawn, the back of the head turns forward to her front; from her right it turns the mirror way. How far depends on where it starts, toward her front, her side or her back (from her left front an eighth of a turn, in a craniosacral textbook), not on the side: no source held says one side turns further.'),
          2: tr('Measured: the floor of the pelvis pressed into a funnel and the tailbone moved back (by 0.78 cm on average, 0.48 to 1.35) in seven women; in one filmed birth the head began to tip back when the back of it touched the lower edge of the pubic joint. Not imaged: the head’s birth itself. The tailbone is drawn moved back by 1.04 cm here while the head passes, inside the measured range; its direction is ours.'),
          3: tr('Not imaged by anyone: the head turning back, the shoulders and the body. The order is Sills’s (the head born, its turning back, the front shoulder, the other, the body) and the order taught to midwives and doctors (turning back and the outward turn: both named in an embryology atlas’s figure of the birth, and as the cardinal movements). That the body bends up round the pubic joint, how the legs and feet come out and how the child lies once born are ours: no text held describes them.'),
        })[G.ph] + ' ' + tr('This is one course, head first with the back of the head to her front; others are common, and none is called the right one here.'),
        source: 'corpus note 44 sections 1c and 3; corpus note 24 sections 3b, 5c-5e, 6d; corpus note 59 (the two sides); corpus note 28 section 2c; corpus note 21 section 2; Sills, Foundations in Craniosacral Biodynamics 2, ch. 5 (stage four); England, Life Before Birth, fig. 256; Agustoni, Craniosacral Therapy for Children, 14.2',
      });
      if (PL.read) {
        els.push({
          id: 'phase-reading', label: tr('A school’s reading of this step'), standing: 'lineage', standingWords: tr('A school’s reading, not a finding about the child'),
          shape: box(PL.read.x, PL.read.y, PL.read.w, PL.read.lines.length * PL.read.lh),
          what: ph.readingLong,
          setting: tr('adults’ sessions and therapists’ work; nothing in it is measured'),
          how: tr('Nothing in it was measured by the authors who give it, and no study held here links a step of birth to anything later in a life. Sills himself writes of possibilities: “It doesn’t have to come out this way.” It says nothing about any one person’s birth, and nothing in it is a fault of the mother.'),
          source: 'corpus note 44; corpus note 04; corpus note 10',
        });
      }
    }
    if (!G.full && G.T < 4.5) {
      const pc = this.panels(this.layout(e.free), G).find((q) => q.id === 'chart');
      const a = tl(pc ? pc.x : -99, pc ? pc.y : -99), b = tl(pc ? pc.x + pc.w : -99, pc ? pc.y + pc.h : -99);
      if (pc) els.push({
        id: 'chart', label: tr('The week labor began'), standing: 'woman',
        shape: { type: 'rect', x0: a.x, y0: a.y, x1: b.x, y1: b.y },
        what: tr('The due date is a calculation, 280 days from the first day of the last period. About one labor in twenty that begins by itself begins on that day.'),
        setting: tr('England 2019 to 2020, spontaneous labors (registry); the share on the day: one Australian district'),
        how: tr('By week: 37 weeks 5.1 percent, 38 12.1, 39 25.4, 40 32.5, 41 16.2, 42 and over 0.9 (care changes after 41 weeks, so that last figure is cut short); before 32 weeks 2.4, 32 to 36 weeks 5.3. In 18,708 women in one district, 5 percent began on the date and about two thirds within a week of it (abstract only). Where ovulation was known, healthy pregnancies ended anywhere across 37 days.'),
        source: 'corpus note 30 §3a, §4',
      });
    }
    return els;
  },

  describe(e) {
    const G = this.G();
    const lead = tr('One birth, head first, drawn as a cut down the middle of her lower body, on one line from the first wave to the child born.') + ' ';
    const course = tr('The whole course: the first waves, before admission, a stretch nobody has measured; the opening of the cervix, from 2 to 2.5 cm on admission to 10 cm, which took half of first labors 8.4 hours or less in the US records, the sac opening near its end; then the second stage, in the four steps a school of birth work names: entering the pelvis, where the head comes into the top of the pelvis, the back of it toward her left front; down and turning, until the back of the head is toward her front; under the pubic bone, where the head tips back and is born over the perineum; head out, then body: the head turns back, the front shoulder comes under the pubic arch, the back one over the perineum, then the body, the legs and the feet. The order of the movements is taught; their places and pace are drawn by us. The chapter ends with the child born, the cord still joining it to the placenta inside her.');
    let now;
    if (G.pre) now = tr('Now: labor begins with its first waves, far apart and short. The child lies head down and folded inside its sac and its waters, with the placenta and the cord. A small white patch above stands for what starts labor: not known in women.');
    else if (!G.full) {
      if (G.rup <= 0) now = tr('Now: the first stage. The womb tightens in waves and the cervix thins and opens; the head sinks a little; below it the sac bulges into the opening (the forewaters).');
      else if (G.T < T_FULL - 0.01) now = tr('Now: near full opening the sac opens over the cervix and the waters drain away quietly. When this happens varies widely; in some births the sac stays whole until the child is out.');
      else now = tr('Now: the cervix is fully open and the sac has opened. The head lies low, the womb and the vagina one tube.');
    } else if (G.end) now = tr('Now the child is born: wholly out of her, lying clear of her between her thighs, the cord from its navel running back into her to the placenta. The placenta and the membranes of the sac are still inside.');
    else if (G.ph === 3 && G.sub >= 0) now = tr('Now, in the fourth of the school’s steps: {words}', { words: SUB_WORDS[SUB[G.sub].id] });
    else { const ph = PHASES[G.ph]; now = tr('Now, in step {n} of the school’s four, {name}: {mech}', { n: ph.n, name: ph.name, mech: ph.mech }) + (SIDE_WORDS[G.ph] || ''); }
    return lead + now + ' ' + course;
  },
};
