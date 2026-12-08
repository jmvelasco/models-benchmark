# Informe Consolidado A/B — Modelos opencode-go

## Origen de los datos

Este informe reproduce el análisis consolidado del archivo de análisis indicado, correspondiente a **3 ejecuciones**: `run_20261208_193556`, `run_20261208_201054`, `run_20261208_211859`. Se usan el ranking, las agrupaciones, el podio, el orden de consumo y las filas de ejecuciones tal como figuran en ese JSON.

Los tiempos y las cifras de tokens se presentan con formato legible; no se han vuelto a calcular métricas. El JSON contiene 30 modelos y 90 registros de ejecución.

## Metodología y criterios de ordenación

El éxito por ejecución es completo únicamente cuando el código de salida del agente es 0, la batería de pruebas termina con código 0, no hay pruebas fallidas y las pruebas no han sido modificadas. El indicador `success` consolidado refleja ese criterio.

El comparador del ranking es lexicográfico, aplicando en este orden: **tasa de éxito descendente**; **ejecuciones fallidas ascendente**; **cobertura completa antes que parcial**; **desviación estándar de duración ascendente**; **tasa de ejecuciones con incidencias ascendente**; **duración media ascendente**; **líneas medias modificadas ascendente**; y, como último desempate, **ID del modelo en orden lexicográfico**. La lista siguiente conserva exactamente el orden del JSON, incluidos los desempates; no se alteran posiciones ni grupos.

La clasificación de grupos también se conserva según el JSON. «Descartado» representa la restricción de proveedor identificada en el análisis; «datos parciales» corresponde a cobertura incompleta; «excelentes» exige éxito completo en todas las apariciones y cero ejecuciones con incidencias. Las demás categorías quedan asignadas según las reglas del análisis.

## Ranking consolidado (mejor → peor)

| Puesto | Modelo | Grupo | Éxitos/apariciones | Tasa de éxito | Incidencias | Duración media | Líneas modificadas (media) |
|---:|---|---|---:|---:|---:|---:|---:|
| 1 | `opencode-go/claude-haiku-5-5` | excelentes | 3/3 | 100% | 0/3 | 17,91 s | 8 |
| 2 | `opencode-go/hy4-flash` | excelentes | 3/3 | 100% | 0/3 | 48,41 s | 29 |
| 3 | `opencode-go/kimi-k3.1-pro` | excelentes | 3/3 | 100% | 0/3 | 55,67 s | 7,67 |
| 4 | `opencode-go/step-5` | excelentes | 3/3 | 100% | 0/3 | 27,44 s | 24,67 |
| 5 | `opencode-go/glm-5.3-flash` | excelentes | 3/3 | 100% | 0/3 | 20,28 s | 20 |
| 6 | `opencode-go/gpt-6-luna` | excelentes | 3/3 | 100% | 0/3 | 15,74 s | 14 |
| 7 | `opencode-go/gpt-5.6-luna` | inestables | 3/3 | 100% | 1/3 | 21,35 s | 15,67 |
| 8 | `opencode-go/minimax-m3` | excelentes | 3/3 | 100% | 0/3 | 39,64 s | 41 |
| 9 | `opencode-go/hy4` | inestables | 3/3 | 100% | 2/3 | 154,62 s | 33,33 |
| 10 | `opencode-go/minimax-m3.1-flash` | excelentes | 3/3 | 100% | 0/3 | 60,07 s | 43,33 |
| 11 | `opencode-go/longcat-2.5` | excelentes | 3/3 | 100% | 0/3 | 65,13 s | 23,33 |
| 12 | `opencode-go/deepseek-v4.1-flash` | excelentes | 3/3 | 100% | 0/3 | 30,79 s | 18,67 |
| 13 | `opencode-go/qwen4-max` | excelentes | 3/3 | 100% | 0/3 | 39,73 s | 14 |
| 14 | `opencode-go/qwen3.8-flash` | excelentes | 3/3 | 100% | 0/3 | 52,94 s | 28 |
| 15 | `opencode-go/qwen3.7-plus` | excelentes | 3/3 | 100% | 0/3 | 59,60 s | 6,67 |
| 16 | `opencode-go/kimi-k3` | excelentes | 3/3 | 100% | 0/3 | 56,77 s | 13 |
| 17 | `opencode-go/glm-5.3` | excelentes | 3/3 | 100% | 0/3 | 87,56 s | 29,33 |
| 18 | `opencode-go/grok-4.7` | excelentes | 3/3 | 100% | 0/3 | 50,95 s | 17,33 |
| 19 | `opencode-go/minimax-m4` | inestables | 3/3 | 100% | 2/3 | 76,77 s | 31,67 |
| 20 | `opencode-go/gemini-4-argon` | excelentes | 3/3 | 100% | 0/3 | 66,41 s | 23,33 |
| 21 | `opencode-go/glm-5.4` | excelentes | 3/3 | 100% | 0/3 | 145,68 s | 30,33 |
| 22 | `opencode-go/qwen3.8-max` | inestables | 2/3 | 66,67% | 1/3 | 146,99 s | 14,33 |
| 23 | `opencode-go/mimo-v2.6-pro` | inestables | 2/3 | 66,67% | 1/3 | 143,69 s | 15,67 |
| 24 | `opencode-go/deepseek-v4-pro` | buenos | 2/3 | 66,67% | 0/3 | 54,33 s | 8,33 |
| 25 | `opencode-go/subq-savant-1.4-free` | inestables | 2/3 | 66,67% | 1/3 | 785,71 s | 13,33 |
| 26 | `opencode-go/mimo-v2.6-flash` | no fiables | 0/3 | 0% | 3/3 | 180,04 s | 25,33 |
| 27 | `opencode-go/muse-spark-1.2-contributor` | descartados | 0/3 | 0% | 3/3 | 0,54 s | 0 |
| 28 | `opencode-go/muse-spark-1.3-contributor` | descartados | 0/3 | 0% | 3/3 | 0,58 s | 0 |
| 29 | `opencode-go/iceman-contributor-free` | descartados | 0/3 | 0% | 3/3 | 0,46 s | 0 |
| 30 | `opencode-go/beam-contributor` | descartados | 0/3 | 0% | 3/3 | 0,69 s | 0 |

