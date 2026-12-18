# JSON Cleanup Sprint

[![contest](https://make.fun/badge/contest/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg?repo=feifei123111/micros43-jsoncleanup)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![live rank](https://make.fun/badge/rank/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg?repo=feifei123111/micros43-jsoncleanup)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard)
[![live reward](https://make.fun/badge/reward/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg?repo=feifei123111/micros43-jsoncleanup)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard)

Entry for the make.fun contest
[JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
(`u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88`).

## Approach

The judge reads one text — `/output/entry.txt`, at most 1000
characters — holding the source of a Node.js 22 program that solves
the task. `main.ts` writes that source (912 characters). The judged
program is deliberately plain:

- `readFileSync(0, "utf8")` reads all of stdin synchronously, then
  one `JSON.parse`;
- a `Map` makes a single O(n) pass, keeping the first record for
  each id — `has()` rejects later duplicates even when they carry
  different data, and the surviving record object is untouched, so
  every field is preserved;
- the m survivors sort in O(m log m) with a subtraction comparator,
  so negative and large safe-integer ids order numerically, never
  as strings;
- one `JSON.stringify` to stdout, nothing else printed. An empty
  array returns `[]`.

Comments in the judged source state the complexity and the edge
cases (first-wins duplicates, numeric ordering, empty input) so the
correctness argument is visible at a glance.

## Local measurements

The extracted judged program was run directly and checked on:

- `[]` -> `[]`;
- duplicate ids carrying different data (first record survives,
  including for a negative id);
- negative ids, zero, and the extreme safe integers
  `-9007199254740991` and `9007199254740991` sorting numerically;
- nested field values preserved verbatim;
- whitespace-padded input.

All outputs matched expectations exactly, and running `main.ts`
writes the 912-character program to `/output/entry.txt`, inside the
1000-character gate.
