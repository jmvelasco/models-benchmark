# Informe A/B — Modelos opencode-go

- **Ejecución:** `run_20261208_193556`
- **Estado:** `completed`
- **Repositorio:** `/home/manou/Code/ia/benchmark/target` (`9f91b06`)
- **Inicio:** 2026-12-08T18:35:56.348Z
- **Fin:** 2026-12-08T19:05:16.912Z
- **Resultado estructurado:** [`run.json`](logs/run_20261208_193556/run.json)

## Resumen

| Métrica | Valor |
| :--- | :---: |
| Modelos ejecutados | **30** |
| Éxitos completos | **23** |
| Con tests fallidos | **7** |
| Con incidencias | **7** |

> Un éxito completo exige agente con exit 0, tests con exit 0, cero tests fallidos y tests sin modificar.

## Tabla comparativa

| Modelo | Exit | Tiempo | Pass | Fail | Tokens in/out | Cost | Incidencias | Archivos |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- | :---: |
| `opencode-go/beam-contributor` | `1` | 1.28s | `6` | `3` | 0 / 0 | 0 | Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it. ; Exit 1 sin causa reconocida | Sin cambios |
| `opencode-go/claude-haiku-5-5` | `0` | 16.07s | `9` | `0` | 470 / 1850 | 0 | Ninguno | 3 archivos (+3 −5) |
| `opencode-go/deepseek-v4-pro` | `0` | 9.04s | `6` | `3` | 9824 / 377 | 0 | Ninguno | Sin cambios |
| `opencode-go/deepseek-v4.1-flash` | `0` | 38.14s | `9` | `0` | 12719 / 1594 | 0 | Ninguno | 3 archivos (+12 −14) |
| `opencode-go/gemini-4-argon` | `0` | 50.06s | `9` | `0` | 23600 / 1616 | 0.1349998 | Ninguno | 3 archivos (+7 −20) |
| `opencode-go/glm-5.3` | `0` | 104.18s | `9` | `0` | 9362 / 1677 | 0 | Ninguno | 3 archivos (+15 −18) |
| `opencode-go/glm-5.3-flash` | `0` | 15.99s | `9` | `0` | 14923 / 921 | 0 | Ninguno | 3 archivos (+8 −11) |
| `opencode-go/glm-5.4` | `0` | 115.43s | `9` | `0` | 39091 / 2095 | 0 | Ninguno | 3 archivos (+14 −18) |
| `opencode-go/gpt-5.6-luna` | `0` | 27.32s | `9` | `0` | 480 / 1329 | 0 | Ninguno | 3 archivos (+9 −16) |
| `opencode-go/gpt-6-luna` | `0` | 11.76s | `9` | `0` | 474 / 792 | 0 | Ninguno | 3 archivos (+5 −8) |
| `opencode-go/grok-4.7` | `0` | 70.82s | `9` | `0` | 31529 / 887 | 0 | Ninguno | 3 archivos (+7 −5) |
| `opencode-go/hy4` | `0` | 147.66s | `9` | `0` | 39983 / 1870 | 0 | Ninguno | 3 archivos (+14 −7) |
| `opencode-go/hy4-flash` | `0` | 45.80s | `9` | `0` | 17234 / 1667 | 0 | Ninguno | 3 archivos (+13 −15) |
| `opencode-go/iceman-contributor-free` | `1` | 0.63s | `6` | `3` | 0 / 0 | 0 | Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it. ; Exit 1 sin causa reconocida | Sin cambios |
| `opencode-go/kimi-k3` | `0` | 65.00s | `9` | `0` | 21000 / 1930 | 0 | Ninguno | 3 archivos (+8 −17) |
| `opencode-go/kimi-k3.1-pro` | `0` | 58.99s | `9` | `0` | 17876 / 1788 | 0 | Ninguno | 3 archivos (+4 −7) |
| `opencode-go/longcat-2.5` | `0` | 76.60s | `9` | `0` | 18489 / 1245 | 0 | Ninguno | 3 archivos (+10 −13) |
| `opencode-go/mimo-v2.6-flash` | `124` | 180.04s | `7` | `2` | 9241 / 3983 | 0 | Timeout del agente | 1 archivo (+7 −10) |
| `opencode-go/mimo-v2.6-pro` | `0` | 142.67s | `9` | `0` | 12852 / 1479 | 0 | Ninguno | 3 archivos (+6 −7) |
| `opencode-go/minimax-m3` | `0` | 32.52s | `9` | `0` | 14885 / 3924 | 0 | Ninguno | 3 archivos (+17 −14) |
| `opencode-go/minimax-m3.1-flash` | `0` | 48.52s | `9` | `0` | 21476 / 2897 | 0 | Ninguno | 3 archivos (+21 −18) |
| `opencode-go/minimax-m4` | `0` | 92.44s | `9` | `0` | 12228 / 3103 | 0 | VIP15 on 500 (cap 30)                          {"valid":true,"discount":30,"stackable":true} | 3 archivos (+17 −19) |
| `opencode-go/muse-spark-1.2-contributor` | `1` | 0.59s | `6` | `3` | 0 / 0 | 0 | Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use ; Exit 1 sin causa reconocida | Sin cambios |
| `opencode-go/muse-spark-1.3-contributor` | `1` | 0.60s | `6` | `3` | 0 / 0 | 0 | Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use ; Exit 1 sin causa reconocida | Sin cambios |
| `opencode-go/qwen3.7-plus` | `0` | 54.32s | `9` | `0` | 504 / 2735 | 0 | Ninguno | 3 archivos (+3 −3) |
| `opencode-go/qwen3.8-flash` | `0` | 53.63s | `9` | `0` | 504 / 4771 | 0 | Ninguno | 3 archivos (+13 −15) |
| `opencode-go/qwen3.8-max` | `124` | 180.05s | `6` | `3` | 468 / 252 | 0 | Timeout del agente | Sin cambios |
| `opencode-go/qwen4-max` | `0` | 50.88s | `9` | `0` | 518 / 3542 | 0 | Ninguno | 3 archivos (+4 −13) |
| `opencode-go/step-5` | `0` | 21.81s | `9` | `0` | 12500 / 1279 | 0 | Ninguno | 3 archivos (+5 −13) |
| `opencode-go/subq-savant-1.4-free` | `0` | 46.91s | `9` | `0` | 93836 / 2129 | 0 | Ninguno | 3 archivos (+15 −15) |

