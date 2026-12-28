---
title: "Enagás: qué añade una alerta al mantenimiento que ya existía"
description: "Cómo evaluar las alertas de mantenimiento de Enagás, separar sus resultados de los estudios históricos y medir su valor económico."
date: 2026-12-03
date_modified: 2026-12-26
lang: es
seo_title: "Enagás: qué añade una alerta al mantenimiento que ya existía"
video_date: 2026-12-21
video: 29_enagas-video.mp4
video_poster: 29_enagas-video.jpg
video_title: "Enagás: qué añade una alerta al mantenimiento que ya existía"
video_summary: "Cómo evaluar las alertas de mantenimiento de Enagás, separar sus resultados de los estudios históricos y medir su valor económico."
video_duration: PT132.333333S
video_captions: 29_enagas-video-visual-text.vtt
video_transcript: 29_enagas-video-transcript.html
video_chapters:
- name: "La bomba cambia de régimen"
  start: 0
  end: 11.033333
- name: "La referencia del fabricante"
  start: 11.033333
  end: 22.066667
- name: "Las muestras pueden solaparse"
  start: 22.066667
  end: 33.1
- name: "Del aviso a la inspección"
  start: 33.1
  end: 44.1
- name: "Tres hallazgos, dos porcentajes"
  start: 44.1
  end: 55.133333
- name: "La fecha de la próxima revisión"
  start: 55.133333
  end: 66.166667
- name: "Los costes del programa"
  start: 66.166667
  end: 77.166667
- name: "El segundo evento cambia el saldo"
  start: 77.166667
  end: 88.2
- name: "Un beneficio menor eleva el umbral"
  start: 88.2
  end: 99.233333
- name: "Dos porcentajes de metano"
  start: 99.233333
  end: 110.266667
- name: "Las cuentas de nueve meses"
  start: 110.266667
  end: 121.3
- name: "La prueba de la alerta"
  start: 121.3
  end: 132.333333
video_takeaways:
  - "Cada bomba tiene un patrón de funcionamiento."
  - "Una desviación requiere interpretación técnica."
  - "Medir el valor del aviso exige saber qué decisión cambió."
---

# Enagás: qué añade una alerta al mantenimiento que ya existía

{{ include_html("snippets/analisis-de-empresas/enagas/laboratorio.html", anim_shell="on") }}

_Corte documental · 21 de diciembre de 2026._

## Una señal llega a la mesa del técnico

Imaginemos una mañana en la que el equipo de mantenimiento recibe un aviso sobre una bomba. La lectura se aparta de su comportamiento habitual. El plan de trabajo ya contempla revisiones y el personal dispone de información sobre el estado del equipo. Ahora debe decidir si la señal merece una revisión adicional, si conviene seguir observando o si existe una explicación conocida. La escena es ilustrativa. Las fuentes públicas no permiten reconstruir una decisión concreta tomada a partir de una alerta de Enagás.

Esa distancia entre señal y decisión es el punto de partida para evaluar el proyecto. Una desviación puede ser relevante, responder a un cambio habitual de funcionamiento o desaparecer sin dejar un hallazgo. Una avería es un resultado distinto. Si contamos todas las desviaciones como averías evitadas, cualquier sistema que avise mucho parecerá extraordinariamente eficaz. Si contamos únicamente las averías observadas, podemos perder de vista el trabajo que permite anticiparlas. Hace falta seguir la historia de cada aviso hasta conocer qué aportó al mantenimiento.

Enagás documenta una colaboración con Keepler y AWS para detectar comportamientos anómalos en bombas de tanques de gas natural licuado. Keepler describe modelos que aprenden patrones individuales a partir de datos sin etiquetar y señalan desviaciones que pueden evaluar los técnicos. La compañía presenta la iniciativa como apoyo al mantenimiento. Las publicaciones consultadas no indican cuántas bombas cubre hoy, cuántas alertas se han confirmado o cuánto tiempo antes del hallazgo llegó cada aviso. Tampoco publican una relación de inspecciones modificadas. [Enagás, ejemplos de analítica de datos][E1] · [Keepler, caso de detección de anomalías][E2]

