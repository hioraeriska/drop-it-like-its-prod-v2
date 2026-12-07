// Drop It Like It's Prod v2: writes one excuse line to entry.txt.
// Node 22, standard library only. No network, no arguments.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "The failover test passed in staging at 03:00 sharp, I ran it in prod, " +
  "the primary vanished, the replica took over, and the replica was also me. Surprise.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
