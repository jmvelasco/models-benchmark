import { describe, expect, it } from "bun:test";
import { parseTestSummary } from "../test-summary";

describe("The TestSummary", () => {
  it("reads the last pass and fail counts and reports absence when there is no summary", () => {
    const completed = "intermediate 2 pass\n 9 pass\n 1 fail\nRan 10 tests";
    const missing = "bun: command not found";

    expect(parseTestSummary(completed)).toEqual({ passed: 9, failed: 1 });
    expect(parseTestSummary(missing)).toEqual({ passed: null, failed: null });
  });
});