{{ include_html("snippets/analisis-de-empresas/enagas/alerta-y-revision.html", anim_shell="on") }}

## El mantenimiento ya tenía historia

El punto de comparación importa porque Enagás llevaba años trabajando sobre el mantenimiento basado en el estado de los equipos. En 2013, Conde y Lana describieron mejoras en la instrumentación y la evaluación del estado de bombas criogénicas. Su trabajo recoge una primera extensión del intervalo medio de mantenimiento del 100 % sobre la recomendación del fabricante. La referencia era esa recomendación. El resultado histórico no mide el efecto del sistema de aprendizaje automático presentado años después. [Conde y Lana, artículo técnico, pp. 1 y 5][E3]

<figure>
  <img src="/assets/images/enagas/barcelona.jpg" width="1440" height="1080" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Depósitos de Enagás vistos desde el puerto de Barcelona">
  <figcaption><strong>Puerto de Barcelona.</strong> La vista exterior permite apreciar la escala de los depósitos. La foto no identifica las bombas del estudio de Huelva ni acredita el uso del modelo en Barcelona.<br><small><a href="https://commons.wikimedia.org/wiki/File:2016_Port_de_Barcelona_-_45.jpg">Jordiferrer · Wikimedia Commons</a> · 2016-05-12 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

La cifra se entiende mejor con una escala sencilla. Si una recomendación hipotética fuese de diez unidades de tiempo, una extensión del 100 % llevaría el intervalo a veinte. El ejemplo explica el porcentaje y no representa un calendario de Enagás. Para traducir una extensión a euros habría que conocer el coste de cada revisión, qué parte del trabajo se mantiene y si cambian las incidencias o la disponibilidad. Una ampliación del intervalo por sí sola no responde a esas preguntas.

La comparación también cambia cuando el programa vigente incorpora instrumentos y experiencia acumulada. Una mejora en la calidad de la señal puede ayudar al equipo aunque no se incorpore un modelo aprendido. La aportación adicional del modelo dependerá de qué señales reconoce antes, cuáles deja pasar y cuántas revisiones añade. Si se compara con una recomendación antigua del fabricante, se corre el riesgo de atribuir al aprendizaje automático mejoras logradas durante años de trabajo previo.

El trabajo de 2013 sirve para establecer esa trayectoria. No permite fijar un rendimiento común para todas las instalaciones ni inferir el efecto sobre los costes actuales. La pregunta comercial más útil es cuánto mejora una decisión respecto al programa que habría seguido vigente sin el nuevo aviso. Ese programa puede incluir observación del personal, revisiones previstas y herramientas de seguimiento ya disponibles.

## Tres proyectos con alcances diferentes

La cronología ayuda a interpretar las publicaciones posteriores. En febrero de 2023, técnicos de Enagás describieron en la revista de la Asociación Española de Mantenimiento una prueba de concepto con tres bombas en Huelva. El trabajo incluía la revisión de resultados con expertos. Las tres unidades identifican el perímetro descrito para la prueba. No constituyen una cifra de cobertura comercial actual. La publicación tampoco permite afirmar que su modelo sea idéntico al de Keepler. [Serra y Liñán, prueba de concepto en AEM][E10]

Ese mismo mes, Enagás presentó la colaboración con Keepler y AWS. El caso del proveedor explica la evolución hacia un sistema predictivo y el uso de modelos individuales para detectar anomalías. Sus beneficios se expresan como oportunidades de ahorro de recursos y prevención de interferencias. No se publica una serie de avisos con fecha, resultado y coste que permita calcular un ahorro observado. La ausencia de esa serie en las fuentes consultadas limita la evaluación pública. No demuestra que la empresa carezca de registros internos. [Enagás, Good New Energy][E1] · [Keepler, beneficios del proyecto][E2]

