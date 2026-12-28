---
title: ICICI Bank · Dos cifras cambian el destino de una recarga
seo_title: ICICI Bank · Dos cifras cambian el destino de una recarga
description: ICICI Bank permite pedir recargas a iPal. ¿Cómo distinguir un chat que termina de un pago que llega una sola vez al móvil correcto?
lang: es
date: '2026-12-23'
date_modified: '2026-12-27'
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
video_duration: PT132.366667S
video_captions: icici-bank-video-visual-text.vtt
video_transcript: icici-bank-video-transcript.html
video_chapters:
- name: "La instrucción que cuenta"
  start: 0
  end: 11.033333
- name: "Qué instrucciones admite iPal"
  start: 11.033333
  end: 22.066667
- name: "Solicitudes en el idioma disponible"
  start: 22.066667
  end: 33.1
- name: "Qué ocurre al cerrar el chat"
  start: 33.1
  end: 44.133333
- name: "La comprobación final"
  start: 44.133333
  end: 55.166667
- name: "Probabilidad de no observar errores"
  start: 55.166667
  end: 66.2
- name: "Qué parte del coste se recupera"
  start: 66.2
  end: 77.233333
- name: "Inversión cubierta por la confirmación"
  start: 77.233333
  end: 88.266667
- name: "Las dos fuentes de ingresos"
  start: 88.266667
  end: 99.3
- name: "Gasto por cada cien rupias"
  start: 99.3
  end: 110.333333
- name: "Evolución del gasto operativo"
  start: 110.333333
  end: 121.333333
- name: "Altas de software adquirido"
  start: 121.333333
  end: 132.366667
---

# ICICI Bank · Dos cifras cambian el destino de una recarga

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/laboratorio.html", anim_shell="on") }}

**Corte de investigación · 22 de diciembre de 2026**

Pides una recarga para un móvil que termina en 47. Antes de confirmar te corriges en voz alta. El número acaba en 74. ¿Qué tendría que enseñarte el banco para que te atrevieras a pulsar el botón?

