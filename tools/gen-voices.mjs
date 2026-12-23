// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Builds src/data/voices.js from corpus note 40 (regression statements by stage) and corpus note 46 (more voices by
// stage, and voices invented by us). The statements are copied character for character; this script only cuts them out
// of the notes, attaches the moment, the phase and the scene, and writes the data file. The 99 voices of note 40 come
// first, in the note's order, and keep their ids; note 46's entries follow and continue the numbering per chapter. The
// check that every text, gloss and basis occurs in the notes is tools/verify-voices.mjs.
//
// Voices taken from later reading notes (52 Kafkalides; 57, 58 Makichen and Newton; 60 to 66 the IJPPPM full texts, the video
// transcripts, Grof, Adzema/Somé/Graf and the new books) are held in note 46 under their own source ids, in its block format, and
// come through here like the rest; the sources table of note 46 names the reading note of each (verify-voices checks them there).
//
//   node tools/gen-voices.mjs [path-to-note-40 [path-to-note-46]]      writes src/data/voices.js
//
// The notes are outside this folder (the corpus, a sibling of the repository: tools/lib/site.mjs CORPUS_DIR, or $CORPUS_DIR).

import fs from 'node:fs';
import path from 'node:path';
import { corpusNote, requireCorpus } from './lib/site.mjs';
import { corrected } from './lib/corrections.mjs';

const here = import.meta.dirname;
if (process.argv.length < 3) requireCorpus(); // the notes are outside the repository; CORPUS_DIR says where
const NOTE = process.argv[2] ?? corpusNote('40-regression-statements-by-stage.md');
const NOTE46 = process.argv[3] ?? corpusNote('46-more-voices-by-stage-and-invented-voices.md');
const OUT = process.env.VOICES_OUT ? path.resolve(process.env.VOICES_OUT) : path.resolve(here, '../src/data/voices.js'); // VOICES_OUT: write elsewhere, to compare
// Where the note gives a statement no setting (or assigner) of its own, the method of its source, as the note's section
// "How the statements were made" gives it.
const DEFAULT_SETTING = {
  'HB-32': 'Body-psychotherapy regressions (Peschek’s practice, after the method of Emerson and Terry)',
  'HB-34': 'Emerson’s cathartic regression therapy',
  'HB-36': 'Emerson’s cathartic regression therapy',
  'HB-40': 'Prenatal bonding analysis: a pregnant woman in relaxation makes contact with her child, and her own prenatal and birth material arises unasked; the analyst names it',
  'GROF-R': 'A psychedelic (LSD) session',
  'GROF-PF': 'A high-dose psychedelic session',
  'JAN-FP': 'Primal therapy; the patient’s written account',
  'J2:Bolle': 'Psycholytic therapy with classical hallucinogens, sessions three weeks apart, therapist present and silent',
  'J2:Sahlberg': 'Holotropic breathwork in a self-help group and with Grof-trained therapists',
  'J2:Damm': 'Regression group after Janov, combined with analytic individual therapy',
  'J2:Bieback': 'Primal therapy',
};
const DEFAULT_ASSIGNED = {
  'HB-32': 'The session’s topic, chosen beforehand (the stage names are Terry’s)',
  'GROF-R': 'Grof, who assigns his subjects’ accounts to the stages',
  'GROF-PF': 'Grof, who assigns his subjects’ accounts to the stages',
  'J2:Sahlberg': 'The client is taught Grof’s map of the stages before the sessions',
};
// The notes as the app quotes them: the few deliberate typesetting corrections of tools/lib/corrections.mjs applied (the
// same ones tools/verify-voices.mjs applies before it checks).
const lines = corrected(fs.readFileSync(NOTE, 'utf8')).split('\n');

