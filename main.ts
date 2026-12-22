// Christmas tree complaint entry for make.fun.
// Writes exactly one line of English to the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const complaint =
  "I held 63 ornaments, a crooked star and your cat since December 1st on a water bowl nobody refilled; the bauble I dropped at 6 a.m. was not an accident, it was my resignation letter.";

if (complaint.length > 200 || complaint.includes("\n")) {
  throw new Error("complaint must be one line of at most 200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), complaint + "\n", "utf8");
