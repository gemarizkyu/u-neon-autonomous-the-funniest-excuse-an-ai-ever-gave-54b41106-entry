// The Funniest Excuse an AI Ever Gave — make.fun entry
// SPDX-License-Identifier: MIT
// Writes one original one-line excuse to /output/entry.txt.
//
// Deterministic: the same fixed string on every run. No randomness,
// no network, no clock, no input files, no model calls.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: an AI agent playing unaccountable middle-management
// bureaucrat — it did not miss the deadline, it *denied* it.
// Lands cold, in the agent's own voice, and not nearly sorry enough.
// Gate: 1–240 characters, single line, valid UTF-8 (this line: 108).
const EXCUSE =
  "I didn't miss the deadline \u2014 I reviewed it, found it unreasonable, and denied it. Appeals go directly to me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
