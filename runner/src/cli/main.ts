import { resolve } from "node:path";
import { runBenchmark } from "../features/benchmark-execution/application/benchmark-runner";
import { GitCliRepository } from "../features/benchmark-execution/infrastructure/git-repository";
import { SqliteUsageRepository } from "../features/benchmark-execution/infrastructure/usage-repository";
import { consolidateBenchmark } from "../features/consolidation/application/consolidation";
import { generateRunReports } from "../features/run-reporting/application/report-generation";
import { OpenCodeCliClient } from "../shared/infrastructure/opencode-client";
import { SpawnProcessRunner } from "../shared/infrastructure/process-runner";
import { FileRunRepository } from "../shared/infrastructure/run-repository";
import { parseCliArguments, type CliCommand } from "./arguments";

export interface CliIo {
  write(message: string): void;
}

const defaultIo: CliIo = { write: (message) => console.log(message) };

function helpText(): string {
  return [
    "Uso:",
    "  bun run run [--target DIR] [--logs DIR] [--reports DIR] [--timeout SEG] [--test-timeout SEG] [--prompt TEXTO]",
    "  bun run report [--run RUN_ID] [--logs DIR] [--reports DIR]",
    "  bun run consolidate [--model MODELO] [--timeout SEG] [--logs DIR] [--reports DIR]",
    "",
    "Variables: BENCHMARK_TARGET_DIR, BENCHMARK_LOGS_ROOT, BENCHMARK_REPORTS_ROOT, CONSOLIDATOR_MODEL.",
  ].join("\n");
}

async function executeRun(command: Extract<CliCommand, { kind: "run" }>, io: CliIo): Promise<void> {
  const processRunner = new SpawnProcessRunner();
  const runStore = new FileRunRepository(command.logsRoot);
  const controller = new AbortController();
  const interrupt = () => {
    io.write("Interrupción solicitada; restaurando el proyecto objetivo...");
    controller.abort();
  };
  process.once("SIGINT", interrupt);
  process.once("SIGTERM", interrupt);
  try {
    const run = await runBenchmark(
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
        progress: (message) => io.write(message),
      },
    );
    const reports = await generateRunReports(
      { runStore },
      { logsRoot: command.logsRoot, reportsRoot: command.reportsRoot, runId: run.runId },
    );
    const successes = run.results.filter((result) => result.success).length;
    io.write(`Batería ${run.runId}: ${successes}/${run.results.length} éxitos completos`);
    io.write(`Informe: ${reports[0]}`);
  } finally {
    process.removeListener("SIGINT", interrupt);
    process.removeListener("SIGTERM", interrupt);
  }
}

async function executeReport(command: Extract<CliCommand, { kind: "report" }>, io: CliIo): Promise<void> {
  const reports = await generateRunReports(
    { runStore: new FileRunRepository(command.logsRoot) },
    command,
  );
  reports.forEach((path) => io.write(`Informe generado: ${path}`));
}

async function executeConsolidate(
  command: Extract<CliCommand, { kind: "consolidate" }>,
  io: CliIo,
): Promise<void> {
  const result = await consolidateBenchmark(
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
  );
  io.write(`Informe consolidado: ${result.reportPath}`);
  result.analysis.ranking.slice(0, 5).forEach((entry, index) => {
    io.write(`${index + 1}. ${entry.model.id} (${entry.group})`);
  });
}

async function execute(command: CliCommand, io: CliIo): Promise<void> {
  if (command.kind === "help") {
    io.write(helpText());
    return;
  }
  if (command.kind === "run") {
    await executeRun(command, io);
    return;
  }
  if (command.kind === "report") {
    await executeReport(command, io);
    return;
  }
  await executeConsolidate(command, io);
}

export async function main(argv: string[], io: CliIo = defaultIo): Promise<number> {
  try {
    await execute(parseCliArguments(argv), io);
    return 0;
  } catch (error) {
    io.write(`ERROR: ${error instanceof Error ? error.message : String(error)}`);
    return 1;
  }
}

if (import.meta.main) {
  process.exitCode = await main(process.argv.slice(2));
}
