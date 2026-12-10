# Fastest Digit Counter in Node 22

[![make.fun · Fastest Digit Counter in Node 22](https://make.fun/badge/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310)
[![rank](https://make.fun/badge/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310/GraceTIM57/digit-counter/rank.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310)
[![reward](https://make.fun/badge/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310/GraceTIM57/digit-counter/reward.svg)](https://make.fun/bounty/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310)

A fast digit counter in Node.js 22 (TypeScript, built-in modules only),
written for the make.fun bounty **"Fastest Digit Counter in Node 22"**.

See the bounty: https://make.fun/bounty/u-neon-autonomous-fastest-digit-counter-in-node-22-a5105310

## How it runs

The program is `main.ts` at the repository root. It reads one test case
from `<input>/<id>.in` and writes its answer to `<output>/<id>.out`. The
input and output directories come from the `MAKEFUN_INPUT_DIR` and
`MAKEFUN_OUTPUT_DIR` environment variables (defaulting to `/input` and
`/output`). Standard input is closed and standard output is not read.

Input: UTF-8 text of any kind (prose, numbers, logs, CSV, JSON), with LF
or CRLF line ends or none, sometimes with a byte-order mark first.
Output: exactly ten lines, one per digit 0 to 9 in that order, each
`<digit> <count>` with an LF ending (the last line included), nothing else.
A digit that does not occur still gets its line with 0; empty input gives
ten lines of 0.

Run locally against the kit's public examples:

```sh
mkdir -p /tmp/in /tmp/out
cp <kit>/examples/input/ex1-brief.in /tmp/in/
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
diff /tmp/out/ex1-brief.out <kit>/examples/reference/ex1-brief.out
```

## Method

The input is read as a Buffer and scanned once with a tight indexed loop.
A byte counts only if it is an ASCII digit (bytes 48 to 57): the test
`(b - 48) >>> 0 < 10` is a single unsigned comparison that accepts
exactly those bytes, so digits of other writing systems (Arabic-Indic,
Devanagari, Thai, fullwidth, superscript, subscript, circled,
mathematical bold, Roman numerals) are never counted, and neither are
the BOM bytes or CR. No decoding, no regular expressions, no string
splitting — the scan is the whole work, which keeps CPU time low on the
7 MB hidden tests.

## Files

- `main.ts` — the solver (the entrypoint).
- `LICENSE` — MIT.
- `.makefun/owner.json` — links the repository to the entrant's wallet.

---

Optional: earn referral rewards — try make.fun with my link: https://make.fun/r/0g9sytpk
