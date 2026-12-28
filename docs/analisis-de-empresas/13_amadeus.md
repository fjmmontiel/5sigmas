---
title: "Amadeus. ¿Quién ejecuta la reserva cuando el viaje empieza en un chat?"
description: "Una reserva y un cambio de vuelo permiten seguir qué sistemas usa Amadeus y qué ingresos pueden atribuirse a cada capa."
date: 2026-12-03
date_modified: '2026-12-27'
lang: es
seo_title: "Amadeus. ¿Quién ejecuta la reserva cuando el viaje empieza en un chat?"
video_date: 2026-12-21
video: 13_amadeus-video.mp4
video_poster: 13_amadeus-video.jpg
video_title: "Amadeus. ¿Quién ejecuta la reserva cuando el viaje empieza en un chat?"
video_summary: "Una reserva y un cambio de vuelo permiten seguir qué sistemas usa Amadeus y qué ingresos pueden atribuirse a cada capa."
video_duration: PT130.766667S
video_captions: 13_amadeus-video-visual-text.vtt
video_transcript: 13_amadeus-video-transcript.html
video_chapters:
- name: "El billete tras la cancelación"
  start: 0
  end: 10.5
- name: "Dos formas de contar un viaje"
  start: 10.5
  end: 21.533333
- name: "El cambio de volumen"
  start: 21.533333
  end: 32.566667
- name: "Lo que midió SkyLink"
  start: 32.566667
  end: 43.6
- name: "Quién responde en el chat"
  start: 43.6
  end: 54.433333
- name: "Los flujos de adquisiciones"
  start: 54.433333
  end: 65.266667
- name: "La confirmación que falta"
  start: 65.266667
  end: 76.3
- name: "Cien solicitudes de cambio"
  start: 76.3
  end: 87.333333
- name: "El coste por cambio correcto"
  start: 87.333333
  end: 98.366667
- name: "El alcance de la investigación"
  start: 98.366667
  end: 109.4
- name: "Otro uso en Finnair"
  start: 109.4
  end: 120.433333
- name: "El vuelo que sí se puede tomar"
  start: 120.433333
  end: 130.766667
---

# Amadeus. ¿Quién ejecuta la reserva cuando el viaje empieza en un chat?

{{ include_html("snippets/analisis-de-empresas/amadeus/laboratorio.html", anim_shell="on") }}

**13 · IBEX 35 e inteligencia artificial · Corte de evidencia: 21 de diciembre de 2026**

Una empleada tiene un vuelo reservado para mañana. La reunión termina más tarde de lo previsto y pide en el chat de trabajo salir por la noche. El asistente encuentra dos alternativas. Una parece más barata, pero la tarifa original puede exigir un suplemento. Antes de confirmar, alguien debe consultar las reglas del billete, comprobar plazas y comunicar el importe final. Después hay que actualizar la reserva y comprobar que el cambio quedó emitido. Si algo falla, la empleada necesita saber quién puede resolverlo.

El ejemplo es hipotético. En septiembre de 2026 Amadeus presentó el cambio voluntario de fecha u hora como primera función disponible de Max for Travelers para clientes Altéa y Nevio. La conversación puede ofrecerla la aerolínea, un tercero o Amadeus. La empresa describe una conexión con los sistemas que conservan las reglas y ejecutan las transacciones. La venta conversacional inicial y la recuperación ante incidencias figuran como ampliaciones. La publicación no identifica una aerolínea que haya procesado un volumen concreto de cambios con esa función. [A1]

**Interpretación propia.** Para evaluar el negocio importa quién cobra por cada servicio y quién soporta el coste cuando hay que corregirlo. Un chat más cómodo puede llevar operaciones nuevas a Amadeus, trasladar operaciones existentes entre canales o aumentar consultas sin elevar reservas. Los resultados financieros permiten observar el negocio agregado. La atribución a una conversación exige seguir la ruta de cada operación.

La hipótesis favorable es que las integraciones permitan completar más cambios válidos con menor coste total por resolución y sostengan ingresos adicionales de software o distribución. La prueba debe incluir los casos que llegan a una persona, los cambios fallidos y las operaciones que ya se habrían realizado por la web. Si el coste por resolución aumenta o las transacciones se desvían a otro proveedor, el crecimiento de conversaciones tendrá un significado económico limitado.

## Dos sistemas pueden participar en un viaje

