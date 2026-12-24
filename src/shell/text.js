// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The words of the shell. The dialog before the journey follows the rules in
// docs/SAFETY-AND-ETHICS.md §3.

import { tr, langName } from '../i18n/i18n.js';
import { VERSION } from '../version.js';

export const DIALOG = {
  title: tr('Before you begin'),
  paragraphs: [
    tr('This is a journey from conception to the first hour after birth, drawn as far as it is known, for adults. It is not therapy and not medical advice.'),
    tr('It may bring up strong feelings — about your own beginning, or about pregnancies and children in your life. It does not hold back: it shows how often a beginning does not continue, what can happen at a birth, and what is not known. Strong feelings are a reason to go slowly or to stop, not something to push through. This is an invitation to meet them.'),
    tr('There is also a layer, Voices, with words that people said or wrote about their own beginnings: adults in therapy sessions, when they went back to the beginning of their lives, and also dreams, small children’s words as their parents passed them on, and some people’s own accounts. The switch “Voices” in the top bar turns them on and off.'),
    tr('Keep a notebook and a pen nearby, and write down what comes up as you go: which emotions arise, which memories, which images. You can talk them through later with your therapist.'),
    tr('If you can, do not make it alone: look at it with someone — a practitioner, a partner, a friend — or at least with someone reachable today. You can pause at any moment, and nothing will go on without you. If it becomes too much: pause, look up, feet on the floor, speak to someone.'),
  ],
};

export const ARRIVAL = {
  title: tr('A Beginning: Journey to Here'),
  short: tr('A Beginning'),
  homeTitle: tr('Back to the front page'),
  lede: tr('From conception to the first hour after birth.'),
};

// The centring meditation sheet (the words of the meditation itself are in src/data/meditation.js).
export const CENTRE_UI = {
  button: tr('A quiet moment'),
  buttonTitle: tr('A quiet moment to arrive or to come back to yourself. It pauses the journey.'),
  close: tr('Return to the journey'),
  closeAtDoors: tr('Return'),
  sheetLabel: tr('The text of the meditation; scroll to read on'),
  notebook: tr('If something came up, write it down.'),
};

