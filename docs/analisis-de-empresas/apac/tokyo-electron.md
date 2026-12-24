---
title: Tokyo Electron · Cuándo detener una cámara para limpiarla
seo_title: Tokyo Electron · Cuándo detener una cámara para limpiarla
description: Tokyo Electron usa IA para estudiar los intervalos entre limpiezas. ¿Cuándo compensa mantener una cámara en marcha dos horas más?
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Tokyo Electron estudia el intervalo entre limpiezas de cámaras con IA.
- Con NVIDIA trabaja también en simular el mantenimiento robótico.
- Las obleas que pasan la inspección permiten valorar si compensa aplazar la limpieza.
video: tokyo-electron-video.mp4
video_poster: tokyo-electron-video.jpg
video_title: Tokyo Electron · Cuándo detener una cámara para limpiarla
video_summary: Tokyo Electron usa IA para estudiar los intervalos entre limpiezas. ¿Cuándo compensa mantener una cámara en marcha dos horas más?
video_duration: PT54S
video_captions: tokyo-electron-video-visual-text.vtt
video_transcript: tokyo-electron-video-transcript.html
video_chapters:
- name: Una cámara de proceso
  start: 0
  end: 18
- name: Ensayar antes de intervenir
  start: 18
  end: 36
- name: La cuenta de las obleas
  start: 36
  end: 54
---

# Tokyo Electron · Cuándo detener una cámara para limpiarla

Una hora adicional de producción puede destruir valor si las obleas que salen de la cámara no superan la inspección. Para decidir cuándo limpiar, el encargado de una línea de semiconductores necesita estimar dos pérdidas. Una parada programada consume tiempo de máquina. Retrasarla expone a los lotes siguientes a un posible deterioro del proceso.