Amadeus nació como sistema global de distribución, o GDS, creado en 1987 por Air France, Iberia, Lufthansa y SAS. La plataforma comenzó a operar en 1992. En 2000 British Airways y Qantas contrataron Altéa, que amplió la presencia de Amadeus en los sistemas de servicio al pasajero. El folleto de salida a bolsa explica que el proveedor de viajes pagaba por las reservas de distribución y que parte de la tarifa podía financiar incentivos a las agencias. En Altéa figuraban tarifas por pasajero embarcado. Son antecedentes de dos modelos económicos que siguen siendo útiles para leer las cuentas. [A2]

En distribución, una agencia busca una oferta y puede crear una reserva a través de la plataforma. La aerolínea suministra el contenido y puede mantener su propio sistema de inventario y servicio. En Air IT, Amadeus proporciona software que las aerolíneas usan para operaciones como reservas, inventario y atención al pasajero. Altéa y Navitaire New Skies cubren aerolíneas distintas. Un mismo viaje puede pasar por distribución y por el sistema de la aerolínea, o usar solo una de esas capas de Amadeus. [A3][A3], [A4][A4]

<figure>
  <img src="/assets/images/amadeus/herre.jpg" width="1440" height="2025" style="width:100%;max-width:440px;height:auto" loading="lazy" decoding="async" alt="Edificio Herre en Madrid">
  <figcaption><strong>Sede de Amadeus en Madrid.</strong> La compañía reúne dos negocios que miden el mismo viaje de forma distinta.<br><small><a href="https://commons.wikimedia.org/wiki/File:Edificio_Herre_%28Madrid%29_01.jpg">Luis García (Zaqarbal) · Wikimedia Commons</a> · 2014-03-26 · <a href="https://creativecommons.org/licenses/by-sa/3.0/es/">CC BY-SA 3.0 ES</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

Una reserva de agencia puede incluir varias personas y trayectos. Un pasajero embarcado es una persona que efectivamente sube a un vuelo dentro del perímetro definido por Amadeus. Puede haber cancelaciones o cambios entre la reserva y el embarque. Dividir pasajeros entre reservas daría una relación entre dos poblaciones distintas. Para medir cuántas reservas de chat llegan a volarse habría que enlazar los registros de la misma cohorte.

La diferencia cambia también la pregunta sobre el cobro. La distribución puede generar ingresos cuando una agencia utiliza la plataforma según las condiciones comerciales aplicables. El software de aerolínea se remunera mediante contratos que pueden incluir actividad, soluciones adicionales y servicios profesionales. La cuantía media publicada para un segmento incorpora más conceptos que una tarifa individual. No conocemos el contrato de la empleada ni la remuneración de su cambio. [A3]

## Lo que muestran las cuentas

La gestión de 2025 y la de los nueve primeros meses de 2026 publican ingresos y unidades de ambas líneas. La tabla reúne euros corrientes y volúmenes del mismo periodo. Los cocientes son cálculos propios a partir de las cifras publicadas. [A3][A3], [A4][A4]

| Periodo y línea | Ingresos, M€ | Unidades, millones | Cociente aproximado |
|---|---:|---:|---:|
| 2025 · Distribución aérea | 3.119,2 | 484,5 reservas | 6,44 €/reserva |
| 2025 · Air IT Solutions | 2.345,9 | 2.248,6 pasajeros embarcados | 1,04 €/pasajero |
| 9M26 · Distribución aérea | 2.391,5 | 359,2 reservas | 6,66 €/reserva |
| 9M26 · Air IT Solutions | 1.852,0 | 1.708,8 pasajeros embarcados | 1,08 €/pasajero |

El cociente de distribución divide ingresos del segmento entre reservas aéreas de agencia. El de Air IT divide ingresos entre pasajeros embarcados cubiertos por los módulos de reserva e inventario de Altéa o Navitaire New Skies. Ambos sirven para seguir la relación agregada entre facturación y actividad. Air IT incluye además soluciones de aeropuerto y servicios profesionales. En distribución hay ingresos de software para agencias y otras líneas que no dependen directamente del número de reservas. Ningún cociente revela cuánto paga una aerolínea por un cambio concreto ni cuánto conserva Amadeus después de costes. [A3][A3], [A4][A4]

