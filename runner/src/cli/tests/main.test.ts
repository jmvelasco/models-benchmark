import { describe, expect, it } from "bun:test";
import { resolve } from "node:path";
import type { CliCommand } from "../arguments";
import { main } from "../main";

describe("The Cli", () => {
  it("prints help and reports usage failures without dispatching a command", async () => {
    const output: string[] = [];
    const io = { write: (message: string) => output.push(message) };
    let dispatched = false;
    const dispatch = async () => {
      dispatched = true;
    };

    const helpCode = await main([], io, dispatch);
    const errorCode = await main(["unknown"], io, dispatch);

    expect(helpCode).toBe(0);
    expect(errorCode).toBe(1);
    expect(dispatched).toBe(false);
    expect(output.join("\n")).toContain("Uso:");
    expect(output.join("\n")).toContain("ERROR: Comando desconocido");
  });

  it("dispatches the parsed run, report and consolidation commands", async () => {
    const output: string[] = [];
    const commands: CliCommand[] = [];
    const dispatch = async (command: Exclude<CliCommand, { kind: "help" }>) => {
      commands.push(command);
    };

    const runCode = await main(
      [
        "run",
        "--target",
        "./target",
        "--logs",
        "./logs",
        "--reports",
        "./reports",
        "--timeout",
        "12",
        "--test-timeout",
        "34",
        "--prompt",
        "corrige",
      ],
      { write: (message) => output.push(message) },
      dispatch,
    );
    const reportCode = await main(
      ["report", "--run", "run_123", "--logs", "./logs", "--reports", "./reports"],
      { write: (message) => output.push(message) },
      dispatch,
    );
    const consolidationCode = await main(
      [
        "consolidate",
        "--model",
        "opencode-go/redactor",
        "--timeout",
        "56",
        "--logs",
        "./logs",
        "--reports",
        "./reports",
      ],
      { write: (message) => output.push(message) },
      dispatch,
    );

    expect([runCode, reportCode, consolidationCode]).toEqual([0, 0, 0]);
    expect(commands).toEqual([
      {
        kind: "run",
        targetDirectory: resolve("target"),
        logsRoot: resolve("logs"),
        reportsRoot: resolve("reports"),
        timeoutMs: 12_000,
        testTimeoutMs: 34_000,
        prompt: "corrige",
      },
      {
        kind: "report",
        runId: "run_123",
        logsRoot: resolve("logs"),
        reportsRoot: resolve("reports"),
      },
      {
        kind: "consolidate",
        modelId: "opencode-go/redactor",
        timeoutMs: 56_000,
        logsRoot: resolve("logs"),
        reportsRoot: resolve("reports"),
      },
    ]);
    expect(output).toEqual([]);
  });

  it("translates command runner failures into an error message and non-zero exit code", async () => {
    const output: string[] = [];

    const code = await main(
      ["report"],
      { write: (message) => output.push(message) },
      async () => {
        throw new Error("No se encontraron ejecuciones");
      },
    );

    expect(code).toBe(1);
    expect(output).toEqual(["ERROR: No se encontraron ejecuciones"]);
  });
});
