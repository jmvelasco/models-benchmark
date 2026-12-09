import type { BenchmarkRun, ModelRunResult } from "../../../shared/domain/run";

function escapeCell(value: string): string {
  return value.replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();
}

function formatSeconds(milliseconds: number): string {
  return `${(milliseconds / 1000).toFixed(2)}s`;
}

function formatErrors(result: ModelRunResult): string {
  if (result.incidents.length === 0) return "Ninguno";
  return result.incidents.map((incident) => incident.message).join(" ; ");
}

function formatFiles(result: ModelRunResult): string {
  if (result.changes.filesChanged === 0) return "Sin cambios";
  const label = result.changes.filesChanged === 1 ? "archivo" : "archivos";
  return `${result.changes.filesChanged} ${label} (+${result.changes.insertions} −${result.changes.deletions})`;
}

function formatTokens(result: ModelRunResult): string {
  return result.usage.status === "captured" ? `${result.usage.input} / ${result.usage.output}` : "—";
}

function formatCost(result: ModelRunResult): string {
  return result.usage.status === "captured" ? String(result.usage.cost) : "—";
}

function tableRow(result: ModelRunResult): string {
  return `| \`${result.model.id}\` | \`${result.agentExitCode ?? "?"}\` | ${formatSeconds(result.durationMs)} | \`${result.tests.passed ?? "?"}\` | \`${result.tests.failed ?? "?"}\` | ${formatTokens(result)} | ${formatCost(result)} | ${escapeCell(formatErrors(result))} | ${formatFiles(result)} |`;
}

function detailBlock(result: ModelRunResult, logBase: string): string[] {
  const usage =
    result.usage.status === "captured"
      ? `in \`${result.usage.input}\` · out \`${result.usage.output}\` · reasoning \`${result.usage.reasoning}\` · cost \`${result.usage.cost}\``
      : `no disponible (${result.usage.error ?? "sin datos"})`;
  return [
    `### \`${result.model.id}\``,
    "",
    `- **Log detallado:** [\`${result.logFile}\`](${logBase}/${result.logFile})`,
    `- **Log de tests:** [\`${result.tests.logFile}\`](${logBase}/${result.tests.logFile})`,
    `- **Consumo:** ${usage}`,
    `- Tests modificados: **${result.testsModified ? "sí" : "no"}**`,
    "",
    "```text",
    `Exit Code      : ${result.agentExitCode ?? "?"}`,
    `Timeout agente : ${result.timedOut ? "sí" : "no"}`,
    `Timeout tests  : ${result.tests.timedOut ? "sí" : "no"}`,
    `Tiempo         : ${formatSeconds(result.durationMs)}`,
    `Tests          : ${result.tests.passed ?? "?"} pass / ${result.tests.failed ?? "?"} fail`,
    `Archivos       : ${formatFiles(result)}`,
    `Errores        : ${formatErrors(result)}`,
    ...result.tests.outputTail,
    "```",
    "",
  ];
}

export function generateRunReport(
  run: BenchmarkRun,
  logsRelativePath = `logs/${run.runId}`,
): string {
  const successes = run.results.filter((result) => result.success).length;
  const failingTests = run.results.filter((result) => (result.tests.failed ?? 0) > 0).length;
  const withErrors = run.results.filter((result) => result.incidents.length > 0).length;
  const lines = [
    "# Informe A/B — Modelos opencode-go",
    "",
    `- **Ejecución:** \`${run.runId}\``,
    `- **Estado:** \`${run.status}\``,
    `- **Repositorio:** \`${run.targetDirectory}\` (\`${run.gitCommit}\`)`,
    `- **Inicio:** ${run.startedAt}`,
    `- **Fin:** ${run.completedAt ?? "—"}`,
    `- **Resultado estructurado:** [\`run.json\`](${logsRelativePath}/run.json)`,
    "",
    "## Resumen",
    "",
    "| Métrica | Valor |",
    "| :--- | :---: |",
    `| Modelos ejecutados | **${run.results.length}** |`,
    `| Éxitos completos | **${successes}** |`,
    `| Con tests fallidos | **${failingTests}** |`,
    `| Con incidencias | **${withErrors}** |`,
    "",
    "> Un éxito completo exige agente con exit 0, tests con exit 0, cero tests fallidos y tests sin modificar.",
    "",
    "## Tabla comparativa",
    "",
    "| Modelo | Exit | Tiempo | Pass | Fail | Tokens in/out | Cost | Incidencias | Archivos |",
    "| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |",
    ...run.results.map(tableRow),
    "",
    "## Detalle por modelo",
    "",
    ...run.results.flatMap((result) => detailBlock(result, logsRelativePath)),
  ];
  return `${lines.join("\n")}\n`;
}
