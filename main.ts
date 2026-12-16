// The Funniest One-Line Excuse Your Bed Gave for Not Letting You Get Up
// One line, in the bed's own voice: the bed as a therapist who heard
// everything at 11:48 p.m. and is not ending the session early.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  'At 6:17 a.m. my bed said, "You told my pillow everything about Greg at 11:48 p.m., so stay under the warm blanket for your breakthrough; this session is $180 and Monday can wait in the lobby."';

// Gate: one line, 1-280 characters.
if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
