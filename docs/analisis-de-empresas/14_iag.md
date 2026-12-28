---
title: "IAG: quién decide dónde aparca el avión cuando peligra una conexión"
description: "Cómo British Airways usa itinerarios de conexión para asignar puestos y qué habría que medir para comprobar el resultado."
lang: es
seo_title: "IAG: quién decide dónde aparca el avión cuando peligra una conexión"
date: 2026-12-03
date_modified: '2026-12-27'
video_date: 2026-12-21
video: 14_iag-video.mp4
video_poster: 14_iag-video.jpg
video_title: "IAG: quién decide dónde aparca el avión cuando peligra una conexión"
video_summary: "Cómo British Airways usa itinerarios de conexión para asignar puestos y qué habría que medir para comprobar el resultado."
video_duration: PT132.333333S
video_captions: 14_iag-video-visual-text.vtt
video_transcript: 14_iag-video-transcript.html
video_chapters:
- name: "Nueve minutos deciden el enlace"
  start: 0
  end: 11.033333
- name: "La espera cambia de avión"
  start: 11.033333
  end: 22.066667
- name: "Cien vuelos con conexiones"
  start: 22.066667
  end: 33.1
- name: "El dato de British Airways"
  start: 33.1
  end: 44.133333
- name: "Dos relojes que pueden solaparse"
  start: 44.133333
  end: 55.166667
- name: "La inversión en resiliencia"
  start: 55.166667
  end: 66.2
- name: "El tamaño de la red"
  start: 66.2
  end: 77.2
- name: "Tres medidas de puntualidad"
  start: 77.2
  end: 88.233333
- name: "La prueba entre vuelos comparables"
  start: 88.233333
  end: 99.233333
- name: "Un último control en el camino"
  start: 99.233333
  end: 110.266667
- name: "Diez conexiones para cubrir costes"
  start: 110.266667
  end: 121.3
- name: "El pasajero y el siguiente avión"
  start: 121.3
  end: 132.333333
---

# IAG: quién decide dónde aparca el avión cuando peligra una conexión

{{ include_html("snippets/analisis-de-empresas/iag/laboratorio.html", anim_shell="on") }}

_Corte de evidencia: 21 de diciembre de 2026._

## La decisión llega antes que el avión

Un avión llega tarde a Heathrow. La pasajera de la fila 12 tiene una conexión ajustada. Su vecino de asiento termina el viaje en Londres. Acercar el avión a la puerta del siguiente vuelo puede cambiarle el día a ella. Para él quizá suponga unos minutos más de espera hasta que se libere el puesto. Y otro avión que necesita ese mismo espacio aún está en el aire.

**La tesis.** La ventaja que British Airways puede sacar de los itinerarios depende de que todavía haya dos opciones viables cuando llega el dato. Si solo queda un puesto compatible, incluso una predicción perfecta de quién perderá el enlace tiene escaso valor para aparcar el avión. Puede tener mucho valor para preparar la asistencia en tierra. Son decisiones distintas.

British Airways atribuye **160.000 minutos de retraso evitados** a una aplicación que incorpora en tiempo real los viajes de continuación al asignar puestos. La aerolínea documenta qué información usa. Queda por averiguar cuántas veces cambió la decisión y cuántos pasajeros llegaron a su siguiente vuelo gracias a ese cambio. [British Airways, mayo de 2025][I1]

<figure>
  <img src="/assets/images/iag/heathrow.jpg" width="1440" height="1080" loading="lazy" decoding="async" alt="Dos Boeing 787-9 de British Airways estacionados en Heathrow junto a una pasarela y vehículos de tierra">
  <figcaption><strong>Heathrow, Terminal 5.</strong> Desde la plataforma se ven los aviones y la distancia entre ellos. Falta el dato que puede cambiar la asignación. ¿Adónde va después cada pasajero?<br><small><a href="https://commons.wikimedia.org/wiki/File:Two_British_Airways_Boeing_787-9_on_stand_at_London_Heathrow.jpg">Tvcameraop</a> · 2020-03-16 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Tamaño reducido</small></figcaption>
</figure>

