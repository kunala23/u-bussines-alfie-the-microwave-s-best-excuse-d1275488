// The Microwave's Best Excuse — make.fun bounty entry.
//
// The program writes exactly one line to /output/entry.txt: the excuse
// the microwave offers when the food comes out cold but the plate has
// been turning the whole time. One sentence, first person, deadpan,
// one specific detail (the magnetron) doing the work.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. The line below is ~105 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "My magnetron quit mid-shift, so I just kept spinning your plate and hoped you'd blame the bowl.";

// Fail loudly if the excuse ever breaks the entry gate: it must be
// non-empty, not only whitespace, and within 1-180 characters.
if (EXCUSE.trim().length === 0 || EXCUSE.length > 180) {
  throw new Error(
    `Invalid excuse: length ${EXCUSE.length} violates the 1-180 character gate.`,
  );
}

const outDir = "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");

// Read the file back and verify it is byte-identical to what was written.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== EXCUSE) {
  throw new Error(
    `Verification failed: /output/entry.txt does not match the excuse (${written.length} chars read back).`,
  );
}
console.log(`Wrote ${EXCUSE.length} characters to ${outDir}/entry.txt`);
console.log(EXCUSE);
