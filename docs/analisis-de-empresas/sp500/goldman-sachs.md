---
title: Goldman Sachs · Cómo aplica la IA
seo_title: Goldman Sachs · Cómo aplica la IA
description: Implementar cambios de software · Preparar una síntesis interna de mercado
lang: es
date: '2026-12-03'
date_modified: '2026-12-27'
hide:
- navigation
video: goldman-sachs-video.mp4
video_date: 2026-12-04
video_poster: goldman-sachs-video.jpg
video_title: Goldman Sachs · Cómo aplica la IA
video_summary: Implementar cambios de software · Preparar una síntesis interna de mercado
video_duration: PT132.4S
video_captions: goldman-sachs-video-visual-text.vtt
video_transcript: goldman-sachs-video-transcript.html
video_chapters:
- name: "Cambios de código e informes de mercado"
  start: 0
  end: 11.033333
- name: "Del asistente general a los agentes"
  start: 11.033333
  end: 22.066667
- name: "Qué cambios reciben aprobación"
  start: 22.066667
  end: 33.1
- name: "El coste de volver al código"
  start: 33.1
  end: 44.133333
- name: "Horas iniciales de trabajo"
  start: 44.133333
  end: 55.166667
- name: "Coste del retrabajo"
  start: 55.166667
  end: 66.2
- name: "El desembolso inicial recuperable"
  start: 66.2
  end: 77.233333
- name: "De las fuentes al informe interno"
  start: 77.233333
  end: 88.266667
- name: "Verificar una respuesta de mercado"
  start: 88.266667
  end: 99.3
- name: "El ejercicio completo de Goldman Sachs"
  start: 99.3
  end: 110.333333
- name: "Ingresos netos trimestrales"
  start: 110.333333
  end: 121.366667
- name: "Ingresos, beneficio y rentabilidad"
  start: 121.366667
  end: 132.4
video_takeaways:
  - "El ingeniero fija el objetivo y guía al agente."
  - "Marquee AI reúne información para responder a una consulta de mercado."
  - "El equipo puede rastrear tanto las afirmaciones como los cálculos."
---

# Goldman Sachs · Un cambio de software necesita aceptación

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/laboratorio.html", anim_shell="on") }}

## Un cambio de software necesita aceptación

Un ingeniero recibe una solicitud para modificar una aplicación interna. Define el resultado esperado, revisa una propuesta de implementación y comprueba que las pruebas cubren el cambio. Puede delegar parte de la escritura a un agente. La decisión de aceptar el cambio sigue necesitando evidencia. Esta escena hipotética permite contar el trabajo completo, incluidas las correcciones que aparecen después de la primera propuesta.

<figure>
  <img src="/assets/images/goldman-sachs/goldman-sachs.jpg" width="810" height="1440" style="width:100%;max-width:min(420px,32svh);display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Vista desde la calle de la sede de Goldman Sachs">
  <figcaption>Sede de Goldman Sachs, fotografiada en 2024.<br><small><a href="https://commons.wikimedia.org/wiki/File:Goldman_Sachs_Headquarters_%2853876567922%29.jpg">Eden, Janine and Jim from New York City · Wikimedia Commons</a> · 2024-07-23 · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

Goldman Sachs describe el uso de asistentes y agentes en ingeniería y una herramienta interna de investigación de mercados llamada Marquee AI. El primer flujo produce cambios de software que necesitan revisión. El segundo reúne información para responder preguntas de mercado. Los dos requieren trazabilidad y responsabilidad humana, aunque sus resultados y riesgos son distintos. Las fuentes públicas describen mecanismos y límites con más detalle que sus costes unitarios.

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/recorrido.html", anim_shell="on") }}

Un cambio de software puede fallar una prueba reproducible. Una síntesis de mercado puede ser fiel al documento y quedar desactualizada antes de que el equipo la utilice.

La decisión de ampliar depende de si disminuye el coste del cambio aceptado sin deteriorar calidad y de si una respuesta de mercado puede verificarse con menos trabajo. La dirección explica cómo cambia la función del ingeniero, desde ejecutar especificaciones hacia orientar y supervisar. Esa descripción no publica cambios aceptados ni defectos por repositorio. La prueba económica que sigue usa supuestos propios. [Entrevista Goldman Sachs](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/how-ai-is-reshaping-the-workplace-at-goldman-sachs)

