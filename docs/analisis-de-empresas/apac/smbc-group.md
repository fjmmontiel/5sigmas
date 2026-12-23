---
title: SMBC · La nota al pie que puede cambiar la respuesta del banco
seo_title: SMBC · La nota al pie que puede cambiar la respuesta del banco
description: SMBC muestra la página original junto a la respuesta de su IA. Qué puede comprobar una sucursal entre 1,3 millones de archivos.
lang: es
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- El banco japonés SMBC muestra la página original junto a la respuesta.
- El equipo diseñó un sistema con 2.000 máquinas virtuales en paralelo.
- En sus pruebas el equipo detectó respuestas inventadas en torno al 10 %.
video: smbc-group-video.mp4
video_poster: smbc-group-video.jpg
video_title: SMBC · La nota al pie que puede cambiar la respuesta del banco
video_summary: SMBC muestra la página original junto a la respuesta de su IA. Qué puede comprobar una sucursal entre 1,3 millones de archivos.
video_duration: PT54S
video_captions: smbc-group-video-visual-text.vtt
video_transcript: smbc-group-video-transcript.html
video_chapters:
- name: Una nota al pie
  start: 0
  end: 18
- name: Un archivo de otra escala
  start: 18
  end: 36
- name: Lo que ve la sucursal
  start: 36
  end: 54
---

# SMBC · La nota al pie que puede cambiar la respuesta del banco

**Corte de investigación · 22 de diciembre de 2026**

Una tabla dice diez días. Al pie, una línea excluye las solicitudes recibidas después de cierta hora. El asistente de IA devuelve el plazo y omite la excepción. La persona de la sucursal tiene dos formas de comprobarlo. Puede abrir el enlace a un manual de doscientas páginas o mirar la imagen de la tabla junto a la respuesta.

El plazo es ficticio. La segunda manera de comprobarlo es una decisión de diseño de Sumitomo Mitsui Banking Corporation. En [marzo de 2026](https://www.smfg.co.jp/english/dx_link/article/0226.html), Yuki Seto explicó que algunos usuarios pasaban por alto los enlaces de referencia. El equipo decidió mostrar imágenes de las páginas originales dentro de SMBC-GAI.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/nota.html", anim_shell="on") }}

## Las cuentas detrás de la consulta

Sumitomo Mitsui Financial Group reúne actividad bancaria y otros servicios financieros. Su [resumen de diez ejercicios](https://www.smfg.co.jp/english/investor/library/annual/fy2025e_f01_pdf/fy2025e_f01_00.pdf#page=93) cifra el margen bruto consolidado en 4,84 billones de yenes en el ejercicio cerrado en marzo de 2026, frente a los 4,13 billones anteriores. Dentro de ese margen, los ingresos netos por intereses pasaron de 2,34 a 2,72 billones.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/margen.html", anim_shell="on") }}

El grupo explica en su [revisión financiera](https://www.smfg.co.jp/english/investor/library/annual/fy2025e_f01_pdf/fy2025e_f01_00.pdf#page=95) la influencia de los saldos y del aumento de los tipos de interés. Para valorar el asistente empezaría por una cifra que depende directamente del trabajo en la oficina. ¿Cuántas consultas resuelve una sucursal sin enviar la pregunta a los servicios centrales?

## Preparar el archivo antes de preguntar

Según la [entrevista con el equipo técnico](https://www.smfg.co.jp/english/dx_link/article/0226.html), el banco restringió la colección común a documentos accesibles para toda la plantilla. Incluso con ese límite reunió unos 1,3 millones de archivos entre normas, manuales y comunicaciones internas. Para documentos de uso departamental estableció permisos separados.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/archivo.html", anim_shell="on") }}

El equipo convirtió presentaciones, documentos de texto y otros formatos en PDF e imágenes. Diseñó el procesamiento para ejecutar 2.000 máquinas virtuales en paralelo y terminar en un máximo de 48 horas. Ese plazo se refiere a preparar la colección. Al consultar el sistema, el empleado pide una respuesta sobre unos pocos fragmentos relevantes.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/ritmo.html", anim_shell="on") }}

## Qué significa aquel 10 %

En las [pruebas descritas en marzo](https://www.smfg.co.jp/english/dx_link/article/0226.html), el equipo encontró respuestas inventadas en torno al 10 % de los casos y observó que la frecuencia aumentaba con la complejidad. Ese dato pertenece a las pruebas internas de entonces. Extrapolarlo al millón largo de archivos daría una cifra engañosa porque una consulta puede utilizar varias páginas y un documento puede intervenir en muchas respuestas.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/ensayo.html", anim_shell="on") }}

Para probar la decisión de Seto repartiría consultas con excepciones conocidas entre dos grupos. Uno vería el enlace al manual y el otro la página junto al texto. Mediría el tiempo hasta dar la respuesta correcta y cuántas excepciones pasan inadvertidas. La imagen se gana el espacio en pantalla si ayuda a detectar precisamente la línea que cambia el resultado.
