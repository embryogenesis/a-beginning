// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Figures of chapter 12 (Birth): the mother's bones traced from one CT pelvis, the term child, the view along the canal.
// Plain geometry in millimetres of the scene's world (x to her back, y down; her front on the left). Drawn by c12.js; pelvisGeom, toScene
// and BONE_K are also imported by figures-parents.js (keep their meaning).
//
// DRAWING SHEET (what each structure is, where it stands, its proportion, where that comes from, in which setting)
//   PELVIS, SIDE (all steps and the opening): the middle cut of the bones (sacrum with its canal and tail bone, the cut pubic
//     joint, the last two lumbar bones with their back arches) and, beyond it, one hip bone seen from the middle (iliac wing and
//     crest, greater notch, ischial spine, sitting bone, hole between pubic and sitting bone, pubic bone), all TRACED from the
//     CT surface of ONE adult woman: NIH 3D Print Exchange 3DPX-014841 "Pelvis Bone Set, Female" (Mateo RB, Brenan K,
//     Granite G, Dept. of Surgery, USUHS), CC BY-NC-SA 4.0; files "Sm Whole Pelvis.x3d" (section) and "Sm L Os Coxa.x3d"
//     (hip bone, placed in the frame of the whole by matching); tools/trace-birth-outlines.py. NOT scaled: the sizes are hers
//     (promontory to the back of the top of the pubic joint 10.7 cm; the notes' mean obstetric conjugate is 12 +- 1.1 cm,
//     note 24 s4, so hers lies within about one spread below the mean). Setting: specimen (bone only: no cartilage, no discs,
//     no soft tissue; the discs between the bones are left white). The tilt of her pelvis against her womb (the brim 16 degrees
//     off the horizontal, her back leaning back about 52 degrees from the canal's top) is OUR choice of a reclined mother.
//     The line of the brim on the hip bone and the places of spine, tuberosity and arch are read by eye from the same
//     CT. L3, L2, L1 and the last thoracic bone are copies of L4, stepped up along a curve of our making (invented).
//   SACRUM: five fused segments, curved hollow to the front, the promontory at the top, the canal inside, the tail bone: all in the
//     traced section. Its small nodding and the tail bone giving way are known as taught; MRI in 7 women (lying, epidural,
//     second stage) measured the distance from the lower pubic joint to the tail bone +0.78 +- 0.41 cm (0.48-1.35) and from
//     the tail bone to the promontory +0.80 +- 0.30 cm (note 24 s5d; the second figure cannot be right as printed). The Results say the tail bone was
//     pushed backward, the Discussion says it swings forward relative to the sacrum: cause and direction unsettled. Drawn: the lower
//     sacrum and tail bone moved back by give x COCCYX_GIVE (the scene takes the give up to 1.3, 10.4 mm, inside the measured range, while
//     the head passes the outlet), its resting place as a dotted line (giveShift; ours: direction and timing).
//   VIEW ALONG THE CANAL (small plan and the large rung): three levels (top, middle, bottom of the pelvis) as bone traced from the same
//     CT, each a slab of the bones seen along the normal of its plane (inlet: promontory to the top of the pubic joint; outlet:
//     lower pubic margin to the tail bone tip; middle: the mean of the two through the ischial spines). The opening the child passes
//     is the hole of the ring at the top; at the middle and the bottom the bones do not close, and the opening is drawn by us (the hull
//     of the pieces, drawn in; the ligaments close it in life). Seen from below (from her feet), front up, her left on the right.
//     Setting: specimen. The head turns: the back of the head toward her left front at the top (MRI, 7 women, note 24 s5c: LOA at
//     the upper level in 6, OP in 1), straight to the front at the bottom (OA in 6 of 6), the turn back after the head is born
//     (not scanned; textbook order); the angles between are ours. After the head's birth (third pass): the head lighter (it is below the
//     outlet, between it and the viewer), the shoulders' bar turning front to back with a round end at each shoulder, the front one
//     fading first (born first: Sills S-F2 L2813-2815), then the trunk's oval passing; all ours in size and timing.
//     THE OTHER SIDE (step 1, o.ghost): the head with the back of it toward her right, as a faint broken outline under the one drawn
//     (the course drawn stays the left one). That both sides occur, and how often in labour: corpus note 59 (ultrasound, first stage,
//     SHE14 98 left / 66 right of 165, WIA19 116 / 75 of 196). Its angle (the mirror of the drawn one) and its place are ours.
//   CHILD (side, third pass): ONE jointed figure, drawn by us from proportion (nothing traced), in pencil (the hand of what is taught from
//     models and measured on newborns; MRI has filmed one living birth, 37 5/7 wk, birth itself not imaged, note 28 s2c, so this outline is
//     NOT that film). Setting: textbook posture + measured sizes. Skeleton of joints: head pivot on the spine (flexion), spine along the canal
//     (bowed, back to her front), shoulder and hip joints (yaw about the long axis), elbow, wrist, knee, ankle; shaped outlines around it
//     (head profile and rows, trunk rows, tubes for arm and leg), so every key is a pose of the same body. Sizes: crown-heel about 50 cm
//     (note 37 table, GA 40: 3.3-3.6 kg, ~50 cm); head a quarter of it (note 07 s4); head circumference P50 342 mm, biparietal 96 mm,
//     abdominal circumference 363 mm, femur shaft 73 mm, humerus shaft 64 mm at 40 wk (note 23 s2e, tables 9-10; shafts only, the cartilage
//     ends are not in them); vertex to chin 125 mm; head front to back about 12 cm with the nose (116 mm the skull alone: our arithmetic from the
//     circumference); trunk half widths from the abdominal and chest ellipses (our arithmetic); crown to rump 346 mm stretched. Shank, forearm,
//     hand, foot, the shape of the back and the buttock, the joint angles of every pose: ours. Face: forehead, brow, closed eye, nose, lips,
//     chin, ear, seams (sagittal, coronal, lambdoid, squamosal), front soft spot (diamond), back soft spot (triangle) by textbook anatomy of a
//     term skull; the 28-week fetal skull of the same dataset (3DPX-003377) gave no outline. Turning: the head's yaw about its long axis is
//     read from the envelope of elliptical rows (the back of the head toward the viewer at 45 degrees = LOA, the face's marks fade as it turns
//     away), the ear and the line of the nose and chin say where the face points; flexion about the pivot tips the face to the chest, then
//     back (extension) around the pubic arch. Moulding: the doubling of the seam lines is not drawn; the head's length front to back
//     shrinks 9.7 % at most (AP shortening 11.6 mm of about 120, MRI of 7 women, note 21 s2b-c).
//   LEGS AND FEET (fourth pass, after the owner's look: the feet sat oddly; the old leg overbent the knee past the thigh, through the body,
//     and ended in a tube with no heel): hip, knee, ankle as a thigh piece and a shank piece laid over it, so a folded knee reads as calf
//     against thigh and always bends forward; a foot of its own outline (round heel behind the ankle, sole with the arch line, toes with
//     their clefts, instep), 72 mm = about a seventh of the 500 mm crown-heel length (no foot length in the notes, note 23 s2: ours).
//     Poses, textbook posture, angles ours: in the womb hips bent about 134 deg, knees about 152, ankles drawn up, the feet by the
//     buttocks with the heels and soles toward the top of the womb (the far leg crossed a little apart, its foot drawn up along the
//     shin); stretched (hips 40, knees 34) only once the hips are past the opening (q 0.937-0.958). The legs swing out sideways a little (8-30 deg, feet 20 more) so that a body
//     seen from the back still shows two legs; a foot never shows less than 55 % of its length.
//   WHAT THE SCHOOL SAYS (crayon) is not in this file.
// Everything between described positions is interpolation (ours).

import { PALETTE } from '../draw/paper.js';

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const TAU = Math.PI * 2;
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const rot2 = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
const cen = (p) => { let x = 0, y = 0; for (const q of p) { x += q[0]; y += q[1]; } return [x / p.length, y / p.length]; };

