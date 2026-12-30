---
title: "Broadcom · Del silicio al coste por tarea"
seo_title: "Aceleradores de IA de Broadcom y coste por tarea útil"
description: "Cómo evaluar los chips de Broadcom para inferencia. Compara el consumo, la latencia y el coste por tarea aceptada con un caso de nube privada."
lang: es
date: 2026-12-03
date_modified: 2026-12-30
hide:
  - navigation
video: broadcom-video.mp4
video_date: 2026-12-04
video_poster: broadcom-video.jpg
video_title: Broadcom y el rendimiento por carga
video_summary: Aceleradores e inferencia privada
video_duration: PT131.466667S
video_captions: broadcom-video-visual-text.vtt
video_transcript: broadcom-video-transcript.html
video_chapters:
- name: "Dos decisiones de infraestructura"
  start: 0
  end: 10.666667
- name: "El calendario del acelerador"
  start: 10.666667
  end: 21.7
- name: "Qué mide el benchmark"
  start: 21.7
  end: 32.733333
- name: "Potencia utilizada en la comparación"
  start: 32.733333
  end: 43.566667
- name: "¿Cuántas solicitudes cumplen el umbral?"
  start: 43.566667
  end: 54.6
- name: "La utilización cambia el coste"
  start: 54.6
  end: 65.633333
- name: "Cuándo conviene ampliar"
  start: 65.633333
  end: 76.666667
- name: "Una aplicación en la redacción"
  start: 76.666667
  end: 87.7
- name: "Dos negocios en las cuentas"
  start: 87.7
  end: 98.733333
- name: "El peso anual del software"
  start: 98.733333
  end: 109.766667
- name: "Garantías en el alquiler de racks"
  start: 109.766667
  end: 120.8
- name: "La financiación del equipamiento"
  start: 120.8
  end: 131.466667
video_takeaways:
  - "OpenAI y Broadcom presentaron Jalapeño para inferencia."
  - "OpenAI publicó un pico aproximado de 1,9 veces la referencia GB200 en su prueba."
  - "La utilización y el coste del rack requieren otras mediciones."
---


# Broadcom · Del silicio al coste por tarea

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/laboratorio.html", anim_shell="on") }}

Para [comparar los aceleradores de Broadcom y NVIDIA](/temas/broadcom-vs-nvidia/), fija la misma tarea, el mismo umbral de calidad y el mismo plazo. Divide el coste total entre las respuestas que cumplen ambos requisitos.

## Una decisión antes de llenar el rack

Un operador de infraestructura evalúa una instalación para responder preguntas de clientes. El servicio debe mantener una respuesta rápida cuando llegan muchas solicitudes a la vez. Tiene delante dos presupuestos de capacidad y una previsión de demanda que todavía puede cambiar. La escena es hipotética. La decisión central consiste en elegir cuánto equipo comprar, cómo conectarlo y qué volumen de trabajo justificará mantenerlo encendido.

<figure>
  <img src="/assets/images/broadcom/broadcom.jpg" width="1440" height="883" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Sede de Broadcom en San José">
  <figcaption>Sede de Broadcom en San José en 2019. Contexto corporativo para el análisis del silicio y la plataforma de IA.<br><small><a href="https://commons.wikimedia.org/wiki/File:Broadcom_Headquarters_San_Jose.jpg">Coolcaesar · Wikimedia Commons</a> · 2019-06-01 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

Broadcom participa en el diseño de semiconductores y redes para clientes de gran escala. También vende software de infraestructura con el que los equipos de tecnología administran entornos propios. Las dos actividades se encuentran cuando una organización quiere llevar un modelo a producción. La primera determina parte de la capacidad disponible. La segunda influye en el trabajo de preparar, operar y controlar esa capacidad.

La cuenta por chip sirve para comparar componentes. La cuenta por tarea aceptada exige seguir el recorrido completo. Un rack puede producir muchos tokens y dejar solicitudes sin resolver si la calidad es insuficiente o la respuesta llega tarde. Para entender el negocio hay que separar el ingreso del proveedor, el coste del operador y el resultado que recibe el usuario.

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/recorrido.html", anim_shell="on") }}

## La infraestructura que Broadcom ya vendía

