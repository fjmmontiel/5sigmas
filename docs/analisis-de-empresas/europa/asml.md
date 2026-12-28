---
title: "Cómo usa ASML el aprendizaje automático para medir obleas"
seo_title: "Cómo usa ASML el aprendizaje automático para medir obleas"
description: "Cómo se combinan la litografía computacional y YieldStar, qué hace el aprendizaje automático y qué sabemos de la inversión de ASML en Mistral."
lang: es
date: 2026-12-03
date_modified: '2026-12-27'
hide:
  - navigation
video: asml-video.mp4
video_date: 2026-12-04
video_poster: asml-video.jpg
video_title: ASML y la litografía
video_summary: Cómo se combinan la litografía computacional y YieldStar, qué hace el aprendizaje automático y qué sabemos de la inversión de ASML en Mistral.
video_duration: PT131.833333S
video_captions: asml-video-visual-text.vtt
video_transcript: asml-video-transcript.html
video_chapters:
- name: "Un patrón fuera de lugar"
  start: 0
  end: 11.033333
- name: "De la luz al modelo"
  start: 11.033333
  end: 21.533333
- name: "Servicios que crecen y pierden peso"
  start: 21.533333
  end: 32.566667
- name: "La mezcla de equipos cambia"
  start: 32.566667
  end: 43.6
- name: "La previsión para el cierre"
  start: 43.6
  end: 54.633333
- name: "Una participación en Mistral"
  start: 54.633333
  end: 65.666667
- name: "Diagnosticar antes"
  start: 65.666667
  end: 76.7
- name: "De cien ideas a una prueba"
  start: 76.7
  end: 87.733333
- name: "Más aciertos y más falsas alarmas"
  start: 87.733333
  end: 98.766667
- name: "Cuatro revisiones adicionales"
  start: 98.766667
  end: 109.8
- name: "El precio del error evitado"
  start: 109.8
  end: 120.833333
- name: "Volver a medir la siguiente capa"
  start: 120.833333
  end: 131.833333
video_takeaways:
  - "La impresión se desvía del contorno previsto."
  - "ASML ajusta la máscara para compensar esa desviación."
  - "La inversión en Mistral abre una vía de investigación cuyo impacto en fábrica queda por medir."
---

# Cómo usa ASML el aprendizaje automático para medir obleas

{{ include_html("snippets/analisis-de-empresas/europa/asml/laboratorio.html", anim_shell="on") }}

**Corte de investigación:** 21 de diciembre de 2026.

**Interpretación propia.** Una decisión pequeña ayuda a entender dónde puede crear valor el aprendizaje automático en ASML. Tras medir estructuras grabadas en una oblea, un equipo de fabricación debe decidir si deja avanzar un lote o lo manda a revisión. Una medición más rápida puede liberar capacidad. Una estimación más fiable puede evitar que una desviación pase a la siguiente fase. Ambas mejoras tienen costes y se demuestran de manera distinta. YieldStar 1390 combina cambios en iluminación, procesamiento de señal y aprendizaje automático. ASML explica qué capacidades añade cada cambio, pero no publica una comparación que permita asignar al algoritmo todo el resultado. [Ficha de YieldStar 1390](https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1390)

