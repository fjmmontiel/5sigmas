---
title: Texas Instruments · Cómo aplica la IA
seo_title: Texas Instruments · Cómo aplica la IA
description: Detectar posibles fallos que escapan a las pruebas · Prever rendimiento al transferir fabricación
lang: es
date: '2026-12-03'
date_modified: '2026-12-27'
hide:
- navigation
video: texas-instruments-video.mp4
video_date: 2026-12-04
video_poster: texas-instruments-video.jpg
video_title: Texas Instruments · Cómo aplica la IA
video_summary: Detectar posibles fallos que escapan a las pruebas · Prever rendimiento al transferir fabricación
video_duration: PT132.4S
video_captions: texas-instruments-video-visual-text.vtt
video_transcript: texas-instruments-video-transcript.html
video_chapters:
- name: "Una señal antes de salir de fábrica"
  start: 0
  end: 11.033333
- name: "Dos resultados de investigación"
  start: 11.033333
  end: 22.066667
- name: "Cuántas señales llegan a tiempo"
  start: 22.066667
  end: 33.1
- name: "La posibilidad de pasar por alto un fallo"
  start: 33.1
  end: 44.133333
- name: "El precio de dos errores"
  start: 44.133333
  end: 55.166667
- name: "Cómo cambia el error en otra planta"
  start: 55.166667
  end: 66.2
- name: "Una transferencia hipotética"
  start: 66.2
  end: 77.233333
- name: "El plazo que cubre la transferencia"
  start: 77.233333
  end: 88.266667
- name: "La escala de las cuentas"
  start: 88.266667
  end: 99.3
- name: "La previsión anual de inversión"
  start: 99.3
  end: 110.333333
- name: "El inicio de producción en Sherman"
  start: 110.333333
  end: 121.366667
- name: "La dimensión del proyecto completo"
  start: 121.366667
  end: 132.4
video_takeaways:
  - "TI y UT Dallas estudiaron patrones atípicos en más de 24.000 dispositivos."
  - "En otro estudio, seleccionar variables redujo el error relativo de previsión un 12 % y un 17 % en dos fábricas."
  - "La referencia utilizaba todas las mediciones."
---

# Texas Instruments · Cómo aplica la IA

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/laboratorio.html", anim_shell="on") }}

## Dos decisiones ante datos industriales

Un responsable de calidad recibe un informe de dispositivos que pasaron las pruebas y después fueron devueltos. Otro equipo prepara una transferencia de fabricación y necesita estimar el rendimiento de las primeras obleas. Las escenas son hipotéticas. En ambas decisiones hay datos disponibles y consecuencias económicas distintas. Un descarte innecesario encarece la producción. Una previsión equivocada puede alterar el calendario de calificación.

<figure>
  <img src="/assets/images/texas-instruments/texas-instruments.jpg" width="1280" height="960" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Letrero de Texas Instruments en su sede de Dallas">
  <figcaption>Letrero de Texas Instruments en Dallas en 2018. Contexto corporativo para el análisis de fabricación.<br><small><a href="https://commons.wikimedia.org/wiki/File:Texas_Instruments_Dallas_Headquarters_June_2018.jpg">Crazyblocks · Wikimedia Commons</a> · 2018-06-24 · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

Texas Instruments participó con investigadores universitarios en estudios sobre esas dos preguntas. Uno examinó patrones de mediciones asociados a devoluciones. El otro comparó métodos para prever rendimiento entre fábricas. Los trabajos ofrecen resultados de evaluación con conjuntos concretos. Su antigüedad y sus límites importan al valorar qué se puede afirmar sobre el uso actual en producción.

La compañía opera instalaciones de ensamblaje y prueba y dispone de equipos de análisis de fallos. Esa actividad produce registros con los que investigar la relación entre resultados de prueba y comportamiento posterior. La pregunta empresarial es cuánto mejora una decisión cuando se añade un modelo y cuánto cuesta equivocarse en cada dirección.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/recorrido.html", anim_shell="on") }}

