---
title: AMD · Cómo aplica la IA
seo_title: AMD · Cómo aplica la IA
description: "Cómo gestiona AMD las consultas sobre fechas de pedidos y qué cambia al ampliar la memoria disponible para ingeniería."
lang: es
date: '2026-12-03'
date_modified: '2026-12-27'
hide:
- navigation
video: amd-video.mp4
video_date: 2026-12-04
video_poster: amd-video.jpg
video_title: AMD y los costes de pedidos y capacidad
video_summary: Consultar fechas de pedidos · Ampliar memoria para ingeniería
video_duration: PT132.4S
video_captions: amd-video-visual-text.vtt
video_transcript: amd-video-transcript.html
video_chapters:
- name: "Fechas de entrega y capacidad de ingeniería"
  start: 0
  end: 11.033333
- name: "Qué publicó AMD IT"
  start: 11.033333
  end: 22.066667
- name: "Tiempo hasta confirmar el pedido"
  start: 22.066667
  end: 33.1
- name: "Asistente frente al formulario"
  start: 33.1
  end: 44.133333
- name: "Cómo se amplía la memoria de ingeniería"
  start: 44.133333
  end: 55.166667
- name: "Los servidores del despliegue inicial"
  start: 55.166667
  end: 66.2
- name: "La estimación de compra de AMD"
  start: 66.2
  end: 77.233333
- name: "La ampliación y el coste total"
  start: 77.233333
  end: 88.266667
- name: "El coste de perder velocidad"
  start: 88.266667
  end: 99.3
- name: "Data Center en las cuentas"
  start: 99.3
  end: 110.333333
- name: "Data Center dentro de AMD"
  start: 110.333333
  end: 121.366667
- name: "La proyección de ahorro de MEXT"
  start: 121.366667
  end: 132.4
video_takeaways:
  - "El asistente de AMD IT consulta la disponibilidad en el ERP."
  - "El equipo se propuso pasar de 20 a 30 minutos por consulta a menos de dos."
  - "En ingeniería, AMD IT comunicó un 20 % más de memoria utilizable con MEXT."
---


# AMD · Cómo aplica la IA

{{ include_html("snippets/analisis-de-empresas/sp500/amd/laboratorio.html", anim_shell="on") }}

## Dos presupuestos en la misma empresa

Una persona de ventas recibe una pregunta sobre la fecha de un pedido. Al mismo tiempo, un equipo de ingeniería solicita más memoria para ejecutar sus cargas. La primera necesita una respuesta respaldada por datos de disponibilidad. El segundo necesita capacidad que mantenga el rendimiento de sus aplicaciones. La escena es hipotética y reúne dos decisiones que AMD describe en sus operaciones internas.

<figure>
  <img src="/assets/images/amd/amd.jpg" width="1280" height="960" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Procesador AMD EPYC 7501 de ingeniería">
  <figcaption>Procesador de ingeniería AMD EPYC 7501 en 2018. Ilustra la familia de productos de servidor citada en el análisis.<br><small><a href="https://commons.wikimedia.org/wiki/File:EpycProcessor.jpg">Raysonho @ Open Grid Scheduler / Grid Engine · Wikimedia Commons</a> · 2018-11-01 · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

Para ventas, el coste aparece en los minutos que un especialista dedica a consultar información. Para ingeniería, aparece en la compra y operación de infraestructura. Una herramienta puede reducir las esperas del primer equipo. Otra puede cambiar la cantidad de memoria física que compra el segundo. La unidad económica de cada decisión es diferente.

AMD vende procesadores y aceleradores a clientes que afrontan sus propias decisiones. Sus equipos internos también utilizan tecnología de la empresa. Seguir ambos casos permite preguntar qué trabajo se ahorra, contra qué alternativa se compara y qué parte del resultado se puede observar en las cuentas.

{{ include_html("snippets/analisis-de-empresas/sp500/amd/recorrido.html", anim_shell="on") }}

## La base de datos llegó antes que el asistente

AMD puso en marcha AXCENT en enero de 2023 para reunir sistemas de planificación de AMD y Xilinx sobre SAP S/4HANA. La integración proporcionó una base desde la que consultar pedidos. La empresa también describió pruebas de cargas de diseño electrónico sobre servidores EPYC propios en 2024. Son antecedentes de dos trabajos que después incorporaron nuevas herramientas.

