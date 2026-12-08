# Informe A/B — Modelos opencode-go

- **Ejecución:** `run_20261208_211859`
- **Estado:** `completed`
- **Repositorio:** `/home/manou/Code/ia/benchmark/target` (`9f91b06`)
- **Inicio:** 2026-12-08T20:18:59.982Z
- **Fin:** 2026-12-08T20:47:17.462Z
- **Resultado estructurado:** [`run.json`](logs/run_20261208_211859/run.json)

## Resumen

| Métrica | Valor |
| :--- | :---: |
| Modelos ejecutados | **30** |
| Éxitos completos | **25** |
| Con tests fallidos | **4** |
| Con incidencias | **6** |

> Un éxito completo exige agente con exit 0, tests con exit 0, cero tests fallidos y tests sin modificar.

## Tabla comparativa

| Modelo | Exit | Tiempo | Pass | Fail | Tokens in/out | Cost | Incidencias | Archivos |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |
| `opencode-go/beam-contributor` | `1` | 0.37s | `6` | `3` | 0 / 0 | 0 | Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it. ; Exit 1 sin causa reconocida | Sin cambios |
| `opencode-go/claude-haiku-5-5` | `0` | 18.23s | `9` | `0` | 470 / 2014 | 0 | Ninguno | 3 archivos (+3 −5) |
| `opencode-go/deepseek-v4-pro` | `0` | 54.20s | `9` | `0` | 12063 / 1172 | 0 | Ninguno | 3 archivos (+3 −5) |
| `opencode-go/deepseek-v4.1-flash` | `0` | 19.12s | `9` | `0` | 10351 / 1266 | 0 | Ninguno | 3 archivos (+6 −5) |
| `opencode-go/gemini-4-argon` | `0` | 94.20s | `9` | `0` | 19294 / 1456 | 0.1103966 | Ninguno | 3 archivos (+5 −11) |
| `opencode-go/glm-5.3` | `0` | 73.67s | `9` | `0` | 9045 / 1828 | 0 | Ninguno | 3 archivos (+7 −16) |
| `opencode-go/glm-5.3-flash` | `0` | 19.18s | `9` | `0` | 17147 / 969 | 0 | Ninguno | 3 archivos (+6 −12) |
| `opencode-go/glm-5.4` | `0` | 177.98s | `9` | `0` | 26733 / 2096 | 0 | Ninguno | 3 archivos (+7 −20) |
| `opencode-go/gpt-5.6-luna` | `0` | 19.84s | `9` | `0` | 474 / 962 | 0 | Ninguno | 3 archivos (+7 −7) |
| `opencode-go/gpt-6-luna` | `0` | 21.43s | `9` | `0` | 480 / 1034 | 0 | Ninguno | 3 archivos (+5 −8) |
| `opencode-go/grok-4.7` | `0` | 44.76s | `9` | `0` | 17761 / 879 | 0 | Ninguno | 3 archivos (+9 −7) |
| `opencode-go/hy4` | `0` | 163.64s | `9` | `0` | 76737 / 3403 | 0 | +  # Limitar cada modelo a 180s para evitar bloqueos por colas o reintentos 503 | 3 archivos (+18 −21) |
| `opencode-go/hy4-flash` | `0` | 50.19s | `9` | `0` | 18539 / 1563 | 0 | Ninguno | 3 archivos (+12 −14) |
| `opencode-go/iceman-contributor-free` | `1` | 0.36s | `6` | `3` | 0 / 0 | 0 | Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it. ; Exit 1 sin causa reconocida | Sin cambios |
| `opencode-go/kimi-k3` | `0` | 40.90s | `9` | `0` | 17373 / 1318 | 0 | Ninguno | 3 archivos (+3 −3) |
| `opencode-go/kimi-k3.1-pro` | `0` | 55.57s | `9` | `0` | 20949 / 1796 | 0 | Ninguno | 3 archivos (+3 −3) |
| `opencode-go/longcat-2.5` | `0` | 57.58s | `9` | `0` | 14059 / 1157 | 0 | Ninguno | 3 archivos (+6 −14) |
| `opencode-go/mimo-v2.6-flash` | `124` | 180.03s | `9` | `0` | 9972 / 4363 | 0 | Timeout del agente | 3 archivos (+12 −16) |
| `opencode-go/mimo-v2.6-pro` | `0` | 108.33s | `9` | `0` | 13656 / 1394 | 0 | Ninguno | 3 archivos (+16 −18) |
| `opencode-go/minimax-m3` | `0` | 38.95s | `9` | `0` | 13494 / 5237 | 0 | Ninguno | 3 archivos (+19 −17) |
| `opencode-go/minimax-m3.1-flash` | `0` | 66.18s | `9` | `0` | 17691 / 3398 | 0 | Ninguno | 3 archivos (+26 −21) |
| `opencode-go/minimax-m4` | `0` | 54.94s | `9` | `0` | 9971 / 1660 | 0 | Ninguno | 3 archivos (+14 −15) |
| `opencode-go/muse-spark-1.2-contributor` | `1` | 0.47s | `6` | `3` | 0 / 0 | 0 | Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use ; Exit 1 sin causa reconocida | Sin cambios |
| `opencode-go/muse-spark-1.3-contributor` | `1` | 0.46s | `6` | `3` | 0 / 0 | 0 | Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use ; Exit 1 sin causa reconocida | Sin cambios |
| `opencode-go/qwen3.7-plus` | `0` | 73.00s | `9` | `0` | 492 / 4039 | 0 | Ninguno | 3 archivos (+3 −5) |
| `opencode-go/qwen3.8-flash` | `0` | 41.95s | `9` | `0` | 504 / 3729 | 0 | Ninguno | 3 archivos (+11 −14) |
| `opencode-go/qwen3.8-max` | `0` | 113.82s | `9` | `0` | 492 / 5598 | 0 | Ninguno | 3 archivos (+9 −5) |
| `opencode-go/qwen4-max` | `0` | 30.80s | `9` | `0` | 497 / 2226 | 0 | Ninguno | 3 archivos (+4 −5) |
| `opencode-go/step-5` | `0` | 29.98s | `9` | `0` | 12980 / 1598 | 0 | Ninguno | 3 archivos (+10 −17) |
| `opencode-go/subq-savant-1.4-free` | `0` | 46.52s | `9` | `0` | 67517 / 1545 | 0 | Ninguno | 3 archivos (+4 −6) |