Las devoluciones permiten buscar defectos que pasaron el control. Un traslado de fabricación plantea la pregunta inversa. ¿Qué señales de la fábrica de origen siguen siendo fiables en la nueva línea?

El registro de prueba y el de devolución corresponden a momentos distintos. Para relacionarlos, la empresa necesita conservar identificadores compatibles y una historia de cambios. Una devolución sin correspondencia verificable deja abierta la causa. Si solo se incluyen devoluciones fáciles de asociar, la muestra puede favorecer ciertos productos. El equipo debería contar los registros excluidos y explicar por qué faltan antes de extrapolar los resultados a toda la producción.

## La base de comparación ya existe

Las pruebas industriales permiten aceptar o rechazar dispositivos de acuerdo con criterios establecidos. TI describe pruebas eléctricas durante el procesamiento de oblea y después del encapsulado. El análisis de fallos investiga las piezas devueltas y ayuda a entender qué ocurrió. Son procesos que aportan información de referencia para evaluar una propuesta estadística.

Un límite de prueba puede dejar pasar un dispositivo que después falle. Endurecer todos los límites puede descartar piezas que funcionarían correctamente. La decisión económica combina el coste de probar, el coste de un rechazo innecesario y el de un fallo que llega al cliente. Las proporciones importan tanto como el número absoluto de casos.

Para valorar un modelo hay que conservar la política de aceptación de partida. Si cambia al mismo tiempo que el modelo, una caída de devoluciones puede proceder de criterios más estrictos. Una comparación útil separa el efecto del cambio de política y observa cuántas piezas adicionales se rechazan.

En la práctica, el coste de un fallo depende de cuándo se descubre. Una devolución puede exigir sustituir un componente, investigar la causa y revisar otras unidades del mismo lote. El coste de descartar una pieza buena aparece antes y puede afectar al rendimiento de la línea. Cada producto tiene una combinación diferente de estos costes. Una evaluación financiera necesita estimaciones del responsable de calidad y del equipo de operaciones, con un periodo definido.

El trabajo identifica una pregunta de calidad con pocos eventos observados. Una categoría con dos devoluciones puede parecer bien cubierta si se identifican ambas, y aun así dejar una incertidumbre considerable sobre el siguiente lote. La frecuencia histórica tampoco establece la frecuencia futura si cambia la mezcla de productos. Para tomar una decisión comercial interesa conocer el intervalo plausible de resultados y el coste de revisar los casos señalados. Un piloto posterior debería conservar los resultados de todas las piezas examinadas, incluidas las que siguen en servicio sin una devolución conocida.

## Antes del envío o después de la devolución

