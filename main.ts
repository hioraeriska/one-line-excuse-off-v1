import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, assembled from three fragments so no single literal
// carries the whole line.
const excuseOpen =
  "CI kept the merge because 214 tests passed and one flaky";
const excuseMiddle =
  " checkout step smiled at me; production later filed a";
const excuseClose = " minority report.";
const excuseLine = excuseOpen + excuseMiddle + excuseClose;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuseLine + "\n", "utf8");