## Ingeniería guía la implementación

La entrevista corporativa describe una evolución desde herramientas de autocompletado hacia agentes que ejecutan parte de la implementación. El ingeniero define objetivos y pautas de trabajo. La dirección destaca la necesidad de supervisar a los agentes y mantener las reglas de la firma. Es una descripción del flujo y de su dirección, sin una medición cuantificada de productividad por equipo. [Entrevista sobre ingeniería](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/how-ai-is-reshaping-the-workplace-at-goldman-sachs)

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/avisos.html", anim_shell="on") }}

Una solicitud puede ser ambigua sobre el comportamiento esperado. Si el agente implementa una interpretación incorrecta, la rapidez de escritura puede aumentar el retrabajo. El ingeniero debe aclarar los criterios de aceptación y contrastar el resultado con ellos. El coste de especificar la tarea pertenece al proceso. Para medir el efecto conviene registrar tiempo desde la solicitud hasta la aceptación y horas activas de cada participante.

La revisión puede detectar problemas de integración que una prueba aislada no cubre. Un cambio pequeño en una función compartida puede afectar a varios servicios. La evaluación necesita clasificar cambios por alcance y criticidad antes de comparar rutas. Los resultados de pruebas ofrecen evidencia parcial. El historial posterior a integrar el cambio permite observar defectos y trabajo de recuperación dentro de una ventana común.

## Qué puede frenar un cambio que supera las pruebas

