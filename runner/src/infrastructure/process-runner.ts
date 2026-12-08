import { spawn, type ChildProcess } from "node:child_process";
import { StringDecoder } from "node:string_decoder";

export interface ProcessSpec {
  command: string;
  args: readonly string[];
  cwd: string;
  environment: Record<string, string>;
  timeoutMs: number;
  signal?: AbortSignal;
}

export interface ProcessResult {
  output: string;
  exitCode: number | null;
  signal: NodeJS.Signals | null;
  timedOut: boolean;
  durationMs: number;
  startupError: string | null;
}

export interface ProcessRunner {
  execute(spec: ProcessSpec): Promise<ProcessResult>;
}

function terminate(child: ChildProcess): void {
  if (child.pid === undefined) return;
  try {
    process.kill(-child.pid, "SIGTERM");
  } catch {
    child.kill("SIGTERM");
  }
  setTimeout(() => {
    try {
      process.kill(-child.pid!, "SIGKILL");
    } catch {
      child.kill("SIGKILL");
    }
  }, 500).unref();
}

export class SpawnProcessRunner implements ProcessRunner {
  execute(spec: ProcessSpec): Promise<ProcessResult> {
    const startedAt = Date.now();
    return new Promise((resolve) => {
      const child = spawn(spec.command, spec.args, {
        cwd: spec.cwd,
        env: { ...process.env, ...spec.environment },
        detached: process.platform !== "win32",
        shell: false,
        stdio: ["ignore", "pipe", "pipe"],
      });
      let output = "";
      const stdoutDecoder = new StringDecoder("utf8");
      const stderrDecoder = new StringDecoder("utf8");
      let timedOut = false;
      let settled = false;
      const timeout = setTimeout(() => {
        timedOut = true;
        terminate(child);
      }, spec.timeoutMs);
      const abort = () => {
        terminate(child);
        setTimeout(() => finish(null, "SIGTERM", null), 1500).unref();
      };
      const finish = (exitCode: number | null, signal: NodeJS.Signals | null, startupError: string | null) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        spec.signal?.removeEventListener("abort", abort);
        output += stdoutDecoder.end() + stderrDecoder.end();
        resolve({
          output,
          exitCode: timedOut ? 124 : exitCode,
          signal,
          timedOut,
          durationMs: Date.now() - startedAt,
          startupError,
        });
      };
      if (spec.signal?.aborted) abort();
      else spec.signal?.addEventListener("abort", abort, { once: true });
      child.stdout?.on("data", (chunk: Buffer) => {
        output += stdoutDecoder.write(chunk);
      });
      child.stderr?.on("data", (chunk: Buffer) => {
        output += stderrDecoder.write(chunk);
      });
      child.on("error", (error) => finish(null, null, error.message));
      child.on("close", (code, signal) => finish(code, signal, null));
    });
  }
}
