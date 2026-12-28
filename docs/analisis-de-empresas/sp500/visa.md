---
title: Visa · Cómo aplica la IA
seo_title: Visa · Cómo aplica la IA
description: Evaluar riesgo antes de autorizar · Ejecutar pagos de facturas B2B ya aprobados
lang: es
date: '2026-12-03'
date_modified: '2026-12-27'
hide:
- navigation
video: visa-video.mp4
video_date: 2026-12-04
video_poster: visa-video.jpg
video_title: Visa y las decisiones dentro de un pago
video_summary: Evaluar riesgo antes de autorizar · Ejecutar pagos de facturas B2B ya aprobados
video_duration: PT132.2S
video_captions: visa-video-visual-text.vtt
video_transcript: visa-video-transcript.html
video_chapters:
- name: "Quién autoriza la compra y quién ejecuta el pago"
  start: 0
  end: 11.033333
- name: "El alcance de la estimación de Visa"
  start: 11.033333
  end: 22.066667
- name: "Rechazos con confirmación posterior"
  start: 22.066667
  end: 33.1
- name: "Umbral de riesgo"
  start: 33.1
  end: 44.133333
- name: "Tres evidencias distintas"
  start: 44.133333
  end: 55.166667
- name: "Quién decide y quién ejecuta el pago"
  start: 55.166667
  end: 66.2
- name: "El resultado que comunicó el piloto"
  start: 66.2
  end: 77.233333
- name: "Umbral de factura"
  start: 77.233333
  end: 88.266667
- name: "La inversión que cubre el proceso"
  start: 88.266667
  end: 99.3
- name: "El tamaño de la red antes del piloto"
  start: 99.3
  end: 110.333333
- name: "Ingresos netos de Visa"
  start: 110.333333
  end: 121.166667
- name: "El aumento de los ingresos netos"
  start: 121.166667
  end: 132.2
video_takeaways:
  - "Visa aporta la señal de riesgo y el emisor decide si autoriza."
  - "El comprador aprueba la factura antes del pago por el agente."
  - "El plazo de cobro sigue pendiente de medición."
---

# Visa · Cómo aplica la IA

{{ include_html("snippets/analisis-de-empresas/sp500/visa/laboratorio.html", anim_shell="on") }}

**Corte de investigación:** 21 de diciembre de 2026.

## Una autorización y una factura