Broadcom cerró la compra de VMware en noviembre de 2023. Su negocio reúne semiconductores y software de infraestructura. En octubre de 2025 comunicó envíos del conmutador Ethernet Tomahawk 6 Davisson. Un conmutador conecta equipos y mueve tráfico entre ellos. Un acelerador ejecuta cálculos de un modelo. Ambos pueden participar en la misma instalación y tienen funciones y ciclos comerciales distintos.

La red importa cuando el trabajo se distribuye entre dispositivos. Los datos deben llegar a los equipos que los procesan y los resultados deben regresar a tiempo. Una mejora en el cálculo puede quedar limitada por el movimiento de datos. El comprador necesita medir el sistema completo con su mezcla de solicitudes, incluyendo tiempos de espera y capacidad de mantener el servicio durante picos.

El software de VMware añade otra decisión. Un equipo que ya administra máquinas virtuales puede valorar la posibilidad de incorporar cargas de IA a una plataforma conocida. Esa continuidad puede reducir parte del trabajo inicial. También obliga a examinar licencias, conocimientos disponibles y dependencia de la plataforma. Una instalación existente ofrece un punto de partida concreto para comparar el coste de ampliar capacidad con el de contratar un servicio externo.

Para un operador, la capacidad útil se define con un plazo de servicio. Si una respuesta llega después de que termine la conversación, el usuario puede abandonar la petición y repetirla. El primer intento consume recursos aunque nunca produzca una respuesta aprovechable. La planificación debe incorporar ese trabajo y el coste de conservar margen libre para atender picos.

La elección entre ampliar un sistema y sustituirlo también depende de la vida restante de los equipos. Un dispositivo ya instalado puede tener bajo coste incremental para las próximas solicitudes. Una compra nueva exige financiar capacidad durante un periodo más largo. El operador necesita comparar ambos calendarios y separar los gastos que ya asumió de los que puede evitar si cambia de decisión.

## Jalapeño empieza por la carga

OpenAI y Broadcom presentaron en junio de 2026 Jalapeño, un acelerador orientado a inferencia. Las empresas describen una colaboración en la que los requisitos de modelos informan el diseño y Broadcom aporta implementación de silicio y redes. Celestica participa en la integración de sistemas. El acuerdo anunciado en 2025 apuntaba a 10 GW hasta finales de 2029. Es una meta de despliegue, sujeta a construcción, suministro y puesta en servicio.

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/avisos.html", anim_shell="on") }}

La inferencia es el trabajo de ejecutar un modelo para producir una respuesta. Una aplicación de conversación valora la latencia entre pasos. Un proceso por lotes puede priorizar la cantidad de trabajo completado por hora. La misma configuración puede comportarse de forma distinta en cada situación. Si el usuario necesita una respuesta durante una llamada, la capacidad máxima medida sin ese plazo aporta información limitada.

OpenAI publicó en agosto resultados de InferenceX para varios modelos. En el punto de máximo rendimiento de GPT-OSS 120B, con entrada y salida nominales de 8.000 y 1.000 tokens, informó 85.448 frente a 44.960 tokens mixtos por segundo y kW para Jalapeño y GB200. La relación es aproximadamente 1,9. La normalización utiliza la potencia nominal del chip, 700 y 1.200 W respectivamente. El resultado depende del modelo, la configuración y el punto elegido.

La medición permite formular una hipótesis sobre eficiencia. Para valorar una instalación faltan consumo del resto del sistema, refrigeración, utilización y coste de adquisición. También hay que comprobar si el punto de máximo rendimiento cumple el objetivo de latencia de la aplicación. Una cifra de pico puede ser relevante para capacidad por lotes y dejar abierta la economía de una carga interactiva.

Un diseño conjunto permite ajustar memoria, comunicación y cálculo a las características de una familia de modelos. Esa especialización puede mejorar el rendimiento en una carga prevista. También hace importante conocer qué ocurre si cambian las longitudes de los documentos o la arquitectura del modelo. El equipo de compras debería preguntar por el coste de adaptar la instalación y por las opciones disponibles si la carga prevista no llega.

