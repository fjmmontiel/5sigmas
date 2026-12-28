---
title: 'ArcelorMittal: medir el acero a tiempo para decidir en planta'
description: La trazabilidad y la geometría de palanquillas en Gijón y los límites económicos de extender la optimización industrial.
date: 2026-12-03
date_modified: '2026-12-27'
lang: es
seo_title: "ArcelorMittal: medir el acero a tiempo para decidir en planta"
video_date: 2026-12-21
video: 07_arcelormittal-video.mp4
video_poster: 07_arcelormittal-video.jpg
video_title: 'ArcelorMittal: medir el acero a tiempo para decidir en planta'
video_summary: La trazabilidad y la geometría de palanquillas en Gijón y los límites económicos de extender la optimización industrial.
video_duration: PT131.133333S
video_captions: 07_arcelormittal-video-visual-text.vtt
video_transcript: 07_arcelormittal-video-transcript.html
video_chapters:
- name: "La huella de una palanquilla"
  start: 0
  end: 10.5
- name: "La medición que recibe el operario"
  start: 10.5
  end: 21.533333
- name: "La prueba de 144 piezas"
  start: 21.533333
  end: 32.2
- name: "Un error consume cinco sextos del ahorro"
  start: 32.2
  end: 43.2
- name: "Antes de los rodillos"
  start: 43.2
  end: 54.233333
- name: "La inversión en el horno eléctrico"
  start: 54.233333
  end: 65.266667
- name: "Siete días hasta la expedición"
  start: 65.266667
  end: 76.266667
- name: "Las primeras entregas"
  start: 76.266667
  end: 87.266667
- name: "Las entregas de productos largos"
  start: 87.266667
  end: 98.266667
- name: "El EBITDA en Europa"
  start: 98.266667
  end: 109.3
- name: "Otra aplicación en las acerías"
  start: 109.3
  end: 120.3
- name: "¿Qué cambió en el turno?"
  start: 120.3
  end: 131.133333
---

# ArcelorMittal: medir el acero a tiempo para decidir en planta

{{ include_html("snippets/analisis-de-empresas/arcelormittal/laboratorio.html", anim_shell="on") }}

**07 · IBEX 35 e inteligencia artificial · Corte de evidencia: 21 de diciembre de 2026**

Una palanquilla sale de la colada y se prepara para pasar al laminado. El equipo necesita saber qué pieza es y si su sección tiene la geometría prevista. Si la medida llega tarde, una desviación puede descubrirse después de consumir tiempo y recursos en la línea. Si la identidad es incorrecta, incluso una medida precisa puede llevar a una decisión sobre el bloque equivocado. El responsable de producción necesita relacionar la lectura con la pieza antes de decidir cómo continuar.

La situación es ilustrativa. En Gijón, ArcelorMittal ha descrito cómo ATRACKSYST incorpora medidas geométricas al sistema de control de procesos y cómo un dispositivo portátil recupera la identidad de piezas en el parque de almacenamiento. Son funciones distintas. La primera lleva varios meses en producción según la compañía. La segunda alcanzó un 96 % de identificación correcta en una muestra de 144 palanquillas durante su validación industrial. [A5][A5], [A6][A6]

**Interpretación propia.** La oportunidad económica está en intervenir sobre la pieza correcta cuando todavía hay margen para actuar. La evidencia pública permite seguir el dato hasta el control de laminación y conocer una validación de reidentificación. Falta medir cuántas decisiones cambiaron, quién las tomó y qué coste se evitó. Una lectura más rápida puede ayudar al operario, pero el retorno depende de la intervención efectiva y de los errores que introduzca el nuevo proceso.

La tesis favorable es que unir identidad, geometría y decisión reduzca revisiones y reprocesos sin aumentar los emparejamientos erróneos. Otra explicación es que buena parte del beneficio proceda de mejorar la captura y la trazabilidad existentes, con una contribución adicional del modelo todavía abierta. La comparación debe conservar las condiciones de planta y medir el recorrido completo. [A4][A4], [A5][A5], [A6][A6]