En 2025 la distribución creció un 5,9 % en euros y un 8,0 % a tipo de cambio constante. Las reservas subieron un 2,8 % y el ingreso por reserva un 5,0 % a tipo constante. La compañía atribuye buena parte de la mejora unitaria a renegociaciones, acuerdos nuevos e inflación. En Air IT los ingresos crecieron un 6,4 % en euros y un 8,7 % a tipo constante. Los pasajeros aumentaron un 3,8 % y el ingreso por pasajero un 4,7 % a tipo constante. La venta de soluciones adicionales, Nevio y servicios de aeropuerto y profesionales contribuyeron a esa evolución. [A3]

{{ include_html("snippets/analisis-de-empresas/amadeus/unidades.html", anim_shell="on") }}

En 9M26, comparado con 9M25, los ingresos de distribución aumentaron un 0,6 % en euros y un 2,1 % a tipo constante. Las reservas cayeron un 2,8 %, mientras el ingreso por reserva subió un 5,0 % a tipo constante. Amadeus señaló cancelaciones y perturbaciones del tráfico vinculadas a la inestabilidad en Oriente Medio. El crecimiento unitario reflejó precios y líneas ajenas a las reservas, incluido software para agencias. En Air IT los ingresos subieron un 6,3 % en euros y un 7,7 % a tipo constante, con pasajeros +1,3 % e ingreso por pasajero +6,3 % a tipo constante. [A4]

Los porcentajes a tipo constante usan el criterio de conversión de la compañía. La variación entre los cocientes nominales de la tabla mezcla periodos de distinta duración, composición y cambio de divisas. Para evaluar crecimiento hay que comparar el año con el año anterior o nueve meses con los mismos nueve meses. Los datos no permiten asignar el crecimiento a SkyLink ni separar de forma causal el efecto de los agentes del efecto de los precios y de las nuevas implantaciones.

## El chat encuentra una oferta y alguien debe emitir

SkyLink permite buscar y gestionar viajes desde Teams y Slack. Amadeus anunció su adquisición en febrero de 2026. En el caso publicado sobre McKinsey, SkyLink sitúa el piloto en octubre de 2024 y el lanzamiento formal norteamericano en abril de 2025. El proveedor declara más de 30.000 reservas completadas, 99 segundos de tiempo medio de reserva y un 96 % de satisfacción. BCD Travel incluye SkyLink en su catálogo para búsqueda, reserva y cambios. [A5][A5], [A6][A6]

La ficha de BCD confirma la oferta comercial. El caso de SkyLink describe la integración de contenido de agencia mediante Sabre y la incorporación de contenido Amadeus para Europa. Cuando la automatización no puede completar el trabajo, Amex GBT presta asistencia según el relato del proveedor. La publicación no desglosa las 30.000 reservas por GDS ni indica qué parte pasó por Amadeus. Tampoco ofrece un periodo completo de medición ni el método de cálculo de satisfacción. El tiempo medio no muestra cuánto tarda resolver una excepción. [A6]

Para el cambio hipotético conviene distinguir seis pasos. El chat interpreta la petición y recoge autorización. Un sistema consulta disponibilidad y condiciones. El proveedor de la oferta devuelve precio y reglas. El sistema autorizado modifica la reserva y, si corresponde, se ocupa de la emisión. El comerciante cobra el suplemento cuando existe. Finalmente, el operador responsable confirma el resultado o atiende la incidencia. Estas funciones pueden repartirse entre varios participantes. La ruta concreta depende de contratos y configuración.

El caso de McKinsey identifica a Sabre como vía de contenido de agencia y a Amex GBT como apoyo para reservas que requieren asistencia. Describe Amadeus como incorporación en curso para Europa. No publica el emisor o comerciante de cada operación, la pasarela de pago ni la ruta de reembolso. El propietario del asistente puede ganar una relación comercial con el viajero mientras otro proveedor mantiene el ingreso de distribución. Para establecer la captura real harían falta registros de emisión y liquidación vinculados a cada reserva. [A6]

{{ include_html("snippets/analisis-de-empresas/amadeus/avisos.html", anim_shell="on") }}

¿Cuánto pagó Amadeus por SkyLink? Los 58,8 M€ de flujos de adquisiciones de los nueve primeros meses de 2026 se atribuyen principalmente a SkyLink. Ese total no permite aislar el precio de compra. Las cuentas tampoco desglosan los ingresos y el margen necesarios para calcular el retorno. Sí podemos seguir el recorrido de una reserva. [A5][A5], [A4][A4]

