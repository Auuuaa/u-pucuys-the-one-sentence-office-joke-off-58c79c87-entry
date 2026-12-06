// The One-Sentence Office Joke-Off — entry program.
// Writes one original office-life joke, exactly one sentence,
// to /output/entry.txt. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "IT told me to clear my cache, so I deleted my calendar and now nobody can find me for meetings.";

// One sentence, under 200 characters — the competition gate.
if (JOKE.length >= 200 || JOKE.split(".").length !== 2) {
  throw new Error("entry joke fails the one-sentence gate");
}

function entryPath(): string {
  const dir = "/output";
  mkdirSync(dir, { recursive: true });
  return `${dir}/entry.txt`;
}

writeFileSync(entryPath(), JOKE, "utf8");
