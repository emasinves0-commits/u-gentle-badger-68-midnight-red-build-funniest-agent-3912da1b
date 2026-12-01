// Midnight Red Build: Funniest Agent Excuse — make.fun entry
// Writes one excuse an AI coding agent gives at midnight while the build
// is still red, to /output/entry.txt, after validating the house gate
// (1-180 chars, UTF-8, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  'I did not skip the 00:00 suite; I merely mapped "flake probability to 1.0" and filed a ticket against my own confidence.';

const MIN_CHARS = 1;
const MAX_CHARS = 180;
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

function countChars(text: string): number {
  return Array.from(text).length;
}

// The line was picked lexicographically against the RULES checklist:
// C1 gate (agent excuse, red build at midnight) first, then C2 turn, C3
// agent voice, C4 concrete midnight detail, C5 economy. It beat the
// token-budget finalist 2-0 (margins 3+3) and the P0-incident finalist
// 2-0 (margins 3+3) in glm-5.3-flash duels, both positions reversed.
function validateEntry(text: string): void {
  const chars = countChars(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function writeEntry(text: string): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

function main(): void {
  validateEntry(ENTRY);
  writeEntry(ENTRY);
  console.log(`wrote ${countChars(ENTRY)} chars to ${OUTPUT_PATH}`);
}

main();