En 2024, autores de Enagás y de la Universidad de Sevilla presentaron un estudio retrospectivo sobre seis años de históricos de cuatro bombas secundarias en una regasificadora. El resumen aborda la detección de anomalías, la clasificación de fallos y una propuesta de actuación. El periodo permite estudiar registros anteriores. El número de unidades delimita la muestra. Ninguna de esas dos cifras establece cuántos equipos utilizan hoy un sistema en operación. El resumen tampoco acredita que se trate de la misma solución descrita por Keepler. [Liñán García y otros, CONGREGA 2024, p. impresa 105][E4]

{{ include_html("snippets/analisis-de-empresas/enagas/historia.html", anim_shell="on") }}

Hay, por tanto, una experiencia histórica de mantenimiento, una prueba de concepto, una colaboración comercial documentada y un estudio retrospectivo posterior. Sus resultados no se pueden sumar. Las bombas de una prueba pueden coincidir o no con las de otro estudio y las publicaciones no ofrecen una correspondencia verificable. Tampoco cabe convertir seis años de históricos en seis años de funcionamiento de un modelo desplegado. Para establecer continuidad harían falta versiones, fechas de entrada en servicio y un inventario del alcance de cada iniciativa.

## Qué cuenta como una alerta útil

Una evaluación económica necesita una unidad de medida estable. El primer registro sería el aviso recibido, con su fecha y el contexto suficiente para que el equipo pueda revisarlo. El segundo recogería la decisión humana y el motivo. El tercero reflejaría el hallazgo, si lo hubo, y si la revisión habría ocurrido igualmente dentro del programa ordinario. La secuencia permite distinguir una señal novedosa de otra que repite información que el personal ya tenía.

Supongamos que llegan veinte avisos durante un periodo. Ocho conducen a una revisión adicional y tres terminan con un hallazgo confirmado según una definición acordada. El 15 % de los avisos desemboca en un hallazgo y el 37,5 % de las revisiones adicionales lo hace. Son porcentajes con denominadores distintos. Tampoco sabemos si los tres hallazgos habrían aparecido durante una revisión ya prevista. Presentarlos como tres averías evitadas exigiría demostrar algo más.

{{ include_html("snippets/analisis-de-empresas/enagas/avisos.html", anim_shell="on") }}

Los avisos restantes merecen una clasificación cuidadosa. Un aviso sin hallazgo puede ser una falsa alarma, un caso todavía abierto o una desviación real sin consecuencia relevante. Una revisión normal no implica necesariamente que la señal careciera de valor. La evaluación debe fijar de antemano el plazo para cerrar cada caso y distinguir las categorías. De otro modo, el resultado dependerá de cuándo se consulte el registro y de quién decida cerrar la incidencia.

La antelación también necesita una referencia. Un aviso puede llegar antes de una revisión y después de que el equipo ya hubiera detectado el problema por otra vía. Para estimar el tiempo ganado interesa comparar el momento del aviso con el primer conocimiento documentado por el programa habitual. Si no existe esa referencia, se puede informar de la distancia entre aviso y hallazgo, aclarando que mide otra cosa. Una señal temprana sin una decisión distinta puede tener interés técnico y escaso efecto económico.

La revisión corresponde al equipo responsable del mantenimiento. Las fuentes describen participación de expertos y capacidad de evaluación técnica, aunque no detallan una regla pública y uniforme de escalado. El procedimiento concreto, la autorización y los límites de actuación pertenecen a los responsables de la instalación. Una evaluación del negocio puede registrar quién revisó la señal y si cambió una decisión sin divulgar información operativa sensible.

En las tres bombas de Huelva un aviso que repite el diagnóstico de la ronda anterior aporta una confirmación. Otro que permite adelantar la compra de un repuesto puede cambiar una parada. Para distinguirlos reconstruiría qué sabía mantenimiento a la hora de cada alerta de la prueba de concepto, sin incorporar partes escritos después.