// TRACE-BEGIN (written by tools/trace-birth-insert.py from tools/trace-birth-outlines.py; coordinates in mm of the scan, u to her back, v down)
const TRACE = {"sag":{"sym":[[-42.0,87.5],[-44.8,87.3],[-47.5,86.2],[-50.2,85.3],[-52.8,84.1],[-55.2,82.5],[-57.1,80.3],[-58.7,77.9],[-60.2,75.4],[-61.6,72.9],[-62.9,70.4],[-62.4,67.7],[-59.9,66.3],[-57.0,66.0],[-54.2,66.4],[-51.5,67.4],[-49.0,68.8],[-46.6,70.4],[-44.3,72.1],[-41.9,73.8],[-39.6,75.5],[-37.2,77.1],[-35.1,79.0],[-33.2,81.2],[-32.0,83.7],[-33.7,85.7],[-36.3,86.7],[-39.2,86.9],[-42.0,87.5]],"sac":[[51.8,58.0],[48.1,56.9],[47.6,53.5],[51.2,52.6],[54.0,50.3],[56.2,47.0],[58.7,43.9],[59.7,40.1],[59.7,36.2],[58.9,32.3],[58.9,28.3],[59.9,24.5],[60.1,20.5],[59.1,16.7],[57.8,13.0],[56.9,9.1],[55.3,5.5],[53.6,1.9],[51.3,-1.3],[49.4,-4.8],[47.5,-8.3],[44.8,-11.2],[41.7,-13.6],[38.5,-16.0],[35.3,-18.4],[32.2,-20.7],[28.8,-22.8],[25.2,-24.4],[21.5,-25.8],[17.7,-27.0],[13.9,-28.4],[10.2,-29.7],[6.4,-30.7],[2.4,-31.3],[-1.5,-31.5],[-5.5,-31.6],[-9.5,-31.9],[-12.6,-33.9],[-11.4,-37.5],[-8.6,-40.2],[-6.0,-43.2],[-3.8,-46.5],[-1.0,-49.3],[2.0,-51.8],[4.0,-55.3],[2.3,-57.9],[-1.0,-55.9],[-4.3,-53.6],[-8.0,-52.2],[-11.1,-49.8],[-13.8,-47.0],[-17.6,-46.1],[-21.4,-46.8],[-22.8,-50.3],[-23.5,-54.2],[-25.0,-57.9],[-26.7,-61.5],[-28.9,-64.7],[-30.9,-68.0],[-29.1,-71.5],[-26.0,-73.9],[-22.3,-75.2],[-18.4,-76.1],[-14.5,-77.1],[-11.0,-78.9],[-7.5,-80.6],[-3.6,-81.5],[-0.0,-80.1],[1.8,-76.6],[3.2,-72.9],[4.8,-69.2],[6.3,-65.6],[8.2,-62.1],[6.8,-58.7],[9.7,-57.2],[13.4,-56.5],[15.6,-53.2],[18.1,-50.1],[20.6,-47.1],[23.7,-44.6],[26.9,-42.2],[29.7,-39.5],[32.4,-36.6],[35.9,-34.7],[39.7,-33.7],[40.0,-37.1],[38.1,-40.6],[36.2,-44.0],[33.4,-46.8],[30.3,-49.4],[27.4,-52.0],[25.8,-55.6],[28.8,-57.3],[32.8,-57.5],[36.5,-58.7],[40.4,-58.8],[43.7,-56.8],[45.7,-53.4],[44.9,-49.8],[44.6,-46.1],[48.0,-44.2],[51.7,-43.1],[53.9,-39.8],[53.8,-35.9],[53.5,-32.0],[55.5,-28.6],[58.4,-25.9],[62.0,-24.5],[65.6,-23.1],[67.1,-19.5],[68.0,-15.6],[69.1,-11.8],[70.1,-8.0],[71.8,-4.4],[73.1,-0.7],[72.3,3.1],[69.4,3.8],[67.8,0.2],[66.3,-3.5],[64.2,-6.8],[62.1,-10.2],[59.9,-13.5],[57.8,-16.9],[55.4,-20.1],[53.0,-23.2],[49.9,-24.7],[50.6,-20.9],[52.5,-17.4],[54.9,-14.2],[56.9,-10.8],[58.8,-7.4],[60.8,-3.9],[62.5,-0.4],[63.8,3.4],[65.1,7.1],[66.6,10.8],[67.5,14.7],[68.2,18.6],[68.5,22.5],[68.7,26.5],[68.5,30.5],[68.1,34.4],[67.8,38.4],[67.3,42.3],[65.8,46.0],[64.4,49.7],[62.1,52.8],[58.6,54.7],[54.7,55.3],[51.8,58.0]],"sacB":[[48.1,-16.1],[47.4,-16.2],[46.7,-16.5],[46.0,-16.8],[45.3,-17.1],[44.7,-17.5],[44.4,-18.2],[44.4,-19.0],[44.6,-19.7],[44.9,-20.3],[45.4,-20.9],[46.0,-21.4],[46.8,-21.5],[47.5,-21.4],[48.2,-21.1],[48.8,-20.6],[49.1,-19.9],[49.4,-19.2],[49.8,-18.6],[50.0,-17.9],[50.0,-17.1],[49.6,-16.5],[48.9,-16.2],[48.1,-16.1]],"l5sp":[[36.1,-66.3],[33.0,-66.4],[30.0,-67.2],[27.0,-67.3],[23.9,-67.0],[20.8,-67.7],[17.8,-68.4],[15.1,-69.9],[13.4,-72.5],[12.0,-75.2],[12.3,-78.0],[15.3,-78.0],[18.2,-76.9],[21.3,-76.5],[24.3,-77.0],[27.3,-77.9],[30.3,-77.4],[33.4,-77.4],[36.5,-77.1],[39.5,-76.2],[40.8,-73.6],[40.4,-70.5],[38.8,-67.9],[36.1,-66.3]],"l4":[[-26.2,-78.3],[-28.9,-78.8],[-31.5,-79.8],[-33.0,-82.2],[-33.3,-85.0],[-33.2,-87.8],[-33.1,-90.6],[-33.3,-93.4],[-33.6,-96.2],[-34.1,-99.0],[-34.9,-101.7],[-35.8,-104.4],[-34.7,-106.8],[-32.4,-108.3],[-29.7,-109.3],[-26.9,-109.6],[-24.1,-109.6],[-21.3,-109.8],[-18.6,-110.6],[-15.8,-111.0],[-13.0,-111.4],[-10.4,-112.4],[-7.6,-112.9],[-5.0,-112.1],[-4.0,-109.5],[-3.8,-106.7],[-3.8,-103.9],[-4.1,-101.1],[-4.1,-98.3],[-3.5,-95.5],[-2.4,-92.9],[-1.7,-90.2],[-1.9,-87.4],[-3.5,-85.5],[-6.3,-85.2],[-9.1,-85.7],[-11.9,-85.5],[-14.7,-85.4],[-17.5,-84.8],[-20.2,-83.9],[-22.6,-82.5],[-24.5,-80.5],[-26.2,-78.3]],"l4sp":[[25.7,-81.2],[28.6,-82.0],[31.4,-83.2],[33.9,-84.9],[36.3,-86.5],[38.2,-88.8],[38.1,-91.7],[35.9,-93.5],[33.0,-93.5],[30.4,-92.0],[27.5,-91.7],[24.5,-92.1],[21.7,-93.2],[19.2,-94.7],[16.5,-96.1],[14.1,-97.9],[11.6,-99.5],[9.3,-101.4],[7.5,-103.8],[5.4,-105.9],[3.2,-104.8],[3.6,-101.9],[4.4,-99.0],[5.1,-96.1],[6.1,-93.3],[8.0,-91.0],[9.8,-88.6],[11.9,-86.5],[14.6,-85.3],[17.4,-84.3],[20.4,-83.7],[23.0,-82.3],[25.7,-81.2]],"l4sp2":[[28.4,-95.0],[29.4,-95.1],[29.6,-95.9],[28.9,-96.6],[28.1,-97.2],[27.3,-97.6],[26.5,-98.2],[25.6,-98.6],[24.8,-99.0],[23.8,-99.3],[22.9,-99.5],[22.0,-99.8],[21.1,-99.5],[20.6,-98.7],[20.7,-97.8],[21.2,-97.0],[22.0,-96.4],[22.9,-96.1],[23.8,-95.8],[24.6,-95.4],[25.6,-95.1],[26.5,-94.9],[27.5,-94.9],[28.4,-95.0]]},"hip":{"out":[[10.5,-80.5],[6.8,-80.3],[3.1,-80.0],[-0.6,-79.6],[-4.1,-78.4],[-7.6,-77.2],[-10.9,-75.4],[-13.9,-73.2],[-17.0,-71.1],[-19.8,-68.7],[-22.6,-66.3],[-25.4,-63.8],[-28.1,-61.2],[-30.8,-58.7],[-33.5,-56.2],[-36.1,-53.5],[-38.6,-50.7],[-41.1,-48.0],[-43.5,-45.1],[-46.1,-42.4],[-48.8,-39.8],[-51.6,-37.4],[-54.3,-34.9],[-57.1,-32.4],[-59.7,-29.8],[-62.1,-26.9],[-64.4,-24.0],[-66.3,-20.8],[-68.2,-17.6],[-70.4,-14.6],[-72.0,-11.2],[-73.0,-7.6],[-73.0,-3.9],[-71.0,-0.8],[-68.2,1.7],[-64.9,3.3],[-61.6,5.0],[-58.4,6.8],[-56.1,9.7],[-56.0,13.3],[-56.7,17.0],[-56.5,20.7],[-55.2,24.2],[-53.7,27.6],[-51.1,30.1],[-48.4,32.7],[-46.3,35.7],[-46.3,39.3],[-47.3,42.9],[-47.6,46.6],[-47.8,50.3],[-49.8,53.4],[-52.6,55.8],[-55.5,58.1],[-58.7,60.1],[-61.9,61.9],[-64.6,64.4],[-66.7,67.5],[-67.5,71.1],[-65.7,74.3],[-62.7,76.5],[-59.7,78.6],[-56.7,80.9],[-53.7,83.1],[-50.7,85.2],[-47.5,87.2],[-44.0,88.4],[-40.3,89.0],[-36.7,89.7],[-33.5,91.5],[-31.6,94.7],[-29.5,97.8],[-26.7,100.2],[-23.3,101.6],[-19.7,102.7],[-16.2,103.7],[-12.7,105.1],[-9.3,106.7],[-5.8,107.7],[-2.1,107.8],[1.7,107.7],[5.3,107.3],[8.9,106.2],[12.0,104.1],[15.0,102.0],[17.8,99.5],[20.6,97.0],[22.5,93.9],[24.6,90.8],[26.6,87.6],[27.5,84.1],[27.6,80.4],[25.8,77.2],[24.4,73.7],[22.6,70.4],[20.5,67.4],[19.9,63.8],[20.4,60.1],[22.3,56.9],[22.9,53.4],[21.7,49.9],[20.0,46.6],[18.2,43.3],[16.3,40.1],[14.6,36.8],[13.1,33.4],[11.6,30.0],[10.3,26.5],[9.4,22.9],[9.0,19.2],[9.3,15.5],[10.6,12.0],[12.7,9.0],[15.5,6.6],[18.8,4.8],[22.2,3.3],[25.6,1.9],[29.2,0.8],[32.7,-0.5],[36.1,-2.0],[39.7,-3.1],[43.1,-4.3],[46.3,-6.3],[48.3,-9.3],[49.6,-12.8],[51.1,-16.2],[52.7,-19.5],[54.6,-22.8],[56.0,-26.2],[57.5,-29.6],[58.2,-33.2],[57.8,-37.0],[57.6,-40.7],[56.8,-44.3],[55.0,-47.5],[52.3,-50.1],[49.9,-52.9],[47.3,-55.6],[44.4,-57.9],[41.7,-60.5],[38.8,-62.8],[35.9,-65.1],[33.0,-67.5],[30.0,-69.7],[26.9,-71.6],[23.8,-73.7],[20.5,-75.5],[17.3,-77.3],[13.9,-79.0],[10.5,-80.5]],"hole":[[-33.7,62.9],[-31.7,63.0],[-29.6,63.2],[-27.5,63.6],[-25.5,64.0],[-23.6,64.7],[-21.8,65.9],[-20.3,67.3],[-18.9,68.8],[-17.4,70.3],[-15.7,71.5],[-14.2,72.9],[-12.8,74.4],[-11.6,76.1],[-10.5,77.9],[-9.4,79.7],[-8.6,81.6],[-8.0,83.6],[-7.7,85.6],[-8.1,87.6],[-9.9,88.5],[-12.0,88.6],[-14.1,88.4],[-16.1,88.0],[-18.1,87.5],[-20.1,86.7],[-21.8,85.6],[-23.5,84.3],[-24.8,82.8],[-26.2,81.2],[-27.8,79.8],[-29.2,78.3],[-30.3,76.6],[-31.4,74.8],[-32.3,72.9],[-32.6,70.9],[-33.2,68.9],[-33.8,66.9],[-34.1,64.8],[-33.7,62.9]]},"ring":{"in":{"c":[0.0,-10.2],"ap":[[0.9,-82.0],[-6.9,-81.0],[-14.5,-79.4],[-21.9,-76.8],[-28.7,-73.0],[-34.9,-68.2],[-40.6,-62.9],[-45.7,-57.0],[-50.4,-50.7],[-54.2,-43.9],[-57.3,-36.8],[-59.5,-29.3],[-60.6,-21.5],[-60.7,-13.7],[-60.1,-6.0],[-59.6,1.8],[-59.1,9.6],[-58.3,17.4],[-55.7,24.7],[-51.0,30.9],[-56.1,36.0],[-58.1,43.0],[-53.6,49.2],[-46.1,50.2],[-38.7,47.9],[-31.7,44.6],[-28.7,37.5],[-22.9,32.7],[-15.6,30.0],[-8.4,26.9],[-0.7,25.6],[7.0,26.3],[14.6,28.3],[21.9,30.9],[28.7,34.5],[33.3,40.8],[39.3,45.4],[47.1,45.9],[54.7,44.5],[61.7,41.4],[63.3,33.9],[62.6,26.1],[62.0,18.3],[63.3,10.6],[63.5,2.8],[63.7,-5.0],[63.7,-12.8],[62.7,-20.5],[60.8,-28.1],[58.3,-35.5],[55.1,-42.6],[51.1,-49.3],[46.5,-55.6],[41.7,-61.8],[36.2,-67.3],[30.0,-72.1],[23.4,-76.2],[16.2,-79.2],[8.6,-80.9],[0.9,-82.0]],"bone":[[[-45.6,52.3],[-43.2,58.4],[-38.7,63.0],[-32.8,60.8],[-27.4,56.9],[-21.4,54.3],[-14.9,54.5],[-8.3,54.7],[-1.7,54.3],[4.9,54.0],[11.5,53.6],[18.1,53.5],[24.5,51.9],[30.5,54.1],[35.8,58.1],[41.6,60.4],[46.3,55.8],[50.8,51.0],[53.9,45.7],[47.6,47.0],[41.0,46.4],[34.9,44.5],[31.6,38.9],[27.6,33.7],[21.6,31.1],[15.3,29.0],[9.1,26.9],[2.6,26.1],[-4.0,26.1],[-10.4,27.8],[-16.2,30.9],[-22.5,32.8],[-28.0,36.3],[-29.8,42.5],[-34.0,47.4],[-40.4,48.9],[-45.6,52.3]],[[-95.6,-39.2],[-94.2,-31.3],[-94.4,-23.3],[-94.8,-15.3],[-94.3,-7.3],[-92.8,0.6],[-91.4,8.5],[-91.2,16.5],[-89.5,24.3],[-87.1,32.0],[-85.7,39.9],[-84.8,47.9],[-85.7,55.8],[-86.0,63.7],[-80.4,69.2],[-73.2,72.6],[-65.5,74.4],[-58.7,70.5],[-52.9,64.9],[-50.5,57.8],[-53.7,50.5],[-58.2,43.9],[-59.1,36.0],[-57.2,28.2],[-58.0,20.3],[-59.5,12.5],[-59.7,4.4],[-60.3,-3.6],[-60.9,-11.6],[-61.0,-19.6],[-60.2,-27.6],[-58.0,-35.3],[-55.1,-42.8],[-51.3,-49.9],[-46.5,-56.3],[-41.3,-62.4],[-35.5,-68.0],[-29.2,-72.9],[-22.2,-76.9],[-14.7,-79.6],[-6.8,-81.2],[0.6,-84.1],[7.8,-81.5],[15.6,-79.6],[23.0,-76.7],[29.9,-72.6],[36.2,-67.6],[41.8,-61.9],[46.8,-55.6],[51.6,-49.1],[55.6,-42.2],[58.8,-34.8],[61.3,-27.2],[63.1,-19.4],[64.0,-11.4],[64.0,-3.4],[63.9,4.7],[63.8,12.7],[62.5,20.5],[63.2,28.5],[63.6,36.5],[61.8,44.3],[57.1,50.7],[53.9,57.7],[55.7,65.5],[59.3,72.6],[65.5,77.6],[73.4,78.1],[80.9,75.4],[88.3,72.1],[92.8,66.0],[89.2,58.9],[88.8,50.9],[90.1,43.0],[92.2,35.2],[94.1,27.4],[96.3,19.7],[97.7,11.8],[98.3,3.8],[98.4,-4.2],[97.9,-12.2],[97.5,-20.2],[96.4,-28.2],[97.1,-36.2],[93.2,-42.8],[87.1,-48.1],[80.1,-52.0],[73.6,-56.5],[69.5,-63.4],[64.5,-69.5],[57.2,-72.8],[49.6,-75.4],[42.1,-78.3],[34.7,-81.3],[27.6,-85.0],[21.1,-89.8],[15.6,-95.6],[8.2,-97.5],[2.7,-92.3],[0.0,-94.7],[-6.2,-99.1],[-13.4,-97.1],[-18.9,-91.2],[-25.5,-86.6],[-32.2,-82.2],[-39.5,-79.1],[-47.3,-76.9],[-55.2,-75.6],[-62.6,-72.7],[-67.3,-66.3],[-72.0,-59.9],[-78.7,-55.5],[-85.6,-51.5],[-91.5,-46.0],[-95.6,-39.2]]],"gap":[[[70.6,-40.5],[75.8,-38.9],[80.8,-36.9],[86.2,-36.5],[91.5,-36.9],[94.2,-32.6],[94.1,-27.2],[92.6,-22.1],[90.9,-16.9],[89.3,-11.8],[87.7,-6.6],[85.6,-1.7],[82.8,-5.4],[81.2,-10.5],[79.2,-15.6],[77.1,-20.6],[75.7,-25.8],[74.4,-31.0],[71.7,-35.7],[70.6,-40.5]],[[-63.1,-46.3],[-66.2,-41.0],[-69.0,-35.6],[-71.2,-29.9],[-73.3,-24.2],[-75.5,-18.5],[-77.2,-12.6],[-79.0,-6.8],[-81.8,-3.0],[-83.8,-8.8],[-85.8,-14.6],[-87.9,-20.3],[-90.3,-26.0],[-92.1,-31.7],[-91.3,-37.7],[-86.8,-41.2],[-80.7,-41.9],[-74.7,-43.0],[-68.8,-44.6],[-63.1,-46.3]],[[-49.7,-70.2],[-49.3,-67.7],[-49.9,-65.4],[-51.9,-63.9],[-53.6,-62.1],[-54.4,-59.7],[-55.2,-57.3],[-56.7,-55.3],[-58.0,-53.2],[-58.6,-54.9],[-57.8,-57.3],[-57.4,-59.8],[-58.0,-62.2],[-59.2,-64.4],[-60.3,-66.6],[-59.4,-68.6],[-57.1,-69.5],[-54.6,-70.0],[-52.2,-70.2],[-49.7,-70.2]],[[4.6,-93.2],[9.4,-94.7],[14.1,-92.9],[17.9,-89.4],[22.1,-86.4],[26.6,-83.8],[31.0,-81.2],[35.2,-78.2],[38.9,-74.7],[41.4,-70.2],[37.9,-68.5],[33.6,-71.3],[29.2,-74.0],[24.8,-76.7],[20.3,-79.2],[15.7,-81.5],[10.8,-83.2],[5.8,-84.5],[3.4,-88.4],[4.6,-93.2]],[[0.6,-91.7],[0.0,-87.3],[-3.6,-85.1],[-8.1,-84.5],[-12.4,-83.3],[-16.6,-81.7],[-20.7,-79.9],[-24.9,-78.3],[-29.1,-76.6],[-33.4,-75.7],[-33.4,-79.2],[-29.7,-81.7],[-25.6,-83.6],[-21.5,-85.5],[-17.7,-87.9],[-14.0,-90.5],[-10.7,-93.5],[-6.7,-95.5],[-2.3,-94.9],[0.6,-91.7]]]},"mid":{"c":[-0.5,-28.3],"ap":[[-30.4,-91.4],[-38.1,-89.0],[-45.7,-86.1],[-53.3,-83.2],[-60.5,-79.4],[-67.1,-74.7],[-73.4,-69.6],[-78.1,-63.1],[-80.9,-55.4],[-82.9,-47.6],[-80.5,-40.0],[-76.3,-33.0],[-72.1,-26.1],[-67.9,-19.2],[-63.6,-12.2],[-59.4,-5.3],[-55.1,1.6],[-50.9,8.5],[-46.6,15.4],[-42.4,22.4],[-38.2,29.3],[-33.9,36.2],[-28.7,42.4],[-22.1,47.0],[-14.4,49.8],[-6.7,52.1],[1.3,53.6],[9.2,51.9],[17.0,49.7],[24.7,47.2],[30.9,42.1],[35.4,35.3],[39.9,28.6],[44.4,21.8],[48.9,15.0],[53.3,8.2],[57.8,1.4],[62.3,-5.4],[66.7,-12.1],[71.2,-18.9],[75.6,-25.7],[80.1,-32.5],[83.8,-39.7],[82.9,-47.6],[80.5,-55.4],[76.5,-62.4],[70.1,-67.4],[63.2,-71.6],[56.2,-75.7],[49.0,-79.4],[41.7,-83.1],[34.3,-86.4],[26.4,-88.0],[18.3,-88.6],[10.2,-89.1],[2.1,-89.6],[-6.1,-90.1],[-14.2,-90.7],[-22.3,-91.2],[-30.4,-91.4]],"bone":[[[-37.1,37.2],[-34.4,43.4],[-29.5,48.0],[-23.2,50.0],[-16.6,48.6],[-10.4,51.2],[-4.4,54.3],[1.5,56.7],[7.6,53.9],[13.6,50.7],[20.1,51.4],[26.8,51.0],[32.5,47.5],[36.1,41.8],[34.7,36.2],[29.8,32.1],[27.8,25.6],[22.1,24.2],[15.7,26.2],[10.9,22.3],[6.2,17.8],[-0.4,16.5],[-7.1,17.0],[-13.9,16.9],[-19.9,17.5],[-15.6,22.4],[-17.1,26.1],[-23.4,23.5],[-28.8,27.0],[-32.4,32.7],[-37.1,37.2]],[[8.9,-85.1],[15.4,-81.2],[22.7,-78.7],[30.3,-76.7],[37.8,-74.7],[44.7,-71.2],[50.9,-66.5],[54.5,-59.7],[56.4,-52.2],[58.5,-44.7],[60.0,-37.0],[58.4,-29.5],[57.8,-22.1],[64.2,-18.4],[71.2,-21.7],[77.4,-26.4],[83.2,-31.5],[88.0,-37.5],[87.0,-44.9],[84.6,-52.3],[83.2,-60.0],[79.3,-66.5],[72.8,-70.8],[66.1,-74.8],[59.5,-78.9],[52.6,-82.5],[45.5,-85.9],[38.6,-89.4],[31.0,-90.9],[23.3,-89.8],[15.6,-88.6],[8.9,-85.1]],[[-7.3,-88.0],[-15.2,-91.4],[-23.6,-93.6],[-32.1,-94.8],[-40.5,-92.5],[-48.5,-89.3],[-56.7,-86.5],[-64.4,-82.4],[-71.4,-77.3],[-78.1,-71.7],[-81.9,-64.0],[-83.6,-55.5],[-86.9,-47.5],[-84.9,-39.5],[-78.9,-33.1],[-72.3,-27.5],[-64.9,-23.1],[-57.1,-25.7],[-57.4,-33.9],[-59.0,-42.4],[-57.1,-50.9],[-54.7,-59.2],[-52.3,-67.6],[-46.4,-73.8],[-38.8,-78.0],[-30.4,-80.1],[-21.8,-81.4],[-13.3,-83.4],[-7.3,-88.0]]],"gap":[[[57.8,-62.1],[61.6,-61.0],[65.4,-60.1],[69.3,-59.3],[73.0,-57.9],[76.2,-55.6],[78.5,-52.4],[80.1,-48.8],[80.5,-44.8],[79.3,-41.1],[77.1,-37.8],[73.6,-36.4],[70.1,-38.2],[67.2,-41.0],[65.0,-44.2],[63.4,-47.9],[62.2,-51.7],[60.6,-55.3],[58.5,-58.7],[57.8,-62.1]],[[-56.6,-66.2],[-57.8,-62.8],[-59.7,-59.6],[-61.3,-56.2],[-62.9,-52.8],[-64.9,-49.6],[-67.4,-46.9],[-70.4,-44.7],[-74.0,-43.6],[-77.1,-45.3],[-78.8,-48.6],[-79.3,-52.3],[-78.2,-55.8],[-76.6,-59.2],[-74.3,-62.1],[-71.1,-64.0],[-67.4,-64.7],[-63.7,-64.8],[-60.0,-65.6],[-56.6,-66.2]]]},"out":{"c":[0.4,-21.3],"ap":[[-8.6,-74.8],[-14.9,-71.8],[-21.0,-68.7],[-27.2,-65.7],[-33.3,-62.5],[-39.4,-59.2],[-45.4,-55.8],[-51.4,-52.4],[-57.4,-48.9],[-63.2,-45.3],[-69.0,-41.6],[-74.6,-37.5],[-78.3,-31.9],[-78.8,-25.1],[-75.5,-19.1],[-70.5,-14.4],[-65.2,-10.0],[-59.9,-5.6],[-54.6,-1.2],[-49.4,3.3],[-44.1,7.7],[-38.8,12.2],[-33.5,16.5],[-28.2,21.0],[-22.9,25.4],[-17.7,29.9],[-12.4,34.3],[-7.1,38.7],[-1.0,41.8],[5.4,39.5],[11.0,35.6],[16.6,31.5],[22.2,27.5],[27.7,23.4],[33.3,19.3],[38.9,15.3],[44.5,11.3],[50.1,7.3],[55.7,3.2],[61.2,-0.8],[66.8,-4.9],[72.4,-9.0],[77.4,-13.6],[80.5,-19.7],[79.8,-26.5],[75.9,-32.1],[70.4,-36.2],[64.6,-39.9],[58.7,-43.6],[52.9,-47.2],[47.1,-50.9],[41.2,-54.5],[35.4,-58.3],[29.5,-61.9],[23.6,-65.4],[17.7,-68.9],[11.7,-72.3],[5.1,-74.1],[-1.8,-74.7],[-8.6,-74.8]],"bone":[[[3.3,-71.5],[6.3,-63.3],[14.8,-59.8],[23.5,-56.3],[31.6,-51.8],[39.7,-47.2],[46.8,-41.2],[52.5,-34.0],[57.6,-26.1],[60.7,-17.5],[61.0,-8.3],[68.5,-5.8],[77.5,-7.9],[83.4,-14.8],[84.5,-23.9],[81.5,-32.6],[74.5,-38.5],[66.4,-43.1],[58.1,-47.2],[50.2,-52.1],[42.9,-57.9],[35.3,-63.3],[26.6,-66.3],[18.6,-70.6],[11.2,-75.6],[3.3,-71.5]],[[-2.1,-75.8],[-11.5,-76.8],[-19.1,-70.7],[-28.8,-68.9],[-37.8,-65.2],[-45.8,-59.3],[-54.3,-54.5],[-63.3,-50.4],[-71.6,-45.2],[-79.3,-39.1],[-82.9,-30.1],[-81.6,-20.4],[-74.7,-13.8],[-65.6,-10.1],[-58.6,-11.1],[-59.3,-20.9],[-56.8,-30.3],[-51.3,-38.5],[-44.7,-45.8],[-36.9,-51.9],[-28.2,-56.4],[-19.0,-60.0],[-9.5,-62.7],[-0.8,-66.6],[-2.1,-75.8]]],"gap":[[[-56.3,-43.0],[-55.6,-40.6],[-56.3,-38.2],[-58.1,-36.4],[-59.8,-34.5],[-61.4,-32.6],[-63.4,-30.9],[-65.6,-29.6],[-67.7,-28.3],[-69.9,-29.1],[-70.1,-31.5],[-70.0,-34.1],[-70.1,-36.6],[-69.6,-39.1],[-68.5,-41.4],[-66.1,-42.3],[-63.6,-42.6],[-61.2,-43.5],[-58.7,-43.8],[-56.3,-43.0]]]}},"planes":{"in":[0.9363,-0.3511],"mid":[0.7222,-0.6917],"out":[0.3911,-0.9203]}};
// TRACE-END

