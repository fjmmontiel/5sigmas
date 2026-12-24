---
title: ICICI Bank · Dos cifras cambian el destino de una recarga
seo_title: ICICI Bank · Dos cifras cambian el destino de una recarga
description: ICICI Bank permite pedir recargas a iPal. ¿Cómo distinguir un chat que termina de un pago que llega una sola vez al móvil correcto?
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- ICICI Bank ofrece un asistente de IA llamado iPal.
- Acepta consultas en inglés por voz y por escrito.
- Contaría cuántas recargas llegan una sola vez al móvil correcto.
video: icici-bank-video.mp4
video_poster: icici-bank-video.jpg
video_title: ICICI Bank · Dos cifras cambian el destino de una recarga
video_summary: ICICI Bank permite pedir recargas a iPal. ¿Cómo distinguir un chat que termina de un pago que llega una sola vez al móvil correcto?
video_duration: PT54S
video_captions: icici-bank-video-visual-text.vtt
video_transcript: icici-bank-video-transcript.html
video_chapters:
- name: Dos dígitos
  start: 0
  end: 18
- name: Una función de iPal
  start: 18
  end: 36
- name: La prueba del recibo
  start: 36
  end: 54
---

# ICICI Bank · Dos cifras cambian el destino de una recarga

**Corte de investigación · 22 de diciembre de 2026**

Pides una recarga para un móvil que termina en 47. Antes de confirmar te corriges en voz alta. El número acaba en 74. ¿Qué tendría que enseñarte el banco para que te atrevieras a pulsar el botón?

