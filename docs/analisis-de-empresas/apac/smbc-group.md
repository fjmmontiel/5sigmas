---
title: SMBC · La nota al pie que puede cambiar la respuesta del banco
seo_title: SMBC · La nota al pie que puede cambiar la respuesta del banco
description: SMBC muestra la página original junto a la respuesta de su IA. Qué puede comprobar una sucursal entre 1,3 millones de archivos.
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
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

## Qué se estrenó en octubre de 2025

El [comunicado de SMBC del 6 de octubre](https://www2.smbc.co.jp/news/pdf/j20251006_01.pdf#page=1) sitúa el lanzamiento inicial de SMBC-GAI en julio de 2023. El cambio posterior incorpora búsqueda sobre unos 1,3 millones de archivos, entre ellos manuales, circulares y normas internas. El primer colectivo anunciado era la plantilla del banco. La extensión a otras sociedades del grupo figuraba como posibilidad. Para medir adopción utilizaría el censo que tenía acceso durante cada periodo.

Ese calendario permite separar dos inversiones. La primera financia una herramienta general de redacción. La segunda organiza documentos y recupera pasajes concretos antes de responder. Para atribuir una mejora a la recuperación mantendría fijo el modelo de redacción y cambiaría únicamente el método de encontrar las páginas. Un tercer grupo recibiría las páginas ordenadas sin resumen, para saber cuánto trabajo hace ya un buscador mejor.

En el contrato de soporte pediría dos plazos distintos. Uno va desde publicar una circular hasta que aparece en el buscador. El otro empieza al retirar la circular y termina cuando deja de aparecer como vigente. Un sistema puede cumplir el primero mientras sigue ofreciendo una versión antigua justo al lado de la nueva.

## Preparar el archivo antes de preguntar

Según la [entrevista con el equipo técnico](https://www.smfg.co.jp/english/dx_link/article/0226.html), el banco restringió la colección común a documentos accesibles para toda la plantilla. Incluso con ese límite reunió unos 1,3 millones de archivos entre normas, manuales y comunicaciones internas. Para documentos de uso departamental estableció permisos separados.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/archivo.html", anim_shell="on") }}

El equipo convirtió presentaciones, documentos de texto y otros formatos en PDF e imágenes. Diseñó el procesamiento para ejecutar 2.000 máquinas virtuales en paralelo y terminar en un máximo de 48 horas. Ese plazo se refiere a preparar la colección. Al consultar el sistema, el empleado pide una respuesta sobre unos pocos fragmentos relevantes.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/ritmo.html", anim_shell="on") }}

La historia del proyecto permite definir una comparación más exigente. En abril de 2023 [el grupo anunció una prueba de SMBC-GPT](https://www.smbc.co.jp/news/pdf/j20230411_01.pdf#page=1) en un entorno dedicado de Microsoft Azure. La búsqueda posterior en información interna plantea una pregunta económica adicional. ¿Cuánto vale que la referencia aparezca al lado de la respuesta cuando el empleado ya dispone de ayuda para redactarla?

Propondría una prueba con manuales de formación y dos grupos de empleados. Ambos recibirían el mismo borrador. Uno tendría que buscar la página en el índice y el otro abriría directamente la referencia sugerida. Introduciría una respuesta que cita el documento correcto pero omite una excepción. Si el segundo grupo tarda menos y detecta menos excepciones, cambiaría la vista previa para que muestre la nota completa antes de extenderla.

## Qué significa aquel 10 %

En las [pruebas descritas en marzo](https://www.smfg.co.jp/english/dx_link/article/0226.html), el equipo encontró respuestas inventadas en torno al 10 % de los casos y observó que la frecuencia aumentaba con la complejidad. Ese dato pertenece a las pruebas internas de entonces. Extrapolarlo al millón largo de archivos daría una cifra engañosa porque una consulta puede utilizar varias páginas y un documento puede intervenir en muchas respuestas.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/ensayo.html", anim_shell="on") }}

Para probar la decisión de Seto repartiría consultas con excepciones conocidas entre dos grupos. Uno vería el enlace al manual y el otro la página junto al texto. Mediría el tiempo hasta dar la respuesta correcta y cuántas excepciones pasan inadvertidas. La imagen se gana el espacio en pantalla si ayuda a detectar precisamente la línea que cambia el resultado.

## La cláusula vigente el día del contrato

El seguimiento de obligaciones ambientales en [AXIA Energia](https://axia.com.br/w/axia-energia-investe-r-1-8-milh%C3%A3o-em-ia-generativa-para-gerenciar-mais-de-4-mil-condicionantes-ambientais-1) muestra por qué la fecha de consulta puede ser insuficiente. Una sucursal que explica hoy un cargo antiguo necesita conocer las condiciones de entonces. Un buscador que prioriza siempre la última versión podría mostrar una página auténtica, acompañarla de una cita exacta y aun así responder mal.

## Lo que vale fechar cada documento

Compararía dos mejoras sobre el mismo archivo. La primera aumenta la capacidad para leer más páginas a la vez. La segunda conserva la fecha de vigencia de cada versión y el producto al que se aplica. Mediría cuántas consultas dejan de necesitar una investigación del archivo histórico después de cada cambio.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/contraste-economico.html", anim_shell="on") }}

Con mil investigaciones evitadas quedan 700.000 yenes. Si revisar la vigencia de las nuevas circulares absorbe 250 horas a 3.000 yenes, la administración supera el margen en 50.000. Pediría al equipo que publica la circular que incluya esos campos una sola vez en origen.

## La nota que está en la página siguiente

Prepararía consultas sobre excepciones cuya definición empieza al pie de una página y termina en la siguiente. El dueño del producto marcaría el conjunto mínimo de páginas para justificar la decisión. Una respuesta contaría como completa cuando otro empleado pudiera reconstruir la excepción leyendo las páginas ofrecidas.

## El coste de pedir una aclaración

Cuando falte la fecha, probaría una pregunta breve antes de abrir el archivo. Contaría las respuestas correctas que esa pregunta rescata y las consultas que se abandonan. En las segundas comprobaría si el usuario volvió al teléfono y tuvo que explicar todo de nuevo.
