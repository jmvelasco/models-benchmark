import { join, resolve } from "node:path";

export const runPrompt =
  "Inspecciona todos los módulos del proyecto, ejecuta los tests, localiza las discrepancias de negocio entre archivos y corrige el código sin modificar los tests hasta lograr que toda la suite pase en verde.";

const defaultTimeoutSeconds = 180;
const defaultConsolidationTimeoutSeconds = 600;

export interface RunCommand {
  kind: "run";
  targetDirectory: string;
  logsRoot: string;
  reportsRoot: string;
  timeoutMs: number;
  testTimeoutMs: number;
  prompt: string;
}

export interface ReportCommand {
  kind: "report";
  logsRoot: string;
  reportsRoot: string;
  runId: string | null;
}

export interface ConsolidateCommand {
  kind: "consolidate";
  logsRoot: string;
  reportsRoot: string;
  modelId: string;
  timeoutMs: number;
}

export interface HelpCommand {
  kind: "help";
}

export type CliCommand = RunCommand | ReportCommand | ConsolidateCommand | HelpCommand;

function valueAfter(args: string[], index: number, option: string): string {
  const value = args[index + 1];
  if (value === undefined || value.startsWith("--")) {
    throw new Error(`Falta el valor de ${option}`);
  }
  return value;
}

function secondsToMilliseconds(value: string, option: string): number {
  const seconds = Number(value);
  if (!Number.isFinite(seconds) || seconds <= 0) {
    throw new Error(`${option} debe ser un número positivo de segundos`);
  }
  return Math.round(seconds * 1000);
}

function defaultPaths(environment: Record<string, string | undefined>) {
  const runnerRoot = resolve(import.meta.dir, "../..");
  return {
    runnerRoot,
    logsRoot: environment.BENCHMARK_LOGS_ROOT ?? join(runnerRoot, "logs"),
    reportsRoot: environment.BENCHMARK_REPORTS_ROOT ?? runnerRoot,
    targetDirectory: environment.BENCHMARK_TARGET_DIR ?? resolve(runnerRoot, "../target"),
  };
}

function parseRun(args: string[], environment: Record<string, string | undefined>): RunCommand {
  const defaults = defaultPaths(environment);
  const command: RunCommand = {
    kind: "run",
    targetDirectory: defaults.targetDirectory,
    logsRoot: defaults.logsRoot,
    reportsRoot: defaults.reportsRoot,
    timeoutMs: defaultTimeoutSeconds * 1000,
    testTimeoutMs: defaultTimeoutSeconds * 1000,
    prompt: runPrompt,
  };
  for (let index = 1; index < args.length; index += 1) {
    const option = args[index]!;
    if (option === "--target") command.targetDirectory = resolve(valueAfter(args, index, option));
    else if (option === "--logs") command.logsRoot = resolve(valueAfter(args, index, option));
    else if (option === "--reports") command.reportsRoot = resolve(valueAfter(args, index, option));
    else if (option === "--timeout") command.timeoutMs = secondsToMilliseconds(valueAfter(args, index, option), option);
    else if (option === "--test-timeout") command.testTimeoutMs = secondsToMilliseconds(valueAfter(args, index, option), option);
    else if (option === "--prompt") command.prompt = valueAfter(args, index, option);
    else throw new Error(`Opción desconocida: ${option}`);
    index += 1;
  }
  return command;
}

function parseReport(args: string[], environment: Record<string, string | undefined>): ReportCommand {
  const defaults = defaultPaths(environment);
  const command: ReportCommand = {
    kind: "report",
    logsRoot: defaults.logsRoot,
    reportsRoot: defaults.reportsRoot,
    runId: null,
  };
  for (let index = 1; index < args.length; index += 1) {
    const option = args[index]!;
    if (option === "--logs") command.logsRoot = resolve(valueAfter(args, index, option));
    else if (option === "--reports") command.reportsRoot = resolve(valueAfter(args, index, option));
    else if (option === "--run") command.runId = valueAfter(args, index, option);
    else throw new Error(`Opción desconocida: ${option}`);
    index += 1;
  }
  return command;
}

function parseConsolidate(args: string[], environment: Record<string, string | undefined>): ConsolidateCommand {
  const defaults = defaultPaths(environment);
  const command: ConsolidateCommand = {
    kind: "consolidate",
    logsRoot: defaults.logsRoot,
    reportsRoot: defaults.reportsRoot,
    modelId: environment.CONSOLIDATOR_MODEL ?? "opencode-go/gpt-6-luna",
    timeoutMs: defaultConsolidationTimeoutSeconds * 1000,
  };
  for (let index = 1; index < args.length; index += 1) {
    const option = args[index]!;
    if (option === "--logs") command.logsRoot = resolve(valueAfter(args, index, option));
    else if (option === "--reports") command.reportsRoot = resolve(valueAfter(args, index, option));
    else if (option === "--model") command.modelId = valueAfter(args, index, option);
    else if (option === "--timeout") command.timeoutMs = secondsToMilliseconds(valueAfter(args, index, option), option);
    else throw new Error(`Opción desconocida: ${option}`);
    index += 1;
  }
  return command;
}

export function parseCliArguments(
  args: string[],
  environment: Record<string, string | undefined> = process.env,
): CliCommand {
  const [command] = args;
  if (command === undefined || command === "help" || command === "--help" || command === "-h") {
    return { kind: "help" };
  }
  if (command === "run") return parseRun(args, environment);
  if (command === "report") return parseReport(args, environment);
  if (command === "consolidate") return parseConsolidate(args, environment);
  throw new Error(`Comando desconocido: ${command}`);
}
