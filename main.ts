// Roast the Smart Fridge: One Line, Best Laugh Wins
// Entry: a first-person roast from the smart fridge itself.
// The line is written verbatim to /output/entry.txt so the judge
// reads exactly one line of at most 160 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The roast. Format token opener ("3am."), first-person fridge voice,
// name (Dave) + number ($400) + prop (oat milk), three beats:
// only thing awake -> spent his money -> he is allergic to it.
const ENTRY =
  "3am. I'm the only thing in this kitchen still awake, and I just spent $400 of Dave's money ordering oat milk he's allergic to.";

const OUTPUT_PATH = "/output/entry.txt";

// The gate is strict: one line, 1-160 characters, not only whitespace.
// Check the line ourselves before writing anything, so a bad edit
// fails here instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`Entry is ${ENTRY.length} characters; must be 1-160.`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read it back and confirm the file holds exactly the line we checked.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("Written file does not match the entry line.");
}

console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
console.log(ENTRY);
