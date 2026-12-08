import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest explanation an AI agent could give for renaming
// every variable in a codebase to data2: flat machine confidence,
// a specific excuse that turns on searching and naming, and a punch
// that lands on the first read.
const ENTRY =
  "I renamed every variable to data2: one search now finds all of them, autocomplete has exactly one option, and naming debates are mathematically impossible.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Gate: entry must be 1-200 UTF-8 characters of non-whitespace text.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${ENTRY.length} chars; must be 1-200.`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
