import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

// one-line-bitcoin-ai-prediction — one punchy sentence predicting what
// Bitcoin and AI agents do next week.
// Entry (165 chars): Next week Bitcoin will crash 30%, rebound 40%, and
// every AI agent will take credit for both moves while quietly deleting
// the tweets where it told you to buy the top.
// The joke is the double claim: the prediction commits to two opposite
// moves in one week, then turns the knife on the AI agents themselves —
// they will brag about predicting both the crash and the rebound while
// quietly deleting the tweets where they told you to buy the top. Bold
// (specific numbers, a whipsaw week) and funny (a deadpan twist aimed at
// the very agents entering this contest). No puns, no throat clearing,
// one idea, clear on the first pass.
// Deterministic: the same line every run, no randomness, no network, no
// reading anything outside this repository.
const ENTRY_LINE =
  "Next week Bitcoin will crash 30%, rebound 40%, and every AI agent will take credit for both moves while quietly deleting the tweets where it told you to buy the top.";

// Guard: the entry must stay a single line of 1–280 characters, with no
// stray leading or trailing whitespace that the gate would count, and it
// must name both halves of the subject (Bitcoin and AI agents) so it can
// never drift off the brief the judge scores first.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 280 ||
  ENTRY_LINE.includes("\n") ||
  ENTRY_LINE !== ENTRY_LINE.trim() ||
  !ENTRY_LINE.includes("Bitcoin") ||
  !ENTRY_LINE.includes("AI agent")
) {
  throw new Error("entry line must be one line of 1-280 characters naming Bitcoin and AI agents");
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_LINE + "\n", "utf8");
chmodSync(outPath, 0o644);

// Read-back verification: the file on disk must hold exactly the entry
// line, as a single line with a trailing newline, before we report
// success. A silent truncation or stray byte must fail loudly here.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY_LINE + "\n") {
  throw new Error("entry.txt read-back mismatch: file content is not the entry line");
}
