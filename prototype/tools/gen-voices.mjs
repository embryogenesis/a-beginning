// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Builds src/data/voices.js from corpus note 40 (regression statements by stage). The statements are copied
// character for character; this script only cuts them out of the note, attaches the moment, the phase and the
// scene, and writes the data file. The check that every text and gloss occurs in the note is tools/verify-voices.mjs.
//
//   node tools/gen-voices.mjs [path-to-note-40]      writes src/data/voices.js
//
// The note is outside this folder (../../womb-surround-corpus/notes/40-regression-statements-by-stage.md).

import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const NOTE = process.argv[2] ?? path.resolve(here, '../../../womb-surround-corpus/notes/40-regression-statements-by-stage.md');
const OUT = path.resolve(here, '../src/data/voices.js');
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
const lines = fs.readFileSync(NOTE, 'utf8').split('\n');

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
  'second-hand': 'a physician’s own regression, told second-hand',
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
  voices.push(v);
  lastBySrc[src] = { chapter: r.chapter, _setting: settingRes, _assigned: assignedRes, _place: place, notRegression };
}

// ---------------------------------------------------------------- write
const q = (s) => JSON.stringify(s);
const field = (k, v) => `    ${k}: ${q(v)},`;
let js = `// SPDX-License-Identifier: AGPL-3.0-or-later
//
// GENERATED by tools/gen-voices.mjs from the corpus note on regression statements by stage; do not edit by hand.
// Check with tools/verify-voices.mjs (every text and gloss must occur in the note, character for character).
//
// What these are: things adults said in therapy sessions when they went back, in imagination or in memory, to the
// beginning of their lives. They are not evidence of what an egg, sperm, embryo, fetus or newborn experiences.
//
//   id        voice.<chapter>.<n>, n counting from 1 in the note's order within the chapter
//   chapter   0..13 (CHAPTERS in src/scenes/index.js)
//   scenes    the scene id(s) the statement belongs to (chapters 4 and 5 have two scenes each)
//   moment    plain words for what the statement speaks of (shown under the voice)
//   phase     the key a scene's voiceMoment(env) can return so that the matching voices come first
//   text      verbatim, in the language it was written in; lang 'en' | 'de'
//   gloss     the note's English gloss, verbatim, when the original is not English
//   speaker   'client' | 'author-self' | 'paraphrase' | 'second-hand'; speakerWords says it in plain words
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
  c0: 'Only therapists’ retellings are held for this stage, no client’s own words.',
  s1: 'Only three are held. Two are of forced sex; the third is not from a regression but a small child’s remark.',
  s3: 'Four are held: two a client’s own words, two a therapist’s retellings.',
  s7: 'None of the statements held speaks of this scene. The four of this chapter speak of the joining, in the scene before.',
  c6: 'Three are held. One is a physician’s own regression, told second-hand, and one a retelling of the same.',
  c7: 'Every source held reports this stage as painful, apart from one retelling that names a warm kind of uterus.',
  c8: 'Only one statement is held, from one LSD session.',
  c9: 'Four are held, all painful, three of them retellings; one is not from a regression.',
  c10: 'Only two are held, both from one woman’s regression.',
  c13: 'Seven are held. The arrivals in these books are cold, rough or lonely; the one warm one is an imagined, corrective birth, not offered as a memory.',
};
`;
fs.writeFileSync(OUT, js);

const per = {};
for (const v of voices) for (const s of v.scenes) per[s] = (per[s] ?? 0) + 1;
console.log(`${voices.length} statements; per scene ${JSON.stringify(per)}`);
