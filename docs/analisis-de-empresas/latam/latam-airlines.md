---
title: LATAM Airlines · El billete que añade el asistente de IA
seo_title: LATAM Airlines · El billete que añade el asistente de IA
description: Más de 52.000 personas probaron el planificador de LATAM en un mes. El precio al pagar y los billetes adicionales permiten evaluar su valor para la aerolínea.
lang: es
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- LATAM comunicó más de 52.000 usuarios del planificador en un mes.
- La búsqueda debe actualizar el precio antes del pago.
- ¿Cubre el margen de los billetes adicionales el coste de todas las consultas?
video: latam-airlines-video.mp4
video_poster: latam-airlines-video.jpg
video_title: LATAM Airlines · El billete que añade el asistente de IA
video_summary: Más de 52.000 personas probaron el planificador de LATAM en un mes. El precio al pagar y los billetes adicionales permiten evaluar su valor para la aerolínea.
video_duration: PT132.4S
video_captions: latam-airlines-video-visual-text.vtt
video_transcript: latam-airlines-video-transcript.html
video_chapters:
- name: "La última plaza a 200 dólares"
  start: 0
  end: 11.033333
- name: "Los primeros viajeros del planificador"
  start: 11.033333
  end: 22.066667
- name: "¿Sigue disponible la oferta?"
  start: 22.066667
  end: 33.1
- name: "Una noche más en Lima"
  start: 33.1
  end: 44.133333
- name: "La noche anterior en Lima"
  start: 44.133333
  end: 55.166667
- name: "Dos grupos de cien viajeros"
  start: 55.166667
  end: 66.2
- name: "Qué paga un billete adicional"
  start: 66.2
  end: 77.233333
- name: "El coste de ocupar la última plaza"
  start: 77.233333
  end: 88.266667
- name: "Usuarios que vuelven en treinta días"
  start: 88.266667
  end: 99.3
- name: "Tráfico anual y ocupación trimestral"
  start: 99.3
  end: 110.333333
- name: "Gastos de distribución"
  start: 110.333333
  end: 121.366667
- name: "Altas de software en desarrollo"
  start: 121.366667
  end: 132.4
---

# LATAM Airlines · El billete que añade el asistente de IA

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/laboratorio.html", anim_shell="on") }}

Un viajero quiere aterrizar en Lima a tiempo para una reunión. El asistente encuentra un vuelo de 200 dólares. Mientras hablan de la hora de llegada y del equipaje, otra persona compra la última plaza de esa tarifa. Queda sitio en el avión, pero el siguiente billete cuesta 240 dólares.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/tarifa.html", anim_shell="on") }}

