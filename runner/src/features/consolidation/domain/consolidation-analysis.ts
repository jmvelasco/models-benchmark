import type { BenchmarkRun, ModelIdentity, ModelRunResult } from "../../../shared/domain/run";

export const modelGroups = [
  "descartados",
  "datos parciales",
  "excelentes",
  "no fiables",
  "inestables",
  "buenos",
] as const;

export type ModelGroup = (typeof modelGroups)[number];

export interface ConsolidatedModel {
  model: ModelIdentity;
  appearances: number;
  successes: number;
  failedExecutions: number;
  successRate: number;
  fullCoverage: boolean;
  durationStdDevMs: number;
  incidentExecutions: number;
  incidentRate: number;
  averageDurationMs: number;
  averageChangedLines: number;
  inputTokens: number;
  outputTokens: number;
  reasoningTokens: number;
  realTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  cost: number;
  usageCapturedExecutions: number;
  usageUnavailableExecutions: number;
  discarded: boolean;
  group: ModelGroup;
}

export interface ConsolidatedExecution {
  runId: string;
  model: ModelIdentity;
  success: boolean;
  agentExitCode: number | null;
  durationMs: number;
  testsPassed: number | null;
  testsFailed: number | null;
  testsModified: boolean;
  incidents: string[];
  filesChanged: number;
  insertions: number;
  deletions: number;
  usageStatus: "captured" | "unavailable";
}

export interface ConsolidationAnalysis {
  runIds: string[];
  totalRuns: number;
  executions: ConsolidatedExecution[];
  ranking: ConsolidatedModel[];
  consumptionRanking: ConsolidatedModel[];
  podium: ConsolidatedModel[];
  groups: Record<ModelGroup, ConsolidatedModel[]>;
}

function mean(values: number[]): number {
  return values.length === 0 ? 0 : values.reduce((sum, value) => sum + value, 0) / values.length;
}

function populationStandardDeviation(values: number[]): number {
  if (values.length === 0) return 0;
  const average = mean(values);
  return Math.sqrt(mean(values.map((value) => (value - average) ** 2)));
}

function groupFor(entry: Omit<ConsolidatedModel, "group">): ModelGroup {
  if (entry.discarded) return "descartados";
  if (!entry.fullCoverage) return "datos parciales";
  if (entry.successRate === 1 && entry.incidentExecutions === 0) return "excelentes";
  if (entry.successes === 0) return "no fiables";
  if (entry.successRate < 0.5 || entry.incidentExecutions > 0) return "inestables";
  return "buenos";
}

function createEntry(results: ModelRunResult[], totalRuns: number): ConsolidatedModel {
  const firstResult = results[0]!;
  const successes = results.filter((result) => result.success).length;
  const incidentExecutions = results.filter((result) => result.incidents.length > 0).length;
  const inputTokens = results.reduce((sum, result) => sum + result.usage.input, 0);
  const outputTokens = results.reduce((sum, result) => sum + result.usage.output, 0);
  const reasoningTokens = results.reduce((sum, result) => sum + result.usage.reasoning, 0);
  const base = {
    model: firstResult.model,
    appearances: results.length,
    successes,
    failedExecutions: results.length - successes,
    successRate: successes / results.length,
    fullCoverage: results.length === totalRuns,
    durationStdDevMs: populationStandardDeviation(results.map((result) => result.durationMs)),
    incidentExecutions,
    incidentRate: incidentExecutions / results.length,
    averageDurationMs: mean(results.map((result) => result.durationMs)),
    averageChangedLines: mean(results.map((result) => result.changes.insertions + result.changes.deletions)),
    inputTokens,
    outputTokens,
    reasoningTokens,
    realTokens: inputTokens + outputTokens + reasoningTokens,
    cacheReadTokens: results.reduce((sum, result) => sum + result.usage.cacheRead, 0),
    cacheWriteTokens: results.reduce((sum, result) => sum + result.usage.cacheWrite, 0),
    cost: results.reduce((sum, result) => sum + result.usage.cost, 0),
    usageCapturedExecutions: results.filter((result) => result.usage.status === "captured").length,
    usageUnavailableExecutions: results.filter((result) => result.usage.status === "unavailable").length,
    discarded: results.some((result) => result.incidents.some((incident) => incident.kind === "provider-restriction")),
  };
  return { ...base, group: groupFor(base) };
}

function compareEntries(left: ConsolidatedModel, right: ConsolidatedModel): number {
  return (
    right.successRate - left.successRate ||
    left.failedExecutions - right.failedExecutions ||
    Number(right.fullCoverage) - Number(left.fullCoverage) ||
    left.durationStdDevMs - right.durationStdDevMs ||
    left.incidentRate - right.incidentRate ||
    left.averageDurationMs - right.averageDurationMs ||
    left.averageChangedLines - right.averageChangedLines ||
    left.model.id.localeCompare(right.model.id, "en")
  );
}

function groupResults(results: ModelRunResult[]): ModelRunResult[][] {
  const byModel = new Map<string, ModelRunResult[]>();
  results.forEach((result) => {
    const values = byModel.get(result.model.id) ?? [];
    values.push(result);
    byModel.set(result.model.id, values);
  });
  return [...byModel.values()];
}

function emptyGroups(): Record<ModelGroup, ConsolidatedModel[]> {
  return {
    descartados: [],
    "datos parciales": [],
    excelentes: [],
    "no fiables": [],
    inestables: [],
    buenos: [],
  };
}

function assignGroups(ranking: ConsolidatedModel[]): Record<ModelGroup, ConsolidatedModel[]> {
  const groups = emptyGroups();
  ranking.forEach((entry) => groups[entry.group].push(entry));
  return groups;
}

function createExecution(runId: string, result: ModelRunResult): ConsolidatedExecution {
  return {
    runId,
    model: result.model,
    success: result.success,
    agentExitCode: result.agentExitCode,
    durationMs: result.durationMs,
    testsPassed: result.tests.passed,
    testsFailed: result.tests.failed,
    testsModified: result.testsModified,
    incidents: result.incidents.map((incident) => incident.message),
    filesChanged: result.changes.filesChanged,
    insertions: result.changes.insertions,
    deletions: result.changes.deletions,
    usageStatus: result.usage.status,
  };
}

export function analyzeConsolidation(runs: BenchmarkRun[]): ConsolidationAnalysis {
  const completedRuns = runs.filter((run) => run.status === "completed");
  const allResults = completedRuns.flatMap((run) => run.results);
  const ranking = groupResults(allResults)
    .map((results) => createEntry(results, completedRuns.length))
    .sort(compareEntries);
  return {
    runIds: completedRuns.map((run) => run.runId),
    totalRuns: completedRuns.length,
    executions: completedRuns.flatMap((run) =>
      run.results.map((result) => createExecution(run.runId, result)),
    ),
    ranking,
    consumptionRanking: [...ranking].sort(
      (left, right) => right.realTokens - left.realTokens || left.model.id.localeCompare(right.model.id, "en"),
    ),
    podium: ranking.filter((entry) => !entry.discarded).slice(0, 3),
    groups: assignGroups(ranking),
  };
}
