import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { FileChanges } from "../../../shared/domain/run";
import { SpawnProcessRunner, type ProcessRunner, type ProcessResult } from "../../../shared/infrastructure/process-runner";
import { sanitizeTerminalOutput } from "../../../shared/infrastructure/terminal-output";

export type TestSnapshot = Record<string, string>;

export interface GitRepository {
  currentCommit(): Promise<string>;
  isClean(): Promise<boolean>;
  assertClean(): Promise<void>;
  resetHardAndClean(): Promise<void>;
  changes(): Promise<FileChanges>;
  snapshotTests(): Promise<TestSnapshot>;
  hasModifiedTests(snapshot: TestSnapshot): Promise<boolean>;
  restoreTests(snapshot: TestSnapshot): Promise<void>;
}

const testFilePattern = /(?:^|\/)(?:__tests__|tests?)\/|\.(?:test|spec)\.[^/]+$/;

function isTestPath(path: string): boolean {
  return testFilePattern.test(path);
}

function hashFile(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function ensureSuccess(result: ProcessResult): string {
  if (result.exitCode !== 0) {
    throw new Error(sanitizeTerminalOutput(result.output).trim() || `Git terminó con ${result.exitCode}`);
  }
  return sanitizeTerminalOutput(result.output);
}

function parseChanges(rawStat: string, rawNumstat: string): FileChanges {
  const lines = rawNumstat.split(/\r?\n/).filter((line) => line.trim() !== "");
  let insertions = 0;
  let deletions = 0;
  lines.forEach((line) => {
    const [added, removed] = line.split("\t");
    insertions += Number(added) || 0;
    deletions += Number(removed) || 0;
  });
  return { filesChanged: lines.length, insertions, deletions, rawStat: rawStat.trim() };
}

export class GitCliRepository implements GitRepository {
  constructor(
    private readonly directory: string,
    private readonly processRunner: ProcessRunner = new SpawnProcessRunner(),
  ) {}

  private async execute(args: string[]): Promise<ProcessResult> {
    const result = await this.processRunner.execute({
      command: "git",
      args,
      cwd: this.directory,
      environment: { LC_ALL: "C", LANG: "C" },
      timeoutMs: 30_000,
    });
    ensureSuccess(result);
    return result;
  }

  private async git(args: string[]): Promise<string> {
    return sanitizeTerminalOutput((await this.execute(args)).output);
  }

  async currentCommit(): Promise<string> {
    return (await this.git(["rev-parse", "--short", "HEAD"])).trim();
  }

  async isClean(): Promise<boolean> {
    return (await this.git(["status", "--porcelain", "--untracked-files=all"])).trim() === "";
  }

  async assertClean(): Promise<void> {
    if (!(await this.isClean())) {
      throw new Error(`Hay cambios sin commitear en ${this.directory}`);
    }
  }

  async resetHardAndClean(): Promise<void> {
    await this.git(["reset", "--hard", "HEAD"]);
    await this.git(["clean", "-fd"]);
  }

  async changes(): Promise<FileChanges> {
    const [stat, numstat] = await Promise.all([
      this.git(["diff", "--stat"]),
      this.git(["diff", "--numstat"]),
    ]);
    return parseChanges(stat, numstat);
  }

  async snapshotTests(): Promise<TestSnapshot> {
    const tracked = (await this.execute(["ls-files", "-z"])).output
      .split("\0")
      .filter((path) => path !== "" && isTestPath(path));
    return Object.fromEntries(
      tracked.map((path) => [path, hashFile(join(this.directory, path))]),
    );
  }

  async hasModifiedTests(snapshot: TestSnapshot): Promise<boolean> {
    const trackedChanged = Object.entries(snapshot).some(([path, originalHash]) => {
      try {
        return hashFile(join(this.directory, path)) !== originalHash;
      } catch {
        return true;
      }
    });
    if (trackedChanged) return true;
    const status = await this.git(["status", "--porcelain", "--untracked-files=all"]);
    return status
      .split(/\r?\n/)
      .filter((line) => line.startsWith("?? "))
      .some((line) => isTestPath(line.slice(3).trim()));
  }

  async restoreTests(snapshot: TestSnapshot): Promise<void> {
    const paths = Object.keys(snapshot);
    if (paths.length > 0) await this.git(["checkout", "HEAD", "--", ...paths]);
    await this.git([
      "clean",
      "-fd",
      "--",
      "*.test.*",
      "*.spec.*",
      "test",
      "tests",
      "__tests__",
    ]);
  }
}
