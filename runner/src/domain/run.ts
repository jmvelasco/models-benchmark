export const runSchemaVersion = 1;

export type RunStatus = "running" | "completed" | "interrupted" | "failed";

export type IncidentKind =
  | "timeout"
  | "quota"
  | "rate-limit"
  | "provider-restriction"
  | "authentication"
  | "network"
  | "agent"
  | "startup";

export interface Incident {
  kind: IncidentKind;
  message: string;
}

export interface ModelIdentity {
  id: string;
  shortName: string;
  slug: string;
}

export interface UsageTotals {
  status: "captured" | "unavailable";
  input: number;
  output: number;
  reasoning: number;
  cacheRead: number;
  cacheWrite: number;
  cost: number;
  error: string | null;
}

export interface TestExecution {
  exitCode: number | null;
  timedOut: boolean;
  passed: number | null;
  failed: number | null;
  outputTail: string[];
  logFile: string;
}

export interface FileChanges {
  filesChanged: number;
  insertions: number;
  deletions: number;
  rawStat: string;
}

export interface ModelRunResult {
  model: ModelIdentity;
  startedAt: string;
  durationMs: number;
  agentExitCode: number | null;
  timedOut: boolean;
  tests: TestExecution;
  changes: FileChanges;
  usage: UsageTotals;
  incidents: Incident[];
  testsModified: boolean;
  logFile: string;
  success: boolean;
}

export interface BenchmarkRun {
  schemaVersion: number;
  runId: string;
  status: RunStatus;
  targetDirectory: string;
  gitCommit: string;
  prompt: string;
  startedAt: string;
  completedAt: string | null;
  expectedModels: ModelIdentity[];
  results: ModelRunResult[];
}

export interface ExecutionSuccessInput {
  agentExitCode: number | null;
  testsExitCode: number | null;
  failedTests: number | null;
  testsModified: boolean;
}

export function isSuccessfulExecution(input: ExecutionSuccessInput): boolean {
  return (
    input.agentExitCode === 0 &&
    input.testsExitCode === 0 &&
    input.failedTests === 0 &&
    !input.testsModified
  );
}

export function emptyUsage(error: string | null = null): UsageTotals {
  return {
    status: error === null ? "captured" : "unavailable",
    input: 0,
    output: 0,
    reasoning: 0,
    cacheRead: 0,
    cacheWrite: 0,
    cost: 0,
    error,
  };
}

export function emptyChanges(): FileChanges {
  return { filesChanged: 0, insertions: 0, deletions: 0, rawStat: "" };
}
