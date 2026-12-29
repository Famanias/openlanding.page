import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { resolveLocalEnvFile } from "./env";

const tempDirs: string[] = [];

function makeTempDir(prefix: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    fs.rmSync(tempDirs.pop()!, { recursive: true, force: true });
  }
});

describe("resolveLocalEnvFile", () => {
  it("prefers cwd/.env.local when present", () => {
    const parent = makeTempDir("olp-env-");
    const child = path.join(parent, "wt");
    fs.mkdirSync(child, { recursive: true });
    fs.writeFileSync(path.join(parent, ".env.local"), "PARENT=1\n");
    fs.writeFileSync(path.join(child, ".env.local"), "CHILD=1\n");

    expect(resolveLocalEnvFile(child)).toBe(path.join(child, ".env.local"));
  });

  it("ignores parent .env.local when cwd is not a Git worktree of the parent", () => {
    const parent = makeTempDir("olp-env-");
    const child = path.join(parent, "standalone-clone");
    fs.mkdirSync(path.join(child, ".git"), { recursive: true });
    fs.writeFileSync(path.join(parent, ".env.local"), "SECRET=parent\n");

    expect(resolveLocalEnvFile(child)).toBeNull();
  });

  it("loads parent .env.local only when cwd is a verified Git worktree of parent/.git", () => {
    const parent = makeTempDir("olp-env-");
    const wtGitDir = path.join(parent, ".git", "worktrees", "feature");
    const child = path.join(parent, "feature");
    fs.mkdirSync(wtGitDir, { recursive: true });
    fs.mkdirSync(child, { recursive: true });
    fs.writeFileSync(path.join(parent, ".env.local"), "PARENT=1\n");
    fs.writeFileSync(path.join(child, ".git"), `gitdir: ${wtGitDir}\n`);

    expect(resolveLocalEnvFile(child)).toBe(path.join(parent, ".env.local"));

    // A .git file pointing to some other repository must not unlock parent/.env.local.
    const otherGitDir = makeTempDir("olp-other-git-");
    fs.writeFileSync(path.join(child, ".git"), `gitdir: ${otherGitDir}\n`);
    expect(resolveLocalEnvFile(child)).toBeNull();
  });
});
