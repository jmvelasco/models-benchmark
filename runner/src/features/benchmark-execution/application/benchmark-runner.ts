import { writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  runSchemaVersion,
  type BenchmarkRun,
  type ModelIdentity,
  type ModelRunResult,
  type TestExecution,
} from "../../../shared/domain/run";
import type { OpenCodeClient } from "../../../shared/infrastructure/opencode-client";
import type { ProcessRunner } from "../../../shared/infrastructure/process-runner";
import type { RunStore } from "../../../shared/infrastructure/run-repository";
import { sanitizeTerminalOutput } from "../../../shared/infrastructure/terminal-output";
import { isSuccessfulExecution } from "../domain/execution-success";
import { classifyIncidents } from "../domain/incidents";
import { parseTestSummary } from "../domain/test-summary";
import type { GitRepository, TestSnapshot } from "../infrastructure/git-repository";
import type { UsageRepository } from "../infrastructure/usage-repository";

export interface BenchmarkDependencies {
  openCode: OpenCodeClient;
  git: GitRepository;
  usage: UsageRepository;
  runStore: RunStore;
  processRunner: ProcessRunner;
}

export interface BenchmarkOptions {
  targetDirectory: string;
  logsRoot: string;
  prompt: string;
  timeoutMs: number;
  testTimeoutMs: number;
  signal?: AbortSignal;
  now?: () => Date;
  progress?: (message: string) => void;
}

interface ModelExecutionContext {
  runId: string;
  logsRoot: string;
  targetDirectory: string;
  prompt: string;
  timeoutMs: number;
  testTimeoutMs: number;
  testSnapshot: TestSnapshot;
  signal?: AbortSignal;
  now: () => Date;
}

function ensureActive(signal: AbortSignal | undefined): void {
  if (signal?.aborted) throw new Error("Ejecución interrumpida");
}

function reserveLogFile(model: ModelIdentity, suffix: string, used: Set<string>): string {
  const base = `${model.slug}${suffix}`;
  let candidate = base;
  let index = 0;
  while (used.has(candidate)) {
    index += 1;
    candidate = `${model.slug}_${index}${suffix}`;
  }
  used.add(candidate);
  return candidate;
}

function outputTail(output: string): string[] {
  const lines = output.trimEnd().split(/\r?\n/);
  return lines.slice(Math.max(0, lines.length - 5));
}

interface TestExecutionResult {
  execution: TestExecution;
  fullOutput: string;
}

async function executeTests(
  processRunner: ProcessRunner,
  targetDirectory: string,
  timeoutMs: number,
  logFile: string,
  signal?: AbortSignal,
): Promise<TestExecutionResult> {
  const result = await processRunner.execute({
    command: "bun",
    args: ["test"],
    cwd: targetDirectory,
    environment: {},
    timeoutMs,
    ...(signal === undefined ? {} : { signal }),
  });
  const output = sanitizeTerminalOutput(result.output);
  const summary = parseTestSummary(output);
  return {
    fullOutput: output,
    execution: {
      exitCode: result.exitCode,
      timedOut: result.timedOut,
      passed: summary.passed,
      failed: summary.failed,
      outputTail: outputTail(output),
      logFile,
    },
  };
}

async function executeModel(
  model: ModelIdentity,
  dependencies: BenchmarkDependencies,
  context: ModelExecutionContext,
  usedLogFiles: Set<string>,
): Promise<ModelRunResult> {
  const logFile = reserveLogFile(model, ".log", usedLogFiles);
  const testLogFile = reserveLogFile(model, ".tests.log", usedLogFiles);
  const startedAt = context.now();
  const agent = await dependencies.openCode.runAgent({
    modelId: model.id,
    prompt: context.prompt,
    cwd: context.targetDirectory,
    timeoutMs: context.timeoutMs,
    autoApprove: false,
    ...(context.signal === undefined ? {} : { signal: context.signal }),
  });
  ensureActive(context.signal);
  const usage = dependencies.usage.capture({
    modelShortName: model.shortName,
    directory: context.targetDirectory,
    startMs: startedAt.getTime() - 2000,
    endMs: startedAt.getTime() + agent.durationMs + 15_000,
  });
  const testsModified = await dependencies.git.hasModifiedTests(context.testSnapshot);
  if (testsModified) await dependencies.git.restoreTests(context.testSnapshot);
  const testExecution = await executeTests(
    dependencies.processRunner,
    context.targetDirectory,
    context.testTimeoutMs,
    testLogFile,
    context.signal,
  );
  const tests = testExecution.execution;
  const changes = await dependencies.git.changes();
  const incidents = [
    ...classifyIncidents({
      output: agent.output,
      timedOut: agent.timedOut,
      exitCode: agent.exitCode,
      startupError: agent.startupError,
    }),
    ...(tests.timedOut ? [{ kind: "timeout" as const, message: "Timeout de tests" }] : []),
  ];
  const success = isSuccessfulExecution({
    agentExitCode: agent.exitCode,
    testsExitCode: tests.exitCode,
    failedTests: tests.failed,
    testsModified,
  });
  writeFileSync(join(context.logsRoot, context.runId, logFile), agent.output, "utf8");
  writeFileSync(
    join(context.logsRoot, context.runId, testLogFile),
    testExecution.fullOutput,
    "utf8",
  );
  return {
    model,
    startedAt: startedAt.toISOString(),
    durationMs: agent.durationMs,
    agentExitCode: agent.exitCode,
    timedOut: agent.timedOut,
    tests,
    changes,
    usage,
    incidents,
    testsModified,
    logFile,
    success,
  };
}

export async function runBenchmark(
  dependencies: BenchmarkDependencies,
  options: BenchmarkOptions,
): Promise<BenchmarkRun> {
  const now = options.now ?? (() => new Date());
  const progress = options.progress ?? (() => undefined);
  await dependencies.git.assertClean();
  const models = await dependencies.openCode.discoverModels();
  if (models.length === 0) throw new Error("No se encontraron modelos opencode-go");
  const runId = dependencies.runStore.createRunDirectory(now());
  const startedAt = now();
  const run: BenchmarkRun = {
    schemaVersion: runSchemaVersion,
    runId,
    status: "running",
    targetDirectory: options.targetDirectory,
    gitCommit: await dependencies.git.currentCommit(),
    prompt: options.prompt,
    startedAt: startedAt.toISOString(),
    completedAt: null,
    expectedModels: models,
    results: [],
  };
  dependencies.runStore.save(run);
  const testSnapshot = await dependencies.git.snapshotTests();
  const usedLogFiles = new Set<string>();
  try {
    for (const [index, model] of models.entries()) {
      ensureActive(options.signal);
      progress(`[${index + 1}/${models.length}] ${model.id}`);
      await dependencies.git.resetHardAndClean();
      const result = await executeModel(
        model,
        dependencies,
        {
          runId,
          logsRoot: options.logsRoot,
          targetDirectory: options.targetDirectory,
          prompt: options.prompt,
          timeoutMs: options.timeoutMs,
          testTimeoutMs: options.testTimeoutMs,
          testSnapshot,
          ...(options.signal === undefined ? {} : { signal: options.signal }),
          now,
        },
        usedLogFiles,
      );
      run.results.push(result);
      dependencies.runStore.save(run);
    }
    run.status = "completed";
    return run;
  } catch (error) {
    run.status = "interrupted";
    throw error;
  } finally {
    await dependencies.git.resetHardAndClean();
    run.completedAt = now().toISOString();
    dependencies.runStore.save(run);
  }
}