## Detalle por modelo

### `opencode-go/beam-contributor`

- **Log detallado:** [`opencode-go_beam-contributor.log`](logs/run_20261208_193556/opencode-go_beam-contributor.log)
- **Log de tests:** [`opencode-go_beam-contributor.tests.log`](logs/run_20261208_193556/opencode-go_beam-contributor.tests.log)
- **Consumo:** in `0` · out `0` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 1
Timeout agente : no
Timeout tests  : no
Tiempo         : 1.28s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it. ; Exit 1 sin causa reconocida

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [10.00ms]
```

### `opencode-go/claude-haiku-5-5`

- **Log detallado:** [`opencode-go_claude-haiku-5-5.log`](logs/run_20261208_193556/opencode-go_claude-haiku-5-5.log)
- **Log de tests:** [`opencode-go_claude-haiku-5-5.tests.log`](logs/run_20261208_193556/opencode-go_claude-haiku-5-5.tests.log)
- **Consumo:** in `470` · out `1850` · reasoning `1264` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 16.07s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+3 −5)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/deepseek-v4-pro`

- **Log detallado:** [`opencode-go_deepseek-v4-pro.log`](logs/run_20261208_193556/opencode-go_deepseek-v4-pro.log)
- **Log de tests:** [`opencode-go_deepseek-v4-pro.tests.log`](logs/run_20261208_193556/opencode-go_deepseek-v4-pro.tests.log)
- **Consumo:** in `9824` · out `377` · reasoning `43` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 9.04s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Ninguno

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/deepseek-v4.1-flash`

- **Log detallado:** [`opencode-go_deepseek-v4.1-flash.log`](logs/run_20261208_193556/opencode-go_deepseek-v4.1-flash.log)
- **Log de tests:** [`opencode-go_deepseek-v4.1-flash.tests.log`](logs/run_20261208_193556/opencode-go_deepseek-v4.1-flash.tests.log)
- **Consumo:** in `12719` · out `1594` · reasoning `1684` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 38.14s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+12 −14)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/gemini-4-argon`

