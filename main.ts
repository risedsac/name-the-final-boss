import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Vesperion, Keeper of the Last Save Point";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
