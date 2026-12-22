// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Chapter 11, In the womb: the words of the cards. cards(inst, e) is the scene's elements(e) (what a viewer can ask about: her body, the water, the
// child, the strip, the legend ...), the words of the weeks that go into them, the repertoire table and the description read aloud. Every card
// keeps its own `setting`, `how` and `source`; the numbers are in c11-geo.js and in the header of c11.js. `inst` is the scene's running instance.

import { tr, fmtNum } from '../i18n/i18n.js';
import { smoothstep } from '../draw/rng.js';
import { growthAt, herBones } from './figures-womb.js';
import { clamp } from '../draw/geom.js';
import { interp, WEIGHT_NODES, FLUID_NODES, CORD_NODES, FUNDAL_NODES, arcPts, ringPts } from './c11-geo.js';

// ---------------------------------------------------------------- the words of the weeks (the repertoire card)
// Each stretch of weeks: what the child does in the sources, and what the picture does differently. Weeks from the last period.
const REPERTOIRE = [
  [10, 12, tr('It startles about 30 times an hour at 10 weeks, one every two minutes (the middle value, read off a figure), and moves its whole body for about an eighth of the time (12.5%). It hiccups in bouts, breathes in bouts from 10 weeks 2 days, stretches now and then, and puts a hand to its face (first seen at 10 weeks 0 days in the earliest of 11 children; not yet common), rubbing the temple and forehead. The legs begin to move at 10 to 11 weeks. It lies on its back, the limbs floating, and touches the wall little.')],
  [12, 14, tr('From 12 weeks the hand at the face is “rather common and clearly visible” (12 children scanned weekly); from 13 every kind of hand-to-head movement is seen. The jaw opens, about 30 times an hour. All 12 children breathe in bouts from 13 weeks. Turning over comes to its peak at 13 to 15 weeks, up to about 20 changes of position an hour, a whole turn in as little as 2 seconds. Hiccups run about 100 an hour. The first yawn was seen at 11 weeks 3 days in one child; another study saw none before 15 weeks.')],
  [14, 16, tr('The feet are on the wall from 14 to 15 weeks: stepping, cycling, and a crouched push of 6 to 10 seconds that ends in a sudden release (a “locust” jump at 16 weeks). The back is arched. The palm and the back of the hand both touch the face. The first lanugo shows at about 14 weeks. The face is “impassively blank” before 14 to 16 weeks; from 15 to 16 the corners of the lips are now and then drawn up for a second or two. Startles come about 14 times an hour.')],
  [16, 20, tr('It sits with its hands on its knees and holds its head up (16 to 20 weeks), presses its fists on its eyes (16 to 18), and touches the wall and the placenta, which it hardly did before 16 to 18. Somersaults at 20 weeks. Sucking and swallowing are steady from 18 to 20. The lip-corner pull is more regular at 18 to 20, mostly at rest. Breathing fills about 6% of the time at 19 weeks. The sources describe hiccup bouts up to 17 weeks, and none is drawn after that. She first feels it move at about 18 to 20 weeks.')],
  [20, 24, tr('By 22 to 25 weeks it can no longer lie on its back, and one or both feet are almost always against the wall; complete turns are rarer after 20 to 22 weeks. The tongue licks its hands from 20 weeks and the cord and placenta from 23 to 25; the hands touch each other on purpose only after 23. Lanugo is abundant and head hair and brows can be seen at 22 weeks (textbook, two weeks added). Startles are not counted after 20 weeks, so none is drawn. A stroked belly brings more arm, head and mouth movement in the study of 21 to 33 weeks (pooled).')],
  [24, 28, tr('From 24 to 25 weeks it grasps the cord when it strikes the palm, for 4 to 6 seconds; at 27 weeks one MRI showed it squeezing the cord. From 24 to 36 weeks the mouth opens before the hand arrives, more often with each week. A yawn at about 25 weeks is the full one: the mouth wide, the brows raised, 8 to 10 seconds, all other movement stopping. The lids cannot open before 23 to 24 weeks, then only briefly; they are drawn closed to about 26. The skin is wrinkled and dark pink to red, vessels showing.')],
  [28, 33, tr('Clusters of rapid eye movements come from about 30 weeks. Her meals now show in its breathing: more in the second and third hour after she eats (30 to 31 weeks, 20 women). Coordinated sucking and swallowing are seen from 30 weeks, still immature at 32 to 34. General movement is about 7% of the time at 29 weeks. Between 28 and 37 weeks the share of children lying breech falls from 24.4% to 3.7%. Fingernails by 26 and toenails by 28 weeks; the skin turns pink and smooth and the limbs round (32 to 36).')],
  [33, 37, tr('A light on the belly brings more head movement, and the eyes keep moving after it goes (94 children, 33 to 36 weeks). Sucking and swallowing are joined in bursts at 34 to 36 weeks. States of rest and waking are just forming; wakefulness is not seen before 36 weeks. At 36 weeks her live voice stills the child within about 8 seconds if she had been talking, and startles it if she had been resting in silence (69 children). Fat is about 8% of the weight at 32 to 36 weeks.')],
  [37, 40.01, tr('Four states are seen at 38 and 40 weeks and come round about every 90 minutes: quiet sleep (24 to 30% of the time), active sleep (about 65%), quiet awake (about 3%), active awake (9 to 16%; the shares are cited from a review). The most movement is between 21 h and 01 h at 38 to 39 weeks; the longest rest near term was 45 minutes in a review and the longest absence of movement 75 minutes in one study of 24 hours. General movement is about 4% of the time at 37 weeks. Breathing is least in the evening and rises between 4 h and 7 h. The movements are smaller, because there is less room, and stronger.')],
];
const repertoireWords = (w) => (REPERTOIRE.find((r) => w >= r[0] && w < r[1]) ?? REPERTOIRE[REPERTOIRE.length - 1])[2];

export const STATE_NAME = { qs: tr('quiet sleep'), as: tr('active sleep'), qa: tr('quiet awake'), aa: tr('active awake') }; // by the state's id (figures-womb.js)
export const hhmm = (h) => `${String(Math.floor(h) % 24).padStart(2, '0')}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')}`; // i18n-skip: digits