Una pregunta sobre disponibilidad depende de los datos de asignación, inventario y suministro. Si esas fuentes están separadas o utilizan identificadores distintos, el especialista dedica tiempo a reunirlas. Un asistente puede facilitar la consulta, aunque la calidad de la respuesta sigue dependiendo de la actualización de los registros.

Esta secuencia importa para atribuir resultados. Una mejora posterior puede combinar datos unificados, una interfaz nueva y un modelo generativo. Para estimar la contribución del modelo, el equipo debería compararlo con una consulta estructurada al mismo ERP. Una comparación con el proceso anterior completo mide el cambio conjunto y deja abierta la aportación de cada componente.

El cambio de sistemas de planificación puede alterar la forma de medir el punto de partida. Si antes un especialista buscaba datos en dos aplicaciones y ahora dispone de una fuente común, parte del tiempo desaparece incluso sin IA generativa. Conviene registrar cuándo entró en servicio cada mejora. Una medición tomada antes de la integración de datos puede atribuir al asistente minutos que ya se habían recuperado.

La unificación también crea trabajo de mantenimiento. Los equipos necesitan acordar qué identificador representa un pedido y qué estado se considera vigente. Un error de correspondencia puede propagarse a muchas consultas. Para el responsable de operaciones, la calidad de esos registros determina qué parte del trabajo puede delegarse y qué excepciones siguen necesitando experiencia humana.

## Pedidos que necesitan una fecha

En junio de 2025 AMD IT describió su trabajo con SAP y Deloitte para responder consultas de pedidos. La solución conectó SAP Business Technology Platform con el entorno S/4HANA y permitió introducir números de pedido. El sistema utiliza información de asignación y disponibilidad para preparar una respuesta. El acceso se amplió a operaciones de clientes y ventas.

{{ include_html("snippets/analisis-de-empresas/sp500/amd/avisos.html", anim_shell="on") }}

TI planteó pasar de consultas de 20 a 30 minutos a menos de dos y estimó un ahorro anual de 3.000 horas. La cifra de horas es una estimación de la empresa. La publicación no ofrece el volumen de consultas comparable ni la distribución de tiempos y correcciones necesarios para reconstruir el resultado.

Una fecha de entrega puede cambiar cuando cambia la asignación del pedido. Si el registro tiene varias líneas, una respuesta útil debe identificar cuál se consulta y qué información está vigente. Una respuesta rápida para el pedido equivocado genera otra consulta. El tiempo relevante incluye el momento en que ventas puede comunicar una fecha comprobada al cliente.

El recorrido del usuario puede incluir preguntas sucesivas. Una persona comienza con un número de pedido y luego pregunta por una línea concreta. Una interfaz conversacional podría facilitar esa segunda consulta. Un formulario puede ofrecer directamente la lista de líneas y estados disponibles. Para comparar ambas vías hay que observar la secuencia completa hasta la respuesta que se comunica al cliente.

El resultado debe guardar relación con el momento de la consulta. Si la disponibilidad cambia entre la primera pregunta y la aprobación, una respuesta anterior puede quedar obsoleta. La prueba debería registrar la hora de consulta y la del envío al cliente. También conviene contar cuántas veces una actualización obliga a revisar una respuesta que ya parecía terminada.

Una muestra de pedidos con incidencias puede servir para evaluar las excepciones. El sistema debería reconocer cuándo falta un dato de asignación o existen fechas incompatibles. Derivar el caso a un especialista consume tiempo y puede ser la decisión correcta. Penalizar toda derivación incentivaría respuestas aparentemente completas que trasladan el error al cliente.

Para reconstruir una estimación de horas, el equipo necesita saber cuántas consultas entran y qué proporción termina sin intervención adicional. Una consulta resuelta en dos minutos y otra remitida a un especialista tienen costes diferentes. La media debe incluir ambas. El informe de AMD ofrece una estimación anual de horas y un objetivo de tiempo, pero esas dos cifras por sí solas no permiten deducir el volumen efectivo de consultas.