// The link "About" and its box: what the project is, who stands behind it, where the privacy policy is.
export const ABOUT_UI = {
  link: tr('About'),
  title: tr('About'),
  paragraphs: [
    tr('A Beginning: Journey to Here is a drawn journey from conception to the first hour after birth, told from the child’s side.'),
    tr('It is free software under the GNU Affero General Public License, version 3 or later.'),
  ],
  source: { lead: tr('Source code:'), label: 'github.com/embryogenesis/a-beginning', href: 'https://github.com/embryogenesis/a-beginning/' },
  report: { lead: tr('Found a mistake? Please report it:'), label: tr('report an error'), href: 'https://github.com/embryogenesis/a-beginning/issues' },
  version: tr('Version {v}', { v: VERSION }),
  alina: { label: 'Für Alina', href: 'https://www.youtube.com/watch?v=Zj0sd4i_2AE' }, // i18n-skip: a dedication, the same in every language
  contactTitle: tr('Contact and imprint'),
  address: ['Moritz Bartl', 'Traum und Verantwortung e.V.', 'Postfach 81 02 43', '81902 München'], // i18n-skip: a postal address
  site: { label: 'www.traum-und-verantwortung.de', href: 'https://www.traum-und-verantwortung.de/' },
  imprint: { label: tr('Imprint'), href: 'https://www.traum-und-verantwortung.de/kontakt/' },
  privacy: { label: tr('Privacy policy'), href: 'https://www.traum-und-verantwortung.de/datenschutz/' },
  // The literature corpus the journey's words rest on, a repository of its own (catalogue, notes, quotations; no full texts)
  corpusTitle: tr('Literature'),
  corpus: { lead: tr('The literature behind the journey: what was read, what each source says about each moment, and how well it stands.'), label: 'github.com/embryogenesis/prenatal-psychology-corpus', href: 'https://github.com/embryogenesis/prenatal-psychology-corpus/' },
  // The datasets that outlines or measurements are taken from, credited as their licences ask. `what` says what was taken;
  // `cite` is the citation (not translated); the licence links to its text.
  datasetsTitle: tr('Datasets'),
  datasetsLede: tr('Some outlines and measurements in the drawings are taken from these datasets, with thanks.'),
  datasets: [
    {
      what: tr('The outline of the embryo in chapters 8 and 10, traced from 3D models of preserved embryos'),
      cite: 'NIH 3D Print Exchange, “Carnegie Human Embryo” stages 12, 14, 16, 18, 20 and 23, entries 3DPX-016950 to 3DPX-016955, submitted by K. Browne (NIAID BCBB), derived from the Virtual Human Embryo Project (LSUHSC)', // i18n-skip: citation
      href: 'https://3d.nih.gov/entries/3DPX-016950',
      licence: { label: 'CC BY 4.0', href: 'https://creativecommons.org/licenses/by/4.0/' },
    },
    {
      what: tr('Where the inner parts sit in chapter 10, measured on 3D reconstructions of preserved embryos'),
      cite: 'de Bakker BS, de Jong KH, Hagoort J, et al. (2016), An interactive three-dimensional digital atlas and quantitative database of human development, Science 354(6315):aag0053; 3D Atlas of Human Embryology, Amsterdam UMC, University of Amsterdam', // i18n-skip: citation
      href: 'https://doi.org/10.1126/science.aag0053',
      licence: { label: 'CC BY-NC-ND 4.0', href: 'https://creativecommons.org/licenses/by-nc-nd/4.0/' },
    },
    {
      what: tr('The mother’s pelvis in chapters 1 and 12, traced from the CT scan of one woman'),
      cite: 'NIH 3D Print Exchange, “Pelvis Bone Set, Female”, entry 3DPX-014841, Mateo RB, Brenan K, Granite G, Department of Surgery, Uniformed Services University (USUHS)', // i18n-skip: citation
      href: 'https://3d.nih.gov/entries/3DPX-014841',
      licence: { label: 'CC BY-NC-SA 4.0', href: 'https://creativecommons.org/licenses/by-nc-sa/4.0/' },
    },
    {
      what: tr('The thickness of the egg’s shell, as a proportion measured on images of human eggs'),
      cite: 'Letort G, et al. (2022), zona pellucida segmentation masks, Zenodo, doi:10.5281/zenodo.7152850', // i18n-skip: citation
      href: 'https://doi.org/10.5281/zenodo.7152850',
      licence: { label: 'CC BY 4.0', href: 'https://creativecommons.org/licenses/by/4.0/' },
    },
  ],
  noCookies: tr('This site sets no cookies and loads nothing from other sites.'),
  close: tr('Close'),
};

export const REST_NOTE = tr('A resting place; not a moment in the story.');

