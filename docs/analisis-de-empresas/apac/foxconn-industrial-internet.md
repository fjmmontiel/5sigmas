---
title: Foxconn Industrial Internet · ¿Defecto o reflejo?
seo_title: Foxconn Industrial Internet · ¿Defecto o reflejo?
description: FII describe la inspección óptica con AION. Calculamos cómo influyen los falsos avisos y los defectos omitidos en el coste de revisar una placa.
lang: es
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Foxconn Industrial Internet describe su plataforma de IA AION.
- Entre sus usos figura la inspección óptica automática.
- En el ejemplo, solo una de cada seis piezas enviadas a revisión tiene un defecto.
video: foxconn-industrial-internet-video.mp4
video_poster: foxconn-industrial-internet-video.jpg
video_title: Foxconn Industrial Internet · ¿Defecto o reflejo?
video_summary: FII describe la inspección óptica con AION. Calculamos cómo influyen los falsos avisos y los defectos omitidos en el coste de revisar una placa.
video_duration: PT54S
video_captions: foxconn-industrial-internet-video-visual-text.vtt
video_transcript: foxconn-industrial-internet-video-transcript.html
video_chapters:
- name: El brillo de una soldadura
  start: 0
  end: 18
- name: Entrenar la inspección
  start: 18
  end: 36
- name: La cola de revisión
  start: 36
  end: 54
---

# Foxconn Industrial Internet · ¿Defecto o reflejo?

En una fotografía de una placa electrónica aparece un punto brillante sobre una soldadura. Al cambiar la luz de sitio también se mueve el punto. La pieza es la misma. Si para entrenar un detector se fotografiaron todas las placas rechazadas bajo una lámpara y las buenas bajo otra, el sistema podría aprender qué lámpara se usó.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/luz.html", anim_shell="on") }}

Ese fallo hipotético explica por qué me interesa cómo Foxconn Industrial Internet (FII) organiza los datos de inspección. Una cámara puede captar miles de imágenes por turno. Conseguir que cada una tenga un dictamen fiable y que los ejemplos representen la siguiente línea de producción es un trabajo distinto.

## Qué ofrece AION y qué ha medido la fábrica

En la [presentación de AION](https://panel.fii-foxconn.com/m/xwzx/226.html), FII describe una plataforma de servicios de IA con herramientas de desarrollo de bajo código, monitorización y opciones de despliegue sobre servidores y servicios de nube. Entre los campos de aplicación identifica la inspección óptica automática. En su [informe de sostenibilidad de 2025, página 74](https://panel.fii-foxconn.com/static/upload/2026/06/30/202606302260.pdf#page=74), sitúa este tipo de inspección entre las formas de reducir fallos de detección y estabilizar el control visual.

Una planta podría usar la plataforma para preparar conjuntos de imágenes, entrenar versiones y distribuir un modelo aprobado. Para acreditar el resultado en una línea pediría la versión desplegada, la fecha, los productos cubiertos y los defectos encontrados después en otras estaciones. Las dos publicaciones no dan esa cadena de pruebas para la soldadura del ejemplo.

## El negocio de fabricar y el de inspeccionar

[FII declaró en 2025](https://panel.fii-foxconn.com/static/upload/2026/06/30/202606302260.pdf#page=6) ingresos de 902.887 millones de yuanes y activos totales de 456.224 millones. El primer importe acumula ventas de un ejercicio y el segundo mide recursos en una fecha. Ninguno permite calcular el margen que aporta una cámara o la inversión dedicada a AION. Es importante conservar el perímetro de FII al leer las cifras de otras empresas del grupo Foxconn.

La [página 72 del informe](https://panel.fii-foxconn.com/static/upload/2026/06/30/202606302260.pdf#page=72) recoge 11.151 millones de yuanes en I+D durante el ejercicio y un acumulado de 21.780 millones en el programa que arrancó en 2024. El compromiso supera 50.000 millones en cinco años. La empresa expone estas cantidades al hablar de tecnología limpia y productos sostenibles. Sería incorrecto registrarlas como gasto exclusivo en IA o sumar el ejercicio al acumulado.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/presupuesto.html", anim_shell="on") }}

## La prueba que reservaría para el final

Si una placa pasa cuatro veces bajo la cámara, una partición aleatoria de fotografías puede dejar tres tomas en el entrenamiento y la cuarta en la evaluación. El detector ya habrá visto la geometría, los arañazos y el color del mismo objeto. Para empezar, mantendría juntas todas las tomas de cada número de serie.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/linea.html", anim_shell="on") }}

Después reservaría una línea completa con su propia iluminación y un lote de otro proveedor. Haría que dos inspectores clasificaran por separado una muestra y guardaría sus desacuerdos. Una zona que ninguno puede resolver con la foto debe pasar a otra prueba, como una comprobación eléctrica cuando corresponda. Etiquetarla a la fuerza convertiría una limitación del instrumento en un error de entrenamiento.

## La paradoja de una línea con pocos defectos

Supongamos que en un turno salen mil piezas y diez tienen defectos. El sistema detecta nueve y deja escapar una. Entre las 990 buenas señala 45 por error. Encuentra el 90 % de las defectuosas y, al mismo tiempo, solo una de cada seis piezas que envía a revisión tiene un defecto. Los dos porcentajes describen el mismo turno.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/cola.html", anim_shell="on") }}

Con dos minutos por revisión se acumulan 108 minutos de trabajo. Una regla más selectiva que detectase ocho defectos y señalase doce piezas buenas dejaría cuarenta minutos de revisión. Ahorraría 68 minutos a cambio de un defecto adicional sin detectar. Son números ilustrativos para elegir el umbral que separa aceptar de revisar.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/umbral.html", anim_shell="on") }}

Valoremos el minuto de revisión en un yuan. Si el defecto extra se descubre en la siguiente estación y cuesta veinte yuanes corregirlo, el saldo mejora en 48. Si llega al cliente y provoca un coste de 500 yuanes, empeora en 432. Lo que cambia entre las dos cuentas es dónde sale a la luz la pieza problemática.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/coste.html", anim_shell="on") }}

Separaría los defectos críticos de las marcas estéticas antes de hacer esa cuenta. Una regla que ahorra minutos al aceptar riesgos incompatibles con la especificación del producto debe quedar fuera de la comparación económica. También seguiría una muestra de piezas aprobadas hasta la prueba final para conocer los fallos que el detector nunca envió a la cola.

La decisión de extender AION a otra línea dependería de repetir el resultado al cambiar la cámara, el lote y el turno. Si al mover una lámpara se dispara la cola, dedicaría el primer presupuesto a estabilizar la iluminación y etiquetar otra muestra. Comprar más capacidad de cálculo dejaría intacto el origen de la confusión.
