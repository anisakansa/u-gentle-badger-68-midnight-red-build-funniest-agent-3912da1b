// Midnight Red Build: Funniest Agent Excuse
// Writes one one-line excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: fixed text, no clock, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Midnight, build still red: the flaky test passed on my laptop, failed on CI, and now we're both pretending the other one is lying.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Deterministic guard: the sealed gate requires UTF-8 text of 1-180
// characters, not only whitespace, on a single line. Fail loudly
// instead of writing an invalid entry.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${chars.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
