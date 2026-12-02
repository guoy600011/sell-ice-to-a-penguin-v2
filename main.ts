// Sell Ice to a Penguin in One Line — v2 entry program.
//
// Writes one pitch line to /output/entry.txt: exactly the line and
// nothing else, no trailing newline.
//
// The pitch: a penguin does not need ice for cold, and a pebble is the
// usual proposal gift — so sell the ice as a better proposal ring.
// Brighter than any stone, light to carry on the long waddle home,
// and if she says no it melts, so there is no awkward pebble to ask
// for back. One scene, one reason to buy, one sharp turn at the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Skip the pebble — propose with this ice ring: brighter than any stone, light on the long waddle home, and if she says no, it melts, so you never have to ask for it back.";

// The gate accepts 1 to 199 characters, so fail loudly here instead
// of shipping a line the gate would refuse. The error names the
// actual length, so a future edit knows by how much it missed.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line is ${LINE.length} chars long; the gate accepts 1-199`);
}

// A length check alone does not catch a blank line or a newline
// smuggled inside the line, and the gate rejects both, so check
// those explicitly too.
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single non-blank line");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