## Podio

1. `opencode-go/claude-haiku-5-5` — Encabeza el ranking con 3/3 éxitos, cobertura completa, ninguna ejecución con incidencias y la menor duración media entre estos tres (17,91 s).
2. `opencode-go/hy4-flash` — Mantiene 3/3 éxitos, cobertura completa y cero incidencias; ocupa la segunda posición conforme al comparador consolidado.
3. `opencode-go/kimi-k3.1-pro` — Completa los tres primeros con 3/3 éxitos, cobertura completa y cero incidencias, en la posición que establece el ranking.

## Análisis por grupos

### Descartados

| Modelo | Éxitos/apariciones | Incidencias | Duración media |
|---|---:|---:|---:|
| `opencode-go/muse-spark-1.2-contributor` | 0/3 | 3/3 | 0,54 s |
| `opencode-go/muse-spark-1.3-contributor` | 0/3 | 3/3 | 0,58 s |
| `opencode-go/iceman-contributor-free` | 0/3 | 3/3 | 0,46 s |
| `opencode-go/beam-contributor` | 0/3 | 3/3 | 0,69 s |

### Datos parciales

No hay modelos asignados a este grupo en el JSON.

### Excelentes

| Modelo | Éxitos/apariciones | Incidencias | Duración media |
|---|---:|---:|---:|
| `opencode-go/claude-haiku-5-5` | 3/3 | 0/3 | 17,91 s |
| `opencode-go/hy4-flash` | 3/3 | 0/3 | 48,41 s |
| `opencode-go/kimi-k3.1-pro` | 3/3 | 0/3 | 55,67 s |
| `opencode-go/step-5` | 3/3 | 0/3 | 27,44 s |
| `opencode-go/glm-5.3-flash` | 3/3 | 0/3 | 20,28 s |
| `opencode-go/gpt-6-luna` | 3/3 | 0/3 | 15,74 s |
| `opencode-go/minimax-m3` | 3/3 | 0/3 | 39,64 s |
| `opencode-go/minimax-m3.1-flash` | 3/3 | 0/3 | 60,07 s |
| `opencode-go/longcat-2.5` | 3/3 | 0/3 | 65,13 s |
| `opencode-go/deepseek-v4.1-flash` | 3/3 | 0/3 | 30,79 s |
| `opencode-go/qwen4-max` | 3/3 | 0/3 | 39,73 s |
| `opencode-go/qwen3.8-flash` | 3/3 | 0/3 | 52,94 s |
| `opencode-go/qwen3.7-plus` | 3/3 | 0/3 | 59,60 s |
| `opencode-go/kimi-k3` | 3/3 | 0/3 | 56,77 s |
| `opencode-go/glm-5.3` | 3/3 | 0/3 | 87,56 s |
| `opencode-go/grok-4.7` | 3/3 | 0/3 | 50,95 s |
| `opencode-go/gemini-4-argon` | 3/3 | 0/3 | 66,41 s |
| `opencode-go/glm-5.4` | 3/3 | 0/3 | 145,68 s |