// ---- the frame: scan coordinates [a to her back, b down] in mm, turned about the promontory and set in the scene
const ROT = (52.5 * Math.PI) / 180, P0 = [58, -98], PROMc = [-12.5, -34];
const cR = Math.cos(ROT), sR = Math.sin(ROT);
// the bones are drawn enlarged by BONE_K: her front-to-back width at the top, 10.7 cm, made the mean of 401 women scanned late in
// pregnancy, 12 cm (note 24 s4; note 37 s7 gives 12.3 in 75 women). At her own size the measured term head (note 23, note 27) has no room.
export const BONE_K = 120 / 107;
export const toScene = (p) => {
  const x = (p[0] - PROMc[0]) * BONE_K, y = (p[1] - PROMc[1]) * BONE_K;
  return [P0[0] + x * cR - y * sR, P0[1] + x * sR + y * cR];
};
const T = (arr) => arr.map(toScene);
const fromScene = (q) => { const dx = q[0] - P0[0], dy = q[1] - P0[1], x = dx * cR + dy * sR, y = -dx * sR + dy * cR; return [x / BONE_K + PROMc[0], y / BONE_K + PROMc[1]]; };

const CT_BRIM = [[16, -33], [2, -14], [-13, 6], [-28, 26], [-43, 45], [-58, 63]]; // the arcuate and pectineal lines on the hip bone, read by eye (a, b)
const CT_L5C = [-13, -65]; // centre of the fifth lumbar body, read by eye
const CT_MARK = { symTop: [-50, 66], arch: [-32, 90], tip: [47, 57], spine: [22, 62], tub: [12, 108], sacPost: [66, 8], sacAnt: [43, 8], sacMid: [53, 30] };

