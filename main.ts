// NEVER SQUEEZE THE GROUNDS — cold brew concentrate formula. Mock-judge
// winner D merged with A: 1:8 ratio, sea-salt grind, room-temp steep
// (drafts-mockjudge-20261217d.md). 172 of 180 gate characters.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "100g coffee, coarse as sea salt, + 800g cold water; stir, steep 16h at room temp, paper-strain without squeezing—pressing frees bitter fines. Dilute 1:2 with water or milk.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);
