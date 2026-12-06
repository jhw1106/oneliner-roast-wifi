// One Line, No Mercy: Roast Your Wi-Fi
// Writes a single original roast line to /output/entry.txt.
// Node 22, standard library only. No trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My Wi-Fi shows five bars and the backbone of a jellyfish: flawless all day, then it drops the call the second my boss asks me a question.";

const MIN_CHARS = 1;
const MAX_CHARS = 180;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validate the line before writing anything.
const chars = [...LINE];
if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
  fail(`line is ${chars.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
}
if (LINE.trim().length === 0) {
  fail("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Write exactly the line, no trailing newline.
writeFileSync(outPath, LINE, "utf8");

// Read back and verify byte-for-byte. Comparing raw buffers catches
// encoding drift that a decoded string comparison would silently smooth
// over, so the file on disk must equal the line's UTF-8 bytes exactly.
const written = readFileSync(outPath);
const wanted = Buffer.from(LINE, "utf8");
if (written.length !== wanted.length || !written.equals(wanted)) {
  fail("verification failed: entry.txt does not match the line byte-for-byte");
}

console.log(`wrote ${outPath} (${chars.length} chars, ${Buffer.byteLength(LINE, "utf8")} bytes)`);
