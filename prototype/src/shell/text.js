// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The words of the shell. The dialog before the journey is adapted from
// docs/SAFETY-AND-ETHICS.md §3 (first draft there). 

export const DIALOG = {
  title: 'Before you begin',
  paragraphs: [
    'This is a journey from conception to the first hour after birth, drawn as far as it is known, for adults. It is not therapy and not medical advice.',
    'It may bring up strong feelings — about your own beginning, or about pregnancies and children in your life. It does not hold back: it shows how often a beginning does not continue, what can happen at a birth, and what is not known. Strong feelings are a reason to go slowly or to stop, not something to push through.',
    'There is also an optional layer, Voices, with words that people said or wrote about their own beginnings: adults in therapy sessions, when they went back to the beginning of their lives, and also dreams, small children’s words as their parents passed them on, and some people’s own accounts. A few of the sentences are ones we wrote ourselves from what a source tells of a person; they are marked as invented. Many of the voices are painful and some are violent. It stays off until you turn it on.',
    'Extra care applies if you are in crisis now, recently bereaved of a child or a pregnancy, pregnant after a loss, in fertility treatment, or have a history of psychosis or dissociation.',
    'Keep a notebook and a pen nearby, and write down what comes up as you go: which emotions arise, which memories, which images. You can talk them through later with your therapist.',
    'If you can, do not make it alone: look at it with someone — a practitioner, a partner, a friend — or at least with someone reachable today. You can pause at any moment, and nothing will go on without you. If it becomes too much: pause, look up, feet on the floor, speak to someone.',
  ],
};

export const ARRIVAL = {
  title: 'A Beginning',
  lede: 'From conception to the first hour after birth.',
};

// The centring meditation sheet (the words of the meditation itself are in src/data/meditation.js).
export const CENTRE_UI = {
  button: 'Centre',
  buttonTitle: 'A quiet moment to arrive or to come back to yourself. It pauses the journey.',
  close: 'Return to the journey',
  closeAtDoors: 'Return',
  sheetLabel: 'The text of the meditation; scroll to read on',
  notebook: 'If something came up, write it down.',
};

export const REST_NOTE = 'A resting place; not a moment in the story.';

// The layer of voices: things people said or wrote about their own beginnings, and sentences invented by us, marked (src/data/voices.js).
// Plain words; the substance is taken from the "How the statements were made" and "Cautions" sections of the corpus notes on which the
// data rests.
export const VOICES_UI = {
  switchLabel: 'Voices',
  switchTitle: 'Words people said or wrote about their beginnings, and a few sentences we wrote ourselves, marked as invented. Off until you turn it on.',
  noteTitle: 'What these voices are',
  note: [
    'These are things people said or wrote about their own beginnings. Most are from therapy sessions, when adults went back, in imagination or in memory, to the beginning of their own lives; some are dreams, some are the words of small children as their parents or practitioners passed them on, and some are people’s own written accounts or talks. The therapists worked in different ways: body psychotherapy, primal therapy, sessions with LSD or with breathing, guided imagery and relaxation.',
    'In most of the sessions the therapist named the stage beforehand, or taught the map of the stages first, or named it afterwards. So the stage was usually the therapist’s, not something the person found.',
    'Nobody can say whether these are memories. For the first weeks there is no nervous system at all; those who say that cells remember are making a claim, not reporting a finding.',
    'They are not evidence of what an embryo, a fetus or a newborn goes through. They show what a person said or wrote, or what an adult reported of a child, and which stage someone gave it.',
    'Some of the voices are sentences we wrote ourselves. Where a source tells what one person went through but gives none of their own words, we put it into a few plain first-person words that hold only what the source tells. Each is marked “invented” wherever it shows, and its card shows the passage it rests on. These are not quotations; nobody said them.',
    'More of them are painful than pleasant, because that is what the books hold. By the count of the person who gathered the first 99, about 28 were expansive or pleasant, about 10 mixed and about 60 painful. The 162 added later were not counted this way; they come from more kinds of source and include many pleasant ones, especially from small children. The proportion follows the schools, and the authors chose their most vivid cases; it is no count of how beginnings go.',
    'One voice shows at a time, beside the picture, and stays until you change it. Hold it, or press Enter, for the whole statement, who said it and in what setting; for an invented one, the passage it rests on.',
  ],
  another: 'Another voice',
  back: 'Previous voice',
  all: 'All voices here',
  about: 'About these',
  allTitle: 'All voices here',
  offButton: 'Turn the voices off',
  noneHere: 'None of the statements held belongs to this scene.',
  said: 'Said by',
  about_: 'About',
  translated: 'translated from German',
  holdHint: 'Hold it, or press Enter, for the whole statement.',
  holdHintInvented: 'Hold it, or press Enter, for the passage it rests on.',
  inventedMark: 'invented',
  inventedWords: 'Invented by us. Not a quotation.',
  whatSourceTells: 'What the source tells:',
  basisGerman: 'In German, as the source has it. No English translation is held.',
  schoolsReading: 'a school’s reading',
  schoolsReadingLong: 'A school’s reading, not a finding about the child',
  cardTitle: 'A voice',
  cardStanding: 'Someone’s words, as the source gives them. Not a finding about the child.',
  cardStandingInvented: 'Invented by us, from what a source tells of one person. Not a quotation, and not a finding about the child.',
};

