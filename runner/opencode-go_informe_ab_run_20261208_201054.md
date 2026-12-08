# Informe A/B — Modelos opencode-go

- **Ejecución:** `run_20261208_201054`
- **Estado:** `completed`
- **Repositorio:** `/home/manou/Code/ia/benchmark/target` (`9f91b06`)
- **Inicio:** 2026-12-08T19:10:54.997Z
- **Fin:** 2026-12-08T20:18:38.672Z
- **Resultado estructurado:** [`run.json`](logs/run_20261208_201054/run.json)

## Resumen

| Métrica | Valor |
| :--- | :---: |
| Modelos ejecutados | **30** |
| Éxitos completos | **23** |
| Con tests fallidos | **7** |
| Con incidencias | **10** |

> Un éxito completo exige agente con exit 0, tests con exit 0, cero tests fallidos y tests sin modificar.

## Tabla comparativa

| Modelo | Exit | Tiempo | Pass | Fail | Tokens in/out | Cost | Incidencias | Archivos |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |
| `opencode-go/beam-contributor` | `1` | 0.43s | `6` | `3` | 0 / 0 | 0 | Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it. ; Exit 1 sin causa reconocida | Sin cambios |
| `opencode-go/claude-haiku-5-5` | `0` | 19.43s | `9` | `0` | 466 / 1843 | 0 | Ninguno | 3 archivos (+3 −5) |
| `opencode-go/deepseek-v4-pro` | `0` | 99.77s | `9` | `0` | 17291 / 1416 | 0 | Ninguno | 3 archivos (+4 −13) |
| `opencode-go/deepseek-v4.1-flash` | `0` | 35.10s | `9` | `0` | 12126 / 1672 | 0 | Ninguno | 3 archivos (+5 −14) |
| `opencode-go/gemini-4-argon` | `0` | 54.96s | `9` | `0` | 21551 / 1618 | 0.1247908 | Ninguno | 3 archivos (+7 −20) |
| `opencode-go/glm-5.3` | `0` | 84.82s | `9` | `0` | 5527 / 1510 | 0 | Ninguno | 3 archivos (+14 −18) |
| `opencode-go/glm-5.3-flash` | `0` | 25.65s | `9` | `0` | 19416 / 1106 | 0 | Ninguno | 3 archivos (+7 −16) |
| `opencode-go/glm-5.4` | `0` | 143.63s | `9` | `0` | 52166 / 2268 | 0 | Ninguno | 3 archivos (+14 −18) |
| `opencode-go/gpt-5.6-luna` | `0` | 16.89s | `9` | `0` | 477 / 965 | 0 | → Read cart.test.js [limit=500] | 3 archivos (+5 −3) |
| `opencode-go/gpt-6-luna` | `0` | 14.02s | `9` | `0` | 477 / 1051 | 0 | Ninguno | 3 archivos (+5 −11) |
| `opencode-go/grok-4.7` | `0` | 37.28s | `9` | `0` | 16655 / 974 | 0 | Ninguno | 3 archivos (+11 −13) |
| `opencode-go/hy4` | `0` | 152.55s | `9` | `0` | 45229 / 2411 | 0 | +  # Limitar cada modelo a 180s para evitar bloqueos por colas o reintentos 503 | 3 archivos (+19 −21) |
| `opencode-go/hy4-flash` | `0` | 49.22s | `9` | `0` | 13843 / 1746 | 0 | Ninguno | 3 archivos (+16 −17) |
| `opencode-go/iceman-contributor-free` | `1` | 0.39s | `6` | `3` | 0 / 0 | 0 | Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it. ; Exit 1 sin causa reconocida | Sin cambios |
| `opencode-go/kimi-k3` | `0` | 64.40s | `9` | `0` | 21410 / 1986 | 0 | Ninguno | 3 archivos (+3 −5) |
| `opencode-go/kimi-k3.1-pro` | `0` | 52.45s | `9` | `0` | 17824 / 1654 | 0 | Ninguno | 3 archivos (+3 −3) |
| `opencode-go/longcat-2.5` | `0` | 61.21s | `9` | `0` | 12933 / 1357 | 0 | Ninguno | 3 archivos (+10 −17) |
| `opencode-go/mimo-v2.6-flash` | `124` | 180.04s | `8` | `1` | 12232 / 7233 | 0 | Timeout del agente | 2 archivos (+17 −14) |
| `opencode-go/mimo-v2.6-pro` | `124` | 180.06s | `6` | `3` | 5280 / 229 | 0 | Timeout del agente | Sin cambios |
| `opencode-go/minimax-m3` | `0` | 47.45s | `9` | `0` | 15912 / 6741 | 0 | Ninguno | 3 archivos (+39 −17) |
| `opencode-go/minimax-m3.1-flash` | `0` | 65.51s | `9` | `0` | 19885 / 3385 | 0 | Ninguno | 3 archivos (+24 −20) |
| `opencode-go/minimax-m4` | `0` | 82.92s | `9` | `0` | 7721 / 2490 | 0 | show('VIP15 capped:', validateCoupon('VIP15', 500, 500)); | 3 archivos (+13 −17) |
| `opencode-go/muse-spark-1.2-contributor` | `1` | 0.55s | `6` | `3` | 0 / 0 | 0 | Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use ; Exit 1 sin causa reconocida | Sin cambios |
| `opencode-go/muse-spark-1.3-contributor` | `1` | 0.68s | `6` | `3` | 0 / 0 | 0 | Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use ; Exit 1 sin causa reconocida | Sin cambios |
| `opencode-go/qwen3.7-plus` | `0` | 51.48s | `9` | `0` | 492 / 2710 | 0 | Ninguno | 3 archivos (+3 −3) |
| `opencode-go/qwen3.8-flash` | `0` | 63.23s | `9` | `0` | 552 / 4603 | 0 | Ninguno | 3 archivos (+15 −16) |
| `opencode-go/qwen3.8-max` | `0` | 147.10s | `9` | `0` | 510 / 7290 | 0 | Ninguno | 3 archivos (+12 −17) |
| `opencode-go/qwen4-max` | `0` | 37.50s | `9` | `0` | 525 / 1759 | 0 | Ninguno | 3 archivos (+7 −9) |
| `opencode-go/step-5` | `0` | 30.52s | `9` | `0` | 16237 / 1599 | 0 | Ninguno | 3 archivos (+9 −20) |
| `opencode-go/subq-savant-1.4-free` | `124` | 2263.71s | `6` | `3` | 7937 / 358 | 0 | Timeout del agente | Sin cambios |

