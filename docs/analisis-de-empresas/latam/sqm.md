---
title: SQM · La cola de camiones que desaparece de la báscula
seo_title: SQM · La cola de camiones que desaparece de la báscula
description: SQM y Migtra llevaron las previsiones de llegada a la zona de descarga. Cuatro camiones muestran cómo distinguir el tiempo que se gana de la cola que se desplaza.
lang: es
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- En 2022 SQM presentó ArmonIA, un asistente de voz para supervisores de transporte.
- El personal podía preguntar qué carga venía en camino y a qué hora llegaría.
- En el ejemplo, la espera baja una hora y el último camión sale a la misma hora.
video: sqm-video.mp4
video_poster: sqm-video.jpg
video_title: SQM · La cola de camiones que desaparece de la báscula
video_summary: SQM y Migtra llevaron las previsiones de llegada a la zona de descarga. Cuatro camiones muestran cómo distinguir el tiempo que se gana de la cola que se desplaza.
video_duration: PT54S
video_captions: sqm-video-visual-text.vtt
video_transcript: sqm-video-transcript.html
video_chapters:
- name: En la zona de descarga
  start: 0
  end: 18
- name: Cuatro camiones
  start: 18
  end: 36
- name: El turno completo
  start: 36
  end: 54
---

# SQM · La cola de camiones que desaparece de la báscula

Cuatro camiones salen de la zona de descarga a las ocho y diez, ocho y veinte, ocho y media y ocho y cuarenta. Mirando solo las salidas es imposible saber si los conductores han perdido una hora entre los cuatro o han entrado directamente a descargar. Para averiguarlo necesitamos también la hora de llegada.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/turno.html", anim_shell="on") }}

La minera chilena SQM describió en [enero de 2022 su colaboración con Migtra](https://www.sqm.com/centro-de-prensa/noticias/startup-chilena-y-sqm-lanzan-el-primer-asistente-virtual-de-voz-para-la-logistica-minera/) para llevar esa información al personal de campo. ArmonIA permitía a un supervisor preguntar por voz cuántos vehículos con una carga determinada se dirigían a Coya Sur, a qué distancia estaban y cuándo se esperaba el siguiente. Antes podía tener que volver a la oficina o llamar a un compañero.

## Dos problemas detrás de la voz

El primer trabajo consiste en entender la consulta. Contar todos los vehículos que van a Coya Sur dará una respuesta equivocada si el supervisor solo quiere los que transportan silvinita. El segundo consiste en predecir la llegada. La aplicación puede entender la pregunta perfectamente y equivocarse porque la última posición registrada tiene media hora.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/carga.html", anim_shell="on") }}

El anuncio preveía 28 supervisores iniciales y situaba la iniciativa en una operación con 400 camiones y 1.400 movimientos diarios de carga y descarga en cinco instalaciones. La ampliación a conductores era una posibilidad futura. Esas cifras describen el entorno del lanzamiento. Haría falta un registro reciente de consultas para saber cuánto se utiliza hoy.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/flota.html", anim_shell="on") }}

## Una hora de espera y cero minutos de producción

Volvamos a los cuatro camiones. Si todos llegan a las ocho, esperan cero, diez, veinte y treinta minutos hasta empezar a descargar. Si llegan con diez minutos de separación, el puesto sigue trabajando sin descanso durante los mismos cuarenta minutos. Se elimina una hora de espera acumulada aunque salen las mismas toneladas.

El resultado económico depende del origen. Si el conductor espera en la mina hasta que le toca salir, la cola ha cambiado de domicilio. Si el vehículo aprovecha el intervalo para completar otra tarea, puede quedar capacidad disponible para evitar una contratación externa. Lo comprobaría con tiempos de ciclo completos, desde que termina una descarga hasta que termina la siguiente.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/origen.html", anim_shell="on") }}

## Lo que explica el precio del litio

En su [memoria de 2025](https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2026/04/06/23-47-58/Memoria%20SQM%20S.A.%202025_%20VF.pdf#page=114), SQM registró ventas de litio y derivados por 257.900 toneladas equivalentes de carbonato de litio frente a 208.800 en 2024. Los ingresos de esa línea pasaron de 2.241 a 2.288 millones de dólares. El volumen creció mucho más que la facturación. En los [resultados del cuarto trimestre](https://ir.sqm.com/static-files/69d006b6-964e-4754-b05d-cc50831e38fd#page=2) la dirección destacó además el peso del yodo en el margen bruto.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/litio.html", anim_shell="on") }}

Ninguna de esas variaciones identifica el efecto de una consulta de voz. Buscaría dos turnos con la misma mezcla de carga, distancia y capacidad de descarga. Mediría el error de la hora prevista, los minutos de espera en ambos extremos y el coste por tonelada entregada. Si mejora la previsión pero el coste sigue igual, la siguiente pregunta es qué decisión pudo cambiar el supervisor al recibir el aviso.
