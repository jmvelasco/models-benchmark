import {
  generateRunReports,
  type ReportGenerationDependencies,
  type ReportGenerationOptions,
} from "./report-generation";

export interface CommandOutput {
  write(message: string): void;
}

export type ReportCommandOptions = ReportGenerationOptions;

export async function runReportCommand(
  dependencies: ReportGenerationDependencies,
  options: ReportCommandOptions,
  output: CommandOutput,
): Promise<string[]> {
  const reports = await generateRunReports(dependencies, options);
  reports.forEach((path) => output.write(`Informe generado: ${path}`));
  return reports;
}
