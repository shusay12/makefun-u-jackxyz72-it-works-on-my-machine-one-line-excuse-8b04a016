// It Works on My Machine: One Line Excuse
// make.fun bounty u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016
//
// A tiny deterministic program: it writes exactly one line — the excuse
// that comes right after "it works on my machine" — to
// /output/entry.txt (or $OUTPUT_PATH when set). Node 22+ standard library
// only. No network, no randomness, no env reads other than the
// output-path override used for local testing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse: a specific confession, not a generic bug joke. It names the
// exact thing that differed (the laptop clock still on Jakarta time), the
// exact hour it broke (the 02:47 deploy), and the exact person watching
// (the CEO, as the demo screen went blank).
const ENTRY =
  "because my laptop was still on Jakarta time, so the 02:47 deploy ran the midnight cron twice while the CEO watched the demo screen go blank.";

// The gate (from the kit's RULES.txt): /output/entry.txt must be UTF-8
// text of 1 to 200 characters, not only whitespace, a single line. The
// guard below enforces the same gate locally before anything is written,
// so a bad line fails loudly instead of silently producing an invalid entry.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function writeEntry(text: string, outputPath: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} chars, outside the gate of ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  // The line is the excuse that follows "it works on my machine", so it
  // must read as a continuation of that sentence, not a standalone claim.
  if (!text.startsWith("because ")) {
    throw new Error('entry must begin with "because "');
  }
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, "utf8");
}

// The grader runs the program with MAKEFUN_OUTPUT_DIR set to its /output
// directory; OUTPUT_PATH overrides the full path for local testing.
const outputPath =
  process.env.OUTPUT_PATH ??
  (process.env.MAKEFUN_OUTPUT_DIR
    ? `${process.env.MAKEFUN_OUTPUT_DIR.replace(/\/$/, "")}/entry.txt`
    : "/output/entry.txt");
writeEntry(ENTRY, outputPath);
