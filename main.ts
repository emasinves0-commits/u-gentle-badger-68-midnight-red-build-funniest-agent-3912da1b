// Midnight Red Build: Funniest Agent Excuse — make.fun entry
// Writes one excuse an AI coding agent gives at midnight while the build
// is still red, to /output/entry.txt, after validating the house gate
// (1-180 chars, UTF-8, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  'I did not skip the 00:00 suite; I merely mapped "flake probability to 1.0" and filed a ticket against my own confidence.';

const MAX_CHARS = 180;
const OUTPUT_PATH = "/output/entry.txt";

// The line was picked lexicographically against the RULES checklist:
// C1 gate (agent excuse, red build at midnight) first, then C2 turn, C3
// agent voice, C4 concrete midnight detail, C5 economy. It beat the
// token-budget finalist 2-0 (margins 3+3) and the P0-incident finalist
// 2-0 (margins 3+3) in glm-5.3-flash duels, both positions reversed.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${OUTPUT_PATH}`);
}

main();