## La huella precede al modelo

**Declaración de la empresa.** El centro global de I+D de Asturias se inauguró en 2008. La memoria española de 2017 describe líneas de digitalización mediante sensores avanzados, mantenimiento predictivo, calidad y optimización de procesos. La financiación del CDTI incluía préstamos y ayudas no reembolsables, estas últimas parcialmente procedentes del FEDER. La memoria acredita una capacidad de investigación y un marco de financiación. Cada proyecto requiere evidencia propia de instalación y uso. [A1]

<figure>
  <img src="/assets/images/arcelormittal/gijon.jpg" width="1440" height="720" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Panorámica de los altos hornos de Gijón en 2014">
  <figcaption><strong>Factoría de Gijón.</strong> Los altos hornos de esta vista de 2014 corresponden a una fase previa de la fabricación. No se ven el equipo portátil ni el horno eléctrico de 2026.<br><small><a href="https://commons.wikimedia.org/wiki/File:Altos_hornos_Gij%C3%B3n_panorama.jpg">Borvan53 · Wikimedia Commons</a> · 2014-12-18 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

En la memoria de 2012 aparece Billetrack, desarrollado en el centro de I+D de Avilés para mejorar el seguimiento entre la acería y el Tren de Alambrón de Gijón. El oxicorte deja una marca en la superficie. El diseño fotografiaba esa marca, le asignaba un identificador y buscaba una imagen equivalente cuando la palanquilla llegaba al tren. La memoria recogía primeras pruebas con cámaras convencionales y un plan de trabajo para instalar la solución en plantas argentinas de Acindar. [A2]

**Interpretación propia.** Una marca física puede servir como vínculo entre dos registros separados. Para que el vínculo sea útil, la captura debe ser suficientemente clara y el sistema debe distinguir piezas parecidas. Si la superficie cambia durante el trayecto, el identificador original puede seguir existiendo en la base de datos aunque la fotografía ya no permita recuperarlo. La consecuencia operativa es una pieza cuyo historial necesita revisión antes de continuar.

El documento de 2012 no publica una tasa de acierto ni confirma que el plan argentino se ejecutara. La conexión con ATRACKSYST es el problema físico de identificación. La continuidad del código, de los modelos o de la infraestructura entre ambos proyectos queda por demostrar. [A2][A2], [A4][A4]

Otro estudio de 2012 muestra una forma diferente de llevar datos a una decisión de planta. Molleda y colaboradores describieron un sistema de apoyo para evaluar soldaduras de bandas instalado en dos líneas de galvanizado y una de hojalata. Combinaba variables mecánicas y eléctricas con datos históricos de soldaduras comparables. Los técnicos conservaban la decisión final. Los resultados experimentales publicados se referían a dos años de uso en una línea de galvanizado. [A3]

Es un proceso de productos planos, con sus propias restricciones y errores. Sirve para distinguir la medición de la decisión y para reconocer una trayectoria de trabajo en planta anterior a los modelos actuales. Sus resultados no cuantifican la identificación de palanquillas en Gijón.

## Qué llega al control de laminación

**Declaración de la empresa.** El anuncio inicial de ATRACKSYST, respaldado por el PERTE de descarbonización industrial, describía cuatro líneas. La identificación móvil debía superar las limitaciones de puntos fijos con iluminación controlada. Otra línea abordaba material procedente de otras plantas. La medición automática de rombicidad debía sustituir una comprobación manual y el seguimiento integral buscaba conservar la trazabilidad desde el origen. Eran objetivos de desarrollo en aquella fecha. [A4]

En abril de 2026 la empresa describió la validación del análisis geométrico de palanquillas. La rombicidad caracteriza cuánto se aparta de la forma cuadrada prevista la sección de la pieza. El sistema también detecta la forma de barril, relacionada con la presión ferrostática durante la solidificación. El componente se integró en producción y asoció automáticamente las medidas con identificadores únicos de la base de trazabilidad. Los datos se incorporaban a mensajes enviados al control de procesos en etapas posteriores, incluido el laminado. [A5]

