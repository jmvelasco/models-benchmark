import { describe, expect, it } from "bun:test";
import { join, resolve } from "node:path";
import { parseCliArguments, runPrompt } from "../arguments";

describe("The CommandLine", () => {
  it("parses run report and consolidate options with workspace defaults and rejects unknown flags", () => {
    const runnerRoot = resolve(import.meta.dir, "../../..");
    const run = parseCliArguments(["run", "--target", "./custom-target", "--timeout", "12"]);
    const report = parseCliArguments(["report", "--run", "run_1"], {});
    const consolidate = parseCliArguments(["consolidate", "--model", "opencode-go/redactor"], {});
    const help = parseCliArguments([], {});

    if (run.kind !== "run") throw new Error("Se esperaba run");
    if (report.kind !== "report") throw new Error("Se esperaba report");
    if (consolidate.kind !== "consolidate") throw new Error("Se esperaba consolidate");

    expect(run.targetDirectory).toBe(resolve("./custom-target"));
    expect(run.logsRoot).toBe(join(runnerRoot, "logs"));
    expect(run.reportsRoot).toBe(runnerRoot);
    expect(run.timeoutMs).toBe(12_000);
    expect(run.prompt).toBe(runPrompt);
    expect(report.runId).toBe("run_1");
    expect(consolidate.modelId).toBe("opencode-go/redactor");
    expect(help.kind).toBe("help");
    expect(() => parseCliArguments(["run", "--unknown"], {})).toThrow("Opción desconocida");
  });
});
