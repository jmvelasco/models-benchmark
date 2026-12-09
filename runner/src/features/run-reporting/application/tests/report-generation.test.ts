import { afterEach, describe, expect, it } from "bun:test";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { emptyChanges, emptyUsage, type BenchmarkRun } from "../../../../shared/domain/run";
import { FileRunRepository } from "../../../../shared/infrastructure/run-repository";
import { generateRunReports } from "../report-generation";

const temporaryDirectories: string[] = [];

function temporaryDirectory(): string {
  const directory = mkdtempSync(join(tmpdir(), "benchmark-reports-"));
  temporaryDirectories.push(directory);
  return directory;
}

afterEach(() => {
  temporaryDirectories.splice(0).forEach((directory) => rmSync(directory, { recursive: true, force: true }));
});

function completedRun(runId: string): BenchmarkRun {
  return {
    schemaVersion: 1,
    runId,
    status: "completed",
    targetDirectory: "/target",
    gitCommit: "abc1234",
    prompt: "fix it",
    startedAt: "2026-01-01T00:00:00.000Z",
    completedAt: "2026-01-01T00:01:00.000Z",
    expectedModels: [],
    results: [
      {
        model: { id: "opencode-go/alpha", shortName: "alpha", slug: "opencode-go_alpha" },
        startedAt: "2026-01-01T00:00:00.000Z",
        durationMs: 100,
        agentExitCode: 0,
        timedOut: false,
        tests: { exitCode: 0, timedOut: false, passed: 9, failed: 0, outputTail: [], logFile: "alpha.log" },
        changes: emptyChanges(),
        usage: emptyUsage(),
        incidents: [],
        testsModified: false,
        logFile: "alpha.log",
        success: true,
      },
    ],
  };
}

describe("The ReportGeneration", () => {
  it("writes the selected report with a portable link and rejects an unknown run", async () => {
    const root = temporaryDirectory();
    const repository = new FileRunRepository(join(root, "data"));
    repository.save(completedRun("run_1"));

    const paths = await generateRunReports(
      { runStore: repository },
      { logsRoot: join(root, "data"), reportsRoot: join(root, "reports"), runId: null },
    );

    expect(paths).toHaveLength(1);
    expect(existsSync(paths[0]!)).toBe(true);
    expect(readFileSync(paths[0]!, "utf8")).toContain("(../data/run_1/alpha.log)");
    await expect(
      generateRunReports(
        { runStore: repository },
        { logsRoot: join(root, "data"), reportsRoot: join(root, "reports"), runId: "run_missing" },
      ),
    ).rejects.toThrow("No existe la ejecución");
  });
});