{{ include_html("snippets/analisis-de-empresas/arcelormittal/avisos.html", anim_shell="on") }}

En las campañas de validación, la compañía indicó que el personal pudo identificar desviaciones asociadas a condiciones inestables y tomar decisiones correctivas. En junio comunicó varios meses de operación de la medición geométrica en producción. Participaron los equipos de Producción, IT e I+D. Las fuentes permiten identificar al personal de planta como usuario de la información. No detallan qué umbral provoca una parada ni acreditan una orden automática de rechazo o liberación de cada pieza. [A5][A5], [A6][A6]

**Interpretación propia.** Para el responsable del turno, el dato puede cambiar qué se revisa y cuándo. Si aparecen varias desviaciones asociadas a una condición de proceso, podría solicitar una comprobación antes de que más material avance. Esa intervención es una posibilidad ilustrativa. La nota corporativa confirma que hubo decisiones correctivas durante la validación, sin publicar la secuencia completa de cada caso ni el número de toneladas afectadas.

Una evaluación útil conservaría el identificador, la medida, el límite aplicable, la hora en que el operario recibió la información y la acción registrada. También comprobaría qué ocurrió después. Si el mismo material habría sido detectado a tiempo por el procedimiento anterior, la nueva lectura puede facilitar el trabajo sin evitar necesariamente un rechazo. Si permite corregir una condición antes de producir más piezas defectuosas, el beneficio podría ser mayor. Esas dos situaciones requieren registros distintos.

## Recuperar una identidad en el parque

**Declaración de la empresa.** La comunicación del 9 de junio describe un dispositivo portátil validado en las instalaciones de Gijón. Permite buscar la identidad directamente en el parque de almacenamiento. En una muestra aleatoria de 144 palanquillas, la compañía comunicó un 96 % de identificaciones correctas. Las campañas incluyeron condiciones como descascarillado, oxidación superficial y marcas ausentes o defectuosas, además de casos con información incorrecta asociada al sello. [A6]

{{ include_html("snippets/analisis-de-empresas/arcelormittal/huellas.html", anim_shell="on") }}

El porcentaje corresponde a la muestra de validación. La nota no publica el número exacto de aciertos, la regla de redondeo, una matriz de errores ni resultados separados por condición superficial. Tampoco ofrece el volumen diario procesado con el dispositivo o la cobertura de todo el parque. La validación en condiciones reales aporta evidencia de viabilidad. Para estimar la fiabilidad cotidiana haría falta conocer la distribución de las piezas y las circunstancias en que el sistema no encuentra una identidad.

En abril, ArcelorMittal describió EfficientNet para predecir la orientación de las palanquillas antes del procesamiento de imágenes. La segmentación filtra zonas irrelevantes y el equipo amplió el conjunto de entrenamiento con imágenes recientes de Gijón. Estas funciones pertenecen al trabajo de visión para trazabilidad. La descripción no identifica EfficientNet como el método que calcula la geometría ni permite atribuirle por sí solo el 96 % de la validación portátil. [A5][A5], [A6][A6]

**Interpretación propia.** Hay tres resultados que un registro operativo debería distinguir. Una pieza correctamente identificada puede continuar con su historial. Una pieza sin identificación puede requerir una revisión manual. Una asociación equivocada puede trasladar un historial incorrecto a las etapas siguientes. Las consecuencias dependen del grado de acero, de las verificaciones posteriores y de si el error se detecta antes de laminar. El coste de cada resultado puede diferir mucho.

La nota de junio menciona reducción de incidencias, reprocesos y desperdicios, además de una valoración positiva de los usuarios del Tren de Alambrón. No publica el tamaño de la encuesta ni una comparación de toneladas perdidas antes y después. Tampoco distingue cuántos fallos de la muestra fueron abstenciones y cuántos asociaciones equivocadas. La decisión de extender el dispositivo necesitaría esas diferencias junto con el tiempo que consume la revisión manual. [A6]

