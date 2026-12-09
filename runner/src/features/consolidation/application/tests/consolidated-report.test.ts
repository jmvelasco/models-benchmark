import { describe, expect, it } from "bun:test";
import type { ConsolidationAnalysis } from "../../domain/consolidation-analysis";
import { assertValidConsolidatedReport, requiredConsolidatedSections } from "../consolidated-report";

function analysis(): ConsolidationAnalysis {
  const entry = {
    model: { id: "opencode-go/alpha", shortName: "alpha", slug: "opencode-go_alpha" },
    appearances: 1,
    successes: 1,
    failedExecutions: 0,
    successRate: 1,
    fullCoverage: true,
    durationStdDevMs: 0,
    incidentExecutions: 0,
    incidentRate: 0,
    averageDurationMs: 100,
    averageChangedLines: 2,
    inputTokens: 1,
    outputTokens: 2,
    reasoningTokens: 3,
    realTokens: 6,
    cacheReadTokens: 0,
    cacheWriteTokens: 0,
    cost: 0.1,
    usageCapturedExecutions: 1,
    usageUnavailableExecutions: 0,
    discarded: false,
    group: "excelentes" as const,
  };
  return {
    runIds: ["run_1"],
    totalRuns: 1,
    executions: [],
    ranking: [entry],
    consumptionRanking: [entry],
    podium: [entry],
    groups: {
      descartados: [],
      "datos parciales": [],
      excelentes: [entry],
      "no fiables": [],
      inestables: [],
      buenos: [],
    },
  };
}

function validReport(): string {
  return requiredConsolidatedSections
    .map((section) => `${section}\n\nContenido de \`opencode-go/alpha\`.`)
    .join("\n\n");
}

describe("The ConsolidatedReportValidation", () => {
  it("accepts only reports with every required section and every ranked model", () => {
    expect(() => assertValidConsolidatedReport(validReport(), analysis())).not.toThrow();
    expect(() =>
      assertValidConsolidatedReport(validReport().replace("## Conclusiones", "## Otra"), analysis()),
    ).toThrow("Falta la sección");
    expect(() =>
      assertValidConsolidatedReport(validReport().replaceAll("opencode-go/alpha", "invented/model"), analysis()),
    ).toThrow("No aparece el modelo");
  });
});
