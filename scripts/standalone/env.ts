import fs from "node:fs";
import path from "node:path";

/**
 * Load `.env.local` from `cwd`, falling back to `path.resolve(cwd, "..", ".env.local")`
 * so isolated Git worktrees automatically find parent-repo credentials without copying secrets.
 */
export function loadLocalEnv(cwd: string = process.cwd()): void {
  const candidates = [
    path.join(cwd, ".env.local"),
    path.resolve(cwd, "..", ".env.local"),
  ];
  const envFile = candidates.find((candidate) => fs.existsSync(candidate));
  if (!envFile) return;
  if (typeof process.loadEnvFile === "function") {
    process.loadEnvFile(envFile);
  }
}
