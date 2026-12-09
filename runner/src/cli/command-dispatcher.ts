import { resolve } from "node:path";
import { runBenchmarkCommand } from "../features/benchmark-execution/application/benchmark-command-runner";
import { GitCliRepository } from "../features/benchmark-execution/infrastructure/git-repository";
import { SqliteUsageRepository } from "../features/benchmark-execution/infrastructure/usage-repository";
import { runConsolidationCommand } from "../features/consolidation/application/consolidation-command-runner";
import { generateRunReports } from "../features/run-reporting/application/report-generation";
import { runReportCommand } from "../features/run-reporting/application/report-command-runner";
import { OpenCodeCliClient } from "../shared/infrastructure/opencode-client";
import { SpawnProcessRunner } from "../shared/infrastructure/process-runner";
import { FileRunRepository } from "../shared/infrastructure/run-repository";
import type { CliCommand, RunCommand } from "./arguments";

export interface CliOutput {
  write(message: string): void;
}

type ExecutableCommand = Exclude<CliCommand, { kind: "help" }>;

async function dispatchRun(command: RunCommand, output: CliOutput): Promise<void> {
  const processRunner = new SpawnProcessRunner();
  const runStore = new FileRunRepository(command.logsRoot);
  const controller = new AbortController();
  const interrupt = () => {
    output.write("Interrupción solicitada; restaurando el proyecto objetivo...");
    controller.abort();
  };
  process.once("SIGINT", interrupt);
  process.once("SIGTERM", interrupt);
  try {
    const run = await runBenchmarkCommand(
      {
        openCode: new OpenCodeCliClient(processRunner),
        git: new GitCliRepository(command.targetDirectory, processRunner),
        usage: new SqliteUsageRepository(),
        runStore,
        processRunner,
      },
      {
        targetDirectory: command.targetDirectory,
        logsRoot: command.logsRoot,
        prompt: command.prompt,
        timeoutMs: command.timeoutMs,
        testTimeoutMs: command.testTimeoutMs,
        signal: controller.signal,
      },
      output,
    );
    const reports = await generateRunReports(
      { runStore },
      { logsRoot: command.logsRoot, reportsRoot: command.reportsRoot, runId: run.runId },
    );
    output.write(`Informe: ${reports[0]}`);
  } finally {
    process.removeListener("SIGINT", interrupt);
    process.removeListener("SIGTERM", interrupt);
  }
}

export async function dispatchCommand(command: ExecutableCommand, output: CliOutput): Promise<void> {
  switch (command.kind) {
    case "run":
      await dispatchRun(command, output);
      return;
    case "report":
      await runReportCommand({ runStore: new FileRunRepository(command.logsRoot) }, command, output);
      return;
    case "consolidate":
      await runConsolidationCommand(
        {
          openCode: new OpenCodeCliClient(),
          runStore: new FileRunRepository(command.logsRoot),
        },
        {
          reportsRoot: command.reportsRoot,
          runnerRoot: resolve(import.meta.dir, "../.."),
          modelId: command.modelId,
          timeoutMs: command.timeoutMs,
        },
        output,
      );
  }
}
