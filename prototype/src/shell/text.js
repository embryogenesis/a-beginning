// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The words of the shell. The dialog before the journey is adapted from
// docs/SAFETY-AND-ETHICS.md §3 (first draft there). 

export const DIALOG = {
  title: 'Before you begin',
  paragraphs: [
    'This is a journey from conception to the first hour after birth, drawn as far as it is known, for adults. It is not therapy and not medical advice.',
    'It may bring up strong feelings — about your own beginning, or about pregnancies and children in your life. It does not hold back: it shows how often a beginning does not continue, what can happen at a birth, and what is not known. Strong feelings are a reason to go slowly or to stop, not something to push through.',
    'There is also an optional layer, Voices, with words that adults said in therapy sessions when they went back to the beginning of their lives. Many of them are painful and some are violent. It stays off until you turn it on.',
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

// The layer of voices: things adults said in regression sessions (src/data/voices.js). Plain words; the substance is
// taken from the "How the statements were made" and "Cautions" sections of the corpus note on which the data rests.
export const VOICES_UI = {
  switchLabel: 'Voices',
  switchTitle: 'Words adults said in therapy sessions when they went back to their beginnings. Off until you turn it on.',
  noteTitle: 'What these voices are',
  note: [
    'These are things adults said in therapy sessions, when they went back, in imagination or in memory, to the beginning of their own lives. The therapists worked in different ways: body psychotherapy, primal therapy, sessions with LSD or with breathing, guided imagery and relaxation.',
    'In most of the sessions the therapist named the stage beforehand, or taught the map of the stages first, or named it afterwards. So the stage was usually the therapist’s, not something the person found.',
    'Nobody can say whether these are memories. For the first weeks there is no nervous system at all; those who say that cells remember are making a claim, not reporting a finding.',
    'They are not evidence of what an embryo, a fetus or a newborn goes through. They show what an adult said in a session, and which stage someone gave it.',
    'More of them are painful than pleasant, because that is what the books hold. By the count of the person who gathered them, about 28 of the 99 are expansive or pleasant, about 10 mixed and about 60 painful. The proportion follows the schools, and the authors chose their most vivid cases; it is no count of how beginnings go.',
    'One voice shows at a time, beside the picture, and stays until you change it. Hold it, or press Enter, for the whole statement, who said it and in what setting.',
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
  schoolsReading: 'a school’s reading',
  schoolsReadingLong: 'A school’s reading, not a finding about the child',
  cardTitle: 'A voice',
  cardStanding: 'An adult’s words in a session. Not a finding about the child.',
};