{{ include_html("snippets/analisis-de-empresas/amadeus/reserva-chat.html", anim_shell="on") }}

## Una oferta NDC puede exigir consultar a la aerolínea

El estándar NDC permite intercambiar ofertas y pedidos entre aerolíneas y vendedores. Una plataforma de distribución puede intervenir en la consulta aunque la aerolínea produzca la oferta. Para un agente que solicita muchas combinaciones, el número de consultas puede crecer más deprisa que las reservas. El coste dependerá de qué sistemas reciben esas consultas, su complejidad y la posibilidad de reutilizar resultados válidos. El estándar por sí solo no determina quién captura el ingreso.

En diciembre de 2025 Amadeus anunció Advanced Airline Profile. La solución aplica aprendizaje automático y parámetros de filtrado a las consultas de agencia antes de enviarlas a la aerolínea. La actualización de febrero de 2026 comunicó reducciones iniciales de tráfico improductivo superiores al 70 % según el perfil y afirmó que no se degradó la calidad de oferta en su evaluación. El despliegue seguía descrito como gradual, con cierre previsto para el primer trimestre. La nota no publica muestra, periodo de comparación o una definición operativa completa de tráfico improductivo. Tampoco acredita por sí sola el cierre del despliegue. [A7]

Filtrar consultas puede reducir trabajo de la aerolínea. También existe el riesgo de descartar una consulta que habría devuelto una oferta útil. Medir solo el tráfico evitado premiaría un filtro que bloquease demasiadas búsquedas. Habría que observar ofertas válidas por búsqueda iniciada, reservas emitidas por búsqueda y coste completo por emisión. Conviene registrar también las ofertas perdidas en una muestra revisada y los efectos sobre los tiempos de respuesta.

La fijación de precios es otra decisión. En el informe global de Amadeus de 2023 un directivo de Finnair comunicó que un ensayo de precios continuos en unas 70 rutas origen-destino elevó los ingresos un 3 % en promedio. El caso no detalla suficientemente la comparación ni el coste para aislar su efecto económico. La cifra corresponde al ensayo comunicado por la aerolínea. [A8]

En agosto de 2026 Finnair informó de la introducción de ofertas y pedidos nativos con Nevio en FAST, su plataforma piloto de agencias operada por TPConnects. El primer producto descrito combina asiento e internet. Es evidencia de un canal identificado con una función disponible. No cuantifica el tráfico procesado ni el margen del paquete. El ensayo anterior de precios y el lanzamiento posterior tienen perímetros diferentes. [A9]

## El cambio necesita reglas y una salida para las excepciones

Volvamos al vuelo de la empleada. Si la alternativa respeta las condiciones del billete, el sistema puede calcular un suplemento y solicitar aceptación. Si falta disponibilidad o la regla exige intervención, el asistente debe transferir contexto suficiente para que otra persona complete el trabajo. Una respuesta convincente en el chat carece de valor operativo si el billete permanece sin modificar. El resultado verificable es el cambio realizado y comunicado al viajero.

Max for Travelers separa la interfaz del viajero, la coordinación entre agentes y los sistemas de la aerolínea y Amadeus. La primera función publicada se centra en cambios voluntarios de fecha u hora. La empresa sitúa el producto inicialmente en clientes Altéa y Nevio y permite distintas interfaces de voz y texto. Quedan por medir la cobertura de tarifas, los casos excluidos y el número de intervenciones humanas. [A1]

{{ include_html("snippets/analisis-de-empresas/amadeus/reserva.html", anim_shell="on") }}

La decisión de producto tiene costes. Integrar reglas y datos de cada aerolínea requiere pruebas y mantenimiento. Una consulta adicional puede consumir recursos aunque no termine en cambio. Las excepciones pueden exigir tiempo de una agencia o del centro de atención. La inversión bruta en I+D de Amadeus fue de 1.453 M€ en 2025, aproximadamente el 22 % de ingresos. Incluye evolución de producto, implantaciones, nube y sistemas internos. No permite estimar el coste marginal de un cambio ni el retorno del asistente. [A10]

{{ include_html("snippets/analisis-de-empresas/amadeus/capital-publicado.html", anim_shell="on") }}

Los incentivos de los participantes también importan. La guía de Lufthansa Group establece cargos de distribución para determinados billetes y contempla excepciones según canal y acuerdos NDC. El cargo pertenece a la política comercial de la aerolínea. Puede modificar el coste de la ruta para un comprador, pero no equivale automáticamente a ingreso de Amadeus. La comparación debe considerar las condiciones vigentes del billete y del acuerdo. [A11]