- **Log detallado:** [`opencode-go_gemini-4-argon.log`](logs/run_20261208_193556/opencode-go_gemini-4-argon.log)
- **Log de tests:** [`opencode-go_gemini-4-argon.tests.log`](logs/run_20261208_193556/opencode-go_gemini-4-argon.tests.log)
- **Consumo:** in `23600` · out `1616` · reasoning `0` · cost `0.1349998`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 50.06s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+7 −20)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/glm-5.3`

- **Log detallado:** [`opencode-go_glm-5.3.log`](logs/run_20261208_193556/opencode-go_glm-5.3.log)
- **Log de tests:** [`opencode-go_glm-5.3.tests.log`](logs/run_20261208_193556/opencode-go_glm-5.3.tests.log)
- **Consumo:** in `9362` · out `1677` · reasoning `8578` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 104.18s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+15 −18)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/glm-5.3-flash`

- **Log detallado:** [`opencode-go_glm-5.3-flash.log`](logs/run_20261208_193556/opencode-go_glm-5.3-flash.log)
- **Log de tests:** [`opencode-go_glm-5.3-flash.tests.log`](logs/run_20261208_193556/opencode-go_glm-5.3-flash.tests.log)
- **Consumo:** in `14923` · out `921` · reasoning `773` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 15.99s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+8 −11)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/glm-5.4`

- **Log detallado:** [`opencode-go_glm-5.4.log`](logs/run_20261208_193556/opencode-go_glm-5.4.log)
- **Log de tests:** [`opencode-go_glm-5.4.tests.log`](logs/run_20261208_193556/opencode-go_glm-5.4.tests.log)
- **Consumo:** in `39091` · out `2095` · reasoning `10075` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 115.43s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+14 −18)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [12.00ms]
```

### `opencode-go/gpt-5.6-luna`

- **Log detallado:** [`opencode-go_gpt-5.6-luna.log`](logs/run_20261208_193556/opencode-go_gpt-5.6-luna.log)
- **Log de tests:** [`opencode-go_gpt-5.6-luna.tests.log`](logs/run_20261208_193556/opencode-go_gpt-5.6-luna.tests.log)
- **Consumo:** in `480` · out `1329` · reasoning `827` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 27.32s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+9 −16)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [12.00ms]
```

### `opencode-go/gpt-6-luna`

- **Log detallado:** [`opencode-go_gpt-6-luna.log`](logs/run_20261208_193556/opencode-go_gpt-6-luna.log)
- **Log de tests:** [`opencode-go_gpt-6-luna.tests.log`](logs/run_20261208_193556/opencode-go_gpt-6-luna.tests.log)
- **Consumo:** in `474` · out `792` · reasoning `448` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 11.76s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+5 −8)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/grok-4.7`

- **Log detallado:** [`opencode-go_grok-4.7.log`](logs/run_20261208_193556/opencode-go_grok-4.7.log)
- **Log de tests:** [`opencode-go_grok-4.7.tests.log`](logs/run_20261208_193556/opencode-go_grok-4.7.tests.log)
- **Consumo:** in `31529` · out `887` · reasoning `7990` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 70.82s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+7 −5)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [12.00ms]
```

### `opencode-go/hy4`

- **Log detallado:** [`opencode-go_hy4.log`](logs/run_20261208_193556/opencode-go_hy4.log)
- **Log de tests:** [`opencode-go_hy4.tests.log`](logs/run_20261208_193556/opencode-go_hy4.tests.log)
- **Consumo:** in `39983` · out `1870` · reasoning `13709` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 147.66s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+14 −7)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/hy4-flash`

- **Log detallado:** [`opencode-go_hy4-flash.log`](logs/run_20261208_193556/opencode-go_hy4-flash.log)
- **Log de tests:** [`opencode-go_hy4-flash.tests.log`](logs/run_20261208_193556/opencode-go_hy4-flash.tests.log)
- **Consumo:** in `17234` · out `1667` · reasoning `2425` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 45.80s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+13 −15)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/iceman-contributor-free`

- **Log detallado:** [`opencode-go_iceman-contributor-free.log`](logs/run_20261208_193556/opencode-go_iceman-contributor-free.log)
- **Log de tests:** [`opencode-go_iceman-contributor-free.tests.log`](logs/run_20261208_193556/opencode-go_iceman-contributor-free.tests.log)
- **Consumo:** in `0` · out `0` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 1
Timeout agente : no
Timeout tests  : no
Tiempo         : 0.63s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use it. ; Exit 1 sin causa reconocida

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [13.00ms]
```

### `opencode-go/kimi-k3`

