import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { runSchemaVersion, type BenchmarkRun, type RunStatus } from "../domain/run";

const runStatuses: RunStatus[] = ["running", "completed", "interrupted", "failed"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isBenchmarkRun(value: unknown): value is BenchmarkRun {
  return (
    isRecord(value) &&
    value.schemaVersion === runSchemaVersion &&
    typeof value.runId === "string" &&
    typeof value.status === "string" &&
    runStatuses.includes(value.status as RunStatus) &&
    typeof value.targetDirectory === "string" &&
    typeof value.gitCommit === "string" &&
    typeof value.prompt === "string" &&
    typeof value.startedAt === "string" &&
    Array.isArray(value.expectedModels) &&
    Array.isArray(value.results)
  );
}

function twoDigits(value: number): string {
  return String(value).padStart(2, "0");
}

function formatRunId(date: Date): string {
  const day = `${date.getFullYear()}${twoDigits(date.getMonth() + 1)}${twoDigits(date.getDate())}`;
  const time = `${twoDigits(date.getHours())}${twoDigits(date.getMinutes())}${twoDigits(date.getSeconds())}`;
  return `run_${day}_${time}`;
}

function parseRun(content: string, path: string): BenchmarkRun {
  const value: unknown = JSON.parse(content);
  if (!isBenchmarkRun(value)) {
    throw new Error(`Resultado estructurado inválido: ${path}`);
  }
  return value;
}

export interface RunStore {
  createRunDirectory(date: Date): string;
  save(run: BenchmarkRun): void;
  load(runId: string): BenchmarkRun;
  loadAll(): BenchmarkRun[];
}

export class FileRunRepository implements RunStore {
  constructor(private readonly logsRoot: string) {}

  createRunDirectory(date: Date): string {
    mkdirSync(this.logsRoot, { recursive: true });
    const baseId = formatRunId(date);
    let suffix = 0;
    while (true) {
      const runId = suffix === 0 ? baseId : `${baseId}_${suffix}`;
      try {
        mkdirSync(join(this.logsRoot, runId));
        return runId;
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
        suffix += 1;
      }
    }
  }

  save(run: BenchmarkRun): void {
    const directory = join(this.logsRoot, run.runId);
    mkdirSync(directory, { recursive: true });
    const destination = join(directory, "run.json");
    const temporary = `${destination}.tmp`;
    writeFileSync(temporary, `${JSON.stringify(run, null, 2)}\n`, "utf8");
    renameSync(temporary, destination);
  }

  load(runId: string): BenchmarkRun {
    const path = join(this.logsRoot, runId, "run.json");
    return parseRun(readFileSync(path, "utf8"), path);
  }

  loadAll(): BenchmarkRun[] {
    if (!existsSync(this.logsRoot)) return [];
    return readdirSync(this.logsRoot, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && entry.name.startsWith("run_"))
      .map((entry) => entry.name)
      .sort()
      .filter((runId) => existsSync(join(this.logsRoot, runId, "run.json")))
      .map((runId) => this.load(runId));
  }
}