[Tokyo Electron describe en Epsira](https://www.tel.com/news/topics/2026/20260716_001.html) tres usos relacionados. Analiza con IA cuánto puede alargarse el tiempo medio entre limpiezas húmedas, desarrolla mantenimiento robótico y aplica IA al diagnóstico de averías. Los tres pueden mejorar la disponibilidad por vías distintas. Una máquina que se para menos veces podría tardar más en recuperarse cada vez que se detiene.

{{ include_html("snippets/analisis-de-empresas/apac/tokyo-electron/paradas.html", anim_shell="on") }}

## La magnitud del presupuesto y el destino del dinero

Tokyo Electron vende equipos para fabricar semiconductores. Sus [cuentas consolidadas a marzo de 2026](https://www.tel.com/ir/stocks/asm/si16i000000000f7-att/63_01e.pdf#page=63) registran ventas de 2.443.533 millones de yenes y 277.866 millones de gasto en investigación y desarrollo. En el ejercicio anterior fueron 2.431.568 y 250.017 millones. Así, por cada cien yenes vendidos, el grupo pasó de dedicar unos 10,3 a unos 11,4 a I+D.

{{ include_html("snippets/analisis-de-empresas/apac/tokyo-electron/escala.html", anim_shell="on") }}

La [presentación del 30 de abril, página 19](https://www.tel.com/ir/library/report/pjuomj00000000tf-att/fy26q4presentations-e.pdf#page=19), sitúa la inversión de capital del ejercicio en 216.000 millones de yenes. Para el ejercicio que termina en marzo de 2027, la empresa estimaba entonces 190.000 millones de inversión de capital y 330.000 millones de gasto en I+D. En esa misma lámina aparecen edificios de desarrollo, producción y logística. El presupuesto abarca tecnologías y activos muy distintos.

{{ include_html("snippets/analisis-de-empresas/apac/tokyo-electron/plan.html", anim_shell="on") }}

**Cuánto corresponde a IA.** Las partidas anteriores no identifican un importe para Epsira o para la colaboración con NVIDIA. Sumar el gasto de investigación y la compra de activos y etiquetar el resultado como inversión en IA convertiría dos categorías contables del grupo en el presupuesto imaginario de un proyecto. Para aislarlo pediría el coste de desarrollo asignado, los equipos dedicados y el criterio de reparto de los recursos compartidos.

## El negocio que sigue a la venta de la máquina

La [guía del inversor de Tokyo Electron](https://www.tel.com/ir/library/investors-guide/hq95qj0000000734-att/InvestorsGuide_E20261109_rev02.pdf#page=122) sitúa las ventas de Field Solutions en 626.000 millones de yenes en el ejercicio 2026. La división combina piezas y servicios con maquinaria usada y modificaciones. En conjunto equivale a aproximadamente una cuarta parte de las ventas consolidadas. Hay una base comercial a la que ofrecer diagnóstico remoto incluso cuando el cliente aplaza la construcción de otra fábrica.

{{ include_html("snippets/analisis-de-empresas/apac/tokyo-electron/contraste-economico.html", anim_shell="on") }}

El crecimiento entre 2025 y 2026 fue de 46.800 millones en piezas y servicios y de 40.900 millones en la segunda categoría. Una explicación basada exclusivamente en software olvidaría casi la mitad del incremento y atribuiría a la IA todas las reparaciones convencionales. Para valorar el servicio pediría cuántas cámaras contrataron supervisión adicional, cuál fue la cuota por cámara y qué piezas dejaron de venderse al espaciar las intervenciones.

## Qué factura ya el técnico

La [oferta de ingeniería de TEL](https://www.tel.com/product/service/engineering-services/) ya contempla mantenimiento periódico por técnicos del proveedor y análisis remoto de datos de sensores. Si un cliente cambia de plan al instalar Epsira, conviene identificar qué prestaciones ya pagaba. El ingreso incremental viene de la diferencia entre ambos contratos, descontando el coste de atender las nuevas alertas.

## El primer reloj mide el intervalo

Supongamos una ventana de 500 horas de máquina, con cuatro limpiezas de dos horas y cuatro horas adicionales de averías. Quedan 488 horas para procesar obleas. Si el análisis permite prescindir de una limpieza sin modificar el resto, se recuperan dos horas. Una incidencia adicional de tres horas bastaría para terminar por debajo de la base.

{{ include_html("snippets/analisis-de-empresas/apac/tokyo-electron/tiempo.html", anim_shell="on") }}

Son hipótesis de 5Sigmas. Para tomar la decisión real compararía cámaras con recetas, carga y antigüedad semejantes. Un cambio a una receta menos exigente podría explicar por sí solo un intervalo mayor. Usaría como referencia el programa de limpieza vigente y registraría también los casos en que el operario decidió adelantar una intervención recomendada para más tarde.

El último lote antes de limpiar aporta información especial. Si aumenta el reproceso cerca del final del intervalo, una media mensual puede esconder el coste. Ordenaría los lotes por horas desde la última limpieza y seguiría cada uno hasta la inspección que determina su aceptación. El identificador de cámara debe acompañarlos incluso después de pasar por otra herramienta.

## La oblea que se queda esperando

Una hora recuperada en una cámara puede valer muy poco si las obleas esperan después ante una estación de metrología saturada. Examinaría las colas antes y después del equipo en intervalos de quince minutos. Al liberar una hora, ¿aumentan las salidas aceptadas de la línea o crece el inventario que aguarda inspección?

Supongamos que caben 40 obleas adicionales y que cada una aporta 100 dólares si llega a expedición. El techo inmediato sería de 4.000 dólares. Si la planta solo consigue medir y expedir doce antes del cierre comercial, el margen adelantado es de 1.200. Para las otras 28 distinguiría el valor financiero de cobrar antes del margen de una venta que se habría perdido por completo.

## El segundo reloj empieza cuando se abre el equipo

El [anuncio de julio de 2026 publicado por Tokyo Electron](https://www.tel.com/news/topics/2026/20260716_001.html) describe el uso de NVIDIA Isaac y bibliotecas de Omniverse para llevar diseños a gemelos digitales. La empresa señala que los robots deben trabajar con configuraciones distintas. Ensayar una trayectoria sobre un diseño actualizado permite buscar interferencias antes de reservar una máquina de producción.

{{ include_html("snippets/analisis-de-empresas/apac/tokyo-electron/trayecto.html", anim_shell="on") }}

En el esquema, mover un soporte deja una pieza en medio del recorrido. La primera pregunta del técnico sería si el número de revisión de la maqueta coincide con el de la máquina que va a abrir. Una simulación perfecta de la revisión anterior puede aprobar un movimiento imposible en la actual. Por eso conservaría la revisión, el resultado del ensayo y la validación física como tres registros separados.

El tiempo relevante incluye preparar la herramienta, intervenir, comprobar y volver a procesar un lote aceptable. Si el robot tarda veinte minutos menos en sustituir una pieza pero la recalibración consume media hora adicional, el equipo ha perdido diez minutos. Es otra cuenta hipotética. La colaboración anunciada no publica una comparación de ese ciclo completo.

## Cómo repartir el riesgo de una limpieza aplazada

Para evaluar una propuesta de pago por disponibilidad, fijaría por adelantado qué reloj se detiene si la fábrica espera una pieza, si el técnico trabaja en otra línea o si calidad retiene el lote. Un contrato que termina de contar al cerrar la puerta de la cámara induce a acelerar la intervención aunque falte la prueba de aceptación.

Dejaría la autorización para variar el intervalo en manos del responsable de proceso de la fábrica. TEL aportaría el historial de señales, la versión del diagnóstico y la recomendación emitida en ese momento. Calidad conservaría las mediciones de las obleas siguientes, incluso si pertenecen al turno de noche. Si la supuesta ganancia desaparece al incluir los lotes retenidos, renegociaría la forma de remunerar el servicio.

## La última palabra la tiene la inspección

Con cincuenta obleas por hora y demanda suficiente, recuperar dos horas permitiría procesar cien obleas adicionales. Supongamos que en toda la ventana aparecen sesenta rechazos más que antes. La mejora se reduce a cuarenta obleas aceptadas. Con ciento veinte rechazos adicionales, se pierden veinte. Esta comparación cuenta obleas completas y simplifica el rendimiento de los chips dentro de cada una.

{{ include_html("snippets/analisis-de-empresas/apac/tokyo-electron/obleas.html", anim_shell="on") }}

Una fábrica comprobaría además si el paso siguiente puede absorber ese volumen. Si ya hay cola para la inspección, una mayor disponibilidad de la cámara puede aumentar el trabajo en curso sin adelantar una entrega. Y si las obleas alojan productos con valores distintos, el resultado económico dependerá de qué lotes se perdieron.

Autorizaría intervalos mayores por configuración y receta después de observar varios ciclos completos y comparables. Los acortaría de nuevo si la mejora desaparece al contar el reproceso, las intervenciones manuales y los lotes retenidos. El proveedor puede demostrar que una operación robótica se acelera. El cliente tiene que comprobar cuánto antes puede despachar producto conforme.
