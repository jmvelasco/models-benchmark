import { afterEach, describe, expect, it } from "bun:test";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { GitCliRepository } from "../git-repository";

const temporaryDirectories: string[] = [];

function repositoryWithCommit(): string {
  const directory = mkdtempSync(join(tmpdir(), "benchmark-git-"));
  temporaryDirectories.push(directory);
  execFileSync("git", ["init", "--quiet"], { cwd: directory });
  execFileSync("git", ["config", "user.name", "Benchmark"], { cwd: directory });
  execFileSync("git", ["config", "user.email", "benchmark@example.test"], { cwd: directory });
  writeFileSync(join(directory, "cart.js"), "export const value = 1;\n");
  writeFileSync(join(directory, "cart.test.js"), "expect(1).toBe(1);\n");
  execFileSync("git", ["add", "."], { cwd: directory });
  execFileSync("git", ["commit", "--quiet", "-m", "initial"], { cwd: directory });
  return directory;
}

afterEach(() => {
  temporaryDirectories.splice(0).forEach((directory) => rmSync(directory, { recursive: true, force: true }));
});

describe("The GitRepository", () => {
  it("detects and restores modified tests and summarizes tracked changes", async () => {
    const directory = repositoryWithCommit();
    const repository = new GitCliRepository(directory);

    const commit = await repository.currentCommit();
    const snapshot = await repository.snapshotTests();
    writeFileSync(join(directory, "cart.test.js"), "expect(2).toBe(2);\n");
    writeFileSync(join(directory, "cart.js"), "export const value = 2;\n");

    expect(commit).toHaveLength(7);
    expect(await repository.hasModifiedTests(snapshot)).toBe(true);
    writeFileSync(join(directory, "extra.test.js"), "expect(true).toBe(true);\n");
    expect(await repository.hasModifiedTests(snapshot)).toBe(true);
    await repository.restoreTests(snapshot);
    expect(readFileSync(join(directory, "cart.test.js"), "utf8")).toBe("expect(1).toBe(1);\n");
    expect(existsSync(join(directory, "extra.test.js"))).toBe(false);
    expect(await repository.changes()).toMatchObject({ filesChanged: 1, insertions: 1, deletions: 1 });

    await repository.resetHardAndClean();
    expect(await repository.isClean()).toBe(true);
  });
});
