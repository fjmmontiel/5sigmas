---
title: Arm · Cómo una CPU que pierde en MySQL gana al llenar el armario
seo_title: Arm y la IA · Rendimiento por chip y por armario de servidores
description: Qué mide la prueba de Arm AGI CPU frente a AMD EPYC 9755, cuánto depende de la memoria y qué debe ahorrar una empresa para recuperar la migración.
lang: es
date: '2026-12-22'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-22'
video_takeaways:
- Las regalías aportaron 2.613 millones de dólares en el ejercicio fiscal de 2026.
- La comparación por armario depende de la potencia nominal de los servidores.
- El comprador necesita conocer el coste de cada tarea resuelta a tiempo.
video: arm-video.mp4
video_poster: arm-video.jpg
video_title: Arm y la IA · Rendimiento por chip y por armario de servidores
video_summary: Qué mide la prueba de Arm AGI CPU frente a AMD EPYC 9755, cuánto depende de la memoria y qué debe ahorrar una empresa para recuperar la migración.
video_duration: PT132.4S
video_captions: arm-video-visual-text.vtt
video_transcript: arm-video-transcript.html
video_chapters:
- name: "La ventaja cambia de lado"
  start: 0
  end: 11.033333
- name: "La mezcla de tareas cambia el resultado"
  start: 11.033333
  end: 22.066667
- name: "Cuatro cargas dentro del mismo modelo"
  start: 22.066667
  end: 33.1
- name: "La memoria cambia la densidad"
  start: 33.1
  end: 44.133333
- name: "¿Qué pasa si la CPU tarda la mitad?"
  start: 44.133333
  end: 55.166667
- name: "El precio de llegar tarde"
  start: 55.166667
  end: 66.2
- name: "El trabajo necesario para migrar"
  start: 66.2
  end: 77.233333
- name: "¿Qué parte de la factura desaparece?"
  start: 77.233333
  end: 88.266667
- name: "Dos formas de explicar el mismo crecimiento"
  start: 88.266667
  end: 99.3
- name: "De quién proceden los ingresos adicionales"
  start: 99.3
  end: 110.333333
- name: "Los contratos de licencia en detalle"
  start: 110.333333
  end: 121.366667
- name: "La previsión para la CPU de Arm"
  start: 121.366667
  end: 132.4
---

# Arm · Cómo una CPU que pierde en MySQL gana al llenar el armario

{{ include_html("snippets/analisis-de-empresas/europa/arm/laboratorio.html", anim_shell="on") }}

**Corte de investigación · 22 de diciembre de 2026**

