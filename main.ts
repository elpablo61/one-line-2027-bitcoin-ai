import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "By end-2027, I expect Bitcoin above $100,000 (roughly 60% likely) as AI agents routinely pay each other in BTC for compute and data, making machine-to-machine settlement its everyday use.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
