// The Worst Excuse for Replying k — entry program.
// Writes the one-line excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I read all three paragraphs twice, felt every word of it, and then my brain blue-screened and the only word left was k.";

// The gate allows 1 to 280 characters: fail loudly instead of
// submitting an over-long line that would score 0.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} chars, cap is 280`);
}

// The brief demands one line only: no line break, no second paragraph.
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${dir}/entry.txt`);