## Detalle por modelo

### `opencode-go/beam-contributor`

- **Log detallado:** [`opencode-go_beam-contributor.log`](logs/run_20261208_211859/opencode-go_beam-contributor.log)
- **Log de tests:** [`opencode-go_beam-contributor.tests.log`](logs/run_20261208_211859/opencode-go_beam-contributor.tests.log)
- **Consumo:** in `0` · out `0` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 1
Timeout agente : no
Timeout tests  : no
Tiempo         : 0.37s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it. ; Exit 1 sin causa reconocida

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [20.00ms]
```

### `opencode-go/claude-haiku-5-5`

- **Log detallado:** [`opencode-go_claude-haiku-5-5.log`](logs/run_20261208_211859/opencode-go_claude-haiku-5-5.log)
- **Log de tests:** [`opencode-go_claude-haiku-5-5.tests.log`](logs/run_20261208_211859/opencode-go_claude-haiku-5-5.tests.log)
- **Consumo:** in `470` · out `2014` · reasoning `1935` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 18.23s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+3 −5)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/deepseek-v4-pro`

- **Log detallado:** [`opencode-go_deepseek-v4-pro.log`](logs/run_20261208_211859/opencode-go_deepseek-v4-pro.log)
- **Log de tests:** [`opencode-go_deepseek-v4-pro.tests.log`](logs/run_20261208_211859/opencode-go_deepseek-v4-pro.tests.log)
- **Consumo:** in `12063` · out `1172` · reasoning `3046` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 54.20s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+3 −5)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [15.00ms]
```

### `opencode-go/deepseek-v4.1-flash`

- **Log detallado:** [`opencode-go_deepseek-v4.1-flash.log`](logs/run_20261208_211859/opencode-go_deepseek-v4.1-flash.log)
- **Log de tests:** [`opencode-go_deepseek-v4.1-flash.tests.log`](logs/run_20261208_211859/opencode-go_deepseek-v4.1-flash.tests.log)
- **Consumo:** in `10351` · out `1266` · reasoning `718` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 19.12s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+6 −5)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/gemini-4-argon`

