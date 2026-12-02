// The Alarm Clock's Funniest Excuse — make.fun entry
// Writes one short line to /output/entry.txt: the excuse spoken by the alarm
// clock itself for failing to wake its owner. The clock did ring — the owner
// kept hitting it, so by the end the missed wake-up is the owner's problem.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I rang. You hit me. I rang again. You hit me harder. At some point, this is a you problem.";
const MAX_CHARS = 100;

const length = [...LINE].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
