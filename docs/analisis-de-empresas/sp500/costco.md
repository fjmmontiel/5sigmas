---
title: Costco · Cómo aplica la IA
seo_title: Costco · Cómo aplica la IA
description: Planificar la producción diaria de panadería · Ordenar los resultados del buscador del catálogo
lang: es
date: '2026-12-03'
date_modified: '2026-12-26'
hide:
- navigation
video: costco-video.mp4
video_date: 2026-12-04
video_poster: costco-video.jpg
video_title: Costco · Cómo aplica la IA
video_summary: Planificar la producción diaria de panadería · Ordenar los resultados del buscador del catálogo
video_duration: PT131.866667S
video_captions: costco-video-visual-text.vtt
video_transcript: costco-video-transcript.html
video_chapters:
- name: "Cuánto pan hornear cada mañana"
  start: 0
  end: 10.5
- name: "Qué se sabe de la búsqueda"
  start: 10.5
  end: 21.533333
- name: "Dos formas de acabar con cuatro panes"
  start: 21.533333
  end: 32.566667
- name: "El desperdicio evitado en diez tiendas"
  start: 32.566667
  end: 43.6
- name: "El margen de la panadería"
  start: 43.6
  end: 54.633333
- name: "El coste de dejar ventas sin atender"
  start: 54.633333
  end: 65.666667
- name: "El orden de la búsqueda en el catálogo"
  start: 65.666667
  end: 76.7
- name: "Qué aporta una décima de punto"
  start: 76.7
  end: 87.733333
- name: "Qué aporta una búsqueda"
  start: 87.733333
  end: 98.766667
- name: "Inversión recuperable con la búsqueda"
  start: 98.766667
  end: 109.8
- name: "Ventas y cuotas de socios"
  start: 109.8
  end: 120.833333
- name: "El peso anual de las cuotas de socios"
  start: 120.833333
  end: 131.866667
video_takeaways:
  - "Una prueba de SAP usó el historial de ventas para generar previsiones diarias."
  - "En el buscador, Vertex AI ordena los resultados."
  - "El desperdicio en panadería y la relevancia de una búsqueda se miden por separado."
---

# Costco · Cómo aplica la IA

{{ include_html("snippets/analisis-de-empresas/sp500/costco/laboratorio.html", anim_shell="on") }}

## Dos decisiones sobre la demanda

Una responsable de panadería debe estimar cuántas unidades harán falta mañana. En otro canal, un socio busca un producto en el catálogo digital. Las escenas son hipotéticas. La primera decisión compromete capacidad y puede generar desperdicio. La segunda determina qué opciones encuentra el comprador y cuánto trabajo necesita para completar su cesta.

<figure>
  <img src="/assets/images/costco/costco.jpg" width="1280" height="853" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Sede de Costco en Issaquah junto a un estanque">
  <figcaption>Sede de Costco en Issaquah, Washington, en 2016.<br><small><a href="https://commons.wikimedia.org/wiki/File:Costcoheadquarters.jpg">Coolcaesar · Wikimedia Commons</a> · 2016-05-30 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

