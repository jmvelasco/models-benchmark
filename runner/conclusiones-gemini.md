El cruce entre las 90 ejecuciones empíricas de tu informe y la arquitectura, políticas de privacidad y sistema de cuota de **OpenCode Go** permite depurar la selección final para tu flujo de **OpenSpec + TDD estricto**.

## Veredicto: modelos más aconsejables por rol

| Rol en el flujo | Modelo principal | Alternativa directa | Métricas clave del informe (3 ejecuciones) | Criterio de elección |
| --- | --- | --- | --- | --- |
| **Arquitecto (`plan`)** — Artefactos OpenSpec | `opencode-go/kimi-k3.1-pro` (#3) | `opencode-go/qwen4-max` (#13) | **Kimi:** 100% éxito · 55,67 s · 7,67 líneas · 66.252 tokens reales<br>**Qwen4:** 100% éxito · 39,73 s · 14 líneas · 9.067 tokens reales | Máxima adherencia a restricciones con cambios quirúrgicos y ZDR (0 días de retención). |
| **Ejecutor (`apply`)** — Con ZDR y alto techo Go | `opencode-go/glm-5.3-flash` (#5) | `opencode-go/deepseek-v4.1-flash` (#12)<br>`opencode-go/step-5` (#4) | **GLM-Flash:** 100% · 20,28 s · 57.256 tokens<br>**DS-Flash:** 100% · 30,79 s · 43.331 tokens<br>**Step-5:** 100% · 27,44 s · 48.984 tokens | Baja latencia, privacidad ZDR garantizada y bolsas mensuales altas ($60–$100/mes) para bucles largos de TDD. |
| **Ejecutor (`apply`)** — Máxima velocidad y ahorro de tokens | `opencode-go/gpt-6-luna` (#6) | `opencode-go/claude-haiku-5-5` (#1) | **GPT-6 Luna:** 100% · 15,74 s · 6.468 tokens reales<br>**Haiku 5.5:** 100% · 17,91 s · 8 líneas · 12.636 tokens reales | Los más rápidos y los que menos tokens reales facturan gracias al caché de lectura, pero retienen datos 30 días y tienen techo de $15/mes en Go. |
| **Validador** — Auditoría cruzada | `opencode-go/qwen4-max` (#13) | `opencode-go/kimi-k3.1-pro` (#3) | **Qwen4:** 100% · 39,73 s · 253.413 tokens leídos de caché (solo 9.067 reales) | Audita el código contra `design.md` en menos de 40 segundos con un impacto mínimo en tu cuota de 5 horas. |

---

## Contraste entre lo esperado y los datos empíricos

Al enfrentar la teoría sobre escalas de modelos con los resultados reales del arnés de OpenCode, aparecen cinco puntos clave que explican el comportamiento observado:

* **Contradicción 1 — `deepseek-v4-pro` (#24) falla 1/3 mientras `deepseek-v4.1-flash` (#12) logra 3/3:** Aunque `deepseek-v4-pro` (MoE de 1.6T / 49B activos) supera a las variantes ligeras en benchmarks públicos como SWE-bench Verified (80,6 %), en la primera ejecución salió con `exit 0` en 9,04 s sin editar ningún archivo. En arneses agénticos con límite de tiempo, los modelos pesados de razonamiento sufren ocasionalmente paradas prematuras tras leer el contexto, mientras que `deepseek-v4.1-flash` (13B activos) mantiene un bucle de *tool calling* más determinista.

* **Contradicción 2 — `glm-5.4` (#21) es preciso (3/3), pero ineficiente frente a `kimi-k3.1-pro` y `qwen4-max`:** Se esperaba que `glm-5.4` compitiera de igual a igual en planificación, pero su razonamiento iterativo generó **36.318 tokens de razonamiento** (160.767 reales en total) y disparó su latencia media a **145,68 s**, tocando **177,98 s** en la tercera batería (a 2 segundos del corte por timeout de 180 s). `kimi-k3.1-pro` y `qwen4-max` resuelven lo mismo en la tercera parte del tiempo y gastando entre 2,4× y 17,7× menos tokens reales.

* **Contradicción 3 — El dominio de `gpt-6-luna` (#6) y `claude-haiku-5-5` (#1) en velocidad y consumo:** Por tamaño, ambos se consideran modelos ligeros, pero lideran la eficiencia operativa (15,74 s y 17,91 s). Esto tiene dos explicaciones técnicas:
  * **Impacto real del *Prompt Caching*:** `gpt-6-luna`, `claude-haiku-5-5` y `qwen4-max` reutilizaron entre **168K y 253K tokens desde caché**, dejando su consumo real facturable en **6.468 – 12.636 tokens**. En cambio, modelos como `hy4` (206.441 tokens reales) o `glm-5.4` (160.767) penalizan mucho más tu cuota móvil de 5 horas.
  * **Techo de complejidad del escenario:** La batería evalúa una corrección acotada a 3 archivos (`cart.js`, `coupons.js`, `receipt.js`) con 9 tests. En tareas bien acotadas donde la especificación ya está cerrada, los modelos rápidos con *tool calling* limpio superan a los modelos frontera; la brecha a favor de `kimi-k3.1-pro` o `qwen4-max` aparece en la fase previa de diseño abierto con múltiples restricciones cruzadas.

* **Confirmación 4 — `qwen4-max` (#13) deja completamente obsoleto a `qwen3.8-max` (#22):** `qwen4-max` completó las 3 ejecuciones en 39,73 s y 9.067 tokens reales, mientras que `qwen3.8-max` promedió 146,99 s y sufrió un timeout de 180 s.

* **Confirmación 5 — Bloqueos de privacidad, timeouts de `mimo-v2.6-flash` y colas en `-free`:**
  * Los 4 modelos `*-contributor` fallaron en <0,7 s por exigir habilitar el entrenamiento con datos de usuario en la consola de OpenCode (`Allow paid endpoints that train on request data`), confirmando que tu cuenta bloquea por defecto proveedores sin ZDR.
  * `mimo-v2.6-flash` (#26) agotó los 180 s en las 3 ejecuciones (incluso en la tercera batería, donde llegó a dejar los 9 tests en verde antes de quedarse colgado al cerrar), reproduciendo exactamente el mismo patrón de tu prueba previa sobre capas gratuitas.
  * `subq-savant-1.4-free` (#25) sufrió un bloqueo de cola de **2.263,71 s (~38 minutos)** en la segunda batería, invalidando cualquier modelo `-free` para ejecución automatizada.

---

## Lista de descarte definitivo

* **Por restricción de privacidad (sin ZDR):** `beam-contributor`, `iceman-contributor-free`, `muse-spark-1.2-contributor`, `muse-spark-1.3-contributor`.

* **Por timeouts o latencia extrema:** `mimo-v2.6-flash`, `mimo-v2.6-pro`, `subq-savant-1.4-free`, `qwen3.8-max`.

* **Por relación coste/tiempo desfavorable:** `hy4` (206K tokens reales y 154 s de media), `glm-5.4` (160K tokens y 145 s) y `gemini-4-argon` (66 s, 69K tokens y el mayor impacto directo en coste registrado: `$0,37` en solo 3 ejecuciones).

Se ha cruzado el rendimiento empírico, el uso de caché y la latencia de las 90 ejecuciones del informe con las características arquitectónicas y límites de cuota de OpenCode Go para fijar los modelos recomendados por fase y las inconsistencias detectadas. Queda a tu criterio actualizar los perfiles de agente en tu configuración de OpenCode.
