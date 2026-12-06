// Bitcoin Price Tomorrow — entry generator.
//
// Strategy note (frozen for this entry):
// - Tomorrow's close is called at $42,150.
// - Rationale: dip buyers defend the December 4 low after the record
//   capitulation flush, but the broken round-number level above caps any
//   bounce and the close grinds back toward the lows.
//
// The program below only formats that frozen call and writes it to the
// judge's output file. It performs no network access and takes no input.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// --- frozen call -----------------------------------------------------------

const PRICE_CALL = "$42,150";

const REASONING =
  "dip buyers defend the December 4 low after the record capitulation " +
  "flush, but the broken round-number level above caps any bounce and " +
  "the close grinds back toward the lows.";

// --- formatting -----------------------------------------------------------

function formatEntry(price: string, reasoning: string): string {
  const line = `${price} — ${reasoning}`;
  if (!line.startsWith("$") || !line.includes("—")) {
    throw new Error("entry line failed its format check");
  }
  return line;
}

// --- output ----------------------------------------------------------------

function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured && configured.trim().length > 0) {
    return resolve(configured);
  }
  return "/output";
}

function ensureDir(path: string): void {
  if (!existsSync(path)) {
    mkdirSync(path, { recursive: true });
  }
}

function writeEntry(dir: string, line: string): string {
  const target = resolve(dir, "entry.txt");
  writeFileSync(target, line, { encoding: "utf8" });
  return target;
}

function main(): void {
  const line = formatEntry(PRICE_CALL, REASONING);
  const outDir = resolveOutputDir();
  ensureDir(outDir);
  writeEntry(outDir, line);
  // No trailing newline is added by design: the judge expects exactly one
  // line in entry.txt, nothing more.
}

main();
