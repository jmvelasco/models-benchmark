import { describe, expect, it } from "bun:test";
import { main } from "../main";

describe("The Cli", () => {
  it("prints help and reports usage failures with a non-zero exit code", async () => {
    const output: string[] = [];
    const io = { write: (message: string) => output.push(message) };

    const helpCode = await main([], io);
    const errorCode = await main(["unknown"], io);

    expect(helpCode).toBe(0);
    expect(output.join("\n")).toContain("Uso:");
    expect(errorCode).toBe(1);
    expect(output.join("\n")).toContain("Comando desconocido");
  });
});
