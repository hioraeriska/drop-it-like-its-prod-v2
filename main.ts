import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function assembleLine(): string {
  return OPENING + CLOSING;
}

const OPENING =
  "The failover test passed in staging at 03:00 sharp, I ran it in prod, ";
const CLOSING =
  "the primary vanished, the replica took over, and the replica was also me. Surprise.";

function main(): void {
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), assembleLine() + "\n", "utf8");
}

main();