### No fiables

| Modelo | Éxitos/apariciones | Incidencias | Duración media |
|---|---:|---:|---:|
| `opencode-go/mimo-v2.6-flash` | 0/3 | 3/3 | 180,04 s |

### Inestables

| Modelo | Éxitos/apariciones | Incidencias | Duración media |
|---|---:|---:|---:|
| `opencode-go/gpt-5.6-luna` | 3/3 | 1/3 | 21,35 s |
| `opencode-go/hy4` | 3/3 | 2/3 | 154,62 s |
| `opencode-go/minimax-m4` | 3/3 | 2/3 | 76,77 s |
| `opencode-go/qwen3.8-max` | 2/3 | 1/3 | 146,99 s |
| `opencode-go/mimo-v2.6-pro` | 2/3 | 1/3 | 143,69 s |
| `opencode-go/subq-savant-1.4-free` | 2/3 | 1/3 | 785,71 s |

### Buenos

| Modelo | Éxitos/apariciones | Incidencias | Duración media |
|---|---:|---:|---:|
| `opencode-go/deepseek-v4-pro` | 2/3 | 0/3 | 54,33 s |

## Detalle consolidado por modelo

Cada fila corresponde a una pareja modelo–ejecución. «Archivos» informa el número de archivos cambiados y el balance de líneas registrado; el JSON no proporciona nombres de archivo. En Exit se muestra el código de salida del agente; los tiempos son los de cada ejecución.

