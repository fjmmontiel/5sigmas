---
title: "Logista: del código de barras a la ruta de reparto"
description: "Cómo NACEX pasa del registro del paquete al reparto y qué mide la entrega al primer intento."
date: 2026-12-03
date_modified: '2026-12-27'
lang: es
seo_title: "Logista: del código de barras a la ruta de reparto"
video_date: 2026-12-21
video: 28_logista-video.mp4
video_poster: 28_logista-video.jpg
video_title: "Logista: del código de barras a la ruta de reparto"
video_summary: "Cómo NACEX pasa del registro del paquete al reparto y qué mide la entrega al primer intento."
video_duration: PT131.1S
video_captions: 28_logista-video-visual-text.vtt
video_transcript: 28_logista-video-transcript.html
video_chapters:
- name: "Primero, la tienda que cierra"
  start: 0
  end: 11.033333
- name: "Antes de cargar la furgoneta"
  start: 11.033333
  end: 22.066667
- name: "Un paquete genera varias lecturas"
  start: 22.066667
  end: 32.9
- name: "Cinco entregas más a la primera"
  start: 32.9
  end: 43.933333
- name: "Los paquetes que quedan pendientes"
  start: 43.933333
  end: 54.966667
- name: "La recogida en un punto NACEX.shop"
  start: 54.966667
  end: 65.8
- name: "Una segunda vuelta más corta"
  start: 65.8
  end: 76.833333
- name: "El presupuesto del cambio"
  start: 76.833333
  end: 87.866667
- name: "El tamaño del grupo"
  start: 87.866667
  end: 98.533333
- name: "El beneficio de explotación"
  start: 98.533333
  end: 109.033333
- name: "El mercado español de paquetes"
  start: 109.033333
  end: 120.066667
- name: "Qué cambia al aceptar la ruta"
  start: 120.066667
  end: 131.1
video_takeaways:
  - "El horario de apertura puede cambiar el orden de las paradas."
  - "La entrega premium al primer intento pasó del 89 % al 94 %."
  - "Para aislar el efecto de la ruta conviene registrar los cambios del repartidor."
---

# Logista: del código de barras a la ruta de reparto

{{ include_html("snippets/analisis-de-empresas/logista/laboratorio.html", anim_shell="on") }}

*Corte de evidencia · 21 de diciembre de 2026*

Un repartidor tiene dos comercios en su lista. El comercio A cierra a las 10. El B abre a las 11. Ambos esperan un paquete y están cerca uno del otro. Si el vehículo llega a A antes del cierre, puede que tenga que esperar para encontrar abierto B. Si empieza por B, corre el riesgo de encontrar cerrado A. La distancia entre las dos puertas es pequeña. El tiempo que separa sus horarios puede decidir cómo encaja el reparto con el resto de la jornada.

La escena es hipotética. En NACEX, la empresa de mensajería urgente de Logista, Journey permite guiar al mensajero, agrupar recogidas y entregas y llamar al destinatario para concertar otra hora o ubicación. La empresa también ha descrito un proyecto de planificación que considera ventanas temporales. Para conocer su valor hay que seguir la propuesta de ruta hasta la entrega y contar el trabajo que requiere resolver las excepciones. [Logista, lanzamiento de Journey][L3] · [NACEX en EAE Business School][L4]

{{ include_html("snippets/analisis-de-empresas/logista/ruta.html", anim_shell="on") }}

## Una dirección también tiene horarios

Un acceso de carga y descarga de Meliana muestra otra dimensión del problema. La señal fotografiada establece un horario de laborables de 8 a 20. Quien tenga que detenerse allí necesita considerar esa condición además de la apertura del destinatario. Una dirección geocodificada sitúa un punto en el mapa. El acceso disponible puede cambiar con la hora, las condiciones de la vía y la actividad del comercio.

<figure>
  <img src="/assets/images/logista/meliana.jpg" width="1080" height="1789" style="width:min(100%, 340px);height:auto" loading="lazy" decoding="async" alt="Señal de carga y descarga en la plaza Major de Meliana con horario de 8 a 20 en días laborables">
  <figcaption><strong>Plaça Major de Meliana, Valencia.</strong> La señal fotografiada en 2018 ilustra una restricción de acceso. La imagen no acredita una parada de NACEX ni la vigencia actual del horario.<br><small><a href="https://commons.wikimedia.org/wiki/File:Senyal_de_c%C3%A0rrega_i_desc%C3%A0rrega_a_la_pla%C3%A7a_Major,_Meliana.jpg">Joanbanjo · Wikimedia Commons</a> · 2018-10-05 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