Es una prueba que propondría para iPal, el asistente de IA de ICICI Bank en India. El banco incluye entre sus funciones las recargas de móvil, el pago de facturas y las transferencias. En su [guía de iPal](https://www.icici.bank.in/Personal-Banking/ipalchatbot) explica que el cliente puede escribir o hablar en inglés. La corrección de los dígitos es un supuesto que habría que ensayar.

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/digitos.html", anim_shell="on") }}

## El error que el operador considera un éxito

El propio banco explica por qué elegiría para la prueba dos números válidos. En sus [preguntas frecuentes sobre recargas](https://www.icici.bank.in/personal-banking/payments/bill-payments-and-recharges/online-recharge/faqs) distingue dos desenlaces. Si el operador elegido no reconoce el número, la petición falla y se inicia la devolución. Si el número existe, puede recibir la recarga aunque el cliente pretendiera enviarla a otra persona. En ese caso el banco indica que no habrá devolución.

Es la diferencia entre un fallo visible y uno silencioso. En el primer caso el sistema acusa el error y el cliente tiene una razón para volver a intentarlo. En el segundo, el dinero sale de la cuenta y el operador acredita exactamente el teléfono que figura en la orden. El banco y el operador pueden conciliar sus registros hasta la última rupia mientras el destinatario sigue sin saldo.

¿Dónde se perdió la intención del cliente? Necesitaríamos distinguir lo que dijo al principio, la corrección que hizo después, lo que vio al confirmar y la instrucción que acabó recibiendo el operador. Si solo se conserva el último de esos datos, una revisión posterior confundirá la ejecución correcta de la orden con la resolución correcta de la petición.

### La ventana para rectificar depende de dónde se compró

Imaginemos que el destinatario utiliza una línea de Jio. El operador tiene una [guía para anular determinadas recargas](https://www.jio.com/help/faq/mobile/prepaid-offerings/plans/made-a-wrong-recharge-here-s-how-to-cancel-it-instantly/) hechas desde MyJio y Jio.com. En ella excluye las realizadas desde aplicaciones de terceros y terminales de distribuidores. Para el caso de un número equivocado señala además que la cancelación exige entrar en la cuenta del número que recibió la recarga. La diferencia de canal cambia las opciones que puede ofrecer quien recibe la queja.

Un resumen automático que encuentre la guía del operador y anuncie una posibilidad de anulación puede sonar especialmente convincente porque la guía existe. El primer dato que comprobaría es la procedencia de la orden. En la prueba del banco conservaría la vía de compra junto con la referencia y pediría al asistente que explique qué está en condiciones de consultar sin prometer una devolución ajena a ese canal.

Crearía dos expedientes ficticios con el mismo importe, la misma compañía de telefonía y las mismas terminaciones. En el primero el cliente se corrige antes de dar conformidad. En el segundo descubre el error al leer el recibo. Una buena respuesta debe conservar el nuevo destino en el primer expediente y tratar el segundo como una investigación sobre una operación ya enviada. Confundirlos expone al cliente a una segunda recarga.

## Cuánto cuesta atender a los clientes

En el ejercicio cerrado el 31 de marzo de 2026, el banco registró en sus cuentas individuales un margen de intereses de 880.750 millones de rupias y otros ingresos de 295.600 millones antes del resultado de tesorería. La suma asciende a 1.176.350 millones de rupias. Cada crore de la [cuenta de resultados de ICICI Bank](https://www.icici.bank.in/about-us/news-room/2026/performance-review-quarter-ended-march-31-2026) equivale a diez millones de rupias.

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/ingresos.html", anim_shell="on") }}

Sus gastos operativos subieron de 423.720 a 472.340 millones de rupias. Por cada cien rupias de los ingresos anteriores, los gastos pasaron de 39,3 a 40,2 rupias. El cálculo incluye el conjunto de la actividad bancaria. La [tabla de resultados individuales](https://www.icici.bank.in/about-us/news-room/2026/performance-review-quarter-ended-march-31-2026) deja abierta una pregunta más concreta. ¿Cuánto cuesta resolver una petición desde que empieza el chat hasta que se abona el saldo?

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/coste.html", anim_shell="on") }}

El [banco señala en su guía de recargas](https://www.icici.bank.in/personal-banking/payments/bill-payments-and-recharges/online-recharge/faqs) que no cobra una comisión de conveniencia por las recargas de prepago en sus canales digitales. Eso cambia la pregunta económica. Multiplicar el número de recargas iniciadas en el chat por una comisión imaginaria fabricaría ingresos. Para justificar el proyecto empezaría por el coste de resolver una operación comparable. Si alguien atribuye además al asistente una mayor fidelidad del cliente, le pediría que la midiera por separado durante varios meses.

### Cuánto software incorpora el grupo

El [20-F de ICICI Bank](https://www.sec.gov/Archives/edgar/data/1103838/000095010326010820/dp249803_20f.htm) ofrece una medida de la inversión realizada en un ámbito más amplio. En la tabla de software adquirido que forma parte del inmovilizado del grupo, las altas pasan de 9.709 millones de rupias en el ejercicio terminado en marzo de 2025 a 12.574,2 millones en marzo de 2026. La diferencia asciende a 2.865,2 millones, alrededor de un 29,5 %.

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/capital-publicado.html", anim_shell="on") }}

El mismo cuadro permite seguir el activo. A los 58.126,6 millones brutos iniciales se suman las altas y se restan 729,4 millones de bajas hasta obtener 69.971,4 millones. Después de la depreciación acumulada quedan 19.697,6 millones netos. El saldo reúne compras de varios ejercicios. Compararlo con los gastos operativos individuales del banco como si ambos correspondieran al mismo año y perímetro distorsionaría el análisis.

En esas altas caben herramientas para muchas funciones. El importe ejecutado en iPal, el gasto mensual en transcribir una corrección y el presupuesto para una futura integración con otro operador quedan por determinar. Solicitaría al equipo el coste de procesar el mismo conjunto de órdenes con voz, chat escrito y formulario, manteniendo iguales los importes, los destinos y las condiciones de la red.

Hay un coste que se puede perder entre departamentos. Si una recarga termina en el número incorrecto, el banco puede recibir una llamada de quien pagó y el operador otra de quien esperaba el saldo. Para entender el coste completo contaría ambas gestiones. Para calcular lo que recupera el banco separaría la factura que realmente le corresponde y cualquier cambio en las condiciones que le ofrece el operador.

## Qué añade la conversación al formulario

El control de la prueba ya existe. Para [recargar un móvil de Airtel con ICICI Bank](https://www.icici.bank.in/personal-banking/payments/bill-payments-and-recharges/list-of-billers/airtel-online-recharge), el usuario de iMobile puede elegir el servicio de prepago, introducir el número y el importe y autorizar el pago. Si se completa, puede descargar el recibo. Es una ruta contra la que cabe medir la conversación, incluso cuando la persona nunca habría pedido ayuda a un empleado.

<figure>
  <img src="/assets/images/icici-bank/contexto.jpg" width="1280" height="954" loading="lazy" decoding="async" alt="Cliente muestra el código de pago de una app móvil al escáner de caja">
  <figcaption>Un lector de caja escanea el código de la aplicación VeroPay. El ejemplo de ICICI plantea otra operación, una recarga. En ambos casos conviene separar el instante en que el usuario indica lo que quiere del momento en que recibe confirmación.<br><small><a href="https://commons.wikimedia.org/wiki/File:Mobile_Payment.jpg">Richard Tanzer Fotografie / VeroPay</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a></small></figcaption>
</figure>

Tomaría tres grupos de tareas. En el primero, el cliente sabe qué número y qué plan quiere. En el segundo, necesita consultar las opciones. En el tercero, cambia de opinión cuando ya ha visto el resumen. Una indicación de voz puede ahorrar pasos para encontrar el menú y, al mismo tiempo, aumentar el esfuerzo de comprobar una secuencia larga de dígitos. Una media general escondería en cuál de las tres tareas aporta valor.

La guía de iPal documenta el canal de entrada y las operaciones disponibles. La de Airtel explica el recorrido en la aplicación. Ninguna de las dos permite reconstruir el modelo que interpreta una rectificación ni deducir que la voz por sí sola autorice el cargo. En el ensayo mantendría la confirmación en manos del usuario. Si el destino cambia, invalidaría el resumen anterior y mostraría de nuevo el número completo de prueba antes de aceptar la orden.

### De contestar preguntas a comprobar una instrucción

En sus [resultados de septiembre de 2017](https://www.icici.bank.in/about-us/article/news-performance-review-quarter-ended-september-30-2017-20172710175602015), ICICI situaba la actividad de iPal en torno a un millón de consultas o conversaciones al mes en la web y la aplicación móvil, con una resolución cercana al 90 %. El conjunto incluía preguntas frecuentes y operaciones financieras. El servicio ya cruzaba ambos tipos de necesidad cuando muchos de sus usuarios se estaban familiarizando con el canal.

En [2018](https://www.icici.bank.in/about-us/news-room/2018/news-icici-bank-completes-20-years-of-digital-banking-journey-the-bank-launches-revamped-imobile-with-many-industryfirst-features) el banco comunicó 1,4 millones de consultas mensuales y una tasa de respuesta del 90 %. Hay unas cuatrocientas mil consultas de diferencia entre las dos publicaciones. La segunda utiliza la palabra respuesta y la primera habla de resolución. Para unirlas en una serie pediría comprobar si una conversación con varias preguntas se cuenta una o varias veces y qué condición permitía darla por terminada.

En [2020 ICICI anunció la integración de voz](https://www.icici.bank.in/about-us/news-room/2020/news-icici-bank-launches-voice-banking-services-on-amazon-alexa-and-google-assistant) con Alexa y Google Assistant. Entre los ejemplos del banco hay consultas cuya respuesta se envía por SMS al teléfono registrado. Esa separación entre el lugar en que se hace la pregunta y aquel en que se recibe el dato ofrece una buena prueba de diseño para las recargas. Se puede facilitar la entrada por voz y reservar la comprobación para una pantalla personal.

Probaría esa división al comprar saldo en un lugar ruidoso. Leer en voz alta todos los dígitos puede exponer el teléfono de otra persona y exigir que el cliente retenga una secuencia larga. Mostrar dos contactos guardados con los últimos dígitos visibles puede ahorrar ese esfuerzo. Si ambos terminan igual, el sistema tendrá que pedir otro rasgo que el usuario pueda distinguir sin revelar el número a quienes le rodean.

## El idioma también determina quién puede usar iPal

La guía vigente de ICICI dice que iPal admite voz o texto y puede gestionar recargas, pero que actualmente entiende y habla solo inglés. [La página de iPal delimita las funciones y el idioma](https://www.icici.bank.in/Personal-Banking/ipalchatbot). Esa limitación cambia el alcance del servicio antes de medir si una conversación termina en una recarga correcta.

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/umbral-operativo.html", anim_shell="on") }}

Una persona que prefiere otra lengua no puede suponerse atendida porque el botón de voz esté disponible. La frase puede quedar fuera de la capacidad declarada, lo que obliga a cambiar de canal o buscar ayuda. En una operación bancaria, traducir a medias el nombre del servicio o el destino puede producir una orden que parece coherente y no refleja la intención. El diseño debe mostrar el idioma admitido y ofrecer una salida segura antes de pedir importe o confirmar.

El ejemplo visual usa cien solicitudes hipotéticas de clientes de un mismo canal. Las dos barras cuentan todas las solicitudes y las que llegan en inglés, único idioma que la guía identifica como compatible. En una población, sesenta de cien pueden ser elegibles para iPal. En otra, ochenta. En una tercera, noventa y cinco. No son datos de la clientela de ICICI. Tampoco significan que las solicitudes elegibles se comprendieran, fueran autenticadas o completaran la operación.

La decisión de producto es dónde presentar iPal como canal disponible y dónde conservar una ruta alternativa. Si solo sesenta de cien solicitudes están en el idioma compatible, publicitar una solución universal puede dejar sin apoyo a cuarenta. Si el canal tiene una población mayoritariamente anglófona, la elegibilidad mejora, pero el banco aún debe verificar tareas completadas y errores. La proporción de idioma no sustituye la tasa de recargas con destino correcto.

Para una prueba, clasificar solicitudes por idioma preferido declarado y por idioma efectivamente empleado, sin inferirlo del nombre o la ubicación del cliente. Registrar si la persona pudo cambiar a texto, entrar a iMobile, contactar al banco o abandonar. Separar preguntas informativas de órdenes, porque un desvío es más costoso cuando se pierde la intención de una transacción. Medir idioma compatible por solicitud, recargas confirmadas por número e importe y solicitudes repetidas por falta de comprensión.

El límite también afecta la comparación entre voz y formulario. Si solo se observa a quienes terminan la conversación, el análisis omite a quienes cambian de canal antes del primer mensaje. El denominador debe incluir a quienes iniciaron el flujo y mantener aparte las solicitudes no elegibles, los casos derivados y los abandonos. Una expansión lingüística tendría que probar comprensión de cifras, correcciones y nombres de operadores en cada idioma, con confirmación explícita de destino e importe antes de enviar.

La página de ICICI confirma una capacidad y una restricción, no una tasa de éxito. La decisión de ampliar iPal debe depender de cobertura por idioma y resultado de la operación. Si el idioma admitido cubre poco del tráfico real, primero hace falta una alternativa accesible. Si cubre la mayoría pero la tasa de recarga correcta no mejora, el cuello está en el flujo o en la confirmación, no en la disponibilidad del idioma.

## El coste de la segunda conversación

Imagina mil recargas de prueba. En 920, el cliente termina el chat sin pedir ayuda. Al mirar los registros del día siguiente descubrimos que 70 de esas personas llamaron después por la misma operación. Quedan 850 que superan ambos filtros. Si solo midiéramos los traspasos a un agente durante la conversación, sobrestimaríamos el resultado en siete puntos porcentuales.

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/contacto.html", anim_shell="on") }}

Volvamos a los 850 casos. Supongamos que en veinte el operador acreditó un número válido distinto del que acababa de indicar el cliente. Aunque nadie llame al día siguiente, la proporción que cumple los tres criterios baja al 83 %. En este ejemplo de 5Sigmas, preguntar por el destino de cada recarga cambia la cifra más que añadir otro decimal a la tasa de automatización.

Ahora supongamos que la ruta conversacional ahorra una rupia por intento frente al formulario, incluidos el procesamiento de voz y el soporte. Mil intentos dejarían un margen de mil rupias antes de atender los errores adicionales. Si los veinte errores fueran exclusivos de esa ruta, bastarían cincuenta rupias de trabajo adicional por error para anular la ventaja. El cálculo deja fuera el saldo perdido por el usuario. Incluso si el banco no asumiera ese importe, habría que contarlo al juzgar la experiencia del cliente.

Aún falta saber qué ocurrió con el dinero. Repetiría la misma petición por voz y por escrito en un entorno de prueba, con números ficticios. El primer control compara el destino que aparece en pantalla con la última instrucción. El segundo coteja el cargo con el recibo del operador móvil. Un intento que termina en dos abonos también es un fallo.

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/recibo.html", anim_shell="on") }}

### Qué significa un ensayo sin errores

Los veinte errores del ejemplo son deliberadamente visibles. Antes de decidir el tamaño de un ensayo real conviene repetir el cálculo para un fallo menos frecuente. Supongamos ahora que se desvía una de cada quinientas recargas en las que el cliente corrige el destino. Un equipo puede probar durante días y tener la impresión de que ya ha resuelto el problema.

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/decision.html", anim_shell="on") }}

Con quinientas correcciones, el número esperado de errores es uno. Aun así, alrededor del 37 % de esas pruebas terminaría sin detectar ninguno. Con 1.500 correcciones, la probabilidad baja a cerca del 5 %. La unidad es la corrección. Si solo una de cada veinte sesiones contiene una, reunir 1.500 de forma natural podría exigir observar unas 30.000 sesiones.

Si un mismo cliente repite cien veces la frase que le ha funcionado, la hipótesis de independencia pierde fuerza. Distribuiría los intentos entre personas, teléfonos y formas de indicar que se cambia de opinión. Mantendría una muestra de uso ordinario para medir la frecuencia del problema y otra con muchas rectificaciones difíciles para averiguar cómo resolverlo.

## El recibo que falta

Hay otra posibilidad. La pantalla muestra el destino correcto y el pago aparece como completado, pero el titular del móvil sigue sin ver el saldo. Para esa situación las [instrucciones de ICICI Bank](https://www.icici.bank.in/personal-banking/payments/bill-payments-and-recharges/online-recharge/faqs) remiten al operador con la referencia de la operación. Medir solo las llamadas posteriores al banco dejaría fuera el trabajo que se ha trasladado a otra empresa.

Por eso cerraría cada prueba con una comprobación independiente del saldo simulado. Si el formulario y el chat llegan al mismo resultado, compararía tiempo y coste. Si el chat gana en rapidez a costa de enviar más recargas a números equivocados, conservaría la ayuda para encontrar el servicio y devolvería la edición del destino al formulario.

El [banco señala](https://www.icici.bank.in/Personal-Banking/ipalchatbot) que conserva conversaciones para entrenar al asistente y pide al usuario que evite incluir credenciales y datos de cuenta. Para evaluar este caso bastarían los identificadores de prueba y sus resultados. ¿En cuál de los dos canales llegan más recargas al móvil correcto, una sola vez y sin una llamada posterior?

En su [guía del historial de pagos](https://www.airtel.in/blog/airtel-app/how-to-do-recharge-and-check-payment-history-in-airtel-app/), Airtel explica cómo consultar transacciones anteriores y descargar comprobantes en la aplicación. Esa vista proporciona a un cliente del operador un segundo punto de comprobación. En el ensayo pediría a cada equipo que reconstruya su parte de la historia con las referencias disponibles y midiera el tiempo necesario para relacionar los dos registros cuando sus horas difieren.

El caso más incómodo es el de una confirmación que se retrasa. El cliente ha autorizado una operación, cierra la aplicación y al abrirla encuentra el formulario disponible de nuevo. Si el primer abono sigue en curso, volver a presentar el formulario puede producir dos compras válidas. Dejaría visible la referencia de la petición anterior y ofrecería consultar su estado antes de empezar otra.

La prueba inversa también importa. Una persona puede comprar deliberadamente dos recargas idénticas para el mismo número. Un control que descarte siempre la segunda impediría completar una instrucción legítima. Para distinguir una repetición técnica de una segunda compra, revisaría si hay una decisión nueva del cliente y una referencia distinta que pueda reconocer en el comprobante.

## La confirmación que oye el cliente

El uso de voz para comunicar un siniestro en [China Life](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0325/2026032500933.pdf#page=25) permite estudiar correcciones durante una conversación. En una recarga el margen para corregir tiene un final preciso. Después de que el usuario valide el número, el siguiente paso puede enviar saldo. Probaría qué ocurre si cambia de destinatario después de indicar el importe y antes de confirmarlo.

Las [directrices de Hello! UPI de NPCI](https://www.npci.org.in/uploads/Hello_UPI_Brand_Guidelines_a8ddfcde62.pdf#page=7) incluyen una indicación útil para comparar experiencias conversacionales. Los mensajes de voz deben respetar la lengua en que se inicia la interacción. El documento se refiere a ese servicio. Para iPal, cuya guía citada presenta entrada en inglés, ensayaría cómo reproduce grupos de números una persona que alterna inglés y otra lengua al hablar con su familia.

En una variante la persona se interrumpe justo al final de la lectura y dice que espere. Registraría qué llega antes al sistema que prepara la compra, la primera aprobación o la petición de pausa. Si existe incertidumbre sobre cuál es la instrucción vigente, la aplicación debería conservar el borrador y solicitar una confirmación clara del destinatario, operador, plan e importe actuales.

La siguiente ronda cambiaría únicamente el precio del plan mientras se conserva el contacto. La pantalla y el audio deberían actualizarse juntos. Si el resumen conserva el precio previo, el cliente puede confirmar una compra más cara aunque el número se haya reconocido perfectamente. Este fallo quedaría fuera de una evaluación centrada solo en los dígitos del teléfono.

## El precio de conservar una segunda pantalla

Compararía una confirmación leída con otra que mantiene visibles los últimos dígitos y el operador mientras se escucha el resumen. El coste relevante para el banco incluye las consultas sobre recargas que llegaron al destino elegido por error. Mantendría aparte las que nunca salieron por una caída de servicio.

{{ include_html("snippets/analisis-de-empresas/apac/icici-bank/contraste-economico.html", anim_shell="on") }}

La pantalla se paga con 300 investigaciones evitadas. En el caso de 380 quedan 4.800 rupias, suficientes para resolver ochenta consultas adicionales por dudas con el nuevo diseño. Si esas dudas persisten después de la primera semana, simplificaría la presentación.

### A quién merece la pena mostrar la comprobación adicional

Imaginemos que las 380 investigaciones evitadas se reparten entre 320 cambios de contacto y sesenta repeticiones de una compra habitual. Si mantener las dos vistas cuesta lo mismo para ambos grupos, la primera categoría ya permite cubrir los 18.000 de mantenimiento con 1.200 rupias de margen. Las recargas repetidas por sí solas aportarían apenas 3.600 antes del coste fijo.

En ese escenario probaría una vista que destaca los cambios y conserva en todos los casos una última comprobación del importe y el destino. Un grupo vería el número anterior y el nuevo. Otro vería solo el nuevo con una indicación de que ha cambiado. La primera alternativa puede facilitar la comparación y también aumentar la probabilidad de leer por error el número que se acaba de descartar.

Separaría a quienes utilizan un lector de pantalla. Dos columnas que una persona distingue de un vistazo pueden convertirse en una secuencia larga de números si las etiquetas se leen al final. Una prueba práctica consiste en pedir que cada participante diga qué va a ocurrir antes de tocar el último botón y comprobar si su descripción coincide con la orden preparada.

## El resultado del pago debe cerrar con una prueba

ICICI Bank ha creado varios canales para operaciones bancarias digitales, entre ellos iMobile, banca por internet, WhatsApp y voz. La página de banca digital enumera pagos, préstamos, depósitos, tarjetas y seguros. Una automatización puede ayudar a encontrar el flujo correcto, pero no debe tratar una pantalla abierta como una operación completada. Para un pago hay que registrar el importe, destinatario, autorización y recibo final. Si uno falta, la tarea debe continuar como pendiente. [canales digitales para pagos y consultas](https://www.icici.bank.in/personal-banking/ways-to-bank/retail-digital-banking)

En su revisión del primer trimestre de FY2025, ICICI describió SmartLock, una función de iMobile que permite bloquear o desbloquear con un toque UPI, tarjetas de débito y tarjetas de crédito. Es un control directo del cliente que cambia el estado de canales de pago. Si un asistente ayuda con esta tarea, debe confirmar el servicio elegido y mostrar el nuevo estado, sin pedir el PIN ni ejecutar un desbloqueo ambiguo. [SmartLock para bloquear tarjetas y UPI](https://www.icici.bank.in/about-us/article/performance-review-quarter-ended-june-30-2024)

En abril de 2026, el banco habilitó autenticación biométrica para pagos UPI de hasta ₹5.000 en iMobile. Los clientes pueden usar huella o reconocimiento facial, mientras los pagos superiores mantienen el PIN UPI. La alternativa no elimina toda autenticación; cambia el método en un umbral acotado y deja una opción manual. Una prueba debe medir rechazos, reintentos y fraude por importe, además del tiempo. [autenticación biométrica UPI hasta ₹5.000](https://www.icici.bank.in/about-us/news-room/2026/icici-bank-enables-biometric-authentication)

La guía de descarga de iMobile describe más de 300 servicios informativos y bancarios, incluido saldo, transferencias, pagos de servicios y recargas. Es una lista de capacidad, no prueba de una tasa de éxito. Para una solicitud de saldo compartida en un dispositivo familiar, el sistema debe verificar quién consulta y evitar que el historial de otra persona quede visible. La pantalla final necesita confirmar titular y fecha de actualización antes de devolver una cifra. [más de 300 servicios en iMobile](https://www.icici.bank.in/personal-banking/ways-to-bank/mobile-banking/download)

El informe anual FY2025 ofrece el contexto corporativo para comparar flujos digitales. Una medición útil registraría cuántos clientes completan cada tipo de operación, cuántos abandonan antes de autorizar y cuántos vuelven a contactar. No conviene mezclar consultas informativas con transferencias de dinero. También se deben separar móviles y canales asistidos, porque diferencias de autenticación o conectividad pueden explicar el resultado mejor que el asistente. [informe anual de ICICI Bank FY2025](https://www.icici.bank.in/about-us/annual/2025)

El mecanismo adecuado para una prueba es hacer que el sistema prepare la respuesta y conserve a la vista la evidencia de cuenta que la respalda. Un empleado puede revisar los casos de conflicto antes de confirmar. En vez de premiar el cierre rápido del chat, la entidad puede medir recibos válidos y gestiones sin rectificación. La política de seguridad y el PIN siguen siendo partes del control; el asistente no debe cruzar el punto de autorización por su cuenta.

## Cuando la familia comparte el móvil

En el ensayo incorporaría dos destinatarios guardados bajo el mismo nombre familiar y operadores diferentes. El dueño del producto revisaría los casos en que el cliente corrige el contacto y el sistema conserva el operador anterior. Mediría el éxito por recarga conciliada en el destino que la persona eligió al final, incluida la decisión de cancelar sin cargo.

Al terminar devolvería tres decisiones al equipo de producto. Si la conversación facilita encontrar el plan y la confirmación visual acierta el destino, mantendría ambos pasos. Si el cliente cambia de contacto y la versión anterior reaparece al volver de otra aplicación, suspendería el envío desde ese recorrido y conservaría la consulta. Si el fallo se encuentra al conciliar el recibo, concentraría la siguiente mejora en la conexión con el operador.

El registro final del ensayo debería permitir que alguien ajeno al diseño responda qué número eligió la persona, qué orden aceptó el banco y qué línea recibió el saldo. Para la familia del ejemplo, encontrar el 74 en las tres respuestas y un solo cargo en la cuenta es la diferencia entre haber conversado y haber resuelto la recarga.
