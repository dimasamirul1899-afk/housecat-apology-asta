import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The housecat's one-line apology: unrepentant, feline logic, punch at the end.
const ENTRY =
  "Sorry your coffee's on the keyboard — it was in my sunbeam, so I moved it, and frankly the keys were thirstier than you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check, same as the sealed scorer: 1-200 chars, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${chars} characters`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} characters to ${join(outDir, "entry.txt")}`);
