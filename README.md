# Benchmark de modelos con OpenCode

Repositorio que contiene un banco de pruebas para comparar modelos de lenguaje sobre una misma tarea de programación. Se compone de dos piezas:

- [`runner/`](runner): aplicación TypeScript (Bun) que ejecuta la batería de modelos, captura consumo, valida tests y genera informes.
- [`target/`](target): proyecto de código sobre el que se ejecuta la comparación. Es el "banco de trabajo" del runner: cada modelo recibe ese repositorio y debe dejar los tests en verde.

La documentación completa del runner —requisitos, comandos, configuración, artefactos, criterios de éxito, ranking consolidado y seguridad del target— está en **[runner/README.md](runner/README.md)**. Este documento solo describe el repositorio en su conjunto.

## Estructura

```text
benchmark/
├── README.md        # este documento
├── runner/          # motor de benchmark (TypeScript + Bun)
│   ├── src/         # dominio, aplicación, infraestructura, reporting y CLI
│   ├── logs/        # resultados estructurados y logs (ignorado por Git)
│   └── README.md    # documentación detallada del runner
└── target/          # proyecto objetivo sobre el que compiten los modelos
    ├── cart.js
    ├── coupons.js
    ├── receipt.js
    └── cart.test.js
```

## Cómo encajan las piezas

1. El runner descubre los modelos disponibles en OpenCode.
2. Antes de cada modelo, restaura `target/` a su estado limpio (`reset --hard` + `clean -fd`).
3. Ejecuta OpenCode sobre `target/` con el prompt indicado.
4. Ejecuta `bun test` en `target/`, mide el diff y guarda el resultado en `logs/`.
5. Genera informes por ejecución y un informe consolidado con el ranking.

`target/` es un repositorio Git propio y **debe mantenerse como tal**: el runner lo usa para garantizar que cada modelo parte exactamente del mismo estado y para revertir cualquier cambio del agente. Por eso, al versionar el proyecto completo hay que conservar su historial interno (por ejemplo, añadiéndolo con `git add --force target/` o registrándolo como submódulo).

## Puesta en marcha

```bash
# 1. Preparar el runner
cd runner
bun install

# 2. Ejecutar una batería sobre el target
bun run run --target ../target --logs logs --reports .

# 3. Consultar informes
bun run report
bun run consolidate --model opencode-go/gpt-6-luna
```

Requisitos, opciones de CLI, variables de entorno y formato de los informes: consulta **[runner/README.md](runner/README.md)**.

## Documentación adicional

- [`runner/README.md`](runner/README.md): guía completa del runner.
- [`runner/conclusiones-gemini.md`](runner/conclusiones-gemini.md): conclusiones de la comparativa.
- [`runner/opencode-go_informe_consolidado.md`](runner/opencode-go_informe_consolidado.md): último informe consolidado generado.
