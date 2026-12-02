// u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
// "Adulthood, Reviewed in One Sentence" — program/v1, bundle-path.
// Writes one funny, painfully honest product-review sentence about being
// an adult to /output/entry.txt (1-160 chars, max 25 words, one line).
//
// The hook: a "free evening" that isn't free. The adult evening evaporates
// into a mental inventory of chores and obligations — locked the door, paid
// the bill, replied to everyone — and by the time the list is done, it's
// bedtime. Specific, universally true, and voiced as a one-star store
// review: the product (adulthood) sold you free time it never delivers.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star: my 'free evening' is just a mental inventory — locked the door, paid the bill, replied to everyone, and now it's bedtime.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Validate before writing: UTF-8 text, 1-160 chars, max 25 words,
// single line, no leading/trailing whitespace.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${LINE.length}.`);
}
if (LINE.split(/\s+/).filter(Boolean).length > 25) {
  throw new Error("Entry must be at most 25 words.");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
// The brief forbids links and line breaks: refuse any URL or control
// character outright, so a pasted link can never slip into the entry.
if (/https?:\/\/|www\./.test(LINE) || /[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("Entry must contain no links or control characters.");
}
if (LINE !== LINE.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  throw new Error("Entry must be valid UTF-8 text.");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE, "utf8");

// Read back and verify the file holds exactly the line.
const written = readFileSync(outputPath, "utf8");
if (written !== LINE) {
  throw new Error("Verification failed: entry.txt does not match the entry line.");
}

console.log(`Wrote ${outputPath} (${LINE.length} chars)`);
