import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "v1.0.1: Opened the fridge for a reason; the reason timed out before the door closed.";

if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0 || /[\r\n]/.test(LINE)) {
  throw new Error(`entry line is ${LINE.length} characters; expected one nonblank line of 1–160`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
