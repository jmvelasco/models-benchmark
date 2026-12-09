import { Database } from "bun:sqlite";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { emptyUsage, type UsageTotals } from "../../../shared/domain/run";

export interface UsageQuery {
  modelShortName: string;
  directory: string;
  startMs: number;
  endMs: number;
}

export interface UsageRepository {
  capture(query: UsageQuery): UsageTotals;
}

interface UsageRow {
  input: number;
  output: number;
  reasoning: number;
  cacheRead: number;
  cacheWrite: number;
  cost: number;
}

const usageQuery = `
  SELECT
    COALESCE(SUM(tokens_input), 0) AS input,
    COALESCE(SUM(tokens_output), 0) AS output,
    COALESCE(SUM(tokens_reasoning), 0) AS reasoning,
    COALESCE(SUM(tokens_cache_read), 0) AS cacheRead,
    COALESCE(SUM(tokens_cache_write), 0) AS cacheWrite,
    COALESCE(SUM(cost), 0) AS cost
  FROM session_v2
  WHERE directory = ?
    AND json_extract(model, '$.id') = ?
    AND time_created >= ?
    AND time_created <= ?
`;

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export class SqliteUsageRepository implements UsageRepository {
  constructor(
    private readonly databasePath = join(homedir(), ".local", "share", "opencode", "opencode.db"),
  ) {}

  capture(query: UsageQuery): UsageTotals {
    if (!existsSync(this.databasePath)) {
      return emptyUsage(`No existe la base de datos ${this.databasePath}`);
    }
    try {
      const database = new Database(this.databasePath, { readonly: true });
      try {
        const row = database
          .query<UsageRow, [string, string, number, number]>(usageQuery)
          .get(query.directory, query.modelShortName, query.startMs, query.endMs);
        return row === null ? emptyUsage() : { status: "captured", ...row, error: null };
      } finally {
        database.close();
      }
    } catch (error) {
      return emptyUsage(errorMessage(error));
    }
  }
}
