import { Database } from "bun:sqlite";
import { afterEach, describe, expect, it } from "bun:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { SqliteUsageRepository } from "../usage-repository";

const temporaryDirectories: string[] = [];

function createDatabase(): string {
  const directory = mkdtempSync(join(tmpdir(), "benchmark-usage-"));
  temporaryDirectories.push(directory);
  return join(directory, "opencode.db");
}

afterEach(() => {
  temporaryDirectories.splice(0).forEach((directory) => rmSync(directory, { recursive: true, force: true }));
});

describe("The UsageRepository", () => {
  it("aggregates only the matching model, directory and time window and reports an absent database", () => {
    const databasePath = createDatabase();
    const database = new Database(databasePath);
    database.run(
      "CREATE TABLE session_v2 (directory TEXT, model TEXT, time_created INTEGER, tokens_input INTEGER, tokens_output INTEGER, tokens_reasoning INTEGER, tokens_cache_read INTEGER, tokens_cache_write INTEGER, cost REAL)",
    );
    database.run(
      "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      ["/target", '{"id":"alpha","providerID":"opencode-go"}', 1_500, 10, 20, 30, 40, 50, 0.25],
    );
    database.run(
      "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      ["/target", '{"id":"beta","providerID":"opencode-go"}', 1_500, 1000, 1000, 1000, 1000, 1000, 9],
    );
    database.run(
      "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      ["/other", '{"id":"alpha","providerID":"opencode-go"}', 1_500, 1000, 1000, 1000, 1000, 1000, 9],
    );
    database.run(
      "INSERT INTO session_v2 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      ["/target", '{"id":"alpha","providerID":"opencode-go"}', 5000, 1000, 1000, 1000, 1000, 1000, 9],
    );
    database.close();

    const usage = new SqliteUsageRepository(databasePath).capture({
      modelShortName: "alpha",
      directory: "/target",
      startMs: 1000,
      endMs: 2000,
    });
    const unavailable = new SqliteUsageRepository(join(databasePath, "missing.db")).capture({
      modelShortName: "alpha",
      directory: "/target",
      startMs: 1000,
      endMs: 2000,
    });

    expect(usage).toMatchObject({
      status: "captured",
      input: 10,
      output: 20,
      reasoning: 30,
      cacheRead: 40,
      cacheWrite: 50,
      cost: 0.25,
    });
    expect(unavailable.status).toBe("unavailable");
  });
});
