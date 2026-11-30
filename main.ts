// Defend Your Weirdest Food Combo in One Line
// Entry program: writes a single-line defense of a strange food pairing
// to /output/entry.txt. Deterministic: the same line on every run.
//
// The pairing: soy sauce poured over vanilla ice cream. Weird to most
// readers, but real: salt sharpens sweetness, umami deepens it, and the
// cold cream carries both. The line argues the case on flavor logic
// (salt + umami + cold), not on shock value, and closes with a joke
// that reframes the familiar (salted caramel) as the immature version
// of what soy sauce already is.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Soy sauce on vanilla ice cream works because the salt makes the sweet louder, the umami gives it a past life, and one spoonful proves dessert was only ever salted caramel waiting to grow up.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