// The layer of voices: things people said or wrote about their own beginnings, and sentences invented by us, marked (src/data/voices.js).
// Plain words; the substance is taken from the "How the statements were made" and "Cautions" sections of the corpus notes on which the
// data rests.
export const VOICES_UI = {
  switchLabel: tr('Voices'),
  switchTitle: tr('Words people said or wrote about their beginnings, and a few sentences we wrote ourselves, marked as invented. This switch turns them on and off.'),
  noteTitle: tr('What these voices are'),
  note: [
    tr('These are things people said or wrote about their own beginnings. Most are from therapy sessions, when adults went back, in imagination or in memory, to the beginning of their own lives; some are dreams, some are the words of small children as their parents or practitioners passed them on, and some are people’s own written accounts or talks. The therapists worked in different ways: body psychotherapy, primal therapy, sessions with LSD or with breathing, guided imagery and relaxation.'),
    tr('In most of the sessions the therapist named the stage beforehand, or taught the map of the stages first, or named it afterward. So the stage was usually the therapist’s, not something the person found.'),
    tr('Nobody can say whether these are memories. For the first weeks there is no nervous system at all; those who say that cells remember are making a claim, not reporting a finding.'),
    tr('They are not evidence of what an embryo, a fetus or a newborn goes through. They show what a person said or wrote, or what an adult reported of a child, and which stage someone gave it.'),
    tr('One voice shows at a time, beside the picture. While the journey runs, another takes its place after a while, but not while you are reading it, with the pointer on it or the keyboard in it. Tap it, or press Enter, for the whole statement, who said it and in what setting; for an invented one, the passage it rests on.'),
  ],
  another: tr('Another voice'),
  back: tr('Previous voice'),
  all: tr('All voices here'),
  about: tr('About these'),
  allTitle: tr('All voices here'),
  offButton: tr('Turn the voices off'),
  closeLabel: tr('Close the voices'),
  noneHere: tr('None of the statements held belongs to this scene.'),
  said: tr('Said by'),
  about_: tr('About'),
  holdHint: tr('Tap it, or press Enter, for the whole statement.'),
  holdHintInvented: tr('Tap it, or press Enter, for the passage it rests on.'),
  inventedMark: tr('invented'),
  inventedWords: tr('Invented by us. Not a quotation.'),
  whatSourceTells: tr('What the source tells:'),
  schoolsReading: tr('a school’s reading'),
  schoolsReadingLong: tr('A school’s reading, not a finding about the child'),
  cardTitle: tr('A voice'),
  cardStanding: tr('Someone’s words, as the source gives them. Not a finding about the child.'),
  cardStandingInvented: tr('Invented by us, from what a source tells of one person. Not a quotation, and not a finding about the child.'),
};