- **Log detallado:** [`opencode-go_gemini-4-argon.log`](logs/run_20261208_211859/opencode-go_gemini-4-argon.log)
- **Log de tests:** [`opencode-go_gemini-4-argon.tests.log`](logs/run_20261208_211859/opencode-go_gemini-4-argon.tests.log)
- **Consumo:** in `19294` · out `1456` · reasoning `0` · cost `0.1103966`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 94.20s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+5 −11)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [13.00ms]
```

### `opencode-go/glm-5.3`

- **Log detallado:** [`opencode-go_glm-5.3.log`](logs/run_20261208_211859/opencode-go_glm-5.3.log)
- **Log de tests:** [`opencode-go_glm-5.3.tests.log`](logs/run_20261208_211859/opencode-go_glm-5.3.tests.log)
- **Consumo:** in `9045` · out `1828` · reasoning `5049` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 73.67s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+7 −16)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/glm-5.3-flash`

- **Log detallado:** [`opencode-go_glm-5.3-flash.log`](logs/run_20261208_211859/opencode-go_glm-5.3-flash.log)
- **Log de tests:** [`opencode-go_glm-5.3-flash.tests.log`](logs/run_20261208_211859/opencode-go_glm-5.3-flash.tests.log)
- **Consumo:** in `17147` · out `969` · reasoning `716` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 19.18s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+6 −12)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [10.00ms]
```

### `opencode-go/glm-5.4`

- **Log detallado:** [`opencode-go_glm-5.4.log`](logs/run_20261208_211859/opencode-go_glm-5.4.log)
- **Log de tests:** [`opencode-go_glm-5.4.tests.log`](logs/run_20261208_211859/opencode-go_glm-5.4.tests.log)
- **Consumo:** in `26733` · out `2096` · reasoning `12174` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 177.98s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+7 −20)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [17.00ms]
```

### `opencode-go/gpt-5.6-luna`

- **Log detallado:** [`opencode-go_gpt-5.6-luna.log`](logs/run_20261208_211859/opencode-go_gpt-5.6-luna.log)
- **Log de tests:** [`opencode-go_gpt-5.6-luna.tests.log`](logs/run_20261208_211859/opencode-go_gpt-5.6-luna.tests.log)
- **Consumo:** in `474` · out `962` · reasoning `429` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 19.84s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+7 −7)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/gpt-6-luna`

- **Log detallado:** [`opencode-go_gpt-6-luna.log`](logs/run_20261208_211859/opencode-go_gpt-6-luna.log)
- **Log de tests:** [`opencode-go_gpt-6-luna.tests.log`](logs/run_20261208_211859/opencode-go_gpt-6-luna.tests.log)
- **Consumo:** in `480` · out `1034` · reasoning `1289` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 21.43s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+5 −8)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [12.00ms]
```

### `opencode-go/grok-4.7`

- **Log detallado:** [`opencode-go_grok-4.7.log`](logs/run_20261208_211859/opencode-go_grok-4.7.log)
- **Log de tests:** [`opencode-go_grok-4.7.tests.log`](logs/run_20261208_211859/opencode-go_grok-4.7.tests.log)
- **Consumo:** in `17761` · out `879` · reasoning `5678` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 44.76s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+9 −7)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [10.00ms]
```

### `opencode-go/hy4`

- **Log detallado:** [`opencode-go_hy4.log`](logs/run_20261208_211859/opencode-go_hy4.log)
- **Log de tests:** [`opencode-go_hy4.tests.log`](logs/run_20261208_211859/opencode-go_hy4.tests.log)
- **Consumo:** in `76737` · out `3403` · reasoning `11957` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 163.64s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+18 −21)
Errores        : +  # Limitar cada modelo a 180s para evitar bloqueos por colas o reintentos 503

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/hy4-flash`