La escena es hipotética. Lima sí estuvo entre los tres destinos más consultados, junto con Santiago y Río de Janeiro, cuando [LATAM presentó su planificador](https://www.latamairlines.com/cl/es/prensa/comunicados/LATAM-estrena-pionera-inteligencia-artificial-para-planificar-viajes) en septiembre de 2025. En el mes previo lo habían utilizado más de 52.000 personas. Podían explorar destinos, organizar actividades y consultar fechas y precios de vuelos.

Mi hipótesis es que el planificador puede tener más valor cuando el pasajero todavía no ha decidido a qué hora viajar. Si la reunión admite dos horarios y la compañía necesita llenar el vuelo de la tarde, hay margen para que ambos salgan ganando. Cuando el pasajero solo puede tomar un vuelo y quedan pocas plazas, una conversación más larga puede reducir la probabilidad de completar la compra.

## Lo que cabe en un avión al 83,7 %

En el [tercer trimestre de 2026](https://ir.latam.com/English/news/press-releases/news-details/2026/LATAM-Reports-US441-Million-in-Net-Income-for-the-Third-Quarter-of-2026-2026-Uw02BdFq6x/default.aspx), LATAM aumentó la capacidad consolidada un 7,7 % interanual y comunicó un factor de ocupación del 83,7 %. Los ingresos de pasajeros alcanzaron unos 4.000 millones de dólares, un 17,8 % más. El asistente ya se había presentado, pero el grupo también ofrecía más capacidad y cambiaban los ingresos por unidad transportada. El dato trimestral por sí solo no permite repartir ese crecimiento entre canales.

La ocupación agrega distancia además de pasajeros. Para verlo, imaginemos dos vuelos de cien plazas. En un tramo de mil kilómetros se ocupan todas y en otro de tres mil se ocupan ochenta. Viajan 180 personas en 200 plazas, pero se venden 340.000 de los 400.000 asientos-kilómetro disponibles. La ocupación ponderada es del 85 % y al primer vuelo le quedan cero plazas. La holgura de red puede estar muy lejos de Lima a la hora que interesa.

### La competencia por una venta que ya era digital

En su [20-F de 2025](https://www.sec.gov/Archives/edgar/data/1047716/000104771626000046/ltm-20251231.htm), LATAM indica que el 61 % de los pasajeros hizo la compra a través de latam.com durante el año. Al mismo tiempo continuaba trabajando en la conexión con canales indirectos mediante el estándar de distribución NDC de IATA. La capacidad de mostrar ofertas propias puede extenderse a agencias que ya tienen una relación con el cliente que está organizando el viaje.

Hay por lo menos tres maneras de que el planificador termine en una compra directa. Puede convencer a alguien que iba a elegir otra compañía, atraer a un pasajero que iba a comprar el mismo vuelo en una agencia o acompañar a quien ya estaba a punto de pagar en la web. Las tres generan una reserva atribuible a la conversación en un informe de navegación. Su valor para LATAM es muy distinto.

En el primer caso calcularía el margen de transportar a un pasajero adicional. En el segundo, la diferencia entre el coste de distribuir el billete por las dos vías, teniendo en cuenta quién atenderá un cambio. En el tercero preguntaría qué mejoró para el viajero. Una consulta que evita equivocarse de aeropuerto podría ahorrar una llamada o una devolución aunque el billete ya estuviera prácticamente vendido.

## Una recomendación con hora de caducidad

LATAM explicó que tardó tres meses en poner la solución en producción con Gemini, Vertex AI y contenido propio seleccionado. [Google Cloud describe además Cosmos](https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders), la plataforma de LATAM que aplica criterios comunes al despliegue de IA. Esa infraestructura permite compartir trabajo entre proyectos. Para el pasajero la prueba llega cuando abre la pantalla de pago.

<figure>
  <img src="/assets/images/latam-airlines/contexto.jpg" width="1280" height="960" loading="lazy" decoding="async" alt="Mostradores de facturación de LATAM Airlines en el aeropuerto de Bogotá">
  <figcaption>Mostradores de LATAM Airlines en Bogotá en octubre de 2023. Entre recomendar un itinerario y emitir el billete pueden cambiar el precio y la disponibilidad. Para comprobar qué añadió el asistente hay que conservar la oferta que vio el viajero y la reserva que consiguió.<br><small><a href="https://commons.wikimedia.org/wiki/File:LATAM_check_in_desk.jpg">OhanaUnited</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></small></figcaption>
</figure>

Una descripción del centro histórico puede conservar su utilidad durante meses. Una cotización depende del inventario disponible en ese instante. Mediría el tiempo entre la consulta y la comprobación final de la oferta. Guardaría por separado los cambios de precio, los itinerarios que desaparecen y las diferencias de equipaje entre dos tarifas con nombres parecidos.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/vigencia.html", anim_shell="on") }}

El viajero del ejemplo podría preferir salir la tarde anterior por 180 dólares. Si tiene que pagar 90 por la noche de hotel, esa alternativa le cuesta más que el nuevo vuelo. Para responder bien hay que entender qué quiere minimizar y confirmar qué gastos está dispuesto a asumir.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/hotel.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/decision.html", anim_shell="on") }}

Sesenta dólares es el precio de la habitación que iguala las dos alternativas. Si el pasajero se aloja en casa de un familiar, puede ahorrarse la diferencia completa entre los vuelos. Si viaja con un compañero de trabajo y comparten una habitación de noventa dólares a partes iguales, adelantar el viaje todavía ahorra quince dólares por persona. Preguntar por el alojamiento puede cambiar más la decisión que afinar la descripción del destino.

Una distinción que LATAM ya hace en sus canales ayuda a diseñar la conversación. La [ayuda argentina sobre reservas del centro de atención](https://www.latamairlines.com/ar/es/centro-ayuda/preguntas/compras/asistencia/reserva-contact-center) explica que una reserva puede confirmar el cupo mientras el precio sigue sujeto a variación hasta el pago. Es una condición de ese canal. Para el planificador comprobaría por separado si la consulta obtiene una referencia de búsqueda, una reserva con plazo o una tarifa garantizada.

Conservaría en pantalla la moneda, la hora local de llegada y el número de pasajeros a los que se aplica el precio. Si solo queda una plaza a 200 dólares y viajan dos, multiplicar por dos el resultado individual crea una expectativa que el segundo pasajero puede descubrir demasiado tarde. Pediría una cotización conjunta antes de comparar el viaje con la habitación compartida.

## La prueba del itinerario que cambia

El viajero descubre que la reunión se aplaza. Las [instrucciones de LATAM para modificar un vuelo](https://www.latamairlines.com/mx/es/centro-ayuda/preguntas/cambios/pasajes/cambiar-vuelo-fecha-pasaje) remiten al tramo, la nueva fecha, la tarifa y las condiciones del billete. La empresa [explica dónde consultar el coste del cambio](https://www.latamairlines.com/us/es/centro-ayuda/preguntas/cambios/pasajes/costos-cambios). Son operaciones de gestión de una reserva. El anuncio del planificador no permite asumir que el asistente tenga permiso para ejecutarlas.

En una prueba prepararía dos solicitudes con el mismo destino. La primera busca un viaje nuevo. La segunda ya tiene un billete de ida y vuelta y solo necesita cambiar la ida. Una recomendación de compra nueva podría parecer barata y dejar al viajero con una reserva duplicada. El control decisivo es detectar cuándo dejar de proponer destinos y llevar al usuario a su itinerario existente.

Guardaría la hora y el identificador de cada cotización, el tramo elegido y el motivo por el que se volvió a cotizar. La pantalla de pago conservaría la última palabra sobre precio y condiciones. Si el cliente rechaza una subida, el equipo podría distinguir una tarifa agotada de un error al interpretar qué equipaje quería llevar. La primera exige acortar la consulta y el segundo exige cambiar la pregunta.

### La palabra flexible puede significar dos cosas

En las [condiciones de cambio publicadas para Chile](https://www.latamairlines.com/cl/es/help-center/faq/cambios/pasajes/tu-tarifa-permite-cambiar-el-vuelo), LATAM distingue ruta, tarifa y momento de la solicitud. Para combinaciones de tarifas en una ida y vuelta avisa de que se aplican las condiciones del tramo menos flexible. El asistente que acaba de encontrar un regreso conveniente tendría que recuperar también la condición de la ida antes de estimar el coste de mover la reunión.

En la [descripción de LATAM Flex](https://www.latamairlines.com/cl/es/centro-ayuda/preguntas/cambios/latam-flex/que-es-latam-flex), el grupo explica un servicio adicional de cancelación dentro de un plazo elegido. El importe del pasaje vuelve como crédito en LATAM Wallet con 365 días de vigencia. El servicio se aplica al conjunto de vuelos y pasajeros de la reserva. El precio pagado por contratarlo queda fuera del reembolso. Para el viajero del ejemplo importaría saber si su compañero aún necesita volar.

Usaría precisamente ese caso para comprobar los límites de la herramienta. Dos compañeros quieren empezar el viaje juntos y solo uno necesita cambiar la vuelta. Una buena respuesta debe conservar intacta la reserva mientras pregunta quién viaja, qué se desea cambiar y qué alternativa admite el billete. Antes de ejecutar cualquier modificación mostraría el importe adicional y el alcance exacto de la decisión para ambos pasajeros.

## Las ventas que habrían llegado igual

Quien pregunta por un vuelo concreto tiene más intención de comprar que quien busca ideas para sus vacaciones. Comparar a los usuarios del asistente con el resto de visitantes premiaría esa diferencia inicial. Una prueba más limpia asignaría al azar la opción de usarlo antes de la primera búsqueda, por mercado y dispositivo.

Supongamos que diez de cien viajeros con acceso compran, frente a nueve de cien sin acceso. La diferencia es un billete. Con grupos tan pequeños podría explicarse por azar. El ejemplo sirve para calcular cuánto tendría que aportar esa venta adicional si la diferencia se mantuviera a mayor escala.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/billetes.html", anim_shell="on") }}

Si quedan 30 dólares por billete después de costes variables, cien consultas de 20 centavos dejan diez dólares adicionales antes de gastos fijos. A 40 centavos se pierden diez. También habría que descontar devoluciones y el coste de resolver discrepancias de precio. Y en un vuelo lleno importa cuánto habría pagado el siguiente pasajero por esa plaza.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/margen.html", anim_shell="on") }}

### Qué ocurrió con el coste de distribución

Los gastos de distribución de LATAM pasaron de 587,3 millones de dólares en 2023 a 606,2 millones en 2024. El 20-F atribuye el aumento principalmente a costes fijos comerciales y señala que el crecimiento de la venta directa ayudó a reducir comisiones. En un mismo año se puede ahorrar en el pago a intermediarios y gastar más en mantener el equipo y las herramientas que venden directamente.

En 2025 esa partida cayó a 579 millones. La empresa explica los 27,2 millones de descenso principalmente por el menor gasto en sistemas de reserva. Para investigar cuánto aportó el asistente de septiembre habría que separar los cambios de contrato con los proveedores, el volumen de reservas afectado y las comisiones que realmente evitó cada venta trasladada de canal. Atribuirle la reducción anual anticiparía el resultado de esa investigación.

El coste de una reserva también depende de cuántas veces hay que consultar el inventario antes de emitirla. Si el contrato hipotético de una plataforma cobra por búsqueda, un asistente que explora diez fechas y tres aeropuertos puede resultar caro incluso cuando termina en una venta. Si el proveedor factura por segmento emitido, el número de consultas pesará de otra manera en la negociación.

Pediría una prueba con dos versiones de la primera pregunta. Una preguntaría primero por el presupuesto y otra por la hora límite de llegada. Para el viajero de Lima, fijar la hora elimina vuelos que nunca habría comprado y evita cotizar noches que quizá no necesite. Para alguien que organiza vacaciones sin fechas fijas, empezar por el presupuesto puede reducir antes la lista de destinos.

Conservaría por separado las búsquedas que fallan por una respuesta técnica y las que terminan sin una alternativa compatible. Si el grupo de presupuesto devuelve menos vuelos porque se ha agotado el tiempo de consulta, puede parecer más económico y estar dejando clientes sin servicio. La métrica de coste necesita al lado la proporción de solicitudes que llegaron a una oferta válida.

## El asiento que otra persona habría comprado

El margen de diez dólares del ejemplo supone que el asiento se habría quedado vacío. Si existía la posibilidad de venderlo más tarde a otra persona con cuarenta dólares de margen, hay que descontar esa oportunidad. Con una probabilidad del 25 %, el coste esperado de desplazar la venta posterior ya consume los diez dólares. La probabilidad es una hipótesis y cambiará con la antelación, la ruta y el resto de plazas disponibles.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/contraste-economico.html", anim_shell="on") }}

Para aproximar ese coste buscaría vuelos donde el asistente estuvo disponible solo para una parte del público, pero mediría el resultado del vuelo entero. Si el viajero tratado compra la última plaza, otra persona del grupo de comparación ya no puede adquirirla. Repetiría la prueba asignando vuelos o mercados completos en semanas alternas, con fechas de salida comparables y una comprobación separada en festivos.

Haría además la cuenta por dirección de viaje. Si la reunión admite acabar a dos horas distintas, el vuelo de regreso puede determinar el margen de la operación. Vender una ida con mucha disponibilidad a cambio de ocupar el último asiento de la vuelta más solicitada puede dejar fuera a quien solo podía regresar en ese horario. El resultado depende del precio de ambos trayectos y de la demanda que queda por llegar.

Buscaría semanas en las que cambió la hora de cierre de una feria o de un congreso. Son ocasiones en las que muchos viajeros desplazan su regreso a la vez. Comprobaría si el asistente sigue sugiriendo el mismo vuelo a todos mientras queden plazas o si muestra también una alternativa que conserva el tiempo necesario para salir del recinto y llegar al aeropuerto.

## El coste de atender después de vender

Un itinerario con escala puede producir un billete, dos embarques y varias consultas. Para el análisis conservaría el viaje completo. Restaría del margen el coste de resolver diferencias entre la recomendación y la reserva final. Separaría los cambios que pidió el pasajero de los que inició la aerolínea. En una semana con muchas reprogramaciones, atribuir al planificador todas las llamadas posteriores penalizaría al canal que vendió más viajes afectados.

### Iberia busca la elección y Delta atiende el viaje en curso

En 2025 [Iberia GPT](https://www.iberia.com/es/noticias-novedades/gpt/) ofrecía sugerencias de destinos, búsqueda por presupuesto y rutas con varias ciudades dentro de ChatGPT. En junio de 2026 [Iberia presentó una aplicación](https://www.iberia.com/es/noticias-novedades/chat-gpt/) que permitía elegir vuelo y cabina antes de completar la reserva en el entorno de la aerolínea. La transición muestra qué parte del trabajo se puede adelantar antes de entrar en la página de venta.

Compararía con LATAM el paso más fácil de observar desde fuera. Después de elegir un vuelo con equipaje para dos viajeros, abriría la página de compra y comprobaría si conserva las fechas, la cabina, el número de personas y los servicios seleccionados. Si hace falta reconstruir la consulta, mediría cuántos usuarios cambian de vuelo o pierden la tarifa durante ese segundo intento.

[Delta Concierge](https://news.delta.com/more-control-fewer-taps-delta-concierge-expands-all-skymiles-members) se extiende a otra parte del viaje. Delta comunica que sus socios SkyMiles pueden consultar equipaje, pedir asistencia ante interrupciones y gestionar cancelaciones desde su aplicación. El contexto incluye viajes próximos y datos de cuenta. Aquí el ahorro potencial depende de resolver una incidencia sin generar otra. Una conversación breve que obliga a llamar dos veces puede encarecer la atención.

Para LATAM empezaría por conservar el motivo de la consulta cuando el viajero pide hablar con una persona. El agente necesita saber si la prioridad era llegar antes de una hora, viajar juntos o recuperar el dinero. Limitaría el traspaso a esos datos y al itinerario autorizado. Una conversación sobre posibles vacaciones puede incluir información personal ajena a la operación que el agente va a resolver.

## La prueba que pediría a LATAM

En [2025 el grupo transportó a 87,4 millones de pasajeros](https://ir.latam.com/English/news/press-releases/news-details/2026/LATAM-Airlines-Group-closes-2025-with-net-income-of-US1-5-billion-and-more-than-87-million-passengers-transported/default.aspx) y obtuvo 14.500 millones de dólares de ingresos operativos. Dividir usuarios de un mes entre pasajeros de un año mezclaría personas que buscan ideas con viajes realizados. Tampoco sabemos cuántos usuarios acabaron reservando en otro canal de la misma compañía.

Seguiría a cada grupo hasta la fecha del vuelo y mediría el margen de los billetes utilizados por cada mil personas a las que se ofreció el servicio. Separaría rutas con plazas libres de las que suelen llenarse. El asistente puede tener su mejor oportunidad en la ruta donde todavía sobran asientos al cerrar la puerta.

### El software que aparece en el balance

El cuadro de movimientos de intangibles del 20-F recoge 124,9 millones de dólares de altas en software en desarrollo durante 2025, frente a 101,4 millones en 2024. En la columna de desarrollo figuran también salidas por transferencias de unos 97,3 millones en 2025. Tratar esas transferencias como una segunda inversión duplicaría parte del trabajo cuando pasa de una fase contable a otra.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/capital-publicado.html", anim_shell="on") }}

La aerolínea menciona un equipo de analítica e IA que trabaja en ofertas personalizadas, planificación de red, combustible y mantenimiento predictivo. El importe de software en desarrollo abarca proyectos de la compañía y el registro de intangibles deja fuera los costes que se reconozcan directamente como gasto. Falta un desglose que permita reconstruir cuánto se invirtió en el planificador y cuánto cuesta mantener una conversación adicional.

Para valorar el uso compartido de Cosmos calcularía dos precios. El primero cubriría el coste adicional de servir las consultas de viajes, incluidas las búsquedas repetidas de disponibilidad. El segundo repartiría entre los proyectos el coste de mantener la plataforma y revisar la calidad de las respuestas. El primero orienta si conviene atender más consultas mañana. El segundo ayuda a decidir si se renueva el presupuesto el año que viene.

## Quién vuelve a planificar

La Memoria Integrada de LATAM indica que más de 52.000 personas usaron el agente de planificación de viajes durante su primer mes en beta. [La memoria 2025 de LATAM](https://s205.q4cdn.com/986550758/files/doc_downloads/2026/Memoria-Integrada-2025-LATAM.pdf#page=109) confirma alcance inicial y adopción, pero no dice cuántas personas regresaron ni cuántas reservaron un vuelo. La siguiente decisión de producto necesita distinguir una consulta curiosa de una herramienta que acompaña un segundo paso del viaje.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/umbral-operativo.html", anim_shell="on") }}

Una primera sesión puede servir para descubrir un destino y terminar ahí. Otra persona quizá vuelve cuando cambia una fecha, pierde una conexión o necesita comparar una cotización con millas. Sumar sesiones mezcla esos motivos y puede hacer que una respuesta repetida parezca un viajero nuevo. Para medir continuidad, seguiría usuarios únicos con consentimiento durante treinta días y separaría una nueva planificación de una repetición causada por un error o una cotización vencida.

El gráfico es hipotético y representa tres pruebas de experiencia con cien usuarios únicos cada una. Si el agente solo sugiere destinos, supongo que 34 usuarios regresan a planificar dentro de treinta días y 66 no vuelven durante la ventana. Si permite guardar un itinerario con fechas y actividades, vuelven 53 y 47 no regresan. Si además actualiza la cotización antes de mostrar una alternativa y conserva el plan, vuelven 71 y 29 no regresan. Son cohortes didácticas, no los 52.000 usuarios reportados por LATAM ni una medición de reservas.

Con una puerta de producto de cincuenta usuarios recurrentes por cada cien, la sugerencia de destinos no justificaría ampliar el trabajo de personalización. El plan guardado cruza el umbral y amerita un ensayo por ruta, siempre que los usuarios puedan corregir los datos. El tercer estado logra más retorno, pero no se debería escalar solo por esa cifra: hay que comprobar que las cotizaciones siguen disponibles y que el usuario termina el viaje planeado, no que recibe más notificaciones.

En la beta real, LATAM podría comparar grupos de rutas equivalentes con el mismo inventario y precio disponible. Registraría destino, fechas, cambios de plan, cotización vigente, apertura de compra, reserva emitida y cancelación posterior. No atribuiría una reserva al agente si el usuario ya había iniciado esa búsqueda por otro canal. La prueba cambiaría mi recomendación si la repetición conduce a itinerarios viables y reservas netas sin elevar reembolsos o contactos de servicio. La métrica de primer mes confirma que hubo uso; no establece todavía utilidad recurrente ni ventas incrementales.

## Una tarifa cambia el coste de la replanificación

El artículo plantea una pantalla que permita revisar la tarifa y el coste antes de confirmar una modificación. LATAM indica que el precio final se consulta en Mis viajes después de seleccionar la nueva fecha, y que depende tanto del cargo de cambio que permita la tarifa como de la diferencia entre ambos vuelos. Esa regla hace que el sistema de atención tenga que mostrar condiciones y precio juntos. [cálculo del coste al seleccionar otra fecha](https://www.latamairlines.com/es/es/help-center/faq/cambios/pasajes/costos-cambios)

La posibilidad de modificar un pasaje tampoco es uniforme. La tabla de LATAM diferencia la tarifa, la ruta y si la solicitud llega antes o después de la salida. En vuelos domésticos, por ejemplo, Basic puede admitir un cambio con cargo antes del vuelo pero no después, mientras que Premium Economy puede admitirlo sin cargo en ambas situaciones. Una interfaz que muestre solo “cambio permitido” oculta la condición decisiva. [condiciones por tarifa y momento de solicitud](https://www.latamairlines.com/es/es/centro-ayuda/preguntas/cambios/pasajes/tu-tarifa-permite-cambiar-el-vuelo)

La compañía indica que el cambio debe pedirse antes de la salida. Una vez iniciado el vuelo, solo se puede solicitar si la tarifa lo permite. Por eso la fecha y el estado del viaje deben revisarse junto con la condición tarifaria, no inferirse de un aviso general. [plazo para pedir un cambio](https://www.latamairlines.com/mx/es/centro-ayuda/preguntas/cambios/pasajes/plazo-cambios) [plazo para pedir un cambio](https://www.latamairlines.com/mx/es/centro-ayuda/preguntas/cambios/pasajes/plazo-cambios)

Para probar la experiencia, compararía la respuesta del asistente con el resultado que aparece en Mis viajes para una muestra de tarifas y rutas. Cada ejemplo debe registrar si se aplicó cargo, diferencia tarifaria, ventana temporal y estado de uso del boleto. La alternativa es enviar al cliente a la pantalla de autoservicio, pero eso no justifica una respuesta automática que prometa un importe sin calcularlo.

La cifra que importa es la proporción de consultas resueltas correctamente sin inducir una compra o un cambio que la tarifa no permite. Revisaría aparte las invitaciones especiales a cambios sin costo, porque LATAM especifica que aplican solo a personas invitadas y no modifican la política general. Si una oferta condicionada se presenta como regla para todos, el asistente habrá creado una expectativa falsa aunque la información sobre tarifas ordinarias sea correcta.

## Cuándo cambiaría la oferta

Con margen positivo y plazas libres, probaría ampliar los horarios que el asistente compara. Si las reservas aumentan pero cae la contribución del vuelo, limitaría la sugerencia de alternativas baratas a viajeros que manifiesten flexibilidad. Si suben las consultas por precios que ya no están disponibles, priorizaría recuperar una cotización vigente antes de invertir en más contenido turístico. El resultado que defendería ante el responsable de la ruta es el del avión que salió, incluidos los asientos que nadie llegó a comprar.

Dejaría una prueba adicional para rutas con muchas consultas y pocas ventas. Ofrecería a una parte de los usuarios una comparación de coste completo como la de Lima y al resto los horarios con el precio del vuelo. Seguiría los pagos y las cancelaciones posteriores. Si la comparación evita compras equivocadas, puede haber menos billetes emitidos el primer día y más pasajeros satisfechos que efectivamente utilizan el viaje.
