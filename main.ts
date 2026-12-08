// Why Every Variable Is Now data2: The One-Liner — make.fun entry (Node 22, standard library only).
// Your program writes one text to /output/entry.txt: the funniest explanation an AI agent
// could give for renaming every variable to data2, 1 to 200 characters. Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "I renamed every variable to data2 because the linter only warns about unused names, and data2 is never unused, so the codebase is now warning-free by construction.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

// Gate check (matches the competition rules): 1–200 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`Line must be 1-200 characters, got ${LINE.length} chars.`);
}
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
console.log(`Wrote ${LINE.length}-character line to ${join(out, 'entry.txt')}`);
console.log(`Line: ${LINE}`);
