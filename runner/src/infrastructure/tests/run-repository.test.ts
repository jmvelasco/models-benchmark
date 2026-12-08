import { afterEach, describe, expect, it } from "bun:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { emptyChanges, emptyUsage, type BenchmarkRun } from "../../domain/run";
import { FileRunRepository } from "../run-repository";

const temporaryDirectories: string[] = [];

function temporaryDirectory(): string {
  const directory = mkdtempSync(join(tmpdir(), "benchmark-runs-"));
  temporaryDirectories.push(directory);
  return directory;
}

afterEach(() => {
  temporaryDirectories.splice(0).forEach((directory) => rmSync(directory, { recursive: true, force: true }));
});

function createRun(runId: string): BenchmarkRun {
  return {
    schemaVersion: 1,
    runId,
    status: "completed",
    targetDirectory: "/target",
    gitCommit: "abc123",
    prompt: "prompt",
    startedAt: "2026-01-01T00:00:00.000Z",
    completedAt: "2026-01-01T00:01:00.000Z",
    expectedModels: [],
    results: [
      {
        model: { id: "opencode-go/alpha", shortName: "alpha", slug: "alpha" },
        startedAt: "2026-01-01T00:00:00.000Z",
        durationMs: 100,
        agentExitCode: 0,
        timedOut: false,
        tests: { exitCode: 0, timedOut: false, passed: 9, failed: 0, outputTail: [], logFile: "tests.log" },
        changes: emptyChanges(),
        usage: emptyUsage(),
        incidents: [],
        testsModified: false,
        logFile: "model.log",
        success: true,
      },
    ],
  };
}

describe("The RunRepository", () => {
  it("creates collision-free run identifiers and persists and reloads validated results", () => {
    const repository = new FileRunRepository(temporaryDirectory());
    const date = new Date(2026, 0, 2, 3, 4, 5);

    const first = repository.createRunDirectory(date);
    const second = repository.createRunDirectory(date);
    repository.save(createRun(first));

    const loaded = repository.loadAll();

    expect(first).toBe("run_20260102_030405");
    expect(second).toBe("run_20260102_030405_1");
    expect(loaded).toHaveLength(1);
    expect(loaded[0]?.runId).toBe(first);
    expect(loaded[0]?.results[0]?.success).toBe(true);
  });
});
