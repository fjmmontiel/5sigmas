---
title: SQM · La cola de camiones que desaparece de la báscula
seo_title: SQM · La cola de camiones que desaparece de la báscula
description: SQM y Migtra llevaron las previsiones de llegada a la zona de descarga. Cuatro camiones muestran cómo distinguir el tiempo que se gana de la cola que se desplaza.
lang: es
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- En 2022 SQM presentó ArmonIA, un asistente de voz para supervisores de transporte.
- El personal podía preguntar qué carga venía en camino y a qué hora llegaría.
- En el ejemplo, la espera baja una hora y el último camión sale a la misma hora.
video: sqm-video.mp4
video_poster: sqm-video.jpg
video_title: SQM · La cola de camiones que desaparece de la báscula
video_summary: SQM y Migtra llevaron las previsiones de llegada a la zona de descarga. Cuatro camiones muestran cómo distinguir el tiempo que se gana de la cola que se desplaza.
video_duration: PT132.366667S
video_captions: sqm-video-visual-text.vtt
video_transcript: sqm-video-transcript.html
video_chapters:
- name: "La fila a las ocho"
  start: 0
  end: 11.033333
- name: "Camiones hacia Coya Sur"
  start: 11.033333
  end: 22.066667
- name: "El alcance anunciado en 2022"
  start: 22.066667
  end: 33.1
- name: "El turno de las ocho"
  start: 33.1
  end: 44.133333
- name: "La cola se mueve"
  start: 44.133333
  end: 55.166667
- name: "Una hora de espera, tres facturas"
  start: 55.166667
  end: 66.2
- name: "Consultas contrastadas con la carga"
  start: 66.2
  end: 77.233333
- name: "Capacidad de financiar el servicio"
  start: 77.233333
  end: 88.266667
- name: "Litio y derivados"
  start: 88.266667
  end: 99.3
- name: "Ingresos hasta septiembre"
  start: 99.3
  end: 110.3
- name: "Inversión de capital realizada"
  start: 110.3
  end: 121.333333
- name: "Distribución del plan de inversión"
  start: 121.333333
  end: 132.366667
---

# SQM · La cola de camiones que desaparece de la báscula

{{ include_html("snippets/analisis-de-empresas/latam/sqm/laboratorio.html", anim_shell="on") }}

Cuatro camiones salen de la zona de descarga a las ocho y diez, ocho y veinte, ocho y media y ocho y cuarenta. Mirando solo las salidas es imposible saber si los conductores han perdido una hora entre los cuatro o han entrado directamente a descargar. Para averiguarlo necesitamos también la hora de llegada.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/turno.html", anim_shell="on") }}

