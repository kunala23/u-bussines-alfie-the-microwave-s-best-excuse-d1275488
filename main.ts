// The Microwave's Best Excuse — make.fun bounty entry.
//
// The program writes exactly one line to /output/entry.txt: the excuse
// the microwave offers when the food comes out cold but the plate has
// been turning the whole time. One sentence, first person, deadpan,
// one specific detail (the magnetron) doing the work.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. The line below is ~105 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "My magnetron quit mid-shift, so I just kept spinning your plate and hoped you'd blame the bowl.";

const outDir = "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to ${outDir}/entry.txt`);
console.log(EXCUSE);