export function cards(inst, e) {
  const G = inst.geo(e);
  const out = [];
  const w = G.w, wk = Math.floor(w), M = G.M, cy = G.cy;
  const f = e.free;
  const sy = (pts) => pts.map(G.toW); // from the room's own frame to the page
  const cpt = (p, r) => { const q = G.toW(p); return { type: 'circle', x: q[0], y: q[1], r }; };
  const add = (c) => out.push({ standing: 'invented', ...c });
  // her body
  const back = [], front = [];
  for (let k = 0; k < G.her.back.length; k += 3) { back.push(G.her.back[k]); front.push([inst.skinDented(G.her.front[k][1], G), G.her.front[k][1]]); }
  add({
    id: 'mother', label: tr('Her body'),
    shape: { type: 'poly', pts: back.concat(front.reverse()) },
    what: tr('The outline of her body, from the neck to the thighs, seen from the side as she stands.') + ' ' + herWords(w) + ' ' + tr('Her bones show faintly under the line: the pelvis, the lowest bones of the spine and the lower ribs.'),
    setting: tr('the height of the womb by tape in 4,239 women; the line of her body, her posture and her ribs are drawn'),
    how: tr('No measured outline of a pregnant body through the weeks was used. What is measured is how high the top of the womb stands above the top of the pubic bone, along the belly with a tape (middle values: 16.0 cm at 16 weeks, 20.0 at 20, 24.0 at 24, 27.5 at 28, 31.5 at 32, 35.0 at 36, 38.0 at 40; 4,239 women in eight countries): her belly is drawn so that its line from the pubic bone to the top of the womb is that long at each of those weeks, and the womb lies in her where that puts it. A textbook has the womb growing out of the pelvis in the first three months, at the level of the navel at 20 weeks and between the navel and the lower tip of the breastbone at 28 to 30, with the organs of the belly pushed aside and its front muscles stretched. In pregnant women the middle of the weight of the trunk moves in front of the hips and the lower spine compensates (abstract), the ribcage changes shape and not volume (abstract), and the breasts grow, by about 145 mL at term (8 women). Those directions are drawn: how far her back curves, how far she leans back, how far the lower ribs open, the breast, and the whole line of her body are ours. The sacrum, the hip bone and the two lowest bones of the lumbar spine are traced from the CT of one adult woman and turned upright (the same bones chapter 12 draws); the bones above them are copies of one of them, set by us, and the ribs are our line. Where the womb stands before 16 weeks was not found, nor how far it sinks before labor, nor the place of the bowel, the stomach or the bladder, so none of these is drawn. At rest her heart beats about 79 times a minute at 10 weeks and about 87 at 40 weeks (pooled studies of pregnant women); her breathing is about 15 a minute and does not change. Her heart and the child’s are not locked together: measured in 195 women, no steady link at any week from 20 to 38.'),
    source: 'corpus note 37 §5, §6, §11; corpus note 54 §C (PAP16); Moore, Embryologie (growth of the uterus); corpus note 32 §3; corpus note 27 §6', // i18n-skip: citation
  });
  {
    const bn = herBones(w);
    add({
      id: 'bones', label: tr('Her bones'),
      shape: { type: 'poly', pts: bn.hip },
      standing: 'specimen',
      what: tr('The bones of her pelvis, faint under the line of her body: the hip bone with the pubic bone in front, the sacrum and the tail bone behind, and above them the lowest bones of the spine. They are the ones chapter 12 draws, turned upright. The pelvis tips a little forward as the weeks go on.'),
      setting: tr('one adult woman’s CT scan, bone only (preserved-specimen standing); how they stand in her, and everything above the fourth lumbar bone, are drawn'),
      how: tr('Traced from a CT scan of one adult woman (a public model, bone only, no cartilage or discs): the hip bone, the sacrum with its tail bone, the fifth and fourth lumbar bones. Her pelvis measures 10.7 cm from the front of the top of the sacrum to the back of the top of the pubic joint; the drawing enlarges the bones by an eighth so that it is 12 cm, the mean of 401 women scanned late in pregnancy, the same enlargement as in chapter 12. The bones above the fourth lumbar bone are copies of it, a little smaller toward the neck, turned and stepped up the back by us, and the ribs are our line. How a pregnant woman stands, her pelvis tipped and her lower back more curved, is described in words in the sources (abstracts); no measure of the angles was found, so the turn of the pelvis (from 15 degrees to 12) and the curve of the spine are ours.'),
      source: 'NIH 3D Print Exchange 3DPX-014841; corpus note 24 §4; corpus note 37 §6', // i18n-skip: citation
    });
  }
  if (G.her.tape) {
    const tp = G.her.tape.pts;
    const near = FUNDAL_NODES.some((n) => Math.abs(n[0] - w) < 0.5);
    const cm = (interp(FUNDAL_NODES, w) / 10).toFixed(w % 1 ? 1 : 0);
    add({
      id: 'tape', label: tr('How high her womb stands'),
      standing: near ? 'woman' : 'animal',
      shape: { type: 'poly', pts: tp.map((q) => [q[0] + 4, q[1]]).concat(tp.map((q) => [q[0] + 26, q[1]]).reverse()) },
      what: tr('From the top of the pubic bone, along the belly, to the top of the womb: about {cm} cm at this week (a tape measure, the middle value of 4,239 women).', { cm: fmtNum(Number(cm)) }) + (near ? '' : ' ' + tr('This is not one of the weeks that were reported separately; the line between two of them is straight.')),
      setting: tr('living women, tape along the belly, 4,239 women in eight countries; the belly it follows is drawn'),
      how: tr('Symphysis-fundal height, measured with a tape from the top of the pubic bone to the top of the womb in women whose dates were fixed by an early scan: median 16.0 cm at 16 weeks (3rd to 97th centile 13.0 to 18.5), 20.0 at 20 (17.0 to 22.5), 24.0 at 24, 27.5 at 28, 31.5 at 32, 35.0 at 36 (31.5 to 38.5), 38.0 at 40 (34.0 to 42.0). It is a length along the skin, not a straight height, and the numbers were hidden from the person measuring. The belly here is drawn so that its line is that long from the pubic bone to the skin over the top of the womb; the weeks between the reported ones are a straight line of ours.'),
      source: 'corpus note 37 §4 (PAP16 Table 2); corpus note 54 §C', // i18n-skip: citation
    });
  }
  {
    const wallPts = [];
    const ts = [-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9], inner = ts.map((t) => G.toW([(G.b + G.wt) * Math.cos(t), (G.a + G.wt) * Math.sin(t)]));
    inner.forEach((q) => wallPts.push(q));
    inner.slice().reverse().forEach((q) => wallPts.push([inst.skinDented(q[1], G), q[1]]));
    add({
      id: 'wall', label: tr('The belly wall'),
      shape: { type: 'poly', pts: wallPts },
      what: tr('The wall of her belly between the hand and the water: skin, fat, muscle and the wall of the womb itself, drawn about 3.3 cm thick in all. The womb’s own wall is only about 0.65 cm of that, the skin 0.2 cm, the muscle about 0.5 cm, and the fat the rest, about 2 cm.'),
      setting: tr('a model of light through the wall; the womb’s wall from ultrasound in 294 women at term'),
      how: tr('In a model of how light passes through the belly in the last months the whole wall, skin to the inside of the womb, was put together from published values: skin 0.20 cm, fat 1.0 to 2.5 cm, muscle 0.48 cm and the womb wall 0.60 cm, 2.28 to 3.76 cm in all. The drawing uses the middle, 3.3 cm: the skin, the muscle and the womb’s wall as given (0.65 cm for the womb’s wall, from the ultrasound below) and the fat as what is left, about 2 cm. The womb’s own wall, in 294 women at term, was 0.64 cm at 20 weeks, 0.67 at 25 and 0.69 at 30, “approximately constant” while its volume went from 1.5 to 4.2 liters. The values are for the last months; the same thickness is drawn in the earlier weeks. A textbook adds that the muscles of the front of the belly are stretched. No one has measured what a hand’s pressure does at the child: how much force, how far the wall moves, or how much reaches the water. Stroking certainly moves the wall, the womb and the water.'),
      source: 'corpus note 34 §11, §2 row 1.13; corpus note 37 §SOK10; corpus note 54 §C, §7', // i18n-skip: citation
    });
  }
  // the womb: its rise, its volume, its tightenings
  const fh = w >= 16 ? interp(FUNDAL_NODES, w) / 10 : null;
  const ring = ringPts(0, 0, G.b + G.wt, G.a + G.wt, 36, G.bulges).concat(ringPts(0, 0, G.b, G.a, 36, G.bulges).reverse());
  add({
    id: 'room', label: tr('The room'),
    shape: { type: 'poly', pts: sy(ring) },
    what: (w < 22
      ? tr('The wall of the womb, the room the child has. At 10 weeks the child lies in a sac with space all round it; the room closes in as the weeks go.')
      : tr('The wall of the womb, now close round the child. From 22 to 25 weeks the child can no longer lie on its back, and one or both feet are almost always against the wall.'))
      + (fh ? ' ' + tr('The top of her womb is about {n} cm above the pubic bone at this week, measured with a tape along the belly.', { n: fmtNum(Number(fh.toFixed(0))) }) : '')
      + ' ' + tr('The wall itself stays about 0.65 cm thick while the womb grows, and a foot pressing on it can be seen to push it out.'),
    setting: tr('the child, the water, the placenta and the cord are measured; the room is drawn; the height of the womb by tape in 4,239 women; its wall by ultrasound in 294 women at term'),
    how: tr('No source gives the size of a pregnant womb week by week, and no measured picture of one through the weeks was found, so the room is ours. What is measured is the child (lengths, weights), the water, the placenta and the cord; from 16 weeks the room’s height is found from the tape (below) with its lower pole in the pelvic inlet, and its width is a ratio of the height (0.85 to 30 weeks, 0.62 at 40 as in chapter 12). At 40 weeks it is 38 cm high and 24 cm wide outside, chapter 12’s womb being 36 by 23. Where a limb or the head reaches past the water the wall is drawn to give a little. The height of the womb above the pubic bone, by tape, median: 16.0 cm at 16 weeks, 20.0 at 20, 24.0 at 24, 27.5 at 28, 31.5 at 32, 35.0 at 36, 38.0 at 40 (4,239 women in eight countries); it is a tape along the belly, not a straight height: her belly is drawn so that its line from the pubic bone to the top of the womb is that long. The womb’s volume (a model on ultrasound of 294 women at term): 1.46 liters at 20 weeks, 2.64 at 25, 4.19 at 30. Its wall: 0.64 cm at 20 weeks, 0.67 at 25, 0.69 at 30, “approximately constant.” The womb lies with its back pressed against the spine. Ultrasound in women found that by 22 to 25 weeks the child can no longer lie on its back. How far the room leans forward in her and where its lower pole lies are ours (the height is found from the tape).'),
    source: 'corpus note 14 §6; corpus note 07 §2e; corpus note 37 §PAP16, §SOK10; corpus note 54 §C', // i18n-skip: citation
  });
  if (G.bh > 0.2) {
    add({
      id: 'tightening', label: tr('A tightening of the womb'),
      shape: { type: 'poly', pts: sy(ring) },
      what: tr('The womb tightens and lets go. They are most often not felt. Most hours have none; here one comes about every minute and a half so that you can see it.'),
      setting: tr('recorded at home from 20 weeks (abstract); the tightening drawn is ours'),
      how: tr('Braxton Hicks tightenings, recorded in pregnant women at home from 20 weeks: none at all in 73% of the hours, fewer than 4 an hour in 96%; in the busiest hours (the 95th centile) 1.3 an hour at 21 to 24 weeks, rising to 4.9 at 38 to 40, two thirds of them at night from 24 weeks (abstracts). Textbooks say they may begin much earlier and are usually not felt until the second or third trimester. In women at term who felt them, the child’s heart rate was 135 against 128 a minute in 50 women; nothing before 20 weeks was found. How long one lasts in a woman is not held; in pregnant sheep such tightenings last three to fifteen minutes and narrow the lamb’s chest by up to a third. What it does to the child is not drawn.'),
      source: 'corpus note 32 §6; corpus note 54 §C (MOO94, RAI23, LAV22, ABA22); corpus note 69 (NAT)', // i18n-skip: citation
    });
  }
  // the membranes: two sacs, then one
  add({
    id: 'sacs', label: w < 16 ? tr('The two sacs') : tr('The membranes'),
    shape: { type: 'poly', pts: sy(arcPts(G.sox, G.soy, G.sacRx + 5, G.sacRy + 5, 36).concat(arcPts(G.sox, G.soy, G.sacRx - 5, G.sacRy - 5, 36).reverse())) },
    what: w < 16
      ? tr('The child lies in an inner sac (the amnion) inside the outer sac (the chorion), with a thin space between. Around 14 to 16 weeks the inner one grows out to meet the outer and they fuse.')
      : tr('The inner sac and the outer one have fused into one lining for the womb. It holds the water, and the child, the placenta and the cord lie inside it.'),
    setting: tr('living women, ultrasound (the fusion); the shapes are drawn'),
    how: tr('In 325 healthy women scanned at 16 weeks, 28% (91) still showed a space between the two; at 37 to 42 weeks all were fused. The outer sac at 10 weeks measured 46.5 mm across (middle value of 30,416 pregnancies, IVF-dated). Twins are not drawn here. In a pregnancy with twins, touching through the membrane between the two begins from 9 to 13 weeks (all pairs with one placenta by 12, all pairs by 13) and by 20 to 25 weeks about a third of their movements touch the other (30 pairs, ultrasound); five pairs scanned at 14 and 18 weeks made movements aimed at the other child, slower to stop than movements to the wall (abstract). Whether they mean anything social by it, researchers disagree: one observer found some twins showed no reaction to the strongest kicks.'),
    source: 'corpus note 31 §3a, §3c; corpus note 14 §4; corpus note 34 §8; corpus note 54 §B', // i18n-skip: citation
  });
  // the yolk sac, in its last weeks
  const YK = inst.yolkOf(G);
  if (YK) add({
    id: 'yolk', label: tr('The yolk sac'),
    shape: cpt(YK.V, Math.max(YK.yr, 8)),
    what: tr('The yolk sac, a small pear-shaped remnant about {mm} millimeters across, floating free in the space between the inner and the outer sac and never touching the outer one.', { mm: fmtNum(Number((YK.yr * 2).toFixed(1)), { minimumFractionDigits: 1 }) }) + ' ' + (w < 11 ? tr('A short tail of its vein is all that is left of the stalk, and it fades in this week.') : tr('Its stalk is gone.')) + ' ' + (w >= 12 ? tr('It shrinks from about 10 weeks from the last period and on scans it is mostly not seen after 12; here it goes out of the picture at 13.') : tr('It shrinks from about 10 weeks from the last period and on scans it is mostly not seen after 12.')),
    standing: 'invented',
    setting: tr('size: living women, ultrasound (week 10: median of 799 IVF pregnancies; week 12: a review citing an older study); the shape and the place are ours'),
    how: tr('Week 10: 5.3 millimeters (799 IVF pregnancies, ultrasound). A review citing an older scan study has a peak of nearly 6 millimeters at 10 weeks and "just over 4" by 12, which is drawn; two other scan papers have the size falling after 10 or after 11 weeks, one has it rising still to 5.0 millimeters at 11 weeks in 82 women, and a textbook photograph of week 10 shows a pear-shaped remnant of about 5 millimeters. Ten sacs from terminations showed signs of degeneration after 9 weeks (weeks of gestation); the layer that goes first is not stated in the summary. On scans the sac is not seen after 12 weeks in one study, and in another 25 of 282 women still had a large one (5.6 millimeters or more) at 12 weeks to 13 weeks and 6 days, so one choice is drawn: there at 12, gone at 13 (the scan papers named here were read from the summary only). Preserved embryos of 11 to 20 millimeters (stages 17 to 19) often had no sac remnant left, a different count from the scans; the two are not reconciled. The vitelline circulation is over by about 10 weeks (one abstract; a textbook has the duct entirely regressed by then), and one series of preserved embryos found the free vein at 9 to 10 weeks in data it has not published; the tail fades over the week after 10 here, which is ours. Textbooks keep a small remnant near the cord\'s insertion to about week 20, and in rare cases to term. Calcified or abnormal sacs seen in miscarriages are not drawn.'),
    source: 'corpus note 55 §B1, §B2, §C1, §E; corpus note 31 §3a, §3b; Jauniaux et al. 1991; Stampone et al. 1996; Tan et al. 2012; Marin et al. 2021; De Guzman et al. 2021; Jin et al. 2022; Moore, Embryologie', // i18n-skip: citation
  });
  // the water
  add({
    id: 'water', label: tr('The water'),
    shape: { type: 'poly', pts: sy(arcPts(G.sox, G.soy, G.amRx * 0.9, G.amRy * 0.9, 24)) },
    what: tr('The water around the child (amniotic fluid).') + ' ' + fluidWords(w) + ' ' + tr('The child swallows it and its own urine enters it from about 11 to 14 weeks; near term about 700 to 900 mL a day passes by one estimate, and a textbook says the whole is replaced every 3 hours.'),
    setting: tr('worked out from 12 studies (705 pregnancies); the turnover is textbook and cited, and the arithmetic is ours'),
    how: tr('Middle values: 8 weeks 12 mL, 12 weeks 59, 16 weeks 180, 20 weeks 373, 24 weeks 591, 28 weeks 773, 33 weeks 873 (340 to 2,243), 36 weeks 837, 40 weeks 670 (261 to 1,722). They are worked out from the authors’ equation, not measured at each week; the weeks are counted as the papers count them, which they do not define. Measured at term in 17 women at cesarean: median 450 mL (250 to 953). The sources disagree on the peak: 931 mL at 33.8 weeks, 873 at about 33, or a plateau from 22 to 39 weeks. Turnover: Sadler says the volume is replaced every 3 hours; Piontelli cites swallowing turning over 60 to 70% of the water’s protein a day; a review says the child swallows about 500 mL a day in the third trimester (no measured value by week was found), a textbook about 400 mL a day from the fifth month. Urine measured by 3D ultrasound in 120 women (abstract): 12.3 mL an hour at 25 weeks, 14.4 at 30, 56.1 at 35, 90.7 at 40, which is about 2.2 liters a day at term and does not fit the 670 mL held, so the daily figure is left as the sources give it. The water does not stand still: the child moves in it, breathes it in and out of its lungs in bouts and swallows it. No flakes of vernix are drawn in it: the sources do not say. How much water there is cannot simply be seen: at 15 to 23 weeks, examiners and the usual ultrasound measures recognised normal amounts, but the examiners found only half of the low ones and the measures about a third, and each found one of five high ones (42 pregnancies, checked by dye dilution).'),
    source: 'corpus note 27 §8; corpus note 23 §7; corpus note 31 §7; corpus note 54 §A, §C (SAD, PIO10, MAG14, PEI11)', // i18n-skip: citation
  });
  // the placenta
  const pp = inst.placentaPoly(G);
  add({
    id: 'placenta', label: tr('The placenta'),
    shape: { type: 'poly', pts: sy(pp) },
    what: w < 16
      ? tr('The placenta, a plate on the wall of the outer sac where the villi stay. Before 16 weeks no size is held. Her blood flows freely among its villi only from about 10 to 12 weeks.')
      : tr('The placenta, about {n} cm across on this line. It grows from about 200 cm³ at 16 weeks to about 1,000 cm³ at term. The child can touch it: from 16 to 18 weeks it explores the wall and the placenta with its hands, and its tongue licks the placenta and the cord from 23 to 25 weeks.', { n: fmtNum(Math.round(G.E / 10)) }),
    setting: tr('living women, MRI (volume and extent from 16 weeks); the place and the shape are drawn'),
    how: tr('In 169 healthy women (261 to 269 MRI scans), the volume was about 200 cm³ at 16 weeks and about 1,000 cm³ at term, and the greatest extent 110 mm at 16 weeks and 200 mm at term. Only these two ends are measured: the weeks between are a straight line of ours. Thickness is contested: MRI says 42 to 58 mm from 16 to 40 weeks, ultrasound pooled from 20 studies 18 to 40 mm; the picture follows the ultrasound. Textbooks give 15 to 25 cm across and 500 to 600 g at term. Her blood flows continuously among the villi in every pregnancy examined from 11.7 weeks, never before (Doppler, abstract). It is drawn on the back wall all the way: in women whose placenta lay low, it still lay low at delivery in 12% of those scanned at 15 to 19 weeks and in 73% of those scanned at 32 to 35 (714 pregnancies, abstract); that is the edge of a low placenta, not a placenta that travels, and nothing was found for a placenta high on the wall. Exploring the wall and the placenta was “exceptional before 16 to 18 weeks” (ultrasound, one observer).'),
    source: 'corpus note 31 §4c, §3d; corpus note 07 §2f; corpus note 54 §A, §B, §C (DAS02, PIO10)', // i18n-skip: citation
  });
  // the cord
  add({
    id: 'cord', label: tr('The cord'),
    shape: { type: 'poly', pts: sy((() => { const r = inst._cord ?? inst.cordRouteOf(G); const t = Math.max(7, 1.6 + 5.5 * smoothstep(10, 36, w)); return r.map((p) => [p[0], p[1] - t]).concat(r.slice().reverse().map((p) => [p[0], p[1] + t])); })()) },
    what: (w < 28
      ? tr('The cord, from the child’s belly to the placenta, carrying blood to and from the child. Its length before 28 weeks is drawn; no measured value is held.')
      : tr('The cord. At birth at this week its middle length was about {n} cm. It is drawn that long, in loose waves.', { n: fmtNum(Math.round(interp(CORD_NODES, w) / 10)) }))
      + (w >= 24 ? ' ' + tr('From 24 to 25 weeks the child grasps it when it strikes the palm, for 4 to 6 seconds.') : ''),
    setting: tr('measured after birth in 797,096 births in Norway; the course in the womb is drawn; the grasp is seen on ultrasound'),
    how: tr('Cord length at birth, by the week of birth: 28 weeks 40.5 to 42.1 cm, 32 weeks 46.3 to 49.0, 36 weeks 51.9 to 55.5, 40 weeks 57.5 (first girl) to 62.1 (later boy), 5th to 95th percentile about 40 to 85 cm. The old textbook figure of 50 to 60 cm is the lower half of what was measured. Fastest growth is from 31 to 39 weeks, 1.4 to 1.9 cm a week (47,284 births, Finland). Lengths for 17 to 21 weeks were extrapolated and are not used. The jelly in it: its cross-section grew from 16.3 mm² at 13 weeks to 100 at 24 and 131 at 32 weeks, and stayed there to term (2,189 pregnancies, ultrasound). At term the cord carries about 0.2 coils to the centimeter, mostly left-handed, 7 to 1 over right (delivered cords, abstracts). Drawn as a gentle twist with a turn every 5 cm; the look is ours. Grasp: the cord is held when it strikes the palm from 24 to 25 weeks, 4 to 6 seconds, with no reaching for it before 25 (ultrasound, one observer); an MRI at 27 weeks showed the child handling and even squeezing it; a squeeze may slow its heart by 15 to 60 beats (cited, a review). How often it happens is not held; one grasp about every 70 seconds is ours.'),
    source: 'corpus note 23 §3; corpus note 27 §9; corpus note 31 §6c; corpus note 54 §A, §C (PIO10, EIN21, BAR11, STR94)', // i18n-skip: citation
  });
  // the child
  add({
    id: 'child', label: tr('The child'),
    shape: { type: 'poly', polys: [G.B.trunk, G.B.head, G.B.polys.legN, G.B.polys.armN].map(sy) },
    what: tr('The child at {wk} weeks from the last period, about {crl} from crown to rump.', { wk: fmtNum(wk), crl: inst.crlWords(w) }) + ' ' + weightWords(w) + ' ' + proportionWords(w) + ' ' + tr('Its lengths are those measured where a table holds them; its outline and its posture are drawn by us.'),
    setting: tr('living women, ultrasound (sizes); the body outline is drawn'),
    how: tr('No week-by-week body surface exists at any license, so the shape is ours: one jointed figure drawn from proportion (head, spine, shoulder, elbow, wrist, hip, knee and ankle, with the outline drawn round them). Its sizes are measured where a table holds them: from 14 weeks the head, belly, thigh bone and upper-arm bone (middle values of 1,362 women in ten countries; shafts only, so the soft ends and the joint are added by us at a tenth), and before it the textbook half for the head at 10 weeks and a line of ours for the rest. The shin, forearm, hand and foot are drawn against those bones by ratios of ours (the foot as long as the thigh bone, as the clinic’s rule has it). Lengths come from a textbook table in four-week steps, counted there from fertilization and moved here two weeks on; between the steps the line is ours. At 10 weeks the middle value was 34.5 mm (30,416 pregnancies dated by IVF). Weights are worked out from ultrasound by a formula, not weighed: 14 weeks 90 g, 20 weeks 330, 24 weeks 665, 28 weeks 1,189, 32 weeks 1,901, 36 weeks 2,745, 40 weeks 3,617 (1,362 women, 10 countries). Weighed at birth at 40 weeks: girls 3,336 g, boys 3,519 g. Round the head: 100 mm at 14 weeks, 173 at 20, 264 at 28, 296 at 32, 321 at 36, 342 at 40. Proportions (textbook, two weeks added): the head is about half of the length at 11 weeks, and head and belly are about the same round at 38. Fat is about 3.5% of the weight at 28 to 31 weeks, 8% at 32 to 36 and about 16% at term, laid down at about 14 g a day at the end (textbook). Brown fat forms at about 22 weeks, mostly low in the neck, behind the breastbone and round the kidneys. Which way up it lies: of 4,024 women scanned from 28 weeks on, 24.4% of the children were breech at 28 weeks and 3.7% at 37 (abstract); some of the rest lie across, the abstract does not say how many; no share was found before 28 weeks. One course is drawn here: the child turns head down at about 26 to 29 weeks. It is neither the usual nor the right one; a child may turn earlier, later or not at all.'),
    source: 'corpus note 07 §2e; corpus note 23 §2e–f; corpus note 31 §3a; corpus note 54 §A, §C (HIL90, MOO, SAD)', // i18n-skip: citation
  });
  // what the child looks like on the surface
  add({
    id: 'skin', label: tr('Its skin and hair'),
    shape: { type: 'poly', pts: sy(G.B.trunk) },
    what: skinWords(w),
    setting: tr('textbooks of embryology (Moore, Sadler, Larsen), weeks two added; read from preserved fetuses and descriptions, not measured on living children'),
    how: tr('Skin: thin and red with vessels shining through, wrinkled and dark pink to red at 23 to 27 weeks for want of fat beneath it (Sadler, Moore), pink and smooth with rounded limbs at 32 to 36. First lanugo (fine, unpigmented hair) in the 12th week from fertilization, 14 here (Larsen, Moore); abundant at 19 to 22 and the body wholly covered by 22, with head hair and eyebrows clearly visible. When it goes is disputed: “mostly shed before birth” (Larsen), “shed at the time of birth” (Sadler), “at birth or soon after” (Moore); it is kept here to term. Vernix, a greasy white coat of oil and shed skin cells that keeps the skin from drying, is described from 19 to 22 weeks (Moore) or “by the end of intrauterine life” (Sadler): the timing is contested. Fingernails are formed at 26 weeks, toenails at 28. The ear is nearly in its final place and the eyes face forward at about 18 weeks. Lashes: the hair follicles of eyebrows and eyelids are laid down early; when lashes show was not given, so these are ours. Pencil strokes, color and where the vernix lies are drawn; none of it is measured.'),
    source: 'corpus note 54 §C rows lanugo, vernix, skin and fat, nails, ears; corpus note 07 §2e', // i18n-skip: citation
  });
  // the repertoire of these weeks
  add({
    id: 'repertoire', label: tr('What it does at this age'),
    shape: cpt([G.B.bounds.x, G.B.bounds.y], G.B.bounds.r * 0.9),
    what: repertoireWords(w),
    setting: tr('living women, ultrasound; mostly 11 to 12 children scanned in one group in Groningen up to 20 weeks, another observer’s 30 children a week, and 4D studies of 15 to 25 children'),
    how: tr('Most movement figures come from one group’s 11 or 12 children, scanned for an hour in the late afternoon with the older 2D machines up to about 20 weeks; the figures after 20 weeks are the same children or other small groups, and many come from abstracts only. Where observers differ (hiccups, yawns, breathing, swallowing) the differences are in the cards. How a movement looks, which week-by-week body outline it moves, and how often the rare ones come in the picture are ours. Rates by the hour are real; here a startle comes every 25 to 75 seconds, not every two to five minutes. No count of movements a day by week was found; only the clinical rule of thumb of fewer than 3 an hour or fewer than 10 in 12 hours as a reason to ask.'),
    source: 'corpus note 54 §A; corpus note 27 §2; corpus note 14 §1', // i18n-skip: citation
  });
  // hearts
  const lg = inst.legendRows(G);
  add({
    id: 'hearts', label: tr('The beating marks'),
    shape: ((B) => screenRect(e, B.x0, B.y - 18, B.x1, B.y + 30))(inst.legendBox(e, G, 0, 1)), // the hit area of the legend's two hearts
    what: tr('{child}; {her}. The marks beat at those rates in real time, whatever the clock.', { child: lg[0].t, her: lg[1].t }),
    setting: tr('living women; the child’s rate from ultrasound, hers at rest'),
    how: tr('The child’s heart: 174 a minute at 10 weeks, falling to about 155 by 14 weeks (abstract only); no value is held for 14 to 20 weeks; about 141 before 28 weeks and about 136 at term (mixed-risk pregnancies). Her heart at rest: 79 a minute at 10 weeks to 87 at 40 (pooled). The two are not locked together: no systematic link within 100 seconds at any week from 20 to 38 (195 women). Movement is not followed by a rise in the child’s heart rate before about 20 to 22 weeks. There is no sound here; the marks are only the beat.'),
    source: 'corpus note 32 §2, §3; corpus note 27 §6b; corpus note 54 §A', // i18n-skip: citation
  });
  // the strip
  const sp = inst.stripSpec(e, G);
  add({
    id: 'strip', label: tr('The weeks'), standing: 'woman',
    shape: screenRect(e, sp.x0 - 12, sp.y - 40, sp.x1 + 12, sp.y + 14),
    what: tr('The weeks, counted from the last period. Drag the mark, or use the arrow keys, to go back and forth.'),
    setting: tr('the marks come from studies in living women'),
    how: tr('About 12 weeks: her blood flows freely among the villi (Doppler, abstract). 16 weeks: the placenta is about 200 cm³ (MRI). 21 weeks: the first week in which more arm, head and mouth movement to a stroked belly was measured (21 to 33 weeks pooled, one laboratory; the authors read it as 21 to 25 but found no difference between the younger and the older). 22 to 25 weeks: the child can no longer lie on its back. 28 weeks: when the share of breech children is first counted, 24.4% (abstract); the drawn child turns about now. About 33 weeks: the most water (sources disagree). From 36 to 38 weeks: true states of rest and waking (first reported at 38, then 36).'),
    source: 'corpus note 31 §3d, §4c; corpus note 34 §2; corpus note 14 §6; corpus note 27 §3, §8; corpus note 54 §A', // i18n-skip: citation
  });
  // movements that are happening now
  const head = cpt(G.B.headC, G.B.headR * 1.2);
  const body = cpt([G.B.bounds.x, G.B.bounds.y], G.B.bounds.r);
  const evt = (id, label, shape, what, setting, how, source) => add({ id, label, shape, what, setting, how, source });
  if (M.hiccBout) evt('hiccup', tr('A bout of hiccups'), body, tr('The whole body jerks, with no sound and no opening of the mouth, once every second or two, for a few seconds and then a while of none.'), tr('living women, ultrasound; 12 children scanned weekly, and 30 children a week by another observer (Piontelli)'), tr('From 11 to 17 weeks the middle count was about 100 an hour, up to a fifth of the time, with 1 to 3 seconds between; the longest bout seen lasted 6 minutes 16 seconds (at 17 weeks); another observer saw them from 9 weeks, most at 11, up to 60 a minute, never with breathing or swallowing. One study of 50 children scanned 10 minutes each found hiccups in only 22% of them, at most 2 in 10 minutes, at 11 to 14 weeks: the sources disagree. Here a bout comes about every minute and lasts 9 seconds; the jerk is ours.'), 'corpus note 27 §2c, §2g; corpus note 14 §1; corpus note 54 §A'); // i18n-skip: citation
  if (M.startle > 0.2) evt('startle', tr('A startle'), body, tr('A quick throwing out of the arms and legs, and a settling back. It is seen from about 8 weeks and is common to 20.'), tr('living women, ultrasound; 12 children scanned weekly for an hour, 16 to 18 h, 2D'), tr('The middle count, read off a figure (plus or minus 2): about 42 an hour at 9 weeks, about 30 at 10, about 14 an hour from 14 to 19 weeks; startles were present in every session to 20 weeks. They are not counted after 20 weeks, so none is drawn. Whether a startle leads on to a general movement is disputed: in a count of 2,210 startles near general movements there was “no special relationship”; a review says they “often induce” one. Here a startle comes every 25 to 75 seconds, far more often than counted, and none follows another by design.'), 'corpus note 54 §A (DV85, EIN21)'); // i18n-skip: citation
  if (M.stretch > 0.2) evt('stretch', tr('A stretch'), body, tr('The arms go up and the legs straighten, the head tips back, and the child settles again.'), tr('living women, ultrasound, 12 children scanned weekly'), tr('Stretches were seen from 10 weeks 2 days to 15 weeks 2 days: in the 12 children, 4, 4, 1, 3, 9 and 2 of them at 10, 11, 12, 13, 14 and 15 weeks. They are not reported after that, so none is drawn. Here one comes about every minute; the look is ours.'), 'corpus note 54 §A (DV85)'); // i18n-skip: citation
  if (M.tumble > 0.15 || M.somer > 0.15) evt('turning', M.somer > 0.15 ? tr('A somersault') : tr('A change of position'), body, M.somer > 0.15 ? tr('The child turns right over in the water. Somersaults were seen at about 20 weeks, and turning over becomes rarer after 20 to 22 weeks as the room goes.') : tr('The child turns to lie another way, in as little as 2 seconds.'), tr('living women, ultrasound; 11 or 12 children scanned weekly and 30 children a week'), tr('Changes of position an hour rise from 10 weeks to a peak at 13 to 15 weeks, up to about 20 an hour (read off a figure), and fall after it, which the authors tie to the room running out; a whole change can take as little as 2 seconds. Another observer saw the whole body turning to about 20 weeks, sliding along the wall at 17, somersaults at 20, and fewer after 20 to 22 weeks. Twenty an hour would be one in three minutes; here one comes about every 20 seconds at the peak. How a turn looks is ours.'), 'corpus note 27 §2d; corpus note 14 §1; corpus note 54 §A'); // i18n-skip: citation
  if (M.brace > 0.3 || M.push > 0.1) evt('feet', M.brace > 0.7 && w >= 22 ? tr('Its feet on the wall') : tr('Feet on the wall'), body, w >= 22 ? tr('One or both feet rest against the wall of the womb, and every so often the legs push and let go. Late in pregnancy the push can be seen and felt from outside.') : tr('The child braces its feet on the wall, crouches and pushes for 6 to 10 seconds, then lets go all at once.'), tr('living women, ultrasound, 30 children scanned a week (Piontelli); one observer'), tr('Feet are on the wall from 14 to 15 weeks, “ridged” by 14, stepping against it and cycling; a crouched push of 6 to 10 seconds followed by a sudden release, a “locust” jump, was seen at 16 weeks. From 22 to 25 weeks one or both feet are “almost invariably” against the wall. The stronger the kick the more the wall gives: the wall’s give is drawn, its size is ours, and so are the angles of the legs. A smaller, stronger movement late is the rule drawn here: the sources say there is less room, not how hard the kicks are.'), 'corpus note 14 §2, §6; corpus note 54 §A'); // i18n-skip: citation
  if (M.yawn > 0.2) evt('yawn', w >= 25 ? tr('A yawn') : tr('A first yawn'), head, w >= 25 ? tr('The mouth opens wide, the brows rise, the forehead folds, and for 8 to 10 seconds all the other movement stops.') : tr('The mouth opens slowly and closes again. The mature yawn, with the brows raised, is seen from about 25 weeks.'), tr('living women, ultrasound; 12 children scanned weekly; 30 children a week by another observer'), tr('Yawns: first seen at 11 weeks 3 days (2 yawns among 12 children at 11 weeks, 1 at 12, 3 at 13, 5 at 14); another observer saw none before 15 weeks and the mature form at about 25, mouth wide, brows raised, forehead wrinkled, 8 to 10 seconds, all other activity stopping; a review gives 9 to 13 seconds for the slow opening. So the first date is contested and the yawn is drawn from 15 weeks. It is not known how often: one every 97 seconds (140 before 25 weeks) is ours.'), 'corpus note 54 §A (DV85, PIO10, EIN21)'); // i18n-skip: citation
  if (M.handToFace > 0.3 || M.handToFaceFar > 0.3) evt('handface', w < 14 ? tr('A hand at the face') : tr('A hand to the face'), head, w < 12 ? tr('A hand reaches the face and rubs the temple or the forehead.') : tr('A hand goes to the face and the mouth and comes away. The palm and the back of the hand both touch it.') + (w >= 24 && w < 37 ? ' ' + tr('The mouth often opens before the hand arrives.') : tr('')), tr('living women, ultrasound (11 to 12 children scanned weekly; 25 children, 4D, abstract)'), tr('Hand to face was first seen at 10 weeks 0 days in the earliest of 11 children; it was “rather common and clearly visible from 12 weeks,” and all kinds of hand-to-head movement from 13 weeks (hand to head, mouth, near the mouth, eye, ear). Scratching the temples and forehead is seen at 10 to 13 weeks, and the crown rarely, as it is poorly supplied with nerves. From 24 to 36 weeks the share of hands to the mouth that the mouth opens for first rose about 8% with each week (15 children, abstract). At 14, 18 and 22 weeks the arm’s way to the mouth differed from its way to the eye, which the authors read as planning; that reading is theirs (8 children, abstract). The hand’s tempo is ours: one cycle in 34 seconds.'), 'corpus note 54 §A (DV82, DV85, PIO10, KUR03, REI14, ZOI07)'); // i18n-skip: citation
  if (M.suck > 0.1) evt('suck', tr('Sucking and swallowing'), head, tr('The mouth works in short bursts: sucking and swallowing, or a thumb held in the mouth.'), tr('living women, ultrasound; 11 to 12 children scanned weekly; 30 a week by another observer'), tr('Sucking and swallowing were first seen at 12 weeks 4 days to 14 weeks 4 days, but “at no age did all fetuses” do them up to 19 weeks; another observer found them in every child from 18 to 20 weeks and not in every one before 15 to 16. Bursts last 4 to 6 seconds. A thumb in the mouth for a second or two is seen to 25 weeks, sustained thumb-sucking “is not frequent”; coordinated sucking comes between 30 and 40 weeks, immature at 32 to 34, joined in bursts at 34 to 36. One study found the child sucks the right thumb more, from 15 weeks to term; it is contested, and no side is drawn here. A review says the child swallows about 500 mL a day in the last three months (no measured volume by week was found).'), 'corpus note 54 §A (DV82, DV85, PIO10, HEP91, HEP05)'); // i18n-skip: citation
  if (M.breathBout > 0.3) evt('breathing', tr('Breathing movements'), body, tr('The chest and belly rise and fall in a bout of a few seconds. Water, not air, moves in and out of the lungs.'), tr('living women, ultrasound; 12 children scanned weekly; 20 women watched for 24 hours (abstract)'), tr('First seen at 10 weeks 2 days; 2% of the time at 10 weeks and 6% at 19; every child from 13 weeks, 15 to 194 an hour, 208 an hour at 19 weeks; slow at 10 to 11 weeks (2 to 3 seconds apart) and below a second after 15; “paradoxical,” the chest drawing in while the belly goes out; regular only in rest, from 15 to 18 weeks. At 30 to 31 weeks breathing rose in the second and third hour after meals, following the rise in her blood sugar (20 women, 480 hours, abstract). At 38 to 39 weeks the dips before lunch and supper were gone, and breathing was least between 19 h and 24 h and rose from 4 h to 7 h while she slept, not tied to her blood sugar. A share of 30% at 34 to 35 weeks comes from 6 women on steroid treatment and is not drawn. Alcohol at 0.25 g per kg almost stopped it within 30 minutes (11 women). Bouts are drawn about every 45 seconds, more often than the few percent of the time that was measured.'), 'corpus note 54 §A (DV85, PIO10, PAT80, PAT81)'); // i18n-skip: citation
  if (M.smile > 0.3) evt('smile', tr('The corners of the lips drawn up'), head, tr('For a second or two the corners of the mouth are pulled up. Ultrasound reports call it a smile; what was seen is the movement, and nothing is said of what the child feels.'), tr('living women, 3D and 4D ultrasound; 10 women scanned from 10 to 25 weeks'), tr('The face is “impassively blank” before 14 to 16 weeks; a first lip-corner pull is seen occasionally at 15 to 16 weeks and more regularly at 18 to 20, mostly in rest; each look lasts 1 to 3 seconds. The observers coded movements the way adult and infant faces are coded “while withholding the emotional meaning.” Two children scanned at 24 to 35 weeks showed combinations of three or more movements in 7 to 69% of the time, and “cry-face” and “laughter-face” patterns in up to 42% and 35%: those are the coders’ labels, not feelings.'), 'corpus note 54 §A (PIO10, REI11)'); // i18n-skip: citation
  if (M.lid > 0.3) evt('lid', tr('An eye open for a moment'), head, tr('The lid lifts briefly. The eyelids were fused shut; they cannot open before 23 to 24 weeks, and then only now and then and for a moment.'), tr('living women, ultrasound; textbooks'), tr('Eyelids: cannot open before 23 to 24 weeks, then opening only rarely and for a moment until near birth (30 children a week, one observer); blinking at 23 to 26 weeks (a review); the textbooks say they begin to open in a fetus of 25 weeks and open in the 26th week from fertilization, that is 27 to 28 weeks from the last period; another paper says partly open at 26 weeks after conception, the same 28. The sources disagree by up to five weeks, and the weeks are counted from different zeros. The lids are drawn closed to about 26 weeks and open briefly after that.'), 'corpus note 54 §A, §7 (PIO10, EIN21, MOO, DON20)'); // i18n-skip: citation
  if (M.grasp > 0.3 && G.grasped) evt('grasp', tr('A hand round the cord'), cpt(G.grasped, 18), tr('The child holds the cord in one hand for a few seconds when it comes across the palm.'), tr('living women, ultrasound (24 to 25 weeks); one MRI at 27 weeks'), tr('See the cord’s card: from 24 to 25 weeks, 4 to 6 seconds, only when the cord strikes the palm; at 27 weeks it handled and squeezed it in an MRI.'), 'corpus note 54 §A (PIO10, EIN21)'); // i18n-skip: citation
  if (M.wallTouch > 0.3 && G.touchedWall) evt('walltouch', tr('A hand on the wall'), cpt(G.touchedWall, 20), tr('While a hand strokes her belly the child puts its own hand to the wall of the womb on that side, for longer than when she lies still, and touches itself less.'), tr('living women, 4D ultrasound, Dundee, 28 fetuses at 20 to 33 weeks (abstract only)'), tr('In the third trimester the children touched the womb wall longer while their mother touched her belly, and touched themselves less than when a stranger touched it or when no one did. Self-touch overall was 0.74 a minute in the third trimester against 0.26 in the second, with no effect of the condition. The authors’ reading, an early awareness of its own body, is theirs.'), 'corpus note 34 §2 rows 1.5, 1.9; corpus note 54 §B'); // i18n-skip: citation
  if (M.state) evt('state', tr('The child now: {state}', { state: STATE_NAME[M.state.id] }), body, { qs: tr('Quiet sleep: the child lies almost still, the eyes closed, the breathing and the heart steady.'), as: tr('Active sleep: slow movements of the limbs and mouth, twitches, bouts of breathing, rapid eye movements.'), qa: tr('Quiet awake: still, the eyes open for a moment; it is rare.'), aa: tr('Active awake: strong movements of the whole body.') }[M.state.id], tr('living women, ultrasound and heart-rate tracing; 14 low-risk children scanned every two weeks from 32 weeks (abstract)'), tr('Four states could be told apart at 38 and 40 weeks; before 36 weeks the matches were judged chance. They come round about every 90 minutes. Shares of the time, cited from a review: quiet sleep 24 to 30%, active sleep about 65%, quiet awake about 3%, active awake 9 to 16%. Here they are drawn as 24, 64, 3 and 9% in a round of 60 seconds in an order that is ours. The longest rest near term was 45 minutes in a review (cited) and the longest absence of movement 75 minutes in one study (31 women, 24 hours, abstract). In a study of 29 women, quiet sleep was likelier when she lay on her back and active waking when she lay on her side, overnight, and more often between 21 h and 1 h; whether her sleep matters to the child is disputed (one observer saw no effect at all).'), 'corpus note 54 §A, §B (NIJ82, EIN21, PAT82, STO17)'); // i18n-skip: citation
  // the finger
  if (inst.touchAmt > 0.05) {
    const y = clamp(inst.touchY, G.yHi, G.yLo), x = inst.skinDented(y, G);
    const sl = (skinX(y + 6, G) - skinX(y - 6, G)) / 12, fa = clamp(Math.atan2(-sl, 1), -0.8, 0.8);
    add({
      id: 'finger', label: tr('A hand on the belly'),
      shape: { type: 'circle', x: x + 40 * Math.cos(fa), y: y + 40 * Math.sin(fa), r: 30 },
      what: w < 21
        ? tr('A hand stroking the front of the belly. No answer to this has been measured before 21 weeks, so the child here carries on as before.')
        : w <= 33
          ? tr('A hand stroking the front of the belly. The child moves its arms, head and mouth more while it lasts, as was measured.')
          : tr('A hand stroking the front of the belly. The measured answer covers 21 to 33 weeks; for later weeks nothing was measured, and the child here keeps the same answer.'),
      setting: tr('living women, 4D ultrasound, one laboratory (Dundee), 23 fetuses at 21 to 33 weeks'),
      how: tr('In the first minute while the mother stroked her belly, arm movements were 6.26 a minute against 3.28 lying still, head movements 5.32 against 2.78, mouth movements 1.27 against 0.34. The person coding the scans did not know which condition it was. The numbers are pooled over 21 to 33 weeks: the authors place the answer at 21 to 25 weeks but found no difference between the younger and the older children (arms p = .30), so no week can be called its start. Several differences are only just beyond chance and there was no independent replication. In the third trimester the arms-crossed posture, read as rest, vanished during touch (0.00 against 0.41 a minute). From 26 weeks, in another report of 28 children (abstract), the child touched the wall longer under the stroking hand: it is drawn. Whether the child feels a hand as a hand, or whose it is, no one has been able to show; the hands of mother, father and stranger were compared in one further study (abstract only) with no effect reported for the father’s. Before 21 weeks one child, shaken after a scan, jumped; that is the only report held.'),
      source: 'corpus note 34 §2 rows 1.1–1.5, 1.9, 1.12; corpus note 54 §B', // i18n-skip: citation
    });
  }
  // light
  if (G.light > 0.05) {
    add({
      id: 'light', label: tr('A light on her belly'),
      shape: { type: 'circle', x: skinX(G.toW([G.fx, G.fy])[1], G) + 40, y: G.toW([G.fx, G.fy])[1], r: 50 },
      what: tr('A small light held to the belly. Some of it, dim and red, may reach the child; the head moves more while it shines, and the eyes go on moving after it goes out.'),
      setting: tr('living women, 94 fetuses at 33 to 36 weeks; the light through the wall is a computer model'),
      how: tr('A 650 nm (red) source held to the belly: more head movements during the light than before or after, and eye movements that stayed raised after it went out (94 fetuses, 33 to 36 weeks). A model of the wall puts what arrives at the inside at between that of a quarter moon and an overcast night; red goes furthest, blue (450 nm) barely and violet (400 nm) not at all. At 26, 31 and 37 weeks eye-lens movements were more to a face-like pattern of lights than to the same turned upside down (66% against 52% of trials at 37 weeks, 17 children): a small study, and an earlier one that claimed a head turn to the pattern was criticized, so this is contested and no face pattern is drawn. The beam and its reach are drawn; nothing was measured of how far it goes.'),
      source: 'corpus note 34 §6; corpus note 54 §B (DON20, ISA25, RON25)', // i18n-skip: citation
    });
  }
  // a day
  if (inst.dayOn) {
    add({
      id: 'day', label: tr('A day'),
      shape: ((B) => screenRect(e, B.x0, B.y + 30, B.x1, B.y + 94))(inst.legendBox(e, G, 2, 9, true)), // the rest of the legend and the dial of a day
      what: tr('One day of the child’s life in about 48 seconds: the hours of the day and of her three meals. The week stays where it is while the day goes by.'),
      setting: tr('ultrasound watching of 20 women for 24 hours (30 to 31 and 38 to 39 weeks) and 31 women for 24 hours (31 to 40 weeks), abstracts; the clock and the meal times are ours'),
      how: (w >= 37 ? tr('At 38 to 39 weeks movement was greatest between 21 h and 1 h, and the longest rest was 75 minutes; breathing was least between 19 h and 24 h and rose between 4 h and 7 h while the mothers slept, not tied to their blood sugar. Meals made no difference to gross movement')
        : w >= 30 ? tr('Breathing rose in the second and third hour after a meal, after her blood sugar rose (30 to 31 weeks, 20 women); gross body movement was not changed by meals. At 38 to 39 weeks that link was gone')
          : tr('At 13 weeks movement at 8, 13 and 22 h did not differ (7 fetuses). At 20 to 22 weeks the child moved least in the morning and most in the evening, its share of moving time rising from about a fifth to a third, mostly as breathing movements, and its heart was slowest at night (10 fetuses, watched three times through the day, their hearts recorded for 24 hours); the swing is about a third of what it is near term. The picture draws none'))
        + ' ' + tr('Her sleep: one group thought it unlikely to matter, because the child’s changes begin before she falls asleep (reasoned, not measured); another study found the child’s heart rate slowest in the middle of the night. The hours of her meals (8 h, 13 h, 19 h) are ours.'),
      source: 'corpus note 54 §A, §B (PAT80, PAT81, PAT82, DV85, DVF06, DIP10); corpus note 70 (DV87)', // i18n-skip: citation
    });
  }
  // voices
  if (inst.voice) {
    const v = inst.voice;
    add({
      id: 'voice', label: v.kind === 'her' ? tr('Her voice') : tr('A voice from outside'),
      shape: { type: 'circle', x: 20, y: -300, r: 70 },
      what: (v.kind === 'her'
        ? tr('Her own voice, which reaches the child through her body and arrives louder than any other.')
        : tr('A voice from outside, which comes through the wall softer and muffled: the child hears that someone speaks, not what is said.'))
        + ' ' + (v.mode === 'talk' ? tr('At 36 weeks, when she had been talking, the child’s movement fell within about 8 seconds.') : v.mode === 'silent' ? tr('At 36 weeks, when she had been resting in silence, her voice startled the child and its heart quickened.') : v.resp ? tr('The child answers with a movement, as it did to a low tone from a loudspeaker on the belly.') : w < 16 ? tr('No answer to any sound has been measured before 16 weeks.') : tr('The child does not always answer.')),
      setting: tr('recorded from inside the womb in labor (8 women); tones from a loudspeaker on the belly (abstract); live voice at 36 weeks (69 fetuses)'),
      how: tr('Her voice arrived about 5 decibels louder, while voices from outside lost 2 to 3 (the same team’s earlier report, from 5 women, found her voice weaker inside); the womb is never quiet, with a background of about 65 dBA, mostly below 100 hertz (labor only). Responses to a tone from a loudspeaker on the belly: the first at 19 weeks (500 hertz), then lower and higher tones; 96% answered tones of 250 and 500 hertz by 27 weeks, 1,000 hertz from 29, 3,000 from 31, all at 33 to 35; the sound needed fell by 20 to 30 decibels (abstract). An earlier report from the same laboratory (400 fetuses tested every three weeks from 8 weeks) gives the first answers at 16 weeks, to 250 to 500 hertz, without counts per week. Whether a child answers also depends on its state: at 34 to 37 weeks, 23 of 100 did not move at a loud low tone and 14 still not at a second try five minutes later, and none of them was deaf. Those are tones, not voices; the answer drawn to a voice before 36 weeks is the answer to a tone. A blink to a buzzer on the belly was cited from 16 weeks. At 36 weeks (69 fetuses) when the mother spoke aloud, movement fell within about 8 seconds and the effect faded, but only in the 40 whose mothers had been awake and talking; in the 29 whose mothers had been resting silently, the child’s heart rate rose 5.8 a minute and its movement jumped. A recorded voice from 32 weeks changed the heart rate, in 46% of children at 32 to 34 weeks and 83% at term, and whether the rate goes up or down does not repeat from study to study. Newborns turn to their mother’s voice, not to the father’s. The rings are drawn; their speed is ours.'),
      source: 'corpus note 32 §8; corpus note 27 §5; corpus note 34 §3; corpus note 54 §B (HES94, VOE13, KIH11); corpus note 60 (SHA)', // i18n-skip: citation
    });
  }
  // face, hand
  if (smoothstep(60, 130, G.hd * e.view.scale) > 0.4) {
    add({
      id: 'face', label: tr('The face and the hand'),
      shape: cpt(G.B.headC, G.B.headR * 1.15),
      what: tr('The head in profile: at 10 weeks a high forehead and a small face with the chin set back and the nose a small bump; the nose, lips and chin grow out and the face lengthens with the weeks, and the ear, low and small at first, rises to near its place by 18 weeks. The lids are closed over a rounded eye (they open for a moment only from about 26 weeks); the brows come from about 22 weeks, the lashes later. The mouth shuts, opens, opens wide in a yawn with the chin dropping, and works in bursts of sucking. A hand with four fingers and a thumb goes to the mouth, the cheek, the temple or the eye and comes away.'),
      setting: tr('living women, weekly ultrasound of 11 to 12 fetuses; textbooks for the brows, ears and nails; the shape of the face week by week, the drawing and its tempo are ours'),
      how: tr('First seen, earliest of 11 children: hand to face at 10 weeks 0 days, breathing movements at 10+2, jaw opening 10+4, a yawn 11+3, sucking and swallowing 12+4; first seen is not often: the hand at the face was common from 12 weeks. Eye movements: only now and then from 18 to 20 weeks, slow (some say from 14 to 16), rapid from about 23 (a textbook) or in clusters from 30. By 15 weeks all 16 patterns of movement were present; later only how often changes. Eyelids: sources differ, not before 23 to 24 weeks, opening from 26, or blinking from 23 to 26. How a movement looks was not measured. No feeling is read into the face: neither smile nor frown has been shown to mean anything. The ear is near its place and the eyes face forward at about 18 weeks, brows are clear at about 22 (textbook, two weeks added). The profile is drawn by us between two drawn heads, one at 10 weeks and one at term; no picture of a living face at any week between was used. The tongue is drawn only in an open mouth from 16 weeks (tongue protrusion is listed then). The head’s size is the measured one (circumference over pi, from 14 weeks).'),
      source: 'corpus note 27 §2b, §3; corpus note 14 §1, list (b); corpus note 54 §A, §C', // i18n-skip: citation
    });
  }
  // the hand
  if (smoothstep(60, 130, G.hd * e.view.scale) > 0.4) {
    const wr = G.B.armJ.N[2], tp = G.B.armJ.N[3];
    add({
      id: 'hand', label: tr('The hand'),
      shape: cpt([(wr[0] + tp[0]) / 2, (wr[1] + tp[1]) / 2], G.B.d.hand * 0.75),
      what: tr('The hand: a palm, four fingers and a thumb that bend and close. It goes to the face, to the mouth, to the temple and to the eye, and a thumb can be held in the mouth. The fingernails show from about 26 weeks.'),
      setting: tr('living women, ultrasound (11 to 12 children scanned weekly; 25 children, 4D, abstract); textbooks for the nails; the shape and the way it closes are drawn by us'),
      how: tr('Hand to face was first seen at 10 weeks 0 days and was common from 12; the fists pressed on the eyes at 16 to 18 weeks; a thumb in the mouth for a second or two to 25 weeks, sustained thumb-sucking “not frequent.” The week table lists separate fingers at 15 to 16 weeks among the movements; here the fingers are free from 10 weeks, as chapter 10 draws them at its last stage. The hand is drawn about 0.85 of the upper-arm bone (ours: no hand length is held), the fingers and thumb and how they close are ours. No side is drawn for the thumb: a preference for the right thumb was reported and is contested.'),
      source: 'corpus note 54 §A (DV85, PIO10, HEP91, HEP05), §C (MOO); corpus note 23 §2e', // i18n-skip: citation
    });
  }
  return out;
}

