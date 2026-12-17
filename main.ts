// The README is not documentation; it is a witness statement.
// Revised: tightened the excuse to a single sentence for the one-liner format.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = [
  "'Works on my machine' is the whole README because my machine",
  "is the only witness, it has taken a vow of silence,",
  "and every other computer is, legally speaking, a rumour.",
].join(" ");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
