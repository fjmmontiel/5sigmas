---
title: MediaTek · El chip que todavía espera una revisión
seo_title: MediaTek · El chip que todavía espera una revisión
description: MediaTek comunicó un 30 % más de productividad en diseños de dos nanómetros. Qué parte del trabajo cambia al acelerar la simulación con GPU.
lang: es
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- MediaTek publicó dos cifras para sus diseños de dos nanómetros.
- En GPU de NVIDIA declaró hasta seis veces más rendimiento en simulación.
- La mejora de productividad que comunicó fue del 30 %.
video: mediatek-video.mp4
video_poster: mediatek-video.jpg
video_title: MediaTek · El chip que todavía espera una revisión
video_summary: MediaTek comunicó un 30 % más de productividad en diseños de dos nanómetros. Qué parte del trabajo cambia al acelerar la simulación con GPU.
video_duration: PT54S
video_captions: mediatek-video-visual-text.vtt
video_transcript: mediatek-video-transcript.html
video_chapters:
- name: Dos velocidades para un chip
  start: 0
  end: 18
- name: El simulador y el equipo
  start: 18
  end: 36
- name: El tiempo de revisión
  start: 36
  end: 54
---

# MediaTek · El chip que todavía espera una revisión

**Corte de investigación · 22 de diciembre de 2026**

Son las seis de la tarde. Un diseñador deja una simulación en marcha antes de irse a casa. Ayer terminó a medianoche. Hoy acaba a las siete. Si nadie revisa el resultado hasta las nueve de la mañana, ¿cuántas horas se ha adelantado la siguiente decisión?

Esta escena imaginaria ayuda a interpretar dos cifras que MediaTek publicó en febrero de 2025. En sus diseños de dos nanómetros comunicó hasta seis veces el rendimiento de simulación y un aumento del 30 % de productividad. Entre esos dos números cabe casi todo el trabajo de diseñar un circuito. [Nota de MediaTek del 6 de febrero](https://www.mediatek.com/tek-talk-blogs/mediatek-adopts-ai-driven-cadence-solutions-2nm-designs).

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/turno.html", anim_shell="on") }}

## Por qué importa una hora de ingeniería

La taiwanesa diseña chips para móviles y otros dispositivos conectados. Entre los ejemplos de su negocio está el Dimensity 9500, cuyo aumento de producción contribuyó al crecimiento de los ingresos del cuarto trimestre de 2025 frente al tercero. En el conjunto de 2025, MediaTek facturó 595.966 millones de dólares taiwaneses, un 12,3 % más que en 2024. [Resultados consolidados](https://www.mediatek.com/hubfs/MediaTek%20Assets/Pdfs/Quarterly%20Earnings%20Release/2025/Quarterly%20Earnings%20Release-2025Q4/Press%20Release.pdf#page=1).

Los gastos de investigación y desarrollo ascendieron a 148.306 millones de dólares taiwaneses. Representaron el 24,9 % de las ventas, la misma proporción redondeada que el año anterior. El beneficio operativo subió de 102.412 a 103.470 millones. Con esas dimensiones, ganar capacidad de diseño puede importar incluso si la nómina de ingeniería se mantiene. [Cuenta comparativa anual, página 6](https://www.mediatek.com/hubfs/MediaTek%20Assets/Pdfs/Quarterly%20Earnings%20Release/2025/Quarterly%20Earnings%20Release-2025Q4/Press%20Release.pdf#page=6).

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/cuentas.html", anim_shell="on") }}

## Qué se aceleró exactamente

Un circuito analógico puede comportarse de forma distinta al cambiar la temperatura o la alimentación. Antes de fabricar el chip, los ingenieros simulan combinaciones de condiciones y comprueban si el circuito sigue respondiendo como esperan. Si una versión falla, modifican el diseño y vuelven a probarlo. Un resultado a tiempo puede permitir un segundo intento durante el mismo turno.

MediaTek explica que sus equipos de diseño analógico y disposición física de los circuitos adoptaron Virtuoso Studio y el simulador Spectre X de Cadence. Combinaban automatización asistida por IA, un proceso de trabajo adaptado a la empresa y la ejecución de simulaciones en GPU NVIDIA H100. Ching San Wu, vicepresidente corporativo de MediaTek, destacó la presión de los plazos y la necesidad de preservar la precisión. [Descripción de la implantación](https://www.mediatek.com/tek-talk-blogs/mediatek-adopts-ai-driven-cadence-solutions-2nm-designs).

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/medidas.html", anim_shell="on") }}

El máximo de seis veces corresponde al rendimiento de la simulación con ese hardware. La productividad del 30 % se comunica para la adopción conjunta. Separar cuánto aporta cada pieza exigiría repetir el mismo diseño con y sin automatización, conservando el hardware, y después cambiar únicamente el hardware.

## La cuenta de las diez horas

Imaginemos un trabajo de diez horas consecutivas. Tres corresponden a simulación y siete a preparar casos, revisar resultados y corregir el circuito. Si la parte de simulación pasa de tres horas a media, la entrega completa baja a siete horas y media. Eso recorta un 25 % la duración. Con una cola de tareas idénticas y sin esperas, la capacidad por hora subiría un tercio.

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/horas.html", anim_shell="on") }}

La proximidad de ese tercio al 30 % comunicado por MediaTek es una coincidencia del ejemplo. La nota pública deja sin detallar cuánto ocupaba el simulador en el calendario original y cómo se contaba el trabajo terminado.

## El límite pasa al revisor

Supongamos que en un turno llegan doce resultados y el equipo puede revisar ocho. Quedan cuatro pendientes. Si la aceleración eleva las entregas a veinte y los revisores mantienen la capacidad, quedan doce. Un director de diseño podría preferir dedicar ese margen a probar condiciones extremas que antes se quedaban fuera.

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/cola.html", anim_shell="on") }}

La siguiente métrica que pediría sería el tiempo desde una modificación hasta que un ingeniero acepta o rechaza el diseño con la misma cobertura de pruebas. ¿Cuántas decisiones adicionales caben antes de la fecha de envío a fábrica?