// hatching on a cut surface: a zig-zag of short strokes inside the polygon (one polyline per run)
function hatch(poly, gap, ang) {
  const q = poly.map((p) => rot2(p, -ang));
  let y0 = Infinity, y1 = -Infinity;
  for (const p of q) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  const runs = [];
  let flip = false;
  for (let y = y0 + gap * 0.5; y < y1; y += gap) {
    const xs = [];
    for (let i = 0; i < q.length; i++) {
      const a = q[i], b = q[(i + 1) % q.length];
      if ((a[1] <= y) !== (b[1] <= y)) xs.push(lerp(a[0], b[0], (y - a[1]) / (b[1] - a[1])));
    }
    xs.sort((m, n) => m - n);
    const segs = [];
    for (let i = 0; i + 1 < xs.length; i += 2) if (xs[i + 1] - xs[i] > gap * 0.8) segs.push([xs[i] + gap * 0.2, xs[i + 1] - gap * 0.2]);
    const row = flip ? segs.slice().reverse().map(([a, b]) => [b, a]) : segs;
    for (const [a, b] of row) {
      const last = runs[runs.length - 1];
      const p0 = [a, y], p1 = [b, y];
      if (last && Math.hypot(last[last.length - 1][0] - p0[0], last[last.length - 1][1] - p0[1]) < gap * 1.9) last.push(p0, p1);
      else runs.push([p0, p1]);
    }
    flip = !flip;
  }
  return runs.filter((r) => r.length >= 2).map((r) => r.map((p) => rot2(p, ang)));
}

const memo = {};
export function pelvisGeom() {
  if (memo.g) return memo.g;
  const S = TRACE.sag, sag = {}, ctSag = S;
  for (const k of Object.keys(S)) sag[k] = T(S[k]);
  // L3, L2, L1 and T12 as copies of her traced L4, stepped up a curve of our making (the lumbar curve of a half-reclined back: ours)
  const c4 = cen(S.l4);
  let d = [c4[0] - CT_L5C[0], c4[1] - CT_L5C[1]], c = c4, tot = 0;
  const up = [], bodies = [{ pts: S.l4, ax: [d[0] / Math.hypot(...d), d[1] / Math.hypot(...d)] }];
  for (let k = 0; k < 4; k++) {
    const st = ((k === 0 ? 4 : 5) * Math.PI) / 180;
    d = rot2(d, st); tot += st; c = [c[0] + d[0] * 1.02, c[1] + d[1] * 1.02];
    const mvS = (pts) => pts.map((p) => { const r = rot2([p[0] - c4[0], p[1] - c4[1]], tot); return [c[0] + r[0], c[1] + r[1]]; });
    const bS = mvS(S.l4);
    up.push({ body: T(bS), sp: [T(mvS(S.l4sp)), T(mvS(S.l4sp2))] });
    bodies.push({ pts: bS, ax: [d[0] / Math.hypot(...d), d[1] / Math.hypot(...d)] });
  }
  // the discs (white in the scan): the space between the end plates of two bodies, as the hull of the plates (ours)
  const plate = (pts, ax, top) => { const pr = pts.map((p) => p[0] * ax[0] + p[1] * ax[1]); const ext = top ? Math.max(...pr) : Math.min(...pr); return pts.filter((p, i) => Math.abs(pr[i] - ext) < 6); };
  const hull = (P) => { const q = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); const lo = [], hi = []; for (const p of q) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); } for (const p of q.slice().reverse()) { while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); } return lo.slice(0, -1).concat(hi.slice(0, -1)); };
  const l5pts = S.sac.filter((p) => Math.hypot(p[0] - CT_L5C[0], p[1] - CT_L5C[1]) < 26);
  const discs = [hull(plate(l5pts, bodies[0].ax, true).concat(plate(S.l4, bodies[0].ax, false))).map(toScene)];
  for (let k = 1; k < bodies.length; k++) discs.push(hull(plate(bodies[k - 1].pts, bodies[k].ax, true).concat(plate(bodies[k].pts, bodies[k].ax, false))).map(toScene));
  const M = {}; for (const k of Object.keys(CT_MARK)) M[k] = toScene(CT_MARK[k]);
  const hatches = {};
  for (const k of ['sac', 'sacB', 'l4', 'l5sp', 'l4sp', 'sym']) hatches[k] = hatch(sag[k], k === 'sym' ? 4 : 5.5, k === 'sac' ? -0.8 : -0.8);
  // the lower sacrum and tail bone: the points of the traced outline below the level of the fourth sacral segment (the ghost moves these)
  const tailW = ctSag.sac.map(([a, b]) => sstep(26, 48, b));
  memo.g = {
    sag, up, discs, hip: { out: T(TRACE.hip.out), hole: T(TRACE.hip.hole) }, brim: T(CT_BRIM), hatches, tailW, ctSac: ctSag.sac,
    prom: toScene(PROMc), symTop: M.symTop, arch: M.arch, tip: M.tip, spine: M.spine, tub: M.tub, sacPost: M.sacPost, sacAnt: M.sacAnt, sacMid: M.sacMid,
    l5: toScene([-14, -62]), l4c: toScene(c4), sacrum: sag.sac, coccyx: sag.sac,
  };
  return memo.g;
}

