import { describe, expect, it } from "bun:test";
import { classifyIncidents } from "../incidents";

describe("The IncidentClassifier", () => {
  it("classifies timeout, quota, provider restriction, startup and unknown failures", () => {
    const rateLimited = classifyIncidents({
      output: "HTTP 429 rate limit exceeded\n",
      timedOut: true,
      exitCode: null,
      startupError: null,
    });
    const restricted = classifyIncidents({
      output: "Every provider serving this model trains on request data",
      timedOut: false,
      exitCode: 1,
      startupError: null,
    });
    const startup = classifyIncidents({
      output: "",
      timedOut: false,
      exitCode: null,
      startupError: "opencode no encontrado",
    });
    const unknown = classifyIncidents({
      output: "fallo desconocido",
      timedOut: false,
      exitCode: 2,
      startupError: null,
    });
    const signaled = classifyIncidents({
      output: "",
      timedOut: false,
      exitCode: null,
      startupError: null,
    });

    expect(rateLimited.map(({ kind }) => kind)).toEqual(["timeout", "rate-limit"]);
    expect(rateLimited[1]?.message).toBe("HTTP 429 rate limit exceeded");
    expect(restricted.map(({ kind }) => kind)).toEqual(["provider-restriction", "agent"]);
    expect(startup.map(({ kind }) => kind)).toEqual(["startup"]);
    expect(unknown.map(({ kind }) => kind)).toEqual(["agent"]);
    expect(signaled.map(({ kind }) => kind)).toEqual(["agent"]);
  });
});
