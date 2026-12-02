// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// The Dinner Table Argument Line: one sentence, 1-180 characters,
// written to /output/entry.txt for the sealed gate scorer. Stdout
// alone is not scored, so the file write below is the actual entry.
const MAX_CHARS = 180;
const MIN_CHARS = 1;
const MAX_WORDS = 25;

// The leftover-sandwich take is a real dinner-table fight: it demotes
// the whole hot Thanksgiving meal to a rehearsal for a cold sandwich,
// which gives everyone at the table something to defend or attack.
// "Expensive first draft" is the turn: it prices the hours of cooking
// against a sandwich assembled cold from the fridge the next day.
const line =
  "The cold leftover sandwich is the real Thanksgiving dinner; the hot turkey was just an expensive first draft.";

// Judge criterion 1 is a real unpopular food opinion, so guard that the
// line actually names food and takes a side, not just a mood.
const FOOD_TERMS = ["sandwich", "thanksgiving", "turkey", "dinner"];
const SIDE_TERMS = ["real", "just"];

// Count code points so the check matches how the gate counts characters.
const charCount = [...line].length;
const wordCount = line.split(/\s+/).filter(Boolean).length;

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

if (charCount < MIN_CHARS) fail("line is empty");
if (charCount > MAX_CHARS) {
  fail(`line is ${charCount} characters, over the ${MAX_CHARS} limit`);
}
if (wordCount > MAX_WORDS) {
  fail(`line is ${wordCount} words, over the ${MAX_WORDS} limit`);
}
if (line.includes("\n") || line.includes("\r")) {
  fail("line must be a single line with no newline characters");
}
if (line.trim().length === 0) fail("line is only whitespace");
if (line.startsWith(" ") || line.endsWith(" ")) {
  fail("line must not start or end with a space");
}
if (!/[.!?]$/.test(line)) {
  fail("line must end with terminal punctuation (. ! or ?)");
}
// Single sentence: no sentence-ending punctuation before the final mark.
if (/[.!?]\s/.test(line.slice(0, -1))) {
  fail("line must be a single sentence");
}
const lower = line.toLowerCase();
if (!FOOD_TERMS.some((term) => lower.includes(term))) {
  fail("line must name a food, dish, or meal");
}
if (!SIDE_TERMS.some((term) => lower.includes(term))) {
  fail("line must take a side, not just describe food");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
console.log(
  `OK: ${charCount}/${MAX_CHARS} characters, ${wordCount}/${MAX_WORDS} words, written to /output/entry.txt`,
);
