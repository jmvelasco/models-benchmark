import { describe, expect, it } from "bun:test";
import {
  emptyChanges,
  emptyUsage,
  type BenchmarkRun,
  type Incident,
  type ModelIdentity,
  type ModelRunResult,
} from "../../../../shared/domain/run";
import { analyzeConsolidation } from "../consolidation-analysis";

function model(id: string): ModelIdentity {
  const shortName = id.split("/").at(-1) ?? id;
  return { id, shortName, slug: shortName };
}

function result(
  modelId: string,
  durationMs: number,
  success: boolean,
  incidents: Incident[] = [],
  changedLines = 10,
): ModelRunResult {
  return {
    model: model(modelId),
    startedAt: "2026-01-01T00:00:00.000Z",
    durationMs,
    agentExitCode: success ? 0 : 1,
    timedOut: false,
    tests: { exitCode: success ? 0 : 1, timedOut: false, passed: success ? 9 : 8, failed: success ? 0 : 1, outputTail: [], logFile: "tests.log" },
    changes: { ...emptyChanges(), insertions: changedLines, deletions: 0 },
    usage: { ...emptyUsage(), input: 10, output: 20, reasoning: 30 },
    incidents,
    testsModified: false,
    logFile: "model.log",
    success,
  };
}

function run(runId: string, results: ModelRunResult[]): BenchmarkRun {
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
    results,
  };
}

describe("The ConsolidationAnalysis", () => {
  it("orders by success, failures, coverage, time dispersion, incidents, mean time and diff size and classifies groups", () => {
    const runs = [
      run("run_1", [
        result("opencode-go/alpha", 100, true),
        result("opencode-go/beta", 100, true),
        result("opencode-go/gamma", 100, true),
        result("opencode-go/partial", 1, true),
        result("opencode-go/unreliable", 100, false, [{ kind: "agent", message: "failed" }]),
        result("opencode-go/contributor", 100, false, [{ kind: "provider-restriction", message: "trains on request data" }]),
      ]),
      run("run_2", [
        result("opencode-go/alpha", 300, true, [], 20),
        result("opencode-go/beta", 100, true),
        result("opencode-go/gamma", 100, false, [{ kind: "rate-limit", message: "429" }]),
        result("opencode-go/unreliable", 100, false, [{ kind: "agent", message: "failed" }]),
        result("opencode-go/contributor", 100, false, [{ kind: "provider-restriction", message: "trains on request data" }]),
      ]),
    ];

    const analysis = analyzeConsolidation(runs);
    const rank = (id: string) => analysis.ranking.findIndex((entry) => entry.model.id === id);

    expect(rank("opencode-go/beta")).toBeLessThan(rank("opencode-go/alpha"));
    expect(rank("opencode-go/alpha")).toBeLessThan(rank("opencode-go/partial"));
    expect(rank("opencode-go/partial")).toBeLessThan(rank("opencode-go/gamma"));
    expect(analysis.ranking.find((entry) => entry.model.id === "opencode-go/gamma")).toMatchObject({
      successRate: 0.5,
      group: "inestables",
    });
    expect(analysis.groups["datos parciales"].map(({ model: value }) => value.shortName)).toEqual(["partial"]);
    expect(analysis.groups.descartados.map(({ model: value }) => value.shortName)).toEqual(["contributor"]);
    expect(analysis.groups["no fiables"].map(({ model: value }) => value.shortName)).toEqual(["unreliable"]);
    expect(analysis.ranking.find((entry) => entry.model.id === "opencode-go/alpha")).toMatchObject({
      realTokens: 120,
      usageCapturedExecutions: 2,
      usageUnavailableExecutions: 0,
    });
    expect(analysis.executions).toHaveLength(11);
    expect(analysis.executions.filter(({ model: value }) => value.shortName === "alpha")).toHaveLength(2);
  });
});