## Detalle por modelo

### `opencode-go/beam-contributor`

- **Log detallado:** [`opencode-go_beam-contributor.log`](logs/run_20261208_201054/opencode-go_beam-contributor.log)
- **Log de tests:** [`opencode-go_beam-contributor.tests.log`](logs/run_20261208_201054/opencode-go_beam-contributor.tests.log)
- **Consumo:** in `0` · out `0` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 1
Timeout agente : no
Timeout tests  : no
Tiempo         : 0.43s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it. ; Exit 1 sin causa reconocida

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [15.00ms]
```

### `opencode-go/claude-haiku-5-5`

- **Log detallado:** [`opencode-go_claude-haiku-5-5.log`](logs/run_20261208_201054/opencode-go_claude-haiku-5-5.log)
- **Log de tests:** [`opencode-go_claude-haiku-5-5.tests.log`](logs/run_20261208_201054/opencode-go_claude-haiku-5-5.tests.log)
- **Consumo:** in `466` · out `1843` · reasoning `2324` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 19.43s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+3 −5)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/deepseek-v4-pro`

- **Log detallado:** [`opencode-go_deepseek-v4-pro.log`](logs/run_20261208_201054/opencode-go_deepseek-v4-pro.log)
- **Log de tests:** [`opencode-go_deepseek-v4-pro.tests.log`](logs/run_20261208_201054/opencode-go_deepseek-v4-pro.tests.log)
- **Consumo:** in `17291` · out `1416` · reasoning `6559` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 99.77s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+4 −13)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [12.00ms]
```

### `opencode-go/deepseek-v4.1-flash`

- **Log detallado:** [`opencode-go_deepseek-v4.1-flash.log`](logs/run_20261208_201054/opencode-go_deepseek-v4.1-flash.log)
- **Log de tests:** [`opencode-go_deepseek-v4.1-flash.tests.log`](logs/run_20261208_201054/opencode-go_deepseek-v4.1-flash.tests.log)
- **Consumo:** in `12126` · out `1672` · reasoning `1201` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 35.10s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+5 −14)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [18.00ms]
```

