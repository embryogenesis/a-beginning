// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Where the app's text deliberately differs from the corpus note it was taken from, so that the verify-* tools can still
// check every other character. Each entry: the note's form, the app's form, and why. Only typesetting is corrected here
// (scanning errors, broken quotation marks, our own punctuation style in sentences we wrote); never a word of a speaker.
// The notes themselves are not edited (they record what the sources print).
export const CORRECTIONS = [
  // scanning errors, checked against the books' own text in library/extracted (2026-12-18)
  { note: 'as ifI were', app: 'as if I were', why: 'OCR: missing space (Linn et al., note 40)' },
  { note: 'like ifI get', app: 'like if I get', why: 'OCR: missing space (Linn et al., note 40)' },
  { note: 'experi- ences', app: 'experiences', why: 'OCR: line-break hyphen (note 46)' },
  { note: 'comm.on', app: 'common', why: 'OCR: stray full stop (Winnicott, note 48)' },
  // a running head of the printed page that the extraction places inside a sentence, marked […] in the notes (not words left out)
  { note: 'geblieben, […] wäre', app: 'geblieben, wäre', why: 'running head inside the sentence (Blazy 1994, notes 60 and 46)' },
  { note: 'stayed alive, […] I would', app: 'stayed alive, I would', why: 'the same, in the note’s gloss' },
  // quotation marks broken in the printed English editions themselves; the marks are set right, the words unchanged
  { note: 'she said “I’m tired so I’m going back.', app: 'she said ‘I’m tired so I’m going back.', why: 'Ikegawa 2006 p. 90: inner quotation opened with a double mark, closed with a single' },
  { note: 'always made ’shh, shh.”’', app: 'always made ‘shh, shh.’', why: 'Janus 2001 ch. 7: quotation marks swapped' },
  // sentences we wrote (invented voices): American punctuation inside the closing quotation mark
  { note: '“Cloud Seven”,', app: '“Cloud Seven,”', why: 'our sentence, American style' },
  { note: '“the egg”,', app: '“the egg,”', why: 'our sentence, American style' },
];

/** The note's text as the app should quote it: every correction applied (whitespace in the note may differ: a line break
 *  inside a correction's note form still matches). */
export function corrected(text) {
  for (const c of CORRECTIONS) {
    const re = new RegExp(c.note.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+'), 'g');
    text = text.replace(re, c.app);
  }
  return text;
}
