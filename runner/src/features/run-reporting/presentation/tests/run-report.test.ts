import { describe, expect, it } from "bun:test";
import { emptyChanges, emptyUsage, type BenchmarkRun } from "../../../../shared/domain/run";
import { generateRunReport } from "../run-report";

function completedRun(): BenchmarkRun {
  return {
    schemaVersion: 1,
    runId: "run_20260101_000000",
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
        durationMs: 12_000,
        agentExitCode: 0,
        timedOut: false,
        tests: { exitCode: 0, timedOut: false, passed: 9, failed: 0, outputTail: ["9 pass", "0 fail"], logFile: "opencode-go_alpha.tests.log" },
        changes: { ...emptyChanges(), filesChanged: 1, insertions: 2, deletions: 1, rawStat: "1 file changed" },
        usage: { ...emptyUsage(), input: 10, output: 20, cost: 0.5 },
        incidents: [],
        testsModified: false,
        logFile: "opencode-go_alpha.log",
        success: true,
      },
      {
        model: { id: "opencode-go/beta", shortName: "beta", slug: "opencode-go_beta" },
        startedAt: "2026-01-01T00:01:00.000Z",
        durationMs: 180_000,
        agentExitCode: 124,
        timedOut: true,
        tests: { exitCode: 1, timedOut: false, passed: 8, failed: 1, outputTail: ["8 pass", "1 fail"], logFile: "opencode-go_beta.tests.log" },
        changes: emptyChanges(),
        usage: emptyUsage("base ausente"),
        incidents: [{ kind: "timeout", message: "Timeout | rate limit" }],
        testsModified: true,
        logFile: "opencode-go_beta.log",
        success: false,
      },
    ],
  };
}

describe("The RunReport", () => {
  it("renders summary, comparative table, usage availability and detailed log links", () => {
    const report = generateRunReport(completedRun());

    expect(report).toContain("# Informe A/B — Modelos opencode-go");
    expect(report).toContain("| Éxitos completos | **1** |");
    expect(report).toContain("| `opencode-go/alpha` | `0` |");
    expect(report).toContain("10 / 20");
    expect(report).toContain("| `opencode-go/beta` | `124` |");
    expect(report).toContain("Timeout \\| rate limit");
    expect(report).toContain("[`opencode-go_alpha.log`](logs/run_20260101_000000/opencode-go_alpha.log)");
    expect(report).toContain("Tests modificados: **sí**");
  });
});