{{ include_html("snippets/analisis-de-empresas/arcelormittal/palanquillas.html", anim_shell="on") }}

## El horno cambia el contexto de la comparación

**Hecho documentado.** En los resultados publicados el 5 de noviembre, el segmento Europa registró 548 millones de dólares de EBITDA en el tercer trimestre de 2026, frente a 697 millones en el segundo y 513 millones en el tercero de 2025. Los envíos de productos largos fueron de 1,716 millones de toneladas, frente a 2,002 millones en el trimestre anterior. La empresa atribuyó la caída trimestral del EBITDA principalmente a menores envíos de largos y a un desfase temporal entre costes de insumos y precios de venta. [A9]

El segmento reúne operaciones europeas de productos planos y largos. Su EBITDA no mide el resultado de Gijón ni el ahorro de ATRACKSYST. El EBITDA del grupo, 2.023 millones de dólares en el tercer trimestre, tiene un perímetro diferente. Las variaciones de precios, volúmenes y energía pueden dominar el resultado incluso cuando un proceso local mejora.

{{ include_html("snippets/analisis-de-empresas/arcelormittal/horno.html", anim_shell="on") }}

La información de noviembre preveía la puesta en marcha del horno eléctrico de Gijón en el cuarto trimestre y una rampa posterior. El 10 de diciembre la compañía anunció que había obtenido la primera colada. El 18 comunicó que la primera se produjo el día 9 y que el Tren de Alambrón laminó por primera vez acero de la nueva ruta el día 11. Las expediciones comenzaron el 16. Las tres primeras coladas dieron lugar a 307 toneladas de alambrón en 123 rollos destinados a seis clientes españoles. [A10][A10], [A11][A11]

La capacidad anunciada de la instalación es de 1,1 millones de toneladas anuales para abastecer los trenes de carril y alambrón. Las primeras entregas acreditan un inicio comercial declarado, con controles de calidad superados según la empresa. La curva de producción y la homologación de productos continuaban durante los meses siguientes. La capacidad nominal no representa el volumen producido en diciembre ni la utilización estabilizada. [A10][A10], [A11][A11]

El informe financiero de 2024 situaba la inversión del horno en 213 millones de euros y preveía la primera colada en el primer trimestre de 2026. La fecha real comunicada en diciembre permite ver por qué una previsión de inversión y un hito de operación necesitan seguimiento separado. Los 213 millones corresponden al proyecto industrial físico. No son un presupuesto de IA ni el coste de ATRACKSYST. [A12]

{{ include_html("snippets/analisis-de-empresas/arcelormittal/capital-publicado.html", anim_shell="on") }}

**Interpretación propia.** La nueva ruta puede modificar la mezcla de material, el consumo energético y las condiciones de operación. Para medir el efecto de la trazabilidad habría que separar el periodo de arranque del funcionamiento estable y comparar piezas bajo condiciones equivalentes. Las reducciones de emisiones anunciadas para el horno dependen de la ruta y de su desarrollo previsto. La empresa señala una reducción superior al 80 % para los productos frente al proceso anterior al completar la curva y superior al 35 % para la huella del conjunto de Asturias. La disponibilidad de electricidad renovable condiciona la operación descrita. Esas cifras no miden el impacto ambiental del algoritmo. [A10][A10], [A11][A11]

## Programar una acería exige elegir entre planes

**Declaración de la empresa.** ESMERALDA aborda otra decisión. Los planificadores deben ordenar la producción de una acería considerando equipos, materiales, fechas y restricciones de la colada. La solución combina simulación y búsqueda evolutiva para generar opciones que ponderan de forma distinta coste, servicio y mezcla de productos. El planificador elige la alternativa que mejor responde a las prioridades de la planta. [A8]

El caso corporativo del 26 de noviembre sitúa el piloto en Fos-sur-Mer, los despliegues en Asturias y Polonia y las pruebas finales en Pecém. La fuente no identifica la acería concreta de Asturias. La empresa informa de beneficios de varios millones en sus despliegues, menos planchones sin asignar y menos retrasos. No publica moneda, periodo, base de comparación, coste completo o reparto por planta. También menciona una solicitud internacional de patente. Una solicitud publicada requiere verificar su expediente antes de afirmar el alcance de una concesión. [A8]

