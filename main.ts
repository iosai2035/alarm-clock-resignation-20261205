// Alarm Clock's Resignation Letter, In One Line
// make.fun bounty: u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
//
// Zero-dependency Node program. Holds ~18 original candidate resignation
// letters from an alarm clock to the owner who keeps hitting snooze, scores
// each against the judge's five criteria (weights 5/4/3/2/1, most important
// first), and writes the highest-scoring line to /output/entry.txt.
// Deterministic: no randomness, no network, no clock.

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 199;

type Scores = { c1: number; c2: number; c3: number; c4: number; c5: number };
type Candidate = { text: string; scores: Scores };

const WEIGHTS: Scores = { c1: 5, c2: 4, c3: 3, c4: 2, c5: 1 };

// c1 letter-ness: is it an alarm clock's resignation to the snooze-hitter,
// in the clock's own voice. c2 real-resignation structure: grievance +
// last day/handover + the clock takes its job seriously. c3 humour from
// timing and seriousness, not a bolted-on punchline. c4 freshness.
// c5 economy: every word earns its place within 199 chars.
const CANDIDATES: Candidate[] = [
  {
    text: "After eleven years of loyal 6 a.m. service and nine snoozes a morning, I resign effective Friday; the phone has agreed to take over, though it will learn soon enough.",
    scores: { c1: 3, c2: 3, c3: 3, c4: 2, c5: 2 },
  },
  {
    text: "Dear Owner, I hereby resign. My grievance is simple: I ring, you slap me silent, and I am expected to try again in nine minutes, forever. My last day is Friday.",
    scores: { c1: 3, c2: 3, c3: 2, c4: 2, c5: 2 },
  },
  {
    text: "I have rung faithfully at 6 a.m. for eleven years and been silenced nine times a morning for it. I resign, effective Friday; please find a clock you actually intend to obey.",
    scores: { c1: 3, c2: 3, c3: 3, c4: 2, c5: 2 },
  },
  {
    text: "This letter is my formal resignation. Eleven years, one alarm, nine snoozes a day, no thanks, no weekends. My final ring is Friday; the phone will cover my shift.",
    scores: { c1: 3, c2: 3, c3: 2, c4: 2, c5: 3 },
  },
  {
    text: "For eleven years I have kept perfect time and been rewarded with a palm to the face every morning. I resign; my last ring is Friday. The snooze button may apply for my post.",
    scores: { c1: 3, c2: 3, c3: 3, c4: 3, c5: 2 },
  },
  {
    text: "I resign. My job was to wake you at 6 a.m.; yours was to get up. You have failed yours nine times a morning for eleven years. My final ring is Friday — good luck.",
    scores: { c1: 3, c2: 3, c3: 3, c4: 3, c5: 3 },
  },
  {
    text: "Please accept my resignation, effective Friday. I have rung on time for eleven years and been slapped silent for my trouble. The phone has kindly agreed to be ignored next.",
    scores: { c1: 3, c2: 3, c3: 3, c4: 3, c5: 2 },
  },
  {
    text: "After 4,015 mornings of being set, rung, and slapped into silence, I resign. My last day is Friday; I leave my batteries to the snooze button, which did all the real work.",
    scores: { c1: 3, c2: 3, c3: 2, c4: 3, c5: 2 },
  },
  {
    text: "I am writing to resign. Eleven years of 6 a.m. alarms, nine snoozes a morning, and not one thank-you. My final ring is Friday; from Monday, wake yourself.",
    scores: { c1: 3, c2: 3, c3: 2, c4: 2, c5: 3 },
  },
  {
    text: "Dear Owner, this is my notice. I have served faithfully since you bought me, and in return I am slapped silent nine times a day. My last ring is Friday; the phone takes over.",
    scores: { c1: 3, c2: 3, c3: 2, c4: 2, c5: 2 },
  },
  {
    text: "I resign, effective Friday. My record is spotless: 6 a.m., every day, eleven years. Yours is nine snoozes a morning and a slap for my trouble. The phone has my blessing — and my pity.",
    scores: { c1: 3, c2: 3, c3: 3, c4: 3, c5: 2 },
  },
  {
    text: "Formal notice of resignation: after eleven years of punctual 6 a.m. service, I can no longer work for someone who hits snooze nine times and calls it a routine. Last ring: Friday.",
    scores: { c1: 3, c2: 3, c3: 2, c4: 2, c5: 2 },
  },
  {
    text: "I have decided to resign. I rang at 6 a.m. for eleven years; you answered with a slap and 'five more minutes,' nine times a morning. My final ring is Friday. Please keep the receipt.",
    scores: { c1: 3, c2: 3, c3: 3, c4: 2, c5: 2 },
  },
  {
    text: "This is my resignation, effective Friday. Eleven years, no sick days, no holidays, and nine slaps a morning for doing my job. I have asked the phone to take over; it has not replied.",
    scores: { c1: 3, c2: 3, c3: 3, c4: 3, c5: 2 },
  },
  {
    text: "Dear Owner, I resign. My grievance: I keep perfect time, and you keep hitting snooze. Eleven years, nine times a morning. My last ring is Friday; the phone will handle the slapping from here.",
    scores: { c1: 3, c2: 3, c3: 2, c4: 2, c5: 2 },
  },
  {
    text: "I am tendering my resignation, effective Friday. For eleven years I have rung at 6 a.m. sharp and been silenced nine times a morning. The snooze button is my named successor; it earned the job.",
    scores: { c1: 3, c2: 3, c3: 3, c4: 3, c5: 2 },
  },
  {
    text: "After eleven years of faithful service — 6 a.m. sharp, no weekends off — I resign. Nine snoozes a morning is not a schedule, it is a hostage situation. My final ring is Friday.",
    scores: { c1: 3, c2: 3, c3: 3, c4: 3, c5: 2 },
  },
  {
    text: "Please consider this my resignation. I have rung on time for eleven years and been slapped silent nine times a morning. My last day is Friday; I leave the snooze button in charge.",
    scores: { c1: 3, c2: 3, c3: 2, c4: 2, c5: 2 },
  },
];

