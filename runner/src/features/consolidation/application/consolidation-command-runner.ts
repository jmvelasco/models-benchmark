import {
  consolidateBenchmark,
  type ConsolidationDependencies,
  type ConsolidationOptions,
  type ConsolidationResult,
} from "./consolidation";

export interface CommandOutput {
  write(message: string): void;
}

export type ConsolidationCommandOptions = ConsolidationOptions;

export async function runConsolidationCommand(
  dependencies: ConsolidationDependencies,
  options: ConsolidationCommandOptions,
  output: CommandOutput,
): Promise<ConsolidationResult> {
  const result = await consolidateBenchmark(dependencies, options);
  output.write(`Informe consolidado: ${result.reportPath}`);
  result.analysis.ranking.slice(0, 5).forEach((entry, index) => {
    output.write(`${index + 1}. ${entry.model.id} (${entry.group})`);
  });
  return result;
}