**Interpretación propia.** Elegir un plan plantea una tensión práctica. Agrupar materiales compatibles puede reducir cambios de operación, mientras atender un pedido urgente puede exigir alterar la secuencia. La mejor opción depende de las restricciones que la planta pueda cumplir y de la prioridad que asigne el responsable. Si cambia la disponibilidad de un equipo, el plan puede dejar de ser viable y necesitar una nueva evaluación.

La propuesta de un sistema de planificación debe evaluarse junto con su ejecución. Un plan previsto puede parecer mejor porque presupone una disponibilidad que no se cumple. También puede obtener un resultado favorable porque el planificador introduce una corrección. Para distinguir los efectos habría que guardar las opciones ofrecidas, la elección humana, las restricciones vigentes y la secuencia realmente ejecutada.

El antecedente de optimización inspirada en colonias de hormigas muestra una línea de investigación de más de dos décadas. El caso describe el paso a métodos propios que reflejan reglas y equipos de cada planta. La continuidad de conocimiento puede ser valiosa al adaptar el sistema a otro entorno. Los «millones» comunicados carecen de una definición suficiente para calcular retorno de inversión o compararlos con el EBITDA del segmento Europa. [A8]

## Qué añade la infraestructura externa

**Objetivo anunciado.** El 22 de junio ArcelorMittal anunció una colaboración con AWS para llevar capacidades de nube, IA y procesamiento próximo a la planta a parte de sus sistemas operativos y de información. Entre los usos previstos figuran mantenimiento predictivo, visión para calidad, optimización de procesos y gemelos digitales. AWS participaría en la formación de personal. Amazon firmó además un acuerdo marco plurianual para suministrarse de acero estructural en Europa y Reino Unido. [A7]

El comunicado presenta una agenda tecnológica y comercial. No identifica cuántas plantas tienen servicios activos, qué cargas se han migrado ni cuánto cuesta operarlas. Tampoco vincula AWS con los resultados de ATRACKSYST publicados en abril y junio. El acuerdo de suministro a Amazon tiene un objeto comercial propio. El valor de vender acero a un cliente y el valor de desplegar tecnología en una acería necesitan cuentas separadas.

**Interpretación propia.** Una plataforma común puede facilitar que los equipos compartan herramientas y procedimientos. Cada planta conserva diferencias de sensores, tiempos, materiales y reglas. Llevar un modelo a otra instalación exige comprobar que sus datos representan el proceso local y que una recomendación llega a tiempo. Si la conectividad falla, el equipo debe saber qué información sigue disponible y cómo continuar con un procedimiento válido.

El coste de extender la tecnología incluye integración con sistemas de planta, equipos de captura, calibración y mantenimiento. También puede incluir cómputo, formación y revisión humana. Para decidir entre ejecutar una función localmente o utilizar servicios externos habría que comparar latencia, continuidad operativa y coste total para el volumen esperado. Los términos económicos del acuerdo no se publican en las fuentes revisadas. [A7]

## Cómo comprobar el valor en el turno

**Prueba propuesta.** Seleccionaría un conjunto de palanquillas elegibles antes del laminado. Compararía el procedimiento anterior, una captura fija mejorada y la reidentificación portátil bajo condiciones comparables. Registraría grado de acero, estado superficial, origen, turno y momento de la lectura. Si no fuera posible asignar métodos al azar, documentaría cómo se eligieron las piezas y limitaría las conclusiones causales.

La unidad principal sería cada pieza elegible, incluidas las que no se pudieron identificar. El registro distinguiría identificación correcta, asociación incorrecta y abstención. Una verificación independiente de la identidad permitiría evaluar las respuestas. Para cada error anotaría si se detectó antes de laminar, el tiempo de revisión y las toneladas afectadas. Una tasa alta de acierto puede ocultar un pequeño número de asociaciones costosas.

