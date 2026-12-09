import { describe, expect, it } from "bun:test";
import { sanitizeTerminalOutput } from "../terminal-output";

describe("The TerminalOutput", () => {
  it("removes ANSI sequences and disallowed control characters while preserving text", () => {
    const input = "\u001b[31mError\u001b[0m\u0000\r\nlínea ñ\u0007\tfin";

    expect(sanitizeTerminalOutput(input)).toBe("Error\r\nlínea ñ\tfin");
  });
});
