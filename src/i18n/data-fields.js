// SPDX-License-Identifier: AGPL-3.0-or-later
//
// Which fields of the data modules a viewer reads, and so which are translated. One list for both the page
// (src/i18n/data.js puts the translations in place once the catalog is loaded) and the extractor (tools/i18n.mjs).
//
// Kinds:
//   text   our own words: the field is replaced by its translation.
//   quote  someone's words, in their language (`lang`): the field keeps the original; the translation goes beside it
//          (field + 'Tr') and the shell marks it as a translation, with the original one step away (decision 11).
//          A quote whose language is the viewer's is shown as it is. `gloss` is the English gloss of the corpus note,
//          which translators read beside the original.
// Not translated: ids, sources and locators (bibliographic: titles stay in their language), authors' names in `who`
// are kept by the translators as they are.

const arr = (v) => (Array.isArray(v) ? v : [v]);

/** visit(obj, key, kind, info): obj[key] is a string or an array of strings. */
export const DATA = [
  {
    group: 'factoids',
    load: () => import('../data/factoids.js'),
    walk: (m, visit) => {
      for (const f of m.FACTOIDS) for (const k of ['story', 'display', 'how', 'notKnown']) if (f[k]) visit(f, k, 'text', { id: f.id });
    },
  },
  {
    group: 'hard',
    load: () => import('../data/hard.js'),
    walk: (m, visit) => {
      for (const h of m.HARD) for (const k of ['stage', 'name', 'what', 'reading']) if (h[k]) visit(h, k, 'text', { id: h.id });
    },
  },
  {
    group: 'forces',
    load: () => import('../data/forces.js'),
    walk: (m, visit) => {
      for (const f of m.FORCES) {
        for (const k of ['name', 'says', 'limits', 'today']) if (f[k]) visit(f, k, 'text', { id: f.id });
        if (f.words) visit(f, 'words', 'quote', { id: f.id, lang: f.lang ?? 'en', who: 'Blechschmidt (or Höppner)' });
      }
    },
  },
  {
    group: 'meditation',
    load: () => import('../data/meditation.js'),
    walk: (m, visit) => {
      for (const k of ['title', 'credit', 'paragraphs', 'short']) if (m.MEDITATION[k]) visit(m.MEDITATION, k, 'text', { id: 'meditation' });
    },
  },
  {
    group: 'reflection',
    lazy: true, // loaded with the page Reflection (src/i18n/data.js, loadData)
    load: () => import('../data/reflection.js'),
    walk: (m, visit) => {
      const R = m.REFLECTION;
      for (const k of ['title', 'intro', 'howToRead', 'closing']) if (R[k]) visit(R, k, 'text', { id: 'reflection.' + k });
      const line = (o, id) => {
        for (const k of ['text', 'who', 'research']) if (o[k]) visit(o, k, 'text', { id });
        if (o.quote) visit(o, 'quote', 'quote', { id, lang: o.quoteLang ?? 'en', gloss: o.quoteGloss, who: o.who });
      };
      for (const n of R.needs ?? []) line(n, 'reflection.needs');
      for (const s of R.sections ?? []) {
        for (const k of ['title', 'lead']) if (s[k]) visit(s, k, 'text', { id: s.id });
        for (const it of s.items ?? []) line(it, s.id);
        for (const n of s.needs ?? []) line(n, s.id + '.needs');
      }
    },
  },
  {
    group: 'voices',
    lazy: true, // loaded with the first scene, after the front page (src/shell/voice-data.js)
    load: () => import('../data/voices.js'),
    walk: (m, visit) => {
      for (const v of m.VOICES) {
        for (const k of ['moment', 'speakerWords', 'setting', 'assignedBy', 'quality']) if (v[k]) visit(v, k, 'text', { id: v.id });
        // an invented voice is our own sentence: plain text; a quoted one keeps its original
        if (v.invented) visit(v, 'text', 'text', { id: v.id, invented: true });
        else visit(v, 'text', 'quote', { id: v.id, lang: v.lang ?? 'en', gloss: v.gloss, who: v.who });
        if (v.basis) visit(v, 'basis', 'quote', { id: v.id, lang: v.basisLang ?? 'en', who: v.who });
      }
      // what "All voices here" says in a scene with few voices: our words
      for (const k of Object.keys(m.VOICE_THIN ?? {})) visit(m.VOICE_THIN, k, 'text', { id: 'thin.' + k });
    },
  },
];

export const strings = (v) => arr(v).filter((s) => typeof s === 'string' && s.trim());
