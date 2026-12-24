---
title: MediaTek · El chip que todavía espera una revisión
seo_title: MediaTek · El chip que todavía espera una revisión
description: MediaTek comunicó un 30 % más de productividad en diseños de dos nanómetros. Qué parte del trabajo cambia al acelerar la simulación con GPU.
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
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

Hay dos formas de terminar antes una tanda de pruebas. [La ficha de Spectre X](https://www.cadence.com/en_US/home/tools/custom-ic-analog-rf-design/circuit-simulation/spectre-x-simulator.html) pone el foco en simular circuitos grandes con la precisión requerida. Otro proveedor, [Synopsys, describe cómo detecta pruebas redundantes](https://www.synopsys.com/ai/ai-powered-eda/vso-ai.html) en la verificación digital. El primer planteamiento cambia los recursos o el tiempo necesarios para ejecutar una prueba. El segundo cambia cuáles llegan a ejecutarse. Son etapas distintas del diseño. El ejemplo de Synopsys ayuda a plantear la pregunta sobre cobertura sin atribuir esa herramienta a MediaTek.

Separaría en el presupuesto el precio de repetir una simulación y el de ampliar las condiciones estudiadas. Si una ejecución pasa de seis horas a una y el ingeniero utiliza la ventana para probar seis combinaciones de temperatura y tensión, el lanzamiento quizá conserve la misma fecha. El valor aparecería si una combinación adicional descubre a tiempo un caso que obliga a cambiar el diseño. Pediría el historial de esas decisiones junto al consumo de cómputo.

## La cuenta de las diez horas

Imaginemos un trabajo de diez horas consecutivas. Tres corresponden a simulación y siete a preparar casos, revisar resultados y corregir el circuito. Si la parte de simulación pasa de tres horas a media, la entrega completa baja a siete horas y media. Eso recorta un 25 % la duración. Con una cola de tareas idénticas y sin esperas, la capacidad por hora subiría un tercio.

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/horas.html", anim_shell="on") }}

La proximidad de ese tercio al 30 % comunicado por MediaTek es una coincidencia del ejemplo. La nota pública deja sin detallar cuánto ocupaba el simulador en el calendario original y cómo se contaba el trabajo terminado.

## El límite pasa al revisor

Supongamos que en un turno llegan doce resultados y el equipo puede revisar ocho. Quedan cuatro pendientes. Si la aceleración eleva las entregas a veinte y los revisores mantienen la capacidad, quedan doce. Un director de diseño podría preferir dedicar ese margen a probar condiciones extremas que antes se quedaban fuera.

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/cola.html", anim_shell="on") }}

La siguiente métrica que pediría sería el tiempo desde una modificación hasta que un ingeniero acepta o rechaza el diseño con la misma cobertura de pruebas. ¿Cuántas decisiones adicionales caben antes de la fecha de envío a fábrica?

## Cuando la simulación acaba mientras duerme el revisor

En la fábrica de [SK hynix](https://news.skhynix.com/en/sk-hynix-vp-seungyong-doh-awarded-bronze-tower-order-of-industrial-service-merit/) hay que coordinar el movimiento del material con las máquinas que lo reciben. En MediaTek el resultado viaja de una simulación a un ingeniero. Si ambas ejecuciones terminan de madrugada y la reunión de revisión empieza a las nueve, la versión rápida puede liberar GPU sin adelantar la decisión del equipo.

## Qué cuesta volver a lanzar una comprobación

Una simulación rápida abre la posibilidad de explorar más combinaciones. Compararía un proyecto que mantiene fija la cobertura con otro que dedica todo el tiempo disponible a buscar casos límite. El primero puede cancelar capacidad contratada. El segundo compra información sobre errores que de otro modo llegarían a una revisión posterior.

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/contraste-economico.html", anim_shell="on") }}

Con 260 bloques quedarían 36.000 dólares. Si ingeniería reinvierte cien en ampliar la cobertura, faltan 24.000 para pagar el entorno mediante ahorro directo. El informe de cierre tendría que explicar qué defectos adicionales se detectaron con esos cien bloques.

## La versión que recibe el equipo de diseño

Registraría la versión del diseño al lanzar y al revisar cada prueba. Un resultado válido para la revisión anterior puede haber quedado obsoleto antes de leerse. El responsable de verificación distinguiría carreras canceladas a tiempo, resultados útiles y aquellos que hubo que repetir porque cambió una dependencia.

## La entrega que fija el calendario

Para el siguiente diseño reservaría una semana con el mismo conjunto de pruebas y acceso garantizado a revisores. Si entonces aparece una ventaja de calendario que antes faltaba, compararía el coste de reorganizar guardias con el de contratar más cómputo.
