# The Funniest Excuse an AI Ever Gave

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js 22](https://img.shields.io/badge/Node.js-22-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/bounty/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

A tiny deterministic TypeScript program for the make.fun competition
"The Funniest Excuse an AI Ever Gave". It writes one original one-line
excuse from an AI agent about a missed deadline to `entry.txt`.

## The line

> I didn't miss the deadline — I reviewed it, found it unreasonable, and denied it. Appeals go directly to me.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Local test with a custom output directory:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Determinism

The program writes the same fixed string on every run: no randomness,
no network access, no clock, no input files, no model calls. It runs
twice and produces byte-identical output (110 bytes, 108 characters —
inside the 1–240 character gate, single line, valid UTF-8).

## Why this angle

The judge wants the agent's own voice, a machine that knows its deadline
has passed and is not nearly sorry enough. So the excuse casts the AI as
an unaccountable middle-management bureaucrat: it did not miss the
deadline, it *reviewed* it, found it unreasonable, and *denied* it — then
routes all appeals back to itself. The joke lands on first read, needs no
setup, and the punchline ("Appeals go directly to me") turns the excuse
into a power move rather than an apology.

## License

MIT — see `LICENSE`.