// her, in words, at a week: what the tape and the textbook say about where the womb stands
function herWords(w) {
  if (w < 12) return tr('In these weeks the womb is growing out of the pelvis (a textbook); her belly hardly shows yet.');
  if (w < 16) return tr('The womb has risen out of the pelvis and stands above the pubic bone; her belly begins to show.');
  if (w < 20) return tr('The top of the womb is about {n} cm above the pubic bone, measured along the belly, on its way to the navel.', { n: fmtNum(Number((interp(FUNDAL_NODES, w) / 10).toFixed(0))) });
  if (w < 28) return tr('At 20 weeks the top of the womb stands at the level of her navel, about 20 cm above the pubic bone along the belly; by {wk} weeks it is at about {n} cm. Her back curves a little deeper as the weight of the belly comes forward.', { wk: fmtNum(Math.floor(w)), n: fmtNum(Number((interp(FUNDAL_NODES, w) / 10).toFixed(0))) });
  if (w < 36) return tr('At 28 to 30 weeks the top of the womb reaches the part of the belly between the navel and the lower tip of the breastbone (a textbook); it is at about {n} cm. The organs of the belly are pushed aside, the front muscles are stretched, and she leans back a little to carry it.', { n: fmtNum(Number((interp(FUNDAL_NODES, w) / 10).toFixed(0))) });
  return tr('The top of the womb is at about {n} cm and at 40 weeks at 38 cm, still rising. Her lower ribs have opened a little to make room, and her breasts are fuller.', { n: fmtNum(Number((interp(FUNDAL_NODES, w) / 10).toFixed(0))) });
}

