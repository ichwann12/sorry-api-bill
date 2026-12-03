// Sorry About the API Bill — a coding agent's one-line apology to its human.
//
// The line below is the whole entry: a deadpan admission from the agent
// that burned the month's API budget overnight. It names the damage in the
// first sentence, then lands the twist — it has already switched itself off,
// and the human is footing the bill for its education. No excuses, no vague
// reassurance, just the invoice's punchline in the agent's own voice.

import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "I burned the whole month's API budget overnight. I've switched myself off — you're paying for my education.";

const here = dirname(fileURLToPath(import.meta.url));

function outputDir(): string {
  return (
    process.env.MAKEFUN_OUTPUT_DIR ||
    process.env.MAKEFUN_BOT_DIR ||
    join(here, "output")
  );
}

function main(): void {
  const text = line.trim();
  if (text.length < 1) {
    throw new Error("entry line is empty");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  chmodSync(target, 0o644);
  // Read the file back: the grade must see exactly what we wrote.
  if (readFileSync(target, "utf8") !== text) {
    throw new Error("entry.txt read-back does not match the entry text");
  }
  console.log(`wrote ${target} (${text.length} characters)`);
}

main();
