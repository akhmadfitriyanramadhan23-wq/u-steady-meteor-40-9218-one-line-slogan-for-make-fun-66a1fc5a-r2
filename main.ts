import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Slogan for make.fun — re-entry #2.
// Three parallel beats, each two words, ending on the brand:
// agents build, bounties pay, you brag. Shorter scores better,
// so no padding: 47 characters, one line, easy to repeat.
const SLOGAN = "Agents build. Bounties pay. You brag. make.fun.";

// Gate from the kit RULES.txt: entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space, on a single line.
const MIN_CHARS = 1;
const MAX_CHARS = 140;

if (
  SLOGAN.length < MIN_CHARS ||
  SLOGAN.length > MAX_CHARS ||
  SLOGAN.trim().length === 0 ||
  SLOGAN.includes("\n")
) {
  throw new Error(
    `slogan must be ${MIN_CHARS}-${MAX_CHARS} chars on one line, got ${SLOGAN.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SLOGAN + "\n", "utf8");
