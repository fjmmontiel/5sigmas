---
title: Palantir · Cómo aplica la IA
seo_title: Palantir · Cómo aplica la IA
description: Revisar decisiones logísticas en General Mills · Clasificar registros de alimentación en Aramark
lang: es
date: '2026-12-03'
date_modified: '2026-12-27'
hide:
- navigation
video: palantir-video.mp4
video_date: 2026-12-04
video_poster: palantir-video.jpg
video_title: Palantir · Cómo aplica la IA
video_summary: Revisar decisiones logísticas en General Mills · Clasificar registros de alimentación en Aramark
video_duration: PT132.2S
video_captions: palantir-video-visual-text.vtt
video_transcript: palantir-video-transcript.html
video_chapters:
- name: "Cómo decide General Mills una ruta"
  start: 0
  end: 11.033333
- name: "Tres unidades de trabajo"
  start: 11.033333
  end: 22.066667
- name: "El ahorro comunicado por el cliente"
  start: 22.066667
  end: 33.1
- name: "Capacidad libre después de la propuesta"
  start: 33.1
  end: 44.133333
- name: "Umbral de aceptación logística"
  start: 44.133333
  end: 55.166667
- name: "El coste de rectificar"
  start: 55.166667
  end: 66
- name: "La clasificación de alimentos en Aramark"
  start: 66
  end: 77.033333
- name: "Errores de clasificación adicionales"
  start: 77.033333
  end: 88.066667
- name: "De los alimentos a los semiconductores"
  start: 88.066667
  end: 99.1
- name: "Ingresos del tercer trimestre de 2026"
  start: 99.1
  end: 110.133333
- name: "El crecimiento interanual de Palantir"
  start: 110.133333
  end: 121.166667
- name: "El acumulado de los nueve meses"
  start: 121.166667
  end: 132.2
video_takeaways:
  - "En General Mills se revisaban unas 400 recomendaciones al día."
  - "Aramark comunicó automatización en el 99 % de los elementos clasificados."
  - "El margen de Palantir requiere su propio análisis."
---

# Palantir · Cómo aplica la IA

{{ include_html("snippets/analisis-de-empresas/sp500/palantir/laboratorio.html", anim_shell="on") }}

**Corte de investigación:** 21 de diciembre de 2026.

## Una propuesta de ruta y una etiqueta de comida