Un estudio de TI y UT Dallas analizó mediciones de más de 24.000 dispositivos, 19 obleas y dos inserciones de prueba para separar piezas que después se conocieron como devoluciones. [El artículo técnico original, páginas 4 y 5](https://personal.utdallas.edu/~gxm112130/papers/techcon22.pdf#page=4) usa retornos ya identificados y genera muestras sintéticas para evaluar agrupaciones. Una señal conocida después de la devolución no puede usarse como si hubiera estado disponible antes.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/umbral-operativo.html", anim_shell="on") }}

La decisión industrial ocurre antes de enviar cada dispositivo. Si una medición tomada en la prueba de fabricación anticipa un modo de fallo, el equipo puede ampliar la inspección o cambiar la regla de aceptación. Un dato que solo aparece en análisis de devolución puede explicar la causa, pero no evita que esa pieza salga de fábrica.

El gráfico no reproduce el conjunto de TI. Ilustra 100 registros hipotéticos con señales disponibles antes del envío y evidencia añadida tras un retorno. En el primer estado, 8 señales tempranas bastan para revisar la pieza. En el segundo hay 5. En el tercero solo quedan 2, por lo que el modelo necesitaría identificar qué medición adicional puede hacerse dentro de la prueba existente.

El artículo analizó solo tres fault IDs con 6, 6 y 4 devoluciones conocidas. ADASYN añade puntos sintéticos para probar el método, no clientes nuevos observados. Leave-one-out deja cada retorno fuera una vez durante la evaluación, pero tampoco sustituye un lote futuro independiente. Estos límites importan porque un falso descarte pierde rendimiento y un fallo escapado genera garantía y reputación.

Una prueba prospectiva congelaría antes la política de aceptación y separaría por fecha lotes de entrenamiento y evaluación. Cada unidad tendría que registrar resultado de prueba, alerta, decisión, descarte, devolución posterior, tipo de fallo y coste. Se medirían falsos descartes y fallos escapados sobre todas las piezas evaluables, con intervalos por producto y fault ID.

La variable útil no es cuántos patrones encuentra el algoritmo, sino cuántas devoluciones futuras detecta a tiempo sin subir el coste total. Si las señales pre-envío no conservan precisión en otro lote, la herramienta sirve para investigar causas, no para cambiar la aceptación. Si detecta fallos reales en datos posteriores y reduce escapes sin castigar rendimiento, habría base para una adopción controlada. El estudio publica exploración retrospectiva, no ese resultado operacional.

## Qué encontró el estudio de pruebas

Un trabajo de TI y la Universidad de Texas en Dallas estudió mediciones de más de 24.000 dispositivos en dos condiciones de prueba. El conjunto incluía 19 obleas y 19 devoluciones de clientes. Los investigadores analizaron patrones atípicos mediante aprendizaje no supervisado. La escasez de devoluciones limitó el análisis a tres categorías con información suficiente.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/avisos.html", anim_shell="on") }}

El trabajo empleó ejemplos sintéticos para compensar la escasez de observaciones de ciertas categorías. Esos ejemplos ayudan a construir la evaluación, mientras que las devoluciones reales siguen siendo una referencia limitada. El conjunto disponible no representa necesariamente la mezcla de productos, periodos y fábricas que TI opera hoy.

El estudio fue retrospectivo. Permite preguntar si los datos contienen señales asociadas con dispositivos devueltos. No demuestra una reducción de devoluciones después de implantar el método en una línea. Para establecerla haría falta observar lotes posteriores y contar tanto los fallos que escapan como los dispositivos buenos descartados.

El conjunto del estudio contiene muchas mediciones y pocas devoluciones. Ese desequilibrio exige cuidado al interpretar porcentajes de acierto. Un método que acepte todas las piezas podría acertar en la gran mayoría de observaciones y omitir precisamente los casos costosos. La evaluación necesita mostrar por separado cuántas devoluciones conocidas identifica y cuántas piezas sanas señala para revisión. La incertidumbre de las tasas debe acompañar al resultado, especialmente cuando una categoría contiene pocos ejemplos reales.

El coste de una devolución puede variar según la aplicación del cliente y las obligaciones comerciales. Una media general puede ocultar un pequeño grupo de casos con costes elevados. Para comparar políticas, el equipo puede presentar un escenario central y otros con costes distintos, manteniendo las frecuencias observadas separadas de las supuestas. Si la decisión cambia con una variación pequeña del coste unitario, conviene obtener más evidencia antes de ampliar el método. La política debe revisarse cuando cambian los contratos o la mezcla de clientes.

El umbral de revisión puede cambiar con la capacidad disponible del equipo. Si cada señal requiere una comprobación humana, una cola grande puede retrasar la liberación de lotes. La cuenta debe incluir ese tiempo y el coste de mantener capacidad de revisión durante picos. El equipo puede comparar una política que remite pocos casos con otra que remite más y observar qué ocurre con las decisiones finalmente confirmadas. La utilidad del modelo depende del proceso que convierte su señal en una decisión de calidad.

## El coste de dos errores

Supongamos una evaluación hipotética de 100.000 dispositivos. Una política deja escapar diez fallos y descarta veinte piezas buenas. Otra deja escapar seis y descarta cuarenta. Si cada fallo que llega al cliente cuesta 500 dólares y cada falso descarte cuesta diez, la segunda evita 2.000 dólares de fallos y añade 200 de descartes.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/coste.html", anim_shell="on") }}

La segunda política exige además 900 dólares de trabajo y capacidad de prueba. El saldo es positivo en 900 dólares. Si el coste de cada fallo fuese 200 dólares, el ahorro por cuatro fallos sería 800 y el saldo pasaría a −300. Las cifras son supuestos y no estimaciones de costes de TI.

El ejemplo muestra por qué una tasa de detección aislada resulta insuficiente. Una política puede encontrar más casos y consumir demasiado rendimiento útil. Otra puede reducir devoluciones con un coste adicional razonable cuando el impacto de cada fallo es alto. La comparación debe utilizar costes y frecuencias compatibles con el producto y el periodo.

La muestra histórica no permite trasladar una tasa observada directamente a una fábrica futura. La mezcla de productos, los criterios de prueba y las condiciones de fabricación pueden cambiar. Una prueba independiente debería conservar la separación entre los datos utilizados para ajustar el método y los empleados para evaluar el resultado. También debería informar del número de lotes y de las fechas que cubre cada conjunto. Esa información permite valorar si la mejora se mantiene fuera de la muestra original.

La transferencia introduce un problema de comparabilidad. Una medición con el mismo nombre puede tener una distribución diferente en la fábrica de destino. El equipo debe comprobar la definición de cada variable y su disponibilidad en el momento de la decisión. Si una variable solo se conoce después de calificar el lote, utilizarla en una evaluación retrospectiva puede mejorar artificialmente la previsión. La prueba prospectiva debe usar únicamente información disponible cuando el responsable necesita decidir.

La comparación de fábricas puede incorporar varias referencias. Una simulación aporta una estimación con sus propios supuestos. Un modelo basado en mediciones utiliza información que ya se ha obtenido en producción. La selección de variables introduce otra diferencia dentro de esa segunda familia. Si se comparan directamente los extremos, parte de la mejora puede proceder de disponer de datos nuevos. Conviene registrar qué información recibe cada método y en qué fecha está disponible. Esa distinción ayuda a estimar si una ventaja puede repetirse cuando se inicia una transferencia con menos datos.

## La prueba independiente del lote

Un equipo evita una prueba larga en dispositivos que considera de bajo riesgo. Si solo investiga unidades devueltas por clientes, los lotes recientes parecerán mejores por el simple hecho de llevar menos tiempo en servicio. Además, una devolución puede deberse a otra causa.

Texas Instruments diferencia sus [pruebas de fiabilidad](https://www.ti.com/en-us/quality-reliability/reliability/testing) del [análisis de fallos](https://edgeworker.ti.com/en-us/quality-reliability/faqs/failure-analysis) dentro de su [programa de calidad](https://www.ti.com/en-us/quality-reliability/quality). Para comprobar la decisión anterior reservaría una muestra aleatoria de los dispositivos exentos y mantendría en ella la prueba completa. Compararía después los resultados por familia, planta y antigüedad.

Los capítulos del NIST sobre [muestreo](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc21.htm) y [control de procesos](https://www.itl.nist.gov/div898/handbook/toolaids/pff/pmc.pdf#page=31) permiten distinguir la decisión sobre un lote de la vigilancia continua. Supongamos que en una muestra independiente cada dispositivo tiene una probabilidad de fallo del 1 % y los fallos son independientes. La probabilidad de observar cero fallos en cien unidades es 0,99 elevado a cien, aproximadamente el 36,6 %.

Si varias unidades proceden de una sola oblea y comparten el mismo defecto, la hipótesis de independencia pierde fuerza. Pediría la distribución de la muestra entre obleas antes de interpretar una racha sin fallos.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/decision.html", anim_shell="on") }}

## Una previsión entre fábricas

El segundo trabajo, publicado en IEEE en 2017 con coautores de TI, estudió previsiones de rendimiento al trasladar fabricación y entre generaciones de diseño. Los investigadores combinaron mediciones de producción de dos fábricas y dos generaciones de un transceptor de 65 nm. La cuestión era cuánto ayudan los datos disponibles a estimar el resultado de una oblea.

En la tabla I, la selección de variables redujo el error de previsión de rendimiento de oblea un 12 % en la fábrica A y un 17 % en la B, en términos relativos. La referencia fue un modelo entrenado con todas las mediciones. La ecuación 39 define la reducción respecto al error de esa referencia. El porcentaje describe error de previsión, sin implicar un aumento equivalente del rendimiento de fabricación.

Una previsión mejor puede ayudar a decidir cuándo una transferencia está suficientemente caracterizada. El resultado depende del coste de esperar y del coste de decidir con información incompleta. Si una nueva fábrica produce datos diferentes, la precisión histórica puede caer. El responsable necesita una estimación de incertidumbre además del valor central.

En el ejemplo de 100.000 piezas, los importes son costes incrementales para el periodo de la prueba. Si las devoluciones llegan meses después, el equipo debe esperar a que madure el seguimiento para comparar las políticas. La tasa de devolución temprana puede infravalorar el coste final. Una decisión provisional puede incorporar varios escenarios de coste y señalar qué observación posterior cambiaría la conclusión. El valor de reducir la incertidumbre depende del volumen que se vaya a fabricar.

El coste de una previsión incorrecta puede aparecer en dos direcciones. Una estimación demasiado optimista puede adelantar una decisión que después requiere revisión. Una demasiado prudente puede retrasar trabajo que ya podía avanzar. Los responsables deberían registrar ambas situaciones y el coste de la respuesta adoptada. El ahorro de jornadas del ejemplo supone que los responsables pueden utilizar ese tiempo y que el nivel de calidad se mantiene durante todo el periodo.

## Una cuenta para la transferencia

Consideremos una transferencia hipotética con diez lotes de validación. El método de referencia requiere dos jornadas de ingeniería adicionales por lote para aclarar discrepancias. Una alternativa reduce ese trabajo a una jornada y añade 12.000 dólares de coste de preparación y seguimiento. A 1.500 dólares por jornada, las diez jornadas liberadas valen 15.000 dólares. El saldo es de 3.000.

Si la alternativa solo evita media jornada por lote, libera cinco jornadas por 7.500 dólares. Tras el coste adicional, el saldo queda en −4.500. El punto de equilibrio es de ocho jornadas, o 0,8 por lote. Son cifras ilustrativas y no corresponden a la validación del estudio de 2017.

La cuenta necesita separar horas recuperadas de ahorro de caja. Si los ingenieros siguen en nómina, la ventaja puede aparecer como capacidad para atender otras transferencias. Si se evitan servicios externos o turnos adicionales, parte del efecto puede convertirse en gasto evitado. El valor depende de lo que el equipo pueda hacer con el tiempo disponible.

Una transferencia puede requerir semanas de trabajo entre ingeniería, calidad y operaciones. El coste de esperar depende de si existe una alternativa de suministro durante ese periodo. Una previsión más precisa puede reducir revisiones, aunque la decisión final siga exigiendo evidencia adicional. Para medir ese efecto conviene registrar cuándo estuvo disponible la información y cuándo se tomó la decisión. Una previsión emitida después de la decisión puede ser exacta y tener poco valor para el calendario.

El informe trimestral ofrece una referencia de escala para el gasto industrial, aunque sus partidas reúnen numerosos productos y centros. Una iniciativa puede reducir la necesidad de revisión en una fábrica y exigir inversión adicional en otra. La conciliación con las cuentas necesitaría identificar gastos evitados, nuevas licencias y cambios de inventario. Los ingresos consolidados no permiten reconstruir esa cuenta a partir de las cifras de los artículos científicos.

## Qué dicen las cuentas de TI

En el tercer trimestre de 2026 TI comunicó ingresos de 6.060 millones de dólares y beneficio neto de 2.430 millones. La empresa señaló crecimiento en áreas industriales, automoción y centros de datos. Son cifras del conjunto del negocio. Los estudios históricos no proporcionan una conciliación con el margen ni una medida del ahorro atribuible a sus métodos.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/escala.html", anim_shell="on") }}

El gasto industrial incluye inversiones que pueden durar varios años. Una reducción de error de previsión puede mejorar una decisión sin generar ingresos identificables en el trimestre. Del mismo modo, una mejora de calidad puede evitar costes futuros que no aparecen como una línea separada. Para valorar el efecto hacen falta registros del proceso y una referencia comparable.

La evolución comercial puede responder a demanda, mezcla de productos y utilización de capacidad. Esas variables también afectan al coste unitario de fabricación. Atribuir el crecimiento de ventas a los dos estudios exigiría evidencia adicional sobre despliegue y resultados en las instalaciones actuales.

Las cifras del estudio de previsión se refieren a una reducción relativa del error. Si un error hipotético fuese del 10 %, una reducción relativa del 12 % lo llevaría al 8,8 %. La diferencia sería de 1,2 puntos porcentuales. Este ejemplo aritmético ayuda a interpretar el indicador y no reproduce los errores observados en el trabajo. Una comparación debe especificar siempre la medida original y la referencia utilizada.

La revisión humana necesita criterios y responsables claros. Una señal puede justificar una comprobación adicional sin determinar por sí sola el destino de una pieza. El equipo debe registrar la decisión final y el motivo de cualquier excepción. Si los revisores conocen la salida del modelo, su juicio puede verse influido por ella. Una muestra revisada de forma independiente ayuda a estimar ese efecto y permite comparar decisiones bajo un criterio común.

Para reproducir la decisión importa la fecha en que cada dato estuvo disponible. Al estudiar un archivo histórico, el analista sabe qué dispositivos volvieron. Quien hizo la prueba original aún lo ignoraba. Reservaría las devoluciones posteriores para evaluar el acierto y retiraría de las entradas cualquier medida obtenida al investigar la devolución. En la transferencia entre fábricas aplicaría el mismo criterio. Una previsión hecha antes de recibir el primer lote debe poder reproducirse sin las mediciones de ese lote.

A Finanzas le interesa qué decisión cambió. Un modelo puede mejorar su puntuación en miles de dispositivos corrientes y dejar intactos los pocos casos que concentran el coste. Una mejora pequeña de la previsión media podría, en cambio, evitar un retraso en una transferencia urgente. Antes de asignar valor pediría al responsable la decisión, la fecha y la alternativa. Incluiría el coste de revisar los desacuerdos con el procedimiento anterior.

## Gobierno de la evidencia

Los datos industriales pueden incluir información sensible sobre productos, clientes y procesos. Los responsables deben establecer quién puede consultar registros, cómo se relacionan los lotes y qué versiones de las mediciones se conservan. Una corrección de datos posterior al análisis puede alterar la interpretación de una previsión.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/resultado.html", anim_shell="on") }}

La separación entre entrenamiento y validación importa cuando se busca estimar comportamiento futuro. Una prueba con lotes posteriores puede revelar cambios que una comparación retrospectiva no detecta. Los criterios de aceptación deben fijarse antes de observar los resultados. También conviene conservar la tasa de casos enviados a revisión humana.

El responsable de calidad necesita conocer las consecuencias de ambos errores. Una señal que merece revisión en un producto de alto coste puede tener otro umbral económico en un producto de gran volumen. Cualquier cambio de criterio debe quedar asociado a su periodo y a los productos afectados.

El seguimiento de un producto nuevo necesita una referencia de coste que refleje su volumen previsto. Un pequeño aumento de descartes puede resultar material en una línea de gran escala. Para una familia de menor volumen, el coste de implantar y mantener una evaluación puede dominar la cuenta. La decisión debería considerar ambos escenarios sin trasladar automáticamente el resultado de una categoría a otra.

El seguimiento puede comenzar con un informe por periodo y familia de producto. Para calidad, el informe relacionaría las unidades probadas con los descartes confirmados y las devoluciones conocidas. Para transferencias, reuniría el error de previsión y las jornadas de revisión. Cada informe necesita indicar cuántos casos siguen abiertos y cuáles carecen de seguimiento. Una reducción aparente puede deberse a que las observaciones más recientes todavía no han tenido tiempo de generar una devolución.

## Cómo comprobar los dos resultados

Para la detección, una evaluación posterior puede comparar límites existentes con una política que incorpore la puntuación del modelo. Debe contar dispositivos examinados, descartes confirmados, falsos descartes y devoluciones posteriores. El periodo de seguimiento tiene que permitir observar las devoluciones que llegan con retraso. La muestra histórica de 19 devoluciones hace especialmente importante la incertidumbre.

Para la previsión, el equipo puede comparar error por lote, tiempo hasta calificación y recursos de revisión en varias transferencias. El modelo con todas las mediciones ofrece una referencia distinta de la simulación tradicional. Separar ambas comparaciones evita atribuir a la selección de variables toda la diferencia entre enfoques.

Una prueba que confirme ventajas en un único producto ofrece evidencia limitada para el resto del parque. La ampliación necesita observar otras familias y condiciones de demanda. Si la mejora desaparece en lotes posteriores o aumenta el coste de revisar excepciones, el equipo tendría motivos para conservar el método anterior.

En las previsiones de transferencia conviene conservar la distribución de errores además de su promedio. Un error grande en un lote crítico puede retrasar la calificación aunque el promedio anual mejore. El equipo puede fijar límites de aceptación por categoría y registrar cuántos lotes requieren revisión. La comparación con el método anterior debe aplicar las mismas reglas de calificación para que una aceleración no se explique por un cambio en el criterio.

La comparación de inversiones requiere distinguir una prueba puntual de un servicio que debe mantenerse. El equipo puede presupuestar la revisión de datos, la actualización de criterios y la formación de responsables. Si el método requiere mucho trabajo para cada nueva familia, el coste de extenderlo puede superar el observado en la primera muestra. Registrar ese esfuerzo permite valorar la repetibilidad del resultado antes de comprometer una ampliación mayor.

Para una decisión de inversión, los dos casos requieren responsables distintos. Calidad sigue las devoluciones y el coste de revisión. Ingeniería sigue los plazos de calificación y las horas dedicadas a investigar discrepancias. Finanzas puede conciliar los gastos evitables con los presupuestos correspondientes. Una presentación conjunta debe conservar esas diferencias y evitar sumar horas y devoluciones sin asignarles un valor explícito. El resultado más útil sería una serie que permita revisar cada supuesto cuando cambie el producto o la demanda.

## TI sitúa el análisis de fallos dentro de su expansión fabril

El trabajo de TI sobre falsos negativos en pruebas de semiconductores cobra relevancia en una red que incorpora nueva capacidad de obleas de 300 mm. La fábrica SM1 de Sherman inició producción y debe crecer según la demanda hasta decenas de millones de chips diarios. En ese contexto, una alerta de inspección tardía puede convertir un defecto local en una pérdida de lote más costosa. [El anuncio de SM1](https://www.ti.com/en-us/about-ti/newsroom/news-releases/2025/texas-instruments-begins-production-at-its-newest-300mm-semiconductor-manufacturing-facility-in-sherman-texas) acredita la escala prevista, aunque no publica resultados de la técnica de análisis de fallos.

La presentación de gestión de capital muestra que TI opera en varios frentes de capacidad: RFAB2 en Richardson, LFAB en Lehi y SM1 en Sherman. También menciona inversión de capital estimada entre 2.000 y 3.000 millones de dólares para 2026 y fases de fabricación que se rampan según demanda. Esa mezcla hace que comparar una prueba de calidad con una ampliación de capacidad exija separar mejora de rendimiento de inversión en equipo. [La presentación de capital](https://investor.ti.com/static-files/4e8d323e-83e6-4b70-88fd-b3e2b65969bd#page=6) enumera plantas, fases y unidades.

Sherman representa una apuesta de escala: TI describe hasta cuatro fábricas conectadas, 1,3 millones de pies cuadrados de sala limpia y 40.000 millones de dólares de inversión potencial. La empresa informa además que SM1 ya está en producción. Para un equipo de análisis de fallos, el contrafactual es revisar muestras al final del proceso o encontrar patrones antes de que cientos de lotes avancen. La página mide infraestructura y capacidad futura, no un ahorro atribuido a IA. [La ficha de Sherman](https://www.ti.com/en-us/about-ti/worldwide-manufacturing/sherman) da los datos físicos y financieros.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/capital-publicado.html", anim_shell="on") }}

La red de TI comprende 15 sitios globales y la compañía dice que busca producir internamente más del 95 por ciento de su producción para 2030. Esa estrategia de control de suministro aumenta el valor de aprender de los fallos dentro de los procesos propios, pero también obliga a que un método sea reproducible entre plantas y familias de producto. Un resultado histórico en una familia no prueba la misma tasa de captura en otra tecnología. [La vista de manufactura mundial](https://www.ti.com/en-us/about-ti/worldwide-manufacturing) permite situar el caso dentro del footprint actual.

Las guías de calidad de TI se aplican a materiales, procesos de manufactura, pruebas, controles, almacenamiento y entrega. La empresa asigna representantes de calidad para coordinar contención, acciones correctivas y mejora con fabricación y clientes. Por ello, un modelo que estima probabilidad de defecto debe desembocar en una decisión de contención y confirmación, no reemplazarla. Los estándares ayudan a ordenar responsabilidades, aunque no informan del rendimiento del clasificador descrito en la investigación. [Las guías generales de calidad](https://www.ti.com/en-us/quality-reliability/quality/guidelines) muestran la ruta de corrección.

## Qué observar hasta 2028

Los estudios muestran preguntas que pueden formularse con datos industriales. Para establecer una ventaja actual harían falta resultados posteriores por producto, fábrica y periodo, acompañados del coste de las decisiones. La comparación debería conservar el denominador de cada indicador y distinguir resultados de validación de resultados en operación.

El seguimiento de devoluciones tiene un horizonte distinto del de una prueba de laboratorio. Una previsión de rendimiento puede evaluarse antes, cuando se conocen los resultados de la oblea. Mantener ambos calendarios permite entender qué evidencia llega primero y qué incertidumbre permanece.

Una decisión de ampliar el uso estaría mejor respaldada si la mejora persistiera con lotes nuevos y bajo costes completos comparables. Los ingresos actuales sitúan la escala de TI. La prueba económica sigue siendo el coste de obtener una pieza aceptada y de tomar una decisión de transferencia con información suficiente.

Los responsables pueden documentar una decisión de mantener el método anterior para ciertas familias. Esa decisión aporta información sobre los límites de aplicación. Una evaluación completa incluiría el coste de implantar el modelo, conservar registros y revisar sus resultados. El beneficio observado en una muestra histórica sirve para formular una hipótesis de trabajo. La decisión de escalar requiere comprobarla en el entorno y periodo en que se utilizará.

## Fuentes y alcance

[TI y UT Dallas, Reducing Underkill](https://personal.utdallas.edu/~gxm112130/papers/techcon22.pdf#page=1) · [Ahmadi y colaboradores, IEEE, tabla I](https://personal.utdallas.edu/~yiorgos.makris/papers/tcad17.pdf#page=10)

[TI, ensamblaje y prueba](https://www.ti.com/en-us/about-ti/worldwide-manufacturing/assembly-test) · [TI, análisis de fallos](https://www.ti.com/en-us/quality-reliability/faqs/failure-analysis) · [TI, resultados Q3 2026](https://investor.ti.com/node/38631/pdf#page=1)

**Corte de investigación** 21 de diciembre de 2026. Los ejemplos económicos son hipotéticos. Los estudios citados presentan evaluaciones históricas y no acreditan despliegue actual.

[Ver todos los análisis](../index.md)
