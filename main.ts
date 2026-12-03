// drama-queen-houseplant — make.fun "Drama Queen Houseplant"
// (u-adzinsyariif-drama-queen-houseplant-8e43dba3)
// Gate: /output/entry.txt is UTF-8, 1-140 characters, not whitespace-only.
// Judge order: on-subject neglected-plant complaint first, then higher
// stakes (betrayal, doom, wounded dignity, accusation), then a real laugh
// (deadpan, absurd precision, end turn; not a pun alone), then one clear
// voice, then a fresh angle that stays clear at a glance.
// Revision (final): the brave line wins the internal duel. The safe
// break-up draft accused well but stayed a mild, familiar complaint.
// The brave decision: the plant is not asking for water any more, it
// is already dead and reading its will — absurd precision (Day 19,
// a tap three feet away), wounded dignity (the cactus inherits the
// pot), open accusation (you inherit only guilt), and the whole line
// turns on one final word, the tap's order and the plant's last
// word at once: "turn." Higher stakes, bigger laugh, one voice.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Day 19, no water: my will is in fallen leaves — the cactus gets my pot, you get the guilt, the tap three feet away gets my last word: turn.";

const OUTPUT_PATH = "/output/entry.txt";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`ENTRY must be 1-140 characters, got ${ENTRY.length}`);
}
if (/[\n\r]/.test(ENTRY)) throw new Error("ENTRY must be a single line");
if (ENTRY.trim().length === 0) throw new Error("ENTRY must not be blank");
if (ENTRY !== ENTRY.trim()) throw new Error("ENTRY must be trimmed");

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

const roundTrip = readFileSync(OUTPUT_PATH, "utf8");
if (roundTrip !== ENTRY) throw new Error("Round-trip verification failed");
console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