// The layer of forces: arrows of two authors' readings, mostly Erich Blechschmidt's, four marks Jean-Paul Höppner's after him
// (src/data/forces.js). Plain words; the substance is taken from the suggested sentences and the cautions of the corpus notes on which the data rests.
export const FORCES_UI = {
  switchLabel: tr('Forces'),
  switchTitle: tr('Arrows for forces read in preserved embryos by the anatomist Erich Blechschmidt and, in four marks, by Jean-Paul Höppner, who follows him.'),
  line: tr('Arrows: readings of preserved embryos, mostly Blechschmidt’s, four by a later author; not measurements. Hold one for more details.'),
  aboutButton: tr('About these arrows'),
  noteTitle: tr('About these arrows'),
  note: [
    tr('These arrows are readings of preserved embryos by two authors, mostly by the anatomist Erich Blechschmidt: where he thought tissue pushed, pulled, flowed or held back, inferred from the shapes of embryos kept in the laboratory.'),
    tr('Four marks are by a later author in his line, Jean-Paul Höppner, who read preserved embryos and Blechschmidt’s reconstructions of them in the same way. Each card says whose mark it is.'),
    tr('Nobody has measured these forces in a living embryo; no force, flow or pressure is given as a number.'),
    tr('Today’s embryology accepts that mechanical forces help close the neural tube.'),
    tr('It explains much else by signals between cells, has not tested some of their readings, and contradicts a few, such as Blechschmidt’s denial that the human embryo goes through gastrulation.'),
    tr('The names and the arrows are the authors’; each card says whether the author drew the arrow for this stage and view, only described it in words, or whether we placed it from a neighboring stage. Where exactly an arrow sits on our drawing is our placing.'),
    tr('A line without a head marks a force the author names but gives no direction. A thin line marks a part that this drawing does not show, placed roughly where it lies.'),
  ],
  offButton: tr('Turn the arrows off'),
  legendTitle: tr('The signs'),
  signs: {
    FLOW: tr('matter moving'),
    FP: tr('fluid pressure'),
    GP: tr('growth, pressing outward'),
    PULL: tr('growth pull'),
    RES: tr('slower growth, a restraint'),
    BEND: tr('a bend that results'),
    NODIR: tr('a force named without a direction'),
    THIN: tr('thin: a part not drawn here, placed roughly'),
  },
  noDirection: tr('He names this force here but gives it no direction, so it is drawn as a line.'),
  notDrawn: tr('The part this concerns is not drawn here; the thin line marks roughly where it lies.'),
  cardStanding: tr('Drawn in the crayon line: one author’s reading'),
  setting: tr('Erich Blechschmidt’s reading of series of sections through preserved embryos; the forces are inferred from shapes, not measured in living embryos'),
  attested: {
    figure: tr('He shows this arrow in a figure of his for this stage and view. We read the words under his figure, not the figure itself, and set the arrow on the parts those words name.'),
    words: tr('He describes this in words for this stage. He draws no arrow for it in a figure of this stage and view.'),
    transferred: tr('We placed this arrow from a neighboring stage or view; he does not show it here.'),
  },
  attestedLineFigure: tr('He shows this in a figure of his for this stage and view. We read the words under his figure, not the figure itself, and set the line on the parts those words name.'),
  // The second author: Jean-Paul Höppner's four marks (the card names him, and says what his reading is)
  by: {
    hoeppner: {
      lead: tr('Höppner'),
      setting: tr('Jean-Paul Höppner’s reading, in Blechschmidt’s line, of preserved embryos and of Blechschmidt’s reconstructions of them. It is not a measurement, and he did not see it in living embryos; the forces are inferred from shapes. His figures are schematics he drew himself.'),
      attested: {
        figure: tr('He shows this in a figure of his own for this stage and view, drawn as a schematic. We read the words under his figure, not the figure itself, and set the arrow on the parts those words name.'),
        words: tr('He describes this in words for this stage. His figures show the shapes but carry no arrow for it.'),
        transferred: tr('We placed this arrow from a neighboring stage or view; he does not show it here.'),
      },
    },
  },
  hisWords: tr('His words'),
  today: tr('Where present-day embryology stands'),
  wordsLead: tr('An arrow, one author’s reading: '),
  wordsLeadLine: tr('A line without a head, one author’s reading: '),
  wordsLeadThin: tr('A thin line for a part not drawn here, one author’s reading: '),
  // the author's name goes in front of "reading" for a mark that is not Blechschmidt's
  // the author's name in place of "one author's", for a mark that is not Blechschmidt's
  leadByWords: (who) => tr('An arrow, {who}’s reading: ', { who }),
  leadByLine: (who) => tr('A line without a head, {who}’s reading: ', { who }),
  leadByThin: (who) => tr('A thin line for a part not drawn here, {who}’s reading: ', { who }),
};

// The chapter "Reflection" (no number): the words the page and the ribbon add around the text of src/data/reflection.js.
export const REFLECTION_UI = {
  chip: tr('Reflection'),
  chipLabel: tr('Reflection, after the last chapter, without a number'),
  title: tr('Reflection'),
  documentTitle: tr('Reflection — A Beginning: Journey to Here'),
  regionLabel: tr('Reflection'),
  contents: tr('Contents'),
  contentsLabel: tr('Contents of Reflection'),
  howToReadTitle: tr('How to read this'),
  chapterEyebrow: (n, name) => `${n} · ${name}`, // i18n-skip
  stepEyebrow: (n) => tr('step {n}', { n }),
  toChapter: (n) => tr('to chapter {n}', { n }),
  toChapterLabel: (n, title) => tr('to chapter {n}, {title}', { n, title }),
  resourceLabel: tr('Where it went well, or was met later'),
  needsTitle: tr('What a beginning needs'),
  needsLabel: tr('What this time needs from those around it'),
  needKind: tr('what it needs'),
  researchLabel: tr('What research shows and does not'),
  kinds: {
    relating: tr('how people relate'),
    behaviour: tr('how people behave'),
    body: tr('the body'),
    struggle: tr('a struggle'),
    sentence: tr('a sentence people say'),
  },
  sourcesTitle: tr('The works behind these lines'),
  langName,
};
