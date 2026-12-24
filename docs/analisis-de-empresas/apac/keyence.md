---
title: Keyence · Quién prepara el informe cuando falta su autor
seo_title: Keyence · Quién prepara el informe cuando falta su autor
description: Cómo usa Phillips Tube Group el software de Keyence para programar tareas y qué errores pueden sobrevivir a un cierre automático.
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- RK de Keyence permitió al fabricante de tubos programar tareas mensuales.
- Keyence también ofrece IA para proponer una primera versión del proceso.
- El testimonio del cliente no mide cuánto tiempo ahorra esa función.
video: keyence-video.mp4
video_poster: keyence-video.jpg
video_title: Keyence · Quién prepara el informe cuando falta su autor
video_summary: Cómo usa Phillips Tube Group el software de Keyence para programar tareas y qué errores pueden sobrevivir a un cierre automático.
video_duration: PT54S
video_captions: keyence-video-visual-text.vtt
video_transcript: keyence-video-transcript.html
video_chapters:
- name: El cierre de mes
  start: 0
  end: 18
- name: Quién prepara las reglas
  start: 18
  end: 36
- name: Una prueba de cierre
  start: 36
  end: 54
---

# Keyence · Quién prepara el informe cuando falta su autor

Una tarea que se hace el primer día de cada mes tiene una peculiaridad para quien intenta automatizarla. En un año solo hay doce oportunidades de observarla en condiciones reales. Y el día en que falta la persona que sabe hacerla puede ser justamente el día en que cambia el formato del fichero.