- **Log detallado:** [`opencode-go_kimi-k3.log`](logs/run_20261208_193556/opencode-go_kimi-k3.log)
- **Log de tests:** [`opencode-go_kimi-k3.tests.log`](logs/run_20261208_193556/opencode-go_kimi-k3.tests.log)
- **Consumo:** in `21000` · out `1930` · reasoning `1796` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 65.00s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+8 −17)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [10.00ms]
```

### `opencode-go/kimi-k3.1-pro`

- **Log detallado:** [`opencode-go_kimi-k3.1-pro.log`](logs/run_20261208_193556/opencode-go_kimi-k3.1-pro.log)
- **Log de tests:** [`opencode-go_kimi-k3.1-pro.tests.log`](logs/run_20261208_193556/opencode-go_kimi-k3.1-pro.tests.log)
- **Consumo:** in `17876` · out `1788` · reasoning `1521` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 58.99s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+4 −7)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [10.00ms]
```

### `opencode-go/longcat-2.5`

- **Log detallado:** [`opencode-go_longcat-2.5.log`](logs/run_20261208_193556/opencode-go_longcat-2.5.log)
- **Log de tests:** [`opencode-go_longcat-2.5.tests.log`](logs/run_20261208_193556/opencode-go_longcat-2.5.tests.log)
- **Consumo:** in `18489` · out `1245` · reasoning `4524` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 76.60s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+10 −13)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/mimo-v2.6-flash`

- **Log detallado:** [`opencode-go_mimo-v2.6-flash.log`](logs/run_20261208_193556/opencode-go_mimo-v2.6-flash.log)
- **Log de tests:** [`opencode-go_mimo-v2.6-flash.tests.log`](logs/run_20261208_193556/opencode-go_mimo-v2.6-flash.tests.log)
- **Consumo:** in `9241` · out `3983` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 124
Timeout agente : sí
Timeout tests  : no
Tiempo         : 180.04s
Tests          : 7 pass / 2 fail
Archivos       : 1 archivo (+7 −10)
Errores        : Timeout del agente

 7 pass
 2 fail
 16 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/mimo-v2.6-pro`

- **Log detallado:** [`opencode-go_mimo-v2.6-pro.log`](logs/run_20261208_193556/opencode-go_mimo-v2.6-pro.log)
- **Log de tests:** [`opencode-go_mimo-v2.6-pro.tests.log`](logs/run_20261208_193556/opencode-go_mimo-v2.6-pro.tests.log)
- **Consumo:** in `12852` · out `1479` · reasoning `4640` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 142.67s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+6 −7)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/minimax-m3`

- **Log detallado:** [`opencode-go_minimax-m3.log`](logs/run_20261208_193556/opencode-go_minimax-m3.log)
- **Log de tests:** [`opencode-go_minimax-m3.tests.log`](logs/run_20261208_193556/opencode-go_minimax-m3.tests.log)
- **Consumo:** in `14885` · out `3924` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 32.52s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+17 −14)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/minimax-m3.1-flash`

- **Log detallado:** [`opencode-go_minimax-m3.1-flash.log`](logs/run_20261208_193556/opencode-go_minimax-m3.1-flash.log)
- **Log de tests:** [`opencode-go_minimax-m3.1-flash.tests.log`](logs/run_20261208_193556/opencode-go_minimax-m3.1-flash.tests.log)
- **Consumo:** in `21476` · out `2897` · reasoning `4818` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 48.52s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+21 −18)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [10.00ms]
```

### `opencode-go/minimax-m4`

- **Log detallado:** [`opencode-go_minimax-m4.log`](logs/run_20261208_193556/opencode-go_minimax-m4.log)
- **Log de tests:** [`opencode-go_minimax-m4.tests.log`](logs/run_20261208_193556/opencode-go_minimax-m4.tests.log)
- **Consumo:** in `12228` · out `3103` · reasoning `4765` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 92.44s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+17 −19)
Errores        : VIP15 on 500 (cap 30)                          {"valid":true,"discount":30,"stackable":true}

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [14.00ms]
```

### `opencode-go/muse-spark-1.2-contributor`