Un planificador de General Mills recibe una propuesta para cambiar la ejecución de un pedido. La propuesta debe respetar capacidad, restricciones de la red y compromisos de servicio. El equipo puede aceptarla o mantener el plan existente. En el caso publicado, Project ELF reúne información de la cadena y presenta recomendaciones para revisión humana. La decisión económica aparece cuando una modificación viable reduce el coste total sin incumplir el servicio prometido al cliente. [Palantir · General Mills](https://www.palantir.com/assets/xrfr7uokpv1b/1aLBn65y83vdytjpXJKZcO/16989b788b34cb677f6d763d56a72349/Building_an_Intelligent_AI-Driven_Supply_Chain_at_General_Mills_-_AIPCon_March_-24_Impact_Study.pdf#page=1)

<figure>
  <img src="/assets/images/palantir/palantir.jpg" width="1079" height="1440" style="width:100%;max-width:540px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Edificio con el letrero de Palantir en Palo Alto">
  <figcaption>Edificio con el letrero de Palantir en Palo Alto en 2018. Contexto histórico para el análisis de sus plataformas de datos.<br><small><a href="https://commons.wikimedia.org/wiki/File:Palantir_1_2018-09-06.jpg">FASTILY · Wikimedia Commons</a> · 2018-09-06 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

En Aramark, un registro de comida o ubicación puede llegar con categorías distintas según el sistema de origen. La empresa describe una clasificación automatizada con revisión manual de excepciones. En otro paso utiliza modelos de lenguaje para vincular nombres de productos similares. Ambas tareas pueden facilitar el análisis, pero una coincidencia de nombre y una categoría correcta son resultados diferentes. Una clasificación rápida con errores puede distorsionar decisiones posteriores sobre compras y operación. [Palantir · Aramark](https://www.palantir.com/assets/xrfr7uokpv1b/6cd0J1CTfVOZ7CRuqDlPwo/288b6d85ffa86b91204d762768883e51/AIPCon_Sep_-24_-_Impact_Study_-_Aramark.pdf#page=1)

{{ include_html("snippets/analisis-de-empresas/sp500/palantir/recorrido.html", anim_shell="on") }}

Para probar un cambio de pedido se puede observar el recorrido de la mercancía. Para probar una clasificación de Aramark hay que volver al registro original y comprobar qué categoría correspondía.

Palantir suministra la plataforma y participa en la integración. Los clientes operan los procesos y el material público recoge resultados comunicados en casos comerciales. Para valorar el negocio hay que seguir dos recorridos distintos. Uno va desde una recomendación hasta un coste evitado del cliente. El otro va desde el uso del software hasta los ingresos y costes del proveedor. Los documentos no permiten unir ambas cuentas para estos clientes.

La comparación útil parte de una alternativa que ya funciona. General Mills podría utilizar planificación basada en restricciones y revisiones manuales. Aramark podría mantener diccionarios de categorías con una cola de excepciones. Una plataforma añade valor cuando mejora resultados verificados frente a esas alternativas después de incluir integración y operación. Si los datos de origen son incompletos, el equipo debe distinguir una mala recomendación de una restricción que nunca estuvo disponible.

La primera pregunta de un director de operaciones sería qué decisión cambia. Si un sistema solo muestra más información, el planificador todavía debe identificar alternativas y comparar sus consecuencias. Si propone una modificación, el equipo puede concentrarse en verificar su viabilidad. Para estimar el efecto hay que incluir el tiempo que cuesta revisar propuestas descartadas. Una lista larga de cambios poco relevantes puede absorber el tiempo ganado al reunir datos. Por eso el volumen de recomendaciones necesita acompañarse de resultados por decisión completada.

En alimentación, la clasificación crea una base para comparar compras y servicio. Una ubicación puede registrar una comida con una etiqueta local que no coincide con la usada en otra unidad. Un catálogo común permite agregar registros, siempre que preserve las diferencias relevantes. Si dos etiquetas representan servicios distintos, unirlas reduce la calidad del análisis. La decisión económica depende del coste de mantener el catálogo y del uso posterior de las categorías. El porcentaje de registros automatizados ayuda a describir la operación, con una muestra verificada necesaria para evaluar calidad.

Los dos casos proceden de materiales de la propia plataforma y presentan ejemplos favorables. Son evidencia de procesos identificables y resultados comunicados por sus participantes. No constituyen una evaluación independiente de todos los clientes de Palantir. Una decisión de compra debería pedir datos propios sobre el coste de integración y el valor incremental. La comparación puede empezar en una unidad acotada para evitar que una mejora en un lugar oculte costes transferidos a otro equipo.

El alcance de cada decisión determina qué se mide. Una recomendación de transporte puede evaluarse por pedido entregado y por coste de la red afectada. Una etiqueta de comida puede evaluarse por registro verificado y por la utilidad de la categoría en un informe. La comparación necesita conservar esas unidades durante todo el ensayo. Mezclar propuestas aceptadas con productos clasificados produciría una tasa sin interpretación operativa.

## La base de datos detrás de las decisiones

La colaboración de General Mills con Palantir comenzó en 2019, según el caso de AIPCon. La primera base conectó unas 200 tablas maestras y operativas en la Ontology de Palantir. Una tabla puede describir pedidos y otra capacidad o costes. La relación entre ellas permite presentar una entidad operativa con sus atributos. Para que esa representación sea útil, cada identificador debe referirse al objeto correcto y cada dato necesita una actualización adecuada al uso. [Palantir · General Mills](https://www.palantir.com/assets/xrfr7uokpv1b/1aLBn65y83vdytjpXJKZcO/16989b788b34cb677f6d763d56a72349/Building_an_Intelligent_AI-Driven_Supply_Chain_at_General_Mills_-_AIPCon_March_-24_Impact_Study.pdf#page=1)

Foundry aporta integración de datos y flujos de análisis. AIP conecta capacidades de IA con el contexto operativo. La Ontology representa objetos y relaciones que las aplicaciones pueden utilizar para decidir. Estas capas admiten reglas y cálculos convencionales junto con trabajo asistido por modelos. Un sistema construido sobre AIP puede resolver decisiones sin recurrir siempre a un modelo de lenguaje. El caso público de General Mills describe recomendaciones y aceptación humana sin publicar el desglose algorítmico de cada cálculo. [Palantir · documentación de las plataformas](https://www.palantir.com/docs/foundry/architecture-center/platforms)

{{ include_html("snippets/analisis-de-empresas/sp500/palantir/avisos.html", anim_shell="on") }}

Aramark tenía información fragmentada entre sistemas de compra y venta. El caso describe el uso de la Ontology para vincular productos entre ambos lados y conservar su linaje. Esa conexión puede ayudar a analizar costes y consumo con una definición común. Si un producto cambia de nombre o proveedor, una relación incorrecta puede multiplicarse por todos los informes que reutilizan el catálogo. La revisión de excepciones y la posibilidad de corregir el vínculo son parte del trabajo operativo. [Palantir · Aramark](https://www.palantir.com/assets/xrfr7uokpv1b/6cd0J1CTfVOZ7CRuqDlPwo/288b6d85ffa86b91204d762768883e51/AIPCon_Sep_-24_-_Impact_Study_-_Aramark.pdf#page=1)

La integración inicial tiene un coste que puede reaprovecharse. Una vez definidos pedidos, productos y ubicaciones, un nuevo flujo puede reutilizar esas relaciones. La reutilización depende de que las definiciones sigan siendo válidas. Cuando dos unidades entienden de manera distinta una categoría, la plataforma necesita representar esa diferencia o acordar una definición común. La cantidad de tablas conectadas informa de la escala del trabajo inicial, sin medir por sí sola el valor de los siguientes usos.

La representación de objetos ayuda a mantener una relación entre datos y acciones. En una aplicación logística, un pedido puede estar relacionado con una ubicación, una fecha y una capacidad disponible. Una propuesta modifica alguna relación o el plan asociado. Para evaluar el sistema hace falta conservar qué versión de los datos sustentó la propuesta. Si la capacidad cambia después, una recomendación inicialmente válida puede dejar de serlo antes de su aprobación. El momento de lectura forma parte de la evidencia de la decisión.

Una integración también necesita reconciliar identidades y unidades. El coste por carga puede expresarse de forma diferente según el sistema de transporte. Comparar importes sin normalizar unidades puede sugerir un ahorro inexistente. En un piloto conviene revisar una muestra de transformaciones desde el registro original hasta el objeto utilizado. Si el mismo error aparece en muchas recomendaciones, su corrección puede aportar más valor que ajustar el modelo. El equipo responsable de cada fuente debe poder aclarar las reglas de actualización.

La reutilización puede cambiar la economía de una segunda aplicación. Si ya existe un catálogo fiable, añadir un análisis puede requerir menos trabajo de preparación. También puede aumentar el coste de mantener compatibilidad cuando varios equipos dependen de la misma definición. Una evaluación del coste total debería repartir los costes comunes con una regla explícita. Comparar únicamente el coste marginal de un nuevo flujo con todo el coste de la alternativa anterior favorecería artificialmente la plataforma.

La documentación describe capacidades generales y controles que pueden emplearse en aplicaciones. El diseño efectivo depende de qué fuentes se conectan, cómo se actualizan y qué permisos se configuran. Conviene distinguir una función disponible en el producto de una función comprobada en una implantación. Los casos de AIPCon ofrecen una vista parcial de los despliegues. Para confirmar un control concreto haría falta revisar su configuración y observar una operación autorizada y otra denegada en el entorno correspondiente.

## Cuando dos planificadores reservan el mismo camión

Imaginemos que dos almacenes intentan reservar el último camión disponible. El primer planificador confirma el envío mientras el segundo sigue viendo la capacidad de hace cinco minutos. Ambos tienen permiso para reservar. ¿Qué debería pasar con la segunda orden?

La [oferta para alimentación](https://www.palantir.com/offerings/food-and-beverage/) sitúa la planificación entre los usos del software. Para evaluar una instalación concreta pediría ver los [permisos de la acción](https://www.palantir.com/docs/foundry/action-types/permissions) y su [registro de decisiones](https://www.palantir.com/docs/foundry/action-types/action-log/index.html). Buscaría además el acuse del transportista. El registro interno puede acreditar quién envió una orden que el transportista rechazó.

## Dos resultados con denominadores distintos

ELF examina restricciones, capacidad y costes de red para detectar interrupciones o posibles ahorros. El gráfico del caso de 2024 muestra 3.000 pedidos evaluados y 400 recomendaciones revisadas cada día. Más del 70 % de los cambios se aceptaban. La cifra de aceptación describe decisiones de las personas sobre propuestas, mientras que los pedidos y recomendaciones son poblaciones diferentes. Dividir 400 entre 3.000 no ofrece una tasa de éxito de la plataforma. [Palantir · General Mills](https://www.palantir.com/assets/xrfr7uokpv1b/1aLBn65y83vdytjpXJKZcO/16989b788b34cb677f6d763d56a72349/Building_an_Intelligent_AI-Driven_Supply_Chain_at_General_Mills_-_AIPCon_March_-24_Impact_Study.pdf#page=1)

Un ejemplo hipotético ayuda a ver la restricción. Dos rutas pueden servir un pedido y una tiene menor coste de transporte. La alternativa barata puede ocupar capacidad que otro pedido necesita para cumplir una fecha. El ahorro de la primera ruta podría generar una penalización en la segunda. Una recomendación útil incorpora esas dependencias y permite al planificador revisar el coste completo. La aprobación humana sigue siendo relevante cuando hay compromisos que no figuran en los datos.

El responsable de General Mills citado en el caso estima unos 40.000 USD de ahorro diario en parte de la red. El documento presenta unos 14 millones anuales como anualización. Multiplicar 40.000 por 350 días produce 14 millones, aunque el caso no establece ese calendario como base auditada. El ahorro declarado depende de la referencia utilizada, la red cubierta y los costes incluidos. No se publica una serie diaria que permita reconstruir el resultado anual. [Palantir · General Mills](https://www.palantir.com/assets/xrfr7uokpv1b/1aLBn65y83vdytjpXJKZcO/16989b788b34cb677f6d763d56a72349/Building_an_Intelligent_AI-Driven_Supply_Chain_at_General_Mills_-_AIPCon_March_-24_Impact_Study.pdf#page=1)

En Aramark, Classification Manager automatizó el 99 % de los elementos de clasificación y dejó el 1 % para procesos manuales, según el caso. La fuente menciona tipos de comida y ubicaciones de servicio. En el paso separado de vinculación de productos, el modelo alcanzó una confianza del 99 % en el 30 % de las coincidencias iniciales. Confianza, cobertura y precisión verificada son medidas distintas. Ninguna permite deducir automáticamente el coste de un error. [Palantir · Aramark](https://www.palantir.com/assets/xrfr7uokpv1b/6cd0J1CTfVOZ7CRuqDlPwo/288b6d85ffa86b91204d762768883e51/AIPCon_Sep_-24_-_Impact_Study_-_Aramark.pdf#page=1)

Una recomendación aceptada puede cambiar varias partidas del coste. El transporte podría abaratarse mientras aumenta el inventario en otra ubicación. También puede ocurrir que el coste directo suba para evitar una entrega tardía. El indicador adecuado depende de la función objetivo acordada. Si el servicio mínimo es una restricción, una propuesta que la incumple debe descartarse aunque reduzca el coste. Un ensayo debería registrar los componentes relevantes y comprobar que el resultado final refleja lo que realmente ocurrió.

Los 400 elementos del gráfico son recomendaciones revisadas por día. La tasa superior al 70 % se refiere a cambios aceptados. La publicación no facilita una distribución de magnitudes por cambio. Una pequeña cantidad de propuestas de alto impacto puede explicar gran parte del ahorro, mientras muchas otras apenas cambian el coste. Para evaluar escalabilidad, convendría examinar resultados por tipo de ruta y frecuencia de revisión. Una tasa estable puede esconder una caída del valor medio de las propuestas al ampliar el alcance.

La confianza del modelo en coincidencias de nombres requiere una interpretación propia. Un valor alto puede ayudar a seleccionar candidatos para automatización, pero su utilidad depende de cómo se calibra frente a coincidencias correctas. El caso comunica un umbral de confianza y la proporción inicial alcanzada. Para evaluar precisión haría falta comprobar una muestra etiquetada y conocer cuántas coincidencias aceptadas eran incorrectas. En productos similares, el tamaño del envase o la unidad de compra pueden ser decisivos para el análisis financiero.

El 99 % de clasificación automática y el 99 % de confianza no comparten denominador. El primero describe elementos clasificados mediante automatización. El segundo es una puntuación en el paso de vincular nombres, alcanzada en el 30 % de coincidencias iniciales. La fuente también menciona automatizar coincidencias por encima del umbral. Conviene seguir los registros de cada etapa para conocer cuántos terminan con una categoría y un vínculo verificados. Multiplicar los dos porcentajes sin esa trazabilidad carecería de fundamento.

## Una ruta útil debe caber en la capacidad real

El estudio de Palantir sobre General Mills describe ELF como un sistema que combina restricciones, capacidad y coste para proponer cambios en la red. La [presentación de impacto](https://www.palantir.com/assets/xrfr7uokpv1b/1aLBn65y83vdytjpXJKZcO/16989b788b34cb677f6d763d56a72349/Building_an_Intelligent_AI-Driven_Supply_Chain_at_General_Mills_-_AIPCon_March_-24_Impact_Study.pdf) informa que se aceptaba más del 70 % de recomendaciones con revisión humana y atribuye unos 40.000 dólares diarios de ahorro. No publica baseline, contrafactual ni desglose del ahorro. Aceptar una propuesta no basta si viola capacidad.

{{ include_html("snippets/analisis-de-empresas/sp500/palantir/umbral-operativo.html", anim_shell="on") }}

Una orden propone mover producto entre instalaciones y clientes. ELF puede recalcular la recomendación cuando cambia una restricción de capacidad, pero la propuesta debe mostrar qué demanda cubre y qué ruta queda afectada. El planificador contrasta carga diaria, transporte y compromisos. Puede aceptar el cambio, editar cantidades o rechazarlo si desplaza otra entrega prioritaria. El registro necesita conservar la capacidad que estaba vigente en el momento de la decisión para que la comparación posterior no dependa de un dato actualizado retroactivamente.

El gráfico es hipotético y compara palés por día que una ruta propuesta movería con la capacidad disponible bajo tres estados. No reproduce el ahorro declarado por Palantir ni un resultado de General Mills. Si la carga cabe con margen, la persona puede aceptar la recomendación. Si coincide exactamente con el límite, debe comprobar turnos, camiones y margen de variación. Si la propuesta supera capacidad, el planificador reduce el pedido o rechaza la ruta. El resultado importante es la decisión factible y su efecto en servicio, no el volumen bruto sugerido.

La prueba de valor requiere órdenes elegibles, propuestas, aceptaciones, modificaciones, rechazos, entregas completas y coste real por red. El ahorro debe compararse con el plan anterior en el mismo periodo y controlar cambios de precio, mezcla y demanda. El 70 % de aceptación no informa cuántas recomendaciones quedaron intactas, qué criterio definió “aceptar” ni si la entrega se cumplió. Tampoco separa ahorro algorítmico de negociación y revisión humana.

La ampliación debería limitar recomendaciones a restricciones verificadas y exigir explicación de cada cambio material. Si falta capacidad de transporte, se vuelve a optimizar o se deriva a planificación. Si se rechaza una propuesta, ese motivo alimenta la revisión sin contabilizarla como ahorro realizado. La tesis cambiaría con una serie que compare coste y nivel de servicio frente al plan base, por orden, después de modificaciones humanas y costes de implantación. Un ahorro diario atribuido merece contraste, no extrapolación automática.

## De los casos a las cuentas de Palantir

Palantir reconoce ingresos por sus contratos de software y servicios asociados. En el tercer trimestre de 2026 declaró 2.313 millones de USD de ingresos totales frente a 1.181 millones un año antes. Los ingresos comerciales fueron 1.168 millones, incluidos 984 millones de clientes comerciales estadounidenses. Las cifras del trimestre incluyen todos los clientes de cada categoría. La nota de ingresos y el análisis de gestión del 10-Q delimitan esos grupos. [Palantir · Q3 2026 10-Q](https://www.sec.gov/Archives/edgar/data/1321655/000132165526000048/pltr-20260930.htm)

{{ include_html("snippets/analisis-de-empresas/sp500/palantir/escala.html", anim_shell="on") }}

En los nueve meses cerrados en septiembre, los ingresos totales fueron 5.881 millones de USD y los comerciales 2.887 millones. Los ingresos comerciales estadounidenses ascendieron a unos 2.300 millones, frente a unos 1.000 millones en el periodo comparable. La empresa comunica un crecimiento del 144 % para esta última categoría a partir de cifras sin redondear. Comparar un trimestre con nueve meses requiere ajustar el periodo antes de interpretar una variación. [Palantir · Q3 2026 10-Q](https://www.sec.gov/Archives/edgar/data/1321655/000132165526000048/pltr-20260930.htm)

{{ include_html("snippets/analisis-de-empresas/sp500/palantir/capital-publicado.html", anim_shell="on") }}

El beneficio del cliente puede crear disposición a pagar, pero la distribución depende de contratos, implantación y competencia. General Mills podría retener la mayor parte del ahorro operativo y pagar una tarifa que cubra el software. Palantir debe asumir costes de infraestructura, personal y entrega según su contrato. El 10-Q no desglosa ingresos ni margen de General Mills o Aramark. Restar el ahorro comunicado a los ingresos de Palantir mezclaría cuentas de entidades distintas.

El margen bruto consolidado del trimestre fue del 83 %, frente al 82 % un año antes, según el 10-Q. El margen reúne contratos con diferentes necesidades de entrega. Una implantación intensiva puede consumir recursos al inicio y reutilizarse después en otros flujos. Para verificar esa economía por cliente harían falta costes de incorporación, mantenimiento y ampliación, junto con ingresos contratados y renovaciones. El margen agregado no identifica la contribución de cada caso publicado. [Palantir · Q3 2026 10-Q](https://www.sec.gov/Archives/edgar/data/1321655/000132165526000048/pltr-20260930.htm)

La evolución de ingresos comerciales refleja una cartera amplia de relaciones, con contratos en distintas fases. El crecimiento puede proceder de clientes existentes, nuevos contratos o ampliaciones. El 10-Q describe que parte del aumento de ingresos comerciales provino de clientes existentes al cierre de 2025. Esa observación es compatible con expansión dentro de cuentas, aunque no identifica qué producto o caso de uso la explica. La cifra tampoco permite estimar el precio que pagaron General Mills o Aramark por sus respectivos despliegues.

Para el proveedor, el margen bruto descuenta el coste de los ingresos y deja fuera otros gastos operativos. La entrega puede requerir infraestructura y personal de apoyo. Las actividades de desarrollo y venta también consumen recursos. Una cuenta que genera ingresos crecientes podría mantener costes elevados de atención. Para estudiar su rentabilidad haría falta una visión de ingresos y costes atribuibles durante la relación. El margen consolidado da una referencia del conjunto y no resuelve esa pregunta por cliente.

El comprador debe separar el valor bruto de los costes de adopción. Un ahorro logístico puede requerir trabajo continuo de mantenimiento de datos y supervisión. Si la empresa ya tenía una herramienta de planificación, parte del ahorro habría ocurrido igualmente. El coste de sustituir o mantener la alternativa influye en el saldo. Para comparar ofertas, conviene estimar flujos de costes durante un horizonte común y presentar por separado los supuestos sobre volumen, adopción y calidad de servicio.

Los ingresos son una medida contable del servicio prestado durante el periodo. El valor anunciado de un contrato plurianual puede incluir opciones o condiciones futuras. Una comparación económica necesita distinguir el ingreso reconocido del valor potencial del contrato y de la caja cobrada. Para estimar la recuperación de una implantación, el calendario de cobros y los costes de entrega importan tanto como el volumen contratado. El 10-Q explica las políticas generales y no publica un calendario específico para los dos clientes estudiados.

## Cómo poner a prueba el ahorro

Una prueba logística puede comparar rutas o periodos equivalentes con planificación convencional y con ELF. Conviene mantener comparables volumen, distancia, nivel de servicio y disponibilidad de transporte. El indicador principal sería coste total por pedido entregado dentro del compromiso, incluyendo penalizaciones y revisión humana. Los equipos deberían registrar propuestas rechazadas y razones. Una tasa alta de aceptación puede reflejar una selección conservadora de propuestas y dejar sin resolver oportunidades más difíciles.

Supongamos 1.000 recomendaciones mensuales, cada una con 12 USD de ahorro bruto cuando se acepta. Si se aceptan 70 %, el ahorro bruto sería 8.400 USD. Con 7.000 USD mensuales de integración, revisión y operación, quedarían 1.400 USD. Si la aceptación baja al 50 %, el saldo sería −1.000 USD. El punto de equilibrio es aproximadamente 58,3 %. Estas cifras son hipotéticas y no reproducen los costes ni los resultados de General Mills.

{{ include_html("snippets/analisis-de-empresas/sp500/palantir/coste.html", anim_shell="on") }}

Para Aramark, una prueba puede comparar diccionario y revisión de excepciones con clasificación asistida. Una muestra etiquetada por especialistas permite estimar errores por categoría. Debe incluir productos raros y ubicaciones nuevas, porque una muestra dominada por categorías frecuentes puede ocultar fallos caros. El coste por elemento verificado incluye revisión, corrección posterior y mantenimiento del catálogo. La cobertura automática se presenta junto a la precisión observada y al tiempo de resolución de excepciones.

En una simulación mensual, 10.000 elementos ahorran 0,40 USD de trabajo cada uno después de verificar la salida. El beneficio bruto es 4.000 USD. Con 3.000 USD de coste incremental, el saldo es 1.000 USD. Si 100 errores adicionales cuestan 15 USD cada uno, el saldo cae a −500 USD. El umbral es de unos 67 errores adicionales. La comparación debe contar solo errores atribuibles a la vía asistida y excluir costes ya incluidos en la tarifa de revisión.

En logística, una comparación antes y después puede quedar afectada por cambios en combustible, estacionalidad o disponibilidad de transportistas. Un diseño por rutas comparables o una implantación escalonada ayuda a separar esas variaciones. Debe conservarse la misma definición de pedido entregado dentro del plazo. Si una propuesta desplaza costes hacia otra ruta, la unidad de comparación necesita abarcar ambas. La evaluación debe incluir semanas de demanda alta y baja para evitar extrapolar un periodo especialmente favorable a todo el año.

En el ejemplo logístico, cada punto porcentual de aceptación representa diez propuestas al mes y 120 USD de ahorro bruto. La relación es lineal solo bajo el supuesto de que cada propuesta aceptada vale 12 USD y de que los costes permanecen fijos. Si las propuestas rechazadas eran las de mayor valor, el promedio cambia. Un análisis más completo utilizaría el ahorro realizado por propuesta y costes de revisión según complejidad. Así se puede contrastar la simplificación del ejemplo con datos operativos.

En clasificación, una muestra de control debe incluir registros aceptados automáticamente y excepciones manuales. Revisar solo excepciones omite errores que el sistema consideró fáciles. El coste de corregir una etiqueta depende de dónde se reutilizó y de si influyó en una decisión. En la simulación, el umbral exacto es 66,7 errores adicionales a 15 USD. Con errores enteros, 67 superan ligeramente el saldo de 1.000 USD. El umbral cambia si se modifica el coste por error o el volumen procesado.

Ambas pruebas necesitan definir de antemano qué resultado llevaría a detener la ampliación. En logística, un ahorro que reduce el cumplimiento del servicio puede ser inaceptable aunque el saldo directo parezca positivo. En clasificación, una tasa pequeña de errores en categorías críticas puede justificar revisión adicional. La decisión combina criterios económicos y límites de calidad. Conviene publicar internamente los resultados negativos y las excepciones para que una expansión posterior utilice la evidencia completa.

El criterio de comparación debe fijarse antes de observar resultados. Si una propuesta desplaza inventario a otra región, el ensayo necesita incluir el coste allí generado. Una revisión de muestras puede contrastar la estimación de ahorro de cada cambio con el gasto realizado. Para clasificación, un error detectado tarde puede exigir corregir varios informes. Registrar esa cadena permite estimar el coste esperado y comprobar si el supuesto de 15 USD es razonable.

## Qué ocurre al deshacer una orden

Con [AIP Evals](https://www.palantir.com/docs/foundry/aip-evals/overview) se pueden definir entradas y resultados esperados. Probaría el mismo pedido con el camión libre, reservado y ya en carretera. En el último caso, restaurar una fila de la base de datos deja pendiente quién llama al conductor y paga el desvío. Los [principios de gobierno de Palantir](https://www.palantir.com/docs/foundry/aip/ethics-governance) sirven para plantear esa responsabilidad al cliente.

En un ejemplo ficticio, diez cambios de ruta prometen ahorrar 60 euros cada uno. Cada rectificación cuesta 150 euros adicionales. Con cuatro rectificaciones se consume todo el ahorro antes de pagar por la plataforma. Para relacionar el caso con el [informe anual](https://investors.palantir.com/files/2025%20FY%20PLTR%2010-K.pdf#page=6) faltaría conocer cuánto paga el cliente y si renueva.

{{ include_html("snippets/analisis-de-empresas/sp500/palantir/decision.html", anim_shell="on") }}

## Palantir convierte restricciones de suministro en decisiones trazables

El trabajo de General Mills sobre logística puede compararse con una aplicación más reciente de Palantir en la cadena de suministro de NVIDIA. La colaboración anunciada en septiembre de 2026 combina modelos Nemotron con Foundry y la Ontología para identificar restricciones, anticipar riesgos y evaluar alternativas de asignación. NVIDIA opera una red de millones de partes y miles de proveedores, así que el problema es conectar disponibilidad con decisiones de producción. La colaboración describe objetivos de despliegue y no publica una tasa de mejora atribuible. [El anuncio conjunto de NVIDIA y Palantir](https://nvidianews.nvidia.com/news/nvidia-and-palantir-bring-sovereign-intelligence-to-critical-supply-chains) ofrece un caso operativo diferente.

La presentación trimestral de Palantir describe la escala de esa red y la función del modelo. La cadena de NVIDIA incluye millones de partes y miles de proveedores y el proyecto busca convertir experiencia operativa en decisiones repetibles dentro de la Ontología. En el caso de General Mills, la misma lógica enlaza pedidos, capacidad y coste logístico. La comparación sugiere que la plataforma ayuda a organizar restricciones; no demuestra que un sistema idéntico funcione igual en alimentos y semiconductores. [La actualización del tercer trimestre](https://investors.palantir.com/files/Palantir%20-%20Q3%202026%20Business%20Update.pdf#page=5) documenta el ejemplo de NVIDIA.

La Ontología representa objetos reales como plantas, líneas, productos y pedidos junto con relaciones y acciones. En una cadena de suministro, eso permite unir registros dispersos de ERP, fabricación y clientes alrededor de los conceptos que el equipo utiliza para decidir. La capa común tiene valor si conserva la procedencia y sincroniza cambios con los sistemas de registro. Si el catálogo llega tarde, la recomendación hereda el retraso. [La explicación de Ontología y decisiones](https://www.palantir.com/docs/foundry/ontology/why-ontology) aclara que el modelo conecta datos, lógica y acciones.

Una sugerencia de sustitución de materiales debería probarse antes de escribir en el sistema de pedidos. Foundry permite ejecutar un test run de una acción con parámetros de ejemplo y mostrar las modificaciones que produciría, sin cambiar datos. La persona puede revisar validaciones y permisos antes de aprobar el envío. Ese paso crea una alternativa concreta al agente con escritura automática y sirve para distinguir error de razonamiento de error de autorización. [La guía de test run](https://www.palantir.com/docs/foundry/action-types/test-run) describe la simulación sin efectos en los datos.

El material de Palantir sobre supply chain presenta la Ontología como un gemelo digital que permite conectar proveedores, plantas, inventario y clientes y simular escenarios sobre restricciones. Para General Mills, la decisión relevante es asignar flujo y capacidad entre ubicaciones cuando cambia una orden o un límite logístico. Una simulación facilita comparar opciones, pero depende de que costes, capacidades y plazos estén actualizados. La publicación del proveedor no sustituye una validación de resultados del cliente. [El folleto de Foundry para cadena de suministro](https://www.palantir.com/assets/xrfr7uokpv1b/5xy4MTuhPryETxVhhuCOLZ/0149197af040b1e9ed9f110b28316e82/Foundry_for_Supply_Chain_.pdf#page=3) detalla ese uso.

## Gobierno y condiciones para ampliar

En clasificación, conviene conservar la versión del catálogo y la evidencia del vínculo. Si cambia una categoría, los informes históricos pueden necesitar una reconstrucción. Un modelo puede asignar confianza alta a un producto cuyo nombre se parece al de otro con una unidad distinta. La revisión de muestras debe verificar atributos relevantes para el negocio. Las excepciones resueltas pueden alimentar reglas mejores, siempre que se controle su efecto sobre categorías existentes.

Hasta 2028, las señales útiles serían resultados repetibles por red y categoría, costes completos y capacidad de mantener calidad al ampliar el alcance. Una mejora limitada a productos frecuentes puede seguir siendo valiosa si se conoce el coste de los casos raros. Para Palantir, la evidencia adicional sería información sobre costes de entrega y expansión de contratos. Los resultados de clientes pueden justificar una prueba comercial, aunque no permitan calcular el margen específico del proveedor.

{{ include_html("snippets/analisis-de-empresas/sp500/palantir/resultado.html", anim_shell="on") }}

La decisión de ampliar debe tener una condición de revisión. Si aumenta el ahorro bruto pero empeora el servicio, conviene ajustar restricciones antes de extender la recomendación. Si crece la cobertura de clasificación mientras aumentan correcciones posteriores, puede reducirse la automatización en categorías problemáticas. Las simulaciones muestran por qué esas decisiones importan. Ninguna cifra hipotética sustituye una medición del cliente. La tesis depende de que la integración produzca resultados verificables a un coste sostenible.

La revisión de permisos debería seguir el recorrido de una propuesta. Primero se identifica quién puede consultar los datos y después quién puede aprobar una modificación. Los registros deben permitir reconstruir el estado anterior y el cambio realizado. Una aprobación humana puede ser débil si la interfaz oculta restricciones relevantes o si el volumen impide revisar con atención. Una prueba práctica examinaría una muestra de decisiones y comprobaría que el responsable pudo ver los datos necesarios antes de aceptar.

La responsabilidad del dato sigue siendo importante después de conectar sistemas. Un cambio en la definición de ubicación puede afectar informes históricos y decisiones futuras. Conviene asignar un propietario al catálogo, conservar versiones y definir cómo se corrigen registros ya publicados. Si una corrección cambia muchos resultados, los consumidores de esos datos necesitan conocer su alcance. La trazabilidad ayuda a investigar el efecto de una modificación y a estimar su coste, siempre que la implantación registre las dependencias relevantes.

Hasta 2028, una evaluación sólida seguiría la ampliación por unidad de negocio. El rendimiento inicial puede beneficiarse de datos limpios y equipos dedicados. Al incorporar ubicaciones nuevas aparecen excepciones y costes de formación. Medir cada cohorte permite distinguir problemas de arranque de limitaciones persistentes. Para el proveedor, la expansión de contratos tendría que acompañarse de información sobre costes de entrega para evaluar su economía. Los resultados públicos de dos clientes ofrecen una hipótesis que se puede contrastar con esas mediciones.

Una revisión periódica puede separar cambios de proceso de cambios del modelo. Si se amplía la cobertura a otra región, cambian las restricciones disponibles y quizá la calidad de datos. Registrar la versión del sistema y la fecha de activación permite comparar periodos con más precisión. Una mejora posterior puede deberse a una corrección del catálogo o a formación del equipo. Las decisiones de inversión interna necesitan identificar qué intervención produjo el resultado observado.

El gobierno empieza por la procedencia de datos y el permiso para actuar. Un planificador puede consultar capacidad de varias ubicaciones sin tener autoridad para cambiar todos los pedidos. Conviene separar lectura, propuesta y aprobación y registrar la identidad que acepta el cambio. La documentación de la plataforma describe controles y objetos operativos. Su disponibilidad no demuestra que cada cliente los haya configurado igual. La evaluación necesita comprobar permisos reales y registros de decisión en el despliegue concreto.

[Ver todos los análisis](../index.md)