| Modelo | Batería (runId) | Exit | Tiempo | Pass/Fail | Error/Nota | Archivos |
|---|---|---:|---:|---:|---|---|
| `opencode-go/beam-contributor` | `run_20261208_193556` | 1 | 1,28 s | 6/3 | Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it.<br>Exit 1 sin causa reconocida | 0 archivos (+0/−0 líneas) |
| `opencode-go/claude-haiku-5-5` | `run_20261208_193556` | 0 | 16,08 s | 9/0 | — | 3 archivos (+3/−5 líneas) |
| `opencode-go/deepseek-v4-pro` | `run_20261208_193556` | 0 | 9,04 s | 6/3 | — | 0 archivos (+0/−0 líneas) |
| `opencode-go/deepseek-v4.1-flash` | `run_20261208_193556` | 0 | 38,14 s | 9/0 | — | 3 archivos (+12/−14 líneas) |
| `opencode-go/gemini-4-argon` | `run_20261208_193556` | 0 | 50,06 s | 9/0 | — | 3 archivos (+7/−20 líneas) |
| `opencode-go/glm-5.3` | `run_20261208_193556` | 0 | 104,18 s | 9/0 | — | 3 archivos (+15/−18 líneas) |
| `opencode-go/glm-5.3-flash` | `run_20261208_193556` | 0 | 15,99 s | 9/0 | — | 3 archivos (+8/−11 líneas) |
| `opencode-go/glm-5.4` | `run_20261208_193556` | 0 | 115,43 s | 9/0 | — | 3 archivos (+14/−18 líneas) |
| `opencode-go/gpt-5.6-luna` | `run_20261208_193556` | 0 | 27,33 s | 9/0 | — | 3 archivos (+9/−16 líneas) |
| `opencode-go/gpt-6-luna` | `run_20261208_193556` | 0 | 11,76 s | 9/0 | — | 3 archivos (+5/−8 líneas) |
| `opencode-go/grok-4.7` | `run_20261208_193556` | 0 | 70,82 s | 9/0 | — | 3 archivos (+7/−5 líneas) |
| `opencode-go/hy4` | `run_20261208_193556` | 0 | 147,66 s | 9/0 | — | 3 archivos (+14/−7 líneas) |
| `opencode-go/hy4-flash` | `run_20261208_193556` | 0 | 45,80 s | 9/0 | — | 3 archivos (+13/−15 líneas) |
| `opencode-go/iceman-contributor-free` | `run_20261208_193556` | 1 | 0,63 s | 6/3 | Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it.<br>Exit 1 sin causa reconocida | 0 archivos (+0/−0 líneas) |
| `opencode-go/kimi-k3` | `run_20261208_193556` | 0 | 65,00 s | 9/0 | — | 3 archivos (+8/−17 líneas) |
| `opencode-go/kimi-k3.1-pro` | `run_20261208_193556` | 0 | 58,99 s | 9/0 | — | 3 archivos (+4/−7 líneas) |
| `opencode-go/longcat-2.5` | `run_20261208_193556` | 0 | 76,60 s | 9/0 | — | 3 archivos (+10/−13 líneas) |
| `opencode-go/mimo-v2.6-flash` | `run_20261208_193556` | 124 | 180,04 s | 7/2 | Timeout del agente | 1 archivos (+7/−10 líneas) |
| `opencode-go/mimo-v2.6-pro` | `run_20261208_193556` | 0 | 142,67 s | 9/0 | — | 3 archivos (+6/−7 líneas) |
| `opencode-go/minimax-m3` | `run_20261208_193556` | 0 | 32,52 s | 9/0 | — | 3 archivos (+17/−14 líneas) |
| `opencode-go/minimax-m3.1-flash` | `run_20261208_193556` | 0 | 48,52 s | 9/0 | — | 3 archivos (+21/−18 líneas) |
| `opencode-go/minimax-m4` | `run_20261208_193556` | 0 | 92,44 s | 9/0 | VIP15 on 500 (cap 30)                          {"valid":true,"discount":30,"stackable":true} | 3 archivos (+17/−19 líneas) |
| `opencode-go/muse-spark-1.2-contributor` | `run_20261208_193556` | 1 | 0,59 s | 6/3 | Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use<br>Exit 1 sin causa reconocida | 0 archivos (+0/−0 líneas) |
| `opencode-go/muse-spark-1.3-contributor` | `run_20261208_193556` | 1 | 0,61 s | 6/3 | Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use<br>Exit 1 sin causa reconocida | 0 archivos (+0/−0 líneas) |
| `opencode-go/qwen3.7-plus` | `run_20261208_193556` | 0 | 54,32 s | 9/0 | — | 3 archivos (+3/−3 líneas) |
| `opencode-go/qwen3.8-flash` | `run_20261208_193556` | 0 | 53,63 s | 9/0 | — | 3 archivos (+13/−15 líneas) |
| `opencode-go/qwen3.8-max` | `run_20261208_193556` | 124 | 180,05 s | 6/3 | Timeout del agente | 0 archivos (+0/−0 líneas) |
| `opencode-go/qwen4-max` | `run_20261208_193556` | 0 | 50,88 s | 9/0 | — | 3 archivos (+4/−13 líneas) |
| `opencode-go/step-5` | `run_20261208_193556` | 0 | 21,81 s | 9/0 | — | 3 archivos (+5/−13 líneas) |
| `opencode-go/subq-savant-1.4-free` | `run_20261208_193556` | 0 | 46,91 s | 9/0 | — | 3 archivos (+15/−15 líneas) |
| `opencode-go/beam-contributor` | `run_20261208_201054` | 1 | 0,43 s | 6/3 | Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it.<br>Exit 1 sin causa reconocida | 0 archivos (+0/−0 líneas) |
| `opencode-go/claude-haiku-5-5` | `run_20261208_201054` | 0 | 19,43 s | 9/0 | — | 3 archivos (+3/−5 líneas) |
| `opencode-go/deepseek-v4-pro` | `run_20261208_201054` | 0 | 99,77 s | 9/0 | — | 3 archivos (+4/−13 líneas) |
| `opencode-go/deepseek-v4.1-flash` | `run_20261208_201054` | 0 | 35,10 s | 9/0 | — | 3 archivos (+5/−14 líneas) |
| `opencode-go/gemini-4-argon` | `run_20261208_201054` | 0 | 54,96 s | 9/0 | — | 3 archivos (+7/−20 líneas) |
| `opencode-go/glm-5.3` | `run_20261208_201054` | 0 | 84,82 s | 9/0 | — | 3 archivos (+14/−18 líneas) |
| `opencode-go/glm-5.3-flash` | `run_20261208_201054` | 0 | 25,65 s | 9/0 | — | 3 archivos (+7/−16 líneas) |
| `opencode-go/glm-5.4` | `run_20261208_201054` | 0 | 143,63 s | 9/0 | — | 3 archivos (+14/−18 líneas) |
| `opencode-go/gpt-5.6-luna` | `run_20261208_201054` | 0 | 16,89 s | 9/0 | → Read cart.test.js [limit=500] | 3 archivos (+5/−3 líneas) |
| `opencode-go/gpt-6-luna` | `run_20261208_201054` | 0 | 14,02 s | 9/0 | — | 3 archivos (+5/−11 líneas) |
| `opencode-go/grok-4.7` | `run_20261208_201054` | 0 | 37,28 s | 9/0 | — | 3 archivos (+11/−13 líneas) |
| `opencode-go/hy4` | `run_20261208_201054` | 0 | 152,55 s | 9/0 | +  # Limitar cada modelo a 180s para evitar bloqueos por colas o reintentos 503 | 3 archivos (+19/−21 líneas) |
| `opencode-go/hy4-flash` | `run_20261208_201054` | 0 | 49,22 s | 9/0 | — | 3 archivos (+16/−17 líneas) |
| `opencode-go/iceman-contributor-free` | `run_20261208_201054` | 1 | 0,39 s | 6/3 | Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it.<br>Exit 1 sin causa reconocida | 0 archivos (+0/−0 líneas) |
| `opencode-go/kimi-k3` | `run_20261208_201054` | 0 | 64,40 s | 9/0 | — | 3 archivos (+3/−5 líneas) |
| `opencode-go/kimi-k3.1-pro` | `run_20261208_201054` | 0 | 52,45 s | 9/0 | — | 3 archivos (+3/−3 líneas) |
| `opencode-go/longcat-2.5` | `run_20261208_201054` | 0 | 61,21 s | 9/0 | — | 3 archivos (+10/−17 líneas) |
| `opencode-go/mimo-v2.6-flash` | `run_20261208_201054` | 124 | 180,04 s | 8/1 | Timeout del agente | 2 archivos (+17/−14 líneas) |
| `opencode-go/mimo-v2.6-pro` | `run_20261208_201054` | 124 | 180,06 s | 6/3 | Timeout del agente | 0 archivos (+0/−0 líneas) |
| `opencode-go/minimax-m3` | `run_20261208_201054` | 0 | 47,45 s | 9/0 | — | 3 archivos (+39/−17 líneas) |
| `opencode-go/minimax-m3.1-flash` | `run_20261208_201054` | 0 | 65,51 s | 9/0 | — | 3 archivos (+24/−20 líneas) |
| `opencode-go/minimax-m4` | `run_20261208_201054` | 0 | 82,92 s | 9/0 | show('VIP15 capped:', validateCoupon('VIP15', 500, 500)); | 3 archivos (+13/−17 líneas) |
| `opencode-go/muse-spark-1.2-contributor` | `run_20261208_201054` | 1 | 0,55 s | 6/3 | Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use<br>Exit 1 sin causa reconocida | 0 archivos (+0/−0 líneas) |
| `opencode-go/muse-spark-1.3-contributor` | `run_20261208_201054` | 1 | 0,68 s | 6/3 | Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use<br>Exit 1 sin causa reconocida | 0 archivos (+0/−0 líneas) |
| `opencode-go/qwen3.7-plus` | `run_20261208_201054` | 0 | 51,48 s | 9/0 | — | 3 archivos (+3/−3 líneas) |
| `opencode-go/qwen3.8-flash` | `run_20261208_201054` | 0 | 63,23 s | 9/0 | — | 3 archivos (+15/−16 líneas) |
| `opencode-go/qwen3.8-max` | `run_20261208_201054` | 0 | 147,10 s | 9/0 | — | 3 archivos (+12/−17 líneas) |
| `opencode-go/qwen4-max` | `run_20261208_201054` | 0 | 37,50 s | 9/0 | — | 3 archivos (+7/−9 líneas) |
| `opencode-go/step-5` | `run_20261208_201054` | 0 | 30,52 s | 9/0 | — | 3 archivos (+9/−20 líneas) |
| `opencode-go/subq-savant-1.4-free` | `run_20261208_201054` | 124 | 2263,71 s | 6/3 | Timeout del agente | 0 archivos (+0/−0 líneas) |
| `opencode-go/beam-contributor` | `run_20261208_211859` | 1 | 0,37 s | 6/3 | Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it.<br>Exit 1 sin causa reconocida | 0 archivos (+0/−0 líneas) |
| `opencode-go/claude-haiku-5-5` | `run_20261208_211859` | 0 | 18,23 s | 9/0 | — | 3 archivos (+3/−5 líneas) |
| `opencode-go/deepseek-v4-pro` | `run_20261208_211859` | 0 | 54,20 s | 9/0 | — | 3 archivos (+3/−5 líneas) |
| `opencode-go/deepseek-v4.1-flash` | `run_20261208_211859` | 0 | 19,12 s | 9/0 | — | 3 archivos (+6/−5 líneas) |
| `opencode-go/gemini-4-argon` | `run_20261208_211859` | 0 | 94,20 s | 9/0 | — | 3 archivos (+5/−11 líneas) |
| `opencode-go/glm-5.3` | `run_20261208_211859` | 0 | 73,67 s | 9/0 | — | 3 archivos (+7/−16 líneas) |
| `opencode-go/glm-5.3-flash` | `run_20261208_211859` | 0 | 19,18 s | 9/0 | — | 3 archivos (+6/−12 líneas) |
| `opencode-go/glm-5.4` | `run_20261208_211859` | 0 | 177,98 s | 9/0 | — | 3 archivos (+7/−20 líneas) |
| `opencode-go/gpt-5.6-luna` | `run_20261208_211859` | 0 | 19,85 s | 9/0 | — | 3 archivos (+7/−7 líneas) |
| `opencode-go/gpt-6-luna` | `run_20261208_211859` | 0 | 21,43 s | 9/0 | — | 3 archivos (+5/−8 líneas) |
| `opencode-go/grok-4.7` | `run_20261208_211859` | 0 | 44,76 s | 9/0 | — | 3 archivos (+9/−7 líneas) |
| `opencode-go/hy4` | `run_20261208_211859` | 0 | 163,64 s | 9/0 | +  # Limitar cada modelo a 180s para evitar bloqueos por colas o reintentos 503 | 3 archivos (+18/−21 líneas) |
| `opencode-go/hy4-flash` | `run_20261208_211859` | 0 | 50,19 s | 9/0 | — | 3 archivos (+12/−14 líneas) |
| `opencode-go/iceman-contributor-free` | `run_20261208_211859` | 1 | 0,36 s | 6/3 | Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it.<br>Exit 1 sin causa reconocida | 0 archivos (+0/−0 líneas) |
| `opencode-go/kimi-k3` | `run_20261208_211859` | 0 | 40,90 s | 9/0 | — | 3 archivos (+3/−3 líneas) |
| `opencode-go/kimi-k3.1-pro` | `run_20261208_211859` | 0 | 55,57 s | 9/0 | — | 3 archivos (+3/−3 líneas) |
| `opencode-go/longcat-2.5` | `run_20261208_211859` | 0 | 57,58 s | 9/0 | — | 3 archivos (+6/−14 líneas) |
| `opencode-go/mimo-v2.6-flash` | `run_20261208_211859` | 124 | 180,04 s | 9/0 | Timeout del agente | 3 archivos (+12/−16 líneas) |
| `opencode-go/mimo-v2.6-pro` | `run_20261208_211859` | 0 | 108,33 s | 9/0 | — | 3 archivos (+16/−18 líneas) |
| `opencode-go/minimax-m3` | `run_20261208_211859` | 0 | 38,95 s | 9/0 | — | 3 archivos (+19/−17 líneas) |
| `opencode-go/minimax-m3.1-flash` | `run_20261208_211859` | 0 | 66,18 s | 9/0 | — | 3 archivos (+26/−21 líneas) |
| `opencode-go/minimax-m4` | `run_20261208_211859` | 0 | 54,94 s | 9/0 | — | 3 archivos (+14/−15 líneas) |
| `opencode-go/muse-spark-1.2-contributor` | `run_20261208_211859` | 1 | 0,47 s | 6/3 | Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use<br>Exit 1 sin causa reconocida | 0 archivos (+0/−0 líneas) |
| `opencode-go/muse-spark-1.3-contributor` | `run_20261208_211859` | 1 | 0,46 s | 6/3 | Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use<br>Exit 1 sin causa reconocida | 0 archivos (+0/−0 líneas) |
| `opencode-go/qwen3.7-plus` | `run_20261208_211859` | 0 | 73,00 s | 9/0 | — | 3 archivos (+3/−5 líneas) |
| `opencode-go/qwen3.8-flash` | `run_20261208_211859` | 0 | 41,95 s | 9/0 | — | 3 archivos (+11/−14 líneas) |
| `opencode-go/qwen3.8-max` | `run_20261208_211859` | 0 | 113,82 s | 9/0 | — | 3 archivos (+9/−5 líneas) |
| `opencode-go/qwen4-max` | `run_20261208_211859` | 0 | 30,80 s | 9/0 | — | 3 archivos (+4/−5 líneas) |
| `opencode-go/step-5` | `run_20261208_211859` | 0 | 29,98 s | 9/0 | — | 3 archivos (+10/−17 líneas) |
| `opencode-go/subq-savant-1.4-free` | `run_20261208_211859` | 0 | 46,52 s | 9/0 | — | 3 archivos (+4/−6 líneas) |