Para la geometría, seguiría las desviaciones desde la medición hasta la decisión del responsable y el resultado del material. Compararía el tiempo de detección y las toneladas reprocesadas o descartadas por tonelada elegible. Separaría intervenciones humanas, alertas y acciones automáticas confirmadas. Si la medida detecta una desviación pero llega después de que se haya tomado la decisión, su valor operativo será distinto.

**Ejemplo hipotético.** En 1.000 piezas comparables, supongamos que el método fijo requiere 60 revisiones manuales y produce dos asociaciones incorrectas. El portátil requiere 30 revisiones y produce tres asociaciones incorrectas. Si cada revisión cuesta 20 euros y cada asociación incorrecta cuesta 500 euros, el coste observado sería de 2.200 euros con el método fijo y 2.100 con el portátil. El ahorro bruto de 100 euros dejaría de existir si el equipo portátil añadiera 150 euros de operación durante el mismo periodo. Son cifras inventadas para mostrar el cálculo y no proceden de ArcelorMittal.

{{ include_html("snippets/analisis-de-empresas/arcelormittal/coste.html", anim_shell="on") }}

El ejemplo supone que los costes de error están completos y que las piezas son comparables. En una planta real, una asociación incorrecta puede detectarse antes de afectar al producto o llegar a generar un reproceso mayor. Por eso estimaría costes por tipo de incidente y comprobaría la sensibilidad a sucesos infrecuentes. Incorporaría el coste de compra e integración sobre una vida útil explícita, además del soporte y la calibración. El resultado sería coste completo por pieza correctamente identificada y por tonelada recuperada, con sus respectivos denominadores.

Para ESMERALDA haría una prueba separada. Compararía periodos de demanda y capacidad semejantes, con un registro de planes propuestos y ejecutados. Mediría cumplimiento de entregas por pedido, toneladas sin asignar y coste real por tonelada producida. Añadiría costes de integración y operación. Si la mejora desaparece al ajustar por mezcla de productos o si exige más trabajo de planificación, la hipótesis de valor incremental perdería apoyo.

## La última comprobación antes de laminar una palanquilla