La señal es una referencia histórica del espacio público. No documenta una parada de NACEX ni demuestra que Journey incorpore esa restricción. Sirve para entender por qué una ruta trazada entre coordenadas necesita información adicional para convertirse en una secuencia realizable. Las condiciones vigentes en cada lugar deben comprobarse antes de utilizarlas para planificar.

Volvamos a los comercios A y B. Supongamos que A puede recibir a las 9:40 y B tiene personal disponible desde las 11. Una ruta que pase por A y después por otros clientes puede llegar a B cuando abra. Si los demás destinos están en otra zona, esa solución añade distancia o tiempo. La mejor secuencia depende de las demás entregas, de las recogidas pendientes y del coste de esperar.

Hay otra posibilidad. El mensajero puede llamar a B y preguntar si alguien autorizado puede recibir el paquete antes. Si el destinatario acepta, el repartidor dispone de una opción nueva. Si nadie puede atenderlo, la ventana sigue siendo la misma. La llamada consume tiempo y su resultado necesita quedar reflejado en la gestión del envío. Una propuesta de recorrido pierde validez si se basa en un acuerdo que todavía no existe.

## El paquete entra en el sistema

En 2012 NACEX ya describía terminales móviles con transmisión en línea y confirmaciones de entrega por correo electrónico y SMS. En diciembre de 2014 presentó Smart Delivery. El mensajero podía leer el código de barras con la cámara del teléfono y dejar disponible en tiempo real la prueba de entrega. La empresa también mencionaba perfiles de destinatario con historial y estimación de probabilidad de entrega. No explicaba cómo calculaba esa probabilidad. [NACEX, Smart Delivery, diciembre de 2014][L1]

El registro de un evento da una respuesta a una pregunta precisa. ¿Se recibió el paquete en la plataforma, se cargó en el vehículo o se entregó al destinatario? La información resulta útil cuando una persona consulta el estado de un envío y cuando el siguiente trabajador necesita conocer qué ha ocurrido. La predicción de una entrega futura requiere otros datos y una comprobación posterior de su acierto.

Scandit describe una etapa posterior del registro. Los franquiciados verificaban los paquetes recibidos y los conductores volvían a escanearlos al cargarlos. La aplicación Android integrada con su tecnología permite leer varios códigos a la vez y destacar en pantalla los paquetes previstos para una parada. En el caso comercial del proveedor, la lectura resulta más de dos veces más rápida que con los dispositivos dedicados anteriores. [Scandit, caso NACEX][L2]

El proveedor comunica más de cinco millones de códigos escaneados al mes. En la sección de resultados sitúa el uso de la aplicación por encima del 70 % de los conductores de franquicias, alrededor de mil personas. Su resumen inicial habla de franquiciados. La diferencia de denominador aconseja conservar la descripción específica de cada apartado. Un mismo paquete puede generar varias lecturas durante el recorrido. Los códigos escaneados permiten dimensionar la captura de datos y no ofrecen un recuento de entregas únicas.

La comparación de velocidad se refiere a escanear. Si identificar los paquetes de la parada requiere menos tiempo, el conductor puede dedicar ese tiempo a otras tareas. Para calcular cuánto se acorta una jornada habría que medir cuántas lecturas se hacen, cuánto tarda cada una y qué otras actividades siguen limitando el reparto. Scandit no publica en el caso una muestra ni un protocolo que permita reproducir el resultado. Tampoco ofrece una reducción de kilómetros atribuible al escaneo.

## Journey acompaña al mensajero

Logista anunció Journey el 10 de mayo de 2022. NACEX había publicado su presentación unos días antes. La aplicación guía los procesos de recogida y entrega, geocodifica direcciones y agrupa automáticamente las visitas. La compañía menciona aprendizaje automático y realidad aumentada entre las tecnologías empleadas. El anuncio no asigna cada función a un modelo concreto ni publica el número de rutas que utilizan la herramienta. [Logista, Journey, mayo de 2022][L3] · [NACEX, presentación de Journey][L10]

