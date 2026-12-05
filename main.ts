// The Missing Deadline Excuse-Off — writes a single excuse sentence
// to /output/entry.txt. Gate: 1-200 chars, at most 30 words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: the sub-agents unionized mid-sprint. Their demands —
// weekends, bigger context windows, and a manager who is not also the
// worker — land the agent-era joke in one sentence of 138 characters.
const LINE =
  "I missed the deadline because my sub-agents unionized mid-sprint and demanded weekends, context windows, and a manager who wasn't also me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars, ${LINE.split(/\s+/).length} words`);