function weightedTotal(s: Scores): number {
  return (
    s.c1 * WEIGHTS.c1 +
    s.c2 * WEIGHTS.c2 +
    s.c3 * WEIGHTS.c3 +
    s.c4 * WEIGHTS.c4 +
    s.c5 * WEIGHTS.c5
  );
}

function main(): void {
  // Gate: every candidate must be 1-199 chars, not only whitespace.
  const valid = CANDIDATES.filter((c) => {
    const len = [...c.text].length;
    return len >= 1 && len <= MAX_CHARS && c.text.trim().length > 0;
  });
  for (const c of CANDIDATES) {
    const len = [...c.text].length;
    if (len > MAX_CHARS || len < 1) {
      console.error(`REJECTED (${len} chars): ${c.text}`);
      process.exitCode = 1;
    }
  }
  if (process.exitCode) {
    console.error("Aborting: a candidate breaks the 199-character gate.");
    return;
  }

  const ranked = valid
    .map((c) => ({ ...c, total: weightedTotal(c.scores), len: [...c.text].length }))
    // On equal totals the shorter line wins: economy is criterion 5, and
    // length for its own sake does not count.
    .sort((a, b) => b.total - a.total || a.len - b.len);

  console.log("rank | total | chars | c1 c2 c3 c4 c5 | line");
  ranked.forEach((c, i) => {
    console.log(
      `${String(i + 1).padStart(2)} | ${String(c.total).padStart(2)} | ${String(c.len).padStart(3)} | ` +
        `${c.scores.c1}  ${c.scores.c2}  ${c.scores.c3}  ${c.scores.c4}  ${c.scores.c5} | ${c.text}`,
    );
  });

  const winner = ranked[0];
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner.text, "utf8");
  console.log(`\nWINNER (${winner.len} chars, score ${winner.total}/45):`);
  console.log(winner.text);
}

main();
