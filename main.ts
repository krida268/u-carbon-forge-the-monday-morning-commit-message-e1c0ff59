// The Monday Morning Commit Message — writes one commit-message sentence
// explaining why production broke on Monday morning.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "fix(prod): Monday morning, production met the weekend's 'just a config change' and the config turned out to be load-bearing";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
