// Your Dog's One-Line Yelp Review of Living With You
// A one-star review from the dog: the house has a second dog living in
// the hallway mirror who mimics the owner. The
// reviewer has complained through the proper channels and lost.
import * as fs from "node:fs";

const entry =
  "One star. A second dog lives in the hallway mirror and copies my owner. I've filed 14 complaints. He's still here. So am I.";

if ([...entry].length < 1 || [...entry].length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${[...entry].length}`);
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, entry);
console.log(`wrote ${[...entry].length} chars to ${outDir}/entry.txt`);
