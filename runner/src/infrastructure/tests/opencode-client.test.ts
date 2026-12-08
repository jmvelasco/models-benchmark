import { describe, expect, it } from "bun:test";
import { OpenCodeCliClient } from "../opencode-client";
import type { ProcessResult, ProcessRunner, ProcessSpec } from "../process-runner";

class RecordingProcessRunner implements ProcessRunner {
  readonly calls: ProcessSpec[] = [];

  async execute(spec: ProcessSpec): Promise<ProcessResult> {
    this.calls.push(spec);
    if (spec.args[0] === "models") {
      return {
        output: "\u001b[32mopencode-go/alpha\u001b[0m\nopencode-go/beta\nopencode-go/alpha\nother/model\n",
        exitCode: 0,
        signal: null,
        timedOut: false,
        durationMs: 1,
        startupError: null,
      };
    }
    return {
      output: "\u001b[31mrespuesta\u001b[0m\n",
      exitCode: 0,
      signal: null,
      timedOut: false,
      durationMs: 1,
      startupError: null,
    };
  }
}

describe("The OpenCodeClient", () => {
  it("discovers unique opencode-go models and runs the selected model with sanitized output", async () => {
    const processRunner = new RecordingProcessRunner();
    const client = new OpenCodeCliClient(processRunner);

    const models = await client.discoverModels();
    const execution = await client.runAgent({
      modelId: models[0]!.id,
      prompt: "fix it",
      cwd: "/target",
      timeoutMs: 1000,
      autoApprove: true,
    });

    expect(models.map(({ id }) => id)).toEqual(["opencode-go/alpha", "opencode-go/beta"]);
    expect(models[0]).toMatchObject({ shortName: "alpha", slug: "opencode-go_alpha" });
    expect(execution.output).toBe("respuesta\n");
    expect(processRunner.calls[1]?.args).toEqual(["run", "--auto", "-m", "opencode-go/alpha", "fix it"]);
    expect(processRunner.calls[1]?.cwd).toBe("/target");
  });
});