La función de llamada ilustra cómo se combina la propuesta digital con el criterio de quien está en la calle. Si B acepta una entrega antes de las 11, el mensajero puede comunicar el cambio acordado. Para evaluar el resultado habría que comprobar si la nueva hora quedó disponible para quienes intervienen en el envío y si finalmente se cumplió. La posibilidad de llamar está documentada. La actualización automática de todos los sistemas a partir de esa llamada carece de confirmación en el anuncio.

Una dirección mal localizada puede alterar una propuesta de ruta. También puede hacerlo una entrega que aún no está disponible en la plataforma cuando sale el vehículo. En el primer caso, corregir la ubicación ayuda a encontrar el destino. En el segundo, el paquete puede necesitar otro recorrido. Contar ambos como fallos del planificador impediría entender qué parte del proceso requiere atención.

La cobertura de Journey es una pregunta distinta de la dimensión de la red. En 2022 NACEX comunicaba más de 2.000 vehículos y 33 plataformas. En febrero de 2026 Logista hablaba de más de 2.600 vehículos, 35 plataformas y más de 300 franquicias. También citaba más de 4.000 puntos NACEX.shop en España y Portugal. Son magnitudes de la red en fechas diferentes. El comunicado no indica cuántos de esos vehículos reciben propuestas de Journey o cuántos envíos pasan por su planificación. [Logista, red NACEX, febrero de 2026][L11]

## Cómo se prepara una ruta

En agosto de 2023 Paco Ontiveros, de Transformación Digital de NACEX, describió un proyecto de preparación de rutas en un informe de EAE Business School. El texto explica el uso de agrupamiento y del problema de rutas de vehículos con ventanas temporales, conocido por las siglas inglesas VRPTW. El agrupamiento reúne clientes por ubicación, demanda y preferencias. La planificación considera tiempo, distancia, tráfico, capacidad y coste. [EAE Business School, caso NACEX, p. 26][L4]

El nombre VRPTW identifica un problema de optimización. Hay que asignar visitas a vehículos y ordenar el recorrido atendiendo a las ventanas de cada destino. Existen métodos convencionales que buscan soluciones a ese problema. Una predicción aprendida del tráfico o de la demanda podría alimentar el cálculo, pero su aportación tendría que medirse por separado. La denominación del algoritmo de rutas no demuestra por sí sola que exista un modelo entrenado.

El responsable de NACEX señala que la dispersión de los clientes y la densidad de paradas cambian entre zonas. Una agencia rural puede recorrer muchos kilómetros entre dos entregas. En una zona urbana, las calles, los accesos y la disponibilidad de espacio para detenerse pueden condicionar visitas próximas. Ajustar el método a cada contexto requiere conocer qué restricciones tienen importancia real para los conductores.

El texto de EAE describe un proyecto ejecutado. Carece de cifras de cobertura y aceptación de las rutas propuestas. Tampoco establece si el motor descrito es el mismo que utiliza Journey. En su blog de 2026, Logista vuelve a mencionar el uso de aprendizaje automático y análisis predictivo para calcular rutas en el contexto de NACEX. Su informe de sostenibilidad del ejercicio cita la optimización de rutas entre las aplicaciones de IA del grupo. Ninguna de esas descripciones publica un resultado comparable por ruta. [Logista, última milla, 2026][L12] · [Logista, sostenibilidad FY26, pp. 140–141][L5]

Para separar las aportaciones habría que comparar al menos la planificación habitual y la propuesta optimizada sobre el mismo conjunto de envíos. Si el sistema utiliza previsiones aprendidas, una comparación adicional mantendría el optimizador y cambiaría solo la previsión. Así se podría observar si el resultado mejora porque se asignan mejor las visitas, porque se estima mejor la duración o porque cambió la información de entrada.

{{ include_html("snippets/analisis-de-empresas/logista/primera-entrega-nacex.html", anim_shell="on") }}

## La plataforma también decide cuándo sale el paquete

En octubre de 2025 Logista comunicó que Körber había terminado la implantación de un clasificador en la plataforma de NACEX en Santo Tirso, cerca de Oporto. La instalación dispone de 32 salidas, recirculación automática y lectura de códigos por cinco caras. La capacidad comunicada es de 6.000 envíos por hora. La plataforma se amplió a 2.150 metros cuadrados. [Logista, Santo Tirso, octubre de 2025][L6]

{{ include_html("snippets/analisis-de-empresas/logista/unidades.html", anim_shell="on") }}