## Cómo influye el puesto de estacionamiento en una conexión

British Airways dice que una aplicación asigna puestos en Heathrow usando en tiempo real los itinerarios de continuación y le atribuye 160.000 minutos de retrasos evitados. [El comunicado de puntualidad de la aerolínea](https://mediacentre.britishairways.com/pressrelease/details/22785) explica el mecanismo, aunque no publica cuántas veces cambió la decisión de puesto ni qué conexiones se conservaron. Esa ausencia impide reconstruir la parte del resultado que corresponde a la herramienta.

{{ include_html("snippets/analisis-de-empresas/iag/umbral-operativo.html", anim_shell="on") }}

La decisión ocurre antes de que el avión llegue a plataforma. El equipo puede elegir entre varios puestos factibles, considerando conexiones, equipaje, distancia y la ocupación prevista. Una recomendación puede no usarse porque la seguridad, la disponibilidad o una restricción local prevalece. Si se aplica, quizá proteja una conexión y traslade minutos de espera a otra aeronave. El dato de BA no identifica esos cambios ni demuestra que cada decisión sugerida acortara el viaje de una persona.

Para probar el mecanismo, BA podría contar vuelos entrantes con pasajeros en conexión y al menos dos puestos viables. Por cada cien vuelos elegibles anotaría el puesto recomendado, el asignado, si la recomendación fue aceptada y el motivo de rechazo. El denominador de adopción sería esos cien vuelos, no todos los vuelos de Heathrow. Después enlazaría la asignación con pasajeros que embarcaron en su vuelo de continuación y con la demora impuesta al resto de la plataforma. Una comparación por franjas similares, manteniendo restricciones y congestión visibles, permitiría observar si el cambio mejora la conexión sin empeorar la operación total.

El gráfico presenta cuántos cambios de puesto con recomendación se supondrían por cada cien llegadas elegibles, frente a una referencia hipotética de cinco cambios manuales. No estima los 160.000 minutos ni identifica una tasa real de uso. Más cambios solo serían útiles si las conexiones realmente mejoran y el retraso no se transfiere a otros vuelos. Si hay treinta cambios y no aumenta el embarque a tiempo, la intervención podría añadir trabajo sin beneficio. Una cohorte de vuelos con trazas de recomendación, decisión, embarque y efectos colaterales cambiaría la conclusión. Para hablar de retorno habría que añadir costes de integración y personal, además del contrafactual de demora por vuelo.

## Quién tiene la última palabra en la Terminal 5

El plano de puestos empieza a tomar forma horas antes de la llegada. El manual de Heathrow distingue dos niveles de autoridad. British Airways gestiona la asignación diaria en la T5. La unidad de operaciones de aeronaves del aeropuerto (AOU) conserva la autoridad general. Las asignaciones de BA llegan a la AOU a través de IDAHO y TMS. La unidad las valida antes de su publicación y Heathrow puede modificarlas. El aeropuerto también contrasta las dimensiones del avión y del puesto con una base de datos. [Heathrow, manual de aeródromo, §14.2.1–4][I13]

Pensemos en la misma llegada en dos momentos. A primera hora, el vuelo de conexión de la pasajera de la fila 12 sale de un edificio próximo al puesto previsto. Durante el descenso, ese vuelo cambia de puerta. La reserva sigue siendo correcta y, sin embargo, el recorrido que justificaba la asignación ha cambiado. Una recomendación útil debería indicar con qué versión del plan se calculó y qué alternativa seguía libre cuando la recibió el equipo.

El pasajero puede tener que cambiar de terminal y pasar un control de seguridad. Su maleta sigue otro circuito. Conviene medir por separado si llega a la puerta a tiempo y si el equipaje viaja en el mismo avión. En el ejemplo, cambia el puesto del primer avión y observa qué ocurre con el segundo. [Guía de conexiones de Heathrow][I14]

{{ include_html("snippets/analisis-de-empresas/iag/stand-choice.html", anim_shell="on") }}

## Un grupo, varios procesos operativos

British Airways e Iberia constituyeron el grupo mediante su fusión en enero de 2011. IAG incorporó Vueling en 2013 y Aer Lingus en 2015. El grupo también incluye LEVEL, IAG Loyalty e IAG Cargo. IAG reportó 33.213 millones de euros de ingresos y 5.024 millones de resultado de explotación antes de excepcionales en 2025. En una red de conexiones se vende el itinerario completo, mientras aviones, tripulaciones, puestos y franjas horarias tienen restricciones locales. IATA formaliza el intervalo mínimo estándar para transferir pasajero y equipaje entre vuelos. Ese umbral limita qué conexiones pueden programarse. La decisión de tierra responde a lo que sucede ese día. [IAG, historia societaria][I2] · [IAG, perímetro actual][I3] · [IAG, cuentas 2025, destacados financieros][I4] · [IATA, tiempos mínimos de conexión][I5]

La base digital precede a la capa predictiva. British Airways atribuyó parte de la mejora de 2025 a la modernización de sistemas de facturación, planificación de vuelos y control de carga. El comunicado de mayo enmarca las herramientas en una inversión de 100 millones de libras en resiliencia operativa, junto con cambios de prácticas en Heathrow y 600 puestos operativos adicionales. Con menos fallos de sistemas y más capacidad del equipo para actuar, una misma alerta puede tener efectos distintos. [IAG, cuentas 2025, British Airways][I6] · [British Airways, mayo de 2025][I1]

{{ include_html("snippets/analisis-de-empresas/iag/capital-publicado.html", anim_shell="on") }}

## Dónde empieza la IA y dónde termina la evidencia

En 2023, dos años antes del anuncio de los 160.000 minutos, BA ya explicaba a los inversores cómo usaba Mission Control para ver aviones y vehículos en tiempo real y anticipar cambios en el plan de puestos pensando en conexiones y equipaje. En esa misma intervención, Pathfinder combinaba meteorología, control aéreo, capacidad y conexiones para anticipar retrasos. Había coordinación digital antes de la cifra que hoy se atribuye a la aplicación. [IAG, transcripción del Capital Markets Day 2023, p. 39][I15]

El comunicado de 2025 vuelve a distinguir asignación de puestos y predicción de rutas en riesgo. Sería tentador unir los nombres de 2023 con las dos herramientas de 2025. Faltan una identificación expresa de las versiones y el historial de despliegue. Esta distinción cambia el punto de partida de la evaluación. Comparar la aplicación con una pizarra en blanco podría atribuirle ventajas de las que BA ya disponía. [BA, herramientas de resiliencia][I1] · [IAG, demostración operativa][I15]

| Pregunta | Evidencia publicada | Prueba que falta |
|---|---|---|
| ¿Qué llega al sistema? | Itinerarios de continuación del vuelo entrante | Antigüedad del dato y tratamiento de cambios de última hora |
| ¿Qué se predice? | BA describe por separado rutas en riesgo de retraso | Si una predicción alimenta la asignación de puestos y con qué error |
| ¿Qué se optimiza? | La compañía vincula la asignación con los enlaces | Cómo pondera espera, pasajeros, equipaje y otras llegadas |
| ¿Quién puede intervenir? | BA asigna en T5 y Heathrow valida y puede anular | Registro de recomendaciones, cambios humanos y anulaciones |

**Una explicación alternativa.** Bastaría una regla que contara los viajeros con poco margen para cada puerta y ordenara los puestos compatibles por distancia. Un modelo aprendido podría aportar algo adicional si estimara mejor cuánto tarda cada recorrido según la congestión. La comparación interesante enfrentaría esa regla sencilla y el sistema real con el mismo inventario de puestos. La información pública no identifica el algoritmo de asignación, sus datos de entrenamiento ni una mejora atribuible al aprendizaje automático.

La arquitectura del aeropuerto sí permite localizar una frontera. IDAHO y TMS forman parte del recorrido documentado de la asignación. El manual no describe una conexión directa entre la aplicación de BA y esos sistemas. Para reconstruir un caso concreto pediríamos tres registros con hora y versión del plan. El primero capturaría las opciones visibles al equipo, el segundo la asignación enviada y el tercero la validación del aeropuerto. Una diferencia entre los dos últimos puede deberse a una intervención de Heathrow. Catalogarla como error del modelo distorsionaría la evaluación. [Heathrow, §14.2][I13]

## Los 160.000 minutos necesitan un reloj

Supongamos que un avión con cien pasajeros sale diez minutos antes gracias a un cambio de puesto. En el registro de la aeronave hay diez minutos de diferencia. Si cada viajero recuperara los mismos diez minutos al llegar a destino, sumarían mil minutos de pasajeros. Si una sola persona evita pasar la noche en Londres, el efecto más valioso del cambio podría quedar fuera de ambas cuentas. **El ejemplo es hipotético.** La nota de BA no aclara qué reloj utiliza, durante cuánto tiempo acumuló el ahorro o cómo estimó el retraso que habría ocurrido sin la aplicación. [BA, 14 de mayo de 2025][I1]

Una forma de auditar el dato sería pedir al equipo que reconstruyera primero un solo vuelo. ¿A qué hora se congeló el plan anterior? ¿Había otro avión esperando? ¿Cuántas personas embarcaron antes del cierre? Después habría que repetir el cálculo para todos los vuelos elegibles, incluidos aquellos en los que la herramienta no cambió nada o empeoró la espera. Elegir solo las intervenciones afortunadas inflaría el ahorro.

La misma nota atribuye otros 243.000 minutos a un programa meteorológico. Una tormenta puede retrasar la llegada que después obliga a cambiar de puesto. Antes de agregar los dos ahorros habría que saber si comparten vuelos, intervalos y una misma referencia de retraso. Tampoco conocemos la parte de los 100 millones de libras de inversión que corresponde a la aplicación. Dividir el presupuesto completo por los minutos de una sola herramienta daría un coste sin interpretación económica. [BA, resiliencia operativa][I1]

## Qué mide cada mejora de puntualidad

{{ include_html("snippets/analisis-de-empresas/iag/punctuality.html", anim_shell="on") }}

La paradoja de la fila 12 es que su avión de continuación podría salir exactamente a la hora prevista sin ella. En el registro de salidas sería un éxito. Para entender su viaje necesitamos saber si embarcó. Las tres series del gráfico cambian de perímetro y el 86 % de Heathrow que comunicó BA cubre un solo trimestre. Heathrow incluye vuelos de BA y, por tanto, comparte parte de la muestra que queremos evaluar. EUROCONTROL también documentó menos regulaciones de flujo por meteorología que en 2024. Un año más benigno puede mejorar las tres series a la vez. [IAG, resultados de BA][I6] · [BA, red principal][I7] · [BA, primer trimestre][I1] · [EUROCONTROL, figura 8][I8] · [Balance de 2025][I9]

El límite se volvió visible en 2026. A septiembre, la capacidad de IAG en asientos-kilómetro disponibles bajó un 0,2 % interanual, frente al crecimiento inicial previsto de alrededor del 3 %. El grupo citó cancelaciones ligadas al conflicto en Oriente Medio, disponibilidad de aviones por problemas de motores y disrupción del control aéreo. Una herramienta puede ayudar a reasignar un avión o avisar antes. Esas decisiones siguen sujetas a la capacidad de operar el vuelo y a las autorizaciones de la red. [IAG, resultados 9M 2026, capacidad operada][I10]


## Qué se puede compartir con otra aerolínea

El programa IAGi sí deja un rastro de transferencia de aprendizaje. Aer Lingus probó AISmartPlan con restricciones reales de vuelo, disponibilidad de aviones y personal. En mayo de 2026 IAG anunció que se estaba desplegando para planificar mantenimiento tras la prueba y que la aerolínea había firmado un acuerdo comercial plurianual. El responsable de planificación afirmó que tareas diarias que llevaban horas podían hacerse en minutos. La nota no cuantifica la cobertura del despliegue ni publica indisponibilidad evitada. Es una decisión de programación de trabajo. En otro documento IAG describe el Engine Optimisation System desarrollado por IAG.ai, también ligado a Aer Lingus, para el coste del ciclo de vida de motores. Las fuentes presentan productos y decisiones diferentes. [IAG, acuerdo AISmartPlan][I11] · [IAG, presentación de resultados 1S 2025][I12]

El informe de 2025 explica que el sistema de motores combina exigencias regulatorias, disponibilidad de piezas y mano de obra para programar mantenimiento. Dos herramientas pueden competir por el mismo recurso aunque optimicen tareas distintas. Si una revisión de motor ocupa el único turno con personal cualificado, la programación diaria tiene que incorporar ese compromiso. Para acreditar una integración pediríamos ver cómo una tarea aprobada en un sistema bloquea capacidad en el otro. [IAG, transformación][I18]

Otra aerolínea podría reutilizar el método de evaluación de Heathrow. En mantenimiento, adelantar una tarea puede evitar que un avión quede fuera de servicio mañana o puede ocupar hoy el único equipo disponible para otra reparación. Una planificación más rápida libera tiempo del planificador. La disponibilidad de la flota exige además piezas, personal y una ventana de trabajo. Contaríamos horas de planificación por separado de las horas de avión recuperadas y comprobaríamos qué otra tarea cambió de fecha.

## Quién responde por una mala asignación

El informe anual de 2025 identifica un comité de gobierno de IA del grupo y comités equivalentes en las compañías operativas. Es una estructura para evaluar iniciativas. El informe no ofrece el expediente de aprobación de esta aplicación, los umbrales de intervención ni la identidad de la persona que revisa una asignación concreta en BA. La autoridad de Heathrow sobre el puesto y el gobierno de la tecnología dentro de IAG resuelven problemas diferentes. [IAG, gestión de riesgos, p. 86][I16] · [Heathrow, §14.2][I13]

**Controles que proponemos.** Para comparar recorridos, el equipo podría empezar con recuentos por vuelo de continuación y margen disponible. Habría que justificar cuándo necesita identificar a un viajero, quién accede al detalle y cuánto tiempo se conserva el historial. No conocemos los campos que utiliza BA. La evaluación debería comprobar por separado las conexiones que requieren asistencia. Un tiempo de recorrido calculado para quien camina sin ayuda puede ocultar la espera de un vehículo adaptado.

Si se interrumpe la actualización de puertas, la prueba de recuperación consistiría en mostrar la antigüedad del último plan, retirar la recomendación desactualizada y registrar cómo se reasigna el puesto con el procedimiento habitual. Un sistema que solo funciona en días tranquilos puede rendir bien en el promedio y fallar en las horas en que más cuesta perder un enlace.

## Cómo comprobar que más pasajeros enlazan

La prueba útil empezaría por vuelos entrantes con pasajeros en conexión y más de un puesto operativo factible. En bancos de conexiones comparables, se mantendrían las reglas locales y se alternaría la visualización de la recomendación para el equipo autorizado. Se registrarían las alternativas disponibles en ese momento, la recomendación, la decisión efectiva y las razones para cambiarla. El primer resultado sería la proporción de conexiones perdidas por pasajero elegible, con el equipaje observado aparte. Medir también la espera hasta el puesto y los retrasos trasladados al siguiente vuelo evita premiar una conexión a costa de otra. Agrupar por banco o franja ayuda a capturar esa interferencia.

{{ include_html("snippets/analisis-de-empresas/iag/puesto-conexion.html", anim_shell="on") }}

El caso de negocio restaría el coste de operación e integración del sistema del coste evitado de recolocaciones y del tiempo operativo recuperado, usando importes observados y contabilizados una vez. Habría que publicar también los días con restricciones, los vuelos fuera de muestra y la incertidumbre. Solo entonces se sabría si la mejora acompaña a la decisión de asignar puestos o a una mejora general de la operación. [IATA, tiempos mínimos de conexión][I5] · [EUROCONTROL, figura 8 del informe 2025][I8] · [British Airways, mayo de 2025][I1]

Para cada puesto reasignado reconstruiría el recorrido desde el puesto original, incluyendo controles y tiempos de espera. Atribuiría una conexión recuperada al cambio de puesto únicamente si el viajero embarcó y el recorrido alternativo le habría dejado fuera. Las estimaciones más inciertas son las que dependen de unos segundos de cola.

{{ include_html("snippets/analisis-de-empresas/iag/contraste.html", anim_shell="on") }}

## Del enlace recuperado al coste evitado

Si la pasajera de la fila 12 pierde el vuelo, todavía hay una segunda decisión. Puede recibir una alternativa a tiempo para salir esa tarde o pasar la noche en Londres. IAG describe mensajes automáticos y opciones de autoservicio durante las interrupciones. Iberia, Vueling y BA han ampliado estas funciones en la web y WhatsApp. La calidad de la recuperación cambia el valor económico de evitar el problema inicial. Si hay una plaza libre una hora después, el coste marginal será distinto del que tendría que asumir la aerolínea tras perder el último vuelo del día. [IAG, atención al cliente durante incidencias][I17]

Para separar los dos efectos conservaríamos la primera reserva y la hora real de llegada a destino, incluso si el sistema cambia el itinerario antes de que aterrice el avión. De lo contrario, una recolocación temprana podría borrar del recuento una conexión fallida. Publicaríamos dos resultados. El primero mide cuántos viajeros tomaron el enlace original. El segundo mide cuánto tardaron en llegar los que necesitaron una alternativa.

{{ include_html("snippets/analisis-de-empresas/iag/break-even.html", anim_shell="on") }}

El gráfico reparte un coste hipotético de integración y operación entre diez mil viajeros. Los 200 € por enlace ya descuentan los costes adicionales de atender ese viaje. Si las esperas que se trasladan a otros vuelos cuestan otros 400 € en total, el umbral pasa de diez a doce conexiones. Si el ahorro por viajero cae a 100 € y se mantienen esos 400 €, harían falta veinticuatro. Lo decisivo es qué viajeros se benefician y a quién se traslada la espera.

En las cuentas buscaríamos pagos a hoteles y proveedores, transporte, equipaje y costes incrementales de la nueva reserva. Un asiento vacío en un vuelo de BA y un billete comprado a otra compañía pueden resolver el mismo problema a precios muy distintos. Tampoco sumaríamos automáticamente el precio completo del billete original. El pasajero ya lo había pagado. Para valorar la fidelidad futura haría falta observar si vuelve a comprar y comparar su comportamiento con el de viajeros similares.

## Los veinte minutos que cambian una conexión en Heathrow

El análisis de conexiones no puede tratar cada minuto recuperado como un minuto de capacidad reutilizable. En Heathrow, British Airways opera desde las terminales 3 y 5, y el viajero debe llegar a la puerta al menos 20 minutos antes de la salida. Los tiempos mínimos dependen del itinerario y del aeropuerto. La [guía de conexiones de British Airways](https://www.britishairways.com/content/information/airport-information/flight-connections) muestra por qué la decisión de retener o proteger una conexión está limitada por recorrido entre terminales, seguridad, equipaje y cierre de embarque.

Una evaluación de una herramienta de predicción debería empezar por la población de itinerarios que podían conectarse, no solo por quienes llegaron tarde. Para cada caso, se registrarían hora prevista de llegada, puerta asignada, tiempo de traslado, embarque, maleta y vuelo alternativo. El resultado debe separar conexiones salvadas, pasajeros retenidos que finalmente perdieron el vuelo y clientes perjudicados por una demora innecesaria. Si solo se cuenta el número de conexiones protegidas, se oculta el coste de retrasar el avión y el efecto sobre pasajeros ya a bordo.

La alternativa es aplicar umbrales de conexión publicados y escalar excepciones a un equipo coordinador que conozca el estado del vuelo entrante, la ocupación y la siguiente salida. Un modelo aporta algo si anticipa con más precisión qué conexiones pueden alcanzarse y qué demora es proporcionada, con datos disponibles antes de cerrar puertas. La explicación pública de BA ofrece restricciones prácticas, no una medición del desempeño de IAG ni prueba de que una predicción concreta evite costes. La utilidad debe medirse por pasajero y operación, incluyendo equipaje y compensaciones, no solo por puntualidad del vuelo retenido.

También hay que registrar cuándo se tomó la decisión. Una recomendación acertada que llega después de cerrar la puerta no puede salvar esa conexión, aunque el pronóstico haya clasificado bien el riesgo.

El coste de oportunidad incluye conexiones de otros pasajeros que dependen del mismo avión y deben quedar en el balance.

## El resultado que cambiaría la tesis

**Si mejoran los enlaces y se mantiene el resto de la operación**, buscaríamos la ganancia en los vuelos en los que el equipo cambió de puesto a tiempo. Para estimar el efecto total mantendríamos en la comparación todos los vuelos de las franjas asignadas a cada grupo. Comparar únicamente los vuelos reasignados seleccionaría precisamente aquellos en los que el equipo vio un problema.

**Si mejora la puntualidad y se pierden los mismos enlaces**, cobrarían peso las mejoras de sistemas, la dotación de personal y la meteorología. La siguiente pregunta sería si la aplicación redujo el trabajo de coordinación. Eso exige medir tiempo de los equipos y llamadas evitadas, incluso en los vuelos que conservaron su puesto.

**Si llegan más pasajeros y quedan más maletas en tierra**, habría que enfrentar el ahorro en recolocaciones al coste de entregar equipajes y atender reclamaciones. Una noche de hotel evitada y una maleta entregada al día siguiente tienen costes observables. El valor de un minuto recuperado depende además de si libera recursos que se pueden volver a utilizar.

Volvamos a la fila 12. La señal más convincente sería poder seguir su conexión desde el cambio de puerta hasta el embarque y reconstruir qué ocurrió con el segundo avión. BA ha explicado por qué mirar el itinerario antes de aparcar. Para saber cuánto vale hacerlo falta contar también a quienes esperaron por esa decisión.

[I1]: https://mediacentre.britishairways.com/pressrelease/details/22785
[I2]: https://www.iairgroup.com/media/4qxgaavc/iag-annual-report-and-accounts-2024.pdf#page=162
[I3]: https://www.iairgroup.com/about-us/
[I4]: https://www.iairgroup.com/media/vdghgv15/iag-annual-report-and-accounts-2025.pdf#page=4
[I5]: https://www.iata.org/en/publications/manuals/station-standard-minimum-connecting-time-mct/
[I6]: https://www.iairgroup.com/media/vdghgv15/iag-annual-report-and-accounts-2025.pdf#page=48
[I7]: https://mediacentre.britishairways.com/factsheet/details/86/25/43
[I8]: https://www.eurocontrol.int/sites/default/files/2026-05/eurocontrol-annual-network-operations-report-2025.pdf#page=16
[I9]: https://www.eurocontrol.int/sites/default/files/2026-01/eurocontrol-european-aviation-overview-20260123-2025-review.pdf#page=8
[I10]: https://www.iairgroup.com/media/u1raahgn/interim-management-statement-for-the-nine-months-to-30-september-2026.pdf#page=7
[I11]: https://www.iairgroup.com/press-releases/2026/international-airlines-group-iag-strengthens-operational-innovation-with-aismartplan-deployment-at-aer-lingus/
[I12]: https://www.iairgroup.com/media/fjhjg0gj/iag-results-presentation-h1-2025-v_final.pdf#page=21
[I13]: https://www.heathrow.com/content/dam/heathrow/web/common/documents/company/team-heathrow/airside/useful-publications/Airside_Aerodrome_Manual_V10_1.pdf#page=51
[I14]: https://www.heathrow.com/connecting-flights
[I15]: https://www.iairgroup.com/media/ie2jwyfp/iag-capital-markets-day-2023-event-recording-transcript-2.pdf#page=39
[I16]: https://www.iairgroup.com/media/vdghgv15/iag-annual-report-and-accounts-2025.pdf#page=88
[I17]: https://www.iairgroup.com/media/vdghgv15/iag-annual-report-and-accounts-2025.pdf#page=25
[I18]: https://www.iairgroup.com/media/vdghgv15/iag-annual-report-and-accounts-2025.pdf#page=63