/** the tail bone's give: how far back (mm, the scan's frame) the lower sacrum is drawn per unit of give. The scene takes the give up to 1.3
 * (10.4 mm) while the head passes the outlet: inside the measured gain of the distance from the lower pubic joint to the tail bone,
 * 0.78 cm on average, 0.48 to 1.35 (note 24 s5d); its direction is ours */
export const COCCYX_GIVE = 8;

/** Draw the mother's bones (side). give: the tail bone's give (0..1), a: alpha, o.near: detail 0..1 (hatching, small marks).
 * o.part (the scene keeps the two pictures apart, the second changes with the give): 'fixed' draws all but the sacrum's cut with its hatching
 * and the dotted line where it rests; 'moving' draws only those; absent, all, in this order. The sacrum and the pubic joint do not touch. */
export function drawPelvisSide(e, give = 0, a = 1, o = {}) {
  const h = e.hand, P = pelvisGeom(), st = 'specimen', near = o.near ?? 1;
  const base = { standing: st, tag: false, alpha: a };
  const BONE = '#d8c59b', CUT = '#cdb27d', PAPER = '#f4ecda';
  const fixed = o.part !== 'moving', moving = o.part !== 'fixed';
  // the hip bone beyond the cut: lighter
  if (fixed) {
  h.contour(P.hip.out, { key: 'hip', ...base, alpha: 0.95 * a, weight: 1.6, wash: BONE, washAlpha: 0.62, layers: 2 });
  h.contour(P.hip.hole, { key: 'obt', ...base, alpha: 0.6 * a, weight: 0.9, wash: PAPER, washAlpha: 0.92, layers: 1 });
  h.stroke(P.brim, { key: 'brim', ...base, alpha: 0.8 * a, weight: 1.3 });
  // the discs (pale), then the spine above the traced bones: copies of her L4 (the bone is hers, the place is ours), lighter
  P.discs.forEach((dp, i) => h.contour(dp, { key: 'disc' + i, standing: 'invented', tag: false, alpha: 0.55 * a, weight: 0.6, wash: '#e9dcc4', washAlpha: 0.7, layers: 1 }));
  P.up.forEach((v, i) => {
    const al = a * (0.92 - i * 0.1);
    h.contour(v.body, { key: 'up' + i, ...base, alpha: al, weight: 1.3, wash: CUT, washAlpha: 0.42, layers: 1 });
    v.sp.forEach((s, j) => h.contour(s, { key: 'upsp' + i + j, ...base, alpha: 0.8 * al, weight: 1.0, wash: CUT, washAlpha: 0.32, layers: 1 }));
  });
  }
  // the cut bones: firm, a stronger wash, hatching. With the tail bone's give the lower sacrum and the tail bone are drawn moved back
  // (the measured gain of the distance from the lower pubic joint, its direction ours), and where they rest as a dotted line
  const cut = { ...base, weight: 1.6 };
  const moved = giveShift(give);
  for (const k of ['l4sp2', 'l4sp', 'l5sp', 'l4', 'sacB', 'sac', 'sym']) {
    if (k === 'sac' ? !moving : !fixed) continue;
    const mv = k === 'sac' && moved;
    h.contour(mv ? moved.sac : P.sag[k], { key: 'c-' + k, ...cut, wash: CUT, washAlpha: 0.62, layers: 2 });
    if (near > 0.25 && P.hatches[k]) P.hatches[k].forEach((r, i) => h.stroke(mv ? r.map(moved.move) : r, { key: 'ht-' + k + i, standing: st, tag: false, smooth: false, weight: 0.5, alpha: 0.4 * a * near }));
  }
  if (moved && moving) {
    let run = [];
    const flush = () => { if (run.length > 3) h.stroke(run, { key: 'ghost' + (flush.n = (flush.n || 0) + 1) % 4, standing: 'invented', tag: false, weight: 1.0, alpha: 0.9 * Math.min(1, give) * a, smooth: true }); run = []; };
    flush.n = 0;
    P.sag.sac.forEach((p, i) => { if (P.tailW[i] > 0.08) run.push(p); else flush(); });
    flush();
  }
}

/** The sacrum's outline with the tail bone's give (0..1.3; 1 = COCCYX_GIVE mm in the scan's frame), and a mover for any scene point
 * on the sacrum (the same shift, by its height in the scan); null when there is no give. Used by drawPelvisSide and the scene. */
export function giveShift(give) {
  if (!(give > 0.02)) return null;
  const P = pelvisGeom(), d = COCCYX_GIVE * give, dir = [0.92, -0.39];
  const w = (b) => sstep(26, 48, b);
  const move = (q) => { const s = fromScene(q), k = d * w(s[1]); return toScene([s[0] + dir[0] * k, s[1] + dir[1] * k]); };
  return { sac: P.ctSac.map(([x, y], i) => toScene([x + dir[0] * d * P.tailW[i], y + dir[1] * d * P.tailW[i]])), move };
}

// ---------------------------------------------------------------------------------------------- the term child, side view
// ONE jointed figure (head, neck, trunk, upper arm, forearm with the hand, thigh, shank, foot): shaped outlines around a skeleton of joints.
// The keys of the birth are poses of this same body (head flexion about its pivot, yaw of head and shoulders about the long axis, the
// limbs' joint angles from folded to relaxed), so the motion between keys is continuous. Local frame of the body: r along the spine from
// the crown (mm, stretched child 500 to the heel), dv toward the belly, z across (toward the viewer = the child's right side).
//   head frame (mm): w toward the face, u toward the crown, vertex to chin 125, front to back 120 with the nose (the skull alone 116),
//     biparietal 96 (z half 47-48). Profile: forehead, brow, closed eye, nose, lips, chin, ear, nape. Section by rows: the silhouette of
//     a head turned by the angle th about its long axis is the envelope of elliptical rows (exact at 0 and 90 degrees).
//   trunk rows (r: back depth D, belly depth V, half width Z): chest circumference about 322 mm and abdomen about 369 mm from the
//     ellipse of those half-axes (abdominal circumference P50 at 40 weeks 363 mm, note 23 s2e; our arithmetic).
//   limbs: thigh 73 mm and upper arm 64 mm (femur and humerus shaft P50 at 40 weeks, note 23 tables 9-10; the cartilage ends are not
//     in those numbers); shank, forearm, hand and foot are ours (the rest of the 500 mm crown-heel length, note 37).
const clampH = (x, a, b) => Math.max(a, Math.min(b, x));
const HF = [[0, 68], [16, 66.5], [30, 61], [42, 52], [50, 41], [54, 30], [55, 20], [56, 10], [53, 5], [56, -3], [60, -12], [61.5, -20], [56, -24], [57, -29], [59.5, -34], [56, -37.5], [58, -41], [53, -45], [54, -50], [50, -55], [40, -57]];
const HBK = [[40, -57], [28, -55], [14, -52], [0, -50], [-12, -47], [-24, -43], [-34, -36], [-46, -20], [-55, -4], [-60, 12], [-58, 30], [-50, 46], [-38, 58], [-22, 65], [-8, 68], [0, 68]];
const tabOf = (L) => L.map(([w, u]) => [u, w]).sort((p, q) => p[0] - q[0]);
const FT = tabOf(HF), BT = tabOf(HBK);
const tab1 = (tab, u) => { if (u <= tab[0][0]) return tab[0][1]; for (let i = 1; i < tab.length; i++) if (u <= tab[i][0]) return lerp(tab[i - 1][1], tab[i][1], (u - tab[i - 1][0]) / (tab[i][0] - tab[i - 1][0] || 1)); return tab[tab.length - 1][1]; };
const ZF = [[-57, 6], [-50, 18], [-40, 26], [-30, 22], [-21, 10], [-10, 12], [0, 22], [10, 40], [20, 46], [40, 43], [60, 26], [68, 0]];
const zbOf = (u) => Math.max(10, 47 * Math.sqrt(Math.max(0, 1 - ((u - 16) / 54) ** 2)));
const H_ROWS = (() => { const r = []; for (let i = 0; i <= 30; i++) { const u = -57 + (125 * i) / 30; r.push([u, tab1(FT, u), tab1(BT, u), tab1(ZF, u), zbOf(u)]); } return r; })();
const H_CW = -2, H_A = 58, H_B = 47; // the cranium as an ellipsoid (w centre, w and z half axes), for the seams and the visibility of marks
const hz = (w, u) => H_B * Math.sqrt(Math.max(0, 1 - ((w - H_CW) / H_A) ** 2 - ((u - 16) / 52) ** 2));
const H_SEAMS = {
  coronal: [[20, 64], [27, 52], [31, 38], [28, 26], [22, 16]],
  lambdoid: [[-34, 58], [-44, 44], [-50, 30], [-50, 16], [-44, 4]],
  squamosal: [[-30, 6], [-14, 22], [2, 26], [18, 20], [28, 10]],
  sagittal: [[24, 61], [8, 65], [-10, 65], [-28, 60]],
};
const H_FA = [[41, 56], [32, 60], [24, 59], [32, 55]]; // front soft spot (diamond); lies on the midline: z set below
const H_FP = [[-30, 56], [-40, 58], [-37, 52]]; // back soft spot (triangle)
const H_EAR = (() => { const o = []; for (let i = 0; i < 14; i++) { const t = (i / 14) * TAU; o.push([-14 + Math.cos(t) * 7.5, -12 + Math.sin(t) * 14.5 - 2.5 * Math.cos(t)]); } return o; })();
const H_PIV = [-22, -38]; // the pivot of the head on the spine (head frame)
const TR_ROWS = [[90, 18, 20, 18], [106, 20, 22, 20], [122, 28, 32, 36], [140, 40, 44, 54], [165, 45, 49, 56], [200, 46, 54, 60], [230, 46, 60, 64], [265, 50, 58, 62], [295, 55, 48, 58], [320, 55, 36, 50], [336, 40, 24, 36], [346, 16, 12, 16]];
const trAt = (r) => { const T = TR_ROWS; if (r <= T[0][0]) return T[0].slice(1); for (let i = 1; i < T.length; i++) if (r <= T[i][0]) { const t = (r - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return [1, 2, 3].map((k) => lerp(T[i - 1][k], T[i][k], t)); } return T[T.length - 1].slice(1); };
// limbs: joints from the root, the angle of every segment (deg from the spine toward the crown's opposite, + toward the belly), lengths, radii. folded / relaxed
const LIMBS = {
  arm: { root: [142, 8, 52], len: [64, 44, 17, 19], rad: [14, 10.5, 7, 8.5, 6], fold: [5, 135, 160, 165], free: [40, 100, 120, 125] },
};
// the legs: hip, knee, ankle, then a foot of its own shape. Angles in degrees: the thigh from the spine's line toward the rump (+ toward
// the belly: 90 = the hip bent at a right angle), the knee's bend (the shank turns back from the thigh's line by it, so the knee always
// points forward), the ankle (the foot's line from the shank's, 90 = a right angle, more = toes drawn up toward the shin). Two poses:
// folded in the womb (hips and knees bent, the shanks in front of the buttocks, the ankles drawn up, the soles toward the top of the
// womb), stretched as the hips are born.
// The fourth number of a pose is how far the legs swing out sideways from the belly's plane (degrees; the feet turn out by FOOT_OUT more),
// so that a child seen from the back still shows its legs apart. All angles are ours; the far leg is set a little apart so that the two
// shanks cross and the feet lie side by side.
const LEG = {
  root: [318, 6, 20], len: [73, 74], rad: [23, 15.5, 14, 9.5], foot: 72,
  fold: [134, 152, 110, 8], free: [40, 34, 80, 22],
  far: { fold: [-6, -6, 40, -6], free: [-6, -6, 4, 0] },
};
const FOOT_OUT = 20, FOOT_SEEN = 0.55; // the foot never shows less than this share of its length (ours: a foot seen end-on reads as a spike)
// the foot in profile, in units of its length (x from the ankle toward the toes, y from the ankle toward the sole): the front of the
// ankle, the instep, the toes, the ball, the arch, the round heel, the back of the heel up to the ankle (a newborn's short, broad, plump foot)
const FOOT = [[0.11, -0.12], [0.2, -0.04], [0.36, 0.02], [0.56, 0.07], [0.74, 0.1], [0.86, 0.13], [0.95, 0.17], [0.99, 0.23], [0.97, 0.29], [0.9, 0.32], [0.74, 0.33], [0.56, 0.31], [0.38, 0.3], [0.2, 0.33], [0.04, 0.36], [-0.12, 0.35], [-0.24, 0.29], [-0.29, 0.19], [-0.26, 0.08], [-0.17, 0.0], [-0.11, -0.1]];
const FOOT_TOES = [[[0.9, 0.165], [0.915, 0.2]], [[0.84, 0.13], [0.86, 0.17]], [[0.77, 0.1], [0.795, 0.14]]];
const FOOT_ARCH = [[0.04, 0.3], [0.24, 0.26], [0.46, 0.255], [0.64, 0.28]];

/** Remove the small loops a tight bend leaves in an offset outline (first self-crossing, repeated). */
function dropLoops(P, closed) {
  let pts = P.slice(), guard = 0;
  const X = (a, b, c, d) => { const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], den = r[0] * s[1] - r[1] * s[0]; if (Math.abs(den) < 1e-9) return null; const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den, u = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den; return t > 0 && t < 1 && u > 0 && u < 1 ? [a[0] + r[0] * t, a[1] + r[1] * t] : null; };
  for (let again = true; again && guard++ < 30;) {
    again = false;
    const n = pts.length;
    outer: for (let i = 0; i < n - 1; i++) for (let j = i + 2; j < n - 1; j++) {
      if (closed && i === 0 && j === n - 2) continue;
      const x = X(pts[i], pts[i + 1], pts[j], pts[j + 1]);
      if (x) { pts = pts.slice(0, i + 1).concat([x], pts.slice(j + 1)); again = true; break outer; }
    }
  }
  return pts;
}