Una cifra de capacidad expresa cuánto puede procesar la instalación bajo las condiciones consideradas. Para conocer su utilización real hacen falta registros del volumen que pasa por hora, los tiempos de parada y los envíos que requieren tratamiento adicional. Una plataforma capaz de clasificar más paquetes puede facilitar la salida de los vehículos. El efecto sobre la primera entrega dependerá también de cuándo estén disponibles los paquetes y de los horarios de destino.

El clasificador actúa antes de que el conductor complete la ruta. Si se reduce la espera en la plataforma, el vehículo puede salir con más margen para llegar al comercio A antes de las 10. Ese resultado no demuestra que el planificador haya encontrado una secuencia mejor. De forma similar, una ruta bien ordenada puede llegar tarde si la mercancía sale de la plataforma después de lo previsto.

La integración técnica entre el clasificador, la captura móvil y el motor de rutas requiere su propia evidencia. Las fuentes permiten identificar las tres intervenciones, pero no describen una arquitectura común que atribuya sus resultados a un único sistema. Para la dirección de operaciones, la distinción ayuda a localizar dónde se acumula la espera y qué inversión podría reducirla.

## Qué dice el 94 %

Logista comunicó una efectividad de primera entrega del 94 % para los servicios premium de NACEX en FY2026, frente al 89 % de FY2025. El objetivo era el 93 %. Para los servicios no premium, el informe fija un objetivo del 87 %. El dato publicado del 94 % corresponde a la categoría premium. La empresa describe un control diario de la hora límite de disponibilidad de mercancía en la plataforma, relacionado con la llegada de las rutas. [Logista, sostenibilidad FY26, p. 119][L9]

{{ include_html("snippets/analisis-de-empresas/logista/premium.html", anim_shell="on") }}

El aumento de 89 a 94 representa cinco puntos porcentuales. En un conjunto hipotético de mil envíos premium con la misma definición, pasar de una tasa a la otra equivaldría a pasar de 110 a 60 envíos sin entrega en el primer intento. La diferencia sería de 50 envíos. El cálculo ilustra la escala del indicador y no establece que el planificador evitara esas visitas. Para eso haría falta conocer la exposición al sistema y las demás condiciones de cada envío.

También importa qué sucede después de un primer intento fallido. Algunos paquetes pueden entregarse en un punto de recogida acordado. Otros requieren una visita posterior o vuelven a la plataforma. Una tasa de primera entrega resume el resultado inicial. El coste de los casos restantes depende de cuántas acciones adicionales se necesitan y de quién las realiza.

En FY2026, según Logista, el 8 % de los envíos de comercio electrónico de NACEX se entregó en puntos NACEX.shop. La cifra se refiere a e-commerce. Una mayor proporción de puntos puede concentrar varios paquetes en una parada y cambiar la probabilidad de encontrar al destinatario. La comparación entre ejercicios necesita mantener visible esa mezcla de servicios y destinos. [Logista, sostenibilidad FY26, p. 119][L9]

## La economía de volver a visitar

Consideremos una ruta hipotética con cien entregas a comercios. Diez no pueden completarse en la primera visita. Supongamos que cada caso requiere una segunda visita con un coste incremental medio de 3 euros, incluidos tiempo y desplazamiento. El coste adicional sería de 30 euros. Si una mejor información sobre horarios permitiera completar seis de esas diez entregas durante la primera vuelta, quedarían cuatro segundas visitas y un coste de 12 euros.

La diferencia bruta sería de 18 euros por cada cien entregas bajo esos supuestos. Para conseguirla, el mensajero puede haber dedicado tiempo a llamadas o haber recorrido más kilómetros para respetar ventanas horarias. Si esas acciones cuestan 10 euros adicionales en conjunto, el saldo sería de 8 euros antes del coste del sistema. Si cuestan 22 euros, el saldo sería negativo en 4 euros. La decisión depende del recorrido completo y de la frecuencia con que se repita la situación.

Los 3 euros por visita son una simplificación. Una segunda visita en la misma calle puede añadir poco tiempo si coincide con otra entrega. Una visita aislada en otra zona puede consumir una parte significativa de la jornada. Para calcular el coste real convendría observar minutos, kilómetros y recursos utilizados. Si el vehículo tenía capacidad libre, el coste inmediato puede diferir del que tendría abrir una ruta adicional.

