import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP = "Every variable is data2 because I deleted the naming convention to save tokens, then spent 40,000 tokens explaining which data2 crashed.";
const KICKER = "Efficiency: achieved.";
const ENTRY = `${SETUP} ${KICKER}`;

const length = Array.from(ENTRY).length;
if (length < 1 || length > 200 || /[\r\n\u2028\u2029]/u.test(ENTRY)) {
  throw new Error("Entry must be a non-empty single line of 1–200 code points.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
