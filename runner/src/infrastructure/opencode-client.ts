import type { ModelIdentity } from "../domain/run";
import { sanitizeTerminalOutput } from "../shared/terminal-output";
import { SpawnProcessRunner, type ProcessRunner } from "./process-runner";

export interface AgentRunInput {
  modelId: string;
  prompt: string;
  cwd: string;
  timeoutMs: number;
  autoApprove: boolean;
  signal?: AbortSignal;
}

export interface AgentRunResult {
  output: string;
  exitCode: number | null;
  timedOut: boolean;
  durationMs: number;
  startupError: string | null;
}

export interface OpenCodeClient {
  discoverModels(): Promise<ModelIdentity[]>;
  runAgent(input: AgentRunInput): Promise<AgentRunResult>;
}

function slugify(modelId: string): string {
  const safe = modelId.replace(/\//g, "_").replace(/[^a-zA-Z0-9_.-]/g, "");
  return safe || "model";
}

function modelIdentity(id: string): ModelIdentity {
  return { id, shortName: id.split("/").at(-1) ?? id, slug: slugify(id) };
}

export class OpenCodeCliClient implements OpenCodeClient {
  constructor(private readonly processRunner: ProcessRunner = new SpawnProcessRunner()) {}

  async discoverModels(): Promise<ModelIdentity[]> {
    const result = await this.processRunner.execute({
      command: "opencode",
      args: ["models"],
      cwd: process.cwd(),
      environment: {},
      timeoutMs: 30_000,
    });
    if (result.exitCode !== 0) {
      throw new Error(sanitizeTerminalOutput(result.output).trim() || "No se pudieron listar los modelos");
    }
    const identifiers = sanitizeTerminalOutput(result.output)
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.includes("opencode-go"))
      .filter((line, index, values) => values.indexOf(line) === index);
    return identifiers.map(modelIdentity);
  }

  async runAgent(input: AgentRunInput): Promise<AgentRunResult> {
    const result = await this.processRunner.execute({
      command: "opencode",
      args: [
        "run",
        ...(input.autoApprove ? ["--auto"] : []),
        "-m",
        input.modelId,
        input.prompt,
      ],
      cwd: input.cwd,
      environment: {},
      timeoutMs: input.timeoutMs,
      ...(input.signal === undefined ? {} : { signal: input.signal }),
    });
    return {
      output: sanitizeTerminalOutput(result.output),
      exitCode: result.exitCode,
      timedOut: result.timedOut,
      durationMs: result.durationMs,
      startupError: result.startupError,
    };
  }
}
