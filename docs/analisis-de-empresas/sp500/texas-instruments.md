---
title: Texas Instruments · Cómo aplica la IA
seo_title: Texas Instruments · Cómo aplica la IA
description: Detectar posibles fallos que escapan a las pruebas · Prever rendimiento al transferir fabricación
lang: es
date: '2026-12-03'
date_modified: '2026-12-03'
hide:
- navigation
video: texas-instruments-video.mp4
video_date: 2026-12-04
video_poster: texas-instruments-video.jpg
video_title: Texas Instruments · Cómo aplica la IA
video_summary: Detectar posibles fallos que escapan a las pruebas · Prever rendimiento al transferir fabricación
video_duration: PT54S
video_captions: texas-instruments-video-visual-text.vtt
video_transcript: texas-instruments-video-transcript.html
video_chapters:
- name: Buscar patrones de fallo en pruebas
  start: 0
  end: 18
- name: Prever el rendimiento en otra fábrica
  start: 18
  end: 36
- name: Comprobar en lotes posteriores
  start: 36
  end: 54
---

# Texas Instruments · Cómo aplica la IA

**Corte de investigación:** 3 de diciembre de 2026.

**¿Qué casos de IA propia se pueden verificar en Texas Instruments?** Trabajos con coautores de TI han probado modelos con datos industriales de la empresa para detectar dispositivos en riesgo de fallo y prever el rendimiento al trasladar producción entre fábricas. Son dos experimentos aplicados a procesos propios. Su adopción en producción actual queda abierta. [TI y UT Dallas, experimento de pruebas analógicas/RF](https://personal.utdallas.edu/~gxm112130/papers/techcon22.pdf#page=1) · [Ahmadi y colaboradores de TI, IEEE, dic 2017](https://personal.utdallas.edu/~yiorgos.makris/papers/tcad17.pdf#page=1)


{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/recorrido.html", anim_shell="on") }}

## Qué tenía antes de la IA generativa

TI opera sus centros de ensamblaje y prueba y documenta pruebas eléctricas durante el procesamiento de oblea y tras el encapsulado. Sus ingenieros también investigan los fallos devueltos mediante análisis físico y eléctrico. Esa infraestructura produce los datos que permiten comparar un método estadístico con resultados reales. [TI, ensamblaje y pruebas](https://www.ti.com/en-us/about-ti/worldwide-manufacturing/assembly-test) · [TI, análisis de fallos, 17 mar 2026](https://www.ti.com/en-us/quality-reliability/faqs/failure-analysis)

## Qué cambió en dos procesos

**Proceso 1 · Detectar posibles fallos que escapan a las pruebas.** Los límites convencionales de prueba pueden dejar pasar dispositivos que después fallan. Un trabajo de TI y UT Dallas comparó mediciones de prueba en dos condiciones y buscó patrones atípicos mediante aprendizaje no supervisado. El conjunto industrial incluía más de 24.000 dispositivos, 19 obleas y 19 devoluciones de clientes. El análisis se centró en tres categorías de fallo y utilizó ejemplos sintéticos para compensar su escasez. La evaluación retrospectiva no establece una reducción de devoluciones en producción. [TI y UT Dallas, experimento de pruebas analógicas/RF](https://personal.utdallas.edu/~gxm112130/papers/techcon22.pdf#page=1) · [TI, análisis de fallos, 17 mar 2026](https://www.ti.com/en-us/quality-reliability/faqs/failure-analysis)

**Proceso 2 · Prever rendimiento al transferir fabricación.** Frente a estimar rendimiento por simulación, un trabajo con coautores de TI combinó medidas de producción de dos fábricas y dos generaciones de un transceptor de 65 nm. En la tabla I, la selección de variables redujo el error de previsión de rendimiento de oblea un 12 % y un 17 % relativos en cada fábrica, frente al modelo con todas las mediciones. Son resultados de validación del estudio. No equivalen a mejoras de rendimiento productivo. [Ahmadi y colaboradores de TI, IEEE, dic 2017](https://personal.utdallas.edu/~yiorgos.makris/papers/tcad17.pdf#page=1)

## Quién captura valor y qué se puede medir

En el tercer trimestre de 2026 TI publicó 6.060 millones de USD de ingresos y unos 2.430 millones de beneficio neto. Para los casos estudiados, importarían los defectos escapados y el coste por chip probado, además del tiempo y error de estimar rendimiento en una transferencia. Las fuentes no vinculan esos experimentos con mejoras contables o despliegue actual. [TI, resultados 3T 2026, 21 oct](https://investor.ti.com/node/38631/pdf#page=1) · [TI y UT Dallas, experimento de pruebas analógicas/RF](https://personal.utdallas.edu/~gxm112130/papers/techcon22.pdf#page=1) · [Ahmadi y colaboradores de TI, IEEE, dic 2017](https://personal.utdallas.edu/~yiorgos.makris/papers/tcad17.pdf#page=1)

## Qué puede cambiar hasta 2028

Hasta 2028 se podría evaluar la detección en lotes posteriores separados del entrenamiento, frente a límites eléctricos y reglas estadísticas, midiendo tanto falsos descartes como fallos que escapan. Para el segundo caso, comparar simulación y modelos sobre varias transferencias permitiría medir error por lote, tiempo hasta calificación y coste de decisiones incorrectas. [TI y UT Dallas, experimento de pruebas analógicas/RF](https://personal.utdallas.edu/~gxm112130/papers/techcon22.pdf#page=1) · [Ahmadi y colaboradores de TI, IEEE, dic 2017](https://personal.utdallas.edu/~yiorgos.makris/papers/tcad17.pdf#page=1) · [TI, ensamblaje y pruebas](https://www.ti.com/en-us/about-ti/worldwide-manufacturing/assembly-test)

[Ver todos los análisis](../index.md)