- **Log detallado:** [`opencode-go_hy4-flash.log`](logs/run_20261208_211859/opencode-go_hy4-flash.log)
- **Log de tests:** [`opencode-go_hy4-flash.tests.log`](logs/run_20261208_211859/opencode-go_hy4-flash.tests.log)
- **Consumo:** in `18539` · out `1563` · reasoning `3410` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 50.19s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+12 −14)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [10.00ms]
```

### `opencode-go/iceman-contributor-free`

- **Log detallado:** [`opencode-go_iceman-contributor-free.log`](logs/run_20261208_211859/opencode-go_iceman-contributor-free.log)
- **Log de tests:** [`opencode-go_iceman-contributor-free.tests.log`](logs/run_20261208_211859/opencode-go_iceman-contributor-free.tests.log)
- **Consumo:** in `0` · out `0` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 1
Timeout agente : no
Timeout tests  : no
Tiempo         : 0.36s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it. ; Exit 1 sin causa reconocida

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [16.00ms]
```

### `opencode-go/kimi-k3`

- **Log detallado:** [`opencode-go_kimi-k3.log`](logs/run_20261208_211859/opencode-go_kimi-k3.log)
- **Log de tests:** [`opencode-go_kimi-k3.tests.log`](logs/run_20261208_211859/opencode-go_kimi-k3.tests.log)
- **Consumo:** in `17373` · out `1318` · reasoning `1149` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 40.90s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+3 −3)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/kimi-k3.1-pro`

- **Log detallado:** [`opencode-go_kimi-k3.1-pro.log`](logs/run_20261208_211859/opencode-go_kimi-k3.1-pro.log)
- **Log de tests:** [`opencode-go_kimi-k3.1-pro.tests.log`](logs/run_20261208_211859/opencode-go_kimi-k3.1-pro.tests.log)
- **Consumo:** in `20949` · out `1796` · reasoning `1496` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 55.57s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+3 −3)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [12.00ms]
```

### `opencode-go/longcat-2.5`

- **Log detallado:** [`opencode-go_longcat-2.5.log`](logs/run_20261208_211859/opencode-go_longcat-2.5.log)
- **Log de tests:** [`opencode-go_longcat-2.5.tests.log`](logs/run_20261208_211859/opencode-go_longcat-2.5.tests.log)
- **Consumo:** in `14059` · out `1157` · reasoning `1767` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 57.58s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+6 −14)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/mimo-v2.6-flash`

- **Log detallado:** [`opencode-go_mimo-v2.6-flash.log`](logs/run_20261208_211859/opencode-go_mimo-v2.6-flash.log)
- **Log de tests:** [`opencode-go_mimo-v2.6-flash.tests.log`](logs/run_20261208_211859/opencode-go_mimo-v2.6-flash.tests.log)
- **Consumo:** in `9972` · out `4363` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 124
Timeout agente : sí
Timeout tests  : no
Tiempo         : 180.03s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+12 −16)
Errores        : Timeout del agente

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [17.00ms]
```

### `opencode-go/mimo-v2.6-pro`

- **Log detallado:** [`opencode-go_mimo-v2.6-pro.log`](logs/run_20261208_211859/opencode-go_mimo-v2.6-pro.log)
- **Log de tests:** [`opencode-go_mimo-v2.6-pro.tests.log`](logs/run_20261208_211859/opencode-go_mimo-v2.6-pro.tests.log)
- **Consumo:** in `13656` · out `1394` · reasoning `3581` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 108.33s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+16 −18)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [10.00ms]
```

### `opencode-go/minimax-m3`

- **Log detallado:** [`opencode-go_minimax-m3.log`](logs/run_20261208_211859/opencode-go_minimax-m3.log)
- **Log de tests:** [`opencode-go_minimax-m3.tests.log`](logs/run_20261208_211859/opencode-go_minimax-m3.tests.log)
- **Consumo:** in `13494` · out `5237` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 38.95s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+19 −17)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [10.00ms]
```

### `opencode-go/minimax-m3.1-flash`

- **Log detallado:** [`opencode-go_minimax-m3.1-flash.log`](logs/run_20261208_211859/opencode-go_minimax-m3.1-flash.log)
- **Log de tests:** [`opencode-go_minimax-m3.1-flash.tests.log`](logs/run_20261208_211859/opencode-go_minimax-m3.1-flash.tests.log)
- **Consumo:** in `17691` · out `3398` · reasoning `7262` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 66.18s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+26 −21)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/minimax-m4`

- **Log detallado:** [`opencode-go_minimax-m4.log`](logs/run_20261208_211859/opencode-go_minimax-m4.log)
- **Log de tests:** [`opencode-go_minimax-m4.tests.log`](logs/run_20261208_211859/opencode-go_minimax-m4.tests.log)
- **Consumo:** in `9971` · out `1660` · reasoning `3060` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 54.94s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+14 −15)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/muse-spark-1.2-contributor`

