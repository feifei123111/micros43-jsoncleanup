// JSON Cleanup Sprint entry.
//
// The judge reads one text: /output/entry.txt, at most 1000 characters,
// holding the source code of a Node.js 22 program that solves the task.
// This program writes that source.  The judged program itself is kept
// plain and complete: synchronous stdin read, one Map pass keeping the
// first record per id, a numeric sort, one JSON.stringify to stdout.

import { mkdirSync, writeFileSync } from "node:fs";

const program = `// JSON cleanup (Node.js 22, standard library only).
// Reads a JSON array of records from stdin, keeps the first record
// for each id, sorts by ascending numeric id, and writes the
// resulting JSON array to stdout with every field preserved.
//
// A Map gives one O(n) pass: has() rejects later duplicates (even
// ones carrying different data) without touching the first record.
// Sorting the m survivors is O(m log m); the comparator subtracts
// ids, so negatives and large safe integers order numerically,
// never as strings. An empty array stays an empty array.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
const cleaned = [...firstById.values()].sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(cleaned));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
