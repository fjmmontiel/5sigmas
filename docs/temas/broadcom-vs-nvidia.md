---
title: "Broadcom vs NVIDIA: IA, aceleradores y coste por tarea"
seo_title: "Broadcom vs NVIDIA: IA, aceleradores y coste por tarea"
description: "Comparación de Broadcom Jalapeño y NVIDIA Vera Rubin, redes, inferencia, eficiencia y coste de infraestructura."
keywords: "Broadcom, NVIDIA, Jalapeño, Vera Rubin, GPU, aceleradores IA, inferencia, semiconductores"
date: 2026-12-24
date_modified: 2026-12-24
---

# Broadcom vs NVIDIA: IA, aceleradores y coste por tarea

La economía de la inferencia depende del sistema completo que atiende la petición. Broadcom aborda parte de ese sistema mediante aceleradores diseñados con clientes y redes, además de software de infraestructura. NVIDIA vende plataformas integradas de computación acelerada, interconexión y software para desarrollar y ejecutar modelos. Para el comprador, la cuestión es qué plataforma puede completar sus cargas con calidad, latencia y coste aceptables.

## Qué se compara realmente

| Eje | Broadcom | NVIDIA |
| --- | --- | --- |
| Cómputo | Jalapeño, desarrollado con OpenAI para inferencia | Sistemas que incluyen GPU Rubin y CPU Vera |
| Redes | Ethernet, como Tomahawk 6 | NVLink y redes adicionales |
| Operación | VMware Cloud Foundation y VMware AI Factory | Plataformas de software para GPU |
| Riesgo de compra | Dependencia de la carga prevista y despliegue | Utilización, dimensionamiento y puesta en servicio |

OpenAI y Broadcom presentaron Jalapeño en junio de 2026. En agosto OpenAI publicó para GPT-OSS 120B cifras de 85.448 frente a 44.960 tokens mixtos por segundo y kW, para Jalapeño y GB200 respectivamente, en un punto de rendimiento máximo y longitudes nominales de 8.000 y 1.000 tokens. La normalización usa potencia nominal del chip. La relación de aproximadamente 1,9 no mide consumo total de la instalación ni latencia a igualdad de servicio. [OpenAI, configuración y resultados](https://openai.com/index/jalapeno-first-results/).

CoreWeave comunicó en septiembre de 2026 un clúster Vera Rubin NVL72 para Cognition. Sobre cargas de inferencia SWE-2, Cognition comunicó hasta 4,8 veces el rendimiento agregado en tokens frente a GB200 NVL72. Las cargas, configuraciones y métricas son distintas; esas dos ratios no permiten ordenar Jalapeño y Rubin directamente. [CoreWeave y Cognition](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Delivers-NVIDIA-Vera-Rubin-NVL72-Performance-at-Production-Scale-Starting-With-Cognition/default.aspx).

## Del coste de potencia al coste de una tarea

Una plataforma especializada puede optimizar una familia de cargas previstas. Una plataforma capaz de atender distintos modelos puede repartir sus costes entre servicios, si consigue programarlos manteniendo aislamiento y latencia. En los dos casos importa el perfil de demanda y la inversión necesaria para preparar el software.

Supongamos dos instalaciones hipotéticas de 120.000 y 180.000 € de coste mensual completo. La primera completa 900.000 tareas a tiempo, de las que un 90 % cumple calidad. La segunda completa 1,6 millones, con un 95 % de aceptación. Los costes por tarea aceptada son unos 0,148 € y 0,118 €. Si se reduce el volumen efectivo de la segunda a 1 millón con calidad constante, su coste aumenta a 0,189 €. La utilización puede cambiar la decisión.

## Ingresos y compromisos

En FY2026 Broadcom declaró 106.531 millones de dólares de ingresos, con 74.897 millones en semiconductores y 31.634 millones en software. En NVIDIA, FY2026 terminó el 25 de enero de 2026 con 215.938 millones de ingresos, de los que 193.737 millones correspondieron a Data Center. Los ejercicios y perímetros son diferentes. Las cifras no identifican ingresos de Jalapeño, Rubin o una carga específica. [Broadcom, resultados FY2026](https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-fourth-quarter-and-fiscal-year-2026) · [NVIDIA, 10-K FY26](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm).

Las inversiones y acuerdos de capacidad requieren observar fechas de entrega, aceptación, puesta en servicio y utilización posterior. Ingresos realizados, compromisos contractuales, financiación y garantías tienen significados financieros distintos.

## Una prueba de compra que pueda fallar

- Ejecutar la misma carga y modelo, con longitudes y concurrencia representativas.
- Medir latencia de cola y generación, calidad, reintentos y solicitudes abandonadas.
- Registrar consumo de toda la instalación, disponibilidad, utilización, mantenimiento y licencias.
- Valorar migración, operación y adaptación si el modelo o la demanda cambian.

Nuestra interpretación es que la comparación útil se hace al nivel de tarea aceptada bajo el objetivo de servicio de un comprador específico. Los benchmarks públicos orientan las condiciones que conviene probar; la ventaja económica depende de cómo se comporten en producción.

## Análisis y vídeos relacionados

- [Broadcom — análisis de empresa](/analisis-de-empresas/sp500/broadcom/) · [Ver vídeo](/videos/analisis-de-empresas/sp500/broadcom-video/)
- [NVIDIA — análisis de empresa](/analisis-de-empresas/sp500/nvidia/) · [Ver vídeo](/videos/analisis-de-empresas/sp500/nvidia-video/)
- [Análisis sectorial relacionado](/temas/ia-en-semiconductores/)
