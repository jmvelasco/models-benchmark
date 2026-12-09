import { describe, expect, it } from "bun:test";
import { isSuccessfulExecution } from "../execution-success";

describe("The ModelExecution", () => {
  it("is successful only when the agent, tests and test integrity are all correct", () => {
    const successful = {
      agentExitCode: 0,
      testsExitCode: 0,
      failedTests: 0,
      testsModified: false,
    };

    expect(isSuccessfulExecution(successful)).toBe(true);
    expect(isSuccessfulExecution({ ...successful, agentExitCode: 1 })).toBe(false);
    expect(isSuccessfulExecution({ ...successful, testsExitCode: 1 })).toBe(false);
    expect(isSuccessfulExecution({ ...successful, failedTests: 1 })).toBe(false);
    expect(isSuccessfulExecution({ ...successful, failedTests: null })).toBe(false);
    expect(isSuccessfulExecution({ ...successful, testsModified: true })).toBe(false);
  });
});
