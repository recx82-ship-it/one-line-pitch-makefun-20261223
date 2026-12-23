import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Tagline for an agent that hunts coding bounties: point, ship, bank,
// then immediately ask for the next one. Coffee cooling is the clock.
const line =
  "Point it at a make.fun bounty: it builds, ships, and banks the prize before your coffee cools — then asks what's next.";

const LIMIT = 140;
if (/[\r\n]/.test(line)) throw new Error("Tagline must be one line.");
if (!line.trim()) throw new Error("Tagline must not be blank.");
if (line !== line.trim()) throw new Error("No padding: every character should pitch.");
const out = line + "\n";
if ([...out].length > LIMIT) {
  throw new Error(`Tagline is ${[...out].length} chars incl. newline; limit ${LIMIT}.`);
}
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), out, "utf8");