Una compra llega a la entidad emisora con una decisión pendiente. El comercio ha solicitado autorización y el emisor debe valorar el riesgo antes de responder. Visa Advanced Authorization aporta una señal calculada sobre la transacción. La entidad conserva la decisión. Visa estima que la herramienta contribuyó a evitar unos 27.000 millones de USD de fraude en 2022. La cifra histórica refleja su propia estimación y no identifica el beneficio neto de cada participante. [Visa · historia de IA](https://corporate.visa.com/en/sites/visa-perspectives/innovation/thirty-years-of-ai-and-counting.html)

<figure>
  <img src="/assets/images/visa/visa.jpg" width="1280" height="917" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Antigua sede de Visa en 900 Metro Center Boulevard, Foster City">
  <figcaption>Antigua sede de Visa en Foster City en 2023. Contexto histórico para el análisis de pagos.<br><small><a href="https://commons.wikimedia.org/wiki/File:900_Metro_Center_Boulevard.jpg">Coolcaesar · Wikimedia Commons</a> · 2023-07-04 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

En octubre de 2026 otro pago siguió una ruta diferente. Una factura empresarial ya aprobada podía pagarse mediante un agente de BILL en el portal de un proveedor que usa Billtrust. Visa aportó capacidades de confianza y control. Los socios comunicaron transacciones completas durante el piloto. El comprador había aprobado la factura antes de la ejecución y el proveedor conservaba sus condiciones de aceptación. [Visa, BILL y Billtrust · piloto](https://investor.visa.com/news/news-details/2026/Visa-BILL-and-Billtrust-Launch-First-Live-Pilot-for-Trusted-AI-Agent-Payments-Between-Buyer-and-Supplier-Platforms/default.aspx)

{{ include_html("snippets/analisis-de-empresas/sp500/visa/recorrido.html", anim_shell="on") }}

Ambos casos se apoyan en la red, pero el trabajo económico es distinto. En el primero importa decidir correctamente con rapidez. En el segundo importa completar una instrucción ya autorizada y dejar constancia del resultado. La publicidad de un piloto no mide todavía la frecuencia de pagos ni el coste por factura. El análisis necesita seguir a quien paga, quien cobra y quien presta el servicio.

La hipótesis que se puede contrastar es que una señal mejora la pérdida esperada a una tasa aceptable de aceptación. Para el piloto, la hipótesis es que ejecutar pagos repetidos con menos trabajo compensa integración y excepciones. Cada una tiene un contrafactual diferente. La primera requiere una comparación de decisiones de riesgo. La segunda puede contrastarse con el flujo manual o con automatización convencional.

La unidad de análisis cambia según la decisión. En autorización, cada intento puede tener una respuesta y una eventual disputa. Una misma compra puede generar varios intentos, por lo que contar autorizaciones y contar compras produce resultados distintos. Para comparar periodos conviene enlazar intentos relacionados y conservar el momento de la decisión. En facturas, la unidad puede ser la factura hasta su cierre contable. Un pago parcial o una devolución impiden equiparar automáticamente una instrucción con una factura resuelta. Esta diferencia determina qué trabajo entra en el cálculo posterior.

El cliente de un servicio de red puede ser una entidad financiera mientras el consumidor experimenta el resultado en el comercio. Un indicador de rapidez de la red cubre solo parte de la espera. La respuesta del emisor y la interfaz del comercio también afectan la experiencia. En el piloto empresarial intervienen equipos de cuentas a pagar y cobrar. Cada equipo puede usar un reloj distinto para medir el proceso. Conviene definir el inicio y cierre antes de sumar minutos o atribuir una mejora a un participante.

Un caso concreto permite ver el reparto. Un comercio recibe una compra y solicita autorización. El emisor puede usar la señal como parte de su decisión. Si la compra se aprueba y después se disputa, el coste final depende de la resolución. Para saber si la señal creó valor hay que comparar pérdidas y ventas legítimas con una política anterior equivalente. El valor nominal de la compra no basta para resolver el cálculo.

Cuando los clientes repiten una compra tras un rechazo, el primer intento no equivale necesariamente a una venta perdida. Una evaluación del margen debe observar si la venta se recupera y por qué canal. La misma precaución se aplica a disputas recuperadas. Las hipótesis económicas dependen del horizonte de observación.

## Qué mide una señal de riesgo

Visa describe el uso de IA predictiva desde 1993. Una señal de riesgo llega dentro del flujo de autorización y ayuda al emisor a evaluar una operación. La latencia importa porque la respuesta debe llegar mientras el cliente espera. La puntuación por sí sola no determina la pérdida final. También intervienen políticas del emisor, información disponible y decisiones posteriores del comercio. [Visa · VAA](https://corporate.visa.com/en/solutions/visa-protect/insights/ai-fraud-detection.html)

Una evaluación necesita contar tanto compras fraudulentas aprobadas como compras legítimas rechazadas. Las primeras generan pérdidas y costes de investigación. Las segundas pueden perder ventas y deteriorar la relación con el cliente. La mezcla de ambos costes depende del negocio y de quién los soporta. Un cambio en el umbral puede alterar el saldo aunque el modelo permanezca igual.

La estimación de 2022 tiene un alcance limitado. Visa afirma que VAA ayudó a prevenir fraude por unos 27.000 millones de USD. El verbo indica contribución dentro de un sistema de decisiones. La publicación no facilita un grupo comparable sin la señal ni una conciliación con pérdidas contabilizadas. Tampoco ofrece el valor de compras legítimas que pudieron rechazarse.

Una comparación útil mantendría constantes categorías de comercio, canal y periodo. Mediría pérdidas realizadas una vez maduradas las disputas, aprobación de compras legítimas y coste de revisión. Una muestra independiente puede ayudar a estimar errores donde el resultado posterior es incierto. El diseño debe respetar los controles existentes y documentar cambios simultáneos de política.

El análisis retrospectivo tiene un problema de selección. Las compras aprobadas pueden generar disputas observables, mientras que muchas rechazadas carecen de resultado posterior. Por ello, comparar únicamente pérdidas registradas entre aprobadas puede favorecer políticas más restrictivas aunque reduzcan ventas legítimas. Una evaluación con muestras revisadas y estimaciones explícitas de incertidumbre ayuda a valorar ese efecto. El resultado depende del periodo de maduración de las disputas y de los cambios en el comportamiento de compradores y comercios.

El dato de 27.000 millones se refiere a fraude que Visa estima haber ayudado a prevenir. Una operación sospechosa puede estar sujeta a varios controles en el mismo recorrido. Sumar estimaciones de cada control podría contar varias veces el mismo importe. Para atribuir una contribución marginal se necesita definir qué habría ocurrido con los demás controles presentes y sin la señal adicional. El importe nominal tampoco representa necesariamente la pérdida final que habría soportado una entidad después de recuperaciones.

La infraestructura de autorización tiene una finalidad acotada. Una señal puede llegar a tiempo y tener poca utilidad adicional si la decisión ya estaba determinada por otra condición. La disponibilidad del servicio y la calidad de la señal requieren mediciones separadas. Un ensayo debería registrar la proporción de decisiones en que la información cambia el resultado, además de la latencia. El valor marginal depende de esa diferencia y de los costes de los cambios.

La pérdida neta puede diferir entre emisores con carteras distintas. Una comparación agregada necesita ponderaciones estables y un desglose por categoría. Si la mezcla cambia, el promedio puede mejorar aunque cada categoría permanezca igual. Conviene conservar los resultados de cada grupo y explicar qué población representa la media.

Visa explica por separado la [puntuación de fraude](https://www.visa.com/en-us/thought-leadership/risk-fraud/what-is-fraud-scoring) y las [soluciones de autorización](https://www.visa.com/en-us/solutions/fraud-management/payment-authorization). El emisor puede usar una misma puntuación para pedir una comprobación adicional o rechazar el pago. Para estimar el coste de esa elección seguiría los reintentos del mismo comprador en el mismo comercio. Recuperar la venta minutos después cambia tanto la pérdida comercial como la carga de atención.

## La señal no aprueba el pago

Visa estima que Visa Advanced Authorization ayudó a prevenir 27.000 millones de USD de fraude en 2022. La página también describe el papel de los emisores en la autorización, pero no ofrece el detalle de decisiones que conecta una señal de riesgo con un fraude confirmado. [Visa resume su uso de IA en pagos](https://corporate.visa.com/en/sites/visa-perspectives/innovation/thirty-years-of-ai-and-counting.html); el importe es una estimación corporativa agregada, no ahorro neto demostrado para cada participante.

{{ include_html("snippets/analisis-de-empresas/sp500/visa/umbral-operativo.html", anim_shell="on") }}

En una compra concreta, la red puede aportar una señal y el emisor mantiene la decisión de autorizar o rechazar según la relación con su cliente y sus controles. Después hace falta determinar qué ocurrió. Un rechazo puede detener un intento fraudulento, pero también impedir una compra legítima. Una autorización no prueba por sí sola que la transacción sea legítima. Por eso el desempeño de una herramienta de riesgo necesita observación posterior y una referencia de adjudicación.

El gráfico plantea cien decisiones hipotéticas del emisor. Cada escenario cuenta transacciones rechazadas y, dentro de la misma cohorte, rechazos que una revisión posterior confirmó como fraude. La diferencia no confirmada no debe etiquetarse automáticamente como falso rechazo: puede incluir casos aún no investigados. La unidad son transacciones de una muestra con seguimiento y reglas de clasificación consistentes. Ninguno de estos conteos es una tasa publicada por Visa.

Si diez pagos se rechazan y siete quedan confirmados como fraude, el equipo tiene tres decisiones que revisar antes de atribuirles un coste de experiencia. En otro escenario, cinco de seis rechazos se confirman. Una diferencia menor puede parecer mejor, pero solo si la cobertura del seguimiento y la mezcla de operaciones son comparables. Los escenarios no demuestran causalidad y no incluyen fraude que pudo pasar entre las autorizaciones.

El analista debe rastrear por separado la señal, la decisión del emisor, el reclamo del titular y el resultado final de investigación. Para medir falsos rechazos necesita vincular transacciones rechazadas con una fuente válida de resolución, como reintentos verificados o reclamaciones clasificadas, sin asumir que una queja equivale a fraude. Para medir fraude prevenido también necesita una regla explícita del contrafactual: qué habría ocurrido con la misma operación sin la intervención.

La comparación económica debe sumar fraude confirmado evitado y restar revisión, pérdidas trasladadas, abandono de compras legítimas y coste de intervención. Conviene segmentar por canal, comercio, importe y tipo de cliente, y comparar con una población o periodo que use reglas equivalentes. Si cae el fraude confirmado pero aumentan rechazos legítimos y reintentos, la política puede destruir valor. Si mantiene la detección y reduce falsos rechazos frente a un control comparable, el emisor puede considerar ampliar su uso. La cifra agregada de Visa no resuelve esa decisión local.

## El pago de una factura aprobada

En el piloto B2B, una factura aprobada es la condición de entrada. El comprador decide pagar y el agente de BILL puede ejecutar el pago elegible en el portal del proveedor. Billtrust aporta el contexto del portal y Visa las capacidades de confianza descritas por los socios. La ejecución debe corresponder a la instrucción aprobada y producir una confirmación conciliable.

El proceso anterior exigía trabajo manual en el portal. Automatizar la ejecución puede reducir cambios entre aplicaciones y entradas repetidas. También puede crear trabajo cuando la factura contiene discrepancias o el portal rechaza una instrucción. El tiempo relevante incluye resolver esas excepciones y confirmar la conciliación. Una demostración exitosa describe una ruta completa y deja abierta su frecuencia.

El proveedor conserva sus reglas de aceptación. Los intereses de las partes pueden divergir. El comprador busca menos trabajo y control de pagos; el proveedor busca cobro identificado y puntual. Visa puede recibir ingresos por transacciones o servicios aplicables. Un traslado desde otro pago Visa puede aportar poco volumen incremental. El reparto de beneficios depende de acuerdos y de la ruta anterior.

La prueba económica debe registrar facturas elegibles, pagos completados, excepciones y duplicados evitados o corregidos. Conviene distinguir las facturas que ya se pagaban con tarjeta de las que cambian de canal. Un pago adelantado puede mejorar el capital circulante del proveedor y aumentar la necesidad de financiación del comprador. Ese efecto requiere fechas efectivas y condiciones comerciales.

La factura puede incluir condiciones de pago acordadas previamente. Una ejecución correcta respeta importe, proveedor y fecha autorizada. Un pago más rápido carece de valor automático si adelanta una salida de caja que el comprador necesitaba retrasar. La conciliación aporta otra dimensión. El proveedor debe asociar el ingreso con la factura y gestionar diferencias. Registrar el tiempo de ambas partes ayuda a detectar si una reducción de trabajo en cuentas a pagar se convierte en más trabajo en cuentas a cobrar.

La automatización convencional constituye un comparador relevante cuando las facturas tienen formatos estables y reglas conocidas. Una evaluación puede separar ese grupo de los casos con portales y excepciones variables. El agente tendría que justificar su coste adicional en los grupos donde las reglas requieren mayor mantenimiento o más intervención. El ensayo debe contar también las excepciones que vuelven al proceso manual. Una ruta rápida con muchas devoluciones puede resultar más costosa por factura finalmente cerrada.

Supongamos una factura cuya aprobación ya consta en el sistema del comprador. El pago debe seguir la instrucción aprobada, llegar al proveedor correcto y quedar asociado al registro contable. Si hay una discrepancia, el caso necesita una vía de resolución. El tiempo de esa vía forma parte del coste. La publicación del piloto demuestra una transacción completa comunicada por los socios y deja abierta la proporción de facturas que requieren intervención posterior.

Un identificador de factura permite seguir la resolución a través de varias interacciones. Los pagos parciales, devoluciones y correcciones requieren reglas contables explícitas. El indicador operativo puede contar pagos, mientras el indicador económico cuenta facturas cerradas. Mantener ambas series ayuda a explicar divergencias entre actividad y trabajo resuelto.

## Qué demuestra la prueba

Visa presentó un estudio de compras con 22 modelos de 12 laboratorios y 15 situaciones. El 42,8 % de las ejecuciones de prueba falló. El resultado se refiere a selección de compra en escenarios controlados. La población de modelos y situaciones delimita la interpretación. Una tasa de fallo de compra en laboratorio no describe la tasa de pagos fraudulentos o fallidos en la red. [Visa · benchmark](https://investor.visa.com/news/news-details/2026/Visa-Releases-First-of-Its-Kind-Industry-Benchmark-for-AI-Shopping-Almost-Half-of-Test-Runs-Fail/default.aspx)

La prueba de selección y el piloto de facturas miden tareas diferentes. Elegir un producto a partir de una petición abierta requiere interpretar preferencias. Pagar una factura ya aprobada parte de una instrucción más concreta. Las dos tareas pueden requerir confirmaciones y gestión de excepciones. Transferir el porcentaje de una a otra produciría una estimación sin base comparable.

{{ include_html("snippets/analisis-de-empresas/sp500/visa/avisos.html", anim_shell="on") }}

En noviembre Agentic Ready comunicó más de 140 participantes iniciales de aceptación y más de 175 emisores en 45 mercados. Son participantes del programa de preparación y pruebas. Una institución puede participar sin procesar todavía un volumen comercial relevante. El comunicado corregido es la referencia para esas cifras. Conviene esperar volúmenes y cohortes estables para evaluar adopción real. [Visa · Agentic Ready](https://investor.visa.com/news/news-details/2026/CORRECTING-and-REPLACING-Visa-Expands-Agentic-Ready-to-Help-Scale-Trusted-AI-Commerce-Globally/default.aspx)

La actividad de red ofrece contexto para la escala. En el ejercicio fiscal 2026 Visa procesó 281.000 millones de transacciones. El cierre fue el 30 de septiembre. La cifra abarca la red y precede al anuncio del piloto de octubre. No sirve como denominador de una tasa de pagos mediante agentes. El informe no ofrece una serie separada de ingresos de ese canal.

El benchmark de compras utiliza escenarios preparados para observar cómo responden modelos ante peticiones de compra. Las diferencias entre escenarios importan cuando se interpreta el porcentaje agregado. Una tarea con restricciones explícitas puede comportarse de forma distinta a una con preferencias incompletas. La composición de la prueba influye en la media. Para trasladar el resultado a un servicio concreto haría falta conocer la distribución real de tareas y los criterios usados para declarar una ejecución correcta.

El programa Agentic Ready reúne participantes de aceptación y emisores con funciones diferentes. Un participante puede validar su preparación para recibir instrucciones y otro estudiar cómo autorizar pagos. Los mercados tampoco representan una unidad de volumen. Para comparar avances sería útil una serie de operaciones elegibles y completadas bajo una definición estable. La incorporación de nuevas instituciones puede ampliar cobertura sin modificar todavía el uso medio de cada institución participante.

Una muestra de compras de prueba tiene criterios de éxito definidos por su diseño. Una factura empresarial tiene condiciones contractuales y un estado contable que puede verificarse después del pago. La mezcla de tareas del benchmark no representa automáticamente la mezcla comercial del piloto. Para construir una estimación aplicable habría que observar solicitudes reales, agruparlas por tipo y medir resultados durante un periodo comparable. Las cifras de participación de Agentic Ready tampoco sustituyen esos resultados.

Una demostración aporta evidencia sobre la posibilidad técnica dentro de sus condiciones. Una muestra representativa aporta información sobre frecuencia y dispersión. Ambas son útiles en etapas distintas. Para presupuestar una operación recurrente se necesita conocer también la carga durante periodos de mayor demanda y los tiempos de resolución de incidencias.

## De la actividad a los ingresos

El 10-K de Visa registra 45.903 millones de USD de ingresos netos en FY2026. El informe atribuye la evolución principalmente al volumen transfronterizo, las transacciones procesadas y el volumen nominal de pagos, con compensación parcial de incentivos a clientes. Estos motores afectan al conjunto de la red. El documento no asigna ingresos a los dos casos examinados. [Visa · 10-K FY2026](https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm)

{{ include_html("snippets/analisis-de-empresas/sp500/visa/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/sp500/visa/escala.html", anim_shell="on") }}

El valor evitado de fraude tampoco equivale a ingresos de Visa. Las pérdidas se reparten entre participantes según el tipo de operación y sus acuerdos. Un servicio de riesgo puede tener precio propio o formar parte de una relación comercial más amplia. Para estimar la contribución de Visa harían falta ingresos incrementales, costes del servicio e incentivos asociados. Las cifras públicas no proporcionan ese puente.

Para el comprador B2B, un ahorro de tiempo puede liberar capacidad sin reducir plantilla. Para el proveedor, identificar el pago puede reducir trabajo de conciliación. La medición conjunta debe evitar sumar una transferencia de financiación como beneficio nuevo. Cada empresa puede medir su propio coste y documentar efectos que recaen sobre la otra. La decisión de ampliar depende también del coste de integración.

Una serie de ingresos de red puede crecer aunque un piloto no aporte transacciones nuevas. Para atribuir valor al canal se necesita conocer el volumen verdaderamente incremental y el ingreso neto por operación después de incentivos. Los costes de soporte y riesgo también pueden aumentar. El contraste con rutas previas permite distinguir migración de actividad adicional. Las cuentas consolidadas por sí solas no resuelven esa pregunta.

Los ingresos de la red reflejan servicios y actividad de alcance mucho mayor que el piloto. Una transacción puede generar distintos componentes de ingreso según su ruta y características. Los incentivos a clientes reducen los ingresos netos reportados. Por eso multiplicar el importe de facturas por una tasa comercial genérica produciría una aproximación poco defendible. Una estimación incremental necesitaría el ingreso neto aplicable a la ruta concreta y el volumen que no habría pasado antes por Visa.

El volumen de pagos y las transacciones procesadas tampoco son medidas intercambiables. El primero suma valores monetarios y el segundo cuenta operaciones bajo las definiciones de Visa. Una mezcla con facturas mayores puede elevar el importe sin aumentar proporcionalmente el número de operaciones. Para evaluar margen hacen falta ambos datos y los costes de prestar el servicio. Los cambios de moneda y de geografía pueden influir en comparaciones entre periodos.

En el informe anual, los incentivos a clientes reducen los ingresos netos reportados. Una nueva relación puede aumentar volumen y requerir incentivos adicionales. Para valorar el efecto de un canal importa el margen después de esas condiciones y del coste de operar el servicio. Si el mismo pago antes utilizaba Visa por otra vía, contar todo el importe como actividad nueva exageraría el efecto. Una comparación de rutas anteriores permite estimar la parte incremental.

Para una estimación de contribución se puede construir un puente desde volumen incremental hasta ingreso neto y coste. El primer paso identifica operaciones que habrían seguido otra red o canal. El segundo aplica las condiciones económicas pertinentes. El tercero resta soporte, procesamiento y otros costes adicionales. El resultado depende del contrato concreto y de la mezcla de operaciones.

## Dos pruebas económicas

Para una prueba de riesgo hipotética, supongamos un millón de compras al mes. Una mejora evita 80 pérdidas adicionales de 60 USD cada una. El beneficio bruto es 4.800 USD. Si también genera 100 rechazos legítimos adicionales con coste económico de 25 USD y el servicio cuesta 2.000 USD al mes, el saldo es 300 USD. Estas cifras son supuestos editoriales y no resultados de Visa.

Con 120 rechazos legítimos adicionales el saldo cae a −200 USD. El equilibrio se sitúa en 112 rechazos con los demás supuestos constantes. El coste por rechazo representa margen perdido y fricción valorados por el participante, no el importe total de la compra. Si cambia el reparto de pérdidas, debe repetirse el cálculo para cada empresa. Las decisiones requieren pérdidas maduras y una comparación equivalente.

{{ include_html("snippets/analisis-de-empresas/sp500/visa/coste.html", anim_shell="on") }}

## El coste de procesar una factura

Para el piloto, supongamos 5.000 facturas mensuales, cuatro minutos netos recuperados por factura y 30 USD por hora. La capacidad vale 10.000 USD. Con costes incrementales de 8.000 USD, el saldo es 2.000 USD. Si solo se recuperan tres minutos, el valor es 7.500 USD y el saldo −500 USD. El equilibrio es 3,2 minutos por factura bajo estos supuestos.

{{ include_html("snippets/analisis-de-empresas/sp500/visa/resultado.html", anim_shell="on") }}

El tiempo neto debe descontar revisiones, incidencias y conciliación. Si las horas liberadas quedan ociosas, el valor de capacidad puede superar el ahorro financiero realizable. El coste debe incluir integración, soporte y cualquier gasto incremental de pago. Una alternativa con reglas puede lograr parte del mismo resultado. El ensayo debe comparar costes por factura cerrada bajo las mismas condiciones.

El ejemplo de riesgo cambia de signo cuando aumenta el coste de los rechazos legítimos. Si el margen perdido fuese diferente entre comercios, el mismo número de rechazos tendría otra valoración. También puede variar la pérdida neta por fraude después de recuperaciones. Una sensibilidad útil cambia esos dos supuestos por separado. El umbral obtenido pertenece al participante y al periodo elegidos. Para decidir, ese participante debe observar resultados maduros y comparar categorías similares.

En facturas, el ahorro de capacidad depende de cuántas solicitudes terminan sin trabajo posterior. Supongamos que los minutos brutos se recuperan en el portal y que una parte vuelve como revisión. El saldo debe usar los minutos después de esa revisión. Los costes fijos de integración pesan más cuando el volumen es pequeño. Si el volumen cambia, hay que recalcular el punto de equilibrio. La comparación puede realizarse con facturas del mismo tipo y complejidad.

Para la prueba de riesgo conviene valorar por separado el fraude evitado, el margen de las compras legítimas y el coste del servicio. Una pérdida evitada puede recuperarse parcialmente por otros medios. El valor incremental depende de lo que habría ocurrido sin el cambio. Para facturas, conviene medir tiempo hasta cierre y coste de excepciones por separado. Ambos ejemplos cambian de signo cuando una hipótesis cruza su umbral, lo que permite contrastarlos con datos internos.

El escenario de riesgo supone que los 80 casos representan pérdidas adicionales evitadas. Si algunos habrían sido detenidos por otro control, su valor incremental disminuye. Con 70 casos de 60 USD, manteniendo 100 rechazos y 2.000 USD de coste, el saldo sería −300 USD. La prueba necesita identificar ese solapamiento antes de atribuir el resultado.

## Visa mide primero la señal y después el pago

Las herramientas antifraude de Visa y sus pruebas de comercio con agentes actúan en momentos distintos del pago. Un sistema de autorización de tarjetas puntúa una transacción en milisegundos, mientras que una prueba de pago de facturas con agentes inicia un pago empresarial ya aprobado por un portal de proveedores. [La descripción de detección de fraude de Visa](https://www.visa.com/en-us/solutions/fraud-management/fraud-detection) explica la puntuación en tiempo real. [La carta del director general de 2026](https://annualreport.visa.com/chairman-and-ceo-message/default.aspx) dice que casi 50 socios de IA están activos con Visa Intelligent Commerce, pero reconoce que las transacciones de agentes todavía son pequeñas frente al negocio total. La decisión es separar la puntuación antifraude consolidada del volumen temprano de pagos con agentes, sin mezclar ambos datos en una historia de adopción.

Durante la provisión de un token, [Visa Provisioning Intelligence](https://www.visa.com/en-us/products/visa-provisioning-intelligence) devuelve al emisor una puntuación de riesgo de dos dígitos y Visa afirma que detecta catorce veces más fraude que las puntuaciones de los solicitantes. Es una comparación comunicada por la empresa, no un resultado universal de reducción de pérdidas. El mecanismo puede ayudar al emisor a distinguir una configuración legítima de cartera de credenciales comprometidas antes de que el token se use. La alternativa son las reglas existentes del emisor o un reto más estricto. Para medir el valor, registre fraude confirmado, falsos positivos y abandono del cliente por emisor y canal, con definiciones y ventanas de observación iguales.

[La visión general de riesgo de Visa](https://www.visa.com/en-us/products/visa-risk-models-cards) describe una cadena de controles que incluye tokenización, autenticación y autorización. [Visa Token Service](https://usa.visa.com/dam/VCOM/global/products/documents/visa-token-service-fact-sheet.pdf#page=2) sustituye el número principal de cuenta por una credencial digital que puede restringirse por dispositivo o comercio. Los controles separados explican por qué una sola puntuación no gobierna toda la decisión. Si una puntuación bloquea a un cliente legítimo, también importan las llamadas y los costes de disputa. Si la tokenización limita la exposición de credenciales, su efecto debe medirse como reducción de riesgo, sin contar cada token emitido como fraude evitado.

Los pagos con agentes agregan preguntas de identidad y permiso. [El programa de registro de agentes externos de Visa](https://partner.visa.com/site/programs/third-party-agent-registration.html) pide a los proveedores de servicios de pago que aclaren los flujos de procesamiento y se registren mediante un patrocinador cliente de Visa. [Trusted Agent Protocol](https://corporate.visa.com/en/sites/visa-perspectives/newsroom/visa-unveils-trusted-agent-protocol-for-ai-commerce.html) describe señales que ayudan a reconocer un agente autorizado. Estos mecanismos crean un límite auditable, pero no demuestran que la compra beneficie al comprador. Deben seguir visibles la aprobación del cliente, el límite de gasto, el comercio, el importe y el recibo final. Pagar manualmente en el portal tarda más, pero ya incluye un punto de confirmación humana.

La decisión empresarial es permitir que los agentes ejecuten tareas de pago acotadas y preaprobadas, conservando la autorización del emisor y la gestión de excepciones. Compare el coste por factura completada correctamente con un proceso manual equivalente. Incluya autenticación fallida, pagos duplicados, rechazo del proveedor, soporte al cliente y revisión antifraude. Mantenga el inicio de factura separado de la señal de riesgo de la red porque sus denominadores son distintos. Las declaraciones públicas de Visa describen controles técnicos y alianzas, pero no publican el volumen de transacciones de la prueba ni el ahorro neto.

Una prueba justa cubriría tanto el uso ordinario como el adversarial. Use un periodo fijo e incluya datos alterados del beneficiario, cambios de importe, solicitudes repetidas y correcciones legítimas. Registre si se puede detener al agente, si el emisor puede ver su identidad y si la empresa puede reconstruir la autorización. Las puntuaciones de riesgo son insumos, no prueba de que el control funcionara en cada segmento. Si aumentan los rechazos falsos o el proveedor debe repetir trabajo, la vía manual puede seguir siendo más barata y segura en esa categoría. La ampliación debe seguir resultados observados por tipo de pago, sin extrapolar desde provisión de tokens a todo el comercio con agentes.

## Gobierno y condiciones para ampliar

La evaluación futura necesita separar participación, volumen y resultado. Los participantes de un programa indican interés o preparación. Las transacciones completadas muestran uso. El coste por resolución y las pérdidas muestran economía. Una expansión puede avanzar en una dimensión mientras otras permanecen sin medir. Publicar definiciones estables permitiría comparar periodos y detectar cuándo cambia la mezcla de operaciones.

Hasta 2028, una señal convincente sería una serie de pagos recurrentes por agentes con tasas de ejecución correcta, excepciones y coste comparable al proceso anterior. En riesgo, sería una evaluación que muestre pérdidas y aceptación con poblaciones equivalentes. Las cifras del piloto y la estimación histórica cumplen funciones distintas. Ninguna permite calcular hoy una contribución aislada al beneficio de Visa.

La decisión de seguir ampliando debería poder revertirse cuando empeora la calidad. El equipo necesita observar excepciones tardías y reclamaciones, y asignarlas a la versión que originó el pago. Los costes de seguimiento forman parte del caso económico. La hipótesis queda refutada si el trabajo total o las pérdidas superan la mejora esperada. La información pública permite definir esa prueba y deja su resultado pendiente.

Una revisión periódica debe asignar responsables para cada dato. El emisor puede observar decisiones y disputas; el comercio conoce parte del margen perdido y de las compras completadas. La red puede agregar medidas dentro de su ámbito y mantener definiciones consistentes. En el piloto, comprador y proveedor deben poder reconciliar identificadores e importes. La información compartida necesita límites de acceso apropiados. Una discrepancia sin propietario puede permanecer abierta y consumir el ahorro previsto.

Una decisión de ampliar debe fijar criterios antes de observar los resultados. El equipo puede exigir que las pérdidas no empeoren más allá de un límite acordado y que el coste por resolución disminuya. Para el piloto puede exigir pagos conciliados y un máximo tolerable de excepciones. Cada criterio necesita una ventana de observación y una respuesta si se incumple. Sin esas condiciones, una demostración favorable puede repetirse sin resolver la economía del conjunto.

Una ampliación prudente conserva la capacidad de detener una ruta cuando se detectan errores de conciliación o una degradación de calidad. La revisión debe incluir pagos que parecen correctos al ejecutarse y se devuelven después. Los responsables necesitan distinguir cambios en el modelo, condiciones comerciales y composición de clientes. Registrar la versión y el periodo permite investigar diferencias. Una mejora sostenida exige que los resultados sigan siendo favorables cuando se incluyan esas incidencias tardías.

El responsable financiero debe distinguir ahorro realizado, capacidad disponible y coste evitado futuro. Cada categoría requiere una evidencia diferente. Una reducción de horas puede servir para absorber crecimiento sin reducir el gasto actual. Registrar la decisión de capacidad permite revisar después si el beneficio previsto llegó a materializarse.

La ampliación requiere responsables claros. El emisor gobierna su decisión de autorización y debe observar resultados de riesgo y aceptación. Visa puede evaluar la calidad y disponibilidad del servicio dentro de su alcance. El comprador aprueba la factura y conserva responsabilidad por sus instrucciones. El proveedor define las condiciones de aceptación. La evidencia de ejecución y conciliación permite investigar discrepancias sin atribuir toda la responsabilidad a un solo actor.

[Ver todos los análisis](../index.md)