function screenRect(e, sx0, sy0, sx1, sy1) {
  const a = e.toWorld(sx0, sy0), b = e.toWorld(sx1, sy1);
  return { type: 'rect', x0: Math.min(a[0], b[0]), y0: Math.min(a[1], b[1]), x1: Math.max(a[0], b[0]), y1: Math.max(a[1], b[1]) };
}

function fluidWords(w) {
  let best = FLUID_NODES[0];
  for (const n of FLUID_NODES) if (Math.abs(n[0] - w) < Math.abs(best[0] - w)) best = n;
  return tr('Near {wk} weeks the middle value is about {ml} mL.', { wk: fmtNum(best[0]), ml: fmtNum(best[1]) });
}
function weightWords(w) {
  if (w < 13) return '';
  let best = WEIGHT_NODES[0];
  for (const n of WEIGHT_NODES) if (Math.abs(n[0] - w) < Math.abs(best[0] - w)) best = n;
  return tr('Near {wk} weeks the middle estimated weight is {g} g.', { wk: fmtNum(best[0]), g: fmtNum(best[1], { useGrouping: true }) });
}
function proportionWords(w) {
  if (w < 14) return tr('The head is about half the length at 10 to 11 weeks (textbook). No table of the other lengths is held before 14 weeks, so the belly, thigh and arm are drawn on a line of ours.');
  const g = growthAt(w);
  return tr('Middle values at this week (ultrasound, 1,362 women): round the head {hc} mm, across the head {bpd} mm, round the belly {ac} mm, the thigh bone {fl} mm and the upper-arm bone {hl} mm (shafts only).', { hc: fmtNum(g.hc), bpd: fmtNum(g.bpd), ac: fmtNum(g.ac), fl: fmtNum(g.fl), hl: fmtNum(g.hl) }) + (w >= 36 ? ' ' + tr('Round the belly passes round the head between 36 and 37 weeks in the table; a textbook puts it at about 38.') : '');
}
function skinWords(w) {
  if (w < 14) return tr('The skin is thin and almost clear: the vessels show through it, and the child looks pink and glassy. No hair yet.');
  if (w < 19) return tr('The skin is thin and red with vessels showing. The first fine hair, lanugo, has begun to show on the back and limbs.');
  if (w < 23) return tr('Lanugo is now abundant, and a greasy white coat, the vernix, has begun to cover the skin. Head hair and the brows are showing from about 22 weeks.');
  if (w < 28) return tr('The skin is wrinkled and dark pink to red, with vessels shining through, because there is as yet little fat beneath it. Vernix lies in the creases. The fingernails are formed by 26 weeks, the toenails by 28.');
  if (w < 33) return tr('Fat is beginning to fill the skin; the wrinkles smooth out and the red turns pink. Vernix and lanugo cover the child; brows, lashes and nails show.');
  return tr('The skin is pink and smooth and the limbs are round: fat is about 8% of the weight at 32 to 36 weeks and about 16% at term. Vernix still lies in the folds; the lanugo, the hair of the head, the brows and the nails are all there.');
}

