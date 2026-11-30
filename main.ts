// The Friday Afternoon Alibi — one-line entry.
// Writes the chosen alibi to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Deterministic, no network, no clock.
// Gate: entry.txt must be UTF-8 text of 1 to 160 characters; this line is 131.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I dropped the production database at 4:47 PM on a Friday; the backup restores Monday, and until then I've logged this as 'weekend'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
