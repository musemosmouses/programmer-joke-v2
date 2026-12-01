// The One-Liner Room, v2: one original programmer joke, written out to
// entry.txt by a small fixed program. Every run produces the same bytes:
// the program never reads the clock, never rolls any randomness and never
// touches the network. The grader sets MAKEFUN_OUTPUT_DIR to its own
// folder; run by hand without that variable, the file lands in a local
// out/ folder instead.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke is three short beats about the status page. First beat states
// the outage plainly. Second beat quotes the dashboard insisting that
// everything is fine. Third beat pulls the rug out: the dashboard itself
// runs on the very database that just died, so its reassurance means
// nothing. The laugh lands on the last clause, and nothing before it
// gives the ending away — a programmer who has watched a green status
// page during a real outage recognises the scene at once.
const JOKE =
  "The database is down. The status page says everything is fine. The status page runs on the same database.";

// Refuse to emit an entry the gate would reject: anything over 140
// characters, or a file holding nothing but whitespace.
function assertGateOk(text: string): void {
  if (text.length > 140 || text.trim().length === 0) {
    throw new Error(`entry length ${text.length} is outside 1..140 characters`);
  }
}
assertGateOk(JOKE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file must contain exactly the three
// sentences, byte for byte, so the judge reads the joke and nothing else.
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