/** A limb as one outline: smoothed centre line through the joints, offset by the radii, round at the tip, open at the root. */
function tube(J, R, nPer = 6) {
  const n = J.length, get = (i) => J[clampH(i, 0, n - 1)];
  const C = [], Rr = [];
  for (let i = 0; i < n - 1; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let k = 0; k < nPer; k++) {
      const t = k / nPer, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      C.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
      const s = t * t * (3 - 2 * t); Rr.push(lerp(R[i], R[i + 1], s));
    }
  }
  C.push(J[n - 1]); Rr.push(R[n - 1]);
  const L = [], Rt = [];
  for (let i = 0; i < C.length; i++) {
    const a = C[Math.max(0, i - 1)], b = C[Math.min(C.length - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1]; const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    L.push([C[i][0] - ty * Rr[i], C[i][1] + tx * Rr[i]]); Rt.push([C[i][0] + ty * Rr[i], C[i][1] - tx * Rr[i]]);
  }
  const e = C.length - 1, a = C[e - 1], tx0 = C[e][0] - a[0], ty0 = C[e][1] - a[1], m0 = Math.hypot(tx0, ty0) || 1, ux = tx0 / m0, uy = ty0 / m0, nx = -uy, ny = ux, re = Rr[e];
  const cap = [];
  for (let i = 1; i < 8; i++) { const t = (i / 8) * Math.PI, c = Math.cos(t), s = Math.sin(t); cap.push([C[e][0] + (nx * c + ux * s) * re, C[e][1] + (ny * c + uy * s) * re]); }
  const path = dropLoops(L.concat(cap, Rt.slice().reverse()), false);
  return { path, poly: path };
}

const childMemo = new Map();
/**
 * Geometry of the child in the picture. o.pt(r): the spine's point r mm from the crown along the child (head leading); o.flex: the head's
 * flexion (rad, + chin to chest, - tipped back); o.turn: the head's yaw about the long axis (rad, 0 = pure profile, face to the belly
 * side; + = the back of the head toward the viewer); o.body: the same for the shoulders; o.fold 0..1 the limbs' folding (1 folded); o.mold 0..1;
 * o.shoulders: how far apart the shoulders are drawn (1 as built, less folded in);
 * o.key: a string that names the pose (the geometry is kept per key).
 */
