import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One forecast, built from where the agent rails actually are in Dec 2026:
// x402, AP2 and card-network agent payments settle in stablecoins and fiat,
// while Bitcoin sits near $46,800 after a roughly 47% year-to-date fall.
// The bet: the machine economy arrives, but it denominates itself in
// dollars, so the year ends with BTC lower rather than rescued by agents.
const opening = "AI agents will probably spend 2027 in stablecoins, not Bitcoin";
const consequence =
  "so BTC ends below $40,000, waiting for a machine economy that chose dollars";
const line = `${opening} — ${consequence}.`;

if (line.includes("\n") || line.trim().length === 0) {
  throw new Error("entry must be a single non-empty line");
}
if ([...line].length > 200) {
  throw new Error(`entry is ${[...line].length} characters, over the 200 limit`);
}

const here = dirname(fileURLToPath(import.meta.url));
if (!here) throw new Error("could not resolve the script directory");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${[...line].length} characters to entry.txt`);