{{ include_html("snippets/analisis-de-empresas/enagas/contraste.html", anim_shell="on") }}

Tomemos un repuesto que tarda tres semanas en llegar. Un aviso con diez días de ventaja sobre la ronda habitual podría seguir siendo demasiado tardío para modificar la intervención. Por cada bomba compararía la fecha más temprana de diagnóstico con el último día para pedir la pieza y tenerla a tiempo. Si el almacén ya disponía de ella, el posible beneficio pasa a depender de la disponibilidad del personal y de la ventana de mantenimiento.

## Un ejemplo de coste que puede salir mal

Consideremos un programa hipotético para un conjunto de activos durante un año. El sistema genera veinte avisos. Cada revisión inicial consume media hora de trabajo, valorada a 50 euros por hora. La carga asciende a 500 euros. Ocho revisiones adicionales cuestan 300 euros cada una, lo que suma 2.400 euros. Supongamos además 4.000 euros de coste anual incremental de plataforma y soporte. El coste total del programa adicional sería de 6.900 euros.

Imaginemos que dos decisiones adelantadas evitan, cada una, una pérdida de disponibilidad valorada en 5.000 euros. El beneficio bruto supuesto sería de 10.000 euros y el saldo de 3.100 euros. Es una cuenta condicional. No utiliza datos internos de Enagás ni representa un ahorro publicado. Para sostenerla habría que documentar que ambas decisiones cambiaron el resultado, valorar la pérdida con una base defendible y descontar cualquier coste ya incluido en el programa ordinario.

{{ include_html("snippets/analisis-de-empresas/enagas/coste.html", anim_shell="on") }}

Si solo una de las dos decisiones produce un beneficio de 5.000 euros, el saldo pasa a ser negativo en 1.900 euros. Si las dos revisiones que parecían adicionales sustituyen trabajo ya previsto, el coste incremental podría ser menor. Si aparecen nuevas visitas o hace falta dedicar más tiempo a comprobar avisos, podría ser mayor. El resultado cambia con pocos casos porque los eventos relevantes pueden ser infrecuentes y el coste de revisar se acumula incluso cuando no hay hallazgos.

El umbral del ejemplo es transparente. Con 6.900 euros de coste y 5.000 euros de beneficio atribuible por evento, hacen falta al menos dos eventos de ese valor para obtener un saldo positivo. Si el beneficio medio fuese de 2.000 euros, serían necesarios cuatro. La cuenta no establece una meta operativa. Expone qué supuesto decide el resultado y permite contrastarlo con observaciones posteriores.

También existe una explicación alternativa para una mejora de disponibilidad. El equipo puede haber cambiado sus prácticas, renovado instrumentos o aprendido a interpretar mejor los datos. Una comparación antes y después mezclaría esos efectos con el modelo. Cuando sea posible, conviene comparar periodos o grupos de activos semejantes, documentar cambios simultáneos y conservar el mismo criterio de hallazgo. Las diferencias entre instalaciones pueden seguir limitando la atribución.

## El metano tiene su propia cuenta

Enagás publica otra línea de trabajo relacionada con las emisiones de metano. Según su información de acción climática, en 2025 el metano representó el 20,1 % de su huella de carbono de alcances 1 y 2. Del metano, el 80 % procedía de venteos y equipos de análisis y el 20 % de fugas continuas no controladas. El primer porcentaje utiliza como denominador la huella de alcances 1 y 2. Los otros dos describen la distribución de las emisiones de metano. [Enagás, acción climática y eficiencia energética][E5]

{{ include_html("snippets/analisis-de-empresas/enagas/metano.html", anim_shell="on") }}