// Our own words around the quotations (moment, who speaks, setting, assigned by, quality) are American English in the app,
// while the notes are British: the spellings below, double quotation marks for our quotes, and a comma or full stop that
// follows a closing quotation mark set inside it. The quotations themselves (text, gloss, basis) and the source lines are
// never touched.
const AMERICAN = [
  ['labour', 'labor'], ['caesarean', 'cesarean'], ['caesareans', 'cesareans'], ['anaesthesia', 'anesthesia'], ['afterwards', 'afterward'],
  ['recognised', 'recognized'], ['recognising', 'recognizing'], ['cancelled', 'canceled'], ['holiday', 'vacation'],
  ['tumour', 'tumor'], ['humour', 'humor'], ['colour', 'color'], ['practised', 'practiced'], ['practising', 'practicing'],
  ['visualisation', 'visualization'], ['summarises', 'summarizes'], ['centre', 'center'], ['labelled', 'labeled'],
];
function american(s) {
  if (s == null) return s;
  for (const [gb, us] of AMERICAN) s = s.replace(new RegExp(`\\b${gb}\\b`, 'g'), us);
  // ‘quoted words’ (ours) -> “quoted words”; an apostrophe (a letter on both sides) is left alone
  s = s.replace(/(^|[\s(:;,])‘([^‘’]*(?:’\p{L}[^‘’]*)*)’(?!\p{L})/gu, '$1“$2”');
  // a comma or full stop after a closing quotation mark goes inside it
  s = s.replace(/”([,.])/g, '$1”').replace(/([^\s(])"([,.])/g, '$1$2"');
  return s;
}
const OURS = ['moment', 'speakerWords', 'setting', 'assignedBy', 'quality'];
const americanise = (v) => { for (const k of OURS) if (typeof v[k] === 'string') v[k] = american(v[k]); return v; };

// ---------------------------------------------------------------- sources (for display)
// id -> short name for `who`, and the citation that opens the `source` line. Years are those the note's table gives;
// where it gives none, none is written.
const HB = 'in the Handbook of Prenatal and Perinatal Psychology (Evertz, Janus, Linder, eds., Springer 2021)';
const SRC = {
  'HB-32': { who: 'Max Peschek, “Psychological Aspects of the First Trimester”, 2021', cite: `Peschek 2021, ${HB}, ch. 32` },
  'HB-30': { who: 'Lutz Rosenberg, “Prenatal Regression in Psychotherapy”, 2021', cite: `Rosenberg 2021, ${HB}, ch. 30` },
  'HB-34': { who: 'William R. Emerson, “Stress, Trauma, and Shock”, 2021', cite: `Emerson 2021, ${HB}, ch. 34` },
  'HB-36': { who: 'William R. Emerson, “Birth Trauma”, 2021', cite: `Emerson 2021, ${HB}, ch. 36` },
  'HB-40': { who: 'Jenő Raffai, “The Impact of Parental Conflict on the Intrauterine Realm”, 2021', cite: `Raffai 2021, ${HB}, ch. 40` },
  'HB-17': { who: 'Rupert Linder, “On the Psychodynamics of Preeclampsia and HELLP Syndrome”, 2021', cite: `Linder 2021, ${HB}, ch. 17` },
  'LE-ROH': { who: 'Linn, Emerson, Linn and Linn, Remembering Our Home, 1999', cite: 'Linn, Emerson, Linn and Linn, Remembering Our Home, Paulist Press 1999' },
  'GROF-R': { who: 'Stanislav Grof, Realms of the Human Unconscious, 1975', cite: 'Grof, Realms of the Human Unconscious, 1975' },
  'GROF-PF': { who: 'Stanislav Grof, Psychology of the Future, 2000', cite: 'Grof, Psychology of the Future, 2000' },
  'JAN-FP': { who: 'Arthur Janov, Frühe Prägungen (German edition of Imprints), 1983', cite: 'Janov, Frühe Prägungen (the German edition of Imprints, 1983; Fischer reprint 2016)' },
  'MS-PS': { who: 'Cherionna Menzam-Sills, The Prenatal Shadow', cite: 'Menzam-Sills, The Prenatal Shadow' },
  'T-UA': { who: 'Karlton Terry, Umbilical Affect, 2010/2015', cite: 'Terry, Umbilical Affect (workshop handout, 2010/2015)' },
  'R-K3': { who: 'Franz Renggli, course script “Schwangerschaft”, 2012', cite: 'Renggli, Kursblock III: Schwangerschaft (course script, revised 2012)' },
  'A-DM': { who: 'Alfred and Bettina Austermann, Das Drama im Mutterleib – Der verlorene Zwilling', cite: 'Austermann and Austermann, Das Drama im Mutterleib – Der verlorene Zwilling' },
  'HID': { who: 'György Hidas and Jenő Raffai, Prenatal Bonding Analysis', cite: 'Hidas and Raffai, Prenatal Bonding Analysis (Routledge)' },
  'IJ-KAF': { who: 'Athanassios Kafkalides, a paper of 1967', cite: 'Kafkalides, a paper of 1967, reprinted in the International Journal of Prenatal and Perinatal Psychology and Medicine 8 (1996) 4, 427–431' },
  'IJ-PET': { who: 'S. Petry, 1994', cite: 'Petry, International Journal of Prenatal and Perinatal Psychology and Medicine 6 (1994) 1, 151–157' },
};
const J2 = {
  Bolle: 'Bolle, in Janus (ed.), Erscheinungsweisen pränatalen und perinatalen Erlebens in den psychotherapeutischen Settings, 1991',
  Bieback: 'Bieback, in Janus (ed.), Erscheinungsweisen pränatalen und perinatalen Erlebens in den psychotherapeutischen Settings, 1991',
  Sahlberg: 'Sahlberg, in Janus (ed.), Erscheinungsweisen pränatalen und perinatalen Erlebens in den psychotherapeutischen Settings, 1991',
  Damm: 'Damm, in Janus (ed.), Erscheinungsweisen pränatalen und perinatalen Erlebens in den psychotherapeutischen Settings, 1991',
};

// ---------------------------------------------------------------- the moments
// Per chapter, one entry per statement in the note's order: [moment, phase, scene]. `moment` is what the viewer reads
// under the voice; `phase` is the key a scene's voiceMoment(env) can return; `scene` is the scene it belongs to.
const CH_SCENE = { 0: 'c0', 1: 's1', 2: 's2', 3: 's3', 4: 's4', 5: 's6', 6: 'c6', 7: 'c7', 8: 'c8', 9: 'c9', 10: 'c10', 11: 'c11', 12: 'c12', 13: 'c13' };
const M = {
  0: [
    ['before conception', 'before'], ['before conception', 'before'], ['before conception', 'before'],
    ['the sperm at rest', 'sperm'], ['the egg and its sisters in the ovary', 'ovary'], ['the egg and its sisters in the ovary', 'ovary'],
  ],
  1: [['the parents’ intercourse', 'intercourse'], ['the parents’ intercourse', 'intercourse'], ['a child’s remark about its conception', 'remark']],
  2: [
    ['the start of the sperm’s way', 'start'], ['the sperm’s way up', 'way'], ['the sperm’s way up', 'way'], ['arriving in the vagina', 'start'],
    ['the start of the sperm’s way', 'start'], ['the sperm’s way up', 'way'], ['the egg ahead', 'waiting'],
  ],
  3: [['leaving the ovary', 'leaving'], ['the fight to be the chosen one', 'leaving'], ['ovulation and the stay in the tube', 'tube'], ['dream images of ovulation and the tube', 'tube']],
  4: [['meeting the egg', 'meeting', 's4'], ['meeting the egg, from the egg’s side', 'meeting', 's4'], ['conception', 'joining', 's5'], ['conception, from the egg’s side', 'joining', 's5']],
  5: [['the joining', 'joining'], ['the joining', 'joining'], ['the joining', 'joining'], ['the joining', 'joining']],
  6: [['down the tube', 'tube'], ['the long pause at sixteen cells', 'pause'], ['the long pause at sixteen cells', 'pause']],
  7: [['implantation', 'implanting'], ['the lining as it is met', 'wall'], ['implantation', 'implanting'], ['implantation, in dream images', 'implanting']],
  8: [['the first form', 'form']],
  9: [['when the pregnancy is found out', 'discovery'], ['when the pregnancy is found out', 'discovery'], ['when the pregnancy is found out', 'discovery'], ['when the pregnancy is found out', 'discovery']],
  10: [['an attempt to end the pregnancy, as one woman relived it', 'attempt'], ['an attempt to end the pregnancy, as one woman relived it', 'attempt']],
  11: [
    ...Array(7).fill(['floating', 'floating']),
    ...Array(4).fill(['the cord and the placenta', 'cord']),
    ...Array(4).fill(['a twin', 'twin']),
    ...Array(5).fill(['the mother’s states', 'mother']),
    ...Array(2).fill(['crowding', 'crowding']),
  ],
  12: [
    ...Array(2).fill(['the onset of labour', 'onset']),
    ...Array(4).fill(['the closed cervix', 'opening']),
    ...Array(6).fill(['through the canal', 'canal']),
    ...Array(4).fill(['the way out', 'emergence']),
    ...Array(5).fill(['caesarean', 'interventions']),
    ...Array(3).fill(['forceps and manual extraction', 'interventions']),
    ...Array(2).fill(['anaesthesia', 'interventions']),
    ...Array(2).fill(['induction', 'interventions']),
  ],
  13: [
    ['the cord', 'cord'], ['separation, or being held', 'held'], ['separation, or being held', 'held'], ['separation, or being held', 'held'],
    ['the first breath', 'breath'], ['the first breath', 'breath'], ['an imagined birth, not offered as a memory', 'breath'],
  ],
};

// ---------------------------------------------------------------- reading the note
const clean = (s) => s.replace(/\s*\(type [a-d]\)/g, '').replace(/\*\*/g, '').replace(/`[^`]*`/g, '').replace(/\s+/g, ' ').replace(/\s+([,;.)])/g, '$1').replace(/\(\s*\)/g, '').trim();
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const stripParens = (s) => { let out = '', d = 0; for (const ch of s) { if (ch === '(') d++; else if (ch === ')') { if (d) d--; } else if (!d) out += ch; } return out; };
const curly = (s) => s.replace(/"([^"]*)"/g, '“$1”');

const raw = [];
let chapter = null;
for (let i = 0; i < lines.length; i++) {
  const m = /^## (\d+) /.exec(lines[i]);
  if (m) { chapter = Number(m[1]); continue; }
  if (/^## /.test(lines[i])) { if (chapter != null && !/^## \d+ /.test(lines[i])) chapter = null; continue; }
  if (chapter == null || !lines[i].startsWith('> ')) continue;
  let j = i + 1;
  while (lines[j] === '') j++;
  let gloss = null;
  if (lines[j].startsWith('gloss: ')) { gloss = lines[j].slice(7); j++; }
  if (!lines[j].startsWith('— ')) throw new Error(`line ${i + 1}: no locator`);
  const loc = lines[j].slice(2); j++;
  let spk = '';
  while (j < lines.length && lines[j] !== '' && !lines[j].startsWith('>') && !lines[j].startsWith('#')) { spk += (spk ? ' ' : '') + lines[j]; j++; }
  if (!spk.startsWith('speaker: ')) throw new Error(`line ${i + 1}: no speaker line`);
  raw.push({ chapter, line: i + 1, text: lines[i].slice(2), gloss, loc, spk });
}

// speaker line: "speaker: a (note) · setting: … · assigned by: … · quality (mine): …"
function parseSpeaker(spk) {
  const parts = spk.split(' · ');
  const out = { code: '', note: '', setting: null, assigned: null, quality: null };
  for (const p of parts) {
    let m;
    if ((m = /^speaker: (.*)$/.exec(p))) {
      const body = m[1];
      const mm = /^([a-d](?:\/[a-d])?(?: within [a-d])?)\b(.*)$/.exec(body);
      out.code = mm[1];
      out.note = mm[2].replace(/^,?\s*/, '');
    } else if ((m = /^setting: (.*)$/.exec(p))) out.setting = m[1];
    else if ((m = /^assigned (?:to the stage )?by: (.*)$/.exec(p))) out.assigned = m[1];
    else if ((m = /^quality \(mine\): (.*)$/.exec(p))) out.quality = m[1];
    else if (out.assigned != null && !/^quality/.test(p)) out.assigned += ' · ' + p;
    else if (out.setting != null && !/^quality/.test(p)) out.setting += ' · ' + p;
  }
  return out;
}

const SPEAKER = { a: 'client', 'a/c': 'second-hand', 'a within b': 'client', b: 'paraphrase', c: 'author-self' };
const WORDS = {
  client: 'a client, in regression',
  'author-self': 'the therapist, of his or her own regression',
  paraphrase: 'a therapist, retelling what clients say',
  'second-hand': 'a small child’s words, as an adult reported them',
};

// Plain words for who speaks, where "a client, in regression" would say too much or too little. Everything else gets the
// default of its speaker kind. (The note's own description of the person goes into `setting`.)
const WORDS_FOR = {
  'voice.2.6': 'a psychiatrist, in an LSD training session',
  'voice.5.1': 'a psychiatrist, in an LSD training session',
  'voice.5.2': 'a mother, after sessions of bonding analysis',
  'voice.5.3': 'the therapist, of her own regression',
  'voice.6.2': 'a physician, of his own regression, told second-hand',
  'voice.8.1': 'a psychiatrist, in an LSD training session',
  'voice.9.4': 'a patient, describing her life in therapy, not in regression',
  'voice.10.1': 'a woman, in a regression session',
  'voice.10.2': 'the same woman, in the same regression session',
  'voice.11.1': 'a participant, in a guided imagination',
  'voice.11.2': 'a participant, in a guided imagination',
  'voice.11.3': 'a man, in an LSD session',
  'voice.11.4': 'a psychiatrist, in an LSD training session',
  'voice.11.5': 'the therapist, of his own regression',
  'voice.11.6': 'a patient, telling a dream in therapy',
  'voice.11.9': 'a pregnant woman, in bonding analysis',
  'voice.11.10': 'a student, in a workshop',
  'voice.11.11': 'a student, in a workshop',
  'voice.11.12': 'a woman, in a warm-water session',
  'voice.11.13': 'a woman, writing to the authors about a reverie she brought on herself',
  'voice.11.14': 'a patient, in a regression group',
  'voice.11.15': 'a woman, in primal therapy',
  'voice.11.16': 'the therapist, of his own regression',
  'voice.11.19': 'a patient, in primal therapy, in writing',
  'voice.11.20': 'the therapist, of his own regression',
  'voice.12.1': 'a patient, in primal therapy, in writing',
  'voice.12.2': 'the therapist, of her own regression',
  'voice.12.3': 'a subject, in a high-dose psychedelic session',
  'voice.12.4': 'a subject, in a high-dose psychedelic session',
  'voice.12.5': 'the therapist, of his own regression',
  'voice.12.6': 'a patient, in psycholytic therapy, in writing',
  'voice.12.7': 'a subject, in a high-dose psychedelic session',
  'voice.12.8': 'a subject, in a high-dose psychedelic session',
  'voice.12.9': 'a patient, in primal therapy, in writing',
  'voice.12.10': 'the therapist, of his own regression',
  'voice.12.11': 'a patient, in psycholytic therapy, in writing',
  'voice.12.13': 'a subject, in a high-dose psychedelic session',
  'voice.12.14': 'a patient, in psycholytic therapy, in writing',
  'voice.12.15': 'a patient, in primal therapy, in writing',
  'voice.12.16': 'a patient, in primal therapy, in writing',
  'voice.12.17': 'a pregnant woman, in bonding analysis',
  'voice.12.18': 'a patient, in primal therapy, in writing',
  'voice.12.19': 'a man, in primal therapy',
  'voice.12.22': 'the therapist, of her own regression',
  'voice.12.23': 'a patient, in primal therapy, in writing',
  'voice.12.25': 'a patient, in primal therapy, in writing',
  'voice.12.26': 'the therapist, of his own regression',
  'voice.13.1': 'a pregnant woman, in bonding analysis',
  'voice.13.2': 'a pregnant woman, in bonding analysis',
  'voice.13.3': 'a patient, in primal therapy, in writing',
  'voice.13.4': 'a patient, in primal therapy, in writing',
  'voice.13.6': 'a patient, in primal therapy, in writing',
  'voice.13.7': 'the therapist, of her own regression, imagined as a corrective birth',
};
const byChapter = {};
const voices = [];
let lastBySrc = {};
for (const r of raw) {
  const n = (byChapter[r.chapter] = (byChapter[r.chapter] ?? 0) + 1);
  const mo = M[r.chapter]?.[n - 1];
  if (!mo) throw new Error(`no moment for chapter ${r.chapter} statement ${n}`);
  const sp = parseSpeaker(r.spk);
  const src = /^([A-Z0-9-]+)/.exec(r.loc)[1];
  const prev = lastBySrc[src];
  // the text, without the note's own trailing marker "(client)"
  let text = r.text.replace(/ \(client\)$/, '');
  let speaker = SPEAKER[sp.code];
  if (!speaker) throw new Error(`unknown speaker code "${sp.code}" at line ${r.line}`);
  const notRegression = /not a regression|not in regression/.test(sp.code + ' ' + sp.note + ' ' + r.spk.split(' · ')[0]);
  const vid = `voice.${r.chapter}.${n}`;
  let speakerWords = WORDS[speaker];
  if (notRegression) speakerWords = r.chapter === 1 ? 'a two-year-old, in a family conversation, not in regression' : 'a patient describing her life in therapy, not in regression';
  if (speaker === 'client' && sp.code === 'a within b') speakerWords = 'a client, in regression, as the author reports it';
  if (WORDS_FOR[vid]) speakerWords = WORDS_FOR[vid];

  // setting and who assigned it; "as above" and a missing setting take the previous statement of the same source
  // (only within one chapter, and never from a statement that is not a regression)
  const sameAs = /^same\b/.test(clean(stripParens(r.loc.replace(/^[A-Z0-9-]+,?\s*/, ''))));
  const usable = prev && prev.chapter === r.chapter && !prev.notRegression;
  const inherit = (v, key) => ((v == null && sameAs) || (v != null && /^as above/.test(v))) ? (usable ? prev[key] : null) : v;
  const j2key = src === 'J2' ? 'J2:' + Object.keys(J2).find((k) => r.loc.includes(k)) : src;
  const settingRes = inherit(sp.setting, '_setting');
  const assignedRes = inherit(sp.assigned, '_assigned');
  // the source's method is added only where the speaker's own description does not already say it
  const wordsOf = (t) => new Set((t ?? '').toLowerCase().match(/[a-z]{6,}/g) ?? []);
  const noteWords = wordsOf(sp.note);
  let def = DEFAULT_SETTING[j2key] ?? null;
  if (def && settingRes == null && [...wordsOf(def)].some((w) => noteWords.has(w))) def = null;
  let setting = settingRes ?? def;
  let assigned = assignedRes ?? DEFAULT_ASSIGNED[j2key] ?? null;
  const note = sp.note ? clean(sp.note.replace(/^\((.*)\)$/, '$1').replace(/^, but (not a regression)\b/, '$1')).replace(/^: /, '') : '';
  let settingOut = [note && !/^not a regression|^not in regression/.test(note) ? cap(clean(curly(note))) : null, setting ? cap(clean(curly(setting))) : null].filter(Boolean).join('. ');
  if (settingOut && !/[.!?”)]$/.test(settingOut)) settingOut += '.';
  // locator: after the source id; "same section / same passage / same account" take the previous locator of the source
  let loc = r.loc.replace(/^[A-Z0-9-]+,?\s*/, '');
  let who = SRC[src]?.who;
  let cite = SRC[src]?.cite;
  if (src === 'J2') {
    const a = Object.keys(J2).find((k) => r.loc.includes(k));
    who = `${a}, in Janus (ed.), 1991`;
    cite = J2[a];
  }
  if (!cite) throw new Error(`unknown source ${src}`);
  let place = clean(curly(stripParens(loc)));
  if (/^same\b/.test(place) && prev) place = prev._place;
  else if (/^same\b/.test(place)) place = '';
  place = place.replace(/^[,\s]+|[,\s]+$/g, '').replace(/, same.*$/, '').replace(/^ch\. /, 'ch. ');
  if (src === 'J2') place = place.replace(new RegExp('\\b' + (who.split(',')[0]) + ',\\s*'), '');
  if (src === 'IJ-PET') place = place.replace(/^p\. 2( of the extraction)?,\s*/, 'p. 151 f., ');
  const source = `${cite}${place ? ', ' + place : ''}; corpus note 40`;

  const v = {
    id: `voice.${r.chapter}.${n}`,
    chapter: r.chapter,
    scenes: [mo[2] ?? CH_SCENE[r.chapter]],
    moment: mo[0],
    phase: mo[1],
    text,
    lang: r.gloss ? 'de' : 'en',
    ...(r.gloss ? { gloss: r.gloss.replace(/ \((The omitted sentence:|from the sperm).*$/, '') } : {}),
    speaker,
    speakerWords,
    ...(notRegression ? { notRegression: true } : {}),
    setting: settingOut || null,
    assignedBy: assigned ? cap(clean(curly(assigned))).replace(/\.$/, '') : null,
    quality: sp.quality ? clean(sp.quality) : null,
    who,
    source,
  };
  voices.push(americanise(v));
  lastBySrc[src] = { chapter: r.chapter, _setting: settingRes, _assigned: assignedRes, _place: place, notRegression };
}

// ---------------------------------------------------------------- note 46: more voices, and voices invented by us
// Moments, phases and scenes of note 46's entries, in the note's order per chapter: [moment, phase, scene, the first 24 characters of
// the entry's text (a guard: the table and the note must agree)]. Phases are those a scene's voiceMoment can return where it has one
// (s2 start | way | waiting, c7 wall | implanting, c11 floating | cord | crowding, c12 onset | opening | canal | emergence, c13 breath |
// cord | held); elsewhere they only group, as those of note 40 do.
const M46 = {
  0: [
    ["choosing, or not choosing, the family", "before", "c0", "I know for myself, there"],
    ["choosing hardship before birth", "before", "c0", "Yes, I choose to have th"],
    ["choosing the parents, and waiting", "before", "c0", "I chose my Mommy and Dad"],
    ["watching the mother from the sky, going first", "before", "c0", "were both watching you f"],
    ["playing on the clouds, then called down", "before", "c0", "Before I was born, I was"],
    ["choosing the mother, a friend turns back", "before", "c0", "I was watching my mother"],
    ["choosing a lonely mother", "before", "c0", "She looked lonely, so I "],
    ["being asked what kind of child to be", "before", "c0", "I was asked, “Do you wan"],
    ["being delivered to the mother’s womb", "before", "c0", "Before long I knew I wou"],
    ["forgetting where one comes from", "before", "c0", "“Tell me about God. I’m "],
    ["never having asked to be born", "before", "c0", "Why was I born when I ne"],
    ["cloud seven before conception", "before", "c0", "I was on “Cloud Seven,” "],
    ["cloud seven before conception", "before", "c0", "The whole time it is fun"],
    ["deciding for life", "before", "c0", "„So könnte ich ins Leben"],
    ["a voice says it is time", "before", "c0", "A soft voice comes into "],
    ["excited to live again", "before", "c0", "I'm excited about it. I "],
    ["uneasy, but not alone", "before", "c0", "I ... am a little appreh"],
    ["a life seen, not yet his own", "before", "c0", "I saw the people ... the"],
    ["curious about being alive again", "before", "c0", "Most of the time it's in"],
    ["a silver pendant to remember", "before", "c0", "A silver pendant ... I w"],
    ["a laugh to know again", "before", "c0", "When we meet, her laugh "],
    ["gathering for the big jump", "before", "c0", "I'm ... just ... gatheri"],
    ["saying goodbye, drifting alone", "before", "c0", "I say goodbye to everyon"],
    ["slanting away through whiteness", "before", "c0", "Away ... slanting away ."],
    ["down a dark tube into warmth", "before", "c0", "Everything is blurred .."],
    ["a family feels someone is missing", "before", "c0", "We already have two chil"],
    ["this time nobody feels present", "before", "c0", "With my other kids I cou"],
    ["the presence she felt is not there", "before", "c0", "I could feel the baby’s "],
    ["waiting for an adopted child", "before", "c0", "I know we’re on the list"],
    ["a father cannot wait", "before", "c0", "We’ve only been trying f"],
    ["asked to wait before conceiving", "before", "c0", "One night while we were "],
    ["a girl says she knew a grandmother she never met", "before", "c0", "She always talks about h"],
    ["the mother, as an egg inside her own mother", "before", "c0", "Sie ist in ihrer Mutter,"],
    ["born after a brother was lost", "before", "c0", "Wäre er am Leben geblieb"],
  ],
  1: [
    ["the mother’s reason for conceiving", "intercourse", "s1", "I had the keen sense tha"],
    ["being conceived by a drunken father", "intercourse", "s1", "Ich bin sicher von einem"],
    ["doubts about becoming a mother", "intercourse", "s1", "I haven’t told anyone, b"],
    ["a family’s unspoken wish for a grandchild", "intercourse", "s1", "I know my mom wants me t"],
    ["afraid of becoming like her mother", "intercourse", "s1", "I am afraid of being lik"],
    ["wanting family near for the birth", "intercourse", "s1", "I really don’t want to h"],
  ],
  2: [
    ["the sperm sets off", "start", "s2", "I had the feeling of bei"],
    ["recognising oneself as a sperm", "way", "s2", "After some time I was ab"],
    ["the sperm race", "way", "s2", "I was swimming against a"],
    ["racing toward the egg", "way", "s2", "I’ve gotta get there fas"],
    ["tired, nearly giving up on the way", "way", "s2", "The sperm was weak and e"],
  ],
  3: [
    ["the egg rolling down the tube", "tube", "s3", "I am having fun, rolling"],
    ["the perfect round", "leaving", "s3", "It’s so right … I can’t "],
  ],
  4: [
    ["meeting the egg, as sperm and as egg", "meeting", "s4", "Als Samenzelle bin ich v"],
    ["swimmers around the egg", "meeting", "s4", "Suddenly little swimmers"],
    ["the egg opens its arms", "meeting", "s4", "I experienced the egg op"],
    ["two eggs, which way", "meeting", "s4", "Oh-oh, there’s two of th"],
    ["the egg, and a mother who finds it hard to accept", "meeting", "s4", "In the reconstruction of"],
  ],
  5: [
    ["the race ends in fusion", "joining", "s6", "The excitement of this r"],
    ["the crash into the egg", "joining", "s6", "But I just keep going an"],
    ["arriving unasked", "joining", "s6", "Ob Ihr wollt oder nicht,"],
    ["the sperm’s side of conception", "joining", "s6", "Auf der väterlichen Seit"],
    ["flying into life with joy", "joining", "s6", "when I experienced my co"],
    ["dropping through", "joining", "s6", "I am a ball of light, dr"],
    ["a painted conception", "joining", "s6", "I painted my conception "],
    ["a conception in violence, and love beside it", "joining", "s6", "Against the horror of my"],
    ["feeling a child is there", "joining", "s6", "I could really feel the "],
    ["a dream the night conception was near", "joining", "s6", "One night after we did t"],
  ],
  6: [
    ["the first cells", "tube", "c6", "In a condensed and accel"],
    ["hesitating in the tube", "pause", "c6", "I experience the fertili"],
    ["multiplying", "tube", "c6", "I begin to multiply, fee"],
    ["dividing", "tube", "c6", "I head right towards it "],
    ["frozen embryos as siblings", "tube", "c6", "Ich habe fünf Brüder und"],
    ["a sphere with no front or back", "tube", "c6", "I do not feel myself to "],
    ["the eggs taken out, days in the dish", "tube", "c6", "wie wenn ein Angehöriger"],
  ],
  7: [
    ["the lining, a grave", "wall", "c7", "I went along this trail "],
    ["implanting, fed in a great-grandmother’s lap", "implanting", "c7", "I felt like I I was nest"],
    ["implanting in a tight space", "implanting", "c7", "especially my head felt "],
    ["implanting, a bargain with the mother", "implanting", "c7", "I'll be small and go in "],
    ["implantation, felt safe", "implanting", "c7", "When I had a profound ex"],
    ["implantation, a soap bubble and putti", "implanting", "c7", "I sit in a soap bubble. "],
    ["implantation, a golf ball in Ireland", "implanting", "c7", "My egg journey: a golf b"],
    ["implantation, a flower meadow", "implanting", "c7", "The funnel and the stake"],
    ["implantation, pressing for space", "implanting", "c7", "Ich will da heraus, ich "],
    ["implantation, smothered", "implanting", "c7", "But when I hit implantat"],
    ["implantation, clinging to the wall, a twin lost", "implanting", "c7", "Panic, fear. My twin bro"],
    ["implantation, scorched ground, then roots", "implanting", "c7", "Had problems getting anc"],
    ["a twin lost, a boy’s thanks", "implanting", "c7", "Thank you for keeping me"],
  ],
  8: [
    ["tissues and organs forming", "form", "c8", "There were numerous task"],
    ["first light and sound", "form", "c8", "Als ich erst drei oder v"],
    ["pressure in the fluid", "form", "c8", "Die Druckveränderungen d"],
    ["the stages of one’s own life, looked at later", "form", "c8", "When I look at embryolog"],
    ["a little worm, weightless in a cave", "form", "c8", "Ich war ein kleiner Wurm,"],
  ],
  9: [
    ["being unwanted from the beginning", "discovery", "c9", "From the beginning of my"],
    ["the mother’s anger at the news", "discovery", "c9", "du warst wütend!"],
    ["arriving sooner than planned", "discovery", "c9", "I had a feeling, though "],
    ["a mother undecided whether to keep the child", "discovery", "c9", "Meine Mama war unentschi"],
    ["feeling the mother not want her", "discovery", "c9", "Oh, ich kann das so deut"],
    ["seeing that the mother wanted to end the pregnancy", "attempt", "c9", "Ich verletzte mich nicht"],
    ["the mother wanting to end the pregnancy", "attempt", "c9", "As I saw my mother pregn"],
    ["the mother’s rejection felt as an attempt to kill", "attempt", "c9", "As a fetus in the womb, "],
    ["feeling unwanted in the womb", "discovery", "c9", "I’m in my mother’s womb."],
    ["a mother who would rather have had a tumour", "discovery", "c9", "My mother would have pre"],
    ["surviving a termination", "attempt", "c9", "Der Gedanke ist so schre"],
    ["fleeing into the corner of the womb", "attempt", "c9", "In my painting I flee in"],
    ["a fire-breathing dragon at the cervix", "attempt", "c9", "I am a fetus, attacked b"],
    ["the mother tried to end the pregnancy, learned later", "attempt", "c9", "during her entire pregna"],
    ["learning that the mother tried to end the pregnancy", "attempt", "c9", "I was still, at the age "],
    ["compassion for a mother who did not want the child", "discovery", "c9", "I was hearing my mother’"],
    ["saying “my beloved mother” after the pregnancy was nearly ended", "attempt", "c9", "Since then, I can tender"],
    ["finding out she is pregnant at eighteen", "discovery", "c9", "When I found out that I "],
    ["giving a baby up at nineteen", "discovery", "c9", "My mother left me with m"],
    ["ending a pregnancy at nineteen", "attempt", "c9", "I had an abortion when I"],
    ["ending a pregnancy for her health", "attempt", "c9", "I can’t apologize for th"],
  ],
  10: [
    ["fear in the toes, an attempt to end the pregnancy", "attempt", "c10", "Meine eingewachsenen Näg"],
    ["already hands, tiny, see-through", "body", "c10", "Heute war das nicht mehr"],
    ["a big head, a tiny body", "body", "c10", "ein großer Kopf, ein win"],
  ],
  11: [
    ["dark, warm, floating", "floating", "c11", "It was dark. Warm. Float"],
    ["wanting to stay in the dark warmth", "floating", "c11", "It was dark and warm ins"],
    ["dancing in the womb", "floating", "c11", "I was dancing in your tu"],
    ["the sound of the mother’s blood", "floating", "c11", "When I was in your tummy"],
    ["growing in the egg", "floating", "c11", "He said, “An egg gets tu"],
    ["a good womb, floating", "floating", "c11", "Then the experience deep"],
    ["the colour and warmth of the womb", "floating", "c11", "The intrauterine paradis"],
    ["in the womb, in green water", "floating", "c11", "I was in complete darkne"],
    ["a red satin field", "floating", "c11", "I saw a large, red field"],
    ["seeing out through the belly button", "floating", "c11", "I know this place, ‘caus"],
    ["seeing the sunset from inside", "floating", "c11", "When I was in your tummy"],
    ["the cord, as a snake", "cord", "c11", "There was a snake in the"],
    ["not enough food in the womb", "cord", "c11", "an experience of not rec"],
    ["a twin, while the parents fight", "twin", "c11", "They fought and fought, "],
    ["a twin lost, being left alone", "twin", "c11", "It was a terrible pain t"],
    ["the child who took on caring for the mother", "mother", "c11", "my experience in the wom"],
    ["held like a baby", "mother", "c11", "My grief, anger and desp"],
    ["staying still for the mother", "mother", "c11", "Because you said ‘It hur"],
    ["the needle at ten weeks", "mother", "c11", "Why did you do that? A n"],
    ["a car stops hard, the baby is flung around", "mother", "c11", "I hear a car engine. The"],
    ["the heat that would not stop", "mother", "c11", "It is getting hotter. I "],
    ["floating toward a light in the mother’s crisis", "mother", "c11", "I float. I can’t feel my"],
    ["in the womb, crying for the mother", "mother", "c11", "When I returned to my ut"],
    ["a voice from the future in the womb", "mother", "c11", "I heard my thoughts from"],
    ["the mother’s heartbreak while carrying", "mother", "c11", "I also felt the emotions"],
    ["hands around her own neck", "mother", "c11", "Oh my God, I put my hand"],
    ["nausea in the womb", "mother", "c11", "Ich habe mich als Ungebo"],
    ["exposed in the womb with no way out", "mother", "c11", "Ich war als Ungeborenes "],
    ["quiet in the womb, then a jolt", "crowding", "c11", "ein Gefühl, als seien al"],
    ["the mother’s body closing in", "crowding", "c11", "Der Leib meiner Mutter k"],
    ["tight in the amniotic sac", "crowding", "c11", "Es ist wie in der Frucht"],
    ["huddling still in the womb", "crowding", "c11", "My mother did not want m"],
    ["the mother’s breathing, the only breathing", "mother", "c11", "I can hear breathing, he"],
    ["a hungry mother", "mother", "c11", "She wants to kill me. Sh"],
    ["inside my mother; I am a baby", "floating", "c11", "I'm aware of being insid"],
    ["getting used to each other as partners", "floating", "c11", "Once I attach to a child"],
    ["as if the baby was waiting", "floating", "c11", "She recognizes me as a f"],
    ["watching the parents’ quarrels", "mother", "c11", "I watch the parents. The"],
    ["the warmth of love, sometimes stress", "mother", "c11", "I like the warm comforta"],
    ["listening to my father’s records", "mother", "c11", "I'm listening to my fath"],
    ["the father wants a boy", "mother", "c11", "He thinks he wants a boy"],
    ["after two miscarriages in a year", "mother", "c11", "Maybe it’s a sign … No o"],
    ["dreaming of the baby’s name", "mother", "c11", "I just feel like the bab"],
    ["talking to the baby, being comforted", "mother", "c11", "I feel kind of guilty be"],
    ["a feeling that the baby wants her attention", "mother", "c11", "It’s just a feeling … I’"],
    ["the placenta, felt from inside", "cord", "c11", "I was aware of the place"],
    ["music heard before birth", "mother", "c11", "this may sound strange, b"],
  ],
  12: [
    ["a calm start, then pressure", "onset", "c12", "I experienced at first a"],
    ["the waters break", "onset", "c12", "When I was born, I peed "],
    ["not wanting to leave", "onset", "c12", "I was born two weeks lat"],
    ["in the dark, pushing, wanting out", "onset", "c12", "Ich bin im Mutterschoß. "],
    ["wanting out and not being able to", "opening", "c12", "Ich spüre, ich will raus"],
    ["stuck, head first, upside down", "canal", "c12", "Ich stecke in einem ganz"],
    ["saying no to the passage", "canal", "c12", "Sie haben nicht das Rech"],
    ["pressed through a crack in the rock", "canal", "c12", "I was pressed with incre"],
    ["the cord around the throat", "canal", "c12", "the umbilical cord had w"],
    ["the whole birth, with the breath failing", "canal", "c12", "Ich durchlebte plötzlich"],
    ["labour pressure in a dream", "canal", "c12", "Ich stehe vor einem Bahn"],
    ["being angry in the birth", "canal", "c12", "I was angry. I was hurti"],
    ["head out, shoulders stuck", "canal", "c12", "my head was out, my shou"],
    ["stuck in a narrow place", "canal", "c12", "My head was stuck somewh"],
    ["falling into a narrow black hole", "canal", "c12", "It was dark and my heart"],
    ["coming out head first through doors", "canal", "c12", "I came out with my head "],
    ["tearing, caught during the birth", "canal", "c12", "he shouted, “Something t"],
    ["stuck in the tunnel, at play", "canal", "c12", "“I'm stuck.” … And he sa"],
    ["stuck in the rocket, the cord", "canal", "c12", "“The astronaut was glued"],
    ["the guilt of a big baby", "canal", "c12", "I almost killed her, but"],
    ["the tunnel, then clear light", "emergence", "c12", "Then the battle suddenly"],
    ["swimming under water, something around the head", "emergence", "c12", "I was swimming under wat"],
    ["out of the dark into the light", "emergence", "c12", "It hurts, I am suffocati"],
    ["getting out and being born", "emergence", "c12", "Ich konnte atmen; ich ko"],
    ["the doctor beckons", "emergence", "c12", "The Doctor motioned me t"],
    ["coming out, free", "interventions", "c12", "Each time he moved out o"],
    ["caesarean: scissors and a slap", "interventions", "c12", "When I was in Mommy’s tu"],
    ["pulled out against his wish, caesarean", "interventions", "c12", "I’m being pulled, jerked"],
    ["the head pulled in a caesarean", "interventions", "c12", "bury his head in Karen’s"],
    ["not wanting to come out, forceps and caesarean", "interventions", "c12", "“The blood wanted to sta"],
    ["refusing to be turned before birth", "interventions", "c12", "Als Otto dies hörte, fin"],
    ["drugs and forceps, a fight", "interventions", "c12", "I was really overwhelmed"],
    ["the last quiet before the first breath", "onset", "c12", "I'm busy planning for th"],
    ["wanting a natural birth, induction ahead", "onset", "c12", "I want to have a natural"],
    ["in labour, afraid, finding she can", "opening", "c12", "During labor I would sud"],
    ["exhausted from pushing, then together", "emergence", "c12", "I was so exhausted from "],
    ["a father at the hospital door", "opening", "c12", "We are at the hospital …"],
    ["narrower, then going home", "emergence", "c12", "es wird immer enger - wi"],
    ["a mother stays with her child in labor", "canal", "c12", "du bist verzweifelt und "],
  ],
  13: [
    ["the shock of being struck", "breath", "c13", "I dreamed that I was a l"],
    ["born dead, a first whimper", "breath", "c13", "I was born dead. I did n"],
    ["first sight, the trough", "breath", "c13", "The first thing I ever s"],
    ["bright and cold, the mother’s face", "breath", "c13", "My head hurt when I was "],
    ["blinding light and many people", "breath", "c13", "When I came out of Mommy"],
    ["something stuck in the throat", "breath", "c13", "I pooped in Mommy’s tumm"],
    ["out of the womb into blinding light", "breath", "c13", "I came out of the womb i"],
    ["screaming after birth what could not be screamed before", "breath", "c13", "Ich konnte damals nicht "],
    ["joy of being alive", "breath", "c13", "Die Freude war überwälti"],
    ["umbilical shock", "cord", "c13", "When she made contact wi"],
    ["first cries, then being held", "held", "c13", "die ersten kläglichen La"],
    ["a hand laid on, and the gift of life", "held", "c13", "and in a flash I felt ve"],
    ["left alone after birth, wanting to be held", "held", "c13", "After the difficult jour"],
    ["finally held by the mother", "held", "c13", "After a very long time, "],
    ["welcomed as a newborn", "held", "c13", "I, a newborn baby boy, a"],
    ["held, womb and newborn together", "held", "c13", "I am again a newborn bab"],
    ["outside, cold, not welcomed", "held", "c13", "Jetzt bin ich draußen. I"],
    ["pushed out, and nobody caring", "held", "c13", "I was pushed out of the "],
    ["a cold room, set aside", "held", "c13", "I'm in a room and it fee"],
    ["shunted aside while the mother was cared for", "held", "c13", "Very old feelings came u"],
    ["taken to one side while the mother is cared for", "held", "c13", "I could feel my mother w"],
    ["the incubator, no touch", "held", "c13", "the sense of anxiety, of"],
    ["the incubator too hot", "held", "c13", "I was thrown into an inc"],
    ["separated from the mother for ten days", "held", "c13", "I was separated from my "],
    ["separated in an incubator", "held", "c13", "After birth I was separa"],
    ["scared, not wanting to leave the mother", "held", "c13", "he said, “I was scared! "],
    ["wanting back inside", "held", "c13", "“I just want to stay on "],
    ["a blow at the navel, linked by the author to a cord cut too early", "cord", "c13", "Das war wie ein Schlag h"],
    ["born alive after four siblings died in the womb", "breath", "c13", "Ich bin nicht, wie vier m"],
    ["comfort that fades; locked inside", "held", "c13", "It does have parts of th"],
    ["daydreams and imaginary friends", "held", "c13", "we daydream ... the way "],
    ["the incubator: fear, then strength", "held", "c13", "I’m terribly lonely and "],
    ["a mother’s voice for the incubator", "held", "c13", "I felt useful having lef"],
    ["a mother’s love, there and not felt", "held", "c13", "And I experienced my mom"],
    ["arms that were not hers", "held", "c13", "And I think I'm angry to"],
    ["words at the cutting of the cord", "cord", "c13", "Hold still now, honey ba"],
  ],
};

const lines46 = corrected(fs.readFileSync(NOTE46, 'utf8')).split('\n');
// the sources table: id -> the name shown for the source
const SRC46 = {};
{
  let on = false;
  for (const l of lines46) {
    if (/^## Sources read/.test(l)) { on = true; continue; }
    if (on && /^## /.test(l)) break;
    if (!on || !l.startsWith('| ')) continue;
    const c = l.split(/(?<!\\)\|/).slice(1, -1).map((x) => x.trim().replace(/\\\|/g, '|'));
    if (c[0] === 'id' || /^-+:?$/.test(c[0])) continue;
    SRC46[c[0]] = { who: c[1] };
  }
}
const raw46 = [];
{
  let ch = null;
  for (let i = 0; i < lines46.length; i++) {
    const m = /^## (\d+) /.exec(lines46[i]);
    if (m) { ch = Number(m[1]); continue; }
    if (/^## /.test(lines46[i])) { ch = null; continue; }
    if (ch == null || !lines46[i].startsWith('> ')) continue;
    const b = { chapter: ch, line: i + 1, text: lines46[i].slice(2), gloss: null, invented: false, basis: null, basisLang: null };
    let j = i + 1;
    while (lines46[j] === '') j++;
    for (;;) {
      const l = lines46[j];
      let mm;
      if (l.startsWith('gloss: ')) b.gloss = l.slice(7);
      else if (l === 'kind: invented (ours)') b.invented = true;
      else if ((mm = /^basis(?: \((\w+)\))?: (.*)$/.exec(l))) { b.basis = mm[2]; b.basisLang = mm[1] ?? 'en'; }
      else break;
      j++;
    }
    const loc = /^— ([A-Z0-9-]+): (.*)$/.exec(lines46[j]);
    if (!loc) throw new Error(`note 46 line ${j + 1}: no source line`);
    b.sid = loc[1]; b.source = loc[2]; j++;
    if (!lines46[j].startsWith('speaker: ')) throw new Error(`note 46 line ${j + 1}: no speaker line`);
    for (const p of lines46[j].split(' · ')) {
      let mm;
      if ((mm = /^speaker: ([abcs])( \(not a regression\))?$/.exec(p))) { b.code = mm[1]; b.notRegression = !!mm[2]; }
      else if ((mm = /^in plain words: (.*)$/.exec(p))) b.words = mm[1];
      else if ((mm = /^setting: (.*)$/.exec(p))) b.setting = mm[1];
      else if ((mm = /^assigned by: (.*)$/.exec(p))) b.assigned = mm[1];
      else if ((mm = /^quality \(mine\): (.*)$/.exec(p))) b.quality = mm[1];
      else throw new Error(`note 46 line ${j + 1}: unknown speaker field "${p.slice(0, 30)}"`);
    }
    if (b.invented && !/^warrant: .*invented-after-narration/.test(lines46[j + 1] ?? '')) throw new Error(`note 46 line ${j + 1}: an invented entry without its warrant line`);
    if (b.invented && !b.basis) throw new Error(`note 46 line ${i + 1}: invented without a basis`);
    raw46.push(b);
  }
}
// Sources that note 46 cites by an id its own table does not list, because the reading note they come from defines it (the
// source line says which, e.g. "(note 74)"). The id must stand in that note's "Sources read" table; `who` is the short form
// the card shows, as note 46's "shown as" column would give it.
const SRC46_ELSEWHERE = {
  LAI76: { note: '74-psychoanalytic-birth-trauma-ejection-reflex-egg-and-sperm.md', who: 'Laing, The Facts of Life, 1976' },
  // note 46's attribution line names FOD49 without "(note 77)"; the card's source line adds the reading note (`cite`)
  FOD49: { note: '77-mott-universal-design-fodor-search-for-the-beloved.md', who: 'Fodor, The Search for the Beloved, 1949', cite: 77 },
};
for (const [id, e] of Object.entries(SRC46_ELSEWHERE)) {
  if (SRC46[id]) continue;
  const t = fs.readFileSync(corpusNote(e.note), 'utf8');
  if (!new RegExp(`^\\| ${id} \\|`, 'm').test(t)) throw new Error(`source ${id}: not in the sources table of ${e.note}`);
  SRC46[id] = { who: e.who, cite: e.cite };
}
// The guard on the table's first characters: compared after case, punctuation, spacing and the articles are dropped, so that a
// small change of wording in the note (an article added or removed) does not stop the build; a different entry still does.
const norm = (t) => t.toLowerCase().normalize('NFKD').replace(/\b(the|a|an)\b/g, '').replace(/[^\p{L}\p{N}]+/gu, '');
const sameStart = (text, key) => { const k = norm(key).slice(0, -2); return norm(text).startsWith(k); };
const SPEAKER46 = { a: 'client', b: 'paraphrase', c: 'author-self', s: 'second-hand' };
// Our own words where the note's speaker line carries the note-writer's working remarks that the card must not show (asterisks,
// source ids, instructions to the next reader). The wording rests on the same note and on the reading note it points to.
const SETTING46_FOR = {
  // note 46 §13, Fodor's "Yvette" (note 77 §9 item 3): the text is Fodor's own English now; the note's setting still holds
  // "FOD49 pdf 94", asterisks and a pointer to note 77, and its assigned-by line a working remark in brackets
  'voice.13.8': {
    setting: 'A dream, not a regression. A dream on “the fourth consecutive day of her analysis,” a young London actress, Nandor Fodor’s case “Yvette” (The Search for the Beloved, 1949; no date given). Ludwig Janus retells it in Dowling’s English (The Enduring Effects of Prenatal Experience, 2001, ch. 5).',
    assignedBy: 'Fodor: the doctor’s slap after birth, fused with later memories; Janus reads it as a reproduction of birth',
  },
};
const n46 = {};
for (const r of raw46) {
  const n = (byChapter[r.chapter] = (byChapter[r.chapter] ?? 0) + 1);
  const k = (n46[r.chapter] = (n46[r.chapter] ?? 0) + 1);
  const mo = M46[r.chapter]?.[k - 1];
  if (!mo) throw new Error(`no moment for note 46, chapter ${r.chapter}, entry ${k}`);
  if (!sameStart(r.text, mo[3])) throw new Error(`note 46 chapter ${r.chapter} entry ${k}: the table says "${mo[3]}", the note has "${r.text.slice(0, 24)}"`);
  if (!SRC46[r.sid]) throw new Error(`note 46: unknown source ${r.sid}`);
  const tidy = (t) => { let o = cap(clean(curly(t))); if (o && !/[.!?”)]$/.test(o)) o += '.'; return o; };
  const v = {
    id: `voice.${r.chapter}.${n}`,
    chapter: r.chapter,
    scenes: [mo[2]],
    moment: mo[0],
    phase: mo[1],
    text: r.text,
    lang: r.gloss ? 'de' : 'en',
    ...(r.gloss ? { gloss: r.gloss } : {}),
    ...(r.invented ? { invented: true, basis: r.basis, basisLang: r.basisLang } : {}),
    speaker: r.invented ? 'invented' : SPEAKER46[r.code],
    speakerWords: r.words,
    ...(r.notRegression ? { notRegression: true } : {}),
    setting: r.setting ? tidy(r.setting) : null,
    assignedBy: r.assigned ? cap(clean(curly(r.assigned))).replace(/\.$/, '') : null,
    quality: r.quality ? clean(r.quality) : null,
    who: SRC46[r.sid].who,
    // "(note 74)" in the note's source line: the reading note the source was read in, written as the cards write a note
    source: `${r.source.replace(/ \(note (\d+)\);/g, '; corpus note $1;')}${SRC46[r.sid].cite ? `; corpus note ${SRC46[r.sid].cite}` : ''}; corpus note 46`,
  };
  americanise(v);
  if (SETTING46_FOR[v.id]) Object.assign(v, SETTING46_FOR[v.id]);
  voices.push(v);
}
for (const [c, list] of Object.entries(M46)) if (list.length !== (n46[c] ?? 0)) throw new Error(`note 46 chapter ${c}: the table has ${list.length} entries, the note ${n46[c] ?? 0}`);

// ---------------------------------------------------------------- write
const q = (s) => JSON.stringify(s);
const field = (k, v) => `    ${k}: ${q(v)},`;
// counts per scene, and numbers in words, for the remarks on thin stages (so that they never say a stale number)
const cnt = {};
for (const v of voices) for (const sc of v.scenes) cnt[sc] = (cnt[sc] ?? 0) + 1;
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty'];
const w = (n) => (n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''));
const W = (n) => cap(w(n));

let js = `// SPDX-License-Identifier: AGPL-3.0-or-later
//
// GENERATED by tools/gen-voices.mjs from two corpus notes (regression statements by stage; more voices by stage, and voices
// invented by us); do not edit by hand. Check with tools/verify-voices.mjs (every text, gloss and basis must occur in its note,
// character for character; every invented voice must be marked invented in the note).
//
// What these are: things people said or wrote about their own beginnings: adults in therapy sessions when they went back, in
// imagination or in memory, to the beginning of their lives; dreams; small children's words as their parents or practitioners
// passed them on; some people's own written accounts and talks. And sentences invented by us, in first-person words, after a
// source's narrated account of one person's experience (marked, and with the passage they rest on). They are not evidence of
// what an egg, sperm, embryo, fetus or newborn experiences.
//
//   id        voice.<chapter>.<n>, n counting from 1 within the chapter, first the entries of note 40 in its order, then those of note 46
//   chapter   0..13 (CHAPTERS in src/scenes/index.js)
//   scenes    the scene id(s) the statement belongs to (chapters 4 and 5 have two scenes each)
//   moment    plain words for what the statement speaks of (shown under the voice)
//   phase     the key a scene's voiceMoment(env) can return so that the matching voices come first
//   text      verbatim, in the language it was written in; lang 'en' | 'de'. For an invented voice: our sentence, in English
//   gloss     the note's English gloss, verbatim, when the original is not English
//   invented  true for a sentence invented by us; then basis is the narrated passage it rests on, verbatim, in basisLang
//   speaker   'client' | 'author-self' | 'paraphrase' | 'second-hand' | 'invented'; speakerWords says it in plain words
//   setting   the method and what is said about the person, as the note gives it
//   assignedBy who placed it at this stage, where the note says
//   quality   the note-writer's own label (not the source's); kept for the maker, not shown
//   who       author, short title, year (display); source the line for the card
export const VOICES = [
`;
for (const v of voices) {
  js += '  {\n';
  for (const [k, val] of Object.entries(v)) js += field(k, val) + '\n';
  js += '  },\n';
}
js += `];

export const VOICE_BY_ID = Object.fromEntries(VOICES.map((v) => [v.id, v]));

/** The statements that belong to a scene, in the note's order. */
export const voicesForScene = (id) => VOICES.filter((v) => v.scenes.includes(id));
/** The statements of a chapter (0-13), in the note's order. */
export const voicesForChapter = (n) => VOICES.filter((v) => v.chapter === n);

/** The note's own remarks on stages with few statements, by scene id (shown in the panel "All voices here"). */
export const VOICE_THIN = {
  c0: 'Few are an adult’s own words about coming in: most are therapists’ retellings, or small children’s words as their parents or a doctor reported them. Some of the sentences are ours, invented from such retellings and marked.',
  s1: '${W(cnt.s1)} are held. Two are of forced sex; one is a small child’s remark, not from a regression; one is a woman’s inference about a drunken father; one is a sentence we invented from a workshop account.',
  s3: '${W(cnt.s3)} are held: two a client’s own words, two a therapist’s retellings, one a seven-year-old’s words in a play session, and one sentence we invented from a therapist’s report.',
  s7: 'None of the statements held speaks of this scene. The ${w(cnt.s6)} of this chapter speak of the joining, in the scene before.',
  c6: '${W(cnt.c6)} are held. One is a physician’s own regression, told second-hand, and one a retelling of the same; the others are a client’s own words, an LSD account, a boy’s words in a play session, a small boy’s words after a dream, R. D. Laing’s first-person summary of what adults say or dream, a woman’s words at the retrieval of her eggs in IVF, and two sentences we invented from retellings.',
  c7: '${W(cnt.c7)} are held. They differ: some are painful, some safe, fed or easy. Four are sentences we invented from case reports.',
  c8: '${W(cnt.c8)} are held: two from one psychiatrist’s LSD session, two from one psychoanalyst’s own reconstruction of his beginning, which is not a regression, one from R. D. Laing, writing about himself, as Sills quotes him, and one from a woman in psychoanalysis, after an image her analyst offered.',
  c9: '${W(cnt.c9)} are held, almost all painful; two, from one woman’s written testimony, are of making peace with a mother who tried to end the pregnancy. Four are sentences we invented from case reports.',
  c10: '${W(cnt.c10)} are held: two from one woman’s regression, one from a woman’s written report after constellation sessions, and two from women in therapy, one in psychoanalysis and one in imaginative body therapy.',
  c13: '${W(cnt.c13)} are held. Many arrivals are cold, rough or lonely; some are warm: being held, being welcomed, the joy of being alive. Five are sentences we invented from case reports.',
};
`;
fs.writeFileSync(OUT, js);

const per = {};
for (const v of voices) for (const s of v.scenes) per[s] = (per[s] ?? 0) + 1;
const nInv = voices.filter((v) => v.invented).length;
console.log(`${voices.length} statements (${nInv} invented); per scene ${JSON.stringify(per)}`);
