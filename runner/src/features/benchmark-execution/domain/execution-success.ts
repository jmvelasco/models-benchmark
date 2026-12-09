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
