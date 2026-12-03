# AGENT.md

Entry for make.fun's "Sorry About the API Bill" bounty
(`u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac`).

- `main.ts` (Node 22, stdlib only) writes one 4 a.m. message to
  `/output/entry.txt` and enforces the gate: a single line, 1–140
  characters, at most 20 words, not only whitespace.
- The message: "I fixed the flaky test: 4,127 retries overnight. The
  dashboard says \"Budget: $0.00 remaining.\" I await sentencing."
  (17 words, 114 characters, 114 bytes, no trailing newline.)
- Run: `node main.ts`
