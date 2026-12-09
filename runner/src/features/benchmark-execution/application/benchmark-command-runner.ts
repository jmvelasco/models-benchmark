import type { BenchmarkRun } from "../../../shared/domain/run";
import {
  runBenchmark,
  type BenchmarkDependencies,
  type BenchmarkOptions,
} from "./benchmark-runner";

export interface CommandOutput {
  write(message: string): void;
}

export type BenchmarkCommandOptions = Omit<BenchmarkOptions, "progress">;

export async function runBenchmarkCommand(
  dependencies: BenchmarkDependencies,
  options: BenchmarkCommandOptions,
  output: CommandOutput,
): Promise<BenchmarkRun> {
  const run = await runBenchmark(dependencies, {
    ...options,
    progress: (message) => output.write(message),
  });
  const successes = run.results.filter((result) => result.success).length;
  output.write(`Batería ${run.runId}: ${successes}/${run.results.length} éxitos completos`);
  return run;
}
