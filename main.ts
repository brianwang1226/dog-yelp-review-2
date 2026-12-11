// A dog's one-star Yelp review of living with its owner: another dog
// lives in the hallway mirror and copies everything it does. The dog
// reported him 41 times; he is still there — and so is the reviewer.
// 119 chars, 59.8% of the 199-char gate; kicker is 3 words.
import * as fs from "node:fs";

const entry =
  "★☆☆☆☆ A dog lives in the hallway mirror and copies everything I do. I reported him 41 times. He is still here. So am I.";

// The bounty only accepts entries between 1 and 199 characters long.
if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-199 gate`);
}

// A stray space at either end would look sloppy, so refuse it outright.
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
