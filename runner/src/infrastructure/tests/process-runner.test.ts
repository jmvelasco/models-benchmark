import { describe, expect, it } from "bun:test";
import { SpawnProcessRunner } from "../process-runner";

describe("The ProcessRunner", () => {
  it("terminates a running process when its abort signal is triggered", async () => {
    const runner = new SpawnProcessRunner();
    const controller = new AbortController();
    const startedAt = Date.now();
    setTimeout(() => controller.abort(), 50);

    const result = await runner.execute({
      command: process.execPath,
      args: ["-e", "setTimeout(() => {}, 5000)"],
      cwd: process.cwd(),
      environment: {},
      timeoutMs: 5000,
      signal: controller.signal,
    });

    expect(result.timedOut).toBe(false);
    expect(Date.now() - startedAt).toBeLessThan(3000);
  });

  it("captures output and terminates a process that exceeds its timeout", async () => {
    const runner = new SpawnProcessRunner();
    const startedAt = Date.now();

    const result = await runner.execute({
      command: process.execPath,
      args: ["-e", "process.stdout.write('ready'); setTimeout(() => {}, 5000)"],
      cwd: process.cwd(),
      environment: {},
      timeoutMs: 150,
    });

    expect(result.output).toContain("ready");
    expect(result.timedOut).toBe(true);
    expect(result.exitCode).not.toBe(0);
    expect(Date.now() - startedAt).toBeLessThan(3000);
  });
});