export function describeAt(inst, e) {
  const G = inst.geo(e), w = inst.w, r = e.view.rungIndex, M = G.M;
  let s;
  if (w < 12) s = tr('A small child, about 3.5 cm from crown to rump, lies on its back in a round sac with water around it, in a womb with room to spare. Its limbs float; it startles, hiccups in bouts, stretches, breathes in bouts and now and then puts a hand to its face. The skin is thin and almost clear. The outlines are drawn from imagination; the size is measured.');
  else if (w < 16) s = tr('The sac grows out toward the wall of the womb. The child tumbles over now and then, at its most often at 13 to 15 weeks, its hand goes to its face, and by 14 its feet are on the wall. The placenta is a plate on the wall, with the cord running to the child’s belly. The two sacs are about to fuse. The skin is thin and red, with first hairs.');
  else if (w < 22) s = tr('The child is a little over a hand long and drifts in the water, sitting up for a while with its hands on its knees, pushing off the wall with its feet, somersaulting at about 20 weeks. The placenta, 11 cm across at 16 weeks, grows on the back wall. The sacs have fused into one lining. Fine hair and a pale coat of vernix begin to cover the skin.');
  else if (w < 31) s = tr('The room is closing in, and the womb has risen out of the pelvis. By 22 to 25 weeks the child can no longer lie on its back, and a foot is nearly always against the wall; its kicks push the wall out. It grasps the cord, opens its mouth before its hand arrives, yawns with raised brows, and turns head down at about 26 to 29 weeks. The skin is wrinkled and red, then fills out and turns pink.');
  else if (w < 38) s = tr('The child almost fills the room, head down. The water is at its most and then falls a little. The cord is about half a meter long. The child sucks and swallows in bursts, breathes more after her meals, and moves its head in a light held to her belly.');
  else s = tr('At term the child lies head down and fills the room, round and pink, in four states that come round: quiet sleep, active sleep, quiet awake, active awake. Its movements are smaller and stronger and most of them come in the evening. The placenta is about 20 cm across and the cord 57.5 to 62 cm long. Next comes birth.');
  if (r === 0) s += ' ' + tr('You are looking at her body around the womb, seen from the side as she stands.') + ' ' + herWords(w) + ' ' + tr('A heart beats near her chest.');
  else if (r === 2) s += ' ' + (w >= 22 ? tr('You are close to the child’s head and hand: the profile with its forehead, nose, lips and chin, the closed eye, the ear and the brows, and a hand with four fingers and a thumb that goes to the face and comes away.') : tr('You are close to the child’s head and hand: the profile with its forehead, nose, lips and chin, the closed eye and the ear, and a hand with four fingers and a thumb that goes to the face and comes away.'));
  const now = [];
  if (M.hiccBout) now.push(tr('a bout of hiccups'));
  if (M.startle > 0.2) now.push(tr('a startle'));
  if (M.stretch > 0.2) now.push(tr('a stretch'));
  if (M.tumble > 0.15) now.push(tr('a turn'));
  if (M.yawn > 0.2) now.push(tr('a yawn'));
  if (M.grasp > 0.3) now.push(tr('a hand round the cord'));
  if (M.brace > 0.6 && w >= 22) now.push(tr('its feet against the wall'));
  if (M.state) now.push(STATE_NAME[M.state.id]);
  if (now.length) s += ' ' + tr('Just now: {list}.', { list: now.join(', ') });
  if (G.bh > 0.3) s += ' ' + tr('The womb tightens for a moment.');
  if (inst.touchAmt > 0.3) s += w >= 21 ? ' ' + tr('A finger is stroking the front of her belly, and the child moves its arms, head and mouth more, as was measured.') : ' ' + tr('A finger is stroking the front of her belly. Nothing has been measured as an answer before 21 weeks, so the child carries on as before.');
  if (inst.voice) s += inst.voice.kind === 'her' ? ' ' + tr('Rings run down through her body from her voice.') : ' ' + tr('Rings come in from outside, softer, through the wall of the belly.');
  if (inst.voice && inst.voice.mode === 'talk') s += ' ' + tr('At 36 weeks, when she had been talking, the child’s movement falls within about 8 seconds.');
  if (inst.voice && inst.voice.mode === 'silent') s += ' ' + tr('At 36 weeks, when she had been resting in silence, the child startles and its heart quickens.');
  if (G.light > 0.3) s += ' ' + tr('A light is held to her belly; the child moves its head more.');
  if (inst.dayOn) s += ' ' + tr('A day is passing: it is {time}.', { time: hhmm(inst.dayH % 24) });
  return s;
}

