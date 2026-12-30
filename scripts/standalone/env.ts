import fs from "node:fs";
import path from "node:path";

function realPathOrResolve(target: string): string {
  try {
    return fs.realpathSync(target);
  } catch {
    return path.resolve(target);
  }
}

function isInsideDir(targetPath: string, parentDir: string): boolean {
  const rel = path.relative(realPathOrResolve(parentDir), realPathOrResolve(targetPath));
  return rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel);
}

/** True only when `cwd` is a Git worktree whose `.git` file points into `parentDir/.git`. */
function isWorktreeOfParent(cwd: string, parentDir: string): boolean {
  const dotGit = path.join(cwd, ".git");
  const parentGit = path.join(parentDir, ".git");
  try {
    if (!fs.statSync(dotGit).isFile() || !fs.statSync(parentGit).isDirectory()) {
      return false;
    }
    const content = fs.readFileSync(dotGit, "utf8");
    const match = content.match(/^gitdir:\s*(.+)$/im);
    if (!match) return false;
    const resolvedGitDir = path.resolve(cwd, match[1].trim());
    return isInsideDir(resolvedGitDir, parentGit);
  } catch {
    return false;
  }
}

export function resolveLocalEnvFile(cwd: string = process.cwd()): string | null {
  const localEnv = path.join(cwd, ".env.local");
  if (fs.existsSync(localEnv)) return localEnv;

  const parentDir = path.resolve(cwd, "..");
  const parentEnv = path.join(parentDir, ".env.local");
  if (fs.existsSync(parentEnv) && isWorktreeOfParent(cwd, parentDir)) {
    return parentEnv;
  }
  return null;
}

/**
 * Load `.env.local` from `cwd`, falling back to `../.env.local` only when `cwd`
 * is a verified Git worktree owned by the parent repository.
 */
export function loadLocalEnv(cwd: string = process.cwd()): void {
  const envFile = resolveLocalEnvFile(cwd);
  if (!envFile) return;
  if (typeof process.loadEnvFile === "function") {
    process.loadEnvFile(envFile);
  }
}
