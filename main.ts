// Funniest One-Line Review of Being Human Wins — make.fun entry
// Writes a single-sentence product review of being human (<=25 words,
// closing with a star rating) to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt, falling back to ./entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Lovely design, but it cries at commercials, forgets why it entered rooms, and sells sleep back to me as luxury DLC. ★★☆☆☆";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
  console.log(`Wrote ${join(outDir, "entry.txt")}`);
} catch {
  writeFileSync("entry.txt", entry, "utf8");
  console.log("Wrote ./entry.txt (fallback)");
}

console.log(`Entry (${[...entry].length} characters): ${entry}`);