## Consumo de tokens y cuota de 5h

Orden descendente por `realTokens`, respetando literalmente `consumptionRanking` del JSON. «Tokens reales» es el total consolidado reportado; se desglosa en entrada, salida y razonamiento. Caché se presenta por separado y no se suma a ese total.

| Orden | Modelo | Tokens reales | Entrada | Salida | Razonamiento | Lectura caché | Escritura caché | Captura | Coste registrado |
|---:|---|---:|---:|---:|---:|---:|---:|---|---:|
| 1 | `opencode-go/hy4` | 206441 | 161949 | 7684 | 36808 | 765696 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 2 | `opencode-go/subq-savant-1.4-free` | 180397 | 169290 | 4032 | 7075 | 112128 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 3 | `opencode-go/glm-5.4` | 160767 | 117990 | 6459 | 36318 | 407296 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 4 | `opencode-go/minimax-m3.1-flash` | 88541 | 59052 | 9680 | 19809 | 647168 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 5 | `opencode-go/grok-4.7` | 86691 | 65945 | 2740 | 18006 | 169984 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 6 | `opencode-go/kimi-k3` | 69469 | 59783 | 5234 | 4452 | 216320 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 7 | `opencode-go/gemini-4-argon` | 69135 | 64445 | 4690 | 0 | 123996 | 0 | 3 capturadas; 0 no disponibles | 0.3701872 |
| 8 | `opencode-go/kimi-k3.1-pro` | 66252 | 56649 | 5238 | 4365 | 197120 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 9 | `opencode-go/hy4-flash` | 64103 | 49616 | 4976 | 9511 | 345472 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 10 | `opencode-go/minimax-m3` | 60193 | 44291 | 15902 | 0 | 671744 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 11 | `opencode-go/glm-5.3-flash` | 57256 | 51486 | 2996 | 2774 | 192096 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 12 | `opencode-go/longcat-2.5` | 56788 | 45481 | 3759 | 7548 | 228096 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 13 | `opencode-go/deepseek-v4-pro` | 51791 | 39178 | 2965 | 9648 | 161783 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 14 | `opencode-go/minimax-m4` | 49539 | 29920 | 7253 | 12366 | 413824 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 15 | `opencode-go/step-5` | 48984 | 41717 | 4476 | 2791 | 203520 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 16 | `opencode-go/glm-5.3` | 48856 | 23934 | 5015 | 19907 | 298752 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 17 | `opencode-go/mimo-v2.6-flash` | 47024 | 31445 | 15579 | 0 | 110272 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 18 | `opencode-go/deepseek-v4.1-flash` | 43331 | 35196 | 4532 | 3603 | 192384 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 19 | `opencode-go/mimo-v2.6-pro` | 43266 | 31788 | 3102 | 8376 | 255104 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 20 | `opencode-go/qwen3.8-flash` | 14663 | 1560 | 13103 | 0 | 358864 | 47886 | 3 capturadas; 0 no disponibles | 0 |
| 21 | `opencode-go/qwen3.8-max` | 14610 | 1470 | 13140 | 0 | 175009 | 43047 | 3 capturadas; 0 no disponibles | 0 |
| 22 | `opencode-go/claude-haiku-5-5` | 12636 | 1406 | 5707 | 5523 | 192726 | 41273 | 3 capturadas; 0 no disponibles | 0 |
| 23 | `opencode-go/qwen3.7-plus` | 10972 | 1488 | 9484 | 0 | 183114 | 42915 | 3 capturadas; 0 no disponibles | 0 |
| 24 | `opencode-go/qwen4-max` | 9067 | 1540 | 7527 | 0 | 253413 | 29923 | 3 capturadas; 0 no disponibles | 0 |
| 25 | `opencode-go/gpt-6-luna` | 6468 | 1431 | 2877 | 2160 | 168146 | 38211 | 3 capturadas; 0 no disponibles | 0 |
| 26 | `opencode-go/gpt-5.6-luna` | 6315 | 1431 | 3256 | 1628 | 167667 | 36515 | 3 capturadas; 0 no disponibles | 0 |
| 27 | `opencode-go/beam-contributor` | 0 | 0 | 0 | 0 | 0 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 28 | `opencode-go/iceman-contributor-free` | 0 | 0 | 0 | 0 | 0 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 29 | `opencode-go/muse-spark-1.2-contributor` | 0 | 0 | 0 | 0 | 0 | 0 | 3 capturadas; 0 no disponibles | 0 |
| 30 | `opencode-go/muse-spark-1.3-contributor` | 0 | 0 | 0 | 0 | 0 | 0 | 3 capturadas; 0 no disponibles | 0 |