Es una prueba que propondría para iPal, el asistente de IA de ICICI Bank en India. El banco incluye entre sus funciones las recargas de móvil, el pago de facturas y las transferencias. En su [guía de iPal](https://www.icici.bank.in/Personal-Banking/ipalchatbot) explica que el cliente puede escribir o hablar en inglés. La corrección de los dígitos es un supuesto que habría que ensayar.

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/digitos.html", anim_shell="on") }}

## El error que el operador considera un éxito

El propio banco explica por qué elegiría para la prueba dos números válidos. En sus [preguntas frecuentes sobre recargas](https://www.icici.bank.in/personal-banking/payments/bill-payments-and-recharges/online-recharge/faqs) distingue dos desenlaces. Si el operador elegido no reconoce el número, la petición falla y se inicia la devolución. Si el número existe, puede recibir la recarga aunque el cliente pretendiera enviarla a otra persona. En ese caso el banco indica que no habrá devolución.

Es la diferencia entre un fallo visible y uno silencioso. En el primer caso el sistema acusa el error y el cliente tiene una razón para volver a intentarlo. En el segundo, el dinero sale de la cuenta y el operador acredita exactamente el teléfono que figura en la orden. El banco y el operador pueden conciliar sus registros hasta la última rupia mientras el destinatario sigue sin saldo.

¿Dónde se perdió la intención del cliente? Necesitaríamos distinguir lo que dijo al principio, la corrección que hizo después, lo que vio al confirmar y la instrucción que acabó recibiendo el operador. Si solo se conserva el último de esos datos, una revisión posterior confundirá la ejecución correcta de la orden con la resolución correcta de la petición.

## Cuánto cuesta atender a los clientes

En el ejercicio cerrado el 31 de marzo de 2026, el banco registró en sus cuentas individuales un margen de intereses de 880.750 millones de rupias y otros ingresos de 295.600 millones antes del resultado de tesorería. La suma asciende a 1.176.350 millones de rupias. Cada crore de la [cuenta de resultados de ICICI Bank](https://www.icici.bank.in/about-us/news-room/2026/performance-review-quarter-ended-march-31-2026) equivale a diez millones de rupias.

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/ingresos.html", anim_shell="on") }}

Sus gastos operativos subieron de 423.720 a 472.340 millones de rupias. Por cada cien rupias de los ingresos anteriores, los gastos pasaron de 39,3 a 40,2 rupias. El cálculo incluye el conjunto de la actividad bancaria. La [tabla de resultados individuales](https://www.icici.bank.in/about-us/news-room/2026/performance-review-quarter-ended-march-31-2026) deja abierta una pregunta más concreta. ¿Cuánto cuesta resolver una petición desde que empieza el chat hasta que se abona el saldo?

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/coste.html", anim_shell="on") }}

El [banco señala en su guía de recargas](https://www.icici.bank.in/personal-banking/payments/bill-payments-and-recharges/online-recharge/faqs) que no cobra una comisión de conveniencia por las recargas de prepago en sus canales digitales. Eso cambia la pregunta económica. Multiplicar el número de recargas iniciadas en el chat por una comisión imaginaria fabricaría ingresos. Para justificar el proyecto empezaría por el coste de resolver una operación comparable. Si alguien atribuye además al asistente una mayor fidelidad del cliente, le pediría que la midiera por separado durante varios meses.

## Qué añade la conversación al formulario

El control de la prueba ya existe. Para [recargar un móvil de Airtel con ICICI Bank](https://www.icici.bank.in/personal-banking/payments/bill-payments-and-recharges/list-of-billers/airtel-online-recharge), el usuario de iMobile puede elegir el servicio de prepago, introducir el número y el importe y autorizar el pago. Si se completa, puede descargar el recibo. Es una ruta contra la que cabe medir la conversación, incluso cuando la persona nunca habría pedido ayuda a un empleado.

Tomaría tres grupos de tareas. En el primero, el cliente sabe qué número y qué plan quiere. En el segundo, necesita consultar las opciones. En el tercero, cambia de opinión cuando ya ha visto el resumen. Una indicación de voz puede ahorrar pasos para encontrar el menú y, al mismo tiempo, aumentar el esfuerzo de comprobar una secuencia larga de dígitos. Una media general escondería en cuál de las tres tareas aporta valor.

La guía de iPal documenta el canal de entrada y las operaciones disponibles. La de Airtel explica el recorrido en la aplicación. Ninguna de las dos permite reconstruir el modelo que interpreta una rectificación ni deducir que la voz por sí sola autorice el cargo. En el ensayo mantendría la confirmación en manos del usuario. Si el destino cambia, invalidaría el resumen anterior y mostraría de nuevo el número completo de prueba antes de aceptar la orden.

## El coste de la segunda conversación

Imagina mil recargas de prueba. En 920, el cliente termina el chat sin pedir ayuda. Al mirar los registros del día siguiente descubrimos que 70 de esas personas llamaron después por la misma operación. Quedan 850 que superan ambos filtros. Si solo midiéramos los traspasos a un agente durante la conversación, sobrestimaríamos el resultado en siete puntos porcentuales.

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/contacto.html", anim_shell="on") }}

Volvamos a los 850 casos. Supongamos que en veinte el operador acreditó un número válido distinto del que acababa de indicar el cliente. Aunque nadie llame al día siguiente, la proporción que cumple los tres criterios baja al 83 %. En este ejemplo de 5Sigmas, preguntar por el destino de cada recarga cambia la cifra más que añadir otro decimal a la tasa de automatización.

Ahora supongamos que la ruta conversacional ahorra una rupia por intento frente al formulario, incluidos el procesamiento de voz y el soporte. Mil intentos dejarían un margen de mil rupias antes de atender los errores adicionales. Si los veinte errores fueran exclusivos de esa ruta, bastarían cincuenta rupias de trabajo adicional por error para anular la ventaja. El cálculo deja fuera el saldo perdido por el usuario. Incluso si el banco no asumiera ese importe, habría que contarlo al juzgar la experiencia del cliente.

Aún falta saber qué ocurrió con el dinero. Repetiría la misma petición por voz y por escrito en un entorno de prueba, con números ficticios. El primer control compara el destino que aparece en pantalla con la última instrucción. El segundo coteja el cargo con el recibo del operador móvil. Un intento que termina en dos abonos también es un fallo.

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/recibo.html", anim_shell="on") }}

## El recibo que falta

Hay otra posibilidad. La pantalla muestra el destino correcto y el pago aparece como completado, pero el titular del móvil sigue sin ver el saldo. Para esa situación las [instrucciones de ICICI Bank](https://www.icici.bank.in/personal-banking/payments/bill-payments-and-recharges/online-recharge/faqs) remiten al operador con la referencia de la operación. Medir solo las llamadas posteriores al banco dejaría fuera el trabajo que se ha trasladado a otra empresa.

Por eso cerraría cada prueba con una comprobación independiente del saldo simulado. Si el formulario y el chat llegan al mismo resultado, compararía tiempo y coste. Si el chat gana en rapidez a costa de enviar más recargas a números equivocados, conservaría la ayuda para encontrar el servicio y devolvería la edición del destino al formulario.

El [banco señala](https://www.icici.bank.in/Personal-Banking/ipalchatbot) que conserva conversaciones para entrenar al asistente y pide al usuario que evite incluir credenciales y datos de cuenta. Para evaluar este caso bastarían los identificadores de prueba y sus resultados. ¿En cuál de los dos canales llegan más recargas al móvil correcto, una sola vez y sin una llamada posterior?

## La confirmación que oye el cliente

El uso de voz para comunicar un siniestro en [China Life](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0325/2026032500933.pdf#page=25) permite estudiar correcciones durante una conversación. En una recarga el margen para corregir tiene un final preciso. Después de que el usuario valide el número, el siguiente paso puede enviar saldo. Probaría qué ocurre si cambia de destinatario después de indicar el importe y antes de confirmarlo.

## El precio de conservar una segunda pantalla

Compararía una confirmación leída con otra que mantiene visibles los últimos dígitos y el operador mientras se escucha el resumen. El coste relevante para el banco incluye las consultas sobre recargas que llegaron al destino elegido por error. Mantendría aparte las que nunca salieron por una caída de servicio.

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/contraste-economico.html", anim_shell="on") }}

La pantalla se paga con 300 investigaciones evitadas. En el caso de 380 quedan 4.800 rupias, suficientes para resolver ochenta consultas adicionales por dudas con el nuevo diseño. Si esas dudas persisten después de la primera semana, simplificaría la presentación.

## Cuando la familia comparte el móvil

En el ensayo incorporaría dos destinatarios guardados bajo el mismo nombre familiar y operadores diferentes. El dueño del producto revisaría los casos en que el cliente corrige el contacto y el sistema conserva el operador anterior. Mediría el éxito por recarga conciliada en el destino que la persona eligió al final, incluida la decisión de cancelar sin cargo.
