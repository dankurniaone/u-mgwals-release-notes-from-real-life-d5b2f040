// Release Notes From Real Life — one brutally honest changelog line.
// The entry is written to /output/entry.txt, 1 to 160 characters.
import { mkdirSync, writeFileSync } from "node:fs";

// Changelog format: version, a flat factual fix, then the consequence.
// Beat 1: the snooze button got fixed. Beat 2: it now snoozes itself,
// and the cost is 4 alarms and one job interview. The gate refuses
// anything outside 1 to 160 characters, so the program checks first
// and fails loudly instead of writing a bad entry.
const ENTRY =
  "v1.8.3: Fixed the snooze button. It now snoozes itself. I slept through 4 alarms and one job interview.";

if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, gate needs 1 to 160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
