import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "$42,150 — dip buyers defend the December 4 low after the record capitulation flush, but the broken round-number level above caps any bounce and the close grinds back toward the lows.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