export function childGeom(o) {
  if (o.key && childMemo.has(o.key)) return childMemo.get(o.key);
  const pt = o.pt, mold = o.mold || 0, f = o.flex || 0, th = clampH(o.turn || 0, -3.2, 3.2), bt = clampH(o.body || 0, -3.2, 3.2), fold = o.fold ?? 1;
  const cth = Math.cos(th), sth = Math.sin(th), cbt = Math.cos(bt), sbt = Math.sin(bt);
  const tan = (r) => { const a = pt(r - 7), b = pt(r + 7); const dx = a[0] - b[0], dy = a[1] - b[1], m = Math.hypot(dx, dy) || 1; return [dx / m, dy / m]; }; // toward the crown
  const nbOf = (t) => [t[1], -t[0]]; // toward the belly
  const at = (r, dv = 0) => { const t = tan(r), n = nbOf(t); const p = pt(r); return [p[0] + n[0] * dv, p[1] + n[1] * dv]; };
  // ---- the head. o.head = { J, a }: the pivot of the head on the spine (J, world) and the direction of its crown axis (a, rad, world);
  // without it the head is turned about pt(106) by the flexion f (the older placement). The pivot is projected with the head's yaw.
  let J, uh, wh;
  if (o.head) { J = o.head.J; uh = [Math.cos(o.head.a), Math.sin(o.head.a)]; wh = [uh[1], -uh[0]]; }
  else {
    const tJ = tan(112), nJ = nbOf(tJ); J = pt(106);
    uh = [Math.cos(f) * tJ[0] + Math.sin(f) * nJ[0], Math.cos(f) * tJ[1] + Math.sin(f) * nJ[1]];
    wh = [Math.cos(f) * nJ[0] - Math.sin(f) * tJ[0], Math.cos(f) * nJ[1] - Math.sin(f) * tJ[1]];
  }
  const fr = [], bk = [];
  for (const [u, F, Bw, zf, zb] of H_ROWS) {
    const ws = 1 - 0.097 * mold * sstep(-35, -5, u), fw = F * ws, bw = Bw * ws, c = (fw + bw) / 2, a = (fw - bw) / 2;
    const zz = Math.abs(sth) > 0.5 ? lerp(zf, Math.max(zf, zb), (Math.abs(sth) - 0.5) * 2) : zf; // seen from the front the face's width is the head's
    fr.push([c * cth + Math.sqrt(a * a * cth * cth + zz * zz * sth * sth), u]);
    bk.push([c * cth - Math.sqrt(a * a * cth * cth + zb * zb * sth * sth), u]);
  }
  const hl = fr.slice().reverse().concat(bk.slice(1)); // head outline in (x', u), clockwise from the crown down the face and up the back
  const pivX = H_PIV[0] * cth;
  const O = [J[0] - uh[0] * H_PIV[1] - wh[0] * pivX, J[1] - uh[1] * H_PIV[1] - wh[1] * pivX];
  const HPx = (x, u) => [O[0] + uh[0] * u + wh[0] * x, O[1] + uh[1] * u + wh[1] * x];
  const ws0 = (u) => 1 - 0.097 * mold * sstep(-35, -5, u);
  const proj = (w, u, z) => [w * ws0(u) * cth + z * sth, u];
  const vis = (w, u, z) => { const nx = (w - H_CW) / (H_A * H_A), nz = z / (H_B * H_B), l = Math.hypot(nx, nz) || 1; return (-nx * sth + nz * cth) / l; };
  const head = hl.map(([x, u]) => HPx(x, u));
  // marks on the head, each a run of (x', u) with its own visibility 0..1
  const marks = [], marks3 = [];
  const faceVis = (z) => { const d = -0.82 * sth + (z >= 0 ? 0.62 : -0.62) * cth; return d; }; // a feature of the face on the near (z > 0) or far side
  const mk = (kind, pts3, closed = false, face = false) => { // pts3: [w, u, z]; split into the runs that face the viewer
    marks3.push({ kind, pts3, closed, face });
    const v = pts3.map(([w, u, z]) => (face ? faceVis(z) : vis(w, u, z)));
    let run = [], al = 1;
    const flush = () => { if (run.length >= 2) marks.push({ kind, pts: run, alpha: al, closed: closed && run.length === pts3.length }); run = []; al = 1; };
    pts3.forEach(([w, u, z], i) => { if (v[i] > 0.04) { run.push(proj(w, u, z)); al = Math.min(al, sstep(0.04, 0.4, v[i])); } else flush(); });
    flush();
  };
  for (const [k, P] of Object.entries(H_SEAMS)) {
    if (k === 'sagittal') mk('seam-' + k, P.map(([w, u]) => [w, u, 0]));
    else { mk('seam-' + k, P.map(([w, u]) => [w, u, hz(w, u)])); mk('seam-' + k + '2', P.map(([w, u]) => [w, u, -hz(w, u)])); }
  }
  mk('seam-metopic', [[34, 54, 0], [44, 44, 0], [50, 32, 0], [53, 20, 0]]);
  mk('fa', H_FA.map(([w, u], i) => [w, u, [0, 9, 0, -9][i]]), true);
  mk('fp', H_FP.map(([w, u], i) => [w, u, [0, 7, -7][i]]), true);
  // the face: closed eyes (a lid line curved down, lashes), brows, the nose (ridge, wing, nostril), the mouth, the chin; near and far side
  for (const sd of [1, -1]) {
    const eye = []; for (let i = 0; i <= 6; i++) { const t = i / 6; eye.push([39 + 11 * t - 2 * (sd < 0 ? t : 0), 3 - 2.6 * Math.sin(Math.PI * t) + 1.2 * (1 - t), sd * (22 - 9 * t)]); }
    mk(sd > 0 ? 'eye' : 'eye2', eye, false, true);
    const brow = []; for (let i = 0; i <= 5; i++) { const t = i / 5; brow.push([40 + 12 * t, 11 + 1.6 * Math.sin(Math.PI * t), sd * (24 - 10 * t)]); }
    mk(sd > 0 ? 'brow' : 'brow2', brow, false, true);
    mk(sd > 0 ? 'nostril' : 'nostril2', [[57, -20, sd * 5], [53, -21.5, sd * 9], [51, -17, sd * 10]], false, true);
    mk(sd > 0 ? 'mouth' : 'mouth2', [[57, -37.5, 0], [53, -38, sd * 7], [47, -36.5, sd * 13]], false, true);
    mk(sd > 0 ? 'cheek' : 'cheek2', [[50, -6, sd * 30], [49, -24, sd * 31], [44, -40, sd * 26]], false, true);
  }
  mk('ridge', [[55, 8, 0], [57, -3, 0], [60, -12, 0], [61, -19, 0]], false, true);
  mk('chin', [[50, -50, 6], [53, -48, 0], [50, -50, -6]], false, true);
  const ear = H_EAR.map(([w, u]) => [w, u, 46]);
  mk('ear', ear, true);
  mk('ear2', [[-16, -6, 46.5], [-13, -10, 46.5], [-14.5, -17, 46.5], [-17, -20, 46.5]]);
  mk('earF', H_EAR.map(([w, u]) => [w, u, -46]), true);
  // ---- the trunk: rows turned by the shoulders' yaw
  const rows = []; for (const r of [92, 100, 108, 114, 122, 131, 140, 152, 165, 182, 200, 215, 230, 248, 265, 280, 295, 308, 320, 328, 336, 342, 346]) rows.push(r);
  const dors = [], vent = [];
  for (const r of rows) {
    const [D, V, Z] = trAt(r), a = (D + V) / 2, c = (V - D) / 2, s = Math.sqrt(a * a * cbt * cbt + Z * Z * sbt * sbt);
    dors.push(at(r, c * cbt - s)); vent.push(at(r, c * cbt + s));
  }
  const trunk = dors.concat(vent.slice().reverse());
  const neck = [HPx(-26 * cth, -41), HPx(-8 * cth, -47), at(116, trAt(116)[0] * -0.9 * cbt + 0), at(126, -trAt(126)[0] * cbt * 0.95), at(126, trAt(126)[1] * cbt * 0.95 + 2), at(114, 25 * cbt), HPx(30 * cth, -54), HPx(12 * cth, -51)];
  // ---- limbs
  const shK = o.shoulders ?? 1; // the shoulders folded in toward the middle (1: as built; less in the tight canal: ours)
  const limb = (K, z, dAng = 0, k = 1) => {
    const Lm = LIMBS[K], [r0, dv0, zz] = Lm.root, joints = [at(r0, dv0 * cbt + z * zz * shK * sbt)];
    const et = tan(r0), e_r = [-et[0], -et[1]], nn = nbOf(et);
    let p = joints[0];
    for (let i = 0; i < Lm.len.length; i++) {
      const ang = ((lerp(Lm.free[i], Lm.fold[i], fold) + dAng) * Math.PI) / 180, c = Math.cos(ang), s = Math.sin(ang) * lerp(1, cbt, 0.9);
      p = [p[0] + Lm.len[i] * (c * e_r[0] + s * nn[0]) * k, p[1] + Lm.len[i] * (c * e_r[1] + s * nn[1]) * k];
      joints.push(p);
    }
    return { joints, ...tube(joints, Lm.rad) };
  };
  const armN = limb('arm', 1), armF = limb('arm', -1, 10);
  // the legs: hip, knee, ankle as one tube, the foot as its own outline (heel, sole with the arch, toes, instep)
  const lf = clampH(o.legFold ?? fold, 0, 1);
  const leg = (z) => {
    const far = z < 0, F = LEG.far;
    const A3 = [0, 1, 2, 3].map((i) => lerp(LEG.free[i] + (far ? F.free[i] : 0), LEG.fold[i] + (far ? F.fold[i] : 0), lf));
    const [r0, dv0, zz] = LEG.root, H = at(r0, dv0 * cbt + z * zz * sbt);
    const et = tan(r0), e_r = [-et[0], -et[1]], nn = nbOf(et), side = far ? -1 : 1;
    // a direction in the body (deg from the spine's line toward the belly, swung out sideways by ab deg), seen in the picture: the belly's
    // part shows by the body's turn (cos), the sideways part by its sine, as the hips themselves do
    const prj = (ab) => { const b = (ab * Math.PI) / 180; return Math.cos(b) * cbt + Math.sin(b) * side * sbt; };
    const dirW = (deg, ab = A3[3], fl = 0) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), p = prj(ab), s = Math.sin(a) * (p < 0 ? -1 : 1) * Math.max(Math.abs(p), fl); return [c * e_r[0] + s * nn[0], c * e_r[1] + s * nn[1]]; };
    const th = A3[0], sh = th - A3[1], ft = sh + A3[2];
    const dT = dirW(th), dS = dirW(sh);
    const K = [H[0] + LEG.len[0] * dT[0], H[1] + LEG.len[0] * dT[1]], An = [K[0] + LEG.len[1] * dS[0], K[1] + LEG.len[1] * dS[1]];
    // the thigh and the shank as two pieces, the shank laid over the thigh, so that a folded knee reads as calf against thigh
    const R = LEG.rad, tT = tube([H, K], [R[0], R[1]], 8), tS = tube([[K[0] - dS[0] * 4, K[1] - dS[1] * 4], An], [R[2], R[3]], 8);
    const Fd = dirW(ft, A3[3] + FOOT_OUT, FOOT_SEEN), Nd = dirW(ft - 90, A3[3] + FOOT_OUT, FOOT_SEEN), L = LEG.foot;
    const FP = (p) => [An[0] + L * (p[0] * Fd[0] + p[1] * Nd[0]), An[1] + L * (p[0] * Fd[1] + p[1] * Nd[1])];
    const foot = FOOT.map(FP);
    return { joints: [H, K, An], poly: tT.poly, path: tT.path, shank: tS, foot, toes: FOOT_TOES.map((s) => s.map(FP)), arch: FOOT_ARCH.map(FP), heel: FP([-0.12, 0.2]), sole: FP([0.4, 0.3]) };
  };
  const legN = leg(1), legF = leg(-1);
  const Vn = trAt(252)[1], belly = at(252, Vn * cbt + 2);
  const B = {
    head, hl, HP: HPx, marks, neck, trunk, O, uh, wh, th, mold, J,
    headC: O, headR: 58, pt, at, tan, nbOf, bt,
    armN, armF, legN, legF,
    near: cbt >= 0 ? 1 : -1,
    belly, shoulder: at(142, 6 * cbt), rump: at(346, 0), crown: HPx(0, 68), chin: HPx(46, -52),
    polys: { legN: legN.poly, armN: armN.poly, shankN: legN.shank.poly, footN: legN.foot, footF: legF.foot },
    trunkPoly: trunk,
  };
  if (o.key) { if (childMemo.size > 6) childMemo.clear(); childMemo.set(o.key, B); }
  return B;
}

/** Draw the child. Pencil (the hand of the textbook-taught): the posture and the build are taught from models and measured on newborns; MRI has filmed one living birth. */
export function drawChild(e, B, o = {}) {
  const h = e.hand, g = h.ctx, a = o.alpha ?? 1, key = o.key || 'kid';
  const SK = '#efc59f', SKF = '#e2b48f';
  const ink = { standing: 'animal', tag: false, smooth: true };
  const wt = o.weight ?? 0.95;
  const paper = (poly) => { g.save(); g.fillStyle = PALETTE.paper; g.globalAlpha = a; g.beginPath(); poly.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); g.restore(); };
  const loop = (poly, over = 0.09) => { const m = Math.max(2, Math.round(poly.length * over)); return poly.concat(poly.slice(0, m + 1)); };
  const piece = (poly, path, k, col, wal, w = wt, al = 1) => {
    paper(poly);
    h.wash(poly, { key: key + k + 'w', color: col, washAlpha: wal, layers: 1, edge: false, alpha: a });
    h.stroke(path, { key: key + k, ...ink, weight: w, alpha: a * al });
  };
  const HP = B.HP;
  // far limbs, lighter (the side away from the viewer changes as the body turns over)
  const [aF, lF, aN, lN] = B.near > 0 ? [B.armF, B.legF, B.armN, B.legN] : [B.armN, B.legN, B.armF, B.legF];
  // a foot: filled over the end of its shank, outlined from the front of the ankle round the toes and the heel to the back of the ankle,
  // with the toes' clefts and the arch as fine lines
  const foot = (L, k, col, w, al) => {
    paper(L.foot);
    h.wash(L.foot, { key: key + k + 'w', color: col, washAlpha: 0.55, layers: 1, edge: false, alpha: a });
    h.stroke(L.foot, { key: key + k, ...ink, weight: w, alpha: a * al });
    L.toes.forEach((s, i) => h.stroke(s, { key: key + k + 't' + i, ...ink, weight: w * 0.6, alpha: a * al * 0.7 }));
    h.stroke(L.arch, { key: key + k + 'ar', ...ink, weight: w * 0.5, alpha: a * al * 0.45 });
  };
  piece(aF.poly, aF.path, 'af', SKF, 0.5, wt * 0.8, 0.7);
  piece(lF.poly, lF.path, 'lf', SKF, 0.5, wt * 0.8, 0.7);
  piece(lF.shank.poly, lF.shank.path, 'lfs', SKF, 0.5, wt * 0.8, 0.7);
  foot(lF, 'ff', SKF, wt * 0.8, 0.7);
  piece(B.trunk, loop(B.trunk), 'tr', SK, 0.55, wt * 1.1);
  piece(B.head, loop(B.head, 0.07), 'hd', SK, 0.55, wt * 1.15);
  piece(lN.poly, lN.path, 'ln', SK, 0.55, wt);
  piece(lN.shank.poly, lN.shank.path, 'lns', SK, 0.55, wt);
  foot(lN, 'fn', SK, wt, 1);
  piece(aN.poly, aN.path, 'an', SK, 0.55, wt);
  headMarks();
  // the navel where the cord leaves
  h.blob(B.belly[0], B.belly[1], 2.6, 2.6, { key: key + 'nav', standing: 'animal', tag: false, wash: SKF, washAlpha: 0.9, alpha: a, n: 8, weight: 0.6 });
  function headMarks() {
    // marks on the head, in the head's own frame
    const hand = (pts, k, al, w, closed, wash) => {
      const P = pts.map(([x, u]) => HP(x, u));
      if (closed && wash) h.contour(P, { key: key + k, ...ink, weight: w, alpha: a * al, wash, washAlpha: 0.4 });
      else h.stroke(closed ? P.concat([P[0]]) : P, { key: key + k, ...ink, weight: w, alpha: a * al });
    };
    const sm = o.small ? 0.8 : 1 + 0.4 * (o.near || 0); // at a far rung the marks are thinner, at a close one firmer (the face must read)
    const fa = 1 + 0.25 * (o.near || 0); // and the marks of the face a little darker there
    for (const m of B.marks) {
      const k = m.kind;
      if (k.startsWith('seam-')) hand(m.pts, k, 0.7 * m.alpha, 0.7 * sm, false, null);
      else if (k === 'fa' || k === 'fp') hand(m.pts, k, 0.9 * m.alpha, 0.65 * sm, m.closed, '#f6ecd2');
      else if (k === 'eye' || k === 'eye2') hand(m.pts, k, 1, 1.5 * sm, false, null);
      else if (k === 'brow' || k === 'brow2') hand(m.pts, k, Math.min(1, 0.7 * fa) * m.alpha, 0.9 * sm, false, null);
      else if (k === 'mouth' || k === 'mouth2') hand(m.pts, k, 1, 1.3 * sm, false, null);
      else if (k === 'nostril' || k === 'nostril2') hand(m.pts, k, 0.95 * m.alpha, 1.0 * sm, false, null);
      else if (k === 'ridge') hand(m.pts, k, Math.min(1, 0.85 * fa) * m.alpha * clampH(Math.abs(B.th) * 1.5, 0, 1), 0.7 * sm, false, null);
      else if (k === 'cheek' || k === 'cheek2') hand(m.pts, k, 0.3 * fa * m.alpha * clampH(Math.abs(B.th) * 1.2, 0, 1), 0.55 * sm, false, null);
      else if (k === 'chin') hand(m.pts, k, Math.min(1, 0.5 * fa) * m.alpha * clampH(Math.abs(B.th), 0, 1), 0.6 * sm, false, null);
      else if (k === 'ear' || k === 'earF') hand(m.pts, k, 0.75 * m.alpha, 0.8 * sm, false, null);
      else if (k === 'ear2') hand(m.pts, k, 0.6 * m.alpha, 0.55 * sm, false, null);
    }
  }
}