La minera chilena SQM describió en [enero de 2022 su colaboración con Migtra](https://www.sqm.com/centro-de-prensa/noticias/startup-chilena-y-sqm-lanzan-el-primer-asistente-virtual-de-voz-para-la-logistica-minera/) para llevar esa información al personal de campo. ArmonIA permitía a un supervisor preguntar por voz cuántos vehículos con una carga determinada se dirigían a Coya Sur, a qué distancia estaban y cuándo se esperaba el siguiente. Antes podía tener que volver a la oficina o llamar a un compañero.

Mi hipótesis es que el supervisor compra tiempo para decidir en qué orden dar salida a los vehículos. Saber que llegan cuatro camiones apenas modifica el turno si los cuatro están a la puerta. Saberlo mientras dos siguen en el origen puede permitir que el puesto de descarga trabaje con regularidad y que el transportista encaje otro servicio. La distancia a la que se recibe la información vale tanto como su precisión.

## El contrato que pone precio a la espera

La [memoria de SQM sobre transporte y almacenamiento](https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2026/04/23/10-54-00/Memoria%20SQM%20S.A.%202025.pdf#page=153) describe operaciones con transportistas externos dedicados mediante contratos de largo plazo. También sitúa a Tocopilla como instalación importante de almacenamiento y despacho para varias familias de productos. Es una arquitectura logística más amplia que el caso de voz. No sabemos qué tarifa cubría cada vehículo del piloto ni si llegaba a ese terminal.

Con un pago fijo por turno, el primer beneficiario del tiempo libre puede ser el transportista. La minera gana si evita contratar un refuerzo o si queda protegida una entrega que habría llegado tarde. Con una tarifa por espera que empieza después de un periodo de cortesía, el ahorro depende de qué camión superó el límite. La media de minutos de toda la flota resulta insuficiente para reconstruir la factura.

### La misma palabra puede enviar el camión a otro puerto

El recorrido de los productos explica por qué una pregunta de voz puede ahorrar una llamada y provocar otra. Según la memoria, los nitratos terminados de Coya Sur viajan por carretera a Tocopilla. Una parte del producto envasado puede almacenarse y salir también por Mejillones. Si el cliente pregunta por un pedido «para el puerto», el supervisor necesita saber qué reserva de embarque lleva asociada antes de adelantar el camión.

La mercancía que viaja hacia una instalación para continuar el proceso tiene otro reloj. Un retraso de veinte minutos puede ser irrelevante si el depósito de destino tiene varias horas de material. Cuando queda muy poco, esos minutos pueden decidir si la planta trabaja sin interrupción. En el contrato buscaría qué parte de las cargas tiene una cita de descarga y en cuáles el compromiso se refiere únicamente al volumen entregado durante el día.

[La copia del informe anual de SQM disponible en la SEC](https://www.sec.gov/Archives/edgar/data/909037/000090903726000023/sqm-20251231.htm) separa los informes técnicos de Salar de Atacama, Nueva Victoria, Pampa Blanca y Pampa Orcoma, entre otras propiedades. Para valorar el servicio conservaría la misma separación entre orígenes. Una ruta corta con seis viajes diarios por camión ofrece seis ocasiones para perder una ventana. Un trayecto largo con un único viaje puede concentrar todo el coste en perder la conexión con un barco.

## Dos problemas detrás de la voz

El primer trabajo consiste en entender la consulta. Contar todos los vehículos que van a Coya Sur dará una respuesta equivocada si el supervisor solo quiere los que transportan silvinita. El segundo consiste en predecir la llegada. La aplicación puede entender la pregunta perfectamente y equivocarse porque la última posición registrada tiene media hora.

<figure>
  <img src="/assets/images/sqm/contexto.jpg" width="4256" height="2832" loading="lazy" decoding="async" alt="Tuberías de polietileno para conducir salmuera desde pozos de SQM hacia las pozas de evaporación del Salar de Atacama">
  <figcaption>Tuberías de SQM en el salar de Atacama. Conducen salmuera desde los pozos hasta las pozas de evaporación. El caso de voz se refiere a otra parte de la operación, donde cada consulta debe vincularse a una carga concreta.<br><small><a href="https://commons.wikimedia.org/wiki/File:SQM_Brine_pipelines,_Salar_de_Atacama.jpg">Chris Hunkeler · Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a></small></figcaption>
</figure>

{{ include_html("snippets/analisis-de-empresas/latam/sqm/carga.html", anim_shell="on") }}

El anuncio preveía 28 supervisores iniciales y situaba la iniciativa en una operación con 400 camiones y 1.400 movimientos diarios de carga y descarga en cinco instalaciones. La ampliación a conductores era una posibilidad futura. Esas cifras describen el entorno del lanzamiento. Haría falta un registro reciente de consultas para saber cuánto se utiliza hoy.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/flota.html", anim_shell="on") }}

### Qué cambió entre el asistente y el reparto de cargas

[SQM ya incluyó ArmonIA en su informe de sostenibilidad de 2021](https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2024/12/08/20-16-14/SQM-Reporte-2021-ingles_Final_compressed.pdf#page=152). El proyecto con Migtra se presentaba dentro de la gestión de la innovación y buscaba continuidad en el transporte. El comunicado de enero de 2022 puso cifras a la implantación inicial prevista. La proximidad entre ambos documentos ayuda a fechar el origen de la iniciativa. Para demostrar continuidad operativa en 2026 hacen falta registros más recientes.

En [su explicación del servicio ETA](https://www.migtra.com/blog/migtra-eta-machine-learning-al-servicio-de-tu-flota-de-transporte), Migtra identifica a SQM como el cliente que pidió mejorar la previsión de llegada. El proveedor cita el tipo de vehículo, la ruta, el perfil del conductor y los hábitos de conducción y descanso. En la ruta 5 Norte pone el ejemplo de un trayecto que puede estar despejado y aun así requerir una pausa. Estimar la distancia pendiente y dividir por la última velocidad registrada dejaría fuera ese tiempo.

Más adelante, [Migtra describe ADI y ArmonIA por separado](https://www.migtra.com/blog/adi-y-armonia-dos-soluciones-migtra-para-una-gestion-mas-productiva-del-transporte/). El primero distribuye cargas y el segundo responde por voz. El proveedor atribuye a ADI una reducción de las estancias de los equipos y la eliminación de tareas manuales de distribución en una operación de SQM en el Salar de Atacama. Para evaluar el asistente en Coya Sur conservaría esa experiencia como referencia de otra aplicación. La publicación no permite trasladar a la voz el ahorro de una regla de distribución.

La distinción se puede convertir en una prueba de compra. Entregaría la misma previsión a dos supervisores, uno con acceso al tablero y otro con la consulta hablada. Después mantendría fijo el canal y cambiaría solo la estimación de llegada. En una tercera etapa daría a ambos la misma información y permitiría que una aplicación proponga el reparto de cargas. El primer ensayo valora cómo se obtiene el dato, el segundo su precisión y el tercero el cambio de decisión.

## La prueba del último dato conocido

Congelaría la información que el supervisor podía consultar al hacer la pregunta. En una copia del registro compararía la respuesta de voz con una consulta escrita que especificara el mismo destino, carga y hora. Si devuelven conjuntos distintos de camiones, el problema está antes de estimar el viaje. Si coinciden pero ambos llegan tarde a la realidad, revisaría los intervalos entre posiciones y la duración habitual del acceso a la instalación.

El [informe anual presentado en Estados Unidos](https://ir.sqm.com/static-files/ab418621-9175-41b9-a110-4569f86a4986#page=75) distingue las propiedades mineras y sus informes técnicos. Mantendría esa precisión geográfica en las pruebas. Dos nombres similares en una conversación pueden corresponder a áreas que requieren recorridos distintos. Una respuesta útil repetiría el destino y el material interpretados, mostraría la antigüedad de los datos y permitiría al usuario corregir solo el dato dudoso.

### Acertar los minutos y equivocarse de turno

{{ include_html("snippets/analisis-de-empresas/latam/sqm/decision.html", anim_shell="on") }}

Los dos modelos se equivocan en tres minutos por camión. Si se paga por error medio, empatan. Si el encargado compromete el primer hueco al recibir el pronóstico, solo uno acierta con el vehículo que tendrá delante. Antes de penalizar al segundo comprobaría si la reserva se puede intercambiar y cuánto tarda el cambio. Con dos cargas intercambiables, el error puede corregirse en la puerta. Con herramientas de descarga distintas puede obligar a preparar dos veces el puesto.

Guardar solo la última previsión antes de que el camión cruce la entrada haría quedar muy bien al proveedor. Para estudiar una decisión tomada media hora antes conservaría el pronóstico visible justo en ese momento. Compararía después el orden de llegada previsto a treinta, quince y cinco minutos de distancia y el instante en que el operario ya había empezado a preparar el muelle. Las mejoras posteriores a esa hora llegan tarde para evitar el primer coste de preparación.

## Una hora de espera y cero minutos de producción

Volvamos a los cuatro camiones. Si todos llegan a las ocho, esperan cero, diez, veinte y treinta minutos hasta empezar a descargar. Si llegan con diez minutos de separación, el puesto sigue trabajando sin descanso durante los mismos cuarenta minutos. Se elimina una hora de espera acumulada aunque salen las mismas toneladas.

El resultado económico depende del origen. Si el conductor espera en la mina hasta que le toca salir, la cola ha cambiado de domicilio. Si el vehículo aprovecha el intervalo para completar otra tarea, puede quedar capacidad disponible para evitar una contratación externa. Lo comprobaría con tiempos de ciclo completos, desde que termina una descarga hasta que termina la siguiente.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/origen.html", anim_shell="on") }}

### Qué pasa cuando hay dos colas

Para ver si la cola se ha desplazado, uniría la hora a la que el conductor queda disponible en origen, la autorización de salida, la entrada a la instalación, la primera pesada y la hora en que el camión vuelve a estar libre. El primer registro es el más fácil de perder. Si el programa solo empieza a contar cuando alguien permite salir al vehículo, puede ocultar un retraso de media hora en la mina y mostrar puntualidad perfecta en la báscula.

También pediría los tiempos de la siguiente carga. El conductor que sale veinte minutos antes de la descarga puede llegar al siguiente punto cuando todavía no está listo. Si se completan los mismos viajes y la jornada dura lo mismo, el beneficio puede limitarse a una zona de espera mejor organizada. Para contratar un camión menos hace falta demostrar que se cubren todos los viajes del día, incluidas las horas en que coinciden varias ventanas estrechas.

En el caso más exigente seguiría dos instalaciones que comparten flota. Adelantar un camión en Coya Sur puede obligar a otro supervisor a esperar la vuelta de ese mismo vehículo. Para comparar la decisión sumaría las esperas facturables en ambos puntos y las entregas que perdieron su reserva. El responsable que tiene acceso al calendario completo debería resolver las prioridades cuando los dos supervisores pidan el mismo camión.

## Cuántos minutos aparecen en la factura

Apliquemos al ejemplo una franquicia de quince minutos para cada camión. El tercero espera veinte y factura cinco. El cuarto espera treinta y factura quince. Los dos primeros terminan dentro del margen. De la hora acumulada, veinte minutos tienen precio directo bajo ese contrato hipotético. Al escalonar las llegadas desaparecen los veinte, siempre que la espera en origen no genere otro cargo.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/contraste-economico.html", anim_shell="on") }}

Si el minuto facturable costara dos dólares, la diferencia sería de cuarenta dólares por esa secuencia. Para cubrir un servicio de 4.000 dólares al mes harían falta cien secuencias equivalentes con el mismo resultado. Los 1.400 movimientos diarios del anuncio cuentan operaciones de carga y descarga. Tratarlos como 1.400 oportunidades de ahorrar cuarenta dólares repetiría varias veces el mismo viaje y supondría una congestión idéntica en cada instalación.

### El descuento que cambia al renovar

Imaginemos que se documentan 130 secuencias al mes con los cuarenta dólares de ahorro calculados. Se evitan 5.200 dólares y quedan 1.200 después del servicio. Al renovar, el transportista ofrece una tarifa mensual menor a cambio de ampliar la franquicia a veinticinco minutos. De los cuatro vehículos del ejemplo solo el último facturaría cinco minutos de espera. A dos dólares por minuto, la mejora del programa pasa a valer diez dólares por secuencia.

Las mismas 130 ocasiones permiten ahorrar 1.300 dólares bajo el segundo contrato y dejan 2.700 por cubrir. El ahorro de la nueva tarifa base pertenece a la negociación de transporte salvo que el proveedor demuestre que solo pudo ofrecerla gracias al nuevo calendario. Para mantener el asistente en esas condiciones buscaría otra aportación verificable, como pedidos urgentes que antes exigían contratar vehículos externos.

## La autoridad para cambiar el turno

SQM comunicó en 2022 la [certificación de su sistema de gestión de seguridad vial](https://www.sqm.com/centro-de-prensa/noticias/sqm-es-la-primera-empresa-minera-en-certificarse-en-la-iso39001-de-seguridad-vial/). La certificación atañe al sistema de gestión. Para evaluar el asistente por separado conservaría la consulta, la recomendación y la decisión de despacho como tres hechos distintos. El responsable del turno tendría que poder mantener la ruta prevista y explicar la restricción que se lo exige sin perder puntos en una evaluación de productividad.

En una prueba evitaría incentivar la recuperación de minutos durante la conducción. El objetivo sería reducir el tiempo que un vehículo permanece sin trabajo por falta de coordinación. Revisaría si la mejora coincide con más interrupciones de descansos previstos o con una cola que simplemente se desplaza fuera del recinto observado.

[Codelco cuenta cómo los operadores de Andina propusieron digitalizar la revisión de los equipos](https://www.codelco.com/prensa/2020/division-andina-activa-chequeo-en-linea-de-camiones-y-palas) e integrar la información en el sistema de despacho. El contraste con la previsión de llegada aclara una carencia que puede tener un registro de posiciones. Un vehículo puede estar en el sitio correcto y seguir pendiente de una revisión que impide asignarle la carga. Para ordenar una salida comprobaría primero el estado que autoriza el equipo responsable de la operación.

El perfil de conducción que cita Migtra merece una decisión explícita de gobierno. El responsable de muelle necesita una estimación de llegada y saber si todavía es válida. Para organizar ese muelle puede bastar el identificador de viaje. Separaría el historial personal que se usa al calcular el pronóstico de la respuesta que se oye en una zona compartida. En el ensayo pediría a los conductores que identifiquen los casos en que el sistema confundió una pausa prevista con un retraso.

### La llamada que vuelve por otro canal

Para atribuir un ahorro a la voz seguiría la consulta desde la primera pregunta hasta que el transportista obtiene una respuesta que puede utilizar. Si un conductor pregunta por la misma carga al asistente, a la oficina y al responsable de turno, aparecen tres contactos en los sistemas de atención y una sola necesidad de información. Conservaría un identificador de expedición para reunirlos sin tener que distribuir la grabación entre los tres equipos.

Supongamos que antes había cien consultas de cuatro minutos al despacho. Después llegan cien al asistente y veinte de ellas vuelven al despacho. Las dudas que quedan son más complejas y duran diez minutos cada una. La caída en llamadas humanas es del 80 %, mientras que los minutos de atención pasan de 400 a 200. Si además hay que revisar diez conversaciones de cinco minutos, el tiempo recuperado queda en 150 minutos.

Para una operación repartida entre turnos querría saber en qué momento se atienden las llamadas y cuándo se revisan. Si el despacho gana dos horas por la mañana y quien verifica las grabaciones tiene que quedarse después de su jornada, el ahorro de tiempo conjunto puede ir acompañado de un aumento del gasto en horas extra. Esa factura pertenece a la decisión de mantener el canal de voz.

## La consulta no confirma la operación

SQM y Migtra describieron ArmonIA como un asistente de voz para consultar datos de camiones en ruta, carga, distancia y hora estimada de llegada. [El comunicado de lanzamiento](https://www.sqm.com/en/press-center/news/chilean-startup-and-sqm-launch-first-mining-logistics-virtual-voice-assistant/) proyectó 28 supervisores iniciales frente a una operación de 400 camiones y 1.400 movimientos diarios, pero no publicó cuántas consultas terminaron en una carga confirmada. La prueba importante es si la respuesta de voz llega hasta el registro de operación que el supervisor puede usar.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/umbral-operativo.html", anim_shell="on") }}

Una pregunta bien interpretada puede seguir siendo insuficiente para cambiar un turno. El camión pudo llegar a otra faena, la carga pudo variar o el conductor pudo perder cobertura después de la respuesta. Si un supervisor reorganiza una cola con una ETA vieja, la información de voz aumenta confianza sin actualizar el despacho. Separaría el resultado de reconocimiento de intención del resultado físico: quién llegó, qué cargó y qué puerta registró el movimiento.

El gráfico es hipotético y cubre cien consultas de despacho. Con respuesta de voz sin confirmación posterior, supongo que 68 se vinculan a una operación de carga o descarga confirmada y 32 requieren una llamada o búsqueda manual. Si cada consulta incluye identificador de camión y faena, 85 quedan enlazadas y 15 siguen sin cierre. Si además el operador confirma la operación en el punto de carga y anota hora y tipo de movimiento, 94 se concilian y 6 quedan pendientes. Son consultas simuladas, no datos de ArmonIA.

El umbral para usar la voz en decisiones de secuencia sería como máximo diez consultas por cien sin confirmación de operación. La respuesta sin cierre queda muy por encima y debe servir solo como referencia. El identificador reduce el trabajo pendiente, pero quince casos todavía rebasan el límite. La confirmación en punto de carga lo cumple en el ejemplo y permite una prueba supervisada. No cambiaría la cola de camiones solo porque el sistema haya entendido la pregunta.

En un piloto real registraría audio o transcripción según las reglas de privacidad, identidad del vehículo, faena, consulta, hora estimada que se mostró, hora real de llegada, carga, descarga y modificación de secuencia. Mediría errores de intención aparte de errores de llegada y de operación. También conservaría grupos de consultas en que el conductor recibe la respuesta habitual, para saber si la voz reduce tiempo de coordinación o solo agrega otro canal. La tesis cambiaría si las operaciones enlazadas aumentan y el tiempo de espera facturado cae sin más movimientos vacíos ni trabajo de despacho. El comunicado confirma el diseño y el uso de terreno descrito, no ese resultado.

## Lo que explica el precio del litio

En su [memoria de 2025](https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2026/04/06/23-47-58/Memoria%20SQM%20S.A.%202025_%20VF.pdf#page=114), SQM registró ventas de litio y derivados por 257.900 toneladas equivalentes de carbonato de litio frente a 208.800 en 2024. Los ingresos de esa línea pasaron de 2.241 a 2.288 millones de dólares. El volumen creció mucho más que la facturación. En los [resultados del cuarto trimestre](https://ir.sqm.com/static-files/69d006b6-964e-4754-b05d-cc50831e38fd#page=2) la dirección destacó además el peso del yodo en el margen bruto.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/litio.html", anim_shell="on") }}

Ninguna de esas variaciones identifica el efecto de una consulta de voz. Buscaría dos turnos con la misma mezcla de carga, distancia y capacidad de descarga. Mediría el error de la hora prevista, los minutos de espera en ambos extremos y el coste por tonelada entregada. Si mejora la previsión pero el coste sigue igual, la siguiente pregunta es qué decisión pudo cambiar el supervisor al recibir el aviso.

### La cifra de inversión que se puede defender

En [el formulario 20-F de 2025](https://www.sec.gov/Archives/edgar/data/909037/000090903726000023/sqm-20251231.htm), SQM registró inversiones de capital por 876,7 millones de dólares ese año y 971,8 millones el anterior. La diferencia es de 95,1 millones. La empresa describe proyectos de ampliación de capacidad en sus negocios. Para buscar el coste concreto de ArmonIA pediría las facturas de integración, el pago por uso y la dedicación del equipo de logística. Parte de esos costes puede acabar en gastos corrientes aunque se considere el proyecto una inversión desde el punto de vista de negocio.

En [los resultados de septiembre de 2026](https://www.sec.gov/Archives/edgar/data/909037/000090903726000042/a6-ksqmx3q2026earningsrele.htm), la compañía estimó unos 3.000 millones de dólares para el periodo 2026 a 2028. De ellos, alrededor del 60 % correspondía a Novandino y un 20 % a cada una de las otras dos divisiones. El total ya incluye unos 300 millones anuales de inversión de sostenimiento. Añadir de nuevo esos 900 millones aproximados de los tres años inflaría el presupuesto casi un tercio.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/capital-publicado.html", anim_shell="on") }}

En la misma actualización SQM comunicó ingresos de 6.340,5 millones de dólares en nueve meses frente a 3.252,4 millones en el periodo comparable. Un año de ventas elevadas puede justificar más vehículos y empeorar las esperas aun cuando mejore cada previsión. Para comparar rutas mantendría fijo el número de camiones por hora que solicita acceso y separaría los días en que estuvo cerrado uno de los muelles.

## El turno decide qué cambia en una conversación de voz

La escena operativa de SQM depende del lugar donde se consulta información durante el turno. Un asistente de voz solo sería útil si reduce la interrupción sin esconder incertidumbre en seguridad, mantenimiento o producción. La compañía describe la operación de litio en el Salar de Atacama como una cadena industrial con producción y ventas sujetas a cambios importantes de volumen y precio. En 2025 vendió 257.9 mil toneladas equivalentes de carbonato de litio, 24% más que el año anterior. [volumen anual de ventas de litio](https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2026/06/08/11-37-39/2025%20Annual%20Report.pdf#page=110)

El resultado del cuarto trimestre fue más abrupto. SQM reportó ventas de 66.2 mil toneladas para Nova Andino Litio, 52% más que en el mismo trimestre de 2024, mientras la unidad internacional reportó 67.3 mil toneladas de concentrado de espodumeno atribuible. Son flujos distintos y una consulta de voz debe aclarar a qué producto y operación se refiere antes de responder con una cifra. [volúmenes del cuarto trimestre por unidad](https://ir.sqm.com/static-files/b30e61e9-840c-4413-910d-5dc432a12100#page=3)

La misma fuente informa que el precio medio realizado subió cerca de 14% trimestre contra trimestre hasta casi US$10 por kilogramo. Ese movimiento de mercado no demuestra que un sistema de asistencia haya mejorado el trabajo de una cuadrilla. Para evaluar el caso, mediría tiempo hasta hallar una instrucción vigente, respuestas corregidas por turno y derivaciones a supervisión, en lugar de extrapolar los ingresos corporativos a productividad de planta. [precio realizado y comentario de mercado](https://ir.sqm.com/static-files/b30e61e9-840c-4413-910d-5dc432a12100#page=3)

Una prueba útil conservaría la pregunta original, el contexto operativo disponible y la fuente que sustentó la respuesta. Si el operador pregunta por una condición de equipo, la respuesta debe distinguir manual, procedimiento vigente y lectura del activo. Una búsqueda rápida no debe sustituir la inspección física ni autorizar el reinicio de un equipo. La decisión final sigue perteneciendo a la persona responsable del área.

El contrafactual es importante. Si se elimina la voz y el operario ya consulta un terminal con rapidez, la inversión puede añadir mantenimiento y ruido sin reducir demora. Si las manos están ocupadas y la pregunta se repite en varios turnos, una consulta hablada puede ahorrar tiempo, siempre que identifique correctamente el equipo y devuelva una referencia verificable. Antes de extenderla, compararía tareas equivalentes por turno y registraría errores, latencia, ruido ambiental y pasos de seguridad que no deben automatizarse.

## Qué pediría antes de ampliar el servicio

Si el sistema identifica correctamente los vehículos y reduce minutos facturados, buscaría otra instalación con un régimen de espera parecido. Si la previsión acierta pero los camiones ya han salido, movería la consulta al punto de despacho. Si la mayor parte del error aparece en los viajes sin posiciones recientes, el siguiente gasto iría a mejorar la cobertura del dato. Las tres decisiones se pueden tomar sin suponer que la adopción prevista en 2022 llegó a generalizarse.

Al cerrar el piloto dejaría tres decisiones por escrito. Mantener la voz donde ahorra llamadas al personal que está en terreno. Comprar una mejor previsión donde el tablero ya se consulta a tiempo pero falla el orden de llegada. Revisar la distribución de cargas donde todos conocen las horas correctas y aun así compiten por un solo puesto. Cada renovación tendría que aportar su propio comprobante, desde el registro de consultas hasta la factura mensual del transportista.