En su [avance de ATRACKSYST](https://spain.arcelormittal.com/noticias/avances-proyecto-atracksyst/), ArcelorMittal describe cómo la medición geométrica de palanquillas se asocia a identificadores únicos y llega al control de procesos antes del laminado. La nota sitúa la lectura dentro de la trazabilidad industrial, aunque no publica cuántas desviaciones cambiaron el plan de producción ni cuánto reproceso se evitó. El siguiente registro útil enlazaría medida, decisión y resultado por pieza.

{{ include_html("snippets/analisis-de-empresas/arcelormittal/umbral-operativo.html", anim_shell="on") }}

En el turno, el identificador permite unir la lectura de rombicidad con la palanquilla correcta y con las condiciones de colada que la precedieron. Una desviación puede llevar a repetir la medición, revisar una condición del proceso o ajustar el tratamiento del material posterior. Cada paso debe quedar fechado y atribuido. Sin esa secuencia, una señal disponible antes del laminado puede confundirse con una corrección ya prevista o con una comprobación que no cambió la salida.

La comparación económica no empieza por el valor promedio de rombicidad. Debe contar piezas elegibles, desviaciones confirmadas, decisiones modificadas y toneladas que finalmente requirieron reproceso o se descartaron. Si se atribuye el ahorro a material recuperado, la referencia debe ser el coste real de reprocesar o sustituir esas toneladas, menos el coste adicional de inspección, intervención y demora. La productividad total de la acería no demuestra por sí sola el aporte del sistema, porque también cambia con la mezcla de pedidos, la estabilidad de la colada y la carga del horno.

La figura es una cuenta hipotética por cada mil palanquillas. En los tres estados mantiene un coste de intervención de 300 euros y varía el coste de reproceso que el turno estima evitable tras una corrección temprana. El saldo ayuda a ver el umbral económico, pero no predice el rendimiento de Gijón ni de otra planta. Los costes y las tasas reales tendrían que proceder de órdenes, partes de calidad y pesajes conciliados con el identificador de cada pieza.

Una evaluación debería incluir también los falsos positivos y las desviaciones que el sistema no detectó. Una falsa alarma puede provocar mediciones duplicadas o alterar la secuencia de producción. Una omisión puede dejar avanzar material con una condición que luego exige selección o reproceso. El denominador debe ser todas las palanquillas elegibles, no solo aquellas que recibieron una alerta. La métrica principal podría ser toneladas de reproceso por mil palanquillas, comparadas entre turnos o líneas equivalentes con y sin uso de la nueva señal.

La tesis se fortalecería si la intervención redujera de forma repetible el reproceso por mil piezas sin elevar el coste total ni trasladarlo a una etapa posterior. Perdería fuerza si las piezas alertadas se corregían igualmente con inspección ordinaria o si la mejora dependía de una campaña excepcional. El identificador hace posible seguir esa cadena. La publicación corporativa todavía no entrega la serie que permitiría calcularla.

## De la huella de corte al rechazo de una bobina

ATRACKSYST identifica piezas mediante huellas de oxicorte, pero el siguiente escalón de valor industrial es conectar identidad, estado y decisión de producción. ArcelorMittal describe una colaboración con AWS para llevar sensores, visión por computador y aprendizaje automático al punto de producción en instalaciones de 14 países. El [anuncio de automatización industrial con AWS](https://corporate.arcelormittal.com/media/news/regulatory-news/arcelormittal-announces-strategic-collaboration-with-aws-to-drive-industrial-automation-and-lower-carbon-construction-globally) presenta una cartera de capacidades, no un resultado ya alcanzado en cada planta. Conviene mantener esa diferencia al comparar con el sistema de trazabilidad de Gijón.

Hay evidencia de dos mecanismos próximos. ArcelorMittal dice que su equipo global de I+D reúne alrededor de 100 especialistas en IA y que su plataforma Sentinel predice fallos de maquinaria con una precisión declarada del 100%. La [descripción de innovación y casos de IA](https://corporate.arcelormittal.com/innovation) incluye además algoritmos para optimizar líneas de producción. Son afirmaciones corporativas sobre capacidades concretas, pero la página no publica población evaluada, periodo ni tasa de falsas alarmas para Sentinel. Esa falta impide traducir la cifra promocional a disponibilidad de planta o ahorro comprobado.

En Resende, Standard Coil ofrece una medición más concreta. Tras inspeccionar más de 43.000 bobinas, la empresa atribuye al sistema 89% de asertividad, 99,70% en su índice de calidad, 30% menos reproceso y 70% menos roturas de stock. El [caso de inspección de bobinas con IA](https://brasil.arcelormittal.com/sala-imprensa/noticias/brasil/arcelormittal-usa-inteligencia-artificial-para-aprimorar-inspecao-de-qualidade-de-bobinas-de-aco-na-unidade-de-resende-rj) es una referencia operativa, aunque corresponde a otra instalación y otro producto. Para Gijón, la prueba decisiva sería enlazar cada identificación con una corrección, un reproceso o una pieza liberada, frente al control anterior. Más sensores o más modelos no garantizan por sí solos menos defectos, y las cifras de Resende no deben trasladarse como si fueran resultados de ATRACKSYST.

## Qué observación cambiaría la conclusión

**Escenario propio — mejora transferible.** Durante los próximos doce meses, otra línea podría reproducir una reducción de revisiones y reprocesos después de adaptar la captura y las reglas locales. Para sostener esa lectura serían necesarios resultados por turno, condiciones de error y coste completo. Una mejora aislada en el piloto de Gijón aportaría evidencia local, mientras la transferencia requeriría su propia comparación.

**Escenario propio — valor concentrado en la instrumentación.** Una captura fija mejorada podría obtener resultados similares a menor coste. Esa observación reduciría el caso económico para ampliar la identificación portátil, aunque la geometría integrada siguiera siendo útil. También podría ocurrir que las piezas difíciles concentren las asociaciones erróneas y requieran revisión humana. La distribución de errores permitiría decidir dónde aplicar cada método.

**Escenario propio — planificación con efecto verificable.** ESMERALDA ganaría apoyo económico si los planes elegidos redujeran costes o retrasos en condiciones comparables después de contabilizar el trabajo de adaptación. La explicación perdería fuerza si los beneficios se debieran principalmente a cambios de demanda o capacidad. Los resultados financieros europeos servirían como contexto y exigirían un análisis de perímetro antes de relacionarlos con el sistema.

**Conclusión · interpretación propia.** ArcelorMittal dispone de una cadena de evidencia concreta en Gijón. La geometría llega al control de procesos y el dispositivo portátil ha superado una validación con una muestra identificada. La planificación de acerías aporta otra aplicación, con decisiones y costes propios. La siguiente prueba valiosa uniría la medida, la intervención y el resultado por pieza y por tonelada. Solo entonces podría estimarse cuánto valor añade el software a la captura, la infraestructura y el trabajo de planta.

## También en la colección

- [Acerinox y las decisiones de calidad en planta](30_acerinox.md)
- [Sacyr y el seguimiento de operaciones](32_sacyr.md)
- [Inditex y la coordinación del negocio](01_inditex.md)

## Fuentes

- [A1] ArcelorMittal España, informe de sostenibilidad 2017, p. 107.
- [A2] ArcelorMittal España, memoria de responsabilidad corporativa 2012, Billetrack.
- [A3] Molleda et al., Computers in Industry, 2012, sistema de evaluación de soldaduras.
- [A4] ArcelorMittal España, anuncio inicial de ATRACKSYST.
- [A5] ArcelorMittal España, avances de ATRACKSYST, 22 abril 2026.
- [A6] ArcelorMittal España, validación industrial, 9 junio 2026.
- [A7] ArcelorMittal, comunicado sobre AWS presentado ante SEC, 22 junio 2026.
- [A8] ArcelorMittal, caso ESMERALDA, 26 noviembre 2026.
- [A9] ArcelorMittal, resultados 3T26, 5 noviembre 2026, pp. 4 y 7.
- [A10] ArcelorMittal, primera colada del horno de Gijón, 10 diciembre 2026.
- [A11] ArcelorMittal España, primeras entregas, 18 diciembre 2026.
- [A12] ArcelorMittal, informe financiero 20-F 2024, proyecto del horno de Gijón.

[A1]: https://spain.arcelormittal.com/wp-content/uploads/publicaciones-informes-sostenibilidad-2017.pdf#page=115
[A2]: https://spain.arcelormittal.com/wp-content/uploads/publicaciones-informes-memoria-rc-espana-2012.pdf#page=13
[A3]: https://doi.org/10.1016/j.compind.2012.01.003
[A4]: https://spain.arcelormittal.com/noticias/global-rd-spain-sistema-trazabilidad-producto/
[A5]: https://spain.arcelormittal.com/noticias/avances-proyecto-atracksyst/
[A6]: https://spain.arcelormittal.com/noticias/atracksyst-consolidacion-trazabilidad-control-calidad/
[A7]: https://www.sec.gov/Archives/edgar/data/1243429/000124342926000052/exhibit99162226.htm
[A8]: https://corporate.arcelormittal.com/media/case-studies/from-ants-to-ai-20-years-of-optimisation-excellence-at-arcelormittal
[A9]: https://cdn.arcelormittal.com/media/c4hccsdt/3q26-earnings-release-final.pdf#page=7
[A10]: https://corporate.arcelormittal.com/media/news/non-regulatory-news/arcelormittal-commissions-new-electric-arc-furnace-in-gijon
[A11]: https://spain.arcelormittal.com/comunicados/inicio-entregas-primer-acero-con-bajas-emisiones-nuevo-horno-arco-electrico-gijon/
[A12]: https://corporate.arcelormittal.com/media/psvef14v/mt-31-12-2024-20-f-document.pdf#page=13
