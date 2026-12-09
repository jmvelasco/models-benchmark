import type { ConsolidationAnalysis } from "../domain/consolidation-analysis";

export const requiredConsolidatedSections = [
  "# Informe Consolidado A/B — Modelos opencode-go",
  "## Origen de los datos",
  "## Metodología y criterios de ordenación",
  "## Ranking consolidado (mejor → peor)",
  "## Podio",
  "## Análisis por grupos",
  "## Detalle consolidado por modelo",
  "## Consumo de tokens y cuota de 5h",
  "## Conclusiones",
] as const;

export function assertValidConsolidatedReport(
  report: string,
  analysis: ConsolidationAnalysis,
): void {
  const missingSection = requiredConsolidatedSections.find((section) => !report.includes(section));
  if (missingSection !== undefined) {
    throw new Error(`Falta la sección obligatoria: ${missingSection}`);
  }
  const missingModel = analysis.ranking.find((entry) => !report.includes(entry.model.id));
  if (missingModel !== undefined) {
    throw new Error(`No aparece el modelo ${missingModel.model.id} en el informe`);
  }
}

export function buildConsolidatedReportPrompt(
  analysisPath: string,
  outputPath: string,
  analysis: ConsolidationAnalysis,
): string {
  const modelList = analysis.ranking.map((entry) => `\`${entry.model.id}\``).join(", ");
  return [
    "Actúa como redactor técnico de un benchmark A/B de modelos opencode-go.",
    `Lee el análisis ya calculado en ${analysisPath}.`,
    `Escribe el informe final en ${outputPath} con la herramienta de escritura; no lo imprimas por pantalla.`,
    "No recalcules métricas, no consultes SQLite y no leas informes consolidados anteriores.",
    "Respeta exactamente el ranking, los grupos, los empates y los totales del JSON.",
    `Deben aparecer todos estos modelos: ${modelList}.`,
    "Escribe en español y usa backticks para los nombres de modelo.",
    "Incluye obligatoriamente estas secciones, en este orden:",
    ...requiredConsolidatedSections.map((section) => `- ${section}`),
    "En Podio, justifica solo los tres primeros modelos no descartados del ranking.",
    "En Análisis por grupos, cubre todos los grupos presentes en el JSON.",
    "En Detalle consolidado por modelo, usa executions para incluir una fila por modelo y batería con Exit, Tiempo, Pass/Fail, Error/Nota y Archivos.",
    "En Consumo, ordena por tokens reales descendente, señala ejecuciones con captura no disponible y no interpretes sus ceros como consumo real.",
    "Explica que una mayor tasa observada agota antes una cuota fija, sin inventar límites o capacidades no aportadas.",
    "En Metodología, documenta el comparador lexicográfico y el criterio de éxito completo.",
    "En Conclusiones, sintetiza los hallazgos sin contradecir los datos.",
  ].join("\n");
}
