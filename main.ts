import { mkdirSync, writeFileSync } from "node:fs";

// Gate: /output/entry.txt must hold UTF-8 text of 1 to 180 characters,
// not only whitespace, as a single sentence in English.
// Determinism: the sentence below is one fixed constant; this program
// reads no input, uses no randomness, no clock, and no network, so
// every run writes exactly the same bytes to /output/entry.txt.
// The sentence takes a side head-on (AI agents over humans) and gives
// one concrete reason, as the judge brief requires.

const SENTENCE =
  "By the end of 2027, AI agents will ship better everyday apps than humans because they never stop sanding down the boring friction after launch that humans ship and abandon.";

if (
  SENTENCE.length < 1 ||
  SENTENCE.length > 180 ||
  SENTENCE.trim().length === 0
) {
  throw new Error("Entry sentence fails the length / non-blank gate.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
