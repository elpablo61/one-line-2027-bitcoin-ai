import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line forecast: a specific, checkable end-2027 claim — Bitcoin above
// $100k, driven by AI agents settling in BTC — with confidence stated plainly
// and honestly hedged, not hyped.
const entry =
  "By end-2027, I expect Bitcoin above $100,000 (roughly 60% likely) as AI agents routinely settle compute and data bills in BTC, making machine-to-machine settlement its everyday use.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
