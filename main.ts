// The Monday Morning Commit Message — one commit-message line explaining
// how a "just a config change" over the weekend broke production on Monday.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The commit message is assembled from its parts so the line reads like a
// real commit: scope, then the story of the weekend change meeting Monday.
const SCOPE = "fix(prod)";
const STORY =
  "Monday morning, production met the weekend's 'just a config change' " +
  "and the config turned out to be load-bearing";

const ENTRY = `${SCOPE}: ${STORY}`;

// A commit message must be exactly one line within the bounty gate.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.trim() !== text) {
    throw new Error("entry must be a single line without surrounding whitespace");
  }
}

validateEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