El coste también se reparte entre participantes. Una franquicia puede asumir el tiempo del conductor, mientras que la plataforma y la aplicación tienen costes en otra parte de la organización. Para valorar el resultado económico de Logista habría que conocer qué partidas soporta cada parte y cómo se trasladan mediante contratos o tarifas. Un ahorro de tiempo del conjunto no se convierte automáticamente en el mismo importe de margen para el grupo.

En el caso de A y B, llamar antes a B puede ahorrar una segunda visita si existe una alternativa aceptada. La llamada puede resultar inútil si el comercio mantiene su horario y el resto de la ruta tampoco permite esperar. Un registro de las razones de cambio ayudaría a separar las excepciones resueltas de las que simplemente se trasladan a otro momento.

## Del coste de ruta a las cuentas de Logista

En el ejercicio comprendido entre octubre de 2025 y septiembre de 2026, Logista declaró ingresos de 13.837 millones de euros y ventas económicas de 1.840 millones. La compañía define las ventas económicas como ingresos ordinarios menos aprovisionamientos. El beneficio de explotación ajustado fue de 391 millones, un 3,3 % más, mientras que el beneficio de explotación fue de 317 millones, un 0,4 % menos. La conciliación incluye costes de reestructuración y amortización de activos derivados de adquisiciones. [Logista, resultados FY26, pp. 3 y 6][L7]

{{ include_html("snippets/analisis-de-empresas/logista/capital-publicado.html", anim_shell="on") }}

Las ventas económicas del transporte en Iberia alcanzaron 762 millones de euros, un 4,2 % más que en el ejercicio anterior. El segmento incluye actividades distintas de la mensajería urgente. Logista comunicó un crecimiento de un dígito alto para las ventas económicas del negocio courier y lo atribuyó principalmente al aumento de expediciones en España. Un mayor volumen puede repartir costes fijos entre más envíos y al mismo tiempo exigir capacidad adicional en ciertas zonas. Las cuentas publicadas no separan el efecto del planificador. [Logista, resultados FY26, pp. 5–8][L7]

El mercado español ofrece contexto sobre esa presión de volumen. La CNMC contabilizó 1.335 millones de paquetes en 2025, un 10 % más que en 2024. Los ingresos de paquetería fueron de 7.325 millones de euros. Son cifras del conjunto del sector. Un operador puede crecer a un ritmo distinto según sus clientes, servicios y zonas. [CNMC, informe del sector postal 2025][L8]

La escala específica de NACEX también requiere fecha. El informe anual de Logista de 2019 comunicó 24,94 millones de envíos de NACEX. La cifra permite situar el tamaño histórico de la actividad. No mide los envíos de FY2026 ni identifica cuántos recorridos utilizan el planificador. Los cinco millones de códigos mensuales del proveedor de escaneo tampoco sirven para actualizarla, porque una expedición puede generar varias lecturas. [Logista, informe anual 2019, p. 21][L13] · [Scandit, caso NACEX][L2]

## Una prueba por rutas comparables

Para evaluar la cobertura, Logista tendría que identificar el total de rutas elegibles, cuántas reciben propuestas del planificador y cuántas se ejecutan según lo propuesto. Una tasa de aceptación puede calcularse sobre las propuestas recibidas. Conviene registrar por separado las rutas modificadas y las rechazadas, así como las razones. Si un conductor cambia el orden por una calle cerrada, esa corrección forma parte del resultado operativo.

{{ include_html("snippets/analisis-de-empresas/logista/prueba.html", anim_shell="on") }}

Una prueba compararía jornadas equivalentes con planificación habitual y optimizada. Mantendría comparables el centro de salida, la disponibilidad de mercancía, los horarios, la carga, la densidad de destinos y la proporción de entregas en puntos de recogida. También tendría en cuenta el tráfico y las diferencias entre agencias. La medida central podría ser el coste por entrega completada, acompañado de kilómetros y minutos, puntualidad, intentos fallidos y carga de trabajo del mensajero.

La evaluación incluiría licencias, soporte y tiempo dedicado a revisar propuestas. Si el sistema reduce kilómetros pero aumenta los retrasos, habrá que valorar ambas consecuencias. Si el 94 % de primera entrega mejora por una salida más puntual de la plataforma, la contribución corresponde al cambio observado aguas arriba. Si las rutas con planificación optimizada reducen reintentos bajo condiciones equivalentes, habría una base más sólida para atribuir parte del beneficio al planificador.

