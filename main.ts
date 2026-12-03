import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Vesperion, the Last Door You Will Ever Open";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
