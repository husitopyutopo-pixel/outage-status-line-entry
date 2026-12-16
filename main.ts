// The 3 A.M. Outage Status Page: One Calm Line
// A deterministic program: every run writes the same single status line.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "We're down, not out: the servers took a 3 A.M. lie-down, we're tucking them back in, and your data is safe.";

// Voice check: calm first, funny second, and no scary words at 3 A.M.
// The line reassures customers about their data before it jokes.
// A local length guard keeps the entry inside the published gate.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line length ${line.length} is outside 1..140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