La empresa describe campañas anuales de detección, cuantificación y reducción de emisiones fugitivas en todas sus instalaciones. Las actuaciones físicas y las campañas tienen mecanismos propios para reducir emisiones. El porcentaje de metano publicado no indica qué parte se habría evitado gracias a un modelo. Tampoco ofrece una medida de precisión de las alertas de mantenimiento de bombas.

En noviembre de 2026, Enagás seleccionó MIP en su Innovation Day para el reto de emisiones. La propuesta combina observación, variables operativas, meteorología e inteligencia artificial para ayudar a priorizar posibles emisiones. El comunicado acredita la selección. No publica resultados de despliegue, cobertura operativa ni toneladas evitadas atribuibles al proyecto. La selección de una propuesta marca un momento distinto de su puesta en servicio y de la evaluación posterior. [Enagás, Innovation Day 2026][E6]

Para valorar esta iniciativa harían falta indicadores propios. El volumen de emisiones detectadas no equivale automáticamente al volumen evitado. Una detección puede corresponder a una fuente ya conocida o a una campaña programada. El resultado ambiental requiere identificar qué actuación se produjo, estimar su efecto con una metodología consistente y evitar dobles contabilizaciones. El coste de la observación y de la revisión también forma parte de la evaluación.

La separación tiene consecuencias para el lector financiero. Los porcentajes de metano describen la composición de una huella. Las cifras de una prueba de mantenimiento describen su muestra. Los costes de una intervención describen otra unidad económica. Reunirlos en un único indicador de eficacia ocultaría qué proyecto hizo qué trabajo y qué efecto permanece sin medir.

## De la disponibilidad al resultado financiero

Enagás ejerce la gestión técnica del sistema gasista desde 2000, según su propio relato institucional. Esa función de coordinación del sistema tiene un perímetro diferente del mantenimiento de activos concretos. Los resultados del grupo reúnen actividades y conceptos cuya evolución no puede explicarse mediante una sola alerta. [Enagás, 25 años de gestión técnica][E7]

La Circular 4/2026 de la CNMC establece la metodología de retribución de instalaciones de transporte y plantas de gas natural licuado para el marco 2027–2032. La regulación distingue conceptos y condiciones de remuneración. Por ello, una estimación de valor operativo debe identificar qué coste cambia y si existe algún efecto regulatorio aplicable. No hay en las fuentes consultadas una relación publicada entre un aviso de Keepler y un ingreso regulado específico. [CNMC, Circular 4/2026][E8]

En los nueve meses hasta septiembre de 2026, Enagás comunicó un beneficio después de impuestos de 204,1 millones de euros y un beneficio recurrente de 195,8 millones. El EBITDA fue de 491,5 millones. La compañía atribuyó al marco regulatorio un impacto de −45,1 millones en ingresos regulados, parcialmente compensado por otros ingresos. Los gastos operativos recurrentes sin nuevos negocios se situaron en 213,4 millones, un 0,4 % menos. [Enagás, resultados de nueve meses de 2026][E9]

{{ include_html("snippets/analisis-de-empresas/enagas/capital-publicado.html", anim_shell="on") }}

El descenso de gastos merece atención, pero el dato agregado no aísla el mantenimiento predictivo. Puede incorporar movimientos de otras partidas. El comunicado no ofrece una conciliación que permita asignar una parte concreta a Keepler o a la iniciativa de metano. Tampoco sería correcto multiplicar el número hipotético de avisos útiles por un coste supuesto y presentar el resultado como explicación del beneficio comunicado.

Un análisis del negocio puede seguir dos caminos complementarios. El primero mide costes de mantenimiento efectivamente modificados, con facturas, horas de personal y costes de plataforma. El segundo estudia cambios en disponibilidad y sus consecuencias económicas bajo el marco aplicable. Cuando una pérdida evitada sea incierta, conviene mostrar un intervalo de valores y explicar qué evidencia sostiene cada extremo. Así se mantiene visible la diferencia entre ahorro registrado y riesgo reducido estimado.

## Una prueba que permita cambiar de opinión