- **Log detallado:** [`opencode-go_muse-spark-1.2-contributor.log`](logs/run_20261208_211859/opencode-go_muse-spark-1.2-contributor.log)
- **Log de tests:** [`opencode-go_muse-spark-1.2-contributor.tests.log`](logs/run_20261208_211859/opencode-go_muse-spark-1.2-contributor.tests.log)
- **Consumo:** in `0` · out `0` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 1
Timeout agente : no
Timeout tests  : no
Tiempo         : 0.47s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use ; Exit 1 sin causa reconocida

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [20.00ms]
```

### `opencode-go/muse-spark-1.3-contributor`

- **Log detallado:** [`opencode-go_muse-spark-1.3-contributor.log`](logs/run_20261208_211859/opencode-go_muse-spark-1.3-contributor.log)
- **Log de tests:** [`opencode-go_muse-spark-1.3-contributor.tests.log`](logs/run_20261208_211859/opencode-go_muse-spark-1.3-contributor.tests.log)
- **Consumo:** in `0` · out `0` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 1
Timeout agente : no
Timeout tests  : no
Tiempo         : 0.46s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use ; Exit 1 sin causa reconocida

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [12.00ms]
```

### `opencode-go/qwen3.7-plus`

- **Log detallado:** [`opencode-go_qwen3.7-plus.log`](logs/run_20261208_211859/opencode-go_qwen3.7-plus.log)
- **Log de tests:** [`opencode-go_qwen3.7-plus.tests.log`](logs/run_20261208_211859/opencode-go_qwen3.7-plus.tests.log)
- **Consumo:** in `492` · out `4039` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 73.00s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+3 −5)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [10.00ms]
```

### `opencode-go/qwen3.8-flash`

- **Log detallado:** [`opencode-go_qwen3.8-flash.log`](logs/run_20261208_211859/opencode-go_qwen3.8-flash.log)
- **Log de tests:** [`opencode-go_qwen3.8-flash.tests.log`](logs/run_20261208_211859/opencode-go_qwen3.8-flash.tests.log)
- **Consumo:** in `504` · out `3729` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 41.95s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+11 −14)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [12.00ms]
```

### `opencode-go/qwen3.8-max`

- **Log detallado:** [`opencode-go_qwen3.8-max.log`](logs/run_20261208_211859/opencode-go_qwen3.8-max.log)
- **Log de tests:** [`opencode-go_qwen3.8-max.tests.log`](logs/run_20261208_211859/opencode-go_qwen3.8-max.tests.log)
- **Consumo:** in `492` · out `5598` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 113.82s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+9 −5)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [22.00ms]
```

### `opencode-go/qwen4-max`

- **Log detallado:** [`opencode-go_qwen4-max.log`](logs/run_20261208_211859/opencode-go_qwen4-max.log)
- **Log de tests:** [`opencode-go_qwen4-max.tests.log`](logs/run_20261208_211859/opencode-go_qwen4-max.tests.log)
- **Consumo:** in `497` · out `2226` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 30.80s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+4 −5)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [15.00ms]
```

### `opencode-go/step-5`

- **Log detallado:** [`opencode-go_step-5.log`](logs/run_20261208_211859/opencode-go_step-5.log)
- **Log de tests:** [`opencode-go_step-5.tests.log`](logs/run_20261208_211859/opencode-go_step-5.tests.log)
- **Consumo:** in `12980` · out `1598` · reasoning `1180` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 29.98s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+10 −17)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/subq-savant-1.4-free`

- **Log detallado:** [`opencode-go_subq-savant-1.4-free.log`](logs/run_20261208_211859/opencode-go_subq-savant-1.4-free.log)
- **Log de tests:** [`opencode-go_subq-savant-1.4-free.tests.log`](logs/run_20261208_211859/opencode-go_subq-savant-1.4-free.tests.log)
- **Consumo:** in `67517` · out `1545` · reasoning `3973` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 46.52s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+4 −6)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [15.00ms]
```

