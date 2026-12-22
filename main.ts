// The Christmas Tree's Complaint — writes one line (<=200 chars) in the tree's voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Since December 1st I've held Grandma's glass pickle, a crooked star and 400 blinking lights on one sip of water — tell me again why the cat gets a stocking.";

// Gate guard: the sealed scorer accepts 1 to 200 Unicode characters, not
// only white space, and the task asks for one line, so reject line breaks too.
const MAX_CHARS = 200;
const charCount = [...text].length;
if (charCount < 1 || charCount > MAX_CHARS || text.trim().length === 0 || /[\r\n]/.test(text)) {
  throw new Error(`entry must be 1 to ${MAX_CHARS} characters on one line, got ${charCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
