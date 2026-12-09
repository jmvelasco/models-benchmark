# Runner de benchmark OpenCode

Aplicación TypeScript que ejecuta una batería de modelos sobre el repositorio [`../target`](../target), captura consumo, valida los tests y genera informes deterministas y consolidados.

## Requisitos

- Bun 1.3 o posterior.
- OpenCode autenticado y disponible en el PATH.
- El proyecto objetivo debe ser un repositorio Git sin cambios pendientes.

## Instalación

```bash
cd runner
bun install
```

## Comandos

```bash
bun run run
bun run report
bun run consolidate
```

### Ejecutar una batería

```bash
bun run run \
  --target ../target \
  --logs logs \
  --reports . \
  --timeout 180 \
  --test-timeout 180 \
  --prompt "Inspecciona el proyecto, ejecuta los tests y corrige el código sin modificar los tests."
```

El comando descubre todos los modelos `opencode-go`, restaura el target antes de cada modelo, ejecuta OpenCode, captura el consumo desde SQLite, ejecuta `bun test`, mide el diff y guarda el resultado estructurado. Al finalizar genera el informe de la batería.

### Regenerar informes por batería

```bash
bun run report
bun run report --run run_20260101_120000
```

### Generar el informe consolidado

```bash
bun run consolidate --model opencode-go/gpt-6-luna
```

TypeScript calcula previamente ranking, grupos y consumo. OpenCode recibe ese análisis JSON y solo redacta el Markdown final. Si la salida no contiene todas las secciones obligatorias o omite algún modelo, el informe anterior no se reemplaza.

### Ayuda

```bash
bun src/cli/main.ts help
```

## Configuración

| Opción | Variable | Valor predeterminado |
| :--- | :--- | :--- |
| Proyecto objetivo | `BENCHMARK_TARGET_DIR` | `../target` |
| Resultados y logs | `BENCHMARK_LOGS_ROOT` | `logs` |
| Informes | `BENCHMARK_REPORTS_ROOT` | directorio del runner |
| Modelo redactor | `CONSOLIDATOR_MODEL` | `opencode-go/gpt-6-luna` |

## Artefactos

```text
logs/
  run_YYYYMMDD_HHMMSS[_n]/
    run.json
    opencode-go_modelo.log
    opencode-go_modelo.tests.log
opencode-go_informe_ab_run_YYYYMMDD_HHMMSS[_n].md
opencode-go_informe_consolidado.md
```

`run.json` es la única fuente de verdad para los informes. Los ficheros `.log` son diagnóstico y no se reinterpretan.

## Criterio de éxito

Un resultado es un éxito completo solo si:

1. OpenCode termina con código 0.
2. `bun test` termina con código 0.
3. No hay tests fallidos.
4. Los tests no fueron modificados ni añadidos por el agente.

Antes de ejecutar los tests se restauran los tests rastreados y se eliminan tests nuevos. Cualquier infracción se registra y el modelo no puede contar como éxito.

## Ranking consolidado

El comparador es lexicográfico:

1. Mayor proporción de éxitos completos.
2. Menor número de ejecuciones no exitosas.
3. Cobertura completa antes que datos parciales.
4. Menor desviación estándar poblacional del tiempo.
5. Menor proporción de ejecuciones con incidencias.
6. Menor tiempo medio.
7. Menor media de líneas modificadas.
8. Identificador del modelo como desempate estable.

Los grupos se asignan por esta precedencia: descartados, datos parciales, excelentes, no fiables, inestables y buenos. Los descartados no entran en el podio.

## Seguridad del target

- Se exige un árbol Git limpio antes de comenzar.
- Cada modelo parte de `HEAD` mediante `reset --hard` y `clean -fd` limitados al repositorio objetivo.
- El target se restaura también al finalizar, ante timeouts, errores o señales de interrupción.
- Timeout y SIGINT terminan el grupo de procesos de OpenCode.
- El runner nunca modifica los tests del proyecto objetivo.

## Desarrollo

```bash
bun test
bun run typecheck
```

La organización es por vertical slicing. La CLI es la raíz de composición y cada funcionalidad agrupa sus propias capas. Los casos de uso de aplicación reciben dependencias inyectadas; los runners de comando adaptan esos casos de uso a la salida de la CLI sin conocer sus tipos ni instanciar infraestructura:

```text
src/
  cli/                         # entrada, argumentos, despacho y composición de adaptadores
  features/
    benchmark-execution/
      application/             # ejecución de la batería y adaptación de su comando
      domain/                  # incidencias, resumen de tests y criterio de éxito
      infrastructure/          # Git y captura de consumo
    run-reporting/
      application/             # generación de informes y adaptación de su comando
      presentation/            # renderizado Markdown
    consolidation/
      application/             # prompt, validación del informe consolidado y adaptación de su comando
      domain/                  # ranking, grupos y análisis
  shared/
    domain/                    # contrato serializable de ejecuciones
    infrastructure/            # persistencia, procesos, OpenCode y saneado
```

Las reglas de dependencia son:

- `cli` compone las verticales, instancia los adaptadores concretos y coordina la generación del informe al terminar una batería.
- Cada vertical puede depender de su propio dominio y de `shared`, pero nunca de otra vertical.
- Los runners de aplicación reciben puertos estructurales para sus dependencias y salida, pero no importan `cli` ni adaptadores concretos.
- `shared` no depende de ninguna vertical ni de la CLI.
- Las pruebas se sitúan en `tests/` dentro de la capa correspondiente.

No se admite compatibilidad con los logs de las antiguas implementaciones shell/Python. Solo se consumen resultados estructurados creados por esta versión.