La comparación de OpenAI procede de una empresa participante en el diseño. Su publicación detalla el modelo y las condiciones del benchmark. Un comprador puede utilizarla para seleccionar preguntas de prueba y después reproducir las relevantes con su propia mezcla de trabajo. Los resultados entre modelos muestran que la relación de rendimiento varía con la carga. La cifra de 1,9 se refiere a un punto concreto de GPT-OSS y no describe todas las aplicaciones.

## Del banco de pruebas al servicio

El operador podría repetir una muestra de solicitudes reales con permisos adecuados. En cada ruta registraría longitud de entrada y salida, tiempo hasta la respuesta, errores y aceptación final. Conviene mantener constantes el modelo y el criterio de calidad cuando sea posible. Si cambian las respuestas o la precisión, el coste de generar cada token deja de describir toda la diferencia.

La utilización introduce variación durante el día. Una instalación dimensionada para el pico puede pasar horas con capacidad libre. Compartir capacidad entre cargas puede mejorar el uso, siempre que los requisitos de aislamiento y tiempo lo permitan. El coste fijo del equipo se reparte entonces entre más tareas. Si todas las cargas alcanzan su pico al mismo tiempo, esa posibilidad se reduce.

La evaluación debe identificar el cuello de botella. Si la red limita el servicio, añadir aceleradores puede aportar menos que mejorar la comunicación. Si la demanda resulta insuficiente, reducir el precio de energía no recupera por sí solo el capital inmovilizado. Una decisión de compra requiere una previsión de volumen y una alternativa para el caso de que esa previsión falle.

En una prueba operativa conviene distinguir capacidad instalada, capacidad disponible y capacidad utilizada. La primera puede incluir equipos pendientes de aceptación o conexión. La segunda mide qué parte puede atender peticiones en ese momento. La tercera depende del volumen que realmente llega. Una diferencia grande entre estas cantidades puede explicar por qué un rendimiento técnico atractivo tarda en convertirse en un coste unitario competitivo.

La demanda también puede estar concentrada en unas pocas horas. Un promedio mensual de utilización puede esconder colas durante los picos y equipos ociosos el resto del día. El operador debería medir solicitudes rechazadas o retrasadas y el coste de capacidad de reserva. Aumentar la utilización media puede perjudicar los tiempos de respuesta si elimina el margen necesario para absorber variaciones.

## De muestra de ingeniería a tarea aceptada

