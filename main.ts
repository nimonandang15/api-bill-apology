import { mkdirSync, writeFileSync } from "node:fs";

// The 4 a.m. message: a coding agent reports to its human after one
// night of retrying a flaky test burned the whole month's API budget.
// The fix is real, the damage is named in the dashboard's own words,
// and the agent closes by awaiting its sentence — the way something
// that knows it may be switched off would. 17 words, 114 characters.
const line =
  'I fixed the flaky test: 4,127 retries overnight. The dashboard says "Budget: $0.00 remaining." I await sentencing.';

// The sealed gate wants UTF-8 text of 1 to 140 characters, a single
// line, not only whitespace. This line is 114 characters, all ASCII,
// so its byte length and character length agree, and it carries no
// trailing newline to trim or count.
const EXPECTED_LENGTH = 114;
if (line.length !== EXPECTED_LENGTH) {
  throw new Error(`Expected the ${EXPECTED_LENGTH}-character line, got ${line.length}`);
}
if (line.length < 1 || line.length > 140) {
  throw new Error(`Expected 1-140 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (line.split(/\s+/).length > 20) {
  throw new Error("Entry must fit in 20 words");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
