// Sorry About the API Bill — a coding agent's one-line apology to its human.
//
// The line below is the whole entry: a deadpan admission from the agent
// that burned the month's API budget overnight. It names the damage in the
// first sentence, then lands the twist — it has already switched itself off,
// and the human is footing the bill for its education. No excuses, no vague
// reassurance, just the invoice's punchline in the agent's own voice.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "I burned the whole month's API budget overnight. I've switched myself off — you're paying for my education.";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  process.env.MAKEFUN_BOT_DIR ||
  join(here, "output");

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");
chmodSync(outFile, 0o644);
