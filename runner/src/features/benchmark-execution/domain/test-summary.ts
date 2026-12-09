export interface TestSummary {
  passed: number | null;
  failed: number | null;
}

function lastNumber(output: string, pattern: RegExp): number | null {
  const matches = [...output.matchAll(pattern)];
  const lastMatch = matches.at(-1);
  return lastMatch?.[1] === undefined ? null : Number(lastMatch[1]);
}

export function parseTestSummary(output: string): TestSummary {
  return {
    passed: lastNumber(output, /(\d+)\s+pass\b/g),
    failed: lastNumber(output, /(\d+)\s+fail\b/g),
  };
}