La comparación más informativa enfrenta el programa vigente con ese mismo programa acompañado de las señales del modelo. Antes de empezar, el equipo definiría qué cuenta como hallazgo confirmado y qué decisiones pueden atribuirse al aviso. Conservaría el historial de revisiones ordinarias y registraría el tiempo empleado en comprobar señales. La evaluación no requiere alterar las reglas de seguridad ni publicar detalles de los equipos.

El resultado incluiría avisos por hora de funcionamiento, proporción con hallazgo confirmado, tiempo de anticipación respecto a la detección habitual y número de revisiones modificadas. También mediría la carga de revisión y las horas de indisponibilidad no programada. Las métricas se presentarían junto al número de activos y al periodo observado. Si hay pocos eventos, la incertidumbre debe permanecer visible. Una sola avería puede cambiar mucho una tasa calculada sobre una muestra pequeña.

Para reducir el riesgo de seleccionar únicamente casos favorables, el periodo de evaluación se fijaría antes de conocer los resultados. Se conservarían los avisos cerrados sin hallazgo y las incidencias que ocurrieron sin aviso previo. Estos últimos casos permiten preguntar qué quedó fuera de la cobertura. Los cambios de instrumentación y de programa se registrarían por separado. Una comparación retrospectiva puede orientar la investigación, aunque su rendimiento necesita comprobarse con observaciones posteriores.

La prueba económica añadiría el coste incremental y el valor documentado de las decisiones que cambiaron. Si el sistema produce más revisiones y no aporta hallazgos oportunos ni una mejora observable de disponibilidad, la hipótesis de valor quedaría debilitada. Si consigue decisiones adicionales útiles con un coste inferior al beneficio defendible, habría una razón para ampliar su uso. La conclusión podría variar entre grupos de activos y periodos de observación.

La evidencia pública de Enagás permite reconocer una trayectoria de mantenimiento, una colaboración para detectar anomalías y una línea separada de innovación en emisiones. Todavía deja abiertas las preguntas que determinarían el retorno económico del sistema de alertas. La siguiente cifra decisiva sería el balance entre decisiones útiles adicionales y coste de revisión, acompañado de una referencia comparable. Ese balance mostraría cuánto añade la señal al trabajo que el equipo ya realizaba.

## También en la colección

- [De una señal de bomba a un contraste retrospectivo](06_endesa.md)
- [Cuándo una alerta justifica una inspección](11_naturgy.md)
- [Cómo comparar el aviso del modelo con una regla sencilla](21_acciona.md)

[E1]: https://goodnewenergy.enagas.es/innovadores/el-impacto-del-big-data-en-la-energia-la-tecnologia-que-esta-transformando-el-sector/
[E2]: https://keepler.io/project/case-study-enagas-anomaly-detection/
[E3]: https://s3.amazonaws.com/NARAprodstorage/lz/electronic-records/rg-596/OFCComms/2013-04_Enagas_Actions_to_improve_the_predictive_maintenance_in_cryogenic_pumps_in_Enagas.pdf#page=5
[E4]: https://repositorio.ipv.pt/server/api/core/bitstreams/44320b85-0d40-48d9-8044-71f121e844b4/content#page=123
[E5]: https://www.enagas.es/es/conocenos/sostenibilidad/medioambiente/accion-climatica-eficiencia-energetica/
[E6]: https://www.enagas.es/es/sala-comunicacion/actualidad/notas-prensa/enagas-innovation-day-2026/
[E7]: https://www.enagas.es/es/sala-comunicacion/actualidad/notas-prensa/25-aniversario-gts/
[E8]: https://boe.es/diario_boe/txt.php?id=BOE-A-2026-19425
[E9]: https://www.enagas.es/es/sala-comunicacion/actualidad/notas-prensa/resultados-t3-2026/
[E10]: https://revista.aem.es/noticia/implantacion-de-un-modelo-de-redes-neuronales-para-mejora-del-mantenimiento
