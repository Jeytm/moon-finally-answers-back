// The Moon Finally Answers Back — u-mang-the-moon-finally-answers-back-781a7ec1
// One line, 1-240 chars, in the Moon's voice, answering the wishes, howls and
// late-night promises of everyone staring up at it.
//
// Drafts considered (judge criteria in order: Moon answering / funny on one
// read / wry old tired Moon voice / comeback turn lands before the line ends /
// no wasted characters):
// D1 (revised): "Four billion years of wishes, and not one of you has ever
//      wished me good night. I'm still up here. I never sleep. I just watch
//      you text your ex at 2 a.m."
// Revision: split the em-dash tail into two short sentences — the full stop
// before "I just watch you text your ex" makes the comeback land as its own
// punch instead of trailing off the "I never sleep" clause.
// D2: "You howl at me, you wish on me, you promise me you'll change — then you
//      blame me for the tides. I've been here four billion years. You're the
//      new moon here, not me."
// D3: "Every night, eight billion wishes. Not one of you has ever wished me
//      good night. Fine. Keep howling. I'll keep the tides, the wolves, and
//      your 2 a.m. secrets."
// D4: "I heard every wish, every howl, every 'I swear I'll change' at 2 a.m.
//      Four billion years, and the only thing that's ever come true is my
//      patience running out. Goodnight. You're welcome."
// D5: "You wished on me, howled at me, promised me the moon — I AM the moon.
//      Four billion years and nobody's wished me back. So no, I won't make
//      him text you. Goodnight."
// Picked D1: sharpest turn (the Moon doesn't sleep, it watches), most specific
// (texting the ex at 2 a.m. — the exact late-night promise crowd), wry and
// tired rather than cute, and the comeback lands in the final clause.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Four billion years of wishes, and not one of you has ever wished me good night. I'm still up here. I never sleep. I just watch you text your ex at 2 a.m.";

if (LINE.length < 1 || LINE.length > 240 || !LINE.trim()) {
  throw new Error(`entry must be 1-240 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