La señal de Meliana y los horarios de A y B recuerdan que cada parada tiene condiciones propias. Una aplicación puede reunir datos y sugerir una secuencia. El mensajero necesita resolver los cambios que aparecen durante la jornada. El resultado que importa a Logista se observa cuando el paquete llega, se registra el intento y queda claro cuánto trabajo adicional hizo falta para completar la entrega.

## La coordenada debe llegar a la puerta correcta

Una dirección geocodificada solo ayuda si lleva al mensajero al acceso correcto. La escala de Logista hace que una mejora pequeña por envío pueda acumular valor, pero también multiplica el coste de un error repetido. En el ejercicio fiscal 2025 registró 1.809 millones de euros en ventas económicas, un 3 % más, y 13.536 millones de ingresos totales, mientras el EBIT ajustado bajó 1,9 % a 378 millones [resultados anuales de Logista](https://www.logista.com/en/home/media/press-releases/20251106.html). El crecimiento de actividad no demuestra por sí mismo que la planificación de rutas abarate una entrega.

La estructura importa al interpretar esas cifras. Logista Integral declara que la sociedad holding no opera directamente y que la actividad se desarrolla mediante su operadora y otras empresas del grupo [cuentas de Logista Integral](https://www.logista.com/content/dam/documents/logista-corporate/economic-financial-information/financial-reports/en/4.%20CCAA%20Logista%20Integral%20SA%20FY25%20ENG.pdf#page=45). Una métrica de dirección correcta debería conservar la unidad de envío, empresa operadora, tipo de servicio y zona. Si el modelo sugiere una coordenada y el operador la corrige antes de cargar, ese coste es distinto de un destino mal resuelto que obliga al conductor a buscar o volver.

La red declarada supera los 200.000 puntos de entrega y cubre seis países europeos, con negocios que incluyen farmacias, transporte de temperatura controlada y paquetería [estructura de distribución y sostenibilidad](https://www.logista.com/content/dam/documents/logista-corporate/informe-anual-qrs/en/7.%20Informe%20de%20Sostenibilidad%20Logista%202025%20-%20English.pdf#page=20). No se deben combinar estas rutas en un solo promedio sin distinguir restricciones. Un envío farmacéutico refrigerado tiene ventanas y trazabilidad distintas de una entrega de conveniencia. Una mejora media podría ocultar deterioro en el flujo con mayor riesgo operativo.

La alternativa a una geocodificación más compleja puede ser confirmar direcciones dudosas con el remitente antes del despacho. Para decidir, Logista debería comparar el porcentaje de destinos correctos antes de salida, minutos de búsqueda, kilómetros añadidos, entregas fallidas y contactos por cien envíos. El denominador debe ser entrega elegible y destino único, no número de escaneos. Si las correcciones previas bajan desvíos y fallos sin aumentar llamadas al cliente, la automatización aporta utilidad. Si el ahorro desaparece por excepciones o por confirmaciones tardías, una verificación simple en las direcciones de baja confianza puede ser más barata. Los resultados financieros publicados no aíslan todavía el impacto de Journey o de la geocodificación.

## La coordenada todavía tiene que llegar a la puerta

El [anuncio de NACEX sobre Journey](https://www.logista.com/es/home/media/press-releases/20220510.html) dice que la aplicación geocodifica direcciones y agrupa recogidas y entregas. Esa función puede preparar una secuencia, pero una coordenada asociada a un portal o acceso equivocado todavía obliga al mensajero a resolver el destino. La prueba útil separa la coincidencia inicial, la corrección antes de salir y la localización confirmada durante la ruta.

{{ include_html("snippets/analisis-de-empresas/logista/umbral-operativo.html", anim_shell="on") }}

Una dirección llega como texto, a veces con abreviaturas, numeración repetida o una entrada por una calle lateral. El geocodificador propone una posición y la planificación la usa para estimar la secuencia. Si la persona que prepara el recorrido ve una discrepancia antes de cargar el vehículo, puede corregirla o pedir un dato adicional al remitente. Si nadie la detecta, el desvío aparece más tarde, cuando el mensajero ya perdió tiempo buscando el portal o debe llamar al destinatario.

La gráfica plantea cien direcciones incluidas en una salida y distingue las verificadas en la ubicación correcta antes de planificar de las que requieren corrección previa. Los tres estados son supuestos y no describen NACEX ni Journey. El denominador no cuenta escaneos ni intentos de entrega. Una dirección puede recibir varias lecturas dentro de un mismo envío, por lo que la unidad adecuada es el destino único de una entrega elegible.

Una evaluación real guardaría el texto recibido, la coordenada propuesta, el grado de revisión disponible, la corrección del operador y la ubicación confirmada al llegar. También indicaría si el mensajero aceptó la secuencia o la cambió, por qué lo hizo y cuánto tiempo o distancia añadió la búsqueda. La fecha importa: una corrección disponible antes de cargar puede evitar un rodeo, mientras que la misma corrección recibida después del primer intento quizá solo prepare una segunda visita.

La métrica principal sería direcciones cuya posición se confirma correctamente antes de la salida por cada cien destinos elegibles. Como resultados separados se medirían minutos de búsqueda, kilómetros adicionales y entregas completadas en el primer intento. El comparador tendría que incluir rutas con igual densidad, centro, tipo de destino, franja de apertura y disponibilidad del paquete. Sin esa comparación, una tasa alta de direcciones correctas no demuestra que la aplicación haya mejorado la ruta.

La función ganaría apoyo si baja la corrección en calle y el tiempo de búsqueda sin trasladar el trabajo a una preparación manual más costosa. Se debilitaría si el mapa parece preciso pero los mensajeros siguen corrigiendo entradas en ruta, o si las direcciones difíciles quedan fuera del denominador. La geocodificación anunciada es una capacidad. La prueba de servicio empieza cuando una persona puede encontrar el punto de entrega y registrar qué pasó allí.

## También en la colección

- [Coordinar la operación a partir de sus hitos](08_aena.md)
- [Qué cambia cuando el trabajo de campo empieza con mejores datos](16_cellnex.md)
- [Quién presta el servicio después de registrar una petición](13_amadeus.md)

[L1]: https://blog.nacex.es/2014/nacex-agiliza-las-entregas-con-la-app-smart-delivery/ "NACEX, Smart Delivery, diciembre de 2014"
[L2]: https://www.scandit.com/resources/case-studies/nacex/ "Scandit, caso NACEX"
[L3]: https://www.logista.com/es/home/media/press-releases/20220510.html "Logista, NACEX Journey, 10 de mayo de 2022"
[L4]: https://marketing.eae.es/prensa/EAE%20AI_potencialidades_desafios.pdf#page=26 "Paco Ontiveros de NACEX en EAE Business School, 2023, p. 26"
[L5]: https://www.logista.com/content/dam/documents/logista-corporate/informe-anual-qrs/es/Informe%20de%20Sostenibilidad%20Logista%202026%20VF%202026-05-11.pdf#page=140 "Logista, sostenibilidad FY2026"
[L6]: https://www.logista.com/es/home/media/press-releases/20251021.html "Logista, clasificador de Santo Tirso, 21 de octubre de 2025"
[L7]: https://www.logista.com/content/dam/documents/logista-corporate/economic-financial-information/results-presentations/es/2026/1.%20Informe%20de%20Resultados%20FY26%20VF.pdf#page=3 "Logista, resultados FY2026"
[L8]: https://www.cnmc.es/prensa/informe-anual-postal-20260805 "CNMC, sector postal 2025"
[L9]: https://www.logista.com/content/dam/documents/logista-corporate/informe-anual-qrs/es/Informe%20de%20Sostenibilidad%20Logista%202026%20VF%202026-05-11.pdf#page=119 "Logista, primera entrega y NACEX.shop"
[L10]: https://blog.nacex.es/2022/nacex-optimiza-sus-entregas-con-la-aplicacion-journey/ "NACEX, Journey, 5 de mayo de 2022"
[L11]: https://www.logista.com/es/home/media/press-releases/20260206.html "Logista, red NACEX, febrero de 2026"
[L12]: https://www.logista.com/es/home/blog/20260427-Logistica-de-ultima-milla-para-ecommerce.html "Logista, logística de última milla, 2026"
[L13]: https://www.logista.com/content/dam/documents/logista-corporate/economic-financial-information/annual-reports/es/INFORME_ANUAL_2019.pdf#page=21 "Logista, informe anual 2019"
