// Branch B text entry: one calm outage status line, written deterministically.
// Gate: UTF-8 text of 1..140 characters at /output/entry.txt.
// Voice: steady first, funny second — no alarm words, no vague "soon".
// The line names what is happening, who is on it, and when the next update lands,
// so both a tired engineer and a nervous customer can stop refreshing and breathe.
// Revision notes: "napping" softens the outage into something temporary and
// almost endearing, while "we're awake" flips the joke onto the humans on call —
// the machines get the rest, the team does not, and that sacrifice reassures.
// A concrete 15-minute cadence beats "shortly": a tired reader can set a timer
// instead of doom-refreshing, which is the real kindness a status page can offer.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "All quiet, not all gone: the servers are napping, we're awake tracing the fault, updates every 15 minutes.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry length ${line.length} outside 1..140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
