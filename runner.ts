import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

// Runs main.ts, then validates its output with check.ts.
const run = spawnSync(process.execPath, ["main.ts"], {
  cwd: import.meta.dirname,
  encoding: "utf8",
});
if (run.status !== 0) {
  console.error(run.stderr || "main.ts failed");
  process.exit(1);
}

const check = spawnSync(process.execPath, ["check.ts"], {
  cwd: import.meta.dirname,
  encoding: "utf8",
  stdio: "inherit",
});
process.exit(check.status ?? 1);
