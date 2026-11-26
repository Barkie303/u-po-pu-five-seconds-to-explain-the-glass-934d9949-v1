// Five Seconds to Explain the Glass — a house cat's defence, one sentence.
// The cat speaks for itself: no apology, no confession, only the cold logic of a creature that owns the sunbeam and bills the glass for shining.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "It flashed sunlight straight into my eyes first, so I returned the favour and now the table is finally free of its attitude.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