El patrón aparece también en hoteles. Amadeus anunció en junio una oferta de comercio para clientes de su sistema central de reservas, iHotelier o GDS. Google describió en agosto el inicio de reservas hoteleras en AI Mode en inglés en Estados Unidos con socios identificados. El hotel o la plataforma actúa como comerciante y atiende al cliente, mientras Google menciona Google Pay. La lista no identifica a Amadeus. La infraestructura de cada socio y la remuneración correspondiente siguen sin conocerse. [A12][A12], [A13][A13]

## Del cambio solicitado al billete reemitido

Amadeus presentó el cambio voluntario de fecha u hora como primer caso disponible de Max for Travelers para clientes Altéa y Nevio. [La explicación del producto](https://amadeus.com/en/blog/articles/amadeus-max-travelers-agentic-ai-airline-support) sitúa las reglas y la transacción en sistemas existentes de la aerolínea. No identifica una compañía que haya procesado un volumen concreto ni publica la proporción de cambios emitidos. La prueba empieza cuando la reserva queda modificada, no cuando el chat ofrece una alternativa.

{{ include_html("snippets/analisis-de-empresas/amadeus/umbral-operativo.html", anim_shell="on") }}

Una viajera pide mover el vuelo de mañana a una salida nocturna. El asistente debe interpretar la solicitud, obtener permiso para consultar la reserva, comprobar disponibilidad y condiciones de tarifa, presentar el importe y pedir aceptación. Después el sistema autorizado modifica el registro y confirma la emisión. Si una regla no se puede interpretar, el cambio debe pasar a un agente humano sin perder la reserva original ni cobrar dos veces. Amadeus describe esta ruta como diseño del producto, pero su nota no aporta resultados de uso en producción.

Un piloto con aerolínea debería contar todas las solicitudes elegibles desde que empieza la conversación. La medida primaria sería cambios emitidos correctamente y sin corrección dentro de una ventana definida, divididos por solicitudes elegibles. El comparador sería el flujo habitual para los mismos tipos de tarifa, ruta y anticipación. También se registrarían cotizaciones caducadas, cambios duplicados, diferencias de precio, intervención humana, tiempo total y solicitudes abandonadas. Una tasa alta de respuestas automáticas no bastaría si muchas reservas quedan sin emitir o si una persona debe rehacer el trabajo.

El gráfico utiliza cien solicitudes hipotéticas y mantiene fijo el resultado de referencia del flujo habitual. Los porcentajes asistidos son escenarios didácticos, no cifras de Amadeus. Una mejora de cinco puntos puede justificar una prueba adicional si no crecen errores y coste de soporte. Un resultado igual al habitual dejaría la comodidad como beneficio posible, pero sin mejora de finalización. Si el nivel alto se obtiene excluyendo tarifas complejas, la aparente ganancia puede desaparecer al incluir todas las solicitudes. La tesis de valor cambiaría con una cohorte real, reglas de elegibilidad públicas y conciliación entre reserva, billete emitido, pago y resolución de excepciones.

## Una prueba que pueda distinguir volumen y valor

**Diseño propuesto.** Compararía durante un periodo definido solicitudes elegibles de cambio voluntario de la misma aerolínea, mercado y familia tarifaria. Un grupo usaría el flujo conversacional y otro el canal habitual. Cuando sea posible, asignaría las solicitudes al azar. Si la implantación impide hacerlo, emparejaría cohortes por antelación, ocupación, motivo de cambio y complejidad. Publicaría las diferencias iniciales y las limitaciones de esa comparación.

La unidad principal sería la solicitud elegible desde su entrada hasta la resolución. Mediría cambios correctamente completados por solicitud, tiempo hasta confirmación y recontactos durante una ventana fijada. Una reserva modificada sin emisión correcta seguiría abierta. Un caso transferido a una persona conservaría su identificador y acumularía el tiempo de ambas partes. También registraría solicitudes excluidas y el motivo de exclusión para evitar que la selección de casos fáciles mejore artificialmente la tasa.

Para atribuir valor separaría tres rutas. En la primera, el cambio usa distribución de Amadeus y software de la aerolínea de otro proveedor. En la segunda, la aerolínea utiliza Air IT de Amadeus y vende directamente. En la tercera participan ambas capas. El registro incluiría proveedor de oferta, sistema que modifica la reserva, emisor, comerciante y soporte. Si falta un dato, la operación quedaría en una categoría sin atribución completa. Las rutas son ejemplos analíticos y no describen contratos verificados.

Cada ruta tendría su ingreso neto atribuible y sus costes. En distribución habría que considerar incentivos pagados a agencias y costes variables de procesamiento. En Air IT habría que identificar qué actividad remunera el contrato, qué módulos adicionales se facturan y qué trabajo queda incluido en el servicio. Para SkyLink habría que conocer precio comercial, costes de operación y cualquier ingreso que sustituya a otro canal del grupo. Una misma operación puede generar ingresos legítimos en dos capas. La conciliación debe evitar contar dos veces el mismo ingreso.

{{ include_html("snippets/analisis-de-empresas/amadeus/coste.html", anim_shell="on") }}

Un cálculo ilustrativo ayuda a fijar el umbral. Supongamos 10.000 solicitudes en cada grupo y 8.000 cambios resueltos correctamente en ambos. Si el canal habitual cuesta 40.000 € y el asistido 36.000 € antes de integración, el coste operativo por resolución sería 5 € y 4,50 €. Si la integración y su mantenimiento imputados al periodo suman 6.000 €, el coste asistido completo subiría a 5,25 €. Estas cantidades son supuestos propios y carecen de relación con costes publicados por Amadeus. El ahorro operativo de 4.000 € no cubriría los 6.000 € adicionales.

El resultado cambiaría si el asistente resolviera más casos correctamente o si la integración se reutilizara con menor coste por cliente. También cambiaría si aumentaran los recontactos, las ofertas inválidas o los suplementos mal comunicados. Para evaluar retorno empresarial compararía el margen incremental retenido por Amadeus con el coste de desarrollo y despliegue durante un horizonte definido. El ahorro de la aerolínea y el ingreso de Amadeus son resultados distintos y pueden distribuirse de forma desigual.

## El retraso que aún deja tiempo para cambiar de puerta

El presupuesto de investigación ayuda a entender la capacidad de Amadeus, pero no demuestra que un sistema concreto haya reducido retrasos o costes. La empresa informa €1.400 millones de inversión bruta en I+D durante 2025 y más de cien patentes concedidas al año. Su página de investigación enumera búsqueda y reserva con IA, predicción de retrasos, gestión de disrupciones y asignación de puertas. La [investigación y los casos de uso de Amadeus](https://amadeus.com/en/innovation/research) conectan inversión tecnológica con decisiones reconocibles en el viaje.

El siguiente paso analítico es seguir una decisión hasta su efecto. Para predicción de retrasos, se debe comparar el aviso con la hora real y medir cuánto antes permite actuar. Para gestión de disrupciones, la unidad de valor puede ser pasajeros recolocados con menos espera, equipaje correctamente encaminado o capacidad de puerta liberada. Cada indicador requiere una base comparable por ruta, aeropuerto y tipo de incidencia. Una mejora media puede esconder errores concentrados en itinerarios de conexión o temporadas de alta demanda.

La alternativa es una regla operativa más simple, como priorizar conexiones amenazadas según tiempo restante y disponibilidad de plazas. Un modelo merece preferencia solo si mejora la decisión con los mismos datos, expone incertidumbre y no desplaza trabajo de revisión a aerolíneas o agentes. El gasto de I+D muestra escala y compromiso de investigación, no rentabilidad de cada aplicación ni una ventaja automática frente a otros proveedores. El criterio de expansión debe ser impacto medido en el flujo del pasajero y del operador, no el volumen de proyectos de laboratorio.

## Qué observar en 2027–2028

**Escenario propio — más operaciones monetizadas.** Si las integraciones incorporan contenido y servicio de Amadeus, una parte de las operaciones del chat podría generar ingresos adicionales. La evidencia sería un aumento de emisiones y cambios completados atribuibles a sus sistemas, acompañado de ingreso neto incremental después de costes. Habría que descontar operaciones trasladadas desde canales donde Amadeus ya cobraba.

**Escenario propio — mayor uso con valor limitado.** Los usuarios podrían consultar más opciones y reservar el mismo número de viajes. Si crecen las consultas por emisión y el trabajo de soporte, el coste unitario puede aumentar aunque la experiencia resulte más cómoda. La tasa de ofertas válidas y el coste por resolución permitirían detectar ese resultado.

**Escenario propio — venta directa y software.** Una aerolínea puede mantener una relación directa con el viajero y utilizar software de Amadeus para ejecutar el cambio. El valor dependería de las condiciones del contrato de IT y de la capacidad de reutilizar la integración. La evolución de pasajeros embarcados e ingreso por pasajero ofrecería contexto financiero. Para atribuir una mejora al asistente seguirían faltando cohortes de cambios y datos contractuales.

**Conclusión · interpretación propia.** Amadeus dispone de dos negocios relevantes para una reserva y ha incorporado una interfaz conversacional mediante SkyLink. Las cuentas muestran actividad e ingresos de distribución y Air IT, mientras el caso publicado del asistente documenta rutas con varios proveedores. La decisión empresarial útil consiste en seguir una solicitud hasta su resolución y conciliar ingreso y coste por participante. Solo así puede determinarse cuánto valor adicional conserva Amadeus cuando el viaje empieza en un chat.

## También en la colección

- [IAG y las decisiones comerciales de las aerolíneas](14_iag.md)
- [Aena y la operación de los aeropuertos](08_aena.md)
- [CaixaBank y la contratación asistida](05_caixabank.md)

## Fuentes

- [A1] Amadeus, Max for Travelers, septiembre de 2026.
- [A2] Amadeus, folleto de salida a bolsa y [cronología del informe global 2013](https://amadeus.com/content/dam/amadeus/corporate/documents/en/resources/corporate-information/corporate-documents/global-reports/2013/amadeus-global-report-2013.pdf#page=11).
- [A3] Amadeus, gestión 2025, §§3.1–3.2 y glosario.
- [A4] Amadeus, gestión enero–septiembre 2026, §§3.1 y 3.5 y glosario.
- [A5] Amadeus, adquisición de SkyLink, febrero de 2026.
- [A6] SkyLink, caso McKinsey, y [BCD Travel, ficha comercial](https://www.bcdtravel.com/marketplace/solution/skylink/).
- [A7] Amadeus, Advanced Airline Profile, diciembre de 2025 y actualización de febrero de 2026.
- [A8] Amadeus, informe global 2023, p. 63, testimonio de Finnair.
- [A9] Finnair, NDC news, actualización de agosto de 2026.
- [A10] Amadeus, informe global 2025, I+D.
- [A11] Lufthansa Group, guía DCC, mayo de 2026.
- [A12] Amadeus, estrategia de comercio hotelero, junio de 2026.
- [A13] Google, reservas de viajes en AI Mode, agosto de 2026.

[A1]: https://amadeus.com/en/blog/articles/amadeus-max-travelers-agentic-ai-airline-support
[A2]: https://amadeus.com/content/dam/amadeus/corporate/documents/en/investors/2010/financial-information-and-presentations/amadeus-international-prospectus.pdf#page=144
[A3]: https://amadeus.com/content/dam/amadeus/corporate/documents/en/investors/2025/financial-results/quarterly-results/q4-2025/2025-amadeus-management-review.pdf#page=11
[A4]: https://amadeus.com/content/dam/amadeus/corporate/documents/en/investors/2026/results/q3/q3-2026-management-review.pdf#page=12
[A5]: https://amadeus.com/en/newsroom/press-releases/skylink-ai-acquisition
[A6]: https://www.tryskylink.com/case-studies/mcKinsey
[A7]: https://amadeus.com/en/newsroom/press-releases/tackling-ndc-search-at-scale-challenge-amadeus-machine-learning-filter-unproductive-traffic
[A8]: https://amadeus.com/content/dam/amadeus/corporate/documents/en/resources/corporate-information/corporate-documents/global-reports/2023/pdfs/amadeus-global-report-2023.pdf#page=63
[A9]: https://easy.finnair.com/nl-en/finnair-ndc/ndc-news
[A10]: https://amadeus.com/documents/en/global-report-2025/amadeus-global-report-2025-en.pdf#page=9
[A11]: https://business.lufthansagroup.com/content/dam/b2b/experts/files/LHG_DCC_Guideline_05MAY26.pdf#page=4
[A12]: https://amadeus.com/en/newsroom/press-releases/amadeus-unveils-major-expansion-ai-strategy-across-hospitality-sector
[A13]: https://blog.google/products-and-platforms/products/search/book-travel-ai-mode/