En [una entrevista publicada por Keyence](https://www.keyence.com/ss/products/software/rk/resources/case-studies/phillipstube.jsp), Marty Beyer y Paden Baumer, responsables de informática en Phillips Tube Group, cuentan cómo este fabricante estadounidense de tubos de acero programó trabajos periódicos con el software RK. Algunas tareas debían hacerse el primer día y otras durante la primera semana. Trasladar el calendario y los pasos a un programa redujo la dependencia de empleados concretos, según el cliente.

{{ include_html("snippets/analisis-de-empresas/apac/keyence/calendario.html", anim_shell="on") }}

La diferencia entre esas fechas importa. Para una tarea con una semana de margen puede bastar con avisar de un fallo al volver a la oficina. Si del informe depende la primera expedición del mes, interesa saber quién puede reconstruir el resultado antes de que salga el camión. Ese sería mi punto de partida para evaluar RK.

## La cuenta del proveedor y la del comprador

En el [ejercicio cerrado el 20 de marzo de 2026](https://www.keyence.co.jp/pdf/AnnualReport_2026_en.pdf), Keyence declaró ventas consolidadas de 1.169.289 millones de yenes y un resultado operativo de 595.759 millones. Un año antes eran 1.059.145 y 549.775 millones. Al dividir el resultado operativo entre las ventas, el margen baja del 51,9 % al 51,0 % aunque ambas partidas crecen.

{{ include_html("snippets/analisis-de-empresas/apac/keyence/escala.html", anim_shell="on") }}

Esas cuentas abarcan el negocio de Keyence. De ellas no se puede deducir cuánto invirtió en la IA de RK ni cuánto ganó con esa licencia. Para el cliente, una parte del valor reside en cómo compra y mantiene el producto. Phillips destaca la licencia flotante, que permite compartir el acceso entre equipos, y la asistencia de una persona de Keyence para desarrollar automatizaciones y resolver problemas.

Compartir acceso tiene una consecuencia práctica. Antes de calcular el coste por departamento pediría las horas de uso. Si todas las áreas necesitan ejecutar sus tareas en la misma ventana del cierre, el dato decisivo es cuántos procesos pueden coincidir con la licencia contratada. Un recuento de usuarios oculta esa concentración.

## Dos formas de vender la misma mañana

En [Tokai Kikai](https://www.keyence.com/ss/products/software/rk/resources/case-studies/tokaikikai.jsp), los responsables entrevistados por Keyence cuentan que automatizaron 23 procesos en un año. Con una licencia de creación, procuraban ejecutar las tareas a primera hora para dejar libre el puesto a quienes desarrollaban los siguientes flujos. El recurso escaso era el intervalo en que coincidían un fichero ya cerrado y una persona disponible para corregirlo.

[OSG describe otro reparto](https://www.keyence.com/ss/products/software/rk/resources/case-studies/osg-corporation.jsp). Mantiene una licencia de creación y otra de ejecución, con tareas que programan los propios departamentos en ordenadores dedicados. Es una pista sobre cómo puede crecer Keyence dentro de un cliente. Una segunda licencia adquiere valor cuando mantener el catálogo de automatizaciones y cumplir el horario de operaciones empiezan a competir por el mismo puesto.

Ambos testimonios proceden del proveedor. Para calcular la probabilidad de que otro comprador siga ese camino pediría el número de clientes que renovaron después de su primer cierre anual, cuántos añadieron capacidad y cuántos volvieron a la hoja de cálculo. Los casos publicados dejan fuera el denominador de esa tasa.

## Qué parte del trabajo hace la IA

La [descripción de RK](https://www.keyence.com/ss/products/software/rk/platform/) distingue la grabación de pasos de la generación de un borrador mediante una instrucción escrita. Keyence también ofrece asistencia para localizar pasos frágiles y diagnosticar errores. En sus [preguntas frecuentes](https://www.keyence.com/ss/products/software/rk/faq/) describe la automatización robótica de procesos como software que ejecuta tareas basadas en reglas, por ejemplo copiar datos de una aplicación a otra.

Programar la ejecución, generar las reglas y revisar el resultado son tres trabajos distintos. El testimonio de Phillips acredita el primero y explica cómo el equipo recibió apoyo. No detalla qué procesos se crearon mediante instrucciones en lenguaje natural ni cuántas horas se ahorraron gracias a esa función.

**Un ejemplo de expediciones.** Un técnico pide sumar los tubos despachados este mes. La hoja del almacén contiene dos líneas de 40 tubos. Si llevan números de albarán distintos pueden ser dos envíos correctos. Si una exportación se solapa con la anterior, ambas líneas pueden describir el mismo envío. Borrar filas por cantidad idéntica arregla un caso y estropea el otro.

{{ include_html("snippets/analisis-de-empresas/apac/keyence/albaranes.html", anim_shell="on") }}

El identificador también tiene límites. Un albarán puede incluir varias líneas y una devolución parcial puede llegar con el número original. Para esa situación usaría la combinación de documento, línea y tipo de movimiento, comprobada con el responsable del almacén. Guardaría los registros descartados y el motivo para que otra persona pueda reproducir el total.

## El fichero que llega a las ocho y cinco

Un flujo puede terminar sin errores y leer los datos de ayer. Haría que el sistema de origen publicase un identificador de cierre, el número de líneas y el total de unidades una vez terminada la exportación. El informe llevaría ese identificador hasta el correo de salida. Si vuelve a entrar el mismo cierre, el destinatario debería poder distinguir un reenvío de una rectificación.

El responsable de almacén firmaría el total de unidades. Informática mantendría la cuenta de ejecución con acceso de lectura y una carpeta de salida separada. Reservaría la modificación de destinatarios a quien autoriza el informe. Así, una instrucción concebida para añadir una columna jamás necesita permiso para cambiar quién recibe precios de cliente.

## Lo que cuesta mantener el calendario

Supongamos que un informe exige 90 minutos de trabajo manual al mes. Con el programa, validar el resultado lleva 15 minutos. La primera versión requiere ocho horas de preparación. Durante el año cambian dos veces las hojas de origen y cada reparación consume dos horas. Son supuestos de 5Sigmas para valorar una compra. Phillips no publica estos tiempos.

{{ include_html("snippets/analisis-de-empresas/apac/keyence/horas.html", anim_shell="on") }}

La hoja de cálculo parece prometer quince horas al año al restar el tiempo de revisión al de preparación manual. En el primer año solo quedan tres después de construir y reparar el proceso. A un coste hipotético de 40 euros por hora son 120 euros de capacidad liberada antes de la licencia. La caja solo mejora si ese tiempo permite evitar un pago o facturar trabajo adicional.

Para valorar el asistente de IA compararía dos técnicos con experiencia parecida que preparasen flujos equivalentes. Uno partiría de la grabación y el otro de un borrador generado. Cambiarían de método en la siguiente tarea. Mediría el tiempo hasta superar las mismas pruebas con duplicados, devoluciones y datos ausentes, incluida la corrección del borrador.

{{ include_html("snippets/analisis-de-empresas/apac/keyence/reparaciones.html", anim_shell="on") }}

Si el asistente ahorra cuatro horas al crear el flujo y obliga a dos reparaciones adicionales de dos horas, se consume toda la ventaja. El registro de cambios tiene que sobrevivir al estreno. Conviene conservar qué versión se ejecutó en cada cierre y qué correcciones manuales hicieron falta después.

## Cuánto vale dejar libre el puesto

{{ include_html("snippets/analisis-de-empresas/apac/keyence/contraste-economico.html", anim_shell="on") }}

En el ejemplo, comprar capacidad para cubrir un retraso de quince minutos sería una mala decisión si se puede adelantar compras. Pero esa opción desaparece cuando el proveedor entrega su extracto a las ocho. Compararía la hora real de llegada durante doce cierres con el horario contractual. Un promedio de las siete y media puede esconder dos llegadas después de las ocho, ambas en fin de trimestre.

Si cada retraso exige un transporte urgente de 300 dólares y separar ejecuciones evita dos al año, el límite de gasto atribuible a ese problema es de 600 dólares anuales. Del límite hay que descontar el segundo ordenador y su administración. Los importes son supuestos y la cuenta cambia si uno de los retrasos se debe a un fichero que todavía nadie ha recibido.

## El ensayo que haría antes de dar acceso a los envíos

Reproduciría los últimos doce cierres con copias de los datos tal como estaban ese día. Introduciría un fichero vacío, un cambio de columna y una interrupción después de enviar el informe. Este último fallo obliga a comprobar que al reanudar la tarea el programa sabe que el mensaje ya salió.

Dejaría la publicación en manos de una segunda persona hasta que pudiera explicar las diferencias entre el total del almacén y el del informe sin recurrir al autor. Si solo el técnico original sabe recuperar un cierre fallido, la dependencia que preocupaba a Phillips se habrá trasladado al mantenimiento del programa.

## La prueba del relevo

Antes de renovar pediría a alguien ajeno a la programación que recuperase un cierre fallido con las instrucciones disponibles. Cronometraría desde la primera alerta hasta la recepción de una única versión válida por el almacén. Incluiría la llamada al autor si fuese necesaria. Si la única persona que sabe reanudar el proceso sigue siendo la que está de vacaciones, automatizar el calendario apenas ha cambiado el riesgo por el que empezó la compra.
