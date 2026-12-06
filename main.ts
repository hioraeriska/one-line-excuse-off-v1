import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "CI kept the merge because 214 tests passed and one flaky checkout step smiled at me; production later filed a minority report.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
