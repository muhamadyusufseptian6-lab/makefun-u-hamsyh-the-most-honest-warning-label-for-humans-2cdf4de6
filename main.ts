// The Most Honest Warning Label for Humans — one line, written by this session.
// Deterministic: no input, no randomness, no clock, no network. Same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "WARNING: Contents may say 'I'm fine' while visibly falling apart. Do not shake. Do not ask twice. Will cry at a dog food commercial.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate guard: the bounty caps the label at 180 characters and 25 words.
if (LINE.length > 180 || LINE.split(/\s+/).length > 25) {
  throw new Error("entry exceeds the bounty limits");
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
