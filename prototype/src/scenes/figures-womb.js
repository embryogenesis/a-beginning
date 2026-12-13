// SPDX-License-Identifier: AGPL-3.0-or-later
//
// figures-womb.js - the living child of chapter 11 (weeks 10 to 40 from the last period): its movements week by week,
// the look of its skin, hair, vernix, eyes and ears, and the small geometry that lets it reach, brace and fit in its room.
// Used by c11.js only. The child is ONE jointed figure of its own (childRig, drawChild below: joints, shaped outlines, a profile that changes
// with the weeks, hands with fingers, feet with toes), after the principles of chapter 12's term child (figures-birth.js) but parameterised by
// the week. It takes blendPose and drawCord from body.js and edits nothing there.
//
// WEEKS. Everything here counts weeks from the last period (GA). Where a textbook counts from fertilisation (Moore, Sadler,
// Larsen) the week was moved on by two (corpus note 54 s1, "GA (my +2)"; that move is the note's arithmetic, not a source's).
//
// WHAT IS MEASURED AND WHAT IS OURS. Which movement appears at which week, and (where one is given) how often, comes from
// corpus note 54 (and notes 14, 27, 34 it rests on). How a movement LOOKS is ours: every pose, every angle, the tempo inside a
// movement. Movements that are rare in real time (a startle every two to five minutes, a change of position every three minutes)
// are shown more often than measured, so that something happens in the picture; the card says the real rate. The shares of time
// (general movement, rest, breathing) are kept as they were measured, in real time.
//
// DRAWING SHEET (week: what is drawn; locator = row of corpus note 54 section A, B, C or "5" for the week table)
//   10   startles (about 30 an hour; drawn every 25 s), general movements 12.5 % of the time, hiccup bouts, first breathing (10+2),
//        stretches, hand to face rare, limbs float, child lies on its back .................. A: DV85, DV82; 5: week 10
//   12   hand to face "clearly visible from 12 weeks", jaw opens, rubbing the temple (10-13) .... A: DV85, PIO10, KUR03
//   13-15 changes of position at their peak (about 20 an hour, a whole turn in about 2 s) ........ A: DV82 Fig. 15
//   14   feet against the wall, a crouch and a push of 6-10 s, a sudden release; stepping; back arched ... A: PIO10
//   15   yawn (earliest 15 by one source; 11+3 by another); first lip-corner pull (15-16), more at 18-20 ... A: DV85, PIO10
//   16-20 sitting with the hands on the knees, head held up; somersaults at 20 ................. A: PIO10 (sources: row "10 to 40 the room")
//   17   last week with hiccup bouts in the sources .................................................. A: DV85
//   19   breathing share 6 %; sucking and swallowing consistent from 18-20 ..................... A: DV85, PIO10
//   22-25 no longer lies on its back; feet almost always against the wall ............................ A: PIO10
//   24-25 the cord is grasped when it strikes the palm (4-6 s) ........................................ A: PIO10
//   24-36 the mouth opens before the hand arrives, more often with each week ....................... A: REI14 (abstract)
//   25   the yawn with the brows raised, 8-10 s, everything else stops ............................ A: PIO10
//   26   the lids stay closed to about 26 weeks, then open briefly now and then ................. A: PIO10, EIN21, MOO, DON20
//   26-36 a stroked belly: the hand goes to the wall, touches itself less (from 26) .............. B: MN15 group, row 1.9
//   30   suck and swallow coordinated 30-40; clusters of rapid eye movements; breathing after meals (30-31) .. A: PIO10, EIN21, PAT80
//   33-36 head movements more during light on the belly ............................................ B: DON20
//   36-40 quiet sleep, active sleep, quiet awake, active awake: 24, 64, 3, 9 % of the time ...... A: NIJ82, EIN21 (cited)
//   38-39 movement at its peak between 21 h and 01 h; breathing least in the evening ............ A: PAT82, PAT80
// SKIN AND HAIR (textbook, weeks moved +2; all of it is how the surface looks, not a measured outline)
//   skin thin and red with vessels showing to about 27 (23-27 wrinkled, dark pink to red), pink and smooth, limbs rounded, by 32-36;
//   fat 3.5 % of the weight at 28-31, 8 % at 32-36, about 16 % at term ................................ C: SAD, MOO
//   first lanugo 14; abundant 19-22 and the body covered by 22; head hair and eyebrows clearly visible at 22 ...... C: LAR, MOO, SAD
//   vernix from about 19-22 (timing contested: Sadler "by the end of intrauterine life") ................ C: MOO, LAR, SAD
//   ear near its final place at 18; eyes face forward at 18 ................................................ C: MOO
//   fingernails 26, toenails 28 ................................................................................ C: MOO
//
// All the poses and outlines are in the `invented` hand (dotted pencil) because no week-by-week body surface exists in any dataset held here
// (the traced outlines of chapter 10 stop at week 8 since fertilisation) and the posture of every moment is ours. Chapter 12 draws its term child
// in pencil (`animal`): there the posture is the textbook's and the sizes are measured on newborns; here neither holds, so the weakest thing wins.
// The sizes of the figure are measured where a table holds them (see the block "the jointed child" below).

import { PALETTE } from '../draw/paper.js';
import { smoothstep as sm } from '../draw/rng.js';
import { blendPose, drawCord } from './body.js';
import { pelvisGeom, toScene, BONE_K } from './figures-birth.js';

const TAU = Math.PI * 2;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

