import { randomUUID } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import type { OpenCodeClient } from "../../../shared/infrastructure/opencode-client";
import type { RunStore } from "../../../shared/infrastructure/run-repository";
import { analyzeConsolidation, type ConsolidationAnalysis } from "../domain/consolidation-analysis";
import {
  assertValidConsolidatedReport,
  buildConsolidatedReportPrompt,
} from "../presentation/consolidated-report";

export interface ConsolidationDependencies {
  openCode: OpenCodeClient;
  runStore: RunStore;
}

export interface ConsolidationOptions {
  reportsRoot: string;
  runnerRoot: string;
  modelId: string;
  timeoutMs: number;
}

export interface ConsolidationResult {
  reportPath: string;
  analysis: ConsolidationAnalysis;
}

function removeQuietly(path: string): void {
  rmSync(path, { force: true });
}

export async function consolidateBenchmark(
  dependencies: ConsolidationDependencies,
  options: ConsolidationOptions,
): Promise<ConsolidationResult> {
  const analysis = analyzeConsolidation(dependencies.runStore.loadAll());
  if (analysis.totalRuns === 0) {
    throw new Error("No hay baterías completadas para consolidar");
  }
  mkdirSync(options.reportsRoot, { recursive: true });
  const operation = randomUUID();
  const analysisPath = join(options.reportsRoot, `.opencode-consolidation-${operation}-analysis.json`);
  const generatedPath = join(options.reportsRoot, `.opencode-consolidation-${operation}-report.md`);
  const reportPath = join(options.reportsRoot, "opencode-go_informe_consolidado.md");
  const temporaryFinalPath = `${reportPath}.tmp`;
  writeFileSync(analysisPath, `${JSON.stringify(analysis, null, 2)}\n`, "utf8");
  try {
    const execution = await dependencies.openCode.runAgent({
      modelId: options.modelId,
      prompt: buildConsolidatedReportPrompt(analysisPath, generatedPath, analysis),
      cwd: options.runnerRoot,
      timeoutMs: options.timeoutMs,
      autoApprove: true,
    });
    if (execution.exitCode !== 0 || execution.startupError !== null) {
      throw new Error((execution.startupError ?? execution.output.trim()) || "El redactor terminó con error");
    }
    if (!existsSync(generatedPath)) throw new Error("El redactor no generó el informe solicitado");
    const report = readFileSync(generatedPath, "utf8");
    assertValidConsolidatedReport(report, analysis);
    writeFileSync(temporaryFinalPath, report, "utf8");
    renameSync(temporaryFinalPath, reportPath);
    return { reportPath, analysis };
  } finally {
    removeQuietly(analysisPath);
    removeQuietly(generatedPath);
    removeQuietly(temporaryFinalPath);
  }
}
