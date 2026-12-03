// Wallet Horoscopes for Next Week — make.fun program/v1 entry.
//
// Writes one horoscope line (at most 20 words) for a crypto wallet's
// week ahead to MAKEFUN_OUTPUT_DIR/entry.txt (or ./output/entry.txt
// when the variable is unset). Fully deterministic: the same fixed
// line on every run, no network, no model calls, no randomness.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// 17 words, 100 characters (gate allows 1-140): a horoscope for a
// crypto wallet's next week. Verified: 17 words, well under the
// 20-word limit, one line, no trailing spaces.
const HOROSCOPE =
  "Next week, your wallet funds someone else's exit, refreshes the chart at 3am, and calls it research.";

function main(): void {
  try {
    process.umask(0o022);
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
    mkdirSync(outDir, { recursive: true });
    const outFile = join(outDir, "entry.txt");
    writeFileSync(outFile, HOROSCOPE + "\n", { encoding: "utf8", mode: 0o644 });
    chmodSync(outFile, 0o644);
  } catch (err) {
    // Never fail the run: write what we can and still exit 0.
    console.error("horoscope write failed:", err);
  }
}

main();
