import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_LINE =
  "Avocado blended with chocolate condensed milk sounds like a salad that lost a bet — until the fat carries the cocoa like it was always dessert.";

const DEFAULT_OUTPUT_PATH = "/output/entry.txt";
const MAX_ENTRY_CHARS = 199;

function resolveOutputPath(argv: string[]): string {
  const idx = argv.indexOf("--out");
  if (idx !== -1 && argv[idx + 1]) {
    return argv[idx + 1];
  }
  return DEFAULT_OUTPUT_PATH;
}

function buildPayload(line: string): Buffer {
  const charCount = [...line].length;
  if (charCount < 1 || charCount > MAX_ENTRY_CHARS || line.trim().length === 0) {
    throw new Error(`Invalid entry line length: ${charCount} (must be 1..${MAX_ENTRY_CHARS})`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Entry line must be a single line");
  }
  return Buffer.from(`${line}\n`, "utf8");
}

function main(): void {
  const outputPath = resolveOutputPath(process.argv.slice(2));
  const payload = buildPayload(ENTRY_LINE);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, payload, { mode: 0o644 });
}

main();