### `opencode-go/gemini-4-argon`

- **Log detallado:** [`opencode-go_gemini-4-argon.log`](logs/run_20261208_201054/opencode-go_gemini-4-argon.log)
- **Log de tests:** [`opencode-go_gemini-4-argon.tests.log`](logs/run_20261208_201054/opencode-go_gemini-4-argon.tests.log)
- **Consumo:** in `21551` · out `1618` · reasoning `0` · cost `0.1247908`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 54.96s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+7 −20)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/glm-5.3`

- **Log detallado:** [`opencode-go_glm-5.3.log`](logs/run_20261208_201054/opencode-go_glm-5.3.log)
- **Log de tests:** [`opencode-go_glm-5.3.tests.log`](logs/run_20261208_201054/opencode-go_glm-5.3.tests.log)
- **Consumo:** in `5527` · out `1510` · reasoning `6280` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 84.82s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+14 −18)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/glm-5.3-flash`

- **Log detallado:** [`opencode-go_glm-5.3-flash.log`](logs/run_20261208_201054/opencode-go_glm-5.3-flash.log)
- **Log de tests:** [`opencode-go_glm-5.3-flash.tests.log`](logs/run_20261208_201054/opencode-go_glm-5.3-flash.tests.log)
- **Consumo:** in `19416` · out `1106` · reasoning `1285` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 25.65s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+7 −16)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [12.00ms]
```

### `opencode-go/glm-5.4`

- **Log detallado:** [`opencode-go_glm-5.4.log`](logs/run_20261208_201054/opencode-go_glm-5.4.log)
- **Log de tests:** [`opencode-go_glm-5.4.tests.log`](logs/run_20261208_201054/opencode-go_glm-5.4.tests.log)
- **Consumo:** in `52166` · out `2268` · reasoning `14069` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 143.63s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+14 −18)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [12.00ms]
```

### `opencode-go/gpt-5.6-luna`

- **Log detallado:** [`opencode-go_gpt-5.6-luna.log`](logs/run_20261208_201054/opencode-go_gpt-5.6-luna.log)
- **Log de tests:** [`opencode-go_gpt-5.6-luna.tests.log`](logs/run_20261208_201054/opencode-go_gpt-5.6-luna.tests.log)
- **Consumo:** in `477` · out `965` · reasoning `372` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 16.89s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+5 −3)
Errores        : → Read cart.test.js [limit=500]

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/gpt-6-luna`

- **Log detallado:** [`opencode-go_gpt-6-luna.log`](logs/run_20261208_201054/opencode-go_gpt-6-luna.log)
- **Log de tests:** [`opencode-go_gpt-6-luna.tests.log`](logs/run_20261208_201054/opencode-go_gpt-6-luna.tests.log)
- **Consumo:** in `477` · out `1051` · reasoning `423` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 14.02s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+5 −11)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/grok-4.7`

- **Log detallado:** [`opencode-go_grok-4.7.log`](logs/run_20261208_201054/opencode-go_grok-4.7.log)
- **Log de tests:** [`opencode-go_grok-4.7.tests.log`](logs/run_20261208_201054/opencode-go_grok-4.7.tests.log)
- **Consumo:** in `16655` · out `974` · reasoning `4338` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 37.28s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+11 −13)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [14.00ms]
```

### `opencode-go/hy4`

- **Log detallado:** [`opencode-go_hy4.log`](logs/run_20261208_201054/opencode-go_hy4.log)
- **Log de tests:** [`opencode-go_hy4.tests.log`](logs/run_20261208_201054/opencode-go_hy4.tests.log)
- **Consumo:** in `45229` · out `2411` · reasoning `11142` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 152.55s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+19 −21)
Errores        : +  # Limitar cada modelo a 180s para evitar bloqueos por colas o reintentos 503

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [12.00ms]
```

### `opencode-go/hy4-flash`