Costco aparece en un caso de SAP sobre previsiones de panadería y en un estudio de Improving sobre búsqueda electrónica. Los dos proveedores describen proyectos diferentes. La cifra comparativa de panadería carece de una definición publicada de la métrica. El caso de búsqueda describe la integración y sus beneficios previstos sin cuantificar un aumento de conversión. [SAP caso panadería](https://assets.dm.ux.sap.com/webinars/sap-user-groups-k4u/pdfs/210421_sap_proven_innovation_methodology.pdf#page=32) · [Improving caso búsqueda](https://assets.ctfassets.net/0vvalmm98slw/1yoAOF2pWXZ4M4xZItJcP0/91cea985ba90324be598c554f882eaec/Costco-Vertex_AI_Search_for_Retail_Integration_Case_Study.pdf#page=1)

{{ include_html("snippets/analisis-de-empresas/sp500/costco/escala.html", anim_shell="on") }}

Ambos usos dependen de la disciplina de datos del comercio. La dirección que evalúa la inversión necesita distinguir previsiones, decisiones de pedido y resultados observados. Una mejora del algoritmo puede convivir con una política de reposición que impida capturarla. En búsqueda, una mejor ordenación puede perder valor cuando el artículo relevante está agotado.

La estructura de Costco añade una particularidad a la evaluación. El socio paga una cuota y espera encontrar productos adecuados a precios competitivos. Una mejora de búsqueda puede beneficiar esa experiencia, aunque vincularla a renovaciones requiere observar periodos largos y separar otros motivos de permanencia. Una propuesta de presupuesto puede empezar por indicadores próximos al cambio y mantener abierta la hipótesis sobre retención.

Una tienda puede experimentar simultáneamente con surtido y planificación. Si el mismo periodo incorpora cambios de horario o promoción, el antes y después combina sus efectos. Un ensayo por grupos comparables puede mantener un registro de esas intervenciones. Cuando no sea posible separarlas, la conclusión económica debe referirse al conjunto de cambios y reconocer la incertidumbre.

{{ include_html("snippets/analisis-de-empresas/sp500/costco/recorrido.html", anim_shell="on") }}

Una búsqueda sin compra puede deberse al orden de los resultados o a que ya se agotó la última hornada. El inventario por hora ayuda a distinguir ambas explicaciones.

## La referencia de panadería

SAP describe un proceso de planificación diaria basado en papel y cálculos manuales. Su presentación de abril de 2021 relata una prueba técnica y una puesta en marcha. El propósito era automatizar cálculos propensos a errores y reducir desperdicio mientras aumentaban las ventas. El documento presenta esos objetivos sin ofrecer una serie de resultados económicos.

Un responsable local puede incorporar al cálculo cambios de demanda conocidos por experiencia. Para comparar métodos, esa información debe estar disponible en las mismas condiciones. Una previsión automática puede aprovechar patrones históricos y aun así requerir ajustes cuando llega una promoción. El coste del ajuste forma parte del proceso que se pretende mejorar.

{{ include_html("snippets/analisis-de-empresas/sp500/costco/avisos.html", anim_shell="on") }}

La presentación de SAP describe observación del trabajo de responsables antes de diseñar la solución. Esa fase importa porque el cálculo diario puede incorporar reglas tácitas que rara vez aparecen en los datos. Una promoción local o una fiesta puede cambiar la demanda. Para comparar previsiones, los evaluadores necesitan registrar cuándo se conoció esa información y si ambos métodos pudieron utilizarla.

Un pedido de producción puede tener restricciones de lote, de tiempo y de capacidad. La mejor previsión de unidades no siempre conduce a la mejor decisión. Si una tienda solo puede preparar lotes enteros, una diferencia pequeña en el pronóstico puede dejar inalterado el plan. La cuenta económica necesita seguir el paso desde la previsión hasta la cantidad realmente preparada.

La previsión se realiza antes de conocer la demanda final. Un responsable puede ajustar las cantidades durante el día si detecta cambios de tráfico. El valor de anticipar mejor la demanda depende de cuánto margen queda para responder. Registrar los ajustes posteriores permite estudiar si la previsión reduce trabajo o traslada decisiones a otros momentos del turno.

La calidad del dato de venta requiere atención cuando hay faltantes. Un día con producto agotado puede mostrar pocas ventas pese a una demanda elevada. Si el historial recoge únicamente unidades vendidas, el pronóstico puede aprender una señal incompleta. El equipo puede conservar los intervalos sin existencias y analizar por separado los productos con mayor frecuencia de agotamiento.

También existen diferencias entre referencias que comparten ingredientes o espacio. Una previsión por producto puede resultar precisa y generar un plan conjunto difícil de ejecutar. El responsable debe considerar la capacidad disponible y el coste de cambiar lotes. La evaluación del plan final permite incorporar esas restricciones a la comparación de métodos.

## Qué significa el cinco por ciento

SAP indicó que la previsión de aprendizaje automático superó en un 5 % la de un responsable de panadería de alto rendimiento. La diapositiva no define la medida del porcentaje, el periodo ni cuántas tiendas participaron. Esa cifra no permite afirmar una reducción equivalente de desperdicio o un aumento de ventas del mismo tamaño.

La comparación con una persona de alto rendimiento ofrece una referencia interesante. Para una decisión de extensión conviene conocer además la distribución entre responsables y tiendas. Una mejora media puede esconder categorías donde el criterio local sigue siendo superior. El ensayo puede conservar el pronóstico original y el ajuste humano para estudiar dónde cambia el resultado. [SAP caso panadería](https://assets.dm.ux.sap.com/webinars/sap-user-groups-k4u/pdfs/210421_sap_proven_innovation_methodology.pdf#page=32)

El error de previsión tiene costes asimétricos. Preparar demasiado puede generar producto no vendido. Preparar demasiado poco puede provocar una venta perdida cuyo margen no aparece directamente en la caja. La evaluación necesita estimar ambas partidas y reconocer que la demanda no observada es difícil de medir cuando se agota el producto.

La cifra de SAP admite varias interpretaciones posibles. Podría referirse a una medida de error o a otra puntuación usada en el ensayo. Sin definición, no es posible convertirla en unidades evitadas. Para comparar resultados posteriores habría que recuperar la fórmula, el periodo y la población de productos. También interesa conocer cómo se eligió al responsable de referencia.

Una evaluación que incluya únicamente días normales puede ofrecer una imagen distinta de otra que incluya festivos. Los artículos de alta rotación pesan más en una medida agregada por unidades. Una media por producto da el mismo peso a referencias pequeñas y grandes. La elección debe corresponder a la decisión comercial y quedar fijada antes de observar los resultados.

La precisión de una previsión puede medirse en unidades o en dinero. Cada definición produce ponderaciones distintas para referencias de alto precio y baja rotación. La presentación de SAP deja abierta esa elección. El lector puede reconocer la comparación comunicada y mantener pendiente la traducción a resultados económicos hasta conocer el criterio utilizado y los datos de evaluación.

La comparación publicada se refiere a un responsable de alto rendimiento. La presentación sitúa el dato junto a comentarios sobre simplificación del trabajo de panadería. Una evaluación posterior necesitaría distinguir precisión del pronóstico, tiempo de cálculo y valor del plan ejecutado. Cada medida responde a una pregunta diferente y puede evolucionar en una dirección distinta.

## El destino de la última bandeja

Una panadería que dona todas las piezas sobrantes puede dejar de enviar comida al vertedero y seguir horneando más de lo que vende. Costco explica la relación entre [residuos](https://www.costco.com/f/-/waste-diversion) y [programas comunitarios](https://www.costco.com/f/-/communities-giving) en su [informe de sostenibilidad](https://gdx-assets.costco.com/adobe/assets/urn%3Aaaid%3Aaem%3A5c1ef75c-bc32-48ab-9696-a0f4993793b0/original/as/costco-sustainability-report-2025.pdf#page=19). Para valorar la previsión separaría las piezas que se dejaron de producir de las que encontraron un segundo destino.

La EPA dedica materiales distintos a la [prevención en origen](https://www.epa.gov/sustainable-management-food/prevent-wasted-food-through-source-reduction) y a las [opciones del comercio de alimentación](https://www.epa.gov/sites/default/files/2016-08/documents/food_loss_prevention_tips_grocerystores_august_2016.pdf#page=1). En un turno ficticio se hornean cien panes y se venden 84. Donar doce reduce a cuatro los panes descartados. Hornear 88 y vender los mismos 84 también deja cuatro. Solo la segunda intervención evita consumir harina y tiempo de horno para esos doce panes.

{{ include_html("snippets/analisis-de-empresas/sp500/costco/decision.html", anim_shell="on") }}

La condición delicada es mantener las ventas. Cruzaría la hora de la última venta con la primera comprobación de estante vacío y los pedidos que quedaron sin servir. En el canal digital contrastaría también qué producto estaba visible según el [catálogo de búsqueda](https://docs.cloud.google.com/gemini-enterprise-cx/ai-commerce-search/catalog). Un día sin pedidos de un artículo oculto apenas informa sobre su demanda.

## Buscar en el catálogo

Improving documenta la integración de Google Vertex AI Search for Retail en el comercio electrónico de Costco. El sistema anterior procedía de Lucidworks. Según el integrador, la solución previa tenía costes elevados y limitaciones de personalización y rendimiento. La nueva arquitectura incorporó una capa de aplicación para conectar la búsqueda con la infraestructura existente.

El estudio describe relevancia, personalización y costes como áreas de beneficio. Carece de cifras públicas de coste por consulta o conversión incremental. Para medir el efecto comercial conviene distinguir una consulta que encuentra un artículo de una sesión que termina en una compra entregada. El resultado depende también de precio, disponibilidad y entrega. [Improving caso búsqueda](https://assets.ctfassets.net/0vvalmm98slw/1yoAOF2pWXZ4M4xZItJcP0/91cea985ba90324be598c554f882eaec/Costco-Vertex_AI_Search_for_Retail_Integration_Case_Study.pdf#page=1)

{{ include_html("snippets/analisis-de-empresas/sp500/costco/coste.html", anim_shell="on") }}

La capa de integración puede facilitar un cambio futuro de proveedor. Su valor depende del coste de mantenerla y de cuánto trabajo evitaría en una migración. El presupuesto debe incluir infraestructura de datos y supervisión del catálogo. Un servicio de búsqueda puede recuperar un producto relevante y ofrecer una experiencia pobre si la ficha tiene información incompleta.

La integración descrita por Improving abarca descubrimiento técnico, diseño, implementación y pruebas. Su estudio identifica a Google y Costco como participantes. El proveedor atribuye ventajas a la personalización y a la posibilidad de cambiar componentes. Para el lector financiero, una afirmación de coste más eficiente necesita una comparación de contratos, tráfico y trabajo de mantenimiento.

Un buscador puede mejorar la posición de artículos relevantes y elevar el número de clics sin cambiar los pedidos entregados. También puede reducir búsquedas repetidas y ahorrar tiempo al socio. Esas dos vías de valor requieren medidas distintas. El propietario puede registrar consultas por sesión, pedidos completos y contactos de soporte, manteniendo las sesiones sin compra en el análisis.

La búsqueda anterior ofrece una referencia contractual y funcional. Para comparar costes, el propietario del servicio necesita identificar licencias, infraestructura y personal de soporte de cada alternativa. Algunos gastos permanecen durante la transición. Otros desaparecen cuando se cancela el contrato previo. El calendario de migración determina cuándo una mejora contable se transforma en un pago evitable.

Una consulta puede contener una descripción amplia y devolver opciones de distintas categorías. La personalización añade otra dimensión a la evaluación. Conviene estudiar si la selección ayuda a encontrar productos pertinentes y si conserva opciones útiles para socios nuevos con poco historial. El rendimiento medio puede ocultar diferencias entre esos grupos.

El estudio de Improving describe una arquitectura que permite cambios futuros de proveedor. Para valorar esa flexibilidad, el propietario puede estimar el tiempo y coste de una migración comparable. La abstracción puede exigir mantenimiento adicional mientras funciona. Una evaluación completa incorpora ese coste y los beneficios condicionados a que el cambio llegue a ocurrir.

La búsqueda anterior puede seguir funcionando durante una transición. Una comparación entre servicios necesita observar el tiempo de respuesta con cargas semejantes y la proporción de consultas que requieren reformulación. Los tiempos medios pueden ocultar esperas largas durante campañas comerciales. El presupuesto debe incluir el soporte necesario para resolver esas incidencias.

## Una cuenta para la panadería

Supongamos diez tiendas durante un mes. Cada una evita veinte unidades de desperdicio al día durante treinta días. Son seis mil unidades. A un coste evitable de un dólar por unidad, el valor bruto asciende a 6.000 dólares. Si el servicio y la revisión cuestan 4.500, quedan 1.500 antes de ventas perdidas. Es una simulación sin relación con el 5 % comunicado por SAP.

Si una menor producción provoca pérdidas de margen de cincuenta dólares diarios por tienda, el coste mensual sería de 15.000 dólares y dominaría la cuenta. Con cinco dólares diarios por tienda, consumiría los 1.500 restantes. La sensibilidad muestra por qué reducir desperdicio exige observar también disponibilidad y ventas.

Los seis mil productos evitados del ejemplo representan una reducción hipotética de desperdicio físico. El coste evitable por unidad puede incluir ingredientes y trabajo variable cuando realmente dejan de consumirse. Los costes fijos de la tienda permanecen. Si la producción se reduce en momentos de demanda alta, el margen perdido puede superar rápidamente el valor de los productos no descartados.

Para estimar ventas perdidas, los equipos pueden comparar periodos con disponibilidad distinta y controlar cambios de precio y promociones. La demanda de un producto agotado no se observa directamente. Una estimación debería mostrar un intervalo y comprobar si la decisión cambia en sus extremos. Cuando el saldo depende de una diferencia pequeña, conviene ampliar la observación antes de comprometer gasto recurrente.

El escenario de diez tiendas supone que el ahorro diario puede sostenerse durante treinta días. Si el servicio funciona solo parte del mes, el coste fijo puede mantenerse y el valor bruto caer. El responsable puede calcular el número mínimo de días para cubrir el servicio. Con 200 dólares de ahorro diario conjunto, hacen falta 22,5 días antes de considerar ventas perdidas.

Un ensayo que observe una reducción de descartes puede revisar también los descuentos al cierre. Si las unidades antes descartadas se venden a precio reducido, cambia la naturaleza del beneficio. La comparación debe recoger ingresos netos y costes de preparación. El objetivo es que cada unidad aparezca una sola vez en la cuenta del periodo.

## Una cuenta para la búsqueda

Consideremos cien mil sesiones elegibles al mes. Una mejora hipotética de 0,1 puntos porcentuales en pedidos entregados produce cien pedidos adicionales. A seis dólares de contribución por pedido son 600 dólares. Si la búsqueda cuesta 500 dólares incrementales al mes, quedan cien antes de devoluciones. Diez devoluciones con coste neto de diez dólares consumirían el saldo.

Una reducción del coste de mantenimiento del buscador anterior puede mejorar el saldo aunque la conversión permanezca estable. Para incluirla hay que comprobar qué contratos terminan y cuándo. Un periodo con dos sistemas activos puede exigir pagos simultáneos. La cuenta de migración debe reflejar ese calendario y los costes de integración que sobreviven al cambio.

{{ include_html("snippets/analisis-de-empresas/sp500/costco/resultado.html", anim_shell="on") }}

La mejora hipotética de 0,1 puntos porcentuales se aplica a todas las sesiones elegibles. Si solo se cuentan las que usan una función nueva, la selección puede cambiar la mezcla de compradores. Una asignación anterior a la elección permite comparar grupos. El coste por consulta debe incluir búsquedas repetidas y sesiones sin compra.

Los cien dólares restantes del ejemplo son sensibles al margen unitario. Si las compras adicionales contienen productos de menor contribución, el valor puede caer aunque aumenten los pedidos. El cálculo puede utilizar el margen observado de las cestas y los costes de preparación y entrega. Las cuotas de socios pertenecen a otra cuenta y requieren evidencia sobre renovación incremental.

La diferencia de cien dólares deja poco margen ante cambios de volumen. Si las sesiones elegibles se reducen y el coste contractual se mantiene, el saldo puede volverse negativo. El propietario puede presentar una curva de equilibrio por número de pedidos adicionales. Esa curva ayuda a comparar un contrato fijo con otro que cobre por consulta.

## Las cuentas de Costco

En el ejercicio de 52 semanas cerrado el 30 de agosto de 2026, Costco registró 297.247 millones de dólares de ventas netas y 5.907 millones de cuotas de socios. Los ingresos totales sumaron 303.154 millones. En el comunicado de septiembre informó de 939 almacenes. La escala del grupo no identifica el alcance de la prueba de panadería.

{{ include_html("snippets/analisis-de-empresas/sp500/costco/capital-publicado.html", anim_shell="on") }}

Las cuotas reflejan el modelo de membresía y no permiten estimar un efecto de la búsqueda. La información de resultados tampoco separa el ahorro de los dos proyectos. Un análisis presupuestario puede usar cuentas de tienda y de canal para conectar costes atribuibles con resultados específicos. El crecimiento digital incluye muchos otros factores comerciales. [Resultados FY2026](https://investor.costco.com/news/news-details/2026/Costco-Wholesale-Corporation-Reports-Fourth-Quarter-and-Fiscal-Year-2026-Operating-Results/)

Los ingresos totales del ejercicio incluyen las cuotas junto a las ventas netas. La conciliación aritmética permite situar la importancia relativa de ambas partidas. Para evaluar una función de búsqueda, la contribución de un pedido exige descontar sus costes variables. Una cuota anual no debe asignarse íntegramente a cada compra que utilice el buscador.

La cifra de 939 almacenes procede del comunicado de septiembre de 2026. La empresa también opera sitios de comercio electrónico en varios países. El alcance geográfico de una herramienta concreta puede ser menor. El presupuesto de extensión necesita identificar mercados elegibles, idiomas y costes de integración local antes de aplicar una tasa de mejora.

La estacionalidad afecta a la lectura de ventas y desperdicio. Una prueba realizada durante semanas de alta demanda puede aprovechar patrones que no se repiten en otros periodos. La dirección puede solicitar resultados por temporada y mantener una estimación separada para semanas con eventos excepcionales. El gasto recurrente continúa cuando termina el pico comercial.

La presentación de resultados señala que los ingresos digitales comparables crecieron un 20,9 % en el ejercicio, con una medida ajustada del 20,7 % al excluir efectos de gasolina y cambio. Ese indicador cubre el canal digital en conjunto. Para relacionarlo con la búsqueda sería necesaria una comparación específica de sesiones, pedidos y costes bajo los dos métodos.

El propietario puede registrar los cambios de surtido y de precio durante la prueba. Si esos cambios afectan de forma desigual a los grupos, la diferencia observada necesita una explicación adicional antes de asignarse a la búsqueda.

## Control y responsabilidad

El responsable de panadería conserva conocimiento sobre condiciones locales. Una evaluación puede registrar cuándo modifica la previsión y por qué. Los cambios pueden responder a información que todavía no figura en las ventas históricas. Mantener el registro permite estudiar si las excepciones mejoran el resultado y cuánto tiempo consumen.

En búsqueda, los equipos de catálogo y tecnología comparten responsabilidad por la calidad de las fichas y la disponibilidad. Una consulta sin resultados puede indicar falta de surtido o un problema de recuperación. Clasificar esas causas ayuda a decidir si invertir en datos, en el buscador o en una alternativa de navegación.

Un propietario de producto puede conservar versiones de las previsiones y registrar las modificaciones del responsable. Una corrección acertada aporta valor al proceso completo. Si se evalúa únicamente la salida automática, ese valor desaparece de la medición. La cuenta debe identificar también el tiempo que cuesta revisar y documentar excepciones.

En el catálogo, los equipos necesitan una vía para corregir fichas incompletas y disponibilidad desactualizada. Un resultado inadecuado puede proceder de esos datos o de la ordenación. Registrar la causa permite dirigir el presupuesto al componente responsable. La revisión de permisos y de preferencias del socio forma parte de mantener un servicio de búsqueda fiable.

Los equipos locales necesitan una vía para comunicar cambios que afectan a sus previsiones. El propietario central puede clasificar esas modificaciones y decidir cuáles justifican una mejora del sistema. Conservar la decisión humana permite evaluar el proceso combinado. También muestra cuándo el trabajo de revisión crece al incorporar tiendas con datos diferentes.

## Una prueba que pueda fallar

Para panadería, tiendas comparables pueden alternar la previsión habitual y la asistida durante periodos definidos. La unidad de análisis puede ser producto, tienda y día. El equipo debe registrar unidades preparadas, vendidas y descartadas, además de periodos sin existencias. La métrica económica combina coste evitable y margen perdido estimado.

Para búsqueda, el acceso a la nueva ordenación puede asignarse entre sesiones comparables. La medida principal sería contribución por sesión asignada después de entrega y devoluciones. Las búsquedas sin resultado y la latencia ofrecen diagnósticos complementarios. Una diferencia de conversión puede desaparecer cuando se incluyen costes de servicio o cambios en la mezcla de productos.

La comparación de panadería debe conservar una definición común de desperdicio. Si una tienda registra productos descartados al cierre y otra los registra al día siguiente, las diferencias de calendario alteran el resultado. Una muestra de registros revisados puede detectar esa discrepancia antes de calcular el ahorro. Los productos vendidos con descuento también necesitan un tratamiento coherente.

Una prueba de búsqueda puede comparar el nuevo servicio con una referencia que ordene por texto, disponibilidad y popularidad. Los revisores pueden valorar una muestra de consultas sin conocer el método utilizado. Junto al resultado comercial, el equipo puede medir el coste de resolver consultas difíciles y el tiempo de respuesta durante horas de máxima demanda.

Antes de iniciar la prueba, la dirección puede fijar un límite de pérdida de disponibilidad y un coste máximo por unidad de desperdicio evitada. Una mejora media que incumpla ese límite en una categoría importante requiere revisar el alcance. Una prueba ampliada debe conservar el criterio original y explicar las excepciones aprobadas.

Una prueba pequeña puede reservar tiendas completas para comprobar el resultado fuera de la muestra inicial. En búsqueda, la asignación por socio puede evitar que sesiones repetidas reciban métodos diferentes. El análisis debe conservar las personas que no compran y respetar sus elecciones de privacidad. Ambas pruebas necesitan una fecha de cierre definida antes de mirar los resultados.

## La decisión siguiente

La dirección puede financiar una ampliación acotada mientras reúne datos sobre los casos menos representados. Una comparación que favorezca al modelo en tiendas maduras requiere comprobar su comportamiento en tiendas nuevas. La revisión debe incluir coste de incorporación y tiempo de formación. Un resultado positivo en el ensayo puede cambiar cuando aumenta la complejidad.

La cifra publicada por SAP y el estudio de Improving permiten identificar preguntas verificables. El propietario del presupuesto puede pedir resultados con denominadores explícitos, costes completos y una fecha para revisar la decisión. Así se mantiene visible qué parte del valor está medida y qué parte depende todavía de supuestos.

La reunión de presupuesto puede separar tres horizontes. El primero cubre el ensayo y sus costes de incorporación. El segundo considera el funcionamiento estable con un volumen conocido. El tercero estima una ampliación a mercados diferentes. Una decisión favorable en el primer horizonte puede quedar condicionada a comprobar costes y resultados en el siguiente.

El comité puede distinguir los casos en que el proyecto sustituye costes existentes de aquellos en que añade una capacidad nueva. En el primer grupo, la fecha de cancelación contractual importa para la caja. En el segundo, la decisión depende del valor del trabajo adicional. Mantener ambas cuentas separadas facilita revisar el presupuesto cuando cambian los volúmenes.

El responsable puede presentar un intervalo de resultados junto a la estimación central. Si el escenario desfavorable agota el presupuesto antes de que haya datos suficientes, conviene reducir el alcance del ensayo. Una revisión programada permite decidir si la evidencia acumulada justifica continuar y qué costes de transición quedarían todavía pendientes.

[Ver todos los análisis](../index.md)