// The layer of forces (experimental): arrows of two authors' readings, mostly Erich Blechschmidt's, four marks Jean-Paul Höppner's after him
// (src/data/forces.js). Plain words; the substance is taken from the suggested sentences and the cautions of the corpus notes on which the data rests.
export const FORCES_UI = {
  switchLabel: 'Forces',
  switchTitle: 'Arrows for forces read in preserved embryos by the anatomist Erich Blechschmidt and, in four marks, by Jean-Paul Höppner, who follows him. Off until you turn it on.',
  line: 'Arrows: readings of preserved embryos, mostly Blechschmidt’s, four by a later author; not measurements. Hold one for more details.',
  aboutButton: 'About these arrows',
  noteTitle: 'About these arrows',
  note: [
    'These arrows are readings of preserved embryos by two authors, mostly by the anatomist Erich Blechschmidt: where he thought tissue pushed, pulled, flowed or held back, inferred from the shapes of embryos kept in the laboratory.',
    'Four marks are by a later author in his line, Jean-Paul Höppner, who read preserved embryos and Blechschmidt’s reconstructions of them in the same way. Each card says whose mark it is.',
    'Nobody has measured these forces in a living embryo; no force, flow or pressure is given as a number.',
    'Today’s embryology accepts that mechanical forces help close the neural tube.',
    'It explains much else by signals between cells, has not tested some of their readings, and contradicts a few, such as Blechschmidt’s denial that the human embryo goes through gastrulation.',
    'The names and the arrows are the authors’; each card says whether the author drew the arrow for this stage and view, only described it in words, or whether we placed it from a neighbouring stage. Where exactly an arrow sits on our drawing is our placing.',
    'A line without a head marks a force the author names but gives no direction. A thin line marks a part that this drawing does not show, placed roughly where it lies.',
  ],
  offButton: 'Turn the arrows off',
  legendTitle: 'The signs',
  signs: {
    FLOW: 'matter moving',
    FP: 'fluid pressure',
    GP: 'growth, pressing outward',
    PULL: 'growth pull',
    RES: 'slower growth, a restraint',
    BEND: 'a bend that results',
    NODIR: 'a force named without a direction',
    THIN: 'thin: a part not drawn here, placed roughly',
  },
  noDirection: 'He names this force here but gives it no direction, so it is drawn as a line.',
  notDrawn: 'The part this concerns is not drawn here; the thin line marks roughly where it lies.',
  cardStanding: 'Drawn in the crayon line: one author’s reading',
  setting: 'Erich Blechschmidt’s reading of series of sections through preserved embryos; the forces are inferred from shapes, not measured in living embryos',
  attested: {
    figure: 'He shows this arrow in a figure of his for this stage and view. We read the words under his figure, not the figure itself, and set the arrow on the parts those words name.',
    words: 'He describes this in words for this stage. He draws no arrow for it in a figure of this stage and view.',
    transferred: 'We placed this arrow from a neighbouring stage or view; he does not show it here.',
  },
  attestedLineFigure: 'He shows this in a figure of his for this stage and view, We read the words under his figure, not the figure itself, and set the line on the parts those words name.',
  // The second author: Jean-Paul Höppner's four marks (the card names him, and says what his reading is)
  by: {
    hoeppner: {
      lead: 'Höppner',
      setting: 'Jean-Paul Höppner’s reading, in Blechschmidt’s line, of preserved embryos and of Blechschmidt’s reconstructions of them. It is not a measurement, and he did not see it in living embryos; the forces are inferred from shapes. His figures are schematics he drew himself.',
      attested: {
        figure: 'He shows this in a figure of his own for this stage and view, drawn as a schematic. We read the words under his figure, not the figure itself, and set the arrow on the parts those words name.',
        words: 'He describes this in words for this stage. His figures show the shapes but carry no arrow for it.',
        transferred: 'We placed this arrow from a neighbouring stage or view; he does not show it here.',
      },
    },
  },
  hisWords: 'His words',
  today: 'Where present-day embryology stands',
  wordsLead: 'An arrow, one author’s reading: ',
  wordsLeadLine: 'A line without a head, one author’s reading: ',
  wordsLeadThin: 'A thin line for a part not drawn here, one author’s reading: ',
  // the author's name goes in front of "reading" for a mark that is not Blechschmidt's
  leadBy: (lead, who) => lead.replace('one author’s', who + '’s'),
};

// The chapter "Reflection" (no number): the words the page and the ribbon add around the text of src/data/reflection.js.
export const REFLECTION_UI = {
  chip: 'Reflection',
  chipLabel: 'Reflection, after the last chapter, without a number',
  title: 'Reflection',
  documentTitle: 'Reflection — A Beginning',
  regionLabel: 'Reflection',
  contents: 'Contents',
  contentsLabel: 'Contents of Reflection',
  howToReadTitle: 'How to read this',
  chapterEyebrow: (n, name) => `${n} · ${name}`,
  stepEyebrow: (n) => `step ${n}`,
  toChapter: (n) => `to chapter ${n}`,
  toChapterLabel: (n, title) => `to chapter ${n}, ${title}`,
  resourceLabel: 'Where it went well, or was met later',
  needsTitle: 'What a beginning needs',
  needsLabel: 'What this time needs from those around it',
  needKind: 'what it needs',
  researchLabel: 'What research shows and does not',
  translated: 'Translated from German: the English is the gloss given with the quotation.',
  originalGerman: 'Original, in German',
  kinds: {
    relating: 'how people relate',
    behaviour: 'how people behave',
    body: 'the body',
    struggle: 'a struggle',
    sentence: 'a sentence people say',
  },
  sourcesTitle: 'The works behind these lines',
};