- **Log detallado:** [`opencode-go_hy4-flash.log`](logs/run_20261208_201054/opencode-go_hy4-flash.log)
- **Log de tests:** [`opencode-go_hy4-flash.tests.log`](logs/run_20261208_201054/opencode-go_hy4-flash.tests.log)
- **Consumo:** in `13843` · out `1746` · reasoning `3676` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 49.22s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+16 −17)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/iceman-contributor-free`

- **Log detallado:** [`opencode-go_iceman-contributor-free.log`](logs/run_20261208_201054/opencode-go_iceman-contributor-free.log)
- **Log de tests:** [`opencode-go_iceman-contributor-free.tests.log`](logs/run_20261208_201054/opencode-go_iceman-contributor-free.tests.log)
- **Consumo:** in `0` · out `0` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 1
Timeout agente : no
Timeout tests  : no
Tiempo         : 0.39s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it. ; Exit 1 sin causa reconocida

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [14.00ms]
```

### `opencode-go/kimi-k3`

- **Log detallado:** [`opencode-go_kimi-k3.log`](logs/run_20261208_201054/opencode-go_kimi-k3.log)
- **Log de tests:** [`opencode-go_kimi-k3.tests.log`](logs/run_20261208_201054/opencode-go_kimi-k3.tests.log)
- **Consumo:** in `21410` · out `1986` · reasoning `1507` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 64.40s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+3 −5)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [13.00ms]
```

### `opencode-go/kimi-k3.1-pro`

- **Log detallado:** [`opencode-go_kimi-k3.1-pro.log`](logs/run_20261208_201054/opencode-go_kimi-k3.1-pro.log)
- **Log de tests:** [`opencode-go_kimi-k3.1-pro.tests.log`](logs/run_20261208_201054/opencode-go_kimi-k3.1-pro.tests.log)
- **Consumo:** in `17824` · out `1654` · reasoning `1348` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 52.45s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+3 −3)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [12.00ms]
```

### `opencode-go/longcat-2.5`

- **Log detallado:** [`opencode-go_longcat-2.5.log`](logs/run_20261208_201054/opencode-go_longcat-2.5.log)
- **Log de tests:** [`opencode-go_longcat-2.5.tests.log`](logs/run_20261208_201054/opencode-go_longcat-2.5.tests.log)
- **Consumo:** in `12933` · out `1357` · reasoning `1257` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 61.21s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+10 −17)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [18.00ms]
```

### `opencode-go/mimo-v2.6-flash`

- **Log detallado:** [`opencode-go_mimo-v2.6-flash.log`](logs/run_20261208_201054/opencode-go_mimo-v2.6-flash.log)
- **Log de tests:** [`opencode-go_mimo-v2.6-flash.tests.log`](logs/run_20261208_201054/opencode-go_mimo-v2.6-flash.tests.log)
- **Consumo:** in `12232` · out `7233` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 124
Timeout agente : sí
Timeout tests  : no
Tiempo         : 180.04s
Tests          : 8 pass / 1 fail
Archivos       : 2 archivos (+17 −14)
Errores        : Timeout del agente

 8 pass
 1 fail
 17 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/mimo-v2.6-pro`

- **Log detallado:** [`opencode-go_mimo-v2.6-pro.log`](logs/run_20261208_201054/opencode-go_mimo-v2.6-pro.log)
- **Log de tests:** [`opencode-go_mimo-v2.6-pro.tests.log`](logs/run_20261208_201054/opencode-go_mimo-v2.6-pro.tests.log)
- **Consumo:** in `5280` · out `229` · reasoning `155` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 124
Timeout agente : sí
Timeout tests  : no
Tiempo         : 180.06s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Timeout del agente

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/minimax-m3`

- **Log detallado:** [`opencode-go_minimax-m3.log`](logs/run_20261208_201054/opencode-go_minimax-m3.log)
- **Log de tests:** [`opencode-go_minimax-m3.tests.log`](logs/run_20261208_201054/opencode-go_minimax-m3.tests.log)
- **Consumo:** in `15912` · out `6741` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 47.45s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+39 −17)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/minimax-m3.1-flash`

- **Log detallado:** [`opencode-go_minimax-m3.1-flash.log`](logs/run_20261208_201054/opencode-go_minimax-m3.1-flash.log)
- **Log de tests:** [`opencode-go_minimax-m3.1-flash.tests.log`](logs/run_20261208_201054/opencode-go_minimax-m3.1-flash.tests.log)
- **Consumo:** in `19885` · out `3385` · reasoning `7729` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 65.51s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+24 −20)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/minimax-m4`

- **Log detallado:** [`opencode-go_minimax-m4.log`](logs/run_20261208_201054/opencode-go_minimax-m4.log)
- **Log de tests:** [`opencode-go_minimax-m4.tests.log`](logs/run_20261208_201054/opencode-go_minimax-m4.tests.log)
- **Consumo:** in `7721` · out `2490` · reasoning `4541` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 82.92s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+13 −17)
Errores        : show('VIP15 capped:', validateCoupon('VIP15', 500, 500));

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [14.00ms]
```

