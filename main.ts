// The Dinner Table Argument Line — make.fun entry
// Writes one sharp, funny sentence arguing an unpopular food opinion
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).

import fs from "node:fs";
import path from "node:path";

const LINE = "The turkey is dry every single year, and we only keep making it because nobody wants to admit it.";

// The gate: 1-180 chars, not only whitespace, single line, ends with a period.
function validate(text) {
  if (typeof text !== "string") return false;
  if (text.length < 1 || text.length > 180) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  if (!text.endsWith(".")) return false;
  return true;
}

// Write the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
function main() {
  if (!validate(LINE)) {
    console.error("entry failed validation");
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
  console.log("wrote entry.txt (" + LINE.length + " chars)");
}

main();