// ------------------------------------------------------------------------------- deterministic helpers
/** A number in [0, 1) from two integers (no Math.random: the same on every machine and every frame). */
export function hash01(n, salt = 0) {
  let h = Math.imul(n | 0, 374761393) + Math.imul(salt | 0, 668265263) + 0x9e3779b9;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/**
 * A recurring event: one in each slot of `period` seconds, lasting `dur`, at a place in its slot that the hash decides;
 * it happens only if the hash is below `p`. Returns { e (sin squared envelope), u (0..1 inside the event, else -1), n, s (start) }.
 */
export function ev(t, period, dur, salt, p = 1, phase = 0) {
  const n = Math.floor((t + phase) / period);
  if (p < 1 && hash01(n, salt + 7) >= p) return { e: 0, u: -1, n, s: 0 };
  const s = n * period - phase + hash01(n, salt) * Math.max(0, period - dur);
  const u = (t - s) / dur;
  return u >= 0 && u <= 1 ? { e: Math.sin(Math.PI * u) ** 2, u, n, s } : { e: 0, u: -1, n, s };
}
export const plateau = (u, a = 0.25, b = 0.75) => (u < 0 ? 0 : sm(0, a, u) * (1 - sm(b, 1, u)));
const circ = (h, c, sg) => { let d = Math.abs(h - c); d = Math.min(d, 24 - d); return Math.exp(-(d * d) / (2 * sg * sg)); };
const tab = (nodes, x) => {
  if (x <= nodes[0][0]) return nodes[0][1];
  for (let i = 1; i < nodes.length; i++) if (x <= nodes[i][0]) { const [a, va] = nodes[i - 1], [b, vb] = nodes[i]; return lerp(va, vb, (x - a) / (b - a)); }
  return nodes[nodes.length - 1][1];
};

const hex = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
export function mixHex(a, b, t) {
  const A = hex(a), B = hex(b);
  const m = A.map((v, i) => Math.round(lerp(v, B[i], clamp(t, 0, 1))));
  return '#' + m.map((v) => v.toString(16).padStart(2, '0')).join('');
}

// ------------------------------------------------------------------------------- poses (ours)
// as in body.js POSES: turn (trunk curl), neck, arm / leg = [hip or shoulder angle, elbow or knee flexion, wrist or ankle bend] in degrees
const FLOAT = { turn: 0.3, neck: 0.12, arm: [-34, 96, -15], armF: [-28, 92, -15], leg: [42, 118, 80], legF: [38, 114, 80] };
const ARCH = { turn: 0.62, neck: 0.2, arm: [-40, 92, -15], armF: [-34, 90, -15], leg: [50, 116, 80], legF: [44, 112, 80] };
const SIT = { turn: 1.1, neck: 0.12, arm: [10, 66, -15], armF: [4, 62, -15], leg: [68, 122, 70], legF: [62, 118, 70] };
const CROWD = { turn: 1.3, neck: 0.4, arm: [-42, 88, -15], armF: [-38, 85, -15], leg: [34, 102, 80], legF: [30, 100, 80] };
const STARTLE = { turn: 0.16, neck: -0.28, arm: [72, 14, -15], armF: [66, 16, -15], leg: [78, 24, 60], legF: [72, 26, 60] };
const STRETCH = { turn: 0.1, neck: -0.4, arm: [64, 14, -10], armF: [58, 16, -10], leg: [-52, 12, 60], legF: [-46, 14, 60] };
const BRACE = { turn: 1.0, neck: 0.3, arm: [-30, 90, -15], armF: [-26, 88, -15], leg: [64, 136, 70], legF: [58, 132, 70] };
const PUSH = { turn: 0.55, neck: 0.25, arm: [-30, 90, -15], armF: [-26, 88, -15], leg: [26, 22, 48], legF: [22, 24, 48] };
const TUMBLE = { turn: 0.5, neck: 0.1, arm: [58, 40, -15], armF: [-60, 30, -15], leg: [58, 58, 60], legF: [-38, 40, 60] };

export const WOMB_POSES = { FLOAT, ARCH, SIT, CROWD, STARTLE, STRETCH, BRACE, PUSH, TUMBLE };

/** The resting posture by week: floating on its back, back arched (14-16), sitting (16-20), cramped (from 22), as at term (from 32). */
export function basePose(w) {
  let b = blendPose('curled', FLOAT, sm(10.6, 13.2, w));
  b = blendPose(b, ARCH, sm(13.4, 15, w));
  b = blendPose(b, SIT, sm(15.6, 17, w));
  b = blendPose(b, CROWD, sm(20, 23, w));
  b = blendPose(b, 'term', sm(26, 34, w));
  return b;
}

// ------------------------------------------------------------------------------- behavioural states near term
// four states recurring about every 90 minutes (cited), drawn in a cycle of 60 s: shares 24, 64, 3 and 9 per cent of the time
// (the lower ends of the cited ranges, which add to 100). Order inside the cycle is ours.
export const STATES = {
  qs: { id: 'qs', name: 'quiet sleep', act: 0.05 },
  as: { id: 'as', name: 'active sleep', act: 0.6 },
  qa: { id: 'qa', name: 'quiet awake', act: 0.12 },
  aa: { id: 'aa', name: 'active awake', act: 1.5 },
};
const CYCLE = [['qs', 14.4], ['as', 19.2], ['qa', 1.8], ['aa', 5.4], ['as', 19.2]];
export const STATE_CYCLE_S = 60;
export function stateOf(t) {
  let x = ((t % 60) + 60) % 60;
  for (const [id, d] of CYCLE) { if (x < d) return { ...STATES[id], u: x / d }; x -= d; }
  return { ...STATES.qs, u: 0 };
}

// general movement share of the time (de Vries 1985, 1988): 12.5 % at 10 wk, 11.5-15.5 to 19, 9 % at 21, 7 % at 29, 4 % at 37
const GM_SHARE = [[10, 0.125], [13, 0.135], [19, 0.135], [21, 0.09], [29, 0.07], [37, 0.04], [40, 0.04]];

// ------------------------------------------------------------------------------- the movement programme
/**
 * What the child does at week `w` and scene second `t` (a pure function: no clock, no random numbers; it freezes with t).
 * S: free (0 tight .. 1 roomy), day {h} (hour of a day, when the viewer has set one going), armP/headP/mouthP (the scene's own
 * measured-rate streams, 0..1), voice (0..1 answer to a voice), touch (0..1 the belly being stroked), light (0..1 light on the belly
 * and for a while after), afterLight (0..1).
 */
export function programme(w, t, S = {}) {
  const free = S.free ?? 0.5;
  const amp = lerp(1, 0.62, sm(22, 38, w)); // smaller movements late (less room)
  const stA = sm(36, 38.2, w);
  const st = stateOf(t);
  const stateAct = (stA > 0 ? lerp(1, st.act, stA) : 1) * (S.calm ?? 1);
  // ---- the day (only when the viewer has set one going)
  const hr = S.day ? S.day.h : null;
  let dayAct = 1, breathMul = 1;
  if (hr != null) {
    if (w >= 37) { dayAct = 1 + 0.9 * circ(hr, 23, 2.8) - 0.3 * circ(hr, 10, 3.2); breathMul = 1 - 0.75 * circ(hr, 21.7, 2.7) + 1.4 * circ(hr, 5.5, 1.4); }
    else if (w >= 30) { breathMul = 1 + 2.4 * (circ(hr, 10.5, 0.8) + circ(hr, 15.5, 0.8) + circ(hr, 21.5, 0.8)); }
  }
  const act = clamp(stateAct * dayAct, 0.03, 1.6);
  const lively = Math.min(1, act);
  const M = { w, t, act, state: stA > 0.5 ? st : null, stateA: stA, amp };

  // ---- yawn: from 15 wk (rare), mature from 25 wk (brows up, 8-10 s, everything else stops)
  let yawn = 0;
  if (w >= 15) { const y = ev(t, w < 25 ? 140 : 97, 9, 11, 1, 23); yawn = plateau(y.u, 0.34, 0.66); }
  const calm = 1 - yawn;
  M.yawn = yawn;
  M.brow = w >= 25 ? yawn : 0;

  // ---- startle, 10 to 20 wk
  let startle = 0;
  if (w >= 10 && w < 20.5) startle = ev(t, lerp(25, 75, sm(10, 15, w)), 0.8, 12, 1).e * calm * lively;
  M.startle = startle;
  // ---- hiccup bouts, 10 to 17 wk: 9 s, a jerk about every 2 s
  let jerk = 0;
  if (w >= 10 && w < 17.6) {
    const b = ev(t, 60, 9.5, 13, 1 - sm(16.6, 17.6, w), 11);
    if (b.u >= 0) { const ph = ((t - b.s) / 2) % 1; jerk = plateau(b.u, 0.08, 0.92) * Math.exp(-9 * ph); }
  }
  M.hiccup = jerk * calm;
  M.hiccBout = jerk > 0.001 || (w >= 10 && w < 17.6 && ev(t, 60, 9.5, 13, 1 - sm(16.6, 17.6, w), 11).u >= 0);
  // ---- stretch, 10 to 15 wk
  M.stretch = w >= 10 && w < 15.6 ? ev(t, 60, 4, 14, 1, 31).e * calm * lively * (1 - sm(14.6, 15.6, w)) : 0;
  // ---- general movements: slow waves of the whole body
  const gs = tab(GM_SHARE, w);
  const gmev = ev(t, 8 / gs, 8, 15, 1, 13);
  const gm = plateau(gmev.u, 0.2, 0.8) * calm * Math.min(1.3, act) * amp;
  M.gm = gm;
  // ---- changes of position (10-22): slots of 12 s; the child changes position in a slot with a chance that peaks at 13-15 wk
  const turnP = clamp(0.1 + 0.8 * sm(10, 13, w) * (1 - sm(15, 22.5, w)), 0, 0.95) * (w < 10 ? 0 : 1);
  const turnAmp = 1.45 * sm(10, 12.5, w) * (1 - sm(16, 24, w)) * (0.35 + 0.65 * free);
  let tv = 0, tumble = 0;
  if (turnAmp > 0.02) {
    const SLOT = 12, j = Math.floor(t / SLOT);
    const fired = (k) => hash01(k, 61) < turnP;
    const tgt = (k) => (hash01(k, 62) * 2 - 1) * turnAmp;
    const lastFired = (k) => { for (let q = 0; q < 8; q++) if (fired(k - q)) return k - q; return null; };
    const m = lastFired(j);
    if (m != null) {
      const prev = lastFired(m - 1);
      const from = prev != null ? tgt(prev) : 0;
      const u = clamp((t - m * SLOT) / 2, 0, 1);
      tv = lerp(from, tgt(m), sm(0, 1, u));
      if (m === j && u < 1) tumble = Math.sin(Math.PI * u);
    }
  }
  M.turn = tv;
  M.tumble = tumble * calm * lively;
  // somersault at about 20 wk
  let flip = 0;
  if (w >= 18 && w < 22.5) { const f = ev(t, 52, 3, 71, 1 - 0.4 * sm(21, 22.5, w), 17); if (f.u >= 0) flip = (hash01(f.n, 72) < 0.5 ? -1 : 1) * TAU * sm(0, 1, f.u); M.somer = f.u >= 0 ? Math.sin(Math.PI * f.u) : 0; }
  M.flip = flip;
  // ---- feet on the wall: a crouch, a push of 6-10 s and a sudden release (14-22 wk); from 22 wk the feet are almost always there
  let brace = 0, push = 0, release = 0;
  if (w >= 14) {
    if (w < 22.5) {
      const b = ev(t, 44, 17, 72, 1 - sm(21, 22.5, w), 9);
      if (b.u >= 0) {
        brace = sm(0.06, 0.18, b.u) * (1 - sm(0.6, 0.64, b.u));
        push = sm(0.12, 0.6, b.u) * (1 - sm(0.6, 0.64, b.u));
        release = Math.exp(-14 * Math.max(0, b.u - 0.6)) * sm(0.6, 0.605, b.u) * (1 - sm(0.8, 0.9, b.u));
      }
    }
    const base = sm(21.5, 25, w) * 0.92;
    brace = Math.max(brace * (1 - base), base) * (stA > 0.5 && st.id === 'qs' ? 0.9 : 1);
    if (w >= 22) {
      const k = ev(t, 14, 6.5, 73, 0.75 * lively + 0.1);
      const pp = k.u >= 0 ? sm(0.05, 0.62, k.u) * (1 - sm(0.62, 0.66, k.u)) : 0;
      push = Math.max(push, pp * lively);
      if (k.u >= 0.62) release = Math.max(release, Math.exp(-12 * (k.u - 0.62)) * (1 - sm(0.85, 0.95, k.u)) * lively);
    }
  }
  M.brace = brace; M.push = push * calm; M.release = release * calm;
  M.kick = release * calm * (1 + 0.9 * sm(22, 38, w)); // late kicks are the stronger ones
  // ---- stepping against the wall (14-22 wk): alternate legs
  const stepE = w >= 13.5 && w < 22 ? ev(t, 36, 6, 74, 1, 5).e * calm * lively : 0;
  M.step = stepE * Math.sin(TAU * t * (w < 16 ? 0.4 : 1.0));
  M.stepE = stepE;
  // ---- hand: scratch and rub (10-13), hand to face (clearly from 12), the far hand (from 13); mouth first (24-36)
  const pHF = w < 12 ? 0.3 : w < 13 ? lerp(0.3, 1, w - 12) : 1;
  const hf = ev(t, 34, 15, 81, pHF, 7);
  const hAt = plateau(hf.u, 0.22, 0.7) * calm;
  const rubbing = w < 14 ? 0.18 * Math.sin(TAU * t * 2.1) * hAt : 0;
  const far = w >= 13 ? ev(t, 51, 12, 82, 0.85, 21) : { u: -1 };
  M.handToFace = hAt;
  M.handToFaceFar = plateau(far.u, 0.25, 0.7) * calm * 0.9;
  M.rub = rubbing;
  // the mouth opens before the hand arrives (24-36 wk): the share of such hands rises with the weeks
  let mouth = 0;
  if (hf.u >= 0 && w >= 24 && w < 36.6) {
    const antic = hash01(hf.n, 83) < lerp(0.25, 0.95, clamp((w - 24) / 12, 0, 1));
    mouth = antic ? 0.6 * sm(0.0, 0.1, hf.u) * (1 - sm(0.26, 0.34, hf.u)) : 0.55 * sm(0.3, 0.38, hf.u) * (1 - sm(0.5, 0.58, hf.u));
    M.anticipated = antic;
  }
  // sucking and swallowing in bursts of 4-6 s (12.6 wk on; every child by 18-20; coordinated from 30)
  const sw = ev(t, 45, 5, 91, w < 12.6 ? 0 : w < 18 ? 0.5 : 1, 3);
  const suckBurst = plateau(sw.u, 0.1, 0.9) * (0.5 + 0.5 * Math.sin(TAU * 1.3 * t)) * (w >= 30 ? 0.3 : 0.22);
  // thumb in mouth: held for a second or two before about 25 wk; a sucking rhythm from 25
  const thumb = w >= 25 && hAt > 0.6 ? 0.25 * (0.5 + 0.5 * Math.sin(TAU * 1.4 * t)) : 0;
  M.mouthOpen = clamp(Math.max(mouth, yawn, suckBurst * calm, thumb), 0, 1);
  M.suck = Math.max(suckBurst, thumb);
  // ---- breathing bouts (10+2 on): 12 s; a share of 2 % at 10 wk and 6 % at 19; faster after 15 wk; with the day, tied to meals (30-37 wk)
  const duty = lerp(0.02, 0.06, clamp((w - 10) / 9, 0, 1));
  let pB = (w < 10.2 ? 0 : w < 15 ? 0.3 : 0.45) * breathMul;
  if (stA > 0.5) pB *= st.id === 'qs' ? 0.15 : st.id === 'as' ? 1.8 : 1;
  const br = ev(t, 45, 12, 101, clamp(pB, 0, 1), 17);
  M.breathBout = plateau(br.u, 0.12, 0.88);
  M.breathPhase = TAU * lerp(0.4, 1.1, sm(11, 15, w)) * t;
  M.swell = M.breathBout * (0.5 + 0.5 * Math.sin(M.breathPhase)) * calm;
  M.duty = duty;
  // ---- face: lip-corner pulls (15-25 wk, 1-3 s), lids (closed to about 26 wk; then briefly open), slow and rapid eye movements
  M.smile = w >= 15 && w < 25.5 ? ev(t, w < 18 ? 42 : 24, 2.2, 111, 1, 9).e * (w < 16.5 ? 0.7 : 1) : 0;
  let lid = 0;
  if (w >= 26) {
    lid = ev(t, 38, 1.8, 121, 1, 5).e * 0.9;
    if (stA > 0.5 && (st.id === 'qa' || st.id === 'aa')) lid = Math.max(lid, 0.85 * plateau(st.u, 0.15, 0.85));
  }
  M.lid = lid * (S.touch > 0.5 ? 1 : 1);
  M.rem = (w >= 30 && (stA < 0.5 || st.id === 'as')) ? 0.5 + 0.5 * Math.sin(TAU * 0.35 * t) : 0;
  M.afterLight = S.afterLight ?? 0;
  // ---- the cord grasped (24-36 wk: 4-6 s when it strikes the palm)
  M.grasp = w >= 24 && w < 37 ? plateau(ev(t, 70, 5, 131, 1, 40).u, 0.18, 0.82) * calm : 0;
  // ---- twitches (arms, legs), the small quick ones
  const tw = ev(t, 6, 0.5, 151, w < 20 ? 1 : stA > 0.5 && st.id === 'as' ? 1 : 0.35, 1);
  M.twitch = tw.e * lively;
  // ---- touch from outside: the child touches the wall under the hand (from 26 wk); it touches itself less while that goes on
  M.wallTouch = w >= 26 ? clamp((S.touch ?? 0) * 1.2 - 0.2, 0, 1) : 0;

  // ---- the pose: base, then the events laid over it
  let pose = basePose(w);
  pose = blendPose(pose, STARTLE, 0.9 * M.startle);
  pose = blendPose(pose, STRETCH, M.stretch);
  pose = blendPose(pose, BRACE, 0.85 * brace);
  pose = blendPose(pose, PUSH, M.push);
  pose = blendPose(pose, TUMBLE, 0.7 * M.tumble);
  M.pose = pose;
  // sways and small movements of the limbs
  const s1 = Math.sin(TAU * t / 3.1), s2 = Math.sin(TAU * t / 4.3 + 1), s3 = Math.sin(TAU * t / 5.2 + 2);
  const fid = 0.04 * Math.sin(TAU * t / 7.3) + 0.03 * Math.sin(TAU * t / 3.7 + 1);
  const armAmt = Math.max(S.armP ?? 0, S.voice ?? 0);
  M.armAmt = armAmt;
  M.arm = (1.1 * armAmt + 0.7 * gm * s1 + 0.6 * M.hiccup + 0.35 * M.twitch * Math.sin(TAU * t * 7) + fid) * amp;
  M.elbow = -0.6 * armAmt + 0.4 * gm * s2 + rubbing;
  M.leg = (0.5 * gm * s2 + 0.3 * M.step + 0.25 * M.twitch * Math.sin(TAU * t * 6) + 0.35 * M.hiccup) * amp;
  M.knee = (0.4 * gm * s3 + 0.35 * Math.abs(M.step) + 0.3 * M.hiccup) * amp;
  M.head = 0.3 * (S.headP ?? 0) + 0.25 * gm * s3 - 0.3 * M.hiccup - 0.45 * yawn - 0.15 * M.startle + 0.35 * (S.light ?? 0) * Math.sin(TAU * t * 0.7) + 0.02 * s1;
  M.mouthTouch = S.mouthP ?? 0;

  // ---- for the jointed figure: where the near hand goes, how the hands are held, what the jaw and the lips do
  // (which place on the head is ours; the weeks the sources give for hand to face (clear from 12), rubbing the temple and forehead (10-13),
  // the mouth, fists on the eyes (16-18) and the thumb at the mouth are the sheet's)
  const hv = hash01(hf.n, 84);
  let to = 'cheek', contact = 'palm', hcurl = 0.32, hthumb = 0.55;
  if (w < 14) { to = hv < 0.45 ? 'temple' : hv < 0.75 ? 'forehead' : 'cheek'; }
  else if (w < 20) { to = hv < 0.4 ? 'mouth' : hv < 0.62 ? 'cheek' : hv < 0.82 ? 'eye' : 'temple'; if (w >= 16.5 && w < 18.5 && hv >= 0.62 && hv < 0.82) to = 'eye'; else if (to === 'eye') to = 'cheek'; }
  else { to = hv < 0.55 ? 'mouth' : hv < 0.8 ? 'cheek' : 'temple'; }
  const thumbing = to === 'mouth' && (w >= 25 ? hAt > 0.55 : hf.u >= 0 && hf.u < 0.45) && w >= 14;
  if (to === 'mouth') { contact = thumbing ? 'thumb' : 'tip'; hcurl = thumbing ? 0.88 : 0.5; hthumb = thumbing ? 1 : 0.5; }
  else if (to === 'eye') { contact = 'knuckle'; hcurl = 0.92; hthumb = 0.15; }
  else if (to === 'temple' || to === 'forehead') { contact = 'palm'; hcurl = 0.22; }
  M.faceReach = { to, contact, curl: hcurl, thumb: hthumb };
  M.thumbing = thumbing;
  const night = stA > 0.5 && (st.id === 'qs' || st.id === 'as');
  const startleOpen = Math.max(M.startle, M.stretch);
  M.curl = lerp(0.3, night ? 0.7 : 0.5, sm(26, 38, w)) * (1 - 0.95 * startleOpen) * (1 - 0.6 * M.gm);
  M.thumbOut = lerp(0.55, night ? 0.1 : 0.3, sm(28, 38, w)) * (1 - 0.5 * startleOpen) + 0.4 * startleOpen;
  M.spread = startleOpen;
  M.sit = sm(15.6, 17, w) * (1 - sm(20, 23, w)) * calm;
  M.jaw = M.mouthOpen;
  M.purse = clamp(M.suck * 3.2, 0, 1) * (1 - yawn);
  return M;
}

// ------------------------------------------------------------------------------- the jointed child
// ONE figure for every week from 10 to 40, drawn by us from proportion (nothing traced), in the dotted hand of what is ours.
//
// SIZES (what is measured, what is ours). Per week the figure is sized from numbers the notes hold:
//   crown-rump length: the scene's own line (crl, mm; the textbook bins, the week-10 median) - the figure's spine plus head is that
//     long, with 4 % of neutral flexion (ours) so that the neutral pose measures the crl chord;
//   head: circumference P50 / pi from 14 wk (note 23 s2e, table 7: 100 mm at 14, 173 at 20, 264 at 28, 296 at 32, 321 at 36, 342 at 40);
//     before 14 wk the textbook half of the crown-rump length at 10-11 wk, brought to the 14-week value on a straight line (ours);
//     the skull's length from the circumference and the biparietal diameter by the ellipse rule (our arithmetic, table 6);
//   abdomen: circumference P50 from 14 wk (table 8: 81 at 14, 150 at 20, 240 at 28, 279 at 32, 317 at 36, 363 at 40) as the
//     belly's depth (an ellipse 0.83 deep to wide, our arithmetic after chapter 12's rows); before 14 wk 0.97 of the crown-rump length (ours);
//   thigh and upper arm: femur and humerus shaft P50 (table 9-10: femur 13 at 14, 32 at 20, 52 at 28, 61 at 32, 69 at 36, 73 at 40;
//     humerus 14, 31, 48, 54, 61, 64), 1.1 times for the cartilage ends and the joint (ours); before 14 wk the femur from
//     the line the shared body used (0.11 to 0.155 of the crown-rump length, textbook-weeks 8 to 12), the humerus 14/13 of it (ours);
//   ours throughout: shank 0.95 of the thigh, forearm 0.8 of the upper arm, hand 0.85 and foot 1.0 of the shaft lengths (the clinic's
//     rule that the foot is as long as the femur), the radii of every piece, the outline of the trunk (rows of chapter 12's term
//     child scaled by the abdomen), the profile of the head, every joint angle.
//   The head's profile changes with the weeks between two drawn profiles, week 10 and term: high forehead and small face at 10, the
//   chin small and set back, a flat nose; the nose, lips and chin grow out and the lower face lengthens (textbook anatomy of the
//   face, the weeks ours except where the sheet at the top says); the ear low and small at 10, near its final place at 18 and
//   shaped by about 24 (ear near final place at 18: textbook, note 54 C); the lids fused (a closed bulge) to about 26 and then
//   open now and then; brows from about 22, lashes from about 26 (ours); the gut still in the cord's base to about 12 (note 54 s5).
//   The jaw is a real hinge: a yawn drops the chin; the tongue shows only in an open mouth from 16 wk (tongue protrusion, note 54 s5).
//   Hands: four fingers and a thumb, separate (the fingers are free by the end of the embryonic period, chapter 10's last stage);
//   a thumb that goes to the mouth; feet with heel, sole, arch and toes that lie flat on the wall.
//   Joints bend one way only: elbows and knees flex forwards (limits in LIM), the shank is drawn over the thigh so that a folded
//   knee reads as calf against thigh; a hand reaches a target on the head by a two-bone solve.

const DEG = Math.PI / 180;
const vlen = (a) => Math.hypot(a[0], a[1]);
const vadd = (a, b) => [a[0] + b[0], a[1] + b[1]];
const vmul = (a, k) => [a[0] * k, a[1] * k];
const vdir = (th) => [Math.cos(th), Math.sin(th)];
const angLerp = (a, b, t) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * t;

const T_HC = [[14, 100], [16, 123], [18, 148], [20, 173], [22, 198], [24, 222], [26, 244], [28, 264], [30, 281], [32, 296], [34, 309], [36, 321], [38, 332], [40, 342]];
const T_BPD = [[14, 27], [16, 33], [18, 40], [20, 47], [22, 53], [24, 60], [26, 66], [28, 72], [30, 77], [32, 81], [34, 85], [36, 89], [38, 92], [40, 96]];
const T_AC = [[14, 81], [16, 103], [18, 126], [20, 150], [22, 173], [24, 197], [26, 219], [28, 240], [30, 260], [32, 279], [34, 298], [36, 317], [38, 338], [40, 363]];
const T_FL = [[14, 13], [16, 19], [18, 26], [20, 32], [22, 38], [24, 43], [26, 48], [28, 52], [30, 56], [32, 61], [34, 65], [36, 69], [38, 72], [40, 73]];
const T_HL = [[14, 14], [16, 19], [18, 26], [20, 31], [22, 36], [24, 41], [26, 44], [28, 48], [30, 51], [32, 54], [34, 58], [36, 61], [38, 63], [40, 64]];

/** The middle values the notes hold at a week from 14 on (note 23 s2e, tables 6-10): head circumference, biparietal diameter, abdominal circumference, femur and humerus shaft, mm. Null before 14 weeks. */
export function growthAt(w) {
  if (w < 14) return null;
  const r = (v) => Math.round(v);
  return { hc: r(tab(T_HC, w)), bpd: r(tab(T_BPD, w)), ac: r(tab(T_AC, w)), fl: r(tab(T_FL, w)), hl: r(tab(T_HL, w)) };
}

/** Sizes in mm at a week (GA) for a crown-rump length `crl`. */
export function childDims(w, crl) {
  const e = clamp((w - 10.5) / 3.5, 0, 1);
  const D = w < 14 ? crl * lerp(0.5, 0.38, e) : tab(T_HC, w) / Math.PI;
  const bpd = w < 14 ? D * 0.85 : tab(T_BPD, w);
  const fl = w < 14 ? crl * lerp(0.11, 0.155, clamp((w - 10) / 4, 0, 1)) : tab(T_FL, w);
  const hl = w < 14 ? fl * (14 / 13) : tab(T_HL, w);
  const ac = w < 14 ? 0.97 * crl : tab(T_AC, w);
  const thigh = fl * 1.1, upper = hl * 1.1;
  return {
    D, bpd, fl, hl, ac, crl,
    ofd: w < 14 ? D * 1.1 : (tab(T_HC, w) / (Math.PI / 2)) - bpd, // the skull's length from the circumference and the biparietal diameter (ellipse rule)
    thigh, shank: thigh * 0.95, foot: fl, upper, fore: upper * 0.8, hand: hl * 0.85,
    Ls: 1.04 * crl - 0.97 * D, // rump to the pivot of the head
    lam: ac / 363, // the belly's depth against the term rows
  };
}

// the term child's trunk rows after chapter 12 (r from the crown in a 346 mm stretched child; back depth, belly depth, half width), as shares:
// s runs 0 at the rump to 1 at the head's pivot (r 106) and a little beyond (the neck)
const TR_ROWS = [[90, 18, 20, 18], [106, 20, 22, 20], [122, 28, 32, 36], [140, 40, 44, 54], [165, 45, 49, 56], [200, 46, 54, 60], [230, 46, 60, 64], [265, 50, 58, 62], [295, 55, 48, 58], [320, 55, 36, 50], [336, 40, 24, 36], [346, 16, 12, 16]];
const trRow = (s) => {
  const r = 346 - 240 * s;
  const T = TR_ROWS;
  if (r <= T[0][0]) return [T[0][1], T[0][2]];
  for (let i = 1; i < T.length; i++) if (r <= T[i][0]) { const t = (r - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return [lerp(T[i - 1][1], T[i][1], t), lerp(T[i - 1][2], T[i][2], t)]; }
  return [T[T.length - 1][1], T[T.length - 1][2]];
};

// ---- the head: two drawn profiles (week 10 and term) in a frame of 109 units = the head's circumference over pi at term;
// points (w toward the face, u toward the crown), crown, down the face, the lips, the chin, the underside of the jaw, up the back
const IJ = { UB: 15, N: 16, LT: 17 };
const HP40 = [[0, 68], [16, 66.5], [30, 61], [42, 52], [50, 41], [54, 30], [55, 20], [56, 10], [53, 5], [56, -3], [60, -12], [61.5, -20], [56, -24], [57, -29], [59.5, -33.5], [57.2, -36.6], [45, -37.5], [57.2, -38], [59, -41.5], [53, -45], [55, -50], [50, -55], [40, -57],
  [28, -55], [14, -52], [0, -50], [-12, -47], [-24, -43], [-34, -36], [-46, -20], [-55, -4], [-60, 12], [-58, 30], [-50, 46], [-38, 58], [-22, 65], [-8, 68]];
const HP10 = [[0, 66], [18, 64.5], [34, 58], [46, 47], [53, 35], [55.5, 28], [56.5, 18], [56.5, 10.5], [53.5, 5.5], [55.5, -1], [58, -7.5], [59, -12.5], [54.5, -16], [55.5, -20.5], [57, -25], [55, -28.2], [44, -29.4], [55, -29.8], [56.5, -33.2], [51.5, -36.5], [50, -41], [46, -44.5], [38, -46],
  [28, -45], [14, -43], [0, -41], [-12, -38], [-24, -34], [-35, -27], [-47, -13], [-57, 2], [-62, 17], [-61, 33], [-53, 48], [-40, 59], [-24, 64.5], [-8, 66]];
const JAWW = new Map([[17, 1], [18, 1], [19, 1], [20, 1], [21, 1], [22, 1], [23, 1], [24, 0.85], [25, 0.6], [26, 0.3], [27, 0.1]]);
const HINGE = [-6, -12];
const tauOf = (w) => tab([[10, 0], [16, 0.3], [22, 0.55], [30, 0.82], [40, 1]], w);
const PIV = [-22, -38]; // the pivot of the head on the spine (head frame, as chapter 12's)

// the marks of the face at week 10 and at term: eye centre, brow, ear (centre, half sizes), the temple and the cheek
const LM10 = { eye: [46, 8], brow: [47, 15], temple: [30, 22], cheek: [38, -18], mouthC: [44, -29.4], nostril: [49, -14] };
const LM40 = { eye: [44.5, 3], brow: [46, 11.5], temple: [30, 18], cheek: [35, -20], mouthC: [45, -37.5], nostril: [50, -19] };

/** The head in its own frame at week w: outline points (109 units), landmarks, with the jaw opened by `jaw` (0..1) and the lips pursed by `purse`. */
export function headFrame(w, jaw = 0, purse = 0) {
  const t = tauOf(w);
  const P = HP10.map((a, i) => [lerp(a[0], HP40[i][0], t), lerp(a[1], HP40[i][1], t)]);
  const jr = -jaw * 0.66; // radians, clockwise in (w, u): the chin goes down and back
  const cs = Math.cos(jr), sn = Math.sin(jr);
  const out = P.map((p, i) => {
    const wt = JAWW.get(i) ?? 0;
    if (wt === 0 || jaw < 0.001) return p;
    const x = p[0] - HINGE[0], y = p[1] - HINGE[1];
    const a = jr * wt, c = Math.cos(a), s = Math.sin(a);
    return [HINGE[0] + x * c - y * s, HINGE[1] + x * s + y * c];
  });
  void cs; void sn;
  if (purse > 0.01) for (const i of [14, 18]) out[i] = [out[i][0] + 2.6 * purse, out[i][1]];
  const lm = {};
  for (const k of Object.keys(LM40)) lm[k] = [lerp(LM10[k][0], LM40[k][0], t), lerp(LM10[k][1], LM40[k][1], t)];
  const te = sm(10, 18, w), ts = Math.pow(clamp((w - 10) / 30, 0, 1), 0.7);
  lm.ear = [lerp(-6, -14, te), lerp(-26, -12, te)];
  lm.earR = [lerp(3.6, 7.5, ts), lerp(6.5, 14.5, ts)];
  lm.hinge = HINGE;
  return { pts: out, lm, t };
}

// ---- limits of the joints (degrees): they bend one way
const LIM = { sh: [-35, 186], el: [2, 152], wr: [-35, 75], hip: [-28, 152], kn: [0, 158], an: [-35, 62], neck: [-0.8, 0.95] };

const FOOT = [[0.11, -0.12], [0.2, -0.04], [0.36, 0.02], [0.56, 0.07], [0.74, 0.1], [0.86, 0.13], [0.95, 0.17], [0.99, 0.23], [0.97, 0.29], [0.9, 0.32], [0.74, 0.33], [0.56, 0.31], [0.38, 0.3], [0.2, 0.33], [0.04, 0.36], [-0.12, 0.35], [-0.24, 0.29], [-0.29, 0.19], [-0.26, 0.08], [-0.17, 0.0], [-0.11, -0.1]];
const FOOT_TOES = [[[0.9, 0.165], [0.915, 0.2]], [[0.84, 0.13], [0.86, 0.17]], [[0.77, 0.1], [0.795, 0.14]]];
const FOOT_ARCH = [[0.04, 0.3], [0.24, 0.26], [0.46, 0.255], [0.64, 0.28]];

/** Remove the small loops a tight bend leaves in an offset outline. */
function dropLoops(P) {
  let pts = P.slice(), guard = 0;
  const X = (a, b, c, d) => { const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], den = r[0] * s[1] - r[1] * s[0]; if (Math.abs(den) < 1e-9) return null; const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den, u = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den; return t > 0 && t < 1 && u > 0 && u < 1 ? [a[0] + r[0] * t, a[1] + r[1] * t] : null; };
  for (let again = true; again && guard++ < 12;) {
    again = false;
    const n = pts.length;
    outer: for (let i = 0; i < n - 1; i++) for (let j = i + 2; j < n - 1; j++) {
      const x = X(pts[i], pts[i + 1], pts[j], pts[j + 1]);
      if (x) { pts = pts.slice(0, i + 1).concat([x], pts.slice(j + 1)); again = true; break outer; }
    }
  }
  return pts;
}

/** A limb piece as one outline: a smooth centre line through the joints, offset by the radii, round at the tip, open at the root. */
function tube(J, R, nPer = 5) {
  const n = J.length, get = (i) => J[clamp(i, 0, n - 1)];
  const C = [], Rr = [];
  for (let i = 0; i < n - 1; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let k = 0; k < nPer; k++) {
      const t = k / nPer, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      C.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
      Rr.push(lerp(R[i], R[i + 1], t * t * (3 - 2 * t)));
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
  for (let i = 1; i < 7; i++) { const t = (i / 7) * Math.PI, c = Math.cos(t), s = Math.sin(t); cap.push([C[e][0] + (nx * c + ux * s) * re, C[e][1] + (ny * c + uy * s) * re]); }
  const path = dropLoops(L.concat(cap, Rt.slice().reverse()));
  // the root end is rounded in the fill (a shoulder, a hip) but not outlined: the outline stops where the limb joins the body
  const t0 = [C[1][0] - C[0][0], C[1][1] - C[0][1]], m00 = Math.hypot(t0[0], t0[1]) || 1, tx0r = t0[0] / m00, ty0r = t0[1] / m00, r0 = Rr[0];
  const rc = [];
  for (let i = 1; i < 7; i++) { const a2 = (i / 7) * Math.PI, c2 = Math.cos(a2), s2 = Math.sin(a2); rc.push([C[0][0] + (ty0r * c2 - tx0r * s2) * r0, C[0][1] + (-tx0r * c2 - ty0r * s2) * r0]); }
  const poly = path.concat(rc);
  return { path, poly, centre: C, radii: Rr };
}

const jointsOf = (root, th, L) => { const J = [root]; let p = root; for (let i = 0; i < L.length; i++) { p = vadd(p, vmul(vdir(th[i]), L[i])); J.push(p); } return J; };

// the poses in the figure's own angles: curl (spine, rad), neck (rad, + chin to chest), arm [shoulder, elbow, wrist] and
// leg [hip, knee, ankle] in degrees (shoulder and hip from the body's own line toward the feet: 0 hanging, 90 forward, 180 up).
// Converted from the older pose list (the programme's, body.js's numbers) so that the whole programme keeps working
export function poseFromOld(p, M = {}) {
  const o = (v) => (v ?? 0) / DEG;
  return {
    curl: p.turn * 1.3, neck: p.neck * 0.7 - 0.06 + (M.head ?? 0),
    arm: [78 + p.arm[0] + o(M.arm), p.arm[1] - 8 + o(M.elbow), p.arm[2] + 25], armF: [78 + p.armF[0], p.armF[1] - 8, p.armF[2] + 25],
    leg: [90 + p.leg[0] + o(M.leg), p.leg[1] + o(M.knee), 90 - p.leg[2]], legF: [90 + p.legF[0], p.legF[1], 90 - p.legF[2]],
  };
}

/**
 * The child at week w: its skeleton by forward kinematics, the reaches by a two-bone solve, and every piece as an outline.
 * o: x, y (the middle of the spine), angle (the whole body turned clockwise, rad), k (world units per mm, default 1), crl (mm),
 *    reach: [{ hand: 'N'|'F', to: 'mouth'|'eye'|'temple'|'cheek'|'forehead'|'knee'|[x, y], k: 0..1, contact: 'thumb'|'palm'|'tip'|'knuckle', curl, thumb }],
 *    footTheta: { N: [theta, k], F: [theta, k] } (the foot turned to lie flat), jaw 0..1, purse 0..1, curls: { N, F } (hand closing 0..1),
 *    thumb: { N, F } (0 in, 1 out), swell 0..1 (a breath), jolt 0..1 (a hiccup), hernia (default by week)
 */
export function childRig(w, pose, o = {}) {
  const k = o.k ?? 1;
  const crl = o.crl;
  const d = childDims(w, crl);
  if (k !== 1) for (const kk of Object.keys(d)) if (kk !== 'lam') d[kk] *= k;
  const lim = (v, [a, b]) => clamp(v, a, b);
  const P = {
    curl: pose.curl, neck: lim(pose.neck, LIM.neck),
    arm: [lim(pose.arm[0], LIM.sh), lim(pose.arm[1], LIM.el), lim(pose.arm[2], LIM.wr)], armF: [lim(pose.armF[0], LIM.sh), lim(pose.armF[1], LIM.el), lim(pose.armF[2], LIM.wr)],
    leg: [lim(pose.leg[0], LIM.hip), lim(pose.leg[1], LIM.kn), lim(pose.leg[2], LIM.an)], legF: [lim(pose.legF[0], LIM.hip), lim(pose.legF[1], LIM.kn), lim(pose.legF[2], LIM.an)],
  };
  // ---- the spine from the rump to the pivot
  const NS = 30, ds = d.Ls / NS;
  const th0 = -Math.PI / 2 - P.curl / 2 + (o.angle ?? 0);
  const sp = [{ p: [0, 0], th: th0 }];
  let p = [0, 0];
  for (let i = 0; i < NS; i++) {
    const thm = th0 + (P.curl * (i + 0.5)) / NS;
    p = [p[0] + Math.cos(thm) * ds, p[1] + Math.sin(thm) * ds];
    sp.push({ p, th: th0 + (P.curl * (i + 1)) / NS });
  }
  // shift: the middle of the spine at (x, y)
  const mid = sp[NS >> 1].p, sx = (o.x ?? 0) - mid[0], sy = (o.y ?? 0) - mid[1];
  for (const q of sp) q.p = [q.p[0] + sx, q.p[1] + sy];
  const at = (s) => {
    const x = clamp(s, 0, 1) * NS, i = Math.min(NS - 1, Math.floor(x)), f = x - i;
    const a = sp[i], b = sp[i + 1];
    const th = lerp(a.th, b.th, f), pp = [lerp(a.p[0], b.p[0], f), lerp(a.p[1], b.p[1], f)];
    return { p: pp, th, t: [Math.cos(th), Math.sin(th)], v: [-Math.sin(th), Math.cos(th)] };
  };
  const rump = sp[0].p, J = sp[NS].p, thEnd = sp[NS].th;
  // ---- the trunk
  const lam = d.lam;
  const swell = o.swell ?? 0, jolt = o.jolt ?? 0;
  const hern = (1 - sm(11, 13.6, w)) * 0.2;
  const NT = 30;
  const dors = [], vent = [];
  for (let i = 0; i <= NT; i++) {
    const s = (i / NT) * 1.07;
    let pp, v;
    if (s <= 1) { const a = at(s); pp = a.p; v = a.v; } else { const a = at(1); const e = (s - 1) * d.Ls; pp = [a.p[0] + a.t[0] * e, a.p[1] + a.t[1] * e]; v = a.v; }
    let [Dd, Vd] = trRow(s);
    Dd *= lam * k; Vd *= lam * k;
    const chest = Math.exp(-(((s - 0.78) / 0.2) ** 2)), bel = Math.exp(-(((s - 0.42) / 0.14) ** 2));
    Vd *= 1 + 0.1 * swell * (0.5 * chest + bel) + 0.1 * jolt * chest + hern * bel * 1.2;
    Dd *= 1 + 0.04 * swell * chest;
    dors.push(vadd(pp, vmul(v, -Dd)));
    vent.push(vadd(pp, vmul(v, Vd)));
  }
  const trunk = dors.concat(vent.slice().reverse());
  const bAt = at(0.42), bV = trRow(0.42)[1] * lam * k * (1 + 0.1 * swell + hern * 1.2);
  const belly = vadd(bAt.p, vmul(bAt.v, bV + 1.5 * k));
  const cAt = at(0.78), chest = vadd(cAt.p, vmul(cAt.v, trRow(0.78)[1] * lam * k * 0.45));
  // ---- the head
  const Hs = d.D / 109;
  const thH = thEnd + P.neck;
  const e1 = vdir(thH), e2 = [-Math.sin(thH), Math.cos(thH)];
  const O = [J[0] - e1[0] * PIV[1] * Hs - e2[0] * PIV[0] * Hs, J[1] - e1[1] * PIV[1] * Hs - e2[1] * PIV[0] * Hs];
  const HPt = (a, b) => [O[0] + e2[0] * a * Hs + e1[0] * b * Hs, O[1] + e2[1] * a * Hs + e1[1] * b * Hs];
  const hf = headFrame(w, o.jaw ?? 0, o.purse ?? 0);
  const headPts = hf.pts.map(([a, b]) => HPt(a, b));
  const LMw = {};
  for (const kk of ['eye', 'brow', 'temple', 'cheek', 'mouthC', 'nostril', 'ear']) LMw[kk] = HPt(hf.lm[kk][0], hf.lm[kk][1]);
  // lips and mouth from the outline points
  const lips = { UB: headPts[IJ.UB], N: headPts[IJ.N], LT: headPts[IJ.LT], upTip: headPts[14], loTip: headPts[18], chin: headPts[20], nose: headPts[11] };
  // ---- limbs
  const fat = o.fat ?? 1;
  const fr = (s, dv) => { const a = at(s); return { p: vadd(a.p, vmul(a.v, dv)), th: a.th }; };
  const shN = fr(0.85, 8 * lam * k), hpN = fr(0.117, 6 * lam * k);
  const shF = fr(0.85 - 0.012, 8 * lam * k), hpF = fr(0.117 + 0.012, 6 * lam * k);
  const armTh = (fr0, a) => { const t1 = fr0.th + Math.PI - a[0] * DEG, t2 = t1 - a[1] * DEG, t3 = t2 - a[2] * DEG; return [t1, t2, t3]; };
  const legTh = (fr0, a) => { const t1 = fr0.th + Math.PI - a[0] * DEG, t2 = t1 + a[1] * DEG, t3 = t2 - Math.PI / 2 + a[2] * DEG; return [t1, t2, t3]; };
  const A = { N: { root: shN.p, th: armTh(shN, P.arm), L: [d.upper, d.fore, d.hand] }, F: { root: shF.p, th: armTh(shF, P.armF), L: [d.upper, d.fore, d.hand] } };
  const Lg = { N: { root: hpN.p, th: legTh(hpN, P.leg), L: [d.thigh, d.shank, d.foot] }, F: { root: hpF.p, th: legTh(hpF, P.legF), L: [d.thigh, d.shank, d.foot] } };
  const rig = { w, d, k, sp, at, rump, J, thEnd, thH, e1, e2, O, Hs, HPt, headPts, hf, LMw, lips, trunk, dors, vent, belly, bellyN: bAt.v, chest, arms: A, legs: Lg, P };
  // ---- feet turned (flat on the wall)
  if (o.footTheta) for (const s of ['N', 'F']) { const f = o.footTheta[s]; if (f && f[1] > 0) Lg[s].th[2] = angLerp(Lg[s].th[2], f[0], f[1]); }
  // ---- reaches by a two-bone solve (the elbow bends forwards only)
  const handC = { N: o.curls?.N ?? 0.3, F: o.curls?.F ?? 0.3 }, thumbOut = { N: o.thumb?.N ?? 0.5, F: o.thumb?.F ?? 0.5 };
  const contactOf = { thumb: [0.62, 0.36], palm: [0.3, 0.1], tip: [1.0, 0.0], knuckle: [0.55, 0.0] }; // (along, toward the thumb side) in hand lengths
  rig.reach = [];
  for (const r of o.reach ?? []) {
    const s = r.hand ?? 'N', ar = A[s];
    if (!(r.k > 0.002)) continue;
    let T = r.to;
    if (typeof T === 'string') {
      T = T === 'mouth' ? lips.N : T === 'lip' ? lips.UB : T === 'eye' ? LMw.eye : T === 'temple' ? LMw.temple : T === 'cheek' ? LMw.cheek : T === 'forehead' ? HPt(52, 24) : T === 'knee' ? jointsOf(Lg.N.root, Lg.N.th, Lg.N.L)[1] : T === 'kneeF' ? jointsOf(Lg.F.root, Lg.F.th, Lg.F.L)[1] : lips.N;
      if (r.to === 'knee' || r.to === 'kneeF') { const kj = T; const tl = vdir(Lg[r.to === 'knee' ? 'N' : 'F'].th[0]); T = [kj[0] - tl[1] * d.thigh * 0.14 * fat + tl[0] * 0, kj[1] + tl[0] * d.thigh * 0.14 * fat]; T = kj; }
    }
    const S = ar.root, [l1, l2, l3] = ar.L;
    const cf = contactOf[r.contact ?? 'palm'];
    let ang3 = Math.atan2(T[1] - S[1], T[0] - S[0]);
    let W = T;
    const side = (th) => [Math.sin(th), -Math.cos(th)]; // toward the thumb side
    for (let it = 0; it < 4; it++) {
      const dv = vdir(ang3), nt = side(ang3);
      W = [T[0] - (dv[0] * cf[0] + nt[0] * cf[1] * (r.thumbSide ?? 1)) * l3, T[1] - (dv[1] * cf[0] + nt[1] * cf[1] * (r.thumbSide ?? 1)) * l3];
      const Wd = [W[0] - S[0], W[1] - S[1]];
      let dd = vlen(Wd);
      dd = clamp(dd, Math.abs(l1 - l2) * 1.03 + 1e-6, (l1 + l2) * 0.997);
      const psi = Math.atan2(Wd[1], Wd[0]);
      const cA = clamp((l1 * l1 + dd * dd - l2 * l2) / (2 * l1 * dd), -1, 1), cC = clamp((l2 * l2 + dd * dd - l1 * l1) / (2 * l2 * dd), -1, 1);
      const t1 = psi + Math.acos(cA), t2 = psi - Math.acos(cC);
      ar._ik = [t1, t2];
      W = [S[0] + Math.cos(t1) * l1 + Math.cos(t2) * l2, S[1] + Math.sin(t1) * l1 + Math.sin(t2) * l2];
      const want = r.handDir != null ? r.handDir : Math.atan2(T[1] - W[1], T[0] - W[0]);
      // the wrist's own limits: the hand turns from the forearm by -35..75 degrees
      ang3 = clamp(want - t2, -LIM.wr[1] * DEG, -LIM.wr[0] * DEG) + t2;
      ang3 = angLerp(ang3, want, 0);
    }
    const [t1, t2] = ar._ik;
    ar.th = [angLerp(ar.th[0], t1, r.k), angLerp(ar.th[1], t2, r.k), angLerp(ar.th[2], ang3, r.k)];
    if (r.curl != null) handC[s] = lerp(handC[s], r.curl, r.k);
    if (r.thumb != null) thumbOut[s] = lerp(thumbOut[s], r.thumb, r.k);
    rig.reach.push({ hand: s, target: T });
  }
  rig.handC = handC; rig.thumbOut = thumbOut;
  rig.armJ = { N: jointsOf(A.N.root, A.N.th, A.N.L), F: jointsOf(A.F.root, A.F.th, A.F.L) };
  rig.legJ = { N: jointsOf(Lg.N.root, Lg.N.th, Lg.N.L), F: jointsOf(Lg.F.root, Lg.F.th, Lg.F.L) };
  // ---- the shapes
  const fatR = (0.78 + 0.22 * clamp((fat - 0.84) / 0.3, 0, 1.4)) * (o.limbFat ?? 1);
  rig.pieces = {};
  const armPiece = (s) => {
    const J = rig.armJ[s], r1 = d.upper * 0.27 * fatR, r2 = d.upper * 0.19 * fatR, r3 = d.upper * 0.125 * fatR;
    const up = tube([J[0], vadd(J[0], vmul(vdir(A[s].th[0]), d.upper * 0.5)), J[1]], [r1, lerp(r1, r2, 0.55), r2], 5);
    const bk = vdir(A[s].th[1]);
    const fo = tube([[J[1][0] - bk[0] * 3 * Hs, J[1][1] - bk[1] * 3 * Hs], J[2]], [r2 * 0.98, r3], 6);
    return { up, fo };
  };
  const legPiece = (s) => {
    const J = rig.legJ[s], r1 = d.thigh * 0.31 * fatR, r2 = d.thigh * 0.21 * fatR, r3 = d.thigh * 0.19 * fatR, r4 = d.thigh * 0.13 * fatR;
    const th = tube([J[0], vadd(J[0], vmul(vdir(Lg[s].th[0]), d.thigh * 0.45)), J[1]], [r1, lerp(r1, r2, 0.6), r2], 5);
    const bk = vdir(Lg[s].th[1]);
    const sh = tube([[J[1][0] - bk[0] * 4 * Hs, J[1][1] - bk[1] * 4 * Hs], J[2]], [r3, r4], 6);
    // the foot: its own outline in a frame along the foot (x toward the toes, y toward the sole)
    const Fd = vdir(Lg[s].th[2]), Nd = [-Fd[1], Fd[0]], Lf = d.foot * 0.98;
    const FP = (q) => [J[2][0] + Lf * (q[0] * Fd[0] + q[1] * Nd[0]), J[2][1] + Lf * (q[0] * Fd[1] + q[1] * Nd[1])];
    const foot = FOOT.map(FP), toes = FOOT_TOES.map((t) => t.map(FP)), arch = FOOT_ARCH.map(FP);
    return { th, sh, foot, toes, arch, sole: FP([0.42, 0.33]), heel: FP([-0.12, 0.3]), toeTip: FP([0.99, 0.23]), Fd, Nd, Lf };
  };
  rig.pieces.armN = armPiece('N'); rig.pieces.armF = armPiece('F');
  rig.pieces.legN = legPiece('N'); rig.pieces.legF = legPiece('F');
  // the neck: a short band under the chin joining the head to the trunk's top
  // the hands
  rig.hands = { N: handShape(rig.armJ.N[2], A.N.th[2], d.hand, handC.N, thumbOut.N, o.spread?.N ?? 0, fatR), F: handShape(rig.armJ.F[2], A.F.th[2], d.hand, handC.F, thumbOut.F, o.spread?.F ?? 0, fatR) };
  // the bounds
  const all = [].concat(trunk, headPts);
  for (const s of ['N', 'F']) { all.push(...rig.armJ[s], ...rig.legJ[s]); }
  let bx0 = Infinity, bx1 = -Infinity, by0 = Infinity, by1 = -Infinity;
  for (const q of all) { bx0 = Math.min(bx0, q[0]); bx1 = Math.max(bx1, q[0]); by0 = Math.min(by0, q[1]); by1 = Math.max(by1, q[1]); }
  const bc = [(bx0 + bx1) / 2, (by0 + by1) / 2];
  let br = 0; for (const q of all) br = Math.max(br, Math.hypot(q[0] - bc[0], q[1] - bc[1]));
  rig.bounds = { x: bc[0], y: bc[1], r: br };
  rig.crown = headPts[0]; rig.rumpP = rump; rig.jaw = o.jaw ?? 0; rig.purse = o.purse ?? 0;
  rig.headC = HPt(10, 4); rig.headR = d.D * 0.56;
  rig.head = headPts; rig.hands.polys = null;
  rig.polys = { trunk, head: headPts, legN: rig.pieces.legN.th.poly, armN: rig.pieces.armN.up.poly, legF: rig.pieces.legF.th.poly, armF: rig.pieces.armF.up.poly };
  rig.k = k;
  return rig;
}

/** The angle of a foot (leg s) lying flat on a wall whose outward normal is n, kept within the ankle's limits. */
export function footFlat(rig, s, n) {
  const want = Math.atan2(-n[0], n[1]); // the sole's side (Nd) toward the wall
  const th = rig.legs[s].th;
  let al = want - th[1] + Math.PI / 2;
  al = Math.atan2(Math.sin(al), Math.cos(al));
  al = clamp(al, LIM.an[0] * DEG, LIM.an[1] * DEG);
  return th[1] - Math.PI / 2 + al;
}

/** A hand at the wrist W pointing at angle th: palm, four fingers and a thumb (the thumb on the side toward which the hand bends). curl 0..1, thumb 0 (in) .. 1 (out). */
export function handShape(W, th, Lh, curl, thumb, spread, fatR) {
  const dv = vdir(th), nt = [Math.sin(th), -Math.cos(th)]; // along the hand; toward the thumb side
  const P = (x, y) => [W[0] + (dv[0] * x + nt[0] * y) * Lh, W[1] + (dv[1] * x + nt[1] * y) * Lh];
  const palm = [[0, -0.15], [0.12, -0.2], [0.3, -0.215], [0.5, -0.2], [0.51, 0.0], [0.5, 0.2], [0.3, 0.215], [0.12, 0.2], [0, 0.14]].map(([x, y]) => P(x, y * fatR));
  const baseY = [0.145, 0.05, -0.05, -0.14], flen = [0.46, 0.51, 0.46, 0.37], fw = [0.1, 0.105, 0.1, 0.088];
  const fingers = [];
  for (let i = 0; i < 4; i++) {
    const sp = (i - 1.5) * 0.09 * spread; // the fingers fan out when the hand is open and spread
    const a0 = sp * 1.0 - curl * 0.05 * (i - 1.5);
    const seg = [flen[i] * 0.46, flen[i] * 0.3, flen[i] * 0.24];
    const bend = [curl * 1.15, curl * 1.45, curl * 0.95];
    let ang = a0, pp = [0.5, baseY[i]];
    const pts = [pp];
    for (let j = 0; j < 3; j++) { ang += bend[j] * (j === 0 ? 1 : 1); pp = [pp[0] + Math.cos(ang) * seg[j], pp[1] + Math.sin(ang) * seg[j]]; pts.push(pp); }
    const wd = fw[i] * 0.5 * fatR * Lh;
    const J = pts.map(([x, y]) => P(x, y));
    const tb = tube(J, [wd, wd * 0.92, wd * 0.82, wd * 0.7], 4);
    fingers.push({ ...tb, tip: J[3], J });
  }
  // the thumb: from the side of the palm, out at an angle that closes as it is tucked in
  const tA = lerp(0.2, 0.95, thumb) + spread * 0.25, tb0 = [0.17, 0.19 * fatR];
  const t1 = [tb0[0] + Math.cos(tA) * 0.22, tb0[1] + Math.sin(tA) * 0.22];
  const tA2 = tA - (0.18 + 0.3 * curl) * (1 - thumb * 0.7);
  const t2 = [t1[0] + Math.cos(tA2) * 0.21, t1[1] + Math.sin(tA2) * 0.21];
  const tj = [P(tb0[0], tb0[1] * 0.6), P(t1[0], t1[1]), P(t2[0], t2[1])];
  const thumbT = tube(tj, [0.07 * fatR * Lh, 0.062 * fatR * Lh, 0.052 * fatR * Lh], 4);
  return { palm, fingers, thumb: { ...thumbT, J: tj, tip: tj[2] }, wrist: W, th, Lh, curl, P, dv, nt };
}

// ------------------------------------------------------------------------------- drawing the child
const PENCIL = PALETTE.graphite;
const HAIRC = 'rgba(74,56,48,';

/** A Catmull-Rom curve through pts, `n` samples to a span; `sharp` lists the indices where the line turns hard (a closed path when closed). */
function curve(pts, n = 6, closed = false, sharp = null) {
  const m = pts.length;
  if (m < 3) return pts.slice();
  const get = (i) => (closed ? pts[((i % m) + m) % m] : pts[clamp(i, 0, m - 1)]);
  const out = [];
  const last = closed ? m : m - 1;
  for (let i = 0; i < last; i++) {
    const isSharpA = sharp && sharp.has(i), isSharpB = sharp && sharp.has((i + 1) % m);
    const p1 = get(i), p2 = get(i + 1);
    const p0 = isSharpA ? p1 : get(i - 1), p3 = isSharpB ? p2 : get(i + 2);
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  if (!closed) out.push(pts[m - 1]);
  return out;
}

/** Fine pencil dots along a line (a denser dot than the hand's, for the small marks of a face and a hand; still dotted: the child is ours). */
function pen(ctx, pts, sc, o = {}) {
  if (pts.length < 2) return;
  const gap = (o.gap ?? 2.5) / sc, r = (o.r ?? 0.55) / sc;
  ctx.save();
  ctx.fillStyle = o.color ?? PENCIL;
  ctx.globalAlpha = o.alpha ?? 0.8;
  ctx.beginPath();
  let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    let d = carry;
    while (d <= L) { const t = L ? d / L : 0, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); d += gap; }
    carry = d - L;
  }
  ctx.fill();
  ctx.restore();
}
const penC = (ctx, pts, sc, o) => pen(ctx, curve(pts, 5), sc, o);

function fillPoly(ctx, poly, col, a = 1, shadow = false) {
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  if (shadow) { ctx.shadowColor = 'rgba(80,32,22,0.30)'; ctx.shadowBlur = 5; ctx.shadowOffsetX = 1.2; ctx.shadowOffsetY = 1.6; }
  poly.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.closePath(); ctx.fill(); ctx.restore();
}
/** A soft darker edge inside a filled piece (the wash pooling at its rim), one clip and one wide stroke. */
function rim(ctx, poly, sc, col, a, wpx = 4) {
  ctx.save();
  ctx.beginPath(); poly.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.clip();
  ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.globalAlpha = a; ctx.lineWidth = (wpx * 2) / sc; ctx.stroke();
  ctx.restore();
}

const skinFill = (look) => mixHex(PALETTE.paper, look.wash, clamp(look.washAlpha * 1.25 + 0.16, 0.4, 0.86));

/** The surface laid on a limb piece (vessels, wrinkles, lanugo, vernix), along its own centre line. */
function overlayTube(ctx, T, look, sc, A, detail, salt, sideSign = 1) {
  const C = T.centre, R = T.radii, n = C.length;
  if (n < 4) return;
  const px = (v) => v / sc;
  const nrm = (i) => { const a = C[Math.max(0, i - 1)], b = C[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (look.vessels > 0.03 && detail > 0.05) {
    ctx.strokeStyle = 'rgba(166,60,46,' + (0.5 * look.vessels * A).toFixed(3) + ')'; ctx.lineWidth = px(0.9);
    ctx.beginPath();
    for (let i = 1; i < n - 1; i++) { const nm = nrm(i), o = R[i] * (0.28 + 0.08 * Math.sin(i * 0.7 + salt)) * sideSign; const x = C[i][0] + nm[0] * o, y = C[i][1] + nm[1] * o; i === 1 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
    ctx.stroke();
    if (detail > 0.3) { ctx.beginPath(); for (let i = 3; i < n - 3; i += 4) { const nm = nrm(i), s = hash01(i, salt) < 0.5 ? -1 : 1, o = R[i] * 0.28 * sideSign; ctx.moveTo(C[i][0] + nm[0] * o, C[i][1] + nm[1] * o); ctx.lineTo(C[i][0] + nm[0] * (o + s * R[i] * 0.45), C[i][1] + nm[1] * (o + s * R[i] * 0.45) + 0.4 * R[i]); } ctx.stroke(); }
  }
  if (look.wrinkles > 0.03 && detail > 0.15) {
    ctx.strokeStyle = 'rgba(120,62,46,' + (0.42 * look.wrinkles * A).toFixed(3) + ')'; ctx.lineWidth = px(0.8);
    ctx.beginPath();
    for (let i = 3; i < n - 3; i += 4) { const nm = nrm(i), r = R[i] * 0.8; ctx.moveTo(C[i][0] - nm[0] * r, C[i][1] - nm[1] * r); ctx.lineTo(C[i][0] + nm[0] * r, C[i][1] + nm[1] * r); }
    ctx.stroke();
  }
  if (look.vernix > 0.02) {
    ctx.strokeStyle = 'rgba(255,250,236,' + (0.3 * look.vernix * A).toFixed(3) + ')'; ctx.lineWidth = px(1.4);
    ctx.beginPath();
    for (const [f0, f1] of [[0.25, 0.4], [0.62, 0.74]]) for (let i = Math.floor(n * f0); i <= Math.floor(n * f1); i++) { const nm = nrm(i), o = R[i] * 0.55 * sideSign; const x = C[i][0] + nm[0] * o, y = C[i][1] + nm[1] * o; i === Math.floor(n * f0) ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
    ctx.stroke();
  }
  ctx.restore();
}

/** Short pale ticks leaning toward the head along the outline of a piece (lanugo). */
function lanugo(ctx, poly, look, sc, A, L0, salt, skip = 3) {
  if (look.lanugo < 0.03) return;
  ctx.save();
  ctx.strokeStyle = 'rgba(110,102,92,' + (0.4 * A).toFixed(3) + ')'; ctx.lineWidth = 0.5 / sc;
  ctx.beginPath();
  const n = poly.length;
  let area = 0; for (let i = 0; i < n; i++) { const a = poly[i], b = poly[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
  const sg = area > 0 ? 1 : -1;
  for (let i = 1; i < n - 1; i += skip) {
    if (hash01(salt + i, 5) > look.lanugo) continue;
    const a = poly[i - 1], b = poly[i + 1], tl = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const t = [(b[0] - a[0]) / tl, (b[1] - a[1]) / tl], nm = [t[1] * sg, -t[0] * sg];
    const l = L0 * (0.7 + 0.6 * hash01(salt + i, 6)), p = poly[i];
    ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + nm[0] * l + t[0] * l * 0.5, p[1] + nm[1] * l + t[1] * l * 0.5);
  }
  ctx.stroke();
  ctx.restore();
}

/**
 * Draw the child. B comes from childRig, look from skinLook, M from the programme. o: sc (screen px per world unit; default the view's),
 * key, alpha, cord (a route near a held cord, [x, y, d] points, and its width, to be drawn between the palm and the fingers).
 */
export function drawChild(env, B, look, M, o = {}) {
  const h = env.hand, ctx = h.ctx;
  const sc = Math.max(o.sc ?? env.view.scale, 1e-3);
  const A = o.alpha ?? 1, key = o.key ?? 'fet';
  const d = B.d, k = B.k ?? 1;
  const px = (v) => v / sc;
  const detail = clamp((B.bounds.r * 2 * sc - 70) / 160, 0, 1);
  const headPx = d.D * sc;
  const faceA = clamp((headPx - 26) / 60, 0, 1) * A;
  const handA = clamp((d.hand * sc - 9) / 20, 0, 1) * A;
  const SK = skinFill(look), SKF = mixHex(SK, '#7a3b2c', 0.2);
  const ln = { standing: 'invented', tag: false };
  const wt = 1.25;
  const L0 = d.crl * 0.017;
  let salt = 1;
  const piece = (poly, path, kk, far, wmul = 1, closed = false, over = null, shade = false) => {
    const col = far ? SKF : SK;
    fillPoly(ctx, poly, col, A, shade && !far && detail > 0.1);
    if (!far && detail > 0.1) rim(ctx, poly, sc, mixHex(look.wash, '#8a4a3a', 0.35), 0.16 * A, 3.4);
    if (over) over();
    const al = (far ? 0.62 : 1) * A;
    if (closed) h.contour(poly, { key: key + kk, ...ln, weight: wt * wmul, alpha: al });
    else h.stroke(path, { key: key + kk, ...ln, weight: wt * wmul, alpha: al });
  };
  const limbDress = (T, far, sg = 1) => () => {
    salt += 17;
    overlayTube(ctx, T, look, sc, (far ? 0.6 : 1) * A, detail, salt, sg);
    if (detail > 0.12) lanugo(ctx, T.poly, look, sc, (far ? 0.6 : 1) * A, L0, salt);
  };
  const footPiece = (F, kk, far) => {
    fillPoly(ctx, F.foot, far ? SKF : SK, A);
    if (!far && detail > 0.1) rim(ctx, F.foot, sc, mixHex(look.wash, '#8a4a3a', 0.35), 0.14 * A, 3);
    const al = (far ? 0.62 : 1) * A;
    h.contour(F.foot, { key: key + kk, ...ln, weight: wt * 0.85, alpha: al });
    if (handA > 0.2) {
      for (const t of F.toes) pen(ctx, t, sc, { alpha: 0.5 * al * handA, gap: 2.2 });
      pen(ctx, curve(F.arch, 4), sc, { alpha: 0.3 * al * handA, gap: 3 });
    }
    if (look.toenails > 0.05 && handA > 0.4 && !far) { // a pale plate at each toe
      const T = F.toes[0][0]; ctx.save(); ctx.strokeStyle = 'rgba(255,250,240,' + (0.8 * look.toenails * A).toFixed(3) + ')'; ctx.lineWidth = px(1.1); ctx.beginPath(); ctx.moveTo(T[0], T[1]); ctx.lineTo(F.toeTip[0], F.toeTip[1]); ctx.stroke(); ctx.restore();
    }
  };
  const handPiece = (Hh, kk, far, cordFn) => {
    const al = (far ? 0.62 : 1) * A, col = far ? SKF : SK;
    const rimc = mixHex(look.wash, '#8a4a3a', 0.35);
    const part = (poly, path, tag, closedC = false) => {
      fillPoly(ctx, poly, col, A, !far && detail > 0.1);
      if (handA > 0.25) pen(ctx, curve(path ?? poly, 2), sc, { alpha: 0.85 * al, gap: 2.3, r: 0.62 });
    };
    if (handA < 0.18) { // too small for fingers: the palm and a thumb as one mitten
      fillPoly(ctx, Hh.palm, col, A); fillPoly(ctx, Hh.thumb.poly, col, A);
      for (const f of Hh.fingers) fillPoly(ctx, f.poly, col, A);
      h.contour(Hh.palm, { key: key + kk + 'm', ...ln, weight: wt * 0.7, alpha: al });
      return;
    }
    // the thumb first when it is out, then the palm, the fingers; the thumb last when it is folded across
    const thumbFirst = Hh.curl < 0.55 || Hh.thumbOut > 0.5;
    const thumbPart = () => part(Hh.thumb.poly, Hh.thumb.path, 't');
    if (thumbFirst) thumbPart();
    fillPoly(ctx, Hh.palm, col, A);
    pen(ctx, curve(Hh.palm, 3, true), sc, { alpha: 0.85 * al, gap: 2.3, r: 0.62 });
    if (cordFn) cordFn();
    const fo = Hh.curl > 0.5 ? [3, 2, 1, 0] : [0, 1, 2, 3]; // curled fingers: the near ones over the others
    for (const i of fo) { const f = Hh.fingers[i]; part(f.poly, f.path, 'f' + i); if (Hh.curl > 0.4 && handA > 0.5) { const j = f.J; pen(ctx, [j[1], vadd(j[1], vmul([j[2][0] - j[1][0], j[2][1] - j[1][1]], 0.0001))], sc, { alpha: 0 }); } }
    if (!thumbFirst) thumbPart();
    void rimc;
    // nails
    if (look.fingernails > 0.05 && handA > 0.5 && !far) {
      ctx.save(); ctx.strokeStyle = 'rgba(255,250,240,' + (0.85 * look.fingernails * A).toFixed(3) + ')'; ctx.lineWidth = px(1.0); ctx.lineCap = 'round'; ctx.beginPath();
      for (const f of Hh.fingers) { const J = f.J, a = J[2], b = J[3], tl = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const u = [(b[0] - a[0]) / tl, (b[1] - a[1]) / tl]; ctx.moveTo(a[0] + u[0] * tl * 0.2, a[1] + u[1] * tl * 0.2); ctx.lineTo(b[0] - u[0] * tl * 0.12, b[1] - u[1] * tl * 0.12); }
      ctx.stroke(); ctx.restore();
    }
    // knuckle creases on a closed hand
    if (Hh.curl > 0.35 && handA > 0.55) for (const f of Hh.fingers) pen(ctx, [f.J[1], f.J[2]], sc, { alpha: 0.28 * al, gap: 2.4 });
  };

  // ---- far limbs, lighter
  const PC = B.pieces;
  piece(PC.legF.th.poly, PC.legF.th.path, 'lf', true, 0.8, false, limbDress(PC.legF.th, true));
  piece(PC.legF.sh.poly, PC.legF.sh.path, 'lfs', true, 0.8, false, limbDress(PC.legF.sh, true));
  footPiece(PC.legF, 'ff', true);
  piece(PC.armF.up.poly, PC.armF.up.path, 'af', true, 0.8, false, limbDress(PC.armF.up, true));
  piece(PC.armF.fo.poly, PC.armF.fo.path, 'afs', true, 0.8, false, limbDress(PC.armF.fo, true));
  handPiece(B.hands.F, 'hf', true);
  // ---- the trunk
  piece(B.trunk, null, 'tr', false, 1.1, true, () => { salt += 31; trunkDress(ctx, B, look, sc, A, detail, L0, salt); });
  // ---- the near leg
  piece(PC.legN.th.poly, PC.legN.th.path, 'ln', false, 1, false, limbDress(PC.legN.th, false));
  piece(PC.legN.sh.poly, PC.legN.sh.path, 'lns', false, 1, false, limbDress(PC.legN.sh, false));
  footPiece(PC.legN, 'fn', false);
  // ---- the head and its face
  drawHead(env, B, look, M, { sc, A, key, faceA, detail, SK, ln, wt, piece });
  // ---- the near arm, over everything
  piece(PC.armN.up.poly, PC.armN.up.path, 'an', false, 1, false, limbDress(PC.armN.up, false), true);
  piece(PC.armN.fo.poly, PC.armN.fo.path, 'ans', false, 1, false, limbDress(PC.armN.fo, false), true);
  handPiece(B.hands.N, 'hn', false, o.cord ? () => {
    drawCord(env, o.cord.route, { key: key + '.cord', width: o.cord.width, pitch: o.cord.pitch ?? 50 });
  } : null);
  // the child's heart: a quiet ring on the chest that beats at its measured rate
  if (o.heart) {
    const r = Math.max(0.8, 0.007 * d.crl);
    h.blob(B.chest[0], B.chest[1], r * (1 + 0.8 * o.heart.hb), r * (1 + 0.8 * o.heart.hb), { key: key + '.heart', standing: 'invented', wash: PALETTE.brick, washAlpha: 0.22 + 0.3 * o.heart.hb, tag: false, n: 8, alpha: 0.8 * A, irregular: 0.04 });
  }
}

/** The trunk's surface: vessels, wrinkles of loose skin, vernix, lanugo. */
function trunkDress(ctx, B, look, sc, A, detail, L0, salt) {
  const px = (v) => v / sc;
  const D = B.dors, V = B.vent, n = D.length;
  const at = (i, s) => [lerp(D[i][0], V[i][0], s), lerp(D[i][1], V[i][1], s)];
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (look.vernix > 0.02) {
    ctx.strokeStyle = 'rgba(255,250,236,' + (0.26 * look.vernix * A).toFixed(3) + ')'; ctx.lineWidth = Math.max(px(1.4), L0 * 0.45);
    for (const [a, b, s] of [[4, 8, 0.1], [11, 15, 0.12], [18, 22, 0.09], [24, 27, 0.11]]) { ctx.beginPath(); for (let i = a; i <= b; i++) { const q = at(i, s); i === a ? ctx.moveTo(q[0], q[1]) : ctx.lineTo(q[0], q[1]); } ctx.stroke(); }
  }
  if (look.vessels > 0.03 && detail > 0.05) {
    ctx.strokeStyle = 'rgba(166,60,46,' + (0.5 * look.vessels * A).toFixed(3) + ')'; ctx.lineWidth = px(0.9);
    for (const [a, b, s0, ph] of [[4, 25, 0.3, 0.4], [7, 27, 0.55, 2.1], [10, 24, 0.75, 4.0]]) {
      ctx.beginPath(); const pts = [];
      for (let i = a; i <= b; i++) pts.push(at(i, s0 + 0.05 * Math.sin(i * 0.55 + ph)));
      pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke();
      if (detail > 0.3) { ctx.beginPath(); for (let i = 2; i < pts.length - 2; i += 3) { const t = [pts[i + 1][0] - pts[i - 1][0], pts[i + 1][1] - pts[i - 1][1]], l = Math.hypot(t[0], t[1]) || 1, sg = hash01(i, a * 7) < 0.5 ? -1 : 1, q = L0 * 1.3; ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i][0] + t[0] / l * q * 0.8 - t[1] / l * q * sg, pts[i][1] + t[1] / l * q * 0.8 + t[0] / l * q * sg); } ctx.stroke(); }
    }
  }
  if (look.wrinkles > 0.03 && detail > 0.15) {
    ctx.strokeStyle = 'rgba(120,62,46,' + (0.42 * look.wrinkles * A).toFixed(3) + ')'; ctx.lineWidth = px(0.8); ctx.beginPath();
    for (let i = 8; i < n - 6; i += 5) { const a = at(i, 0.12), b = at(i + 1, 0.4); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }
    ctx.stroke();
  }
  ctx.restore();
  lanugo(ctx, B.trunk, look, sc, A, L0, salt, 2);
}

/** The head: its fill and outline, the ear, brows, eye (closed or open), nose, the mouth (closed, open, wide, pursed), hair. */
function drawHead(env, B, look, M, c) {
  const h = env.hand, ctx = h.ctx;
  const { sc, A, key, faceA, detail, SK, ln, wt } = c;
  const d = B.d, Hs = B.Hs, HPt = B.HPt;
  const px = (v) => v / sc;
  const sharp = new Set([IJ.UB, IJ.N, IJ.LT]);
  const open = (B.jaw ?? 0) > 0.05;
  // the outline: with the mouth's notch only when the jaw is open; shut, the lips close in one line drawn by hand
  let pts = B.headPts;
  if (!open) pts = pts.filter((_, i) => i !== IJ.N && i !== IJ.LT).map((q, i) => (i === IJ.UB ? [(B.headPts[IJ.UB][0] + B.headPts[IJ.LT][0]) / 2, (B.headPts[IJ.UB][1] + B.headPts[IJ.LT][1]) / 2] : q));
  const sh = open ? sharp : new Set();
  const dense = curve(pts, 4, true, sh);
  fillPoly(ctx, dense, SK, A, detail > 0.1);
  if (detail > 0.1) rim(ctx, dense, sc, mixHex(look.wash, '#8a4a3a', 0.35), 0.16 * A, 3.6);
  // the scalp: hair as pencil strokes lying along it (from about 22 weeks), vessels beneath thin skin before
  if (faceA > 0.03) {
    if (look.vessels > 0.03) {
      ctx.save(); ctx.strokeStyle = 'rgba(166,60,46,' + (0.4 * look.vessels * A * faceA).toFixed(3) + ')'; ctx.lineWidth = px(0.8); ctx.beginPath();
      for (const [u0, u1] of [[3, 7], [4, 9]]) { const a = B.headPts[u0], b = B.headPts[u1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; const q = [m[0] - B.e2[0] * d.D * 0.12, m[1] - B.e2[1] * d.D * 0.12]; ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(q[0], q[1], b[0], b[1]); }
      ctx.stroke(); ctx.restore();
    }
    if (look.hair > 0.03 && detail > 0.12) {
      ctx.save(); ctx.strokeStyle = HAIRC + (0.36 * look.hair * A).toFixed(3) + ')'; ctx.lineWidth = px(0.7); ctx.beginPath();
      const P = B.headPts, hl = d.D * 0.1, scalp = [P[32], P[33], P[34], P[35], P[36], P[0], P[1], P[2], P[3]];
      const cen = HPt(-4, 14);
      for (let kk = 0; kk < 56; kk++) {
        const x = (kk / 55) * (scalp.length - 1), i = Math.min(scalp.length - 2, Math.floor(x)), f = x - i;
        const a = scalp[i], b = scalp[i + 1], p = [lerp(a[0], b[0], f), lerp(a[1], b[1], f)];
        const tl = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, t = [(b[0] - a[0]) / tl, (b[1] - a[1]) / tl];
        const nm = [p[0] - cen[0], p[1] - cen[1]], nl = Math.hypot(nm[0], nm[1]) || 1;
        const dd = hl * (0.25 + 0.7 * hash01(kk, 8)), l = hl * (0.55 + 0.45 * hash01(kk, 9));
        const s0 = [p[0] - nm[0] / nl * dd, p[1] - nm[1] / nl * dd];
        ctx.moveTo(s0[0], s0[1]); ctx.quadraticCurveTo(s0[0] + t[0] * l * 0.5 + nm[0] / nl * l * 0.2, s0[1] + t[1] * l * 0.5 + nm[1] / nl * l * 0.2, s0[0] + t[0] * l, s0[1] + t[1] * l);
      }
      ctx.stroke(); ctx.restore();
    }
  }
  // ---- the mouth's inside (open jaw), before the outline so that the lips' line lies over it
  const hfw = B.hf;
  if (open && faceA > 0.03) {
    const UB = B.headPts[IJ.UB], N = B.headPts[IJ.N], LT = B.headPts[IJ.LT];
    const cav = [UB, N, LT];
    fillPoly(ctx, curve(cav, 3, true, new Set([0, 1, 2])), mixHex('#7d4f6b', '#4a2a3a', 0.35), 0.92 * A);
    if (B.w >= 16) { // the tongue, low in the mouth
      const T0 = [lerp(LT[0], N[0], 0.2), lerp(LT[1], N[1], 0.2)], T1 = [lerp(LT[0], N[0], 0.78), lerp(LT[1], N[1], 0.78)];
      const up = [(UB[0] - LT[0]) * 0.28, (UB[1] - LT[1]) * 0.28];
      fillPoly(ctx, curve([T0, [T0[0] * 0.5 + T1[0] * 0.5 + up[0], T0[1] * 0.5 + T1[1] * 0.5 + up[1]], T1], 4, true, new Set()), PALETTE.brick, 0.55 * A);
    }
  }
  // the head's outline (dotted, the hand's)
  h.contour(dense, { key: key + 'hd', ...ln, weight: wt * 1.15, alpha: A, smooth: false });
  if (faceA < 0.03) return;
  const F = faceA;
  const fp = (a, b) => HPt(a, b);
  const lm = hfw.lm, t = hfw.t;
  // ---- the ear: low and small at 10 weeks, near its place by 18, with a helix and a fold by about 24
  {
    const e = sm(10, 24, B.w), er = lm.earR, ec = lm.ear;
    const ring = [];
    for (let i = 0; i <= 10; i++) { const a = -0.7 + (i / 10) * 4.4; ring.push(fp(ec[0] + Math.cos(a + 1.57) * er[0] * (a < 1.3 ? 1 : 0.85), ec[1] + Math.sin(a + 1.57) * er[1])); }
    pen(ctx, curve(ring, 3), sc, { alpha: 0.8 * F, gap: 2.3 });
    if (e > 0.25) {
      const inner = []; for (let i = 0; i <= 6; i++) { const a = 0.2 + (i / 6) * 3.2; inner.push(fp(ec[0] + Math.cos(a + 1.57) * er[0] * 0.55 - er[0] * 0.05, ec[1] + Math.sin(a + 1.57) * er[1] * 0.6)); }
      pen(ctx, curve(inner, 3), sc, { alpha: 0.6 * F * e, gap: 2.4 });
    }
  }
  // ---- brows (from about 22 weeks), raised in a mature yawn
  if (look.brows > 0.05) {
    const lift = 4 * (M.brow ?? 0);
    const b = lm.brow;
    pen(ctx, curve([fp(b[0] - 8, b[1] - 0.6 + lift * 0.5), fp(b[0] - 1, b[1] + 1.4 + lift), fp(b[0] + 6, b[1] + 0.4 + lift)], 5), sc, { alpha: 0.75 * F * look.brows, gap: 1.9, r: 0.75, color: '#4a3830' });
  }
  // ---- the eye: the lids fused (a closed bulge) to about 26 weeks, then now and then open
  {
    const e = lm.eye;
    const lidOpen = clamp(Math.max(M.lid ?? 0, 0.8 * (M.afterLight ?? 0) * (0.5 + 0.5 * Math.sin(TAU * 1.7 * (M.t ?? 0)))), 0, 1) * (B.w >= 23 ? 1 : 0);
    const eyeS = 6.6; // half the eye's length in head units
    if (lidOpen < 0.18) {
      const fused = 1 - sm(18, 27, B.w);
      // the bulge of the eye under the lids: a faint ground and the line of the closed lid
      if (fused > 0.1 || B.w < 27) {
        const ctr = fp(e[0], e[1]);
        h.wash(h.blobPoints(ctr[0], ctr[1], eyeS * 0.95 * Hs, eyeS * 0.8 * Hs, { key: key + 'eyp', irregular: 0.05, n: 9 }), { key: key + 'eyw', color: PALETTE.graphite, washAlpha: 0.11 + 0.05 * fused, layers: 1, edge: false, alpha: F });
      }
      const lid = []; for (let i = 0; i <= 6; i++) { const u = i / 6; lid.push(fp(e[0] - eyeS + 2 * eyeS * u + 0.8 * (u - 0.5), e[1] + 1.1 - 3.0 * Math.sin(Math.PI * u) + 0.6 * (1 - u))); }
      pen(ctx, curve(lid, 4), sc, { alpha: 0.9 * F, gap: 1.8, r: 0.65 });
      if (look.lashes > 0.05) { // lashes: short ticks from the lid's edge (when they show was not given: ours)
        ctx.save(); ctx.strokeStyle = 'rgba(60,44,40,' + (0.55 * F * look.lashes).toFixed(3) + ')'; ctx.lineWidth = px(0.8); ctx.beginPath();
        for (let i = 1; i <= 5; i++) { const u = i / 6, a = fp(e[0] - eyeS + 2 * eyeS * u + 0.8 * (u - 0.5), e[1] + 1.1 - 3.0 * Math.sin(Math.PI * u) + 0.6 * (1 - u)), b2 = fp(e[0] - eyeS + 2 * eyeS * u + 0.8 * (u - 0.5) - 1.6 + 2.2 * u, e[1] + 1.1 - 3.0 * Math.sin(Math.PI * u) + 0.6 * (1 - u) - 2.6); ctx.moveTo(a[0], a[1]); ctx.lineTo(b2[0], b2[1]); }
        ctx.stroke(); ctx.restore();
      }
    } else {
      // open: an almond with a dark iris, a highlight
      const up = [], lo = [];
      const oa = lidOpen;
      for (let i = 0; i <= 8; i++) { const u = i / 8; up.push(fp(e[0] - eyeS + 2 * eyeS * u, e[1] + 3.6 * oa * Math.sin(Math.PI * u))); lo.push(fp(e[0] - eyeS + 2 * eyeS * u, e[1] - 2.0 * oa * Math.sin(Math.PI * u))); }
      const al = up.concat(lo.slice().reverse());
      fillPoly(ctx, curve(al, 3, true), '#f6f1e6', 0.95 * F);
      const ic = fp(e[0] + 0.4, e[1] + 0.5 * oa), ir = 2.7 * Hs * Math.min(1, oa * 1.2);
      ctx.save(); ctx.globalAlpha = 0.9 * F; ctx.fillStyle = '#4b3a34'; ctx.beginPath(); ctx.arc(ic[0], ic[1], ir, 0, TAU); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.8 * F; ctx.beginPath(); ctx.arc(ic[0] + ir * 0.35, ic[1] + ir * 0.35, ir * 0.28, 0, TAU); ctx.fill(); ctx.restore();
      pen(ctx, curve(up, 3), sc, { alpha: 0.9 * F, gap: 1.8, r: 0.7 });
      pen(ctx, curve(lo, 3), sc, { alpha: 0.55 * F, gap: 2.2 });
    }
  }
  // ---- the nose: a wing and a nostril
  {
    const n = lm.nostril, nt = sm(10, 24, B.w);
    pen(ctx, curve([fp(n[0] - 4 - 2 * nt, n[1] + 2.4), fp(n[0] - 1, n[1] - 1.6), fp(n[0] + 2.4 + 0.8 * nt, n[1] + 0.2)], 4), sc, { alpha: 0.6 * F, gap: 2.1 });
    if (B.w > 12) pen(ctx, [fp(n[0] + 1.6, n[1] - 3.2 * nt - 0.6), fp(n[0] + 3.2, n[1] - 3.4 * nt - 0.4)], sc, { alpha: 0.6 * F, gap: 1.6, r: 0.7 });
  }
  // ---- the mouth: shut, the line of the lips with its corner (turned up for a second or two in a lip-corner pull)
  if (!open) {
    const UB = B.headPts[IJ.UB], LT = B.headPts[IJ.LT];
    const lip0 = [(UB[0] + LT[0]) / 2, (UB[1] + LT[1]) / 2];
    const mc = lm.mouthC, sm2 = (M.smile ?? 0) * 3.2;
    const corner = fp(mc[0] - 1, mc[1] + sm2);
    const mid = fp(lerp(mc[0], 56, 0.55), mc[1] - 0.4 + sm2 * 0.4);
    pen(ctx, curve([lip0, mid, corner], 4), sc, { alpha: 0.85 * F, gap: 1.7, r: 0.72 });
    if (sm2 > 0.4) pen(ctx, [corner, fp(mc[0] - 3, mc[1] + sm2 + 1.2)], sc, { alpha: 0.7 * F, gap: 1.6 });
  } else {
    // the corner of the open mouth and the cheek folding into it
    const mc = lm.mouthC;
    pen(ctx, [B.headPts[IJ.N], fp(mc[0] - 3, mc[1] + 1.6)], sc, { alpha: 0.5 * F, gap: 2 });
  }
  // the lips: a little rose on the upper and the lower lip once they have a body (they thicken with the weeks)
  if (B.w >= 12) {
    const lt = 0.25 + 0.5 * sm(12, 36, B.w);
    for (const i of [14, 18]) {
      const q = B.headPts[i], r = d.D * (0.035 + 0.02 * sm(12, 36, B.w));
      ctx.save(); ctx.globalAlpha = 0.33 * lt * F; ctx.fillStyle = PALETTE.rose; ctx.beginPath(); ctx.ellipse(q[0] - B.e2[0] * r * 0.9, q[1] - B.e2[1] * r * 0.9, r * 1.3, r, Math.atan2(B.e1[1], B.e1[0]) + Math.PI / 2, 0, TAU); ctx.fill(); ctx.restore();
    }
  }
  // a fuller cheek once the fat has come (from about 30 weeks)
  const ck = sm(26, 38, B.w) * 0.12;
  if (ck > 0.01) { const cc = fp(lm.cheek[0] - 2, lm.cheek[1] + 8), r = d.D * 0.12; h.wash(h.blobPoints(cc[0], cc[1], r, r * 0.85, { key: key + 'ckp', irregular: 0.06, n: 10 }), { key: key + 'ck2', color: PALETTE.rose, washAlpha: ck, layers: 2, edge: false, alpha: F }); }
  // folds of the forehead in a mature yawn
  if ((M.brow ?? 0) > 0.2) for (let kk = 0; kk < 2; kk++) pen(ctx, curve([fp(lm.brow[0] - 4, lm.brow[1] + 7 + kk * 4.5), fp(lm.brow[0] - 8, lm.brow[1] + 8 + kk * 4.5), fp(lm.brow[0] - 12, lm.brow[1] + 7 + kk * 4.5)], 4), sc, { alpha: 0.5 * M.brow * F, gap: 2 });
}

// ------------------------------------------------------------------------------- the look: skin, fat, hair
const SKIN_STOPS = [
  [10, '#e9cbbd', 0.3], [16, '#e8b7a2', 0.4], [23, '#c98369', 0.52], [27, '#cf866b', 0.55], [32, '#e5a98a', 0.52], [36, '#e8b48d', 0.5], [40, '#e8b789', 0.5],
];
export function skinLook(w) {
  let a = SKIN_STOPS[0], b = SKIN_STOPS[SKIN_STOPS.length - 1];
  for (let i = 1; i < SKIN_STOPS.length; i++) if (w <= SKIN_STOPS[i][0]) { a = SKIN_STOPS[i - 1]; b = SKIN_STOPS[i]; break; }
  const f = b[0] === a[0] ? 0 : clamp((w - a[0]) / (b[0] - a[0]), 0, 1);
  return {
    wash: mixHex(a[1], b[1], f), washAlpha: lerp(a[2], b[2], f),
    fat: tab([[10, 0.84], [20, 0.86], [28, 0.94], [34, 1.04], [40, 1.14]], w),
    vessels: sm(10.5, 13, w) * (1 - sm(25, 33, w)),
    wrinkles: sm(21, 24.5, w) * (1 - sm(28, 33, w)),
    vernix: sm(19, 23.5, w),
    lanugo: sm(13.5, 22, w),
    hair: sm(20, 27, w),
    brows: sm(20.5, 24, w),
    lashes: sm(26, 31, w),
    fingernails: sm(26, 27.5, w), toenails: sm(28, 29.5, w),
    ear: sm(14, 18.5, w),
  };
}

/** The points of the child that must lie inside the water (trunk, head, the joints of the limbs, the toe tips). */
export function childPoints(B) {
  const pts = [];
  for (let i = 0; i < B.trunk.length; i += 2) pts.push(B.trunk[i]);
  for (const p of B.headPts) pts.push(p);
  for (const s of ['N', 'F']) { const r = B.d.thigh * 0.2; for (const j of B.legJ[s]) pts.push([j[0], j[1] + r]); for (const j of B.armJ[s]) pts.push(j); pts.push(B.pieces['leg' + s].toeTip); }
  return pts;
}

/** The shift that brings the child's outline inside the ellipse (cx, cy, rx, ry), as far as it can be done. */
export function fitInside(B, ell, margin = 0) {
  const pts = childPoints(B);
  let dx = 0, dy = 0;
  const rx = Math.max(1, ell.rx - margin), ry = Math.max(1, ell.ry - margin);
  for (let it = 0; it < 8; it++) {
    let worst = 1, wx = 0, wy = 0;
    for (const p of pts) {
      const x = p[0] + dx - ell.cx, y = p[1] + dy - ell.cy, r = Math.hypot(x / rx, y / ry);
      if (r > worst) { worst = r; wx = x; wy = y; }
    }
    if (worst <= 1.0005) break;
    const kk = 1 - 1 / worst;
    dx -= wx * kk * 0.9; dy -= wy * kk * 0.9;
  }
  return [dx, dy];
}

// ======================================================================================================== HER BODY (chapter 11)
// A woman standing, seen from the side, her front to the right (+x), y down, millimetres of the scene's world: the line round her
// (ours), her bones where they explain it (the pelvis and the two lowest lumbar bones TRACED, chapter 12's, turned upright and set in the same
// scale), and where the womb lies in her. Nothing here draws; c11.js draws it.
//
// WHAT IS MEASURED AND WHAT IS OURS.
//   measured: the height of the top of the womb above the pubic bone by tape along the belly, by week (the table the scene holds: 16.0 cm at
//     16 weeks ... 38.0 at 40, 4,239 women; corpus note 37, PAP16 Table 2): the womb is set in her so that the belly line, from the top of the
//     pubic bone to the skin over the top of the womb, is that long, at every week from 16 (herPlan below solves it: with the lower pole of the room in the pelvic inlet,
//     the HEIGHT of the room is what makes the belly line that long; the check is `herTape`).
//     The womb's wall (0.64 to 0.69 cm, 294 women) and the belly wall in the last months (skin 0.20, fat 1.0-2.5, muscle 0.48, womb wall 0.60 cm,
//     total 2.28-3.76 cm; model inputs from the literature): the skin lies 33 mm outside the water all round the front of the womb.
//   textbook (Moore, German edition, ch. 7, "Uteruswachstum"): the womb grows out of the lesser pelvis in the first trimester, stands at the level of the
//     navel at 20 weeks and reaches the epigastrium (between the navel and the xiphoid process) at 28 to 30; the abdominal viscera are displaced and
//     compressed; the muscles of the front wall are stretched. The belly line passes the navel at 20 weeks within a centimetre and the epigastrium at 28.
//   cited (abstracts, corpus note 37 s5, s6): the womb's back is pressed against the spine (294 women, a model); the trunk's centre of mass moves in front of the
//     hips and the lumbar vertebrae compensate; the ribcage changes shape, not volume; the breasts grow (145 mL by term, 8 women). Drawn as: the womb's back
//     lies against the spine; a deeper lumbar curve and a trunk leaning back; the lower ribs flared a little; a fuller breast.
//   ours: every line of her outline (the build of a slim woman of about 1.62 m, no source gives a body outline by week), the lumbar and thoracic curves and
//     how they deepen, the leaning back, the tilt of the pelvis (15 degrees to 12 from the traced bones' own position), the lean of the womb forward over the pubic
//     bone (12 degrees at 10 weeks, 31 at 20, 36 at 28, 33 at 40: the last is the lean of chapter 12's womb put in this frame) and the place of its lower pole (in the
//     pelvic inlet, 38 mm behind the top of the pubic joint and level with it, from 16 weeks: the place chapter 12's womb has against the same bones, 26 mm under the
//     brim along the canal; before 16 weeks lower in the pelvis, ours), the width of the room's section (a ratio of its height, ours), the ribs, the navel
//     (no source says it flattens: it is only a mark), the copies of her lowest lumbar bone stepped up the back (chapter 12's own device), the fat as the rest of the 3.3 cm.
//   NOT held: where the womb stands before 16 weeks (note 37 s14, Q4), the bowel, stomach and bladder (note 37 s11), the lowering of the womb before labour ("lightening": no
//     measured figure in the notes, Q7): none of these is drawn; the tape goes on rising to 38 cm at 40 weeks and so does the womb.
//   THE ROOM (second pass). It used to be 405 mm high and 300 wide inside at term, with its lower pole at the level of the sit bones: larger than chapter 12's womb for the
//   same child (363 by 228 mm outer, drawn there to the same tape height of 38 cm; its width ours). Now: lower pole in the inlet (above), height from the tape, width a ratio of ours
//   that reaches chapter 12's (0.62) at 40 weeks. At 40 weeks the room is 366 by 227 inside, 380 by 241 outside: 17 mm higher and 13 mm wider than chapter 12's womb (4.7 and
//   5.7 %); the difference is the belly line, which here is this scene's own. Nothing measured gives its size between the tape heights: it is ours.

const HER_SYM = [58, 161]; // top of the pubic joint in the standing frame (the tape starts here)
const HER_POLE16 = [20, 154]; // the lower pole of the room (inner wall), from 16 weeks: in the pelvic inlet, 38 mm behind and 7 mm above the top of the pubic joint (58, 161); see the header
const HER_POLE = (w) => [lerp(5, HER_POLE16[0], sm(10, 16, w)), lerp(HER_SYM[1] + 70, HER_POLE16[1], sm(10, 16, w))];
export const HER_WALL = 33; // skin to the inside of the womb, mm (the middle of 2.3-3.8 cm)
export const HER_LAYERS = { skin: 2.0, muscle: 4.8 }; // mm: 0.20 and 0.48 cm (model inputs); the womb wall (about 6.5 mm) and the fat (the rest: about 2 cm) are drawn in c11.js
const HER_TILT = [[10, 12], [13, 18], [16, 25], [20, 31], [28, 36], [40, 33]]; // lean of the womb's long axis forward from the vertical, degrees (ours)
const HER_PR = (w) => sm(10, 40, w);
const HER_BUILD = 1.1; // how much deeper (front to back) than a slim woman she is drawn: the room is large, and she is a sturdy woman (ours)

/** x of a smooth curve through [y, x] nodes (cubic Hermite with Catmull-Rom slopes; straight beyond the ends). */
function curveY(nodes) {
  const n = nodes.length;
  const m = nodes.map((p, i) => { const a = nodes[Math.max(0, i - 1)], b = nodes[Math.min(n - 1, i + 1)]; return (b[1] - a[1]) / ((b[0] - a[0]) || 1); });
  return (y) => {
    if (y <= nodes[0][0]) return nodes[0][1] + m[0] * (y - nodes[0][0]);
    if (y >= nodes[n - 1][0]) return nodes[n - 1][1] + m[n - 1] * (y - nodes[n - 1][0]);
    let i = 1; while (nodes[i][0] < y) i++;
    const [y0, x0] = nodes[i - 1], [y1, x1] = nodes[i], h = y1 - y0, t = (y - y0) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * x0 + (t3 - 2 * t2 + t) * h * m[i - 1] + (-2 * t3 + 3 * t2) * x1 + (t3 - t2) * h * m[i];
  };
}

// ---- the traced bones, turned upright. toScene (chapter 12's frame) is undone, then the bones are mirrored (her front to the right), turned and set so that
// the top of the pubic joint stands at HER_SYM. The scale (BONE_K) is chapter 12's.
const _t0 = toScene([0, 0]), _t1 = toScene([1, 0]), _t2 = toScene([0, 1]);
const _A = [[_t1[0] - _t0[0], _t2[0] - _t0[0]], [_t1[1] - _t0[1], _t2[1] - _t0[1]]], _det = _A[0][0] * _A[1][1] - _A[0][1] * _A[1][0];
const fromScene = (p) => { const dx = p[0] - _t0[0], dy = p[1] - _t0[1]; return [(_A[1][1] * dx - _A[0][1] * dy) / _det, (-_A[1][0] * dx + _A[0][0] * dy) / _det]; };
const PROM_RAW = [-12.5, -34], SYM_RAW = [-50, 66], L5_RAW = [-13, -65];
const centroid = (p) => { let x = 0, y = 0; for (const q of p) { x += q[0]; y += q[1]; } return [x / p.length, y / p.length]; };
let RAW = null;
function rawBones() {
  if (RAW) return RAW;
  const P = pelvisGeom(), R = {};
  for (const k of ['sac', 'sym', 'l4', 'l4sp', 'l4sp2', 'l5sp']) R[k] = P.sag[k].map(fromScene);
  R.hip = P.hip.out.map(fromScene); R.hole = P.hip.hole.map(fromScene); R.brim = P.brim.map(fromScene);
  return (RAW = R);
}
/** raw scan point -> standing frame, for a pelvic turn alpha (radians, counter-clockwise on the page) about the top of the pubic joint. */
function standFn(alpha) {
  const ca = Math.cos(alpha), sa = Math.sin(alpha), K = BONE_K;
  const base = (r) => { const u = -(r[0] - PROM_RAW[0]) * K, v = (r[1] - PROM_RAW[1]) * K; return [u * ca + v * sa, -u * sa + v * ca]; };
  const s0 = base(SYM_RAW), ox = HER_SYM[0] - s0[0], oy = HER_SYM[1] - s0[1];
  return (r) => { const q = base(r); return [q[0] + ox, q[1] + oy]; };
}
const herAlpha = (w) => ((15 - 3 * HER_PR(w)) * Math.PI) / 180;

// the spine: from her fourth lumbar bone up, a column of copies of it, each turned to the lean of its level (ours; no spine outline by week exists in the notes)
const HER_LEVELS = [ // name, pitch mm, forward lean from the vertical before pregnancy (degrees), change by term, size of the copy
  ['L4', 0, 12, 6, 1], ['L3', 44, 7, 6, 1], ['L2', 44, 2, 5, 1], ['L1', 43, -2, 3, 0.98], ['T12', 40, -5, 1, 0.94], ['T11', 38, -7, -1, 0.9], ['T10', 36, -8, -2, 0.88],
  ['T9', 33, -8, -3, 0.86], ['T8', 32, -7, -3.5, 0.84], ['T7', 31, -5, -4, 0.82], ['T6', 31, -3, -4, 0.8], ['T5', 31, -1, -4, 0.8], ['T4', 31, 1, -4, 0.8], ['T3', 31, 3, -3.5, 0.8], ['T2', 30, 4, -3, 0.8], ['T1', 30, 5, -3, 0.8],
];
function herSpine(w, st) {
  const R = rawBones(), pr = HER_PR(w);
  const s5 = st(L5_RAW), s4 = st(centroid(R.l4));
  const orig = Math.atan2(s4[0] - s5[0], -(s4[1] - s5[1]));
  let c = s5;
  return HER_LEVELS.map(([name, pitch, b0, db, k]) => {
    const lean = ((b0 + db * pr) * Math.PI) / 180;
    c = name === 'L4' ? [s5[0] + 44 * Math.sin(lean), s5[1] - 44 * Math.cos(lean)] : [c[0] + pitch * Math.sin(lean), c[1] - pitch * Math.cos(lean)];
    return { name, c, rot: lean - orig, k };
  });
}
const rotAbout = (p, c, a, k = 1) => { const x = (p[0] - c[0]) * k, y = (p[1] - c[1]) * k, ca = Math.cos(a), sa = Math.sin(a); return [x * ca - y * sa, x * sa + y * ca]; };

const HER_DRAWN = ['L4', 'L3', 'L2', 'L1', 'T12', 'T11', 'T10']; // the bones drawn: the lumbar column and the last thoracic ones (the lower back); the column above goes on in the line only
const _bonesMemo = new Map();
/** Her bones in the standing frame for a week (cached at quarter weeks): polygons for drawing. */
export function herBones(w) {
  const key = Math.round(w * 4);
  if (_bonesMemo.has(key)) return _bonesMemo.get(key);
  const R = rawBones(), st = standFn(herAlpha(key / 4)), sp = herSpine(key / 4, st);
  const o = { sac: R.sac.map(st), sym: R.sym.map(st), hip: R.hip.map(st), hole: R.hole.map(st), brim: R.brim.map(st), l5sp: R.l5sp.map(st), spine: sp };
  const c4 = centroid(R.l4.map(st));
  const place = (pts, lv) => pts.map(st).map((p) => { const r = rotAbout(p, c4, lv.rot, lv.k); return [lv.c[0] + r[0], lv.c[1] + r[1]]; });
  o.bodies = sp.filter((lv) => HER_DRAWN.includes(lv.name)).map((lv) => ({ name: lv.name, body: place(R.l4, lv), sp: lv.name === 'L4' ? [place(R.l4sp, lv), place(R.l4sp2, lv)] : [] }));
  if (_bonesMemo.size > 64) _bonesMemo.clear();
  _bonesMemo.set(key, o);
  return o;
}

// ---- her skin
const D_BACK = [[-460, 66], [-420, 80], [-380, 92], [-320, 100], [-250, 102], [-180, 98], [-110, 94], [-50, 92], [0, 90]]; // spine's middle to the skin of her back (ours)
const backD = curveY(D_BACK.map(([y, d]) => [y, d * HER_BUILD]));
function herBack(w, sp) {
  const pr = HER_PR(w);
  const cxs = curveY(sp.map((s) => [s.c[1], s.c[0]]).reverse());
  const nodes = [];
  for (let y = -460; y <= 0; y += 20) nodes.push([y, cxs(y) - backD(y)]);
  nodes.push([40, lerp(cxs(0) - backD(0), (-112 - 3 * pr) * HER_BUILD, 0.45)]);
  [[85, -112 - 3 * pr], [130, -128 - 6 * pr], [168, -131 - 6 * pr], [205, -120 - 4 * pr], [240, -102], [290, -90], [345, -84]].forEach(([y, x]) => nodes.push([y, x * HER_BUILD]));
  return curveY(nodes);
}
/** The front without the womb: a standing woman's front; the breast fuller and lower by term, the lower chest flared a little (ours). */
function herBase(w) {
  const pr = HER_PR(w), br = sm(10, 30, w);
  return curveY([
    [-460, 46], [-430, 50], [-400, 56], [-372, 64], [-335, 72], [-300, 80], [-268, 98], [-240, 126 + 4 * br], [-214, 143 + 12 * br], [-188, 143 + 13 * br], [-165, 129 + 9 * br],
    [-146, 108 + 3 * br + 3 * pr], [-120, 96 + 4 * pr], [-70, 84 + 4 * pr], [-20, 84 + 4 * pr], [40, 88 + 5 * pr], [100, 92 + 8 * pr], [150, 98 + 10 * pr], [182, 98 + 8 * pr], [210, 90], [240, 87], [300, 88], [345, 91],
  ].map(([y, x]) => [y, x * HER_BUILD]));
}
/** The womb's front wall with the belly wall on it: an ellipse about its centre C, long axis leaning forward by th. */
function herField(C, th, a, b) {
  const u = [Math.sin(th), -Math.cos(th)], s = Math.sin(th), c = Math.cos(th);
  const ao = a + HER_WALL, bo = b + HER_WALL;
  const p = (s / ao) ** 2 + (c / bo) ** 2, q0 = 2 * s * c * (-1 / (ao * ao) + 1 / (bo * bo)), r0 = (c / ao) ** 2 + (s / bo) ** 2;
  const dyMax = Math.sqrt((ao * c) ** 2 + (bo * s) ** 2);
  const xe = (y) => { const dy = y - C[1]; if (Math.abs(dy) >= dyMax) return null; const B = q0 * dy, Cc = r0 * dy * dy - 1, disc = B * B - 4 * p * Cc; if (disc < 0) return null; return C[0] + (-B + Math.sqrt(disc)) / (2 * p); };
  return { C, th, ao, bo, xe, yTop: C[1] - dyMax, P: [C[0] + u[0] * ao, C[1] + u[1] * ao] };
}
function herFront(w, field, base) {
  // the skin over the womb is its front wall pushed out by the belly wall; above its top it leaves the womb and runs back to the chest; below its fullest a rounded
  // underside runs back into the pubic mound
  const { xe, yTop } = field, pr = HER_PR(w);
  let yMaxX = 0, bestX = -1e9;
  for (let y = field.C[1] + 120; y > yTop; y -= 4) { const x = xe(y); if (x != null && x > bestX) { bestX = x; yMaxX = y; } }
  let yL = yMaxX;
  for (let y = yMaxX; y > yTop + 2; y -= 2) { const x0 = xe(y), x1 = xe(y - 2); if (x0 == null || x1 == null) break; if ((x0 - x1) / 2 >= 1.7) { yL = y; break; } yL = y; }
  const xL = xe(yL), sL = (xe(yL + 1) - xe(yL - 1)) / 2;
  const yR = yL - 78, xR = base(yR) - 2, sR = (base(yR - 3) - base(yR + 3)) / -6;
  const tail = (y) => {
    const h = yL - yR, t = (yL - y) / h, t2 = t * t, t3 = t2 * t, m0 = sL * -h, m1 = sR * -h;
    return (2 * t3 - 3 * t2 + 1) * xL + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * xR + (t3 - t2) * m1;
  };
  const yM = 192, xM = base(yM) + 6 * pr, yB = yMaxX, xB = bestX;
  const low = (y) => { const s = clamp((y - yB) / (yM - yB), 0, 1); return xM + (xB - xM) * Math.pow(1 - Math.pow(s, 2.1), 1 / 2.1); };
  const K = 18;
  return (y) => {
    const b0 = base(y);
    if (y >= yM) return b0;
    let e = null;
    if (y >= yB) e = low(y); else if (y >= yL) e = xe(y); else if (y > yR) e = tail(y);
    if (e == null) return b0;
    const d = e - b0;
    return b0 + 0.5 * (d + Math.sqrt(d * d + K * K)) - (K / 2) * (1 - sm(yM, yM - 40, y));
  };
}
const arcOf = (fx, y0, y1) => { let arc = 0, py = y0, px = fx(y0); for (let y = y0 - 2; y >= y1; y -= 2) { const x = fx(y); arc += Math.hypot(x - px, y - py); px = x; py = y; } return arc; };

/**
 * Where the womb lies in her and how big the room is, for every week: the lean and the place of the lower pole (ours; the pole opt.pole(w), default HER_POLE), and from
 * 16 weeks the half height a solved so that the belly line from the top of the pubic bone to the skin over the top of the womb is the tape's length (the width is the
 * height times dims(w).ratio). Before 16 weeks the room is dims(w) = {a, b, ratio} drawn in the scale of the room of 16 weeks. tape: [[week, mm]...].
 * Returns at(w) -> { th, C, F, fd, a0, b0 }: the lean, the room's centre, its lower pole, the pole's depth below the top of the pubic bone, the half height and half width.
 */
export function herPlan(dims, tape, opt = {}) {
  const rows = [], W0 = 10, W1 = 40, TILT = opt.tilt ?? HER_TILT, SYM_Y_ = HER_SYM[1];
  const poleAt = opt.pole ?? HER_POLE;
  const arcFor = (w, th, a, b, F, base) => {
    const f = herField([F[0] + Math.sin(th) * a, F[1] - Math.cos(th) * a], th, a, b);
    return arcOf(herFront(w, f, base), SYM_Y_, f.P[1]);
  };
  const solve = (w) => { // the half height at which the belly line has the tape's length, the pole and the shape ratio given
    const d = dims(w), th = (tab(TILT, w) * Math.PI) / 180, F = poleAt(w), base = herBase(w), target = tab(tape, w);
    let lo = 30, hi = 320;
    for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (arcFor(w, th, m, m * d.ratio, F, base) < target) lo = m; else hi = m; }
    const a = (lo + hi) / 2;
    return { a, b: a * d.ratio };
  };
  const s16 = solve(16), d16 = dims(16);
  for (let w = W0; w <= W1; w += 1) {
    const d = dims(w), th = (tab(TILT, w) * Math.PI) / 180, F = poleAt(w);
    let a, b;
    if (w >= 16) ({ a, b } = solve(w));
    else { const k = lerp(1, s16.a / d16.a, sm(10, 16, w)); a = d.a * k; b = d.b * k; } // before the tape: the sac's room, drawn in the same scale as the room of 16 weeks
    rows.push({ w, th, a, b, F });
  }
  return {
    rows,
    at(w) {
      const x = clamp(w, W0, W1), i = Math.min(rows.length - 2, Math.floor(x - W0)), t = x - W0 - i, A = rows[i], B = rows[i + 1];
      const th = lerp(A.th, B.th, t), a0 = lerp(A.a, B.a, t), b0 = lerp(A.b, B.b, t);
      const F = [lerp(A.F[0], B.F[0], t), lerp(A.F[1], B.F[1], t)];
      return { th, fd: F[1] - SYM_Y_, F, a0, b0, C: [F[0] + Math.sin(th) * a0, F[1] - Math.cos(th) * a0] };
    },
  };
}

/**
 * Her body at week w with the room's present half height a and half width b (they change a little in a tightening; the room's centre does not).
 * Returns the lines of her back and front (functions of y and polylines), the womb's place, the tape along the belly, the navel, the breast, the lower ribs.
 */
export function herBody(w, plan, a, b) {
  const L = plan.at(w), pr = HER_PR(w), st = standFn(herAlpha(w));
  const sp = herSpine(w, st), back = herBack(w, sp), base = herBase(w), cxs = curveY(sp.map((s) => [s.c[1], s.c[0]]).reverse());
  const field = herField(L.C, L.th, a, b), fx = herFront(w, field, base);
  const front = [], backPts = [];
  for (let y = -448; y <= 340; y += 8) { front.push([fx(y), y]); backPts.push([back(y), y]); }
  // the tape: from the top of the pubic bone, along the skin, to the skin over the top of the womb (from 16 weeks)
  let tapeLine = null;
  if (w >= 16) {
    const yEnd = field.P[1], pts = [[fx(HER_SYM[1]), HER_SYM[1]]];
    for (let y = HER_SYM[1] - 4; y > yEnd; y -= 4) pts.push([fx(y), y]);
    pts.push([fx(yEnd), yEnd]);
    tapeLine = { pts, mm: arcOf(fx, HER_SYM[1], yEnd) };
  }
  // the navel: a point on the belly line, further up as the skin stretches (ours: the belly line is 178 mm along at the start and 208 at term)
  const navArc = 178 + 30 * sm(16, 40, w);
  let navY = HER_SYM[1], acc = 0, px = fx(navY), py = navY;
  while (acc < navArc && navY > -300) { navY -= 2; const x = fx(navY); acc += Math.hypot(x - px, navY - py); px = x; py = navY; }
  const navel = [fx(navY), navY];
  // the lower ribs: from the spine round her side and down to the front (ours); the costal margin flares a little and lifts as the womb comes up under it
  const ribs = [];
  for (let k = 0; k < 3; k++) {
    const yb = -176 + 28 * k, yF = yb + 168 - 16 * k - 16 * pr, xF = base(yF) - 26 + 14 * pr;
    const p1 = [back(yb + 26) + 30, yb + 26];
    ribs.push([[cxs(yb) - 20, yb], p1, [lerp(p1[0], xF, 0.5), lerp(p1[1], yF, 0.5) + 8], [lerp(p1[0], xF, 0.82), lerp(p1[1], yF, 0.82) + 2], [xF, yF]]);
  }
  // the breast: its underside, a short curve inside the line where the belly passes it
  const breast = [];
  for (let y = -262; y <= -146; y += 8) breast.push([base(y), y]);
  return { w, th: L.th, C: L.C, F: L.F, fd: L.fd, field, fx, bx: back, front, back: backPts, tape: tapeLine, navel, ribs, breast, base, spine: sp };
}
/** the tape's length along the drawn belly, mm (for checks): the same number the plan solved for */
export function herTape(w, plan) { const b = herBody(w, plan, plan.at(w).a0, plan.at(w).b0); return b.tape ? b.tape.mm : null; }