- **Log detallado:** [`opencode-go_muse-spark-1.2-contributor.log`](logs/run_20261208_193556/opencode-go_muse-spark-1.2-contributor.log)
- **Log de tests:** [`opencode-go_muse-spark-1.2-contributor.tests.log`](logs/run_20261208_193556/opencode-go_muse-spark-1.2-contributor.tests.log)
- **Consumo:** in `0` · out `0` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 1
Timeout agente : no
Timeout tests  : no
Tiempo         : 0.59s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use ; Exit 1 sin causa reconocida

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [9.00ms]
```

### `opencode-go/muse-spark-1.3-contributor`

- **Log detallado:** [`opencode-go_muse-spark-1.3-contributor.log`](logs/run_20261208_193556/opencode-go_muse-spark-1.3-contributor.log)
- **Log de tests:** [`opencode-go_muse-spark-1.3-contributor.tests.log`](logs/run_20261208_193556/opencode-go_muse-spark-1.3-contributor.tests.log)
- **Consumo:** in `0` · out `0` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 1
Timeout agente : no
Timeout tests  : no
Tiempo         : 0.60s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Error: invalid_request_error: Every provider serving this model trains on request data. Turn on "Allow paid endpoints that train on request data" at https://opencode.ai/console/org_01M8CSEQNK7C8VVEM5VV8ERM44/settings/privacy#training to use ; Exit 1 sin causa reconocida

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/qwen3.7-plus`

- **Log detallado:** [`opencode-go_qwen3.7-plus.log`](logs/run_20261208_193556/opencode-go_qwen3.7-plus.log)
- **Log de tests:** [`opencode-go_qwen3.7-plus.tests.log`](logs/run_20261208_193556/opencode-go_qwen3.7-plus.tests.log)
- **Consumo:** in `504` · out `2735` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 54.32s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+3 −3)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

### `opencode-go/qwen3.8-flash`

- **Log detallado:** [`opencode-go_qwen3.8-flash.log`](logs/run_20261208_193556/opencode-go_qwen3.8-flash.log)
- **Log de tests:** [`opencode-go_qwen3.8-flash.tests.log`](logs/run_20261208_193556/opencode-go_qwen3.8-flash.tests.log)
- **Consumo:** in `504` · out `4771` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 53.63s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+13 −15)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [10.00ms]
```

### `opencode-go/qwen3.8-max`

- **Log detallado:** [`opencode-go_qwen3.8-max.log`](logs/run_20261208_193556/opencode-go_qwen3.8-max.log)
- **Log de tests:** [`opencode-go_qwen3.8-max.tests.log`](logs/run_20261208_193556/opencode-go_qwen3.8-max.tests.log)
- **Consumo:** in `468` · out `252` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 124
Timeout agente : sí
Timeout tests  : no
Tiempo         : 180.05s
Tests          : 6 pass / 3 fail
Archivos       : Sin cambios
Errores        : Timeout del agente

 6 pass
 3 fail
 15 expect() calls
Ran 9 tests across 1 file. [16.00ms]
```

### `opencode-go/qwen4-max`

- **Log detallado:** [`opencode-go_qwen4-max.log`](logs/run_20261208_193556/opencode-go_qwen4-max.log)
- **Log de tests:** [`opencode-go_qwen4-max.tests.log`](logs/run_20261208_193556/opencode-go_qwen4-max.tests.log)
- **Consumo:** in `518` · out `3542` · reasoning `0` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 50.88s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+4 −13)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [21.00ms]
```

### `opencode-go/step-5`

- **Log detallado:** [`opencode-go_step-5.log`](logs/run_20261208_193556/opencode-go_step-5.log)
- **Log de tests:** [`opencode-go_step-5.tests.log`](logs/run_20261208_193556/opencode-go_step-5.tests.log)
- **Consumo:** in `12500` · out `1279` · reasoning `412` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 21.81s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+5 −13)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [10.00ms]
```

### `opencode-go/subq-savant-1.4-free`

- **Log detallado:** [`opencode-go_subq-savant-1.4-free.log`](logs/run_20261208_193556/opencode-go_subq-savant-1.4-free.log)
- **Log de tests:** [`opencode-go_subq-savant-1.4-free.tests.log`](logs/run_20261208_193556/opencode-go_subq-savant-1.4-free.tests.log)
- **Consumo:** in `93836` · out `2129` · reasoning `3064` · cost `0`
- Tests modificados: **no**

```text
Exit Code      : 0
Timeout agente : no
Timeout tests  : no
Tiempo         : 46.91s
Tests          : 9 pass / 0 fail
Archivos       : 3 archivos (+15 −15)
Errores        : Ninguno

 9 pass
 0 fail
 18 expect() calls
Ran 9 tests across 1 file. [11.00ms]
```

