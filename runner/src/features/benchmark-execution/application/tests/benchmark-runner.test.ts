import { afterEach, describe, expect, it } from "bun:test";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { emptyChanges, emptyUsage, type ModelIdentity } from "../../../../shared/domain/run";
import type { AgentRunInput, AgentRunResult, OpenCodeClient } from "../../../../shared/infrastructure/opencode-client";
import type { ProcessResult, ProcessRunner, ProcessSpec } from "../../../../shared/infrastructure/process-runner";
import { FileRunRepository } from "../../../../shared/infrastructure/run-repository";
import type { GitRepository, TestSnapshot } from "../../infrastructure/git-repository";
import type { UsageQuery, UsageRepository } from "../../infrastructure/usage-repository";
import { runBenchmarkCommand } from "../benchmark-command-runner";
import { runBenchmark } from "../benchmark-runner";

const temporaryDirectories: string[] = [];

function temporaryDirectory(): string {
  const directory = mkdtempSync(join(tmpdir(), "benchmark-runner-"));
  temporaryDirectories.push(directory);
  return directory;
}

afterEach(() => {
  temporaryDirectories.splice(0).forEach((directory) => rmSync(directory, { recursive: true, force: true }));
});

class FakeOpenCode implements OpenCodeClient {
  async discoverModels(): Promise<ModelIdentity[]> {
    return [
      { id: "opencode-go/alpha", shortName: "alpha", slug: "opencode-go_alpha" },
      { id: "opencode-go/beta", shortName: "beta", slug: "opencode-go_beta" },
    ];
  }

  async runAgent(input: AgentRunInput): Promise<AgentRunResult> {
    const failed = input.modelId.endsWith("beta");
    return {
      output: failed ? "429 rate limit exceeded\n" : "agent finished\n",
      exitCode: failed ? 1 : 0,
      timedOut: false,
      durationMs: failed ? 20 : 10,
      startupError: null,
    };
  }
}

class FakeGit implements GitRepository {
  resetCount = 0;

  async currentCommit(): Promise<string> {
    return "abc1234";
  }

  async isClean(): Promise<boolean> {
    return true;
  }

  async assertClean(): Promise<void> {}

  async resetHardAndClean(): Promise<void> {
    this.resetCount += 1;
  }

  async changes() {
    return { ...emptyChanges(), filesChanged: 1, insertions: 2, deletions: 1, rawStat: "1 file changed" };
  }

  async snapshotTests(): Promise<TestSnapshot> {
    return { "cart.test.js": "hash" };
  }

  async hasModifiedTests(): Promise<boolean> {
    return false;
  }

  async restoreTests(): Promise<void> {}
}

class FakeUsage implements UsageRepository {
  readonly queries: UsageQuery[] = [];

  capture(query: UsageQuery) {
    this.queries.push(query);
    return { ...emptyUsage(), input: 10, output: 20, reasoning: 30, cost: 0.5 };
  }
}

class FakeTestProcessRunner implements ProcessRunner {
  calls = 0;

  async execute(spec: ProcessSpec): Promise<ProcessResult> {
    this.calls += 1;
    const failed = this.calls === 2;
    return {
      output: failed ? " 8 pass\n 1 fail\nRan 9 tests\n" : " 9 pass\n 0 fail\nRan 9 tests\n",
      exitCode: failed ? 1 : 0,
      signal: null,
      timedOut: false,
      durationMs: 5,
      startupError: null,
    };
  }
}

describe("The BenchmarkRunner", () => {
  it("executes every model, persists structured results and restores the target even after failures", async () => {
    const logsRoot = temporaryDirectory();
    const repository = new FileRunRepository(logsRoot);
    const git = new FakeGit();
    const usage = new FakeUsage();
    const date = new Date(2026, 0, 2, 3, 4, 5);

    const run = await runBenchmark(
      {
        openCode: new FakeOpenCode(),
        git,
        usage,
        runStore: repository,
        processRunner: new FakeTestProcessRunner(),
      },
      {
        targetDirectory: "/target",
        logsRoot,
        prompt: "prompt",
        timeoutMs: 1000,
        testTimeoutMs: 1000,
        now: () => date,
      },
    );

    const persisted = repository.load(run.runId);

    expect(run.results).toHaveLength(2);
    expect(run.results[0]?.success).toBe(true);
    expect(run.results[1]?.success).toBe(false);
    expect(run.results[1]?.incidents.map(({ kind }) => kind)).toContain("rate-limit");
    expect(persisted.status).toBe("completed");
    expect(git.resetCount).toBe(3);
    expect(usage.queries[0]).toMatchObject({ modelShortName: "alpha", directory: "/target" });
    expect(existsSync(join(logsRoot, run.runId, "opencode-go_alpha.log"))).toBe(true);
    expect(existsSync(join(logsRoot, run.runId, "opencode-go_beta.tests.log"))).toBe(true);
  });

  it("emits progress and the execution summary through the injected command output", async () => {
    const logsRoot = temporaryDirectory();
    const output: string[] = [];
    const date = new Date(2026, 0, 2, 3, 4, 5);

    const run = await runBenchmarkCommand(
      {
        openCode: new FakeOpenCode(),
        git: new FakeGit(),
        usage: new FakeUsage(),
        runStore: new FileRunRepository(logsRoot),
        processRunner: new FakeTestProcessRunner(),
      },
      {
        targetDirectory: "/target",
        logsRoot,
        prompt: "prompt",
        timeoutMs: 1000,
        testTimeoutMs: 1000,
        now: () => date,
      },
      { write: (message) => output.push(message) },
    );

    expect(run.runId).toBe("run_20260102_030405");
    expect(output).toEqual([
      "[1/2] opencode-go/alpha",
      "[2/2] opencode-go/beta",
      "Batería run_20260102_030405: 1/2 éxitos completos",
    ]);
  });
});
