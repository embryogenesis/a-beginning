// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The centring meditation: a quiet page the viewer can open before the journey and at any time
// during it (the "Centre" control in the top bar, short form), and from "Not now" in the dialog before the journey. The page shows all the paragraphs at once, in one column that
// scrolls when it is longer than the screen. `credit` is set under the text. The shell adds the closing reminder
// about the notebook as the last paragraph (see CENTRE_UI in src/shell/text.js).
//
// The text is OUR OWN WORDING. It follows the sequence of Ray Castellino's exercise "Mother Earth, Father Sky"
// (present moment; sacrum; head; back and forth; back-front; right-left; inside-outside; the whole line; return to
// the room): prenatal-psychology-corpus/notes/42-castellino-mother-earth-father-sky.md, 5b and 5c. Castellino's own wording
// is under copyright and is not used here (note 42, 5a).
//
// Owner's changes to the 5b/5c draft (2026-12-04): his two names are left out as culturally bound. The two places in
// the body are called "bottom" (base of the spine) and "top" (inside the head); two further places are added, which
// are not in his sequence: "below" (from the bottom towards the ground, the earth) and "above" (from the head to the
// space over it, the sky). The credit line keeps the reference to his exercise.
//
// The back and forth between bottom and top passes "through the middle of your body" (owner, 2026-12-24): Bücher's
// "durch den Mittelraum" and V24-1's "through the mid space in our body, up to the head"; Castellino himself only shifts
// attention between the two places and speaks of circling the mid-space, not crossing it (note 42, 3 and 4). The word
// "mid-space" stays out (note 42, 5b).
//
// Last step, added by the owner (2026-12-24), not in Castellino's sequence: a place inside the body that feels quieter
// than the rest, for now. It follows the closing "drop" of two later teachers (Bücher, "an den Platz wo es sich relativ am
// stillsten … anfühlt"; V24-1, "a place that feels the most still, just now") and Blasco's "in my belly, maybe in my heart
// area, maybe in my head"; it asks for no feeling to be reached (BF-04: "If I attempt to settle, the attempt itself adds an
// overlay of tension") and no picture: note 42, 3 (step 8) and 3.4.
//
// `paragraphs` is the full text (before the journey); `short` is the form for returning to it during the journey.

export const MEDITATION = {
  title: 'A moment to arrive',
  credit: 'After the exercise “Mother Earth, Father Sky” by Ray Castellino.',
  paragraphs: [
    "Look around the room you are in. Let your eyes rest on one thing, then on another. You are here, now, at the age you are today.",
    "Notice where your body meets what holds it: the seat, the back of the chair, your feet on the floor. You do not need to change anything.",
    "Bring your attention to the base of your spine, to the sacrum, the broad bone at the back of your pelvis. Say the word to yourself: bottom. The word only points to that place in your body. You are not asked to picture anything.",
    "Now bring your attention inside your head, to a place there where you like to be. Say the word to yourself: top.",
    "Let your attention go back and forth between the two places, slowly, passing through the middle of your body on the way. Bottom. Top. Bottom. Top. Take as long over each as you like. Slower is fine.",
    "From the bottom, let your attention go on downward, toward the ground under you, the earth. Say the word to yourself: below.",
    "From the top, let your attention go on upward, into the space over your head, the sky. Say the word to yourself: above.",
    "Go between them: below, above, above, below. Then come back into your body: bottom, top.",
    "Now notice that your body has a back. Feel the back of your body. Then notice that it has a front, and feel the front. Go between them: back, front, front, back.",
    "Notice the right side of your body. Then the left side. Go between them: right, left, left, right.",
    "Notice the inside of your body, and the outside of it, where it meets the air. Go between inside and outside.",
    "Now say the whole line to yourself, one place at a time: bottom, top, below, above, back, front, right, left, inside, outside. Go through it again as often as you wish. The only thing that moves is your attention.",
    "Last, let your attention find a place inside your body that feels quieter than the rest, for now. It may be in your belly, your chest, your head, or somewhere else, and it may change. Any place will do, and you do not have to make it feel any particular way. Stay there as long as you like.",
    "If anything stirs that you would rather not stay with, you can stop, look around the room, and come back to your seat. Nothing here is required of you.",
    "When you are ready, let your eyes find the room again. See what is around you. You are here.",
  ],
  short: [
    "Pause. Feel where your body meets the seat or the floor.",
    "Bottom: your attention at the base of your spine. Top: your attention inside your head, where you like to be. Go back and forth, slowly, a few times.",
    "Below: from the bottom toward the ground, the earth. Above: from your head into the space over it, the sky.",
    "Back, front. Right, left. Inside, outside. One pair at a time.",
    "Then the whole line once, slowly: bottom, top, below, above, back, front, right, left, inside, outside.",
    "Find a place inside your body that feels quieter than the rest, for now.",
    "Look around. You are here.",
  ],
};