Goldman Sachs describe ingenieros que fijan pautas para agentes de código y revisan cómo ejecutan una solicitud. [La transcripción de la entrevista, página 7](https://www.goldmansachs.com/pdfs/insights/goldman-sachs-exchanges/how-ai-is-reshaping-the-workplace-at-goldman-sachs/transcript.pdf#page=7) presenta un cambio de rol, no una tasa de aceptación. Un prototipo útil aún necesita pruebas técnicas y decisión de un responsable.

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/umbral-operativo.html", anim_shell="on") }}

Una solicitud interna llega con objetivo, permisos y restricciones. El agente propone cambios. El ingeniero examina el diff, ejecuta pruebas y verifica efectos en datos y sistemas vecinos. Si falla una condición crítica, rechaza la propuesta y registra la causa. Si pasa, el responsable de cambio decide si aprueba, despliega o pide otra revisión.

El ejemplo compara cien cambios propuestos bajo tres resultados hipotéticos. En A, 80 pasan pruebas y 70 reciben aprobación. En B, 55 pasan y 40 se aprueban. En C, 20 pasan, pero una prueba de seguridad falla y se rechazan todos hasta corregirla. La cantidad de código producido no aparece como resultado.

La evaluación debe seguir cada cambio desde instrucción hasta aprobación y operación. Mediría horas de especificación, generación, revisión, ejecución de pruebas, corrección, incidencias posteriores y rollback. Un test verde no demuestra que la regla de negocio sea correcta. El rechazo es un resultado valioso si evita un defecto antes de producción, pero genera trabajo que hay que incluir en el coste.

Las comparaciones deben usar cambios del mismo riesgo y tamaño, con reglas de aceptación predefinidas. Se registra quien redacta las pautas, quien revisa el resultado y quien autoriza el despliegue. Los accesos y datos de prueba deben estar acotados. Un agente que edita informes financieros necesita controles distintos de uno que ajusta documentación interna.

Si 70 de 100 propuestas pasan y se aceptan, puede ampliarse la prueba con auditoría y seguimiento. Si solo 40 se aceptan, el equipo debe localizar rechazos por instrucciones, arquitectura o calidad. Si una prueba de seguridad falla, la decisión es rechazar aunque el resto del código funcione. Ese caso muestra por qué la supervisión no puede reducirse a una aprobación formal al final.

La entrevista confirma pautas y supervisión declaradas por Goldman Sachs, no productividad cuantificada. Una decisión económica mediría coste por cambio aceptado después de incluir revisión, retrabajo y defectos. Si cae el tiempo de programación pero aumenta la corrección o el riesgo de producción, no existe capacidad neta liberada. La línea temporal hace visible el punto de rechazo y el dueño de la decisión.

## Marquee AI prepara una síntesis verificable

En una conversación sobre mercados de capital, Goldman Sachs describe Marquee AI como disponible internamente en ese momento. Una pregunta se divide en temas de investigación y puede recuperar informes, comentarios de negociación y herramientas analíticas de Market View. La respuesta reúne esos materiales y puede incorporar cálculos auditables. La fuente describe la intención de vincular afirmaciones a documentos o cálculos. [Marquee AI](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/building-ai-systems-for-capital-markets)

Un equipo puede preguntar qué cambió en una variable durante un periodo. La respuesta necesita mantener la fecha, unidad y procedencia de cada dato. Dos fuentes pueden utilizar definiciones diferentes. Un enlace general a un informe ayuda a localizarlo, pero verificar una afirmación exige encontrar el pasaje o cálculo que la respalda. El revisor puede registrar discrepancias y devolver la respuesta para corregirlas.

La entrevista subraya que una respuesta convincente puede contener afirmaciones difíciles de verificar. El equipo describe trabajo específico para fundamentar frases y cálculos. Una demostración favorable no establece fiabilidad en días de datos incompletos o permisos distintos. Conviene medir afirmaciones respaldadas sobre afirmaciones comprobables y registrar preguntas sin respuesta. Una respuesta abstinente puede ser apropiada cuando falta evidencia suficiente.

## De la demostración al uso operativo

El informe anual 2025 describe iniciativas de IA dentro de la estrategia de la firma. La disponibilidad de asistentes generales y la existencia de agentes en ingeniería no establecen que todos los repositorios utilicen el mismo flujo. La evidencia de cada caso debe fecharse. La entrevista de 2026 ofrece un relato posterior sobre ingeniería, mientras Marquee AI se describe como interno en la fuente consultada. [Informe anual](https://www.goldmansachs.com/investor-relations/financials/current/annual-reports/2025/annual-report.pdf) · [Entrevista](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/how-ai-is-reshaping-the-workplace-at-goldman-sachs)

Un despliegue puede empezar por tareas de bajo riesgo y ampliar su alcance después de revisar resultados. El propietario necesita identificar repositorios, tipos de cambio y versiones de herramientas incluidos. Una cifra de usuarios habilitados expresa acceso. Las tareas completadas muestran uso y los cambios aceptados muestran un resultado posterior. Para interpretar tendencias hay que conservar las tres poblaciones y sus periodos.

En mercados, el alcance puede variar con los permisos sobre investigación, comentarios y datos de proveedores. Un usuario puede tener acceso a la interfaz sin tener derecho a todos los datos. La evaluación debe probar preguntas equivalentes bajo permisos distintos. Los resultados necesitan preservar restricciones cuando pasan a un documento o correo. Una respuesta correcta que expone información fuera de alcance incumple el criterio de aceptación.

## Qué muestran las cuentas

Goldman Sachs registró ingresos netos de 58.283 millones de dólares en 2025 frente a 53.512 millones en 2024. El beneficio neto de 2025 fue de unos 17.180 millones. Las cifras consolidadas incluyen mercados, banca y gestión de activos y patrimonio. La cuenta refleja actividad de clientes, condiciones de mercado y costes de muchas funciones. No identifica el retorno de los agentes de ingeniería ni de Marquee AI. [Informe anual](https://www.goldmansachs.com/investor-relations/financials/current/annual-reports/2025/annual-report.pdf) · [Resultados FY2025](https://www.goldmansachs.com/pressroom/press-releases/2026/2026-01-15-q4-results)

En Q3 2026 los ingresos netos fueron 18.679 millones de dólares y el beneficio neto 5.294 millones. La rentabilidad anualizada sobre fondos propios ordinarios fue del 18,7 %. El vídeo utiliza la cifra exacta de ingresos netos del 8-K. Estas cifras trimestrales permiten situar el tamaño de la firma. El ROE usa fondos propios como denominador y carece de relación directa con el coste de revisar código. [Resultados Q3](https://www.goldmansachs.com/investor-relations/financials/8k/2026/8k-10-13-26.pdf)

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/capital-publicado.html", anim_shell="on") }}

Una cuenta de tecnología debe distinguir gasto fijo, coste por tarea y trabajo de revisión. Las licencias y la infraestructura pueden compartirse entre equipos. Para valorar una ampliación importa qué gasto adicional se produciría y qué capacidad existe. El coste imputado de un servicio compartido puede diferir del gasto evitable. La evaluación debe indicar si mide coste económico de trabajo o salida de caja.

## Una prueba económica por cambio aceptado

Supongamos 100 cambios comparables al mes. La ruta habitual requiere seis horas por cambio a 100 dólares la hora, más ocho incidencias de retrabajo a 500 dólares. La ruta asistida requiere cuatro horas iniciales por cambio, 10.000 dólares de operación mensual y 500 dólares por incidencia posterior. Son supuestos hipotéticos, ajenos a los costes reales de Goldman Sachs. Ambas rutas deben cumplir el mismo criterio de aceptación y calidad.

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/coste.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/escala.html", anim_shell="on") }}

La referencia cuesta 100 × 6 × 100 + 8 × 500 = 64.000 dólares. La propuesta cuesta 100 × 4 × 100 + 10.000 + 500n = 50.000 + 500n. Con 20, 28 o 36 incidencias cuesta 60.000, 64.000 o 68.000 dólares. El ahorro es 4.000, cero o −4.000 dólares. El equilibrio se alcanza con 28 incidencias. Cada incidencia representa trabajo adicional fuera de las horas iniciales.

La prueba puede asignar tareas elegibles a ambas rutas y comparar horas hasta aceptación, incidencias y gravedad. Si la asistencia cambia la mezcla de cambios aceptados, hay que contar también los rechazados o abandonados. Un límite independiente de defectos importantes puede detener el ensayo aunque el saldo sea positivo. El seguimiento debe permitir detectar retrabajo tardío. Si el ahorro desaparece al incluirlo, la hipótesis económica falla.

## El cambio que pasa las pruebas y rompe un informe

Un equipo actualiza una función que devuelve importes. La interfaz sigue entregando un número, pero ahora lo expresa en unidades en vez de miles. Una comprobación de formato lo acepta. El primer informe que suma esos datos multiplica una partida por mil.

Los testimonios de Goldman Sachs sobre la [plataforma de interfaces](https://www.goldmansachs.com/alumni/spotlight/2026/sameer-punde-managing-director-in-engineering) y el [trabajo de ingeniería](https://www.goldmansachs.com/careers/blog/engineering-at-gs-a-boomerang-story) dan contexto a la dependencia entre equipos. Para valorar una propuesta generada por IA pediría que la prueba incluyera un informe consumidor con entradas y resultado conocidos. Guardaría la unidad junto a la cifra esperada.

Como comparación externa, GitHub distingue las funciones de [revisión de código](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review) de las [métricas del repositorio](https://docs.github.com/en/copilot/reference/copilot-usage-metrics/repository-insights-metrics). Esas referencias permiten diseñar la medición sin presuponer qué productos utiliza el banco en cada equipo.

En un ejercicio de cien cambios, noventa pasan la revisión inicial. Si seis de ellos requieren una corrección posterior y cada corrección consume dos horas, se pierden doce horas. Compararía esa factura con el tiempo total de escritura ahorrado en los cien intentos.

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/decision.html", anim_shell="on") }}

## Verificar una respuesta de mercado

Para Marquee AI, la unidad puede ser una consulta con universo, fecha y propósito definidos. Un especialista prepara fuentes relevantes y una respuesta de referencia. El revisor mide tiempo de búsqueda, comprobación y edición. Una síntesis breve puede exigir verificar varias afirmaciones. Si la respuesta se utiliza en un documento posterior, conviene identificar el trabajo adicional de adaptación y revisión.

Una prueba puede separar afirmaciones respaldadas, afirmaciones sin respaldo y datos desactualizados. La precisión documental se calcula sobre afirmaciones comprobables. La cobertura necesita un conjunto de fuentes relevantes definido por expertos. Un sistema puede citar correctamente un informe y omitir otro que cambia la conclusión. Las preguntas con datos contradictorios o incompletos permiten observar cuándo el usuario necesita ampliar la búsqueda.

El cálculo necesita controles propios. Una respuesta puede usar un dato correcto con una unidad equivocada o aplicar una operación a periodos incompatibles. El revisor puede repetir el cálculo a partir de las fuentes identificadas. La evaluación debe comprobar también las restricciones de acceso. La calidad de una explicación y la autorización para utilizar sus datos son condiciones distintas para aceptar el resultado.

En ingeniería, un registro de trabajo puede separar horas de diseño, generación, revisión y corrección. La duración entre solicitud y aceptación añade los tiempos de espera. Si un agente produce varias propuestas antes de que una sea aceptada, todas consumen recursos. El indicador de coste debe incluir intentos fallidos. Una medición limitada al cambio final dejaría fuera el trabajo necesario para llegar a él. Conviene conservar el vínculo entre solicitud y propuestas.

La mezcla de repositorios afecta al resultado. Una modificación de interfaz puede necesitar coordinación con otros equipos, mientras una corrección local puede revisarse rápidamente. Comparar promedios de ambos grupos atribuiría a la herramienta diferencias propias del trabajo. El propietario puede fijar categorías antes del ensayo y publicar resultados por categoría. Para estimar una ampliación, debe aplicar los resultados a la mezcla prevista de tareas.

Una prueba de cambios requiere registrar defectos posteriores bajo criterios comunes. Un incidente puede tener varias causas y afectar a varios servicios. La atribución a una modificación necesita evidencia de revisión. Si no puede establecerse, debe conservarse como incierta. Un seguimiento demasiado corto favorece a cambios recientes. El informe puede mostrar cuántos cambios han completado la ventana y cuántos siguen pendientes de observación.

La revisión de costes puede identificar el cuello de botella. Si escribir requiere menos horas pero la cola de revisión aumenta, el tiempo hasta entrega puede mantenerse. La capacidad del revisor se convierte entonces en una restricción. Una ampliación puede necesitar formación o herramientas de comprobación. La cuenta debe incluir esos costes antes de valorar nuevas licencias. El equipo puede contrastar tiempo de espera, horas activas y cambios aceptados.

En el modelo económico, los 500 dólares por incidencia representan gasto de trabajo posterior a las horas iniciales. Si la revisión inicial ya incluye una parte de ese trabajo, debe evitarse el doble conteo. Las incidencias reales pueden variar mucho en gravedad. Una extensión puede utilizar costes por categoría y un límite independiente para fallos importantes. El punto de equilibrio calculado depende de los supuestos uniformes.

Para mercados, una consulta puede necesitar datos de distintas fechas y proveedores. El revisor puede comprobar primero si las fuentes responden al mismo universo. Una cifra diaria y una serie mensual requieren tratamientos diferentes. La respuesta debe hacer visible el periodo utilizado. Si el usuario cambia la pregunta, conviene conservar la versión que se evaluó. Así puede reproducirse la comprobación sin confundir dos consultas distintas.

Una evaluación de respuestas puede usar consultas habituales y casos difíciles seleccionados por especialistas. Las habituales permiten estimar carga de trabajo. Los casos difíciles ayudan a detectar fallos poco frecuentes. Sus resultados deben publicarse por separado si la muestra deliberadamente sobrerrepresenta excepciones. Mezclarlos sin ponderación puede producir una tasa que no describe el uso real. La prueba necesita criterios de corrección definidos antes de revisar respuestas.

El acceso interno descrito para Marquee AI delimita el alcance de la evidencia. La posibilidad de extenderlo a clientes aparece como una dirección futura en la conversación. Una extensión requeriría evaluar permisos de distribución, controles y experiencia de usuarios externos. No se puede trasladar automáticamente una prueba interna a ese entorno. La fuente tampoco publica una tasa de exactitud por tipo de pregunta ni un coste por respuesta aprobada. [Conversación sobre Marquee](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/building-ai-systems-for-capital-markets)

La cuenta de mercados puede separar infraestructura compartida, consulta marginal y tiempo de validación. Un usuario que consulta varias veces hasta obtener una respuesta útil genera trabajo y consumo en cada intento. Contar solo la consulta final subestima el coste. Conviene definir una sesión de trabajo y vincular sus intentos. El coste por respuesta aprobada utiliza como numerador todo el gasto del grupo y como denominador las respuestas que cumplen los criterios.

Una revisión de gobierno puede examinar qué cambios requieren aprobación humana y quién puede detener el uso de una herramienta. En ingeniería, los propietarios del repositorio conservan los criterios de aceptación. En mercados, los responsables de información mantienen permisos y condiciones de uso. Las incidencias deben tener un mecanismo de notificación y un registro de decisiones. Mantener estas funciones requiere capacidad y forma parte del coste de operar el servicio.

La evolución de modelos y fuentes puede cambiar los resultados sin modificar la interfaz. Una muestra estable de tareas permite comparar versiones. Se necesitan también casos recientes para detectar cambios en el trabajo. Una revisión de resultados debe registrar tanto regresiones como mejoras y mantener un periodo comparable. Si una versión empeora en tareas críticas, el propietario puede limitar su uso mientras investiga la causa.

Una decisión de ampliación puede avanzar por grupos con resultados verificables. Para cada grupo se registran volumen elegible, uso efectivo, trabajo aprobado y calidad posterior. Las diferencias entre equipos pueden reflejar experiencia previa o mezcla de tareas. Una comparación antes y después necesita documentar esos cambios. Cuando la evidencia es débil, ampliar la muestra puede ser más útil que extender el despliegue.

La especificación de un cambio puede incluir ejemplos de comportamiento esperado y casos que deben rechazarse. El ingeniero necesita comprobar si la propuesta satisface esas condiciones. Una prueba generada junto al código puede reproducir la misma interpretación equivocada. Una revisión independiente de los criterios ayuda a detectar ese problema. El coste de preparar esos criterios se cuenta en ambas rutas.

Un agente puede producir varias iteraciones para una solicitud. Cada intento consume capacidad y puede requerir revisión. Para calcular coste por cambio aceptado, el equipo suma trabajo de solicitudes terminadas, rechazadas y abandonadas dentro del periodo. Si parte del trabajo sigue abierto al cierre, conviene mostrarlo por separado. De otro modo, la comparación puede favorecer una ruta que deja más correcciones pendientes.

El seguimiento puede distinguir defectos descubiertos antes y después de integrar el cambio. Los primeros afectan al coste de revisión y los segundos pueden generar incidentes operativos. Registrar ambos evita que una reducción de tiempo inicial oculte trabajo de recuperación. Si un incidente tiene varias causas, la atribución debe quedar documentada. Una muestra pequeña puede carecer de evidencia sobre eventos graves poco frecuentes.

La sensibilidad del ejemplo cambia con el coste de cada incidencia. Si las incidencias posteriores requieren más tiempo del supuesto, el equilibrio se alcanza antes. Si una parte se resuelve con trabajo ya contado, hay riesgo de duplicación. El responsable puede revisar una muestra de incidencias y estimar su coste incremental. Después puede repetir el cálculo por categoría de gravedad y volumen de cambios.

Una comparación entre herramientas debe incluir una alternativa de ingeniería convencional. Mejorar pruebas y documentación puede reducir trabajo de revisión sin modificar el modo de escribir código. Si el mismo equipo introduce ambas mejoras a la vez, resulta difícil atribuir el efecto. Una prueba por etapas puede registrar qué cambió en cada periodo. Las diferencias de tareas y experiencia deben acompañar el resultado.

Para una consulta de mercados, el conjunto de fuentes puede variar según la hora de consulta. Un dato publicado después puede cambiar una respuesta correcta anterior. La evaluación necesita conservar el momento de referencia y la versión de cada fuente. Si el usuario solicita un cálculo, también conviene conservar entradas y operación. Un revisor puede comprobar así si la discrepancia procede del dato, la fórmula o la interpretación.

La cobertura de una síntesis requiere identificar las fuentes relevantes que el revisor esperaba encontrar. Puede haber varias interpretaciones legítimas de una pregunta amplia. El evaluador debe registrar esos desacuerdos y precisar el propósito de la consulta. Si la referencia se construye después de ver la respuesta, puede favorecerla. Una muestra de preguntas preparadas con antelación facilita una comparación repetible.

El usuario puede necesitar transformar una síntesis en un documento para otra audiencia. Esa adaptación introduce una segunda revisión de hechos y permisos. Una consulta aprobada internamente no autoriza por sí sola el envío de sus datos a un cliente. El flujo debe identificar quién aprueba la comunicación y qué fuentes se pueden compartir. El coste de esa comprobación depende del destino y de las reglas aplicables.

El coste por consulta útil necesita incluir intentos que no llegaron a una respuesta aprobada. Si un usuario reformula repetidamente una pregunta, el gasto de cada intento pertenece a la sesión. La tasa de sesiones completadas permite interpretar el promedio. Una herramienta puede ofrecer respuestas rápidas mientras aumenta el trabajo de verificación. Registrar ambos tiempos permite localizar dónde se concentra la actividad humana.

La dirección describe cambios de responsabilidad en ingeniería. Esa descripción plantea una necesidad de formación y supervisión. Un equipo puede evaluar cuánto tiempo necesita un ingeniero para revisar una propuesta y detectar errores relevantes. La formación inicial y las revisiones posteriores generan costes. La capacidad liberada puede emplearse en más entregas si existe demanda. El valor requiere comprobar que esas entregas cumplen objetivos del equipo.

La lectura de una mejora debe identificar quién recibe el beneficio. Un autor puede terminar antes mientras el revisor dedica más horas a comprobar el resultado. Una cuenta por función permite observar esa transferencia. Si el total disminuye y la calidad se mantiene, hay evidencia de capacidad liberada. Para convertirla en ahorro de caja se necesita comprobar qué gasto puede evitarse. Si el equipo utiliza el tiempo para entregar más cambios, conviene medir el valor y la demanda de esas entregas.

Una revisión de la respuesta de mercado puede distinguir el cálculo reproducible de la interpretación del resultado. Dos analistas pueden aceptar el mismo cálculo y discrepar sobre su significado. El registro de revisión debe conservar esa diferencia. Un indicador de exactitud que mezcle hechos con juicios dificulta localizar errores. Para la prueba, conviene identificar afirmaciones comprobables y documentar por separado las interpretaciones sujetas a criterio profesional.

## El control empieza antes del primer agente

La presentación de resultados de 2025 identifica seis procesos para One Goldman Sachs 3.0: incorporación de clientes y KYC, proveedores, informes regulatorios, préstamos, riesgo empresarial y habilitación comercial. También fija objetivos de automatizar flujos propensos a error, mejorar la trazabilidad y simplificar procesos. Esos compromisos ofrecen un mapa de tareas donde los errores tienen consecuencias distintas. Esa lista ofrece un mapa de tareas donde los errores tienen consecuencias distintas. Un resumen de un informe comercial se puede corregir antes de enviarlo; una omisión en KYC o un dato de riesgo mal atribuido puede bloquear una relación o distorsionar un control. La prueba debe asignar responsables según el tipo de error, no medir todos los procesos con una sola cifra de productividad. [seis flujos de trabajo de One GS 3.0](https://www.goldmansachs.com/pressroom/press-releases/current/pdfs/2025-q4-earnings-results-presentation.pdf#page=14)

La presentación de resultados de 2025 describe objetivos del modelo, entre ellos simplificar procesos, automatizar flujos propensos a error, acelerar la adopción de IA y mejorar la trazabilidad de datos. Son objetivos de diseño, no resultados ya alcanzados. Para verificar avance, conviene registrar cada cambio que propone una herramienta, el registro original que lo respalda y la persona que acepta o rechaza la recomendación. Si una corrección desaparece al pasar por el agente, la auditoría debe poder reconstruir qué cambió y por qué. [codificación y atención al cliente con IA](https://www.goldmansachs.com/insights/articles/what-will-it-take-for-companies-to-capitalize-on-the-rise-of-ai)

Goldman Research sostiene que las empresas empiezan a usar agentes para reunir datos en tiempo real y facilitar la relación con clientes, además de buscar productividad. La misma investigación identifica retos de ciberseguridad y confianza. Esto amplía el objetivo del flujo y también la carga de control: una herramienta que prepara una interacción debe mostrar de dónde sale cada dato y no enviar mensajes o instrucciones antes de la revisión humana. [agentes que ejecutan secuencias de tareas](https://www.goldmansachs.com/insights/articles/ai-agents-to-boost-productivity-and-size-of-software-market)

En una entrevista sobre IA y trabajo, el CIO de Goldman Sachs describió la programación y la atención al cliente como áreas donde los resultados pueden verificarse con mayor claridad. Eso no autoriza a extrapolar el mismo rendimiento a juicio crediticio o relaciones con clientes. Cada proceso necesita una condición de aceptación que exista antes de la prueba, como compilación correcta, expediente completo o dato de mercado identificado. La unidad de evaluación debe ser una tarea terminada y aceptada, no una sugerencia emitida. [responsabilidad ejecutiva en la adopción de IA](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/goldman-sachs-chairman-and-ceo-david-solomon-on-ai-implementation-accountability-and-jobs)

Goldman Research distingue agentes, capaces de ejecutar secuencias de acciones con menos intervención, de asistentes que redactan respuestas a partir de datos. Su estudio sobre software indica que el efecto depende de plataforma estable, memoria de contexto y capacidad de adaptarse al entorno. En el banco, esas propiedades amplían la superficie de control. Empezaría con una búsqueda de información acotada y lectura humana, y solo permitiría acciones posteriores cuando permisos, evidencias y reversión sean explícitos. [agentes para sintetizar interacciones con clientes](https://www.goldmansachs.com/insights/articles/ai-agents-go-beyond-productivity-to-drive-client-engagement)

La conversación de David Solomon sobre responsabilidad añade una condición organizativa: el banco lleva cerca de dos décadas usando modelos en plataformas de negociación y mantiene responsabilidad humana asociada a ellas. Es una referencia para el gobierno del nuevo trabajo, aunque no prueba que cada agente tenga ya ese mismo control. Para una expansión, el comité debería exigir un registro de decisiones, una ruta de escalado y una comparación con la operación manual. Sin esos tres datos, la promesa de automatización no demuestra una mejora del resultado para el cliente.

## Gobierno y señales hasta 2028

Hasta 2028, la evidencia útil sería una serie de cambios aceptados con horas de diseño, revisión y corrección, además de defectos posteriores. Para Marquee AI interesan tiempo hasta respuesta verificada, cobertura de fuentes y restricciones cumplidas. Los resultados deben separarse por tarea y versión. Una mejora media puede ocultar un deterioro en componentes críticos o preguntas de datos incompletos.

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/resultado.html", anim_shell="on") }}

Una alternativa en ingeniería es mejorar plantillas, bibliotecas y pruebas existentes. En mercados, la búsqueda y las herramientas analíticas pueden seguir siendo adecuadas para preguntas conocidas. La comparación debe usar el mismo alcance y criterio de calidad. La firma puede concentrar el uso donde la síntesis aporta valor medible y conservar rutas simples cuando resuelven la tarea con menor coste.

La conclusión requiere resultados observados después de revisión. La entrevista documenta una dirección de trabajo y la fuente de Marquee explica una arquitectura de respuesta. Las cuentas sitúan la escala empresarial. El ejemplo de coste muestra que el retrabajo puede consumir el ahorro inicial. La decisión siguiente depende de tasas de error, tiempos completos y costes reales de cada grupo.

## Fuentes y alcance

[Goldman Sachs, entrevista sobre IA y trabajo](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/how-ai-is-reshaping-the-workplace-at-goldman-sachs)

[Goldman Sachs, Marquee AI para mercados](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/building-ai-systems-for-capital-markets)

[Goldman Sachs, informe anual 2025](https://www.goldmansachs.com/investor-relations/financials/current/annual-reports/2025/annual-report.pdf)

[Goldman Sachs, resultados Q3 2026](https://www.goldmansachs.com/investor-relations/financials/8k/2026/8k-10-13-26.pdf)

[Goldman Sachs, resultados FY2025](https://www.goldmansachs.com/pressroom/press-releases/2026/2026-01-15-q4-results)

**Corte de investigación** 21 de diciembre de 2026. Las escenas y simulaciones son hipotéticas.

[Ver todos los análisis](../index.md)
