import type { Incident, IncidentKind } from "../../../shared/domain/run";

interface IncidentInput {
  output: string;
  timedOut: boolean;
  exitCode: number | null;
  startupError: string | null;
}

interface IncidentRule {
  kind: Exclude<IncidentKind, "timeout" | "startup" | "agent">;
  pattern: RegExp;
  fallbackMessage: string;
}

const incidentRules: IncidentRule[] = [
  {
    kind: "quota",
    pattern: /exceeded your current quota|quota exceeded|insufficient quota/i,
    fallbackMessage: "Cuota agotada",
  },
  {
    kind: "rate-limit",
    pattern: /rate[ -]limit|too many requests|high demand|overloaded|\b429\b/i,
    fallbackMessage: "Límite de tasa alcanzado",
  },
  {
    kind: "provider-restriction",
    pattern: /trains on request data|no longer available|provider restriction/i,
    fallbackMessage: "Restricción del proveedor",
  },
  {
    kind: "authentication",
    pattern: /invalid api key|unauthorized|forbidden|\b(?:401|403)\b/i,
    fallbackMessage: "Error de autenticación",
  },
  {
    kind: "network",
    pattern: /econnreset|etimedout|fetch failed|reconnect|\b(?:404|500|502|503|504)\b/i,
    fallbackMessage: "Error de red",
  },
];

function messageFor(output: string, rule: IncidentRule): string {
  const line = output
    .split(/\r?\n/)
    .map((candidate) => candidate.trim())
    .find((candidate) => rule.pattern.test(candidate));
  return (line ?? rule.fallbackMessage).slice(0, 240);
}

function matchesRule(output: string, rule: IncidentRule): boolean {
  return rule.pattern.test(output);
}

function knownIncidents(output: string): Incident[] {
  return incidentRules
    .filter((rule) => matchesRule(output, rule))
    .map((rule) => ({ kind: rule.kind, message: messageFor(output, rule) }));
}

export function classifyIncidents(input: IncidentInput): Incident[] {
  if (input.startupError !== null) {
    return [{ kind: "startup", message: input.startupError.slice(0, 240) }];
  }
  const incidents = knownIncidents(input.output);
  if (input.timedOut) {
    return [{ kind: "timeout", message: "Timeout del agente" }, ...incidents];
  }
  if (input.exitCode === null || input.exitCode !== 0) {
    const message =
      input.exitCode === null
        ? "Proceso terminado por señal sin causa reconocida"
        : `Exit ${input.exitCode} sin causa reconocida`;
    return [...incidents, { kind: "agent", message }];
  }
  return incidents;
}
