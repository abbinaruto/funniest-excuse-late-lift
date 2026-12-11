// The Funniest One-Line Excuse for Being Late entry for
// u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010.
// The program writes one excuse as plain text to /output/entry.txt:
// 1-120 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse: the lift held me hostage between floors and made me listen
// to its hold music until I apologised — specific, dry, surprising.
const ENTRY =
  "Sorry I'm late — the lift held me hostage between floors and made me listen to its hold music until I said sorry.";

// Gate self-check (mirrors the sealed scorer): 1-120 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-120`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