La supervisión puede empezar con una muestra semanal de respuestas. Una fecha correcta en el momento de consulta puede dejar de serlo después de un cambio de suministro. Separar errores de información de cambios posteriores ayuda a identificar qué parte del trabajo corresponde al asistente y cuál a la dinámica normal del pedido.

El [informe anual de AMD](https://ir.amd.com/financial-information/sec-filings/content/0000002488-26-000018/amd-20251227.htm) sitúa la disponibilidad en el contexto de la cadena de suministro. La [documentación de Oracle sobre reservas](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/fascp/keep-availability-in-global-order-promising-and-inventory-management-synchronized.html) ilustra un problema que se puede probar con independencia del proveedor de software. Si dos clientes consultan el último lote y uno lo reserva, ¿cuándo deja el otro de ver la fecha anterior? Registraría ese intervalo antes de valorar el tiempo ahorrado por respuesta.

## Una fecha depende de que el inventario siga vigente

AMD describe un asistente generativo conectado a SAP para consultar asignación y disponibilidad de pedidos. Su [caso de programación](https://www.amd.com/en/blogs/2025/transforming-order-scheduling-with-generative-ai.html) contrasta un tiempo de respuesta de 20–30 minutos con un objetivo inferior a dos y estima 3.000 horas ahorradas al año. No publica número de tareas, uso medido, errores ni coste. Una respuesta rápida solo ayuda si el inventario no cambió mientras se preparaba la promesa.

{{ include_html("snippets/analisis-de-empresas/sp500/amd/umbral-operativo.html", anim_shell="on") }}

El proceso empieza cuando ventas pregunta por una fecha para un pedido. El asistente recupera número, asignación y disponibilidad del sistema conectado, y prepara una respuesta con la fuente. Antes de comprometerse, la persona responsable confirma que la cantidad reservada sigue libre y que la fecha incluye transporte y restricciones de planta. Si el inventario cambió desde la consulta, el borrador debe marcarse obsoleto y volver a consultarse. El sistema no convierte una señal anterior en garantía de despacho.

El gráfico es hipotético y mide minutos por pedido hasta una respuesta segura. Las barras suman consulta inicial y comprobación final. Con inventario estable, la verificación añade poco tiempo y la fecha se puede confirmar. Si se consume una parte del lote, la persona debe recalcular la asignación y ofrecer otra fecha. Si dos sistemas discrepan, se detiene la promesa hasta resolver el registro. Las cifras no son observaciones de AMD ni reproducen su objetivo de menos de dos minutos.

Para evaluar el caso real se necesitan pedidos elegibles, tiempo desde consulta hasta respuesta, fechas corregidas, promesas incumplidas, consultas repetidas, tasa de escalado y tiempo humano. La comparación debe usar pedidos equivalentes, no solo el promedio de respuesta. Las 3.000 horas son una estimación anual comunicada por AMD, sin población ni costes publicados. Para obtener ahorro neto hay que descontar implementación, soporte, revisiones y trabajo trasladado a ventas u operaciones.

El criterio de despliegue debería exigir que la fecha confirmada sobreviva al control de inventario y que errores y recontactos no aumenten. Si la lectura está desactualizada, se vuelve a consultar antes de responder. Si falta una reserva fiable, el equipo ofrece una fecha provisional claramente identificada o escala. La tesis ganaría evidencia con una serie que compare tiempo total, exactitud de promesa y coste por pedido bajo el flujo anterior. Una respuesta más rápida no justifica una entrega que luego debe rectificarse.

## La alternativa es una consulta estructurada

Imaginemos que una empresa recibe 10.000 preguntas al año. Una consulta manual requiere 25 minutos y un asistente deja el tiempo medio en cuatro minutos, con revisión incluida. El ahorro sería de 210.000 minutos, o 3.500 horas. Si el coste del tiempo es de 35 dólares por hora, la capacidad liberada valdría 122.500 dólares antes de gastos de operación. Son supuestos ilustrativos.

{{ include_html("snippets/analisis-de-empresas/sp500/amd/coste.html", anim_shell="on") }}

Una alternativa es un formulario conectado al ERP que devuelve campos definidos. Supongamos que reduce el tiempo a siete minutos y cuesta 35.000 dólares al año. El asistente cuesta 75.000. Frente al formulario, los tres minutos adicionales de ahorro por consulta equivalen a 500 horas, o 17.500 dólares. El coste adicional es de 40.000 y el saldo incremental resulta negativo en 22.500 dólares.

El resultado cambiaría si las preguntas fueran menos estructuradas y el formulario exigiera varias iteraciones. Con ocho minutos de ventaja por consulta, el asistente liberaría unas 1.333 horas adicionales, valoradas en unos 46.667 dólares. Tras los 40.000 de coste adicional, quedarían aproximadamente 6.667. La decisión depende del tipo de pregunta, del volumen y del tiempo de revisión efectivo.

El cálculo valora capacidad de trabajo. Para afirmar un ahorro de caja habría que observar reducción de horas extraordinarias, contratación externa u otro gasto evitable. Una empresa puede aprovechar el tiempo para atender más clientes sin reducir su nómina. Ese resultado tiene valor, pero exige medir el trabajo adicional que realmente se completa.

Los presupuestos de operaciones deben distinguir horas liberadas de costes evitados. Las 3.000 horas estimadas por AMD equivalen a capacidad de trabajo, cuyo valor depende de lo que el equipo pueda hacer con ella. La reducción de un pedido de infraestructura puede tener un efecto de caja diferente. Para compararlos se necesitan periodos y costes completos compatibles.

En el ejemplo de consultas, el umbral frente al formulario es de algo más de cuatro minutos adicionales ahorrados por consulta. Con 10.000 consultas y un coste de 35 dólares por hora, recuperar 40.000 dólares exige unas 1.143 horas, o 6,86 minutos por consulta. Un ahorro de tres minutos queda por debajo de ese umbral. La cuenta cambia si el volumen crece o si el coste de mantener el asistente disminuye.

## Memoria para ingeniería

AMD IT comenzó a desplegar MEXT en septiembre de 2026 sobre servidores EPYC utilizados por ingeniería. La tecnología emplea almacenamiento flash NVMe para ampliar la memoria utilizable. AMD describe un componente de IA predictiva que anticipa qué páginas necesitará la aplicación. La comparación económica del caso se hace con la compra de capacidad DRAM equivalente.

{{ include_html("snippets/analisis-de-empresas/sp500/amd/resultado.html", anim_shell="on") }}

El detalle del estudio identifica 86 hosts y aproximadamente 58 TB adicionales. El titular redondea la población a unos 90 servidores. AMD comunica un 20 % más de memoria utilizable y un coste de ampliación un 82 % inferior al de la DRAM equivalente. Estima un ahorro de 2,78 millones de dólares para el despliegue inicial.

La página de detalle menciona unos 3,3 millones de dólares para adquirir DRAM y aproximadamente 601.000 dólares para MEXT. Son importes redondeados que no reproducen exactamente el ahorro publicado al restarlos. Para una decisión propia conviene solicitar el presupuesto desglosado y el horizonte de comparación. El porcentaje de ahorro se refiere a la ampliación comparada y no a todo el coste de los servidores.

La capacidad anunciada puede ayudar cuando una aplicación necesita mantener grandes conjuntos de datos. El valor depende de cuántas veces accede a las partes que se encuentran fuera de la memoria más rápida. Dos servidores con la misma capacidad adicional pueden mostrar tiempos de ejecución distintos. Una aplicación sensible a accesos frecuentes puede consumir más tiempo de ingeniería aunque el coste de compra sea menor.

La comparación necesita un periodo que incluya picos de carga y cambios de aplicación. Si el patrón de acceso cambia después de una actualización, la política que anticipa páginas puede comportarse de otra manera. El equipo debería conservar una configuración de referencia y repetir las mediciones cuando cambie la carga. El coste de mantener esa capacidad de verificación forma parte de la operación.

La comparación de formularios también requiere distinguir el coste inicial de los gastos recurrentes. Un formulario puede exigir que alguien mantenga campos y reglas cuando cambia el ERP. Un asistente necesita además revisar respuestas y mantener sus conexiones. En el ejemplo ambos costes anuales se suponen conocidos. En una compra real conviene contrastarlos con horas de soporte y facturas del periodo.

Los casos difíciles pueden concentrarse en determinados equipos. Una política que ofrece el asistente solo cuando el formulario no resuelve la consulta añade un paso de selección. Su coste debe entrar en la prueba. Si esa segunda ruta evita suficientes consultas al especialista, puede compensar aunque el uso total del modelo sea reducido.

## La memoria adicional tiene condiciones

Una aplicación puede necesitar más espacio y ser sensible a la demora de acceso. La memoria física y la capacidad apoyada en flash tienen características distintas. La utilidad de la ampliación depende de qué datos se consultan con frecuencia y de cómo cambia la carga durante el trabajo. Una prueba necesita observar el tiempo de ejecución y la variación de latencia además de los terabytes disponibles.

{{ include_html("snippets/analisis-de-empresas/sp500/amd/escala.html", anim_shell="on") }}

Supongamos que un equipo debe ampliar diez servidores. Comprar DRAM cuesta 400.000 dólares y una alternativa con flash y software cuesta 100.000. Si la segunda opción añade 40.000 dólares anuales de operación durante tres años, el coste total alcanza 220.000. La diferencia favorable es de 180.000 antes de considerar financiación y valor residual. Las cifras son hipotéticas y se refieren a una misma capacidad objetivo.

Si las cargas tardan más y consumen capacidad adicional equivalente a 70.000 dólares al año, el coste total sube a 430.000. La ventaja desaparece y la alternativa de DRAM queda 30.000 dólares por debajo. El ejemplo muestra por qué la capacidad utilizable necesita acompañarse de una medida de trabajo terminado bajo el mismo plazo.

Una compra de DRAM puede tener un plazo de entrega diferente al de una ampliación basada en software y almacenamiento. Esa diferencia puede importar si ingeniería espera capacidad para un proyecto con fecha fija. Para valorarla habría que observar cuándo empieza a trabajar el servidor y cuánto trabajo se adelanta. El coste de retraso debe aparecer separado del precio de los componentes.

En el ejemplo de diez servidores, la ventaja de 180.000 dólares absorbe hasta 60.000 adicionales al año durante tres años antes de desaparecer. Si se atribuyen 70.000 anuales a pérdida de rendimiento, el coste supera al de DRAM en 30.000. El umbral supone costes constantes y deja fuera el valor residual. Una variación en el precio de DRAM modificaría también el punto de equilibrio.

## Qué dicen las ventas de AMD

En el trimestre cerrado el 26 de septiembre de 2026 AMD registró 13.377 millones de dólares en ingresos netos. Data Center aportó 8.546 millones frente a 4.341 millones un año antes. El resultado operativo del segmento fue de 2.882 millones. La empresa atribuyó el crecimiento principalmente a demanda de EPYC e Instinct.

Data Center incluye varias familias de productos. Sus ingresos muestran demanda de clientes externos y reúnen actividades más amplias que las dos iniciativas internas. El tiempo recuperado en pedidos y la compra de memoria evitada corresponden a presupuestos diferentes. No hay una conciliación pública que permita sumar esos ahorros a los ingresos o calcular su contribución al margen del grupo.

El estudio MEXT proyecta superar 60 millones de dólares de ahorro con 2.000 servidores a finales de 2027. La proyección depende del volumen desplegado y del coste de DRAM utilizado como referencia. Las condiciones de compra pueden variar. El importe proyectado requiere verificar despliegues y precios antes de tratarlo como ahorro realizado.

{{ include_html("snippets/analisis-de-empresas/sp500/amd/capital-publicado.html", anim_shell="on") }}

El caso MEXT compara una ampliación concreta con capacidad DRAM equivalente. Para llevar esa comparación a otro centro, hay que comprobar configuración, precios y necesidades de rendimiento. La cifra del 82 % no describe el ahorro sobre todo el presupuesto de TI. Tampoco establece que todas las aplicaciones puedan trasladar memoria al almacenamiento con la misma eficacia.

Un registro de decisiones puede conservar por servidor la capacidad añadida, las cargas admitidas y el coste de soporte. Si un equipo vuelve a DRAM por problemas de latencia, esa reversión debe entrar en la cuenta del conjunto. Evaluar solo las instalaciones que continúan usando la solución introduciría un sesgo favorable. La muestra completa permite medir qué parte del parque obtiene el beneficio previsto.

La cifra de memoria añadida describe capacidad disponible en el caso publicado. Para evaluar el resultado de ingeniería interesa cuántas ejecuciones pudieron completarse dentro del plazo acordado. La capacidad que permanece libre tiene valor como margen para picos, pero su coste debe distribuirse sobre un volumen realista. Una instalación con poca actividad puede tener un coste por trabajo superior al de otra con menos memoria.

La decisión de ampliar a más servidores debe considerar el momento de renovar los equipos. Un servidor próximo al final de su vida puede ofrecer pocos meses para recuperar la inversión adicional. Comparar un gasto de compra con tres años de operación requiere especificar si el equipo seguirá disponible durante todo ese periodo.

## Gobierno de dos decisiones

En pedidos, el responsable de datos debe establecer quién puede consultar información de asignación y qué ocurre si la respuesta queda desactualizada. AMD documentó un refuerzo de controles de acceso en enero de 2024. Una consulta puede contener información comercial sensible. La evaluación necesita comprobar que cada usuario ve los pedidos que le corresponden y que las respuestas permiten identificar su origen.

En infraestructura, el equipo necesita registrar qué aplicaciones pueden utilizar la ampliación y qué requisitos de rendimiento deben mantener. La decisión de despliegue debe contemplar las cargas que no toleren el cambio y el coste de volver a la configuración anterior. El presupuesto de memoria y el de horas de ingeniería se relacionan cuando una ejecución lenta retrasa trabajo posterior.

AMD también ha descrito un programa de revisión de aplicaciones internas y formación por funciones. La gobernanza puede ayudar a identificar usos repetidos y responsables. El efecto económico requiere seguir cada caso con su propio indicador. Contar herramientas aprobadas informa sobre el programa y deja pendiente la pregunta de cuánto trabajo se completa con ellas.

La proyección de 2.000 servidores equivale a una escala muy superior a la del despliegue inicial. Multiplicar mecánicamente el ahorro por host supone que el coste de DRAM, la capacidad añadida y la composición de cargas permanecen constantes. Esas condiciones pueden cambiar. Una proyección útil separaría servidores candidatos, instalaciones aprobadas y equipos que ya prestan servicio.

En pedidos, la misma disciplina exige distinguir consultas recibidas, respuestas producidas y fechas confirmadas. Una consulta repetida después de una corrección añade trabajo al proceso. El indicador final puede ser el coste por respuesta aceptada, acompañado de la proporción de consultas que requieren intervención. La evolución semanal ayuda a detectar si una mejora inicial se mantiene después de ampliar el acceso.

La asignación del coste de un servidor también depende de su uso. Si varias aplicaciones comparten equipo, distribuir el coste por número de usuarios puede favorecer a las cargas más intensivas. Un registro de horas de ejecución y memoria utilizada permite probar otro reparto. Para la decisión de ampliar capacidad interesa además cuánto gasto se evita realmente al retirar una carga.

Una comparación con DRAM necesita mantener constante el servicio que recibe ingeniería. Si una ejecución tarda más, el coste puede aparecer como una cola de trabajos pendientes. Si el equipo absorbe la demora sin afectar a entregas, su impacto económico será distinto. El análisis debería identificar qué proyectos tienen plazos ajustados y cuánto trabajo adicional se desplaza a otros servidores.

En pedidos, un formulario puede funcionar bien para consultar un identificador conocido. Las preguntas que mezclan varias líneas o requieren explicar cambios pueden exigir más interacciones. Una prueba por categorías permitiría reservar el asistente para aquellas donde el tiempo adicional ahorrado supera su coste. El equipo tendría que registrar también el tiempo que cuesta elegir la ruta y resolver las consultas que llegan incompletas.

## Cómo comprobar los dos resultados

Para pedidos, una prueba puede asignar consultas comparables a tres rutas. La primera usa el proceso de especialista. La segunda utiliza un formulario sobre el ERP. La tercera añade el asistente. Cada consulta debe terminar con una fecha correcta y una referencia verificable. Conviene registrar tiempos, consultas repetidas, errores y casos derivados al especialista.

La asignación debe considerar la complejidad del pedido. Si el asistente recibe solo pedidos simples, una comparación bruta favorecerá su tiempo medio. Una muestra común permite comprobar calidad, mientras una prueba con usuarios muestra el coste de la interacción real. La evaluación debe incluir el tiempo necesario para resolver excepciones.

Para memoria, el equipo puede ejecutar cargas comparables con DRAM adicional y con la configuración MEXT. Debe mantener el objetivo de rendimiento y medir tiempo de ejecución, fallos y capacidad disponible. El coste incluiría software, almacenamiento, energía y administración durante el periodo elegido. El precio de referencia de DRAM debe quedar fechado y corresponder a una compra viable.

Una ventaja que se mantiene con varias cargas y periodos de uso ofrecería una base para ampliar el despliegue. Si el rendimiento cae en aplicaciones críticas o los costes de administración superan lo previsto, el ahorro de compra puede desaparecer. La prueba económica debe poder conducir a conservar DRAM en determinados servidores.

Un equipo que evalúa la herramienta de pedidos puede fijar una muestra de consultas resueltas en el mismo día y verificar el estado del ERP en el momento original. La revisión posterior necesita conservar la versión consultada, con los permisos adecuados. De otro modo, una fecha que cambió después puede parecer un error de la respuesta inicial. El criterio temporal hace posible distinguir correcciones atribuibles al sistema de cambios normales de disponibilidad.

En memoria, el indicador de capacidad debe acompañarse de una medida de carga. Una ampliación de 58 TB puede estar disponible y utilizarse de forma desigual entre hosts. Para trasladar el resultado a otra instalación interesa conocer cuántos servidores se benefician y qué coste tiene mantener los que requieren una configuración distinta. El número de hosts identifica el perímetro del caso publicado y deja abierta su representatividad para el resto del parque.

Un responsable puede revisar ambos casos en una misma reunión de presupuesto y mantener separadas las decisiones. Para pedidos, el criterio sería el coste incremental por respuesta correcta frente al formulario. Para memoria, sería el coste completo por ejecución que cumple el plazo. La primera comparación se repite cuando cambian los datos del ERP. La segunda necesita una nueva referencia cuando cambia el precio de DRAM o la mezcla de aplicaciones. Conservar esos puntos de partida permite revisar la decisión sin perder la explicación original.

## AMD reparte la memoria entre capacidad y velocidad

AMD Helios sirve como contraste entre dos inversiones internas que compiten por capacidad. La plataforma anunciada en julio de 2026 integra aceleradores Instinct MI455X, CPU EPYC de sexta generación, red Pensando y software ROCm en un rack para entrenamiento e inferencia a gran escala. Para el responsable de infraestructura, comprar un sistema integrado reduce la carga de integrar componentes, aunque concentra la apuesta en una arquitectura nueva. La nota de lanzamiento es una descripción del producto y no una prueba independiente de coste por respuesta. [El lanzamiento de Helios](https://newsroom.amd.com/news/aai-2026-helios-update/)

La ficha de MI455X permite aterrizar la dimensión física de esa elección. AMD declara 432 GB de memoria HBM4 por GPU, doce pilas y ancho de banda máximo de 23,3 TB por segundo. Esas cifras pueden ser relevantes para un modelo que no cabe cómodamente en memoria o que exige mover muchos parámetros, pero no indican cuántas consultas resuelve un servidor ni la energía total del rack. Un comprador debería comparar tokens aceptados por vatio y por dólar con su modelo real. [La ficha del MI455X](https://www.amd.com/en/products/accelerators/instinct/mi400/mi455x.html) enumera especificaciones del acelerador.

La decisión tiene una alternativa de menor capital inicial cuando el cuello de botella no exige más GPU. MEXT usa predicción para mover páginas de memoria entre DRAM y unidades NVMe, de modo que el software ofrece capacidad adicional mediante flash. El mecanismo puede servir a tareas internas de ingeniería con datos menos activos, mientras Helios apunta a cómputo acelerado de gran escala. La mezcla de acceso importa porque flash y DRAM tienen latencias distintas. [La descripción de MEXT](https://www.amd.com/en/products/software/mext.html) presenta la arquitectura, pero no garantiza el mismo rendimiento en cada aplicación.

AMD informó que su equipo de TI comenzó a desplegar MEXT en septiembre de 2026 sobre infraestructura de cómputo de producción para sus ingenieros. La empresa describe el despliegue como prueba interna y compara el coste con adquirir DRAM equivalente. Ese caso es útil porque el proveedor también opera la herramienta, aunque sus cifras siguen siendo estimaciones empresariales y no una evaluación externa. La decisión de usar memoria escalonada tiene que incluir capacidad realmente utilizable, penalización de latencia y coste del almacenamiento NVMe. [El caso de TI de AMD](https://www.amd.com/en/resources/case-studies/amd-it-avoids-dram-expansion-costs-with-mext.html) precisa el contexto interno.

La comunicación anual de AMD sitúa Helios dentro de una estrategia de sistemas de rack y colaboración con clientes, después de incorporar experiencia de diseño de sistemas mediante ZT Systems. Esa integración puede acortar el trabajo de validar alimentación, red y refrigeración, pero eleva el coste de migrar aplicaciones y habilidades si cambia el proveedor. En un flujo de pedidos internos, la respuesta generativa puede mejorar el servicio sin que ello justifique construir un clúster para todo el trabajo. [El informe anual](https://ir.amd.com/financial-information/sec-filings/content/0001193125-26-129106/0001193125-26-129106.pdf#page=5) describe la plataforma y el plan de producto.

Una prueba previa de AMD sobre MEXT en creación de contenido mostró que un sistema con 256 GB de DRAM más 256 GB de flash tuvo un rendimiento de renderizado casi igual al de una configuración con 512 GB de DRAM, en un ensayo descrito por la compañía. AMD calculó reducción cercana al 40 por ciento en coste de RAM y 29 por ciento en TCO. El resultado depende de una carga específica y no debe trasladarse a inferencia de modelos sin volver a medirla. [El ejemplo de SIGGRAPH](https://www.amd.com/en/blogs/2026/open-standards-real-solutions-amd-at-siggraph-2026.html) explicita ese alcance.

AMD y HPE explican cómo MEXT mueve páginas menos activas a flash NVMe y anticipa cuáles necesitará una aplicación para traerlas de vuelta a DRAM. El camino conserva el software y evita cambiar aplicaciones, según la descripción de ambas compañías. La opción de más memoria física evita esa capa de predicción, mientras la opción escalonada apuesta por que el patrón de accesos sea predecible. El límite práctico aparece con cargas muy aleatorias o sensibles a latencia. [La colaboración de AMD y HPE](https://ir.amd.com/news-events/press-releases/detail/1308/amd-and-hpe-accelerate-ai-deployment-and-enterprise-modernization-for-customers) describe ese mecanismo y sus usos previstos.

## Qué observar después

El siguiente dato útil en pedidos sería una serie de consultas aceptadas por tipo, con correcciones y minutos del especialista. En memoria, interesan hosts en servicio, capacidad efectivamente utilizada y coste completo frente a la compra alternativa. Las dos series deben conservar sus periodos y responsables presupuestarios.

La tesis de AMD se fortalecería si las consultas se resuelven con menos trabajo verificable y la ampliación mantiene el rendimiento a un coste total inferior. Se debilitaría si el formulario convencional ofrece resultados equivalentes o si el tiempo de ejecución absorbe el ahorro de memoria. Las cuentas del grupo sitúan la escala comercial y dejan abierta esa comprobación interna.

## Fuentes y alcance

[AMD IT, pedidos](https://www.amd.com/en/blogs/2025/transforming-order-scheduling-with-generative-ai.html) · [AMD IT, MEXT, pp. 1–2](https://www.amd.com/content/dam/amd/en/documents/resources/case-studies/amd-it-avoids-82-of-dram-expansion-costs.pdf#page=2)

[AMD, resultados Q3 2026](https://newsroom.amd.com/news/amd-reports-third-quarter-2026-earnings/) · [AMD, 10-Q](https://ir.amd.com/financial-information/sec-filings/content/0000002488-26-000191/amd-20260926.htm) · [AMD, Customer Zero](https://www.amd.com/en/blogs/2024/-customer-zero--how-amd-is-accelerating-its-own-c.html) · [AMD, gobernanza](https://www.amd.com/en/blogs/2025/transforming-amd-with-ai.html)

**Corte de investigación** 21 de diciembre de 2026. Los ejemplos de costes son hipotéticos. Las cifras de despliegue y ahorro interno proceden de estimaciones publicadas por AMD.

[Ver todos los análisis](../index.md)
