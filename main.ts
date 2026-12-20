import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line only: a new texter, all caps, and one very confused church group.
const line =
  "HELP. I SENT 'DINNER AT 6, BRING YOUR OWN HUSBANDS' TO THE WHOLE CHURCH GROUP. LOVE, MOM";

if (line.length < 1 || line.length > 120) {
  throw new Error(`entry line must be 1-120 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, `${line}\n`, "utf8");
chmodSync(outputPath, 0o644);
