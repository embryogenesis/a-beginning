// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Seeded random numbers. Same seed, same sequence, on every machine.

/** 32-bit string hash (FNV-1a). */
export function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/**
 * A seeded generator. `r()` gives [0,1). Extras: r.range(a,b), r.int(n),
 * r.pick(array), r.gauss() (about N(0,1)), r.sign().
 * @param {number|string} seed
 */
export function makeRng(seed) {
  const r = rngCore(seed);
  // half-open: range gives [lo, hi), int gives 0..n-1, pick of an empty array gives undefined
  r.range = (lo, hi) => lo + (hi - lo) * r();
  r.int = (n) => Math.floor(r() * n);
  r.pick = (arr) => arr[Math.floor(r() * arr.length)];
  // the sum of 4 uniforms has mean 2 and variance 4/12 = 1/3; sqrt(12 / 4) = 1.7320508 scales it to variance 1
  r.gauss = () => (r() + r() + r() + r() - 2) * 1.7320508;
  r.sign = () => (r() < 0.5 ? -1 : 1);
  return r;
}

/** The bare generator of makeRng (no range/int/pick/gauss/sign): the same sequence for the same seed, for code that only calls r(). */
export function rngCore(seed) {
  let a = (typeof seed === 'string' ? hashStr(seed) : seed >>> 0) || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A generator for a combination of parts, e.g. rngFor(seed, 'egg', boilIndex). */
export function rngFor(...parts) {
  return makeRng(hashStr(parts.join('|')));
}

/** rngFor without the extras: for code that only calls r() (the hand's internals). */
export function rngForCore(...parts) {
  return rngCore(hashStr(parts.join('|')));
}

/** Smooth 0..1 step: lives in geom.js, re-exported here for the importers that always took it from rng.js. */
export { smoothstep } from './geom.js';