### `opencode-go/muse-spark-1.2-contributor`

- **Log detallado:** [`opencode-go_muse-spark-1.2-contributor.log`](logs/run_20261208_201054/opencode-go_muse-spark-1.2-contributor.log)
- **Log de tests:** [`opencode-go_muse-spark-1.2-contributor.tests.log`](logs/run_20261208_201054/opencode-go_muse-spark-1.2-contributor.tests.log)
- **Consumo:** in `0` · out `0` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 1
Timeout agente : no
Timeout tests  : no
Tiempo         : 0.55s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use ; Exit 1 sin causa reconocida

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/muse-spark-1.3-contributor`

- **Log detallado:** [`opencode-go_muse-spark-1.3-contributor.log`](logs/run_20261208_201054/opencode-go_muse-spark-1.3-contributor.log)
- **Log de tests:** [`opencode-go_muse-spark-1.3-contributor.tests.log`](logs/run_20261208_201054/opencode-go_muse-spark-1.3-contributor.tests.log)
- **Consumo:** in `0` · out `0` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 1
Timeout agente : no
Timeout tests  : no
Tiempo         : 0.68s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use ; Exit 1 sin causa reconocida

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/qwen3.7-plus`

- **Log detallado:** [`opencode-go_qwen3.7-plus.log`](logs/run_20261208_201054/opencode-go_qwen3.7-plus.log)
- **Log de tests:** [`opencode-go_qwen3.7-plus.tests.log`](logs/run_20261208_201054/opencode-go_qwen3.7-plus.tests.log)
- **Consumo:** in `492` · out `2710` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 51.48s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+3 −3)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/qwen3.8-flash`

- **Log detallado:** [`opencode-go_qwen3.8-flash.log`](logs/run_20261208_201054/opencode-go_qwen3.8-flash.log)
- **Log de tests:** [`opencode-go_qwen3.8-flash.tests.log`](logs/run_20261208_201054/opencode-go_qwen3.8-flash.tests.log)
- **Consumo:** in `552` · out `4603` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 63.23s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+15 −16)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [10.00ms]
```

### `opencode-go/qwen3.8-max`

- **Log detallado:** [`opencode-go_qwen3.8-max.log`](logs/run_20261208_201054/opencode-go_qwen3.8-max.log)
- **Log de tests:** [`opencode-go_qwen3.8-max.tests.log`](logs/run_20261208_201054/opencode-go_qwen3.8-max.tests.log)
- **Consumo:** in `510` · out `7290` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 147.10s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+12 −17)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/qwen4-max`

- **Log detallado:** [`opencode-go_qwen4-max.log`](logs/run_20261208_201054/opencode-go_qwen4-max.log)
- **Log de tests:** [`opencode-go_qwen4-max.tests.log`](logs/run_20261208_201054/opencode-go_qwen4-max.tests.log)
- **Consumo:** in `525` · out `1759` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 37.50s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+7 −9)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [15.00ms]
```

### `opencode-go/step-5`

- **Log detallado:** [`opencode-go_step-5.log`](logs/run_20261208_201054/opencode-go_step-5.log)
- **Log de tests:** [`opencode-go_step-5.tests.log`](logs/run_20261208_201054/opencode-go_step-5.tests.log)
- **Consumo:** in `16237` · out `1599` · reasoning `1199` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 30.52s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+9 −20)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/subq-savant-1.4-free`

- **Log detallado:** [`opencode-go_subq-savant-1.4-free.log`](logs/run_20261208_201054/opencode-go_subq-savant-1.4-free.log)
- **Log de tests:** [`opencode-go_subq-savant-1.4-free.tests.log`](logs/run_20261208_201054/opencode-go_subq-savant-1.4-free.tests.log)
- **Consumo:** in `7937` · out `358` · reasoning `38` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 124
Timeout agente : sí
Timeout tests  : no
Tiempo         : 2263.71s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Timeout del agente

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

