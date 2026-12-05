// One Line to Your Past Self Before That Trade — make.fun entry.
// Writes one line, byte-exact, to entry.txt inside the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: keep it a single line — no trailing newline is written
// to entry.txt, so the file content is exactly this string, byte for byte.
const line =
  "Don't 50x-long that coin at $4.20 - it's $0.03 by March, and you're still holding the bag at Christmas.";

// Contest gate: 1-280 characters, not only whitespace, and a single line
// (no newline characters — the entry must be exactly one line).
// Fail loudly if violated, so a bad line never ships silently.
if (
  line.length < 1 ||
  line.length > 280 ||
  line.trim().length === 0 ||
  line.includes("\n") ||
  line.includes("\r")
) {
  console.error(
    `line invalid: ${line.length} chars (need 1-280, non-blank, single line)`,
  );
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