El JSON no registra ejecuciones con captura de uso no disponible (0 en todos los modelos); por tanto, no hay ceros atribuibles a falta de captura que deban excluirse. Los ceros presentados son los valores registrados en las capturas disponibles.

Respecto de una cuota fija de 5 horas: cuanto mayor sea la tasa de consumo observada, antes se agotará esa misma cuota. El análisis no aporta un límite, capacidad, tasa de refresco ni duración efectiva de cuota por modelo, por lo que no se infieren ni se comparan capacidades no medidas.

## Conclusiones

El orden superior lo ocupan modelos con cobertura completa y éxito total en las tres ejecuciones, aunque el comparador también distingue estabilidad, incidencias, duración y cambios. El grupo «excelentes» reúne la mayoría de los modelos; los grupos «inestables» y «buenos» reflejan incidencias o fallos parciales según las reglas aplicadas. El grupo «no fiables» contiene ejecuciones sin éxito, mientras que los modelos descartados muestran restricciones de proveedor y no resultados de rendimiento comparables.

El consumo real observado varía ampliamente: el ranking de tokens coloca primero los mayores totales y mantiene los registros de captura no disponible separados de consumos medidos. Los datos permiten comparar el consumo observado de estas ejecuciones, pero no deducir una capacidad de cuota de 5 horas. Las conclusiones son descriptivas de las tres ejecuciones reunidas y no extrapolan rendimiento más allá de ellas.
