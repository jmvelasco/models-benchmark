import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import type { BenchmarkRun } from "../../../shared/domain/run";
import type { RunStore } from "../../../shared/infrastructure/run-repository";
import { generateRunReport } from "../presentation/run-report";

export interface ReportGenerationOptions {
  logsRoot: string;
  reportsRoot: string;
  runId: string | null;
}

export interface ReportGenerationDependencies {
  runStore: RunStore;
}

function selectRuns(dependencies: ReportGenerationDependencies, runId: string | null): BenchmarkRun[] {
  if (runId !== null) {
    try {
      return [dependencies.runStore.load(runId)];
    } catch {
      throw new Error(`No existe la ejecución ${runId}`);
    }
  }
  const runs = dependencies.runStore.loadAll();
  if (runs.length === 0) throw new Error("No se encontraron ejecuciones estructuradas");
  return runs;
}

function portableRelative(from: string, to: string): string {
  return relative(from, to).replace(/\\/g, "/");
}

function writeReport(path: string, content: string): void {
  const temporary = `${path}.tmp`;
  writeFileSync(temporary, content, "utf8");
  renameSync(temporary, path);
}

export async function generateRunReports(
  dependencies: ReportGenerationDependencies,
  options: ReportGenerationOptions,
): Promise<string[]> {
  const runs = selectRuns(dependencies, options.runId);
  mkdirSync(options.reportsRoot, { recursive: true });
  return runs.map((run) => {
    const logsRelativePath = portableRelative(options.reportsRoot, join(options.logsRoot, run.runId));
    const reportPath = join(options.reportsRoot, `opencode-go_informe_ab_${run.runId}.md`);
    writeReport(reportPath, generateRunReport(run, logsRelativePath));
    return reportPath;
  });
}