// ---------------------------------------------------------------------------------------------- the view along the canal
const LEVELS = ['in', 'mid', 'out'];
let ringMemo = null;
function rings() {
  if (ringMemo) return ringMemo;
  ringMemo = LEVELS.map((n) => { const R = TRACE.ring[n]; return R; });
  return ringMemo;
}
/** A point of the traced ring at level i (scan mm u, v) relative to its centre, for labels. */
export function ringRel(i, u, v) { const R = rings()[i]; return [(u - R.c[0]) * BONE_K, (v - R.c[1]) * BONE_K]; }
/** The traced aperture of level i (0 top, 1 middle, 2 bottom): points relative to its centre (mm), front up. */
export function ringAperture(i) { const R = rings()[i]; return R.ap.map(([u, v]) => [(u - R.c[0]) * BONE_K, (v - R.c[1]) * BONE_K]); }

// the head seen from below, in plan mm: x across, s from the brow (-1) to the back of the head (+1)
const HX = 48, HS = 58;
const headWidth = (s) => Math.sqrt(Math.max(0, 1 - s * s)) * (0.9 + 0.1 * s);
/**
 * The plan: bone at the level lv (0..2 fractional), the head turned by ang (rad; 0 = back of the head straight to the front, + = toward
 * her left, the picture's right), shoulders: the angle of the bar or null. k px per mm, (cx, cy) the centre of the opening.
 * o.ghost {ang, alpha}: the head the other way round, faint and broken, under the head drawn. Returns { S, occ, gOcc } (screen px: the
 * head's frame, the back of the head drawn, the back of the faint one or null).
 */
export function drawCanal(e, cx, cy, k, lv, ang, o = {}) {
  const h = e.hand, A = o.alpha ?? 1, st = 'specimen';
  const i0 = Math.min(1, Math.floor(lv)), t = lv - i0;
  const BONE = '#d8c59b', PAPER = '#f6efdf';
  const level = (i, al, tag) => {
    if (al < 0.03) return;
    const R = rings()[i];
    const P = (p) => [cx + (p[0] - R.c[0]) * k * BONE_K, cy + (p[1] - R.c[1]) * k * BONE_K];
    R.bone.forEach((b, j) => h.contour(b.map(P), { key: 'cn-b' + i + j, standing: st, tag: false, weight: 1.4, alpha: al, wash: BONE, washAlpha: 0.5, layers: 1 }));
    h.stroke(R.ap.map(P).concat([P(R.ap[0])]), { key: 'cn-a' + i, standing: i === 0 ? st : 'invented', tag: false, weight: 0.8, alpha: al * 0.9, smooth: true });
  };
  level(i0, A * (1 - t * 0.9), true);
  if (t > 0.03) level(i0 + 1, A * t, true);
  // the head
  const mold = o.mold || 0, hs = 1 - 0.097 * mold, hx = 1 + 0.03 * mold;
  // the other side (o.ghost = {ang, alpha}): the head the other way round, as a faint broken outline with its middle seam and the small
  // back soft spot, laid over the head drawn (step 1: the back of the head to her right; its angle is ours)
  let gOcc = null;
  const drawGhost = () => {
    if (!(o.ghost && o.ghost.alpha > 0.02)) return;
    const ga = o.ghost.ang, gA = A * o.ghost.alpha, gq = [Math.sin(ga), -Math.cos(ga)], gp = [Math.cos(ga), Math.sin(ga)];
    const GS = (x, s) => [cx + k * (gq[0] * s * HS * hs + gp[0] * x * HX * hx), cy + k * (gq[1] * s * HS * hs + gp[1] * x * HX * hx)];
    const go = { standing: 'invented', tag: false, alpha: gA, smooth: true };
    for (let j = 0; j < 40; j += 4) { const run = []; for (let m = 0; m <= 2; m++) { const tt = ((j + m) / 40) * TAU, s = Math.cos(tt); run.push(GS(Math.sin(tt) * headWidth(s), s)); } h.stroke(run, { key: 'cn-g' + j, ...go, weight: 1.5 }); }
    h.stroke([GS(0, -0.02), GS(0, 0.74)], { key: 'cn-gsg', ...go, weight: 1.0, alpha: 0.8 * gA });
    h.stroke([GS(0, 0.7), GS(0.09, 0.8), GS(-0.09, 0.8), GS(0, 0.7)], { key: 'cn-gfp', ...go, weight: 1.0, smooth: false });
    gOcc = GS(0, 1);
  };
  const occ = [Math.sin(ang), -Math.cos(ang)], per = [Math.cos(ang), Math.sin(ang)];
  const S = (x, s) => [cx + k * (occ[0] * s * HS * hs + per[0] * x * HX * hx), cy + k * (occ[1] * s * HS * hs + per[1] * x * HX * hx)];
  const hd = [];
  for (let j = 0; j < 40; j++) { const tt = (j / 40) * TAU, s = Math.cos(tt), x = Math.sin(tt) * headWidth(s); hd.push(S(x, s)); }
  // after its birth (o.headA < 1) the head is below the outlet, between it and the viewer: drawn lighter, so that the shoulders and the
  // body passing the outlet behind it can be seen
  const HA = A * (o.headA ?? 1);
  if (o.body > 0.02) { // the trunk passing the outlet: its cross-section, an oval along the shoulders' line (ours)
    const sa = o.shoulders ?? 0, ca = Math.cos(sa), sn = Math.sin(sa), tr = [];
    for (let j = 0; j < 28; j++) { const tt = (j / 28) * TAU, x = Math.cos(tt) * 52, y = Math.sin(tt) * 44; tr.push([cx + k * (x * ca - y * sn), cy + k * (x * sn + y * ca)]); }
    h.contour(tr, { key: 'cn-tr', standing: 'animal', tag: false, alpha: A * o.body, weight: 1.1, wash: '#efc59f', washAlpha: 0.45, layers: 1 });
  }
  if (HA < 0.03) return { S, gOcc };
  const inv = { standing: 'animal', tag: false, alpha: HA };
  h.contour(hd, { key: 'cn-h', ...inv, weight: 1.2, wash: '#efc59f', washAlpha: 0.5, layers: 1 });
  // brow ridge and nose beyond the brow end, ears at the sides
  h.stroke([S(-0.5, -1.0), S(0, -1.1), S(0.5, -1.0)], { key: 'cn-brow', ...inv, weight: 1.0, alpha: 0.7 * HA });
  for (const sg of [-1, 1]) h.stroke([S(sg * 1.0, 0.0), S(sg * 1.1, 0.18), S(sg * 1.0, 0.34)], { key: 'cn-ear' + sg, ...inv, weight: 1.0, alpha: 0.8 * HA });
  // seams: sagittal, metopic, coronal, lambdoid; the soft spots
  const ln = (pts, key, al = 0.9, w = 0.8) => h.stroke(pts.map(([x, s]) => S(x, s)), { key, ...inv, weight: w, alpha: al * HA, smooth: true });
  ln([[0, -0.02], [0, 0.74]], 'cn-sg'); ln([[0, -0.32], [0, -0.98]], 'cn-me', 0.7);
  for (const sg of [-1, 1]) {
    ln([[sg * 0.2, -0.16], [sg * 0.55, -0.2], [sg * 0.88, -0.38]], 'cn-co' + sg);
    ln([[sg * 0.07, 0.78], [sg * 0.45, 0.68], [sg * 0.84, 0.5]], 'cn-la' + sg);
    if (mold > 0.2) { ln([[sg * 0.22, -0.13], [sg * 0.57, -0.17], [sg * 0.9, -0.35]], 'cn-com' + sg, 0.7 * mold, 0.6); ln([[sg * 0.09, 0.81], [sg * 0.47, 0.71], [sg * 0.86, 0.53]], 'cn-lam' + sg, 0.7 * mold, 0.6); }
  }
  h.contour([S(0, -0.34), S(0.2, -0.16), S(0, 0.02), S(-0.2, -0.16)], { key: 'cn-fa', ...inv, weight: 0.7, wash: '#f8eed2', washAlpha: 0.95, layers: 1 });
  h.contour([S(0, 0.7), S(0.09, 0.8), S(-0.09, 0.8)], { key: 'cn-fp', ...inv, weight: 0.7, wash: '#f8eed2', washAlpha: 0.95, layers: 1 });
  drawGhost();
  // the shoulders: a bar behind the head; once the head is born, a round end at each shoulder (o.shEnds: [front, back] alpha), the one
  // that has been born faded
  if (o.shoulders != null) {
    const sa = o.shoulders, bx = Math.cos(sa) * 60 * k, by = Math.sin(sa) * 60 * k, mx = cx + occ[0] * 14 * k * (1 - (o.born || 0)), my = cy + occ[1] * 14 * k * (1 - (o.born || 0));
    const pts = [[mx - bx, my - by], [mx + bx, my + by]];
    h.stroke(pts, { key: 'cn-sh', standing: 'animal', tag: false, weight: 3.2, alpha: 0.7 * (o.shA ?? 1) * A, smooth: false });
    if (o.shEnds) pts.forEach((p, j) => { const al = o.shEnds[p[1] < my ? 0 : 1]; if (al > 0.03) h.blob(p[0], p[1], 9 * k, 9 * k, { key: 'cn-se' + j, standing: 'animal', tag: false, wash: '#efc59f', washAlpha: 0.7, alpha: A * al, n: 10, weight: 1 }); });
  }
  return { S, occ: S(0, 1), gOcc };
}
