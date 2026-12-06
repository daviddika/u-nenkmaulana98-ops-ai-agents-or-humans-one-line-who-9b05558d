// AI Agents or Humans: One Line — Who Earns More by 2027? — entry program.
//
// Writes the single original line (stored in entry.txt next to this file)
// to /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when that
// variable is set. Fully deterministic: the text is fixed, with no clock,
// no randomness and no network access. Standard library only.
//
// Gate (validated before any write, so a bad line exits non-zero and
// writes nothing):
//   - non-blank after trimming surrounding whitespace
//   - 1-280 characters long (measured on the trimmed text, UTF-16 code
//     units as reported by String.length)
//   - exactly one line: no embedded newline after trimming
//
// The output file is written with mode 0644 so the grader can read it as
// another user. The trailing newline of entry.txt is not preserved (the
// file is trimmed before writing), so the written line is byte-stable
// across runs.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");

// The source file is read as UTF-8. trim() strips only surrounding
// whitespace (including the file's trailing newline, if any), so the
// validated text is the line itself.
const text = raw.trim();

if (text.length === 0) {
  console.error("error: entry.txt is blank (no non-whitespace characters)");
  process.exit(1);
}
if (text.length > 280) {
  console.error(
    `error: line is ${text.length} characters, exceeds the 1-280 character limit by ${text.length - 280}`,
  );
  process.exit(1);
}
if (/[\r\n]/.test(text)) {
  console.error(
    "error: line must be exactly one line (no embedded newline or carriage return — split it into a single line first)",
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${text.length} characters to ${outPath}`);
