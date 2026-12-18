// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The words of the shell. The dialog before the journey is adapted from
// docs/SAFETY-AND-ETHICS.md §3 (first draft there). 

import { tr, langName } from '../i18n/i18n.js';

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
  button: tr('Center'),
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
  contactTitle: tr('Contact and imprint'),
  address: ['Moritz Bartl', 'Traum und Verantwortung e.V.', 'Postfach 81 02 43', '81902 München'], // i18n-skip: a postal address
  site: { label: 'www.traum-und-verantwortung.de', href: 'https://www.traum-und-verantwortung.de/' },
  privacy: { label: tr('Privacy policy'), href: 'https://www.traum-und-verantwortung.de/datenschutz/' },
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
    tr('One voice shows at a time, beside the picture, and stays until you change it. Hold it, or press Enter, for the whole statement, who said it and in what setting; for an invented one, the passage it rests on.'),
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
  holdHint: tr('Hold it, or press Enter, for the whole statement.'),
  holdHintInvented: tr('Hold it, or press Enter, for the passage it rests on.'),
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