OpenAI y Broadcom anunciaron muestras de ingeniería de Jalapeño que ejecutan cargas ML en laboratorio a frecuencia y potencia objetivo. [El anuncio de OpenAI](https://openai.com/index/openai-broadcom-jalapeno-inference-chip/) dice también que el rendimiento final seguía en medición. La siguiente decisión no es desplegar por haber arrancado, sino comprobar cuántas solicitudes cumplen calidad y latencia bajo una carga representativa.

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/umbral-operativo.html", anim_shell="on") }}

Una muestra de laboratorio demuestra que el silicio puede ejecutar una carga elegida. No establece todavía cuántas respuestas salen dentro del plazo cuando memoria, red, lotes y concurrencia se acercan al uso real. En inferencia, una respuesta rápida pero incompleta no cuenta como servicio exitoso. El criterio debe fijar el modelo, longitud de entrada, salida, límite de latencia y tasa de errores.

El ejemplo compara cien solicitudes con cuántas terminan dentro del umbral acordado. En el primer estado pasan 96 y se puede ampliar la prueba. En el segundo pasan 82 y hay que localizar colas o errores antes de sumar capacidad. En el tercero pasan 60, por lo que desplegar para tráfico real pondría en riesgo el servicio. Son resultados ficticios, no benchmark de Jalapeño.

La prueba debe enfrentar la muestra con una plataforma disponible usando exactamente la misma carga y medición. Informaría solicitudes completadas, tokens, latencia p95, energía de todo el rack, disponibilidad y respuestas que fallan la evaluación. La comparación de potencia de chip aislada puede ocultar red, memoria, refrigeración y CPU. También hay que repetirla con concurrencia y mezcla de solicitudes.

El coste por tarea útil incluye depreciación, mantenimiento, software, energía, espacio y coste de oportunidad. Una capacidad rápida a baja ocupación puede ser cara por respuesta. Una plataforma con mayor consumo instantáneo puede ganar si sirve más solicitudes aceptadas con menor latencia y menos fallos. El informe técnico prometido y un entorno de producción serían evidencia necesaria para resolver esas alternativas.

El equipo de plataforma debería definir una puerta de salida: no pasar a tráfico sensible hasta que una carga reproducible alcance el umbral de calidad, latencia y continuidad. Después mediría un piloto limitado y mantendría capacidad de reversión. El anuncio confirma ejecución temprana en laboratorio y deja abierta la eficiencia final; por eso los valores son solo un ejemplo de criterio operativo.

## Una redacción considera su nube privada

Broadcom presentó VMware AI Factory como una forma de preparar entornos de inferencia sobre VMware Cloud Foundation. La oferta conecta aprovisionamiento y operación de infraestructura con el despliegue de modelos. En un comunicado sobre VCF 9.1, un responsable de Sistemas de Malayala Manorama describió el plan del periódico de reutilizar su instalación VMware para resumir contenidos, generar titulares y ayudar a editores.

El testimonio identifica un punto de partida y una intención. Para establecer el resultado económico harían falta datos posteriores sobre tiempo de preparación, artículos procesados, correcciones y coste de operación. La revisión editorial sigue siendo parte del trabajo. Un titular generado con rapidez puede exigir cambios porque pierde un matiz o atribuye una afirmación a la persona equivocada.

Una redacción puede comparar la ruta privada con su proceso habitual. Tendría que separar el tiempo del editor del consumo de infraestructura y comprobar quién puede acceder al material antes de publicación. Los datos pueden tener restricciones de uso y conservación. El equipo conserva la responsabilidad sobre permisos y aprobación. Una plataforma conocida puede facilitar el despliegue, aunque la calidad del contenido requiere una evaluación propia.

El trabajo de una redacción tiene un valor que exige medir errores editoriales. Una propuesta puede contener nombres, fechas y atribuciones que el editor debe contrastar. Si la herramienta produce más borradores pero aumenta el tiempo de comprobación, el número de piezas aceptadas por hora puede caer. La comparación necesita textos de dificultad semejante y criterios comunes de publicación.

El responsable de tecnología puede registrar el coste de incorporar una fuente nueva, resolver incidencias y mantener los permisos después de una actualización. Parte de ese trabajo existe ya en la plataforma. La decisión incremental consiste en identificar qué horas y licencias añade la inferencia. Cuando se compara con un servicio externo, los contratos de tratamiento del contenido y la capacidad de recuperar los datos condicionan las opciones disponibles.

## Las cuentas y las garantías

En el trimestre cerrado el 1 de noviembre de 2026 Broadcom registró ingresos de 35.442 millones de dólares. Semiconductores aportó 26.534 millones y software de infraestructura 8.908 millones. La dirección cifró los ingresos de semiconductores de IA en 22.300 millones, un 245 % más interanual. En el ejercicio completo los ingresos fueron 106.531 millones, con 74.897 millones de semiconductores y 31.634 de software.

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/escala.html", anim_shell="on") }}

La cifra de IA forma parte del negocio de semiconductores. No equivale al ingreso de Jalapeño ni permite calcular cuánto corresponde a una tarea concreta. Los ingresos de software incluyen actividades más amplias que la inferencia privada. Una comparación de crecimiento debe conservar esos perímetros y distinguir los resultados realizados de las previsiones de la dirección.

El 10-K describe garantías de valor residual ligadas a arrendamientos de racks. Un acuerdo con una entidad existente tiene un límite de 29.000 millones de dólares y una exposición potencial de 1.500 millones al cierre. El informe indica que no se habían producido eventos que activasen pagos. Otro acuerdo tiene un límite de 43.000 millones y no había desplegado racks al cierre. Los límites son contingentes y corresponden a acuerdos distintos.

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/capital-publicado.html", anim_shell="on") }}

La empresa describe también un compromiso de préstamo de hasta 15.700 millones para facilitar compras de racks de un cliente. Son condiciones de financiación que importan al evaluar riesgo de utilización y contraparte. Sumar los límites a los ingresos o tratarlos como pérdidas realizadas distorsionaría las cuentas. El seguimiento útil observa despliegues, pagos, garantías activadas y capacidad de los clientes para utilizar los equipos.

Los compromisos de financiación merecen atención especial porque la venta de equipos y su explotación ocurren en momentos distintos. Un proveedor puede reconocer una venta mientras el comprador todavía instala infraestructura. Una garantía puede activarse únicamente bajo condiciones contractuales concretas. Evaluar la exposición requiere leer esas condiciones y el calendario de despliegue. El límite contractual ofrece una cota, mientras la exposición al cierre depende del estado del acuerdo.

La información pública permite identificar algunos compromisos y sus límites. Carecemos de un desglose que conecte cada garantía con utilización efectiva, ingresos del cliente y coste por tarea. Tampoco cabe atribuir todos los compromisos a un cliente conocido por anuncios de colaboración. Para evaluar el riesgo habría que observar pagos, despliegues y cambios en las obligaciones con sus respectivos periodos.

En una compra de capacidad, el contrato debe precisar qué se considera entregado. Un equipo puede estar físicamente instalado y esperar conexión, pruebas de aceptación o disponibilidad eléctrica. Para el operador, cada demora cambia el número de meses durante los que se reparten los costes fijos. Una comparación útil registra la fecha prevista y la efectiva de entrada en servicio, y distingue quién soporta el coste de cada retraso. El rendimiento del chip medido en laboratorio no resuelve esas diferencias contractuales.

En los periodos de demanda baja, el coste marginal de atender otra solicitud puede ser pequeño aunque el coste medio siga alto. Esa distinción importa al aceptar cargas adicionales y al decidir si comprar otro rack. Para la primera decisión se compara el gasto evitable de la nueva carga. Para la segunda se necesita el coste completo durante la vida de la instalación, con escenarios de utilización y una estimación del valor residual que pueda revisarse.

## Una cuenta sensible a la utilización

Supongamos dos instalaciones hipotéticas con costes mensuales fijos de 120.000 y 150.000 dólares. La primera puede completar hasta 100.000 tareas aceptadas al mes y la segunda hasta 160.000 bajo el mismo objetivo de calidad. Para simplificar, el coste variable es de 0,10 dólares por tarea aceptada en ambas. Son cifras de ejercicio y no precios ni resultados de Broadcom.

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/coste.html", anim_shell="on") }}

Con 80.000 tareas, la primera cuesta 128.000 dólares y la segunda 158.000. El coste unitario es 1,60 y 1,975 dólares respectivamente. Si la demanda alcanza 100.000, la primera cuesta 130.000 y la segunda 160.000. La segunda todavía tiene capacidad libre. Su ventaja potencial aparece cuando la demanda supera el límite de la primera y existe una alternativa costosa para atender el exceso.

Con 140.000 tareas, supongamos que la primera deriva 40.000 a un servicio externo a 1 dólar cada una. Su coste es 120.000 fijos, 10.000 variables internos y 40.000 externos, un total de 170.000. La segunda cuesta 164.000. El saldo favorable de 6.000 depende de que la capacidad adicional esté disponible y cumpla el mismo criterio. Si el servicio externo cuesta 0,70 dólares, la primera baja a 158.000 y recupera la ventaja.

La cuenta cambia también con la duración del compromiso. Si el pico dura una semana, contratar capacidad externa para el exceso puede ser razonable. Si se mantiene durante años, la ampliación puede repartir el coste fijo entre más tareas. Conviene incluir instalación, energía, operación y coste de financiación en el periodo pertinente. Una comparación mensual aislada puede omitir el coste de equipos que llegan antes que la demanda.

La comparación editorial también necesita una referencia sin generación. Un periodista puede preparar un titular a partir de una plantilla y datos verificados. Si esa vía requiere poco tiempo, la nueva infraestructura tiene menos margen para recuperar su coste. En cambio, reunir hechos de varios documentos puede consumir una parte considerable de la jornada. Separar ambos tipos de trabajo permite ver dónde la asistencia cambia realmente el esfuerzo.

Un piloto puede repartir una muestra de textos entre procesos y pedir a los editores que registren los cambios antes de aprobar cada pieza. Conviene conservar las razones de rechazo y el tiempo empleado en comprobar fuentes. Una reducción de minutos de redacción puede perderse cuando aumenta la revisión. El coste por pieza publicada debe incluir también los borradores que nunca llegan a publicarse.

## Qué habría que medir en VMware

Para la redacción, el cálculo empieza por el coste de preparar el entorno y mantenerlo. Una comparación incluiría licencias, horas del equipo, infraestructura y revisión humana. Si la alternativa es un servicio externo, habría que incorporar sus condiciones de acceso y el tiempo necesario para adaptar el flujo editorial. El mismo conjunto de textos permitiría comparar calidad y correcciones.

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/resultado.html", anim_shell="on") }}

Una prueba puede separar titulares sencillos de resúmenes que requieren contrastar varias fuentes. En el primer grupo, un editor puede aceptar una propuesta tras una lectura breve. En el segundo, cada afirmación decisiva puede necesitar comprobación. El tiempo total hasta la aceptación es la medida relevante para la redacción. Contar propuestas generadas podría favorecer una configuración que obliga a rehacer muchas de ellas.

La privacidad del entorno requiere verificar permisos, registros y políticas de retención. El hecho de alojar el modelo en infraestructura propia no determina por sí solo quién accede a cada documento. Si la configuración cambia, el equipo debe poder comprobar que las restricciones siguen vigentes. La decisión de continuar dependería del resultado editorial y del coste de mantener esos controles.

La segunda instalación del ejemplo cuesta 164.000 dólares a 140.000 tareas y la primera 170.000 si cada tarea externa cuesta un dólar. La diferencia depende de que ambos sistemas completen trabajo comparable. Si una parte de las respuestas de la segunda necesita corrección, el coste por tarea aceptada aumenta. El operador debería contabilizar esas correcciones y verificar el servicio externo con el mismo criterio.

También hay un coste de oportunidad. La capacidad libre puede destinarse a otra carga si los controles y horarios son compatibles. Ese uso puede mejorar la cuenta de la instalación grande. Si la capacidad permanece ociosa, repartir el coste fijo entre el máximo teórico de tareas daría una imagen demasiado favorable. La prueba debe utilizar volumen real y escenarios de demanda que puedan revisarse con datos de operación.

El coste energético merece una medición independiente. La potencia nominal del chip sirve para normalizar el benchmark publicado. El contador de una instalación registra también otros equipos y servicios auxiliares. Para pasar de una unidad a otra hace falta medir la energía atribuible a la carga y especificar cómo se distribuye el consumo común. Una instalación con refrigeración o utilización distintas puede producir una relación diferente de la observada en el chip.

El comprador debería establecer antes de la prueba qué diferencia considera material. Si el ahorro previsto es pequeño frente a la variación semanal de demanda, una sola semana favorable ofrece poca seguridad. Repetir la medición en periodos representativos ayuda a distinguir una mejora persistente de un cambio en la mezcla de solicitudes. La comparación puede detenerse cuando la diferencia observada sea suficientemente precisa para la decisión de compra.

## Una prueba que puede refutar la ventaja

La hipótesis del acelerador ganaría fuerza si una carga comparable mantuviera calidad y latencia con menor coste total por tarea aceptada. La prueba debería incluir periodos de demanda baja y alta, y separar potencia del chip de consumo de la instalación. Una ventaja en el benchmark puede reducirse si hay poca utilización o si el cuello de botella se desplaza a la red.

La hipótesis del software exige otra observación. Un equipo que ya usa VMware tendría que demostrar que la preparación y operación de la inferencia privada ahorran más de lo que cuestan las licencias y el mantenimiento adicionales. Si la plataforma acelera el arranque y deja una carga operativa elevada, el balance puede cambiar después del primer mes. La renovación del contrato ofrece una ocasión para revisar ese cálculo.

Hay explicaciones alternativas para el crecimiento de Broadcom. Los ingresos pueden aumentar por el calendario de entregas, por una mezcla distinta de componentes o por el tamaño de los proyectos. El volumen vendido no mide directamente la utilización posterior del cliente. La evidencia que conectaría ambas cosas requiere información que las cuentas públicas no desglosan por instalación.

Una comparación de capacidad contratada necesita además un escenario de demanda inferior al previsto. Si el cliente reduce sus pedidos, el proveedor puede conservar ventas ya reconocidas y afrontar obligaciones futuras ligadas al acuerdo. El operador necesita identificar qué pagos son fijos y qué gastos puede reducir. El coste por tarea sube cuando el volumen cae y la instalación sigue generando los mismos gastos de financiación y mantenimiento.

La decisión puede dividirse en etapas cuando el contrato y el calendario de instalación lo permiten. Una primera capacidad sirve para medir demanda y calidad. Una ampliación posterior puede evitar capital inmovilizado, aunque también puede dejar al operador expuesto a plazos de entrega más largos. Conviene comparar el coste de esperar con el de mantener capacidad sin utilizar y registrar qué información haría cambiar la decisión.

## Broadcom y el coste de cada tarea de inferencia

Broadcom presentó en agosto de 2026 VMware Private AI Cloud, que combina inferencia, agentes y máquinas virtuales tradicionales en una nube privada. La plataforma lleva el modelo hasta los datos de la empresa y dice atender costes de hardware, complejidad operativa y consumo de tokens. Para quien decide llenar un rack, esa propuesta convierte el coste por tarea en una pregunta de arquitectura. La alternativa de enviar todo a una nube pública puede acelerar un piloto, pero la soberanía y el tráfico de datos podrían limitarla. El anuncio no aporta pruebas de ahorro para una instalación concreta. [El lanzamiento de Private AI Cloud](https://investors.broadcom.com/news-releases/news-release-details/broadcom-introduces-vmware-private-ai-cloud-enabling-enterprises) describe la oferta y sus límites.

La decisión tampoco es elegir entre un solo proveedor de GPU y un sistema de cómputo aislado. Broadcom dice que VMware Cloud Foundation valida modelos de varios proveedores para ejecutarlos en instalaciones privadas como un servicio interno. En la nota de agosto de 2026 menciona Nemotron 3, Gemma 4, Qwen 3.7-Max y GLM 5.2, además de infraestructura heterogénea. La amplitud puede reducir la dependencia de un modelo único, aunque la compatibilidad validada no garantiza que todos rindan igual en cada carga. Antes de dimensionar un rack, el operador tendría que comparar latencia, memoria, consumo y utilización con su propio tráfico. [La validación de modelos en VCF](https://investors.broadcom.com/news-releases/news-release-details/vmware-cloud-foundation-brings-leading-ai-models-private-ai) enumera ese ecosistema.

El coste de inferencia también depende de qué información debe consultar el agente. Broadcom propone en Tanzu convertir datos estructurados y no estructurados en productos gobernados que los agentes puedan encontrar dentro de la nube privada. La empresa señala que datos sin curar pueden generar respuestas incorrectas, mientras el movimiento entre nube y repositorios puede sumar cargos de salida. En la escena del operador, una capa de conocimiento local evita mover cada consulta a un servicio remoto, pero exige mantener la calidad y vigencia de los datos. El comunicado no publica una tasa de exactitud ni una mejora de coste observada. [Las nuevas bases de datos listas para IA](https://investors.broadcom.com/news-releases/news-release-details/broadcom-unveils-ai-ready-data-foundations-vmware-tanzu-platform) detallan la arquitectura.

Una respuesta rápida no basta si el agente tiene permisos más amplios de los necesarios. Broadcom presentó AgentMinder para tratar cada agente como una identidad empresarial con una misión, herramientas y recursos autorizados. La nota añade controles de ejecución y registros auditables. Ese mecanismo cambia la decisión del equipo de infraestructura: puede abrir acceso limitado al sistema de datos usado por una tarea, en vez de conceder credenciales generales. Si el ámbito autorizado queda demasiado estrecho, el agente no completa el flujo. Si queda demasiado amplio, una instrucción errónea puede ampliar el daño. Broadcom no publica datos de incidentes ni de eficacia. [La oferta de identidad y observabilidad para agentes](https://investors.broadcom.com/news-releases/news-release-details/broadcom-delivers-end-end-security-identity-and-observability) explica esos guardarraíles.

La versión 9.1 de VMware Cloud Foundation busca sostener inferencia en servidores ya instalados mediante gestión de memoria, compresión y operación automatizada. Broadcom presenta una ruta para aumentar la densidad de carga sin una renovación inmediata de hardware y deja elegir entre aceleradores de AMD y NVIDIA. Para el responsable que compara dos presupuestos, reutilizar servidores puede aplazar una compra, pero solo si el rendimiento de las tareas sigue siendo aceptable. Las cifras públicas no separan el ahorro atribuible a la plataforma del efecto de la mezcla de cargas. [El anuncio de VCF 9.1](https://investors.broadcom.com/news-releases/news-release-details/broadcom-announces-vmware-cloud-foundation-91-enabling-secure) especifica esas capacidades de producción.

Broadcom citó una encuesta de infraestructura de 2026 según la cual 56 percent de las empresas encuestadas ya ejecuta o planea ejecutar inferencia de IA en nube privada. También informó que 62 percent de líderes de TI expresaban preocupación alta o extrema por costes de infraestructura para IA generativa y agéntica. Es una señal de decisiones de compra y preocupación declarada, no una medición de coste por token ni una muestra de clientes de Broadcom. En el caso de un rack, la comparación correcta necesita coste total, utilización y rendimiento de una carga representativa. [Private Cloud Outlook 2026](https://investors.broadcom.com/news-releases/news-release-details/broadcoms-private-cloud-outlook-2026-reveals-ai-tipping-point) reúne esas respuestas.

Para operadores de telecomunicaciones, Broadcom presentó Telco Cloud Platform 9 con GPU como servicio multiinquilino y datos de clientes aislados lógicamente. La arquitectura pretende escalar capacidad de IA sin dar a cada operador una instalación dedicada, y menciona parches en vivo para actualizar anfitriones sin interrumpir máquinas virtuales. El contrafactual es reservar aceleradores ociosos para mantener aislamiento más fuerte y predecible. La opción compartida puede subir utilización, pero obliga a medir contención, límites de acceso y calidad del servicio bajo picos. La compañía anuncia capacidades, no un benchmark de densidad con clientes. [La plataforma Telco Cloud](https://investors.broadcom.com/news-releases/news-release-details/broadcom-announces-vmware-telco-cloud-platform-9-drive-greater) describe el enfoque de uso compartido.

## Qué observar en los próximos despliegues

El próximo dato útil sería la proporción de capacidad instalada que entra en servicio y mantiene una carga suficiente. También importan el coste energético por trabajo aceptado y las renovaciones del software privado tras un periodo de operación. Los objetivos anunciados de capacidad pueden orientar la escala del proyecto. Su cumplimiento necesita verificarse con entregas y operación efectiva.

Broadcom vende componentes y plataformas que pueden reducir fricciones en distintos puntos del despliegue. El valor para el cliente depende de la combinación. Si la red, el silicio y la operación permiten completar más trabajo con calidad comparable, existe una base para repetir la compra. Si la capacidad espera demanda o la revisión consume el tiempo ahorrado, la cuenta se debilita aunque los ingresos iniciales del proveedor hayan crecido.

## Fuentes y alcance

[Broadcom, resultados FY2026](https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-fourth-quarter-and-fiscal-year-2026) · [Broadcom, 10-K FY2026, compromisos y contingencias](https://www.sec.gov/Archives/edgar/data/1730168/000173016826000094/avgo-20261101.htm)

[OpenAI, presentación de Jalapeño](https://openai.com/index/openai-broadcom-jalapeno-inference-chip/) · [OpenAI, resultados y configuración del benchmark](https://openai.com/index/jalapeno-first-results/) · [OpenAI, acuerdo de 2025](https://openai.com/index/openai-and-broadcom-announce-strategic-collaboration/)

[Broadcom, VMware AI Factory](https://investors.broadcom.com/news-releases/news-release-details/broadcom-announces-vmware-ai-factory-enabling-faster-time) · [Broadcom, VCF 9.1, p. 2](https://investors.broadcom.com/node/64326/pdf#page=2) · [Broadcom, Tomahawk 6](https://www.broadcom.com/company/news/product-releases/63626)

**Corte de investigación** 21 de diciembre de 2026. La instalación y la cuenta de utilización son hipotéticas. Las garantías son contingentes y los resultados de rendimiento proceden de una configuración publicada por OpenAI.

[Ver todos los análisis](../index.md)
