import { afterEach, describe, expect, it } from "bun:test";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { emptyChanges, emptyUsage, type BenchmarkRun } from "../../../../shared/domain/run";
import type { AgentRunInput, AgentRunResult, OpenCodeClient } from "../../../../shared/infrastructure/opencode-client";
import { FileRunRepository } from "../../../../shared/infrastructure/run-repository";
import { requiredConsolidatedSections } from "../consolidated-report";
import { runConsolidationCommand } from "../consolidation-command-runner";
import { consolidateBenchmark } from "../consolidation";

const temporaryDirectories: string[] = [];

function temporaryDirectory(): string {
  const directory = mkdtempSync(join(tmpdir(), "benchmark-consolidation-"));
  temporaryDirectories.push(directory);
  return directory;
}

afterEach(() => {
  temporaryDirectories.splice(0).forEach((directory) => rmSync(directory, { recursive: true, force: true }));
});

function completedRun(): BenchmarkRun {
  return {
    schemaVersion: 1,
    runId: "run_1",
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

class WritingOpenCode implements OpenCodeClient {
  constructor(private readonly valid: boolean) {}

  async discoverModels() {
    return [];
  }

  async runAgent(input: AgentRunInput): Promise<AgentRunResult> {
    const match = /Escribe el informe final en (.+) con la herramienta/.exec(input.prompt);
    if (match?.[1] === undefined) throw new Error("Ruta de salida ausente");
    const content = this.valid
      ? requiredConsolidatedSections.map((section) => `${section}\n\n\`opencode-go/alpha\``).join("\n\n")
      : "# Informe incompleto";
    writeFileSync(match[1], content);
    return { output: "ok", exitCode: 0, timedOut: false, durationMs: 1, startupError: null };
  }
}

describe("The Consolidation", () => {
  it("writes structured analysis, invokes the redactor and promotes only a valid report", async () => {
    const root = temporaryDirectory();
    const repository = new FileRunRepository(join(root, "logs"));
    repository.save(completedRun());

    const result = await consolidateBenchmark(
      { openCode: new WritingOpenCode(true), runStore: repository },
      { reportsRoot: join(root, "reports"), runnerRoot: root, modelId: "opencode-go/redactor", timeoutMs: 1000 },
    );

    expect(existsSync(result.reportPath)).toBe(true);
    expect(readFileSync(result.reportPath, "utf8")).toContain("opencode-go/alpha");
    expect(result.analysis.ranking[0]?.model.id).toBe("opencode-go/alpha");
  });

  it("preserves the previous consolidated report when the redactor output is invalid", async () => {
    const root = temporaryDirectory();
    const repository = new FileRunRepository(join(root, "logs"));
    repository.save(completedRun());
    const reportsRoot = join(root, "reports");
    const reportPath = join(reportsRoot, "opencode-go_informe_consolidado.md");
    mkdirSync(reportsRoot, { recursive: true });
    writeFileSync(reportPath, "informe anterior\n");

    const consolidation = consolidateBenchmark(
      { openCode: new WritingOpenCode(false), runStore: repository },
      { reportsRoot: join(root, "reports"), runnerRoot: root, modelId: "opencode-go/redactor", timeoutMs: 1000 },
    );

    await expect(consolidation).rejects.toThrow("Falta la sección");
    expect(readFileSync(reportPath, "utf8")).toBe("informe anterior\n");
  });

  it("prints the consolidated report and leading ranking through the injected command output", async () => {
    const root = temporaryDirectory();
    const output: string[] = [];
    const runStore = {
      createRunDirectory: () => "unused",
      save: () => undefined,
      load: () => completedRun(),
      loadAll: () => [completedRun()],
    };

    const result = await runConsolidationCommand(
      { openCode: new WritingOpenCode(true), runStore },
      { reportsRoot: join(root, "reports"), runnerRoot: root, modelId: "opencode-go/redactor", timeoutMs: 1000 },
      { write: (message) => output.push(message) },
    );

    expect(output).toEqual([
      `Informe consolidado: ${result.reportPath}`,
      ...result.analysis.ranking
        .slice(0, 5)
        .map((entry, index) => `${index + 1}. ${entry.model.id} (${entry.group})`),
    ]);
  });
});
