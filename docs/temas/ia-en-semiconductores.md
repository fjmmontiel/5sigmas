---
title: "IA en semiconductores, de la oblea al coste de inferencia"
seo_title: "IA en semiconductores de ASML, Applied Materials y Broadcom"
description: "Compara la inspección de obleas, el diagnóstico de equipos y los aceleradores de Broadcom y NVIDIA. Calcula el coste por respuesta útil."
keywords: "IA en semiconductores, ASML, Applied Materials, Broadcom, NVIDIA"
date: 2026-12-24
date_modified: 2026-12-30
---

# IA en semiconductores, de la oblea al coste de inferencia

La industria del chip usa modelos para mejorar la fabricación y vende sistemas que ejecutan modelos. En la fábrica importa cuántas piezas útiles salen de una oblea. En el centro de datos importa cuántas respuestas aceptables entrega el sistema a tiempo.

{{ include_html("snippets/temas/decisiones/ia-en-semiconductores.html") }}

## Qué decisión cambia en cada empresa

### ASML

La metrología con YieldStar recoge señales de la oblea. El aprendizaje automático puede relacionar señales con propiedades de la estructura. Antes de dejar avanzar un lote hay que contrastar la estimación con una medida de referencia.

[Informe de ASML](/analisis-de-empresas/europa/asml/) · [Vídeo de ASML](/videos/analisis-de-empresas/europa/asml-video/)

### Applied Materials

El diagnóstico con AIx se ocupa del comportamiento de los equipos. Aislar antes una causa puede reducir las pruebas necesarias para devolver la máquina al servicio.

[Informe de Applied Materials](/analisis-de-empresas/sp500/applied-materials/) · [Vídeo de Applied Materials](/videos/analisis-de-empresas/sp500/applied-materials-video/)

### Broadcom

Los aceleradores a medida obligan a estudiar qué parte del trabajo encaja con el diseño y cuánto tiempo permanece ocupado el sistema.

[Informe de Broadcom](/analisis-de-empresas/sp500/broadcom/) · [Vídeo de Broadcom](/videos/analisis-de-empresas/sp500/broadcom-video/)

### NVIDIA

El sistema combina computación, interconexión y software. Una prueba de rendimiento debe incluir la comunicación entre dispositivos que exige el modelo.

[Informe de NVIDIA](/analisis-de-empresas/sp500/nvidia/) · [Vídeo de NVIDIA](/videos/analisis-de-empresas/sp500/nvidia-video/)

## ¿Qué cambia al contar solo respuestas válidas?

{{ include_html("snippets/temas/decisiones/ia-en-semiconductores-sim.html") }}

Para estimar la [huella del centro de datos](/series/datacenters-espacio/04-huella-real-datacenter/), mide también la energía del sistema completo. Si comparas dos aceleradores, usa el mismo número de respuestas aceptadas y cuenta la refrigeración en ambos casos.

En una prueba hipotética, un sistema cuesta 12 euros por hora y genera 1.200 respuestas. Cada una cuesta un céntimo. Si solo 800 cumplen a la vez el límite de latencia y la prueba de calidad, cada respuesta útil cuesta 1,5 céntimos.

Repetiría la prueba con las mismas entradas y horas de baja demanda. El coste fijo pesa más cuando hay pocos usuarios y puede cambiar qué configuración conviene contratar.

## Documentación original

- [ASML · YieldStar](https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1390)
- [ASML · litografía computacional](https://www.asml.com/en/products/computational-lithography)
- [NVIDIA](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm)
- [Applied Materials](https://investors.appliedmaterials.com/news-releases/news-release-details/applied-materials-expands-singapore-manufacturing-support-ai)
- [OpenAI · Broadcom](https://openai.com/index/jalapeno-first-results/)

## Lecturas relacionadas

- [Broadcom vs NVIDIA](/temas/broadcom-vs-nvidia/)
- [IA en fabricación industrial](/temas/ia-en-fabricacion/)