Por cada cien transacciones de MySQL que completó un procesador AMD EPYC 9755, el de Arm hizo 88 en la prueba que publicó Signal65. Al pasar del procesador al armario de servidores, el resultado se invirtió. El cálculo de Arm atribuye a su equipo 143 transacciones por cada cien del rival. Entre las dos cifras hay una decisión de ingeniería que también afecta a la cuenta de resultados de Arm. ¿Cuántas máquinas puede conectar un comprador antes de agotar la potencia eléctrica disponible? [Signal65, resultados por carga y modelo de potencia, tablas 2 y 3](https://signal65.com/wp-content/uploads/2026/10/Signal65-Lab-Insight_Scaling-Agentic-AI-with-Arm-AGI-CPU.pdf#page=10).

**Interpretación propia.** La primera CPU de centro de datos diseñada por Arm para venderla como producto pone a la empresa a competir por ese espacio. Su mejor argumento comercial aparece cuando el cliente tiene muchas tareas pendientes y un límite eléctrico que le impide instalar más equipos. En un servicio que pasa buena parte del día esperando respuestas de terceros, el comprador puede quedarse con la factura de migrar el software y aprovechar muy poco la capacidad nueva.

{{ include_html("snippets/analisis-de-empresas/europa/arm/mysql.html", anim_shell="on") }}

## Qué vende Arm cuando el cliente diseña su propio chip

Un fabricante que quiere incorporar un procesador a un producto puede adquirir derechos sobre tecnología de Arm. El diseño entra en un proyecto que todavía tendrá que superar pruebas, llegar a fabricación y encontrar compradores. Arm puede percibir ingresos por la licencia y después cobrar regalías a medida que se distribuyen los chips que incorporan su tecnología. El tiempo entre las dos cosas importa. Cambiar un diseño que aún está en desarrollo tiene un efecto muy distinto al de perder un contrato que ya alimenta millones de dispositivos. [Arm, resultados del ejercicio cerrado en marzo](https://newsroom.arm.com/news/arm-q4-fye26-results) y [carta del segundo trimestre fiscal de 2027](https://investors.arm.com/static-files/0b5baa2e-fc47-4d05-b724-e49de7bd4356#page=2).

En los doce meses terminados el 31 de marzo de 2026, Arm ingresó 4.920 millones de dólares. Las regalías aportaron 2.613 millones y las licencias y otros ingresos, 2.307 millones. En 2025 esas dos partidas habían sumado 4.007 millones. La diferencia de 913 millones se repartió casi por igual entre las dos líneas. Las regalías aumentaron en 445 millones y la otra partida creció en 468 millones. El peso de las regalías en la facturación bajó ligeramente, del 54,1 % al 53,1 %, mientras su importe crecía. [Arm, desglose de ingresos presentado ante la SEC, nota 4](https://www.sec.gov/Archives/edgar/data/1973239/000197323926000097/R13.htm).

{{ include_html("snippets/analisis-de-empresas/europa/arm/ingresos.html", anim_shell="on") }}

### De dónde salieron los 913 millones adicionales

La misma nota contable permite mirar el crecimiento desde el otro lado del contrato. Los ingresos de clientes externos pasaron de 3.184 a 3.421 millones de dólares. Los correspondientes a partes vinculadas pasaron de 823 a 1.499 millones. Por tanto, de cada cien dólares de aumento de la facturación, unos 74 procedieron de partes vinculadas. Es el resultado de dividir 676 entre 913. La clasificación describe la relación entre las partes que contratan. Por sí sola dice poco sobre qué aplicación ejecuta el dispositivo final.

{{ include_html("snippets/analisis-de-empresas/europa/arm/capital-publicado.html", anim_shell="on") }}

En las licencias y otros ingresos se ve mejor la razón de esa cautela. Dentro de esa partida, los clientes externos pasaron de 1.421 a 1.298 millones, una caída de 123 millones. Las partes vinculadas pasaron de 418 a 1.009 millones, un aumento de 591 millones. Un analista que solo hubiera leído el crecimiento agregado habría llegado a una conclusión equivocada sobre la dirección de las ventas de licencias al cliente externo. En regalías sí crecieron ambos grupos. [Nota 4, columnas de clientes externos y partes vinculadas](https://www.sec.gov/Archives/edgar/data/1973239/000197323926000097/R13.htm).

Esa diferencia condiciona cómo seguir el lanzamiento del procesador. Si el fabricante de un equipo compra un diseño, asume el trabajo de integrarlo en su propio silicio. Si compra la CPU de Arm, recibe un componente que tiene que encajar en una placa, una configuración de memoria y un presupuesto de refrigeración. Una parte del trabajo cambia de manos. Para entender la rentabilidad de ese cambio habrá que observar cuánto cuesta entregar y mantener cada unidad, además del importe de la venta.

## Meta y el trabajo que queda entre dos respuestas del modelo

El 24 de marzo de 2026, una semana antes del cierre del ejercicio, Arm presentó su AGI CPU con Meta como socio principal de desarrollo. Arm ya ofrecía desde propiedad intelectual hasta conjuntos de componentes de cómputo integrados. Con el nuevo producto entra en la entrega de procesadores de diseño propio para centros de datos. El anuncio identifica al diseñador y al socio con el que desarrolló la plataforma. La fabricación física de las obleas es otra actividad dentro de la [cadena del chip](../../series/ai-accelerator-supply-chain/04-diseno-ip-mascaras.md). [Presentación de Arm y Meta](https://newsroom.arm.com/news/arm-agi-cpu-launch).

Pensemos en una tarea concreta. Una desarrolladora pide a un agente que encuentre el cambio que rompió una prueba de software. El modelo propone dónde mirar. Un proceso abre una copia del repositorio, busca los ficheros, prepara un entorno aislado y ejecuta la prueba. El resultado vuelve al modelo, que propone una corrección. La aplicación tiene que aplicar el parche, repetir la prueba y conservar suficiente información para explicar el cambio. Cada vuelta añade trabajo fuera del modelo.

Durante una de esas vueltas, el acelerador puede terminar de generar texto antes de que haya un entorno disponible para probarlo. Un segundo agente puede estar esperando que un servicio remoto le envíe un fichero. Un tercero ya tiene el fichero y está compilando. Añadir CPU ayuda de forma distinta a los tres. El primero necesita capacidad para iniciar el entorno, el segundo depende de la respuesta remota y el tercero utiliza el procesador mientras compila. Esa diferencia explica por qué conviene separar las colas incluso cuando las tres tareas aparecen bajo el mismo botón del producto. [Arm, componentes de una carga de agentes](https://newsroom.arm.com/news/arm-agi-cpu-agentic-benchmarks).

{{ include_html("snippets/analisis-de-empresas/europa/arm/esperas.html", anim_shell="on") }}

### Cuánto valen cuatro segundos

En un ejemplo hipotético, una tarea secuencial tarda veinte segundos. Ocho transcurren ejecutando trabajo en la CPU y doce en otras etapas. Si se reduce a la mitad la parte de CPU, quedan dieciséis segundos. El usuario gana cuatro y el servicio puede completar un 25 % más de tareas por unidad de tiempo si cada tarea espera a que termine la anterior. Al repetir la cuenta con solo dos segundos de CPU, la mejora se queda en un segundo de los veinte.

En producción, las tareas suelen solaparse. Mientras una espera, otra puede ocupar el mismo procesador. El dato que pediría al equipo de operaciones es el tiempo que transcurre entre el momento en que una tarea está preparada para ejecutarse y el instante en que de verdad recibe CPU. Si esa cola crece a la hora de mayor demanda, instalar más capacidad puede acortar incluso la espera de los agentes que usan pocos milisegundos de procesador. Si la cola permanece vacía, buscaría primero en otro tramo.

## Quién aprovecha el tiempo libre del servidor

El equipo de publicidad de Meta describe cómo [aprovecha capacidad de inferencia disponible](https://engineering.fb.com/2026/10/12/ml-applications/turning-opportunistic-ai-inference-capacity-into-better-ads-recommendations/) para mejorar las recomendaciones. Es un buen ejemplo de por qué merece la pena preguntar qué tarea se ejecutaría si el servicio principal terminara antes. El artículo de ingeniería describe el uso de capacidad ocasional. Queda por demostrar qué parte de ese trabajo podría asumir una AGI CPU en una instalación determinada.

<figure>
  <img src="/assets/images/arm/contexto.jpg" width="1280" height="853" loading="lazy" decoding="async" alt="Filas de bastidores de servidores en un centro de datos">
  <figcaption>Bastidores de servidores en un centro de datos. Para calcular el ahorro por servidor en una comparación de procesadores, importa saber si el trabajo liberado cabe en otra máquina o si hay que mantener encendido todo el bastidor.<br><small><a href="https://commons.wikimedia.org/wiki/File:Datacenter_Server_Racks_(22370909788).jpg">Carl Lender</a> · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a></small></figcaption>
</figure>

Imaginemos que un servicio prepara cada madrugada un índice de búsqueda para cien tiendas. Las tiendas abren a las ocho. La máquina actual termina a las siete y la candidata acaba a las cinco. Si los precios se actualizan una sola vez, los clientes de las ocho verán el mismo catálogo. Las dos horas adicionales solo adquieren valor comercial si permiten servir a más tiendas, incorporar una nueva entrega de precios o retirar máquinas que de otro modo habría que mantener.

Ahora supongamos que el proveedor entrega otra lista a las seis y media. Reconstruir el índice tarda una hora. En ese caso hay una ventaja comprobable. El equipo puede medir cuántos clientes encuentran el precio correcto desde la apertura y cuántos pedidos hay que rectificar. Para atribuir el efecto al procesador habría que repetir la actualización en la máquina anterior, que quizá pueda aplicar solo las diferencias en unos minutos.

La [ficha de producto](https://www.arm.com/static/az/pdf/product-brief/arm-agi-cpu-product-brief.pdf#page=1) y el [anuncio presentado a la SEC](https://investors.arm.com/node/7946/html) describen una configuración de hasta 136 núcleos. Si llegan veinte trabajos independientes que solo pueden ocupar un núcleo cada uno, la cola se vacía antes de repartir trabajo a los demás. Conviene pedir el historial de concurrencia del servicio junto a las especificaciones del chip. Una media diaria escondería precisamente la hora en que coinciden las actualizaciones.

## Cómo se construyó la cifra de 1,99 veces

Arm ejecutó las pruebas en sus instalaciones. Signal65 siguió las ejecuciones en remoto, analizó los registros y reconstruyó los cálculos. Arm encargó el estudio. La revisión ofrece una forma de seguir el recorrido desde los resultados que salieron de las máquinas hasta las cifras publicadas. El paso al armario completo se hizo con un modelo de potencia nominal. El informe separa esos dos niveles de evidencia en el [apéndice de verificación y en sus limitaciones](https://signal65.com/wp-content/uploads/2026/10/Signal65-Lab-Insight_Scaling-Agentic-AI-with-Arm-AGI-CPU.pdf#page=10).

La hipótesis parte de un armario con 24 kW y reserva alrededor de un 8 % para red y distribución eléctrica. Cada servidor tiene dos procesadores. Para AMD, la cuenta asigna 1.700 W a la máquina completa. En la variante de Arm que ejecutó MySQL asigna 1.050 W. La cifra incluye memoria, entrada y salida, chasis y refrigeración. Un presupuesto de algo más de 22 kW permite instalar trece servidores de la primera configuración y veintiuno de la segunda. Los dos procesadores de cada máquina se cancelan al calcular la proporción. Queda 21 dividido entre 13.

Multiplicar 0,88 por esa proporción da cerca de 1,42. La tabla del laboratorio publica 1,43 con sus datos de partida. La pequeña diferencia al rehacer la cuenta con los números redondeados merece conservarse. Sirve para distinguir la precisión con la que podemos reproducir el resultado de la precisión con la que lo presenta el informe. Para neutralizar una desventaja por chip del 12 % hace falta instalar algo más de un 13,6 % de procesadores adicionales. Con trece servidores de referencia, catorce se quedan cortos y quince ya superan ese umbral.

{{ include_html("snippets/analisis-de-empresas/europa/arm/pruebas.html", anim_shell="on") }}

### Un promedio de siete trabajos muy diferentes

En dos de las siete pruebas Arm obtiene un valor por chip inferior a uno. Son MySQL, con 0,88, y el buscador vectorial Milvus, con 0,95. En el otro extremo está fastText, que entrena representaciones de palabras en CPU. Llega a 1,97 por chip y 3,19 por armario. Para quien opera un servicio de búsqueda documental, el extremo superior de la gráfica puede tener poco peso en la tarea que tiene que financiar. [Signal65, descripción de las cargas y resultados](https://signal65.com/wp-content/uploads/2026/10/Signal65-Lab-Insight_Scaling-Agentic-AI-with-Arm-AGI-CPU.pdf#page=4).

Seis cocientes se construyen a partir del trabajo ejecutado en un intervalo. Para Terminal-Bench se divide el tiempo de AMD entre el de Arm, de modo que un número mayor que uno siga indicando ventaja de Arm. La prueba utiliza 72 tipos de tarea y 128 copias simultáneas. En SWE-bench se reproduce el trabajo de 259 tareas. Las dos usaron la variante de 128 núcleos de Arm. Las otras cinco pruebas usaron la de 136. El informe atribuye la diferencia a la disponibilidad de los sistemas durante el ensayo.

Esto importa al interpretar el 1,99. La media aritmética da el mismo peso al entrenamiento de fastText que al trabajo de la base de datos. Si quitamos únicamente fastText para medir la sensibilidad del promedio, los seis resultados publicados restantes suman 10,73. Divididos entre seis dan 1,79. La operación ilustra cuánto puede cambiar la media al cambiar el conjunto de pruebas. Un comprador con registros de su servicio puede hacer algo mejor y reproducir la secuencia de llamadas con sus propias proporciones.

En vLLM el laboratorio apartó el cálculo del modelo para aislar el trabajo de la CPU que atiende las solicitudes. El resultado de 1,88 por armario responde a una pregunta sobre ese trabajo auxiliar. Para afirmar cuánto tarda el modelo en devolver el primer token hay que volver a introducir el cálculo y medir la espera de extremo a extremo. También cambia la configuración de AMD, que en esa prueba tiene desactivada la ejecución de varios hilos por núcleo. El estudio explica la elección en la nota de la tabla de cargas.

## El presupuesto oculto en la memoria

El modelo asigna cuatro gigabytes por hilo de hardware. Con dos hilos por núcleo en el sistema AMD, la máquina de referencia queda cerca de dos terabytes de memoria, frente a uno en Arm. A la memoria se le atribuyen 336 W en el primer caso y 192 W en el segundo. Quien administra un servicio que necesita guardar un índice completo en cada nodo debería preguntar primero cuánto ocupa ese índice. Es posible que la capacidad mínima de cada servidor la decida el tamaño de los datos.

El propio laboratorio ofrece una segunda cuenta. Si se dimensiona la memoria por núcleo físico, el factor de densidad de la variante de 136 núcleos cae aproximadamente de 1,62 a 1,41. La media estimada de las siete cargas pasa de 1,99 a 1,81. Cambia una regla de dimensionamiento y con ella cambia lo que cabe en la misma sala. [Signal65, tabla 3 y sensibilidad a la memoria](https://signal65.com/wp-content/uploads/2026/10/Signal65-Lab-Insight_Scaling-Agentic-AI-with-Arm-AGI-CPU.pdf#page=11).

{{ include_html("snippets/analisis-de-empresas/europa/arm/memoria.html", anim_shell="on") }}

Un índice que cabe en la memoria de una máquina puede exigir varias si se reduce la capacidad individual. En ese caso hay que enviar la consulta a más de un nodo, esperar sus respuestas y reunirlas. La solicitud quedará condicionada por el nodo que tarde más. Esta es una hipótesis para probar con datos de la instalación. Una prueba útil cargaría el mismo índice en los dos sistemas, comprobaría que las búsquedas devuelven resultados equivalentes y anotaría la memoria que queda libre al alcanzar la concurrencia habitual.

## Cuántas respuestas útiles compra un kilovatio hora

La cifra de rendimiento por armario depende de qué cabe físicamente en la sala. El catálogo de Open Compute Project permite comparar dos implementaciones de Open Rack V3, la de [Rittal](https://www.opencompute.org/marketplace/facilities-physical-infrastructure/rittal-open-rack-v3-orv3/) y la de [Eaton](https://www.opencompute.org/marketplace/facilities-physical-infrastructure/eaton-open-rack-v3-orv3/). Antes de trasladar el cálculo a un presupuesto, pediría al operador que dibujara dónde irían los servidores, los equipos de red y la distribución eléctrica. Si la alimentación disponible se agota a media altura, los huecos superiores quedan fuera de la cuenta.

La potencia nominal ayuda a dimensionar la instalación. Para estimar la factura eléctrica pediría el consumo medido durante la ejecución, las esperas y el tiempo que permanece encendido el equipo de reserva. La [metodología de SPECpower](https://www.spec.org/power/docs/SPEC-Power_and_Performance_Methodology.pdf#page=7) ofrece una referencia para pensar en distintos niveles de carga. El ejercicio de Signal65 tiene su propia metodología y sus cifras deben leerse dentro de ella.

Para la parte de inferencia, [MLCommons](https://mlcommons.org/benchmarks/inference-datacenter/) publica pruebas de centro de datos y detalla [criterios específicos según el modelo](https://docs.mlcommons.org/inference/benchmarks/). Tomaría de ahí una precaución práctica. Fijaría de antemano qué precisión necesita el comprador y hasta qué instante acepta una respuesta. A continuación conservaría en el consumo toda la energía de las peticiones fallidas y excluiría sus respuestas del trabajo útil.

En este ejercicio inventado, dos sistemas consumen diez kilovatios hora cada uno durante el ensayo. El primero entrega 900 respuestas útiles. El segundo termina 1.200, aunque algunas llegan tarde. Con 300 respuestas tardías ambos entregan 90 resultados útiles por kilovatio hora. Las cantidades sirven para calcular el punto de empate y no proceden de una medición de Arm o AMD.

{{ include_html("snippets/analisis-de-empresas/europa/arm/decision.html", anim_shell="on") }}

Una última comprobación consiste en repetir la prueba con un servidor fuera de servicio. Si las peticiones se redistribuyen y aparecen retrasos, anotaría el coste de mantener una máquina de reserva en cada alternativa. El comprador paga esa capacidad durante todo el contrato aunque solo la utilice unas horas. En una instalación pequeña, añadir un único servidor de reserva puede cambiar la oferta ganadora.

## El pedido, la entrega y el coste de cambiar

En la carta del trimestre cerrado el 30 de septiembre de 2026, Arm comunicó pedidos de varios clientes con horizonte hasta 2027. Situó las primeras entregas comerciales en el cuarto trimestre de su ejercicio fiscal de 2027 y recogió los planes de Oracle Cloud Infrastructure para ofrecer instancias en 2027. También mantuvo una expectativa de hasta 2.000 millones de dólares de ingresos por la CPU entre los ejercicios fiscales de 2027 y 2028. Son tres momentos distintos. Un pedido ayuda a planificar capacidad, una entrega permite empezar a medir el uso en el cliente y la cifra de ventas seguirá pendiente de los resultados de esos ejercicios. [Carta de Arm a los accionistas, páginas 2 y 3](https://investors.arm.com/static-files/0b5baa2e-fc47-4d05-b724-e49de7bd4356#page=2).

Para una empresa que se plantea trasladar un servicio, el primer gasto puede llegar bastante antes de recibir un servidor. Hay que comprobar si el entorno de ejecución, las bibliotecas nativas, las imágenes de contenedor y las herramientas de diagnóstico están disponibles para la arquitectura nueva. Aun con el servicio funcionando, mantener dos versiones durante la transición exige tiempo de ingeniería. El informe de Signal65 deja fuera los precios de las instancias en la nube y la utilización del acelerador. Esas dos partidas pueden decidir la compra. [Signal65, límites del estudio](https://signal65.com/wp-content/uploads/2026/10/Signal65-Lab-Insight_Scaling-Agentic-AI-with-Arm-AGI-CPU.pdf#page=12).

### Cuándo compensa mantener las dos versiones

Supongamos que adaptar y probar el servicio cuesta 120.000 euros. Cada mes, el nuevo despliegue evitaría 15.000 euros de gasto en infraestructura, pero añadiría 5.000 de operación. Con 10.000 euros mensuales netos se recupera la inversión en doce meses. Si solo se puede retirar la mitad de la infraestructura prevista porque otro producto sigue utilizándola, el ahorro bruto baja a 7.500 euros. El equipo conserva el gasto adicional de operación y necesita 48 meses para recuperar el mismo desembolso. Son supuestos de cálculo propios. Ninguna de esas cantidades es una tarifa de Arm.

{{ include_html("snippets/analisis-de-empresas/europa/arm/retorno.html", anim_shell="on") }}

El responsable de compras puede verificar esa cuenta con una pregunta muy concreta. ¿Qué factura desaparece el mes que viene si se completa el traslado? Si el contrato del centro de datos exige seguir pagando el espacio hasta la siguiente renovación, el beneficio inmediato puede consistir en atender más demanda dentro del contrato actual. Para reconocer ese valor pediría el coste y la fecha de la ampliación que se evita. Contar también el ahorro de cancelar ese mismo espacio duplicaría el beneficio.

## Una CPU rápida no elimina el trabajo de migración

Signal65 estima 1,99 veces más rendimiento por rack para Arm AGI CPU frente a AMD EPYC 9755 en siete cargas, con densidad calculada bajo un límite de potencia. El [estudio de octubre de 2026](https://signal65.com/wp-content/uploads/2026/10/Signal65-Lab-Insight_Scaling-Agentic-AI-with-Arm-AGI-CPU.pdf#page=10) declara que se realizó en colaboración con Arm y que Arm lo encargó. La cifra es modelada, no una prueba independiente del servicio del comprador. Antes de decidir, el equipo debe saber cuánto trabajo de software y operación requiere mover cada carga a la nueva arquitectura.

{{ include_html("snippets/analisis-de-empresas/europa/arm/umbral-operativo.html", anim_shell="on") }}

La decisión de compra empieza con una carga que realmente ejecuta el servicio, no con el promedio de siete pruebas. Ingeniería revisa dependencias, bibliotecas, extensiones y herramientas de observabilidad. Luego adapta el contenedor o compila el código y ejecuta pruebas funcionales y de rendimiento. Operaciones valida despliegue, monitorización, recuperación y soporte. Si una biblioteca crítica no está disponible o el proveedor no cubre el componente, la migración puede quedar bloqueada aunque el procesador muestre una ventaja en laboratorio.

El gráfico es hipotético y mide horas de ingeniería por carga migrada y validada. Cambia la compatibilidad de software, no el rendimiento del estudio de Signal65. Una carga con dependencias nativas puede pasar con compilación y prueba básicas. Un servicio con una extensión especializada exige cambios y validación adicional. Una dependencia sin soporte requiere encontrar reemplazo, volver a probar y decidir si la migración se pospone. No son horas publicadas por Arm ni una estimación de un comprador específico.

La prueba comparativa debería ejecutar las cargas propias con igual calidad de servicio, datos, concurrencia y límites de potencia. Debe conservar consumo medido, rendimiento útil, errores, utilización, precio del sistema, licencias y horas de portado. El informe de rack no reemplaza estas medidas: modela densidad con supuestos y un conjunto limitado de cargas. El coste de migración también incluye convivencia temporal con dos arquitecturas y preparación del equipo operativo.

El umbral de avance debe exigir que software crítico pase pruebas de corrección y que el ahorro o capacidad útil compense la ingeniería y el coste de operación. Si falla una dependencia, se mantiene la carga en el sistema actual o se cambia el plan de compra. La conclusión cambiaría con una prueba reproducible del comprador que muestre tareas útiles por coste total, consumo real y compatibilidad en producción. Hasta tenerla, 1,99 veces es una referencia modelada, no garantía económica.

## Cuánto trabajo adicional cabe en el mismo bastidor

Arm AGI CPU se debe evaluar en la tarea que mantiene ocupado al agente entre una petición y su siguiente respuesta. El procesador ejecuta Python, coordina herramientas, consulta datos y sostiene servicios de ejecución mientras una GPU genera tokens. Arm identifica el producto como un SoC de centro de datos con hasta 136 núcleos Neoverse V3, doce canales DDR5 y TDP de 300 W. Esa combinación apunta a servidores con muchas tareas simultáneas y presión de memoria, aunque las especificaciones por sí solas no muestran cuántos trabajos aceptados produce el sistema real ([arquitectura presentada en Hot Chips 2026](https://newsroom.arm.com/blog/hot-chips-2026-arm-cpu-agentic-ai)).

La comparación publicada usa scripts iguales en Arm AGI CPU y AMD EPYC Turin y modela resultados por rack a partir de mediciones de servidor. Arm resume resultados verificados por Signal65 como 1,99 veces más rendimiento modelado por rack que AMD EPYC 9755 en siete cargas representativas. El trabajo incluye coordinación, uso de herramientas y planificación, no solo cómputo de modelo. En una sesión de programación, CPU y memoria sostienen entornos de ejecución aislados mientras el agente inspecciona, modifica y prueba código. La cifra no equivale a rendimiento general de aplicaciones ni a resultado de cliente, y la extrapolación por rack depende de densidad y límites eléctricos. Arm presenta la lectura comercial de un ensayo patrocinado por la industria ([metodología y resultados de cargas de agentes](https://newsroom.arm.com/blog/key-takeaways-from-ocp-global-summit-2026)).

La decisión para un operador es si sustituir servidores x86 o reservar Arm para la capa de coordinación junto a aceleradores. Oracle Cloud Infrastructure anunció que se incorpora al ecosistema y que explora usos del procesador para cargas de agentes. Eso es una exploración, no una confirmación de despliegue comercial, y no demuestra menor coste total tras portar código, validar bibliotecas y operar dos arquitecturas. Arm también plantea una pila empresarial con Red Hat para mantener agentes, aplicaciones nativas de la nube y servicios en centros de datos propios o nube. Ese camino reduce el riesgo de crear una distribución de software aislada, pero el anuncio no cuantifica migración ni disponibilidad por cliente. Una prueba útil mantendría igual memoria, acelerador, carga y potencia, registraría sandbox, tareas aceptadas, errores, latencia y consumo desde la toma del rack, y compararía coste completo con el servidor x86 existente. Si el agente queda esperando herramientas o revisión humana, la ventaja de CPU no se transforma en trabajo útil ([Oracle explora usos para agentes](https://newsroom.arm.com/news/arm-agi-cpu-oracle-cloud-infrastructure-agentic-ai), [integración de plataforma con Red Hat](https://newsroom.arm.com/blog/agentic-ai-infrastructure-arm-agi-cpu-red-hat)).

## La prueba que haría antes de comprar

Tomaría una semana de trabajo que incluya tanto periodos tranquilos como el máximo de actividad. Conservaría la versión del modelo, los permisos, las herramientas y el criterio de aceptación. Para la tarea de programación del principio, una ejecución cuenta cuando entrega el cambio solicitado, supera las pruebas y llega dentro del plazo. Un reintento consume recursos y queda asociado a la misma petición. Una solución rápida que alguien tuvo que rehacer entra en el coste de revisión.

Mediría primero los equipos a igualdad de memoria útil para comprobar cuánto trabajo puede terminar un servidor. Después impondría el límite real de la sala y repetiría la prueba con las máquinas que se puedan instalar. Mantendría dos contadores separados. El primero divide las tareas aceptadas entre los kilovatios hora registrados en la alimentación del equipo. El segundo divide el coste mensual completo, incluida la migración repartida durante la vida prevista del servicio, entre las tareas aceptadas. El primer indicador ayuda a explicar un cambio físico. El segundo permite decidir si merece la pena pagarlo.

Cambiaría mi lectura favorable a Arm en centros limitados por potencia si, con el índice completo en memoria y la carga real de agentes, la capacidad adicional se pierde esperando herramientas o revisando respuestas. La reforzaría si el comprador consigue retirar equipos, conserva el tiempo de respuesta en las horas difíciles y reduce el coste de entregar una corrección válida. La distancia entre 88 y 143 transacciones es el punto de partida para esa comprobación. La última evidencia estaría en el registro de tareas y en la factura del cliente.
