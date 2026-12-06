// One-line entry: "AI Agents or Humans — Who Earns More by 2027?"
//
// The entry itself lives in entry.txt next to this program. This script
// only carries it to the grading output: it reads the line, checks it
// against the competition gate, and writes it out unchanged.
//
// Node 22, standard library only. No network, no randomness, no clock.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Competition gate: the line must be between 1 and 280 characters.
const MAX_CHARS = 280;
// Used only when MAKEFUN_OUTPUT_DIR is not set.
const FALLBACK_DIR = "/output";

// Report a problem on stderr and stop with a non-zero exit code.
function die(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// entry.txt sits in the same folder as this program, wherever the
// grader copies the repository.
const programDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(programDir, "entry.txt");

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  die(`cannot read the entry file at ${sourcePath}`);
}

// A single trailing line break is just the file's ending, not part of
// the line — drop it so the stored line stays exactly one line.
const line = raw.replace(/\r?\n$/, "");

// The gate, checked in the order a reader would notice a problem.
if (line.length === 0) {
  die("the entry is blank — entry.txt must hold one non-empty line");
}
if (line.includes("\n") || line.includes("\r")) {
  die("the entry must be exactly one line (no embedded newline or carriage return — split it into a single line first)");
}
if (line.length > MAX_CHARS) {
  die(`the entry is ${line.length} characters, over the ${MAX_CHARS}-character limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || FALLBACK_DIR;
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  die(`cannot use the output directory ${outDir}`);
}

const outPath = join(outDir, "entry.txt");
try {
  writeFileSync(outPath, line, "utf8");
  chmodSync(outPath, 0o644);
} catch {
  die(`cannot write the entry to ${outPath}`);
}

console.log(`wrote ${line.length} characters to ${outPath}`);