La misma disciplina sirve para leer la alianza con Mistral. ASML invirtió 1.300 millones de euros y presentó posibles usos en productos, investigación y operaciones. En 2026 comunicó resultados de un piloto de diagnóstico de ciertos errores de subsistemas. La evidencia muestra una oportunidad concreta para evaluar el trabajo de ingeniería. Todavía deja abiertas preguntas sobre el coste completo, la escala y el rendimiento en producción. [Acuerdo ASML–Mistral](https://www.investor.asml.com/news-releases/news-release-details/asml-mistral-ai-enter-strategic-partnership) · [ASML sobre sus pilotos](https://www.asml.com/en/company/stories/2026/machines-behind-machines)

## De la máscara al lote que debe avanzar

La fabricación de un chip acumula capas de estructuras diminutas. La litografía proyecta un patrón sobre material fotosensible depositado en la oblea. La luz se difracta y los pasos físicos y químicos modifican el resultado. Una figura dibujada con bordes rectos puede terminar con esquinas redondeadas o dimensiones diferentes de las previstas. El equipo necesita saber cuánto se aparta el resultado del objetivo y si esa diferencia importa para los pasos siguientes.

La máscara es una de las herramientas para anticiparse. La litografía computacional utiliza modelos del proceso para predecir cómo se imprimirá el patrón y ajustar la máscara. ASML describe la calibración de esos modelos con datos de máquina y obleas de prueba. El patrón compensado busca que el resultado físico se acerque al diseño después de atravesar el proceso. Las mediciones reales permiten contrastar las predicciones y ajustar el modelo cuando cambian las condiciones. [ASML, litografía computacional](https://www.asml.com/en/products/computational-lithography)

<figure>
  <img src="/assets/images/asml/veldhoven.jpg" width="1280" height="960" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Torre de oficinas de ASML en Veldhoven en 2008">
  <figcaption>Veldhoven, Países Bajos. La fotografía de 2008 documenta la sede de ASML, anterior al equipo de medición que se analiza aquí.<br><small><a href="https://commons.wikimedia.org/wiki/File:ASML_headquarters_Veldhoven.jpg">A ansems · Wikimedia Commons</a> · 2008-05-22 · <a href="https://commons.wikimedia.org/wiki/File:ASML_headquarters_Veldhoven.jpg#Licensing">Dominio público / Public domain</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

Hay varias decisiones dentro de ese circuito. Antes de fabricar, el equipo puede escoger una corrección de máscara. Durante la fabricación puede investigar una desviación observada. Después del grabado puede decidir si el lote satisface las tolerancias pertinentes. Una predicción de imagen, una estimación de dimensión y una decisión de liberar un lote tienen objetivos diferentes. El valor de mejorar una de ellas depende de cómo cambie el trabajo posterior.

Supongamos que una medición tras el grabado apunta a una estructura inclinada. El ingeniero debe interpretar la señal en el contexto de la receta, la capa y las tolerancias. Puede solicitar una medición adicional, revisar una muestra o mantener el lote en espera. Si la señal es ambigua, el coste incluye el tiempo del equipo y la demora del lote. Si una desviación real pasa inadvertida, el coste puede aparecer más adelante, cuando ya se han añadido pasos de fabricación. Este recorrido es ilustrativo y no describe una regla de liberación publicada por ASML.

## Cómo se construyó la capacidad de medir

ASML sitúa la adquisición de Brion en 2007. La operación amplió su capacidad de simulación y corrección de patrones. La incorporación de Hermes Microvision en 2016 añadió inspección mediante haz de electrones. La cartera también incluye sistemas de metrología YieldStar. Son instrumentos y métodos que intervienen en momentos distintos del control del proceso. [Historia de ASML](https://www.asml.com/en/company/about-asml/history) · [Anuncio de Brion](https://www.asml.com/en/news/press-releases/2006/asml-reinforces-potential-for-value-generation-in-advanced-semiconductor-lithography)

La distinción importa al evaluar el aprendizaje automático. Un modelo puede aprender relaciones útiles entre señales y propiedades de la estructura. El instrumento determina qué señal llega al modelo y con qué ruido. La referencia de medida determina cómo se juzga el error. La receta y el estado del proceso determinan hasta qué punto la relación aprendida sigue siendo válida. El resultado depende del sistema completo, incluidas las calibraciones y la capacidad del personal para detectar casos fuera de las condiciones conocidas.

La empresa describe en su informe de 2025 un uso creciente del aprendizaje automático en litografía computacional para aumentar la precisión y reducir tiempo y coste de cálculo. También presenta el desarrollo de correcciones de mayor orden. Es una dirección de producto e ingeniería documentada. El informe no ofrece una cifra única de ahorro por oblea ni separa el efecto del algoritmo del resto de mejoras del modelo y del flujo de trabajo. [Informe anual IFRS 2025, p. 18](https://ourbrand.asml.com/m/6ea363f69344ebd4/original/asml-2025-annual-report-based-on-ifrs.pdf#page=18)

Para un fabricante, el tiempo de cálculo puede importar cuando una corrección exige evaluar muchas condiciones. Para valorar el beneficio habría que comparar correcciones de calidad equivalente, incluir el tiempo de preparación y comprobar que el resultado se mantiene al cambiar el patrón. Una ejecución más rápida pierde atractivo si obliga a repetir simulaciones o si el equipo debe revisar más candidatos. La unidad económica útil puede ser una corrección aceptada por ingeniería, con su coste y plazo completos.

Pulsa «Aplicar una corrección» para ver cómo se alinean los dos contornos.

{{ include_html("snippets/analisis-de-empresas/europa/asml/medicion-y-correccion.html", anim_shell="on") }}

## YieldStar 1390 y las dos fuentes de mejora

El informe de 2024 registra una primera unidad YieldStar 1390 de acceso anticipado. El informe de 2025 registra el primer envío del producto. La secuencia sitúa el desarrollo antes de la alianza anunciada con Mistral en septiembre de 2025. No permite atribuir a Mistral la creación del sistema. [Informe anual IFRS 2024, p. 24](https://ourbrand.asml.com/m/3035813cf1b8ea4f/original/2024-Annual-Report-based-on-IFRS-FINAL.pdf#page=24) · [Informe anual IFRS 2025](https://ourbrand.asml.com/m/6ea363f69344ebd4/original/asml-2025-annual-report-based-on-ifrs.pdf#page=18)

La ficha del 1390 distingue una fuente luminosa de mayor intensidad y cambios en aprendizaje automático y procesamiento de señal. La iluminación contribuye al rendimiento y a la precisión de las mediciones. El procesamiento amplía la medición después del grabado, incluida la inclinación de estructuras en el dispositivo y la dimensión crítica. La dimensión crítica expresa una medida relevante del tamaño de una estructura. Su interpretación depende de qué estructura y capa se estén midiendo. [ASML, YieldStar 1390](https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1390)

{{ include_html("snippets/analisis-de-empresas/europa/asml/avisos.html", anim_shell="on") }}

Estas mejoras pueden interactuar. Una señal de mayor calidad puede facilitar la estimación de propiedades que antes eran difíciles de distinguir. Un método de procesamiento puede aprovechar información presente en la señal. Si se cambia a la vez la iluminación y el algoritmo, observar un resultado mejor permite evaluar la configuración completa. Para estimar la contribución del algoritmo haría falta comparar métodos sobre señales equivalentes, con la misma referencia y los mismos criterios de aceptación.

También importa qué significa precisión. Una estimación repetible puede conservar un sesgo respecto a una referencia independiente. Un promedio de error bajo puede ocultar errores importantes en una familia de estructuras. La evaluación debería separar repetibilidad, sesgo y frecuencia de errores que cambian una decisión. Una medida agregada resulta insuficiente cuando el coste depende de unos pocos lotes desviados que avanzan por error.

En el caso ilustrativo, el ingeniero puede revisar cinco obleas de un lote señalado. Si la señal permite identificar mejor los lotes problemáticos, habrá más revisiones útiles. Si aumenta el número de falsas alarmas, también crecerá el trabajo de revisión. La pregunta económica es cuántos errores costosos evita el sistema y cuánto cuesta conseguirlo bajo las condiciones reales de esa línea.

## Una prueba económica por lotes

Consideremos una prueba hipotética de 100 lotes de 25 obleas cada uno. Son 2.500 obleas en total. Una referencia independiente determina que cinco lotes tienen una desviación relevante. El método de partida señala ocho lotes. Tres tienen una desviación y cinco son falsas alarmas. Dos lotes desviados quedan sin señalar. El método asistido señala doce lotes. Cuatro tienen una desviación, ocho son falsas alarmas y uno queda sin señalar.

{{ include_html("snippets/analisis-de-empresas/europa/asml/lotes.html", anim_shell="on") }}

El ejemplo supone que cada lote señalado requiere revisar cinco obleas a 40 euros por oblea. El coste de revisión es de 200 euros por lote señalado. Una falsa alarma añade una demora valorada en 300 euros por lote. Una desviación que pasa a la fase siguiente cuesta 4.000 euros por lote. Estas cantidades son supuestos de cálculo. No son precios de ASML, datos de un cliente ni estimaciones del coste medio de fabricar chips.

| Concepto | Método de partida | Método asistido |
|---|---:|---:|
| Lotes señalados | 8 | 12 |
| Desviaciones detectadas | 3 | 4 |
| Falsas alarmas | 5 | 8 |
| Desviaciones sin señalar | 2 | 1 |
| Revisión de obleas | 1.600 € | 2.400 € |
| Demora por falsas alarmas | 1.500 € | 2.400 € |
| Coste de desviaciones que avanzan | 8.000 € | 4.000 € |
| Coste incremental del sistema | 0 € | 700 € |
| **Coste total** | **11.100 €** | **9.500 €** |

El método asistido evita que un lote adicional desviado avance. Esa diferencia vale 4.000 euros en el ejemplo. Revisar cuatro lotes adicionales cuesta 800 euros. Las tres falsas alarmas adicionales generan 900 euros de demora. El coste incremental del sistema es de 700 euros. El saldo favorable es de 1.600 euros por cada conjunto de 100 lotes bajo estos supuestos.

Antes de añadir el coste incremental, el método asistido cuesta 8.800 euros. El umbral de empate es de 2.300 euros, la diferencia respecto a los 11.100 euros del método inicial. Si el coste incremental completo supera ese umbral, la intervención deja de ahorrar en este conjunto. El umbral cambia con la frecuencia de desviaciones, el coste de revisión y las consecuencias de dejar avanzar un lote. Un caso en que el daño posterior sea menor puede justificar una política de revisión distinta.

{{ include_html("snippets/analisis-de-empresas/europa/asml/coste.html", anim_shell="on") }}

El coste incremental debe incluir cómputo, integración, mantenimiento y el tiempo adicional de ingeniería que corresponda al periodo evaluado. El cálculo supone que la revisión detecta y resuelve correctamente las desviaciones señaladas y que los costes de demora y escape no se solapan con el de revisar. Si una revisión también puede equivocarse, hay que incorporar esos errores y sus consecuencias. Si la demora ocupa capacidad crítica, conviene valorar su efecto en el calendario real de producción.

La comparación ofrece una hipótesis refutable. En estos cien lotes, la sensibilidad pasa de tres de cinco a cuatro de cinco y las falsas alarmas pasan de cinco de 95 lotes sin desviación a ocho de 95. Esos denominadores permiten interpretar el cambio. Una mejora de sensibilidad con solo cinco casos positivos tiene mucha incertidumbre. No basta para recomendar el despliegue. Habría que acumular más lotes, observar diferentes capas y estimar la variación de los resultados.

## Qué habría que medir en una fábrica

Una prueba útil empieza fijando la decisión y el método de referencia. El equipo debe definir qué desviación cuenta como relevante, cómo se determina y cuándo se considera que un lote ha avanzado. La referencia puede requerir mediciones adicionales y revisión experta. Su coste forma parte del experimento. Si se utiliza la salida del propio sistema como verdad, la prueba corre el riesgo de confirmar sus errores.

Conviene comparar ambos métodos sobre lotes equivalentes y mantener registro de capa, receta, equipo y periodo. Una evaluación en paralelo puede registrar qué habría señalado cada método mientras la decisión operativa sigue bajo el procedimiento autorizado. Los casos discrepantes requieren revisión independiente. También hay que revisar una muestra de los casos que ninguno señala, porque ahí pueden esconderse desviaciones que ambos métodos omiten.

El resultado debe mostrar recuentos de verdaderos positivos, falsas alarmas y desviaciones omitidas, junto con el total evaluado. Una muestra elegida solo entre lotes señalados no permite estimar los escapes del sistema. Si la referencia se aplica mediante muestreo, el análisis debe explicar cómo se seleccionaron los casos y cómo se estima el total. La incertidumbre tiene especial importancia cuando los defectos relevantes son poco frecuentes.

La evaluación técnica debería medir el error frente a la referencia y el tiempo hasta disponer de una decisión. El tiempo de inferencia aislado deja fuera la adquisición de señal, las repeticiones y la revisión humana. Para el análisis económico interesa también la capacidad de metrología que consumen las alertas. Una pequeña subida de falsas alarmas puede saturar un recurso compartido durante un periodo de alta carga.

La comparación debe conservar las condiciones de iluminación cuando pretenda aislar el algoritmo. Si interesa evaluar el nuevo equipo completo, la comparación con el anterior puede incluir el cambio de fuente luminosa y sus efectos. Son dos preguntas legítimas con diseños distintos. Una decisión de compra puede requerir la segunda, mientras que una decisión de ampliar el modelo a otra plataforma exige comprender qué parte de la mejora depende de la señal.

Un resultado que desaparece al separar las capas o al incluir el tiempo de revisión debilita la hipótesis económica. También la debilita una mejora que se concentra en condiciones poco representativas de la producción. La prueba debería fijar de antemano qué tolerancias y qué costes son aceptables, y conservar una vía para devolver casos ambiguos al procedimiento habitual.

La unidad de lote también obliga a distinguir volumen de exposición. Cien lotes de una sola receta pueden representar muchas obleas y aun así contener pocos casos independientes de desviación. Un cambio de equipo o una condición común puede afectar a varios lotes a la vez. Conviene conservar esa agrupación al estimar la incertidumbre y ampliar la prueba a periodos distintos. Una tasa calculada sobre todas las obleas puede parecer muy estable mientras la decisión que genera el coste sigue dependiendo de unos pocos lotes.

Para valorar la capacidad liberada hay que mirar la cola de trabajo. Una revisión adicional puede completarse durante un turno tranquilo y retrasar otras decisiones durante un pico de carga. El coste de demora utilizado en el ejemplo es constante por sencillez. En una planta real se estimaría con los tiempos de espera y el efecto sobre los pasos posteriores. La comparación debería mostrar cuánto cambia el saldo cuando aumenta esa demora y cuando disminuye el coste de un escape.

## La alianza con Mistral y el trabajo de ingeniería

ASML y Mistral anunciaron en septiembre de 2025 una asociación estratégica. ASML lideró la Serie C con una inversión de 1.300 millones de euros. El anuncio situó la participación aproximadamente en el 11 % sobre una base totalmente diluida. El informe de 2025 registró un 11,1 % al cierre. La alianza contempla explorar aplicaciones de modelos en la cartera de productos, investigación y operaciones internas. [Acuerdo estratégico](https://www.investor.asml.com/news-releases/news-release-details/asml-mistral-ai-enter-strategic-partnership) · [Informe anual IFRS 2025](https://ourbrand.asml.com/m/6ea363f69344ebd4/original/asml-2025-annual-report-based-on-ifrs.pdf)

{{ include_html("snippets/analisis-de-empresas/europa/asml/inversion.html", anim_shell="on") }}

La inversión y los resultados operativos pertenecen a cuentas distintas. El importe invertido no equivale al presupuesto anual de una herramienta ni al ahorro generado. La participación financiera puede tener valor aunque un proyecto interno no llegue a desplegarse. Para justificar un flujo concreto habría que conocer su alcance, el coste de adaptación, las restricciones sobre los datos y el trabajo humano que permanece después de introducir el modelo.

En junio de 2026 ASML describió un piloto en el que Mistral diagnosticó ciertos errores de subsistemas más de un 70 % más rápido, con precisión comparable a la de ingenieros. La empresa también informó de más de 12.000 diseños explorados y de una validación temprana con un cliente de una capacidad generativa en enero de 2026. Son resultados de actividades diferentes. Explorar un diseño no implica aprobarlo, y una validación temprana no demuestra adopción general. [ASML, máquinas detrás de las máquinas](https://www.asml.com/en/company/stories/2026/machines-behind-machines)

El dato de diagnóstico merece seguimiento porque apunta a un trabajo delimitado. Falta conocer el número de casos, su selección, la distribución de tiempos y el criterio de precisión. El porcentaje publicado tampoco identifica el coste completo por incidencia resuelta. Para medir ese coste, el equipo debería seguir el tiempo desde la apertura hasta la resolución validada, incluir las comprobaciones y registrar si la incidencia reaparece.

Una comparación con casos históricos puede servir para seleccionar un método prometedor. Una prueba posterior con incidencias nuevas permite observar cambios de contexto y la carga de revisión. Los ingenieros podrían recibir una recomendación y mantener la responsabilidad de verificarla. El efecto económico depende de cuántas recomendaciones resulten útiles, cuántas requieran corrección y cuánto tiempo consuma comprobarlas. ASML no publica en esa pieza todos los datos necesarios para calcular ese saldo.

## Qué muestran las cuentas del parque instalado

En el segundo trimestre de 2026 ASML registró 9.326 millones de euros de ventas netas y 2.762 millones de gestión de base instalada. En el tercero registró 11.662 y 3.289 millones, respectivamente. ASML define la segunda rúbrica como ventas netas de servicios y opciones de campo. Su peso pasó del 29,6 % al 28,2 % según nuestro cálculo. El importe creció aunque su proporción disminuyó porque las ventas totales aumentaron más deprisa. [Resultados T2 2026](https://investor.asml.com/news-releases/news-release-details/q2-2026-financial-results) · [Resultados T3 2026](https://www.investor.asml.com/news-releases/news-release-details/asml-reports-eu11.7-billion-total-net-sales-and-eu5.0-billion-net-income-q3-2026)

La dirección atribuyó a una demanda de mejoras de productividad superior a la prevista el mejor comportamiento de la base instalada en el tercer trimestre. Esa observación indica que los clientes pagan por servicios y opciones para equipos existentes. La rúbrica incluye actividades diversas y no identifica ingresos de aprendizaje automático. Para evaluar una función concreta harían falta su precio, su penetración entre equipos compatibles y el coste de prestar soporte.

El margen bruto del grupo pasó del 54,0 % al 57,5 % entre ambos trimestres. Las ventas de sistemas nuevos fueron 86 y 113 unidades, mientras las de usados fueron cinco y ocho. La mezcla de productos, el calendario y otros factores pueden afectar al margen. Los datos no permiten atribuir el cambio al aprendizaje automático. Tampoco permiten calcular cuántos clientes utilizaron YieldStar 1390 o una función desarrollada con Mistral. [Resultados T2](https://investor.asml.com/news-releases/news-release-details/q2-2026-financial-results) · [Resultados T3](https://www.investor.asml.com/news-releases/news-release-details/asml-reports-eu11.7-billion-total-net-sales-and-eu5.0-billion-net-income-q3-2026)

{{ include_html("snippets/analisis-de-empresas/europa/asml/parque.html", anim_shell="on") }}

En octubre, ASML situó su previsión de ventas anuales de 2026 entre 44.000 y 45.000 millones de euros. Es una previsión de la dirección, sujeta al cierre del ejercicio. La demanda de capacidad para fabricar chips utilizados en IA puede impulsar ventas de equipos aunque un algoritmo interno aporte poco al rendimiento. Esta vía comercial debe seguirse por separado de las mejoras de metrología y de los ahorros de ingeniería.

## Qué hipótesis merece una prueba de ingeniería

ASML y Mistral AI anunciaron una alianza para explorar modelos en productos, investigación y operaciones, junto con una inversión de 1.300 millones de euros. El [comunicado de la asociación](https://www.investor.asml.com/news-releases/news-release-details/asml-mistral-ai-enter-strategic-partnership) documenta el compromiso y las áreas de exploración, pero no una mejora productiva atribuible al modelo. Para un equipo de ingeniería, la decisión útil es qué tarea puede pasar de una prueba acotada a un uso repetido.

{{ include_html("snippets/analisis-de-empresas/europa/asml/umbral-operativo.html", anim_shell="on") }}

Un asistente puede resumir registros, proponer hipótesis o ayudar a localizar un fallo. Estas tareas tienen costes de error distintos. Una señal para priorizar es cuántas investigaciones elegibles producen una hipótesis aceptada por un ingeniero, con la misma regla de aceptación y una línea base sin asistencia. El denominador debe contar investigaciones cerradas, no consultas al modelo: varias consultas pueden pertenecer a un incidente.

El gráfico muestra una tasa hipotética de aceptación en 100 investigaciones elegibles. Con 20 %, se aceptan 20 hipótesis. Con 40 %, 40. Con 60 %, 60. No describe un piloto de ASML. Separa disponibilidad del sistema de utilidad técnica y ofrece una regla: continuar la prueba si ayuda a cerrar más investigaciones sin elevar revisión, retrabajo ni tiempo total.

La comparación requiere tareas de dificultad similar y registros del tiempo desde apertura hasta cierre, horas de ingeniería, propuestas descartadas y errores que superaron la revisión. Si el grupo asistido recibe casos más sencillos, la tasa bruta engaña. Conviene estratificar por tipo de fallo y comparar con el proceso habitual durante ventanas equivalentes. El ingeniero conserva autoridad para aceptar una hipótesis y ordenar una intervención.

Un falso positivo puede dirigir el diagnóstico hacia un subsistema sano. Una omisión puede prolongar la parada o repetir una reparación. Aceptación no significa causa raíz confirmada. La confirmación exige una prueba de máquina, historial de servicio o resolución reproducible. Una decisión de escalado también necesita costes de cómputo, integración, seguridad de datos y soporte. ASML no publica denominadores ni productividad del piloto en ese comunicado. Una evaluación con tasa de cierre, tiempo y coste por investigación podría cambiar la tesis. El importe invertido y el alcance anunciado no la resuelven.

## La señal útil está en la corrección del proceso

La oferta técnica de ASML ayuda a precisar dónde podría aparecer valor incremental del aprendizaje automático. El software integrado gobierna y calibra las máquinas, y los modelos de aprendizaje automático pueden acelerar simulación y proceso de fabricación. [La explicación de software de ASML](https://www.asml.com/en/technology/software) describe también el uso de datos de alto volumen para mejorar control de proceso. Es una capacidad de ingeniería, no una métrica de rentabilidad atribuible al acuerdo con Mistral.

La cadena metrológica ofrece una medida observable. [La descripción de medición de precisión](https://www.asml.com/en/technology/lithography-principles/measuring-accuracy) explica que YieldStar mide overlay, devuelve datos al sistema de litografía y permite correcciones en tiempo real. ASML indica hasta 31 terabytes por semana generados por sensores en una máquina. Ese volumen convierte la calidad y selección de datos en parte del problema, porque correlaciones espurias pueden llevar a corregir el parámetro equivocado. La alternativa de metrología fuera de línea también existe, aunque puede tardar más y ofrecer menor frecuencia de ajuste.

El contexto de producto añade un límite de atribución. [EUV](https://www.asml.com/en/products/euv-lithography-systems) imprime capas avanzadas y [DUV](https://www.asml.com/en/products/duv-lithography-systems) sigue cubriendo muchas otras capas y nodos. [La cartera completa](https://www.asml.com/en/products) integra modelado computacional, metrología óptica e inspección electrónica. Una mejora observada en una receta no puede trasladarse sin prueba a todas las tecnologías, clientes o etapas. [La descripción de ingeniería de software](https://www.asml.com/en/careers/technical-fields/computer-science-jobs-software-engineering) confirma que el trabajo abarca calibración, monitorización y aprendizaje automático, pero no publica una tasa de fallos evitados para el piloto mencionado en el artículo.

La decisión razonable es evaluar una tarea concreta contra su línea base actual. Para YieldStar interesan lotes medidos, tiempo hasta receta, correcciones aceptadas, falsas alarmas, defectos escapados y coste por oblea. Para asistencia de servicio interesa tiempo de diagnóstico y resolución confirmada, incluyendo revisión del ingeniero. Un resultado técnico más rápido no necesariamente reduce coste si exige más cómputo, integración y validación. La tesis se reforzaría con mejoras repetidas bajo recetas comparables y salvaguardas de calidad. Se debilitaría si el efecto desaparece al incluir revisiones humanas o si el proceso convencional obtiene el mismo control. Los materiales consultados describen capacidades de producto y mecanismos, no la economía desglosada del piloto de Mistral.

## Qué comprobar hasta 2028

Nuestra hipótesis es que una parte del valor aparecerá cuando ASML y sus clientes puedan vincular una función a una decisión repetida. En metrología, la señal sería una reducción del coste por lote evaluado con tolerancias comparables y una tasa de escapes aceptable. En ingeniería, sería una reducción del tiempo y coste por incidencia validada, manteniendo el nivel de calidad. En ambos casos interesa saber cuánto trabajo humano y qué infraestructura requiere sostener el resultado.

Una mejora de precisión documentada en distintas recetas fortalecería el caso técnico. Un servicio con precio y adopción identificables ayudaría a evaluar la captura comercial. Para atribuir una parte a Mistral haría falta evidencia sobre su intervención concreta. Si el resultado desaparece al incluir revisiones, si depende de condiciones de laboratorio o si una generación posterior del instrumento ofrece el mismo rendimiento con otro método, la hipótesis perdería fuerza.

Los próximos datos útiles son modestos y específicos. Número de lotes evaluados, desviaciones confirmadas, falsas alarmas, escapes, tiempo total de resolución y coste de operación. Para la parte financiera, ventas de servicios desglosadas cuando sea posible y costes de despliegue por flujo. Hasta disponer de esas medidas, la evidencia permite reconocer capacidades de producto y pilotos prometedores. La magnitud del beneficio económico atribuible al aprendizaje automático sigue abierta.

[Ver todos los análisis](../index.md)
