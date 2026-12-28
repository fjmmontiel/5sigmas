---
title: "NVIDIA · Vender capacidad que el cliente pueda poner a trabajar"
seo_title: "NVIDIA · Vender capacidad que el cliente pueda poner a trabajar"
description: "Qué cambia al desplegar los sistemas de NVIDIA, cómo se miden y qué falta para demostrar el retorno por carga."
lang: es
date: 2026-12-03
date_modified: '2026-12-27'
hide:
  - navigation
video: nvidia-video.mp4
video_date: 2026-12-04
video_poster: nvidia-video.jpg
video_title: NVIDIA y el despliegue de cómputo
video_summary: Qué cambia al desplegar los sistemas de NVIDIA, cómo se miden y qué falta para demostrar el retorno por carga.
video_duration: PT132.4S
video_captions: nvidia-video-visual-text.vtt
video_transcript: nvidia-video-transcript.html
video_chapters:
- name: "¿Qué hace el rack mientras espera?"
  start: 0
  end: 11.033333
- name: "La escala de Data Center"
  start: 11.033333
  end: 22.066667
- name: "El margen y el gasto de investigación"
  start: 22.066667
  end: 33.1
- name: "Capacidad comprometida"
  start: 33.1
  end: 44.133333
- name: "La prueba de Cognition"
  start: 44.133333
  end: 55.166667
- name: "Dos medidas diferentes"
  start: 55.166667
  end: 66.2
- name: "La infraestructura de Roche"
  start: 66.2
  end: 77.233333
- name: "La misma hora de servicio"
  start: 77.233333
  end: 88.266667
- name: "El coste por tarea aceptada"
  start: 88.266667
  end: 99.3
- name: "Más gasto, menor coste unitario"
  start: 99.3
  end: 110.333333
- name: "Del envío a la puesta en marcha"
  start: 110.333333
  end: 121.366667
- name: "La comprobación del cliente"
  start: 121.366667
  end: 132.4
video_takeaways:
  - "Una carga de trabajo combina aceleradores y red."
  - "Cognition comunicó hasta 4,8 veces más flujo agregado de tokens frente a su referencia."
  - "El coste por tarea aceptada también incorpora colas y fallos."
---

# NVIDIA · Vender capacidad que el cliente pueda poner a trabajar

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/laboratorio.html", anim_shell="on") }}

**Corte de investigación:** 21 de diciembre de 2026.

**Interpretación propia.** NVIDIA puede vender una parte mayor de la instalación al integrar cómputo y redes. El valor para el cliente depende del coste por trabajo aceptado bajo condiciones de servicio comparables.

## Qué compra el cliente

Una instalación convierte componentes en capacidad disponible. El comprador necesita saber cuándo puede comenzar a ejecutar su carga, con qué continuidad y a qué coste. Un pedido de aceleradores no responde a esas preguntas. Entre el pedido y la primera tarea aceptada hay que disponer de espacio, electricidad, refrigeración, red, almacenamiento y software compatible. Cada dependencia tiene un responsable y un calendario que puede condicionar el conjunto.

<figure>
  <img src="/assets/images/nvidia/nvidia.jpg" width="1440" height="1081" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Cuatro GPU NVIDIA H100 en un nodo de TSUBAME 4.0">
  <figcaption>GPU NVIDIA H100 en un nodo de TSUBAME 4.0, fotografiado en 2026. La imagen ilustra capacidad instalada en una red de terceros.<br><small><a href="https://commons.wikimedia.org/wiki/File:TSUBAME4.0_P5160984.jpg">Fukumoto · Wikimedia Commons</a> · 2026-05-16 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

NVIDIA vende chips y sistemas para ese entorno. Su informe anual explica que la oferta de centro de datos integra computación acelerada y redes, con software que permite desarrollar y ejecutar aplicaciones. [NVIDIA · 10-K FY26](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm) En la arquitectura Vera Rubin NVL72, la referencia de la empresa reúne 72 GPU Rubin y 36 CPU Vera, conectadas mediante NVLink 6 y redes adicionales. La configuración describe un sistema de referencia. El proveedor de instalaciones debe comprobar la configuración concreta y sus requisitos antes de presupuestarla. [NVIDIA · arquitectura de Vera Rubin NVL72](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/system-hardware)

La decisión comercial de NVIDIA consiste en asumir más de la integración del sistema y vender componentes que antes podían contratarse por separado. Para el cliente, una arquitectura integrada puede reducir el esfuerzo de conectar piezas y ajustar software. A cambio, cambiar de proveedor puede requerir adaptar aplicaciones y formar equipos de nuevo. El balance depende de cuánto trabajo se evita al instalar y cuánto cuesta mantener una salida alternativa.

Un operador que sirve modelos tiene una demanda variable. Si compra para cubrir el máximo de concurrencia, parte de la capacidad puede quedar ociosa durante el resto del día. Si compra para una demanda media, puede acumular colas en los picos. La opción de alquilar capacidad reduce el desembolso inicial, pero introduce precios por uso, condiciones de disponibilidad y compromisos contractuales. La comparación debe usar el mismo volumen de trabajo y la misma calidad de servicio.

Los compradores directos incluyen fabricantes de sistemas, distribuidores y proveedores de nube. Algunos usuarios finales compran a través de esos intermediarios. Por eso el momento en que NVIDIA reconoce ingresos puede preceder a la fecha en que una instalación presta servicio. Un pedido recibido por un fabricante no equivale a una aplicación funcionando en una empresa.

La distinción importa al interpretar un trimestre de fuerte crecimiento. El ingreso muestra ventas de NVIDIA según sus políticas contables. La utilización y el coste por trabajo pertenecen al operador. Un crecimiento rápido puede reflejar más sistemas, mayor contenido por instalación, una mezcla distinta o compras anticipadas. Para separar esas posibilidades conviene mirar las ventas por plataforma, las entregas y la evidencia de uso de clientes identificables.

La unidad de compra también cambia la negociación. Un proveedor de nube puede contratar un bloque de capacidad para varios clientes y ajustar su oferta con distintos plazos de reserva. Una empresa que compra directamente necesita prever el uso después de amortizar el equipo. La decisión requiere separar capacidad instalada, disponible y efectivamente ocupada. Una instalación puede estar disponible y seguir infrautilizada porque faltan aplicaciones preparadas para ella.

Para hacer comparables ambas opciones, un responsable puede registrar capacidad reservada por período y trabajo completado por tipo. Las horas sin trabajo siguen generando costes cuando existe una reserva fija. Las horas ocupadas por pruebas también consumen capacidad, aunque su utilidad sea distinta de la de una tarea en producción. La separación permite comprobar si una factura menor procede de mayor eficiencia o de haber pospuesto trabajo.

## Del acelerador al sistema

La historia comercial ayuda a entender el punto de partida. NVIDIA presentó DGX-1 como un sistema para aprendizaje profundo en 2016. La compra de Mellanox en 2020 incorporó una actividad de redes que conectaba servidores de alto rendimiento. La compañía fue combinando procesadores, interconexión y software en ofertas de mayor escala. La continuidad de la estrategia permite preguntar qué aporta cada elemento al trabajo del cliente. [NVIDIA · timeline](https://www.nvidia.com/en-us/about-nvidia/corporate-timeline/)

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/avisos.html", anim_shell="on") }}

En una carga de inferencia, el modelo recibe una solicitud y produce una respuesta. Si varios usuarios trabajan a la vez, el sistema reparte recursos y organiza solicitudes. La memoria disponible limita cuántas sesiones y cuánto contexto puede mantener. La red importa cuando la ejecución requiere comunicar datos entre dispositivos. El almacenamiento y los servicios de aplicación también pueden limitar el flujo. Una GPU más rápida puede pasar parte del tiempo esperando a otro componente.

Un equipo que migra una aplicación necesita comprobar compatibilidad de bibliotecas, precisión numérica, disponibilidad del modelo y comportamiento ante errores. Después debe observar latencia y volumen bajo cargas representativas. Si la nueva generación produce respuestas más rápido pero falla más a menudo, el número de resultados aceptables puede caer. Las pruebas deberían incluir solicitudes cortas y largas, picos y períodos normales.

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/comparacion.html", anim_shell="on") }}

## La prueba de inferencia de CoreWeave y Cognition

CoreWeave anunció el 30 de septiembre de 2026 la disponibilidad de Vera Rubin NVL72 y el trabajo con Cognition. Los equipos desplegaron un clúster para cargas de inferencia SWE-2. Cognition comparó el flujo agregado de tokens con una referencia GB200 NVL72 y comunicó hasta 4,8 veces el rendimiento. La nota describe una comparación realizada por el cliente sobre CoreWeave Cloud. No publica una tarifa completa por tarea ni una medición de coste por tarea aceptada. [CoreWeave · Cognition](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Delivers-NVIDIA-Vera-Rubin-NVL72-Performance-at-Production-Scale-Starting-With-Cognition/default.aspx)

El flujo agregado mide cuántos tokens se procesan en conjunto durante un intervalo. El flujo de salida es otra medida y la nota menciona una cifra de 3,8 veces para cargas de aprendizaje por refuerzo. Las dos cifras corresponden a cargas y métricas distintas. No deben sumarse ni interpretarse como el mismo resultado. Tampoco indican que cada usuario reciba una respuesta 4,8 veces más rápida.

Para el operador, el siguiente paso sería registrar cuántas tareas de programación pasan la revisión del usuario, cuántas requieren reintentos y cuánto tiempo esperan en cola. Habría que fijar modelo, longitud del contexto, concurrencia y objetivo de latencia. Si el proveedor cambia alguno de esos factores, conviene separar el efecto de la nueva infraestructura del efecto de la configuración.

La comparación publicada muestra una aplicación concreta de infraestructura nueva. Su valor como evidencia aumenta porque identifica al cliente, la referencia y la carga. Sigue siendo un resultado comunicado por participantes comerciales. Una evaluación independiente necesitaría condiciones reproducibles y datos de coste suficientes para construir una comparación económica.

Una comparación de inferencia puede variar por la longitud de entrada y salida. Las solicitudes con mucho contexto ocupan memoria durante más tiempo. La concurrencia aumenta el flujo agregado hasta que otro recurso se convierte en límite. Por eso el volumen total de tokens y la velocidad de cada sesión pueden evolucionar de manera distinta. Una media puede esconder sesiones que incumplen el objetivo de respuesta.

Para reproducir el resultado sería útil conocer la distribución de tamaños, el número de sistemas y la política de agrupación de solicitudes. También importa si se mantienen constantes los niveles de precisión y los criterios de calidad. La nota de CoreWeave identifica la carga y la referencia, pero no ofrece todos esos datos ni un presupuesto de operación. La ausencia limita las conclusiones económicas que se pueden extraer del multiplicador.

La [guía de hardware de DGX Vera Rubin NVL72](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) permite hacer la cuenta desde cada bandeja. Hay 18 bandejas de cómputo, con cuatro GPU Rubin y dos CPU Vera en cada una. Al multiplicar se obtienen las 72 GPU y las 36 CPU del rack. Si todas las GPU están disponibles durante una hora, el máximo contable son 72 horas de GPU.

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/contraste.html", anim_shell="on") }}

Las barras ilustran ocupación. Una GPU ocupada puede estar generando una respuesta que el usuario descarte o ejecutando un segundo intento. Para pasar de la ocupación a una decisión de compra, cruzaría cada intervalo con solicitudes aceptadas a tiempo y con la longitud de su contexto. Si el pico exige reservar el rack entero, el coste de las horas ociosas sigue dentro de la cuenta del cliente.

## Dos decisiones de despliegue

Cognition sirve inferencia para Devin, una herramienta que trabaja sobre tareas de programación. En ese flujo, una respuesta puede generar una acción posterior y el usuario espera a que el conjunto termine. La velocidad agregada del servidor permite atender sesiones simultáneas. La experiencia individual depende también de los pasos secuenciales, las herramientas externas y las revisiones. Si una parte importante del tiempo se consume fuera del modelo, la mejora del servidor tendrá un efecto menor sobre la duración total.

Un responsable de capacidad podría reservar una parte del clúster para comparar cargas similares antes de ampliar el servicio. Registraría la distribución de latencias, el número de sesiones completadas y las tareas aceptadas. El coste incluiría horas contratadas, operación y mantenimiento. Una prueba con capacidad ociosa suficiente puede dar buen resultado y aun así dejar dudas sobre el comportamiento durante un pico de demanda.

Roche anunció en marzo de 2026 una ampliación de infraestructura de IA con 2.176 GPU Blackwell en instalaciones propias de Estados Unidos y Europa y más de 3.500 contando la nube. La empresa describe una arquitectura híbrida para distintos equipos. Entre las aplicaciones industriales menciona entornos de simulación y réplicas virtuales de procesos de fabricación. Es un anuncio de infraestructura y usos previstos. No ofrece una comparación económica por línea de producción. [Roche · infrastructure](https://www.roche.com/media/releases/med-cor-2026-03-16)

En una planta, un equipo de ingeniería puede evaluar un cambio de diseño mediante un modelo virtual antes de solicitar una prueba física. El modelo necesita datos de la línea y supuestos que representen sus restricciones. Una simulación que termina pronto puede no servir para decidir si las entradas están incompletas. La unidad de resultado útil sería un modelo revisado que el equipo acepte para una decisión definida. El número de horas de GPU consumidas no basta para medirla.

Compartir infraestructura entre equipos puede aumentar la utilización si sus picos de demanda ocurren en momentos distintos. También exige asignar prioridades y separar datos según sus permisos. Un equipo con una entrega urgente puede desplazar otros trabajos. Si el planificador favorece tareas cortas, las largas pueden esperar demasiado. La política de asignación debe hacer visibles esas esperas y el coste que generan en cada proyecto.

La alternativa es contratar capacidad de nube para trabajos variables o mantener una infraestructura dedicada a un equipo con demanda estable. La primera opción puede facilitar ajustes rápidos. La segunda puede ofrecer control sobre la planificación y el entorno de datos. Para compararlas hay que incluir transferencia de datos, personal de operación y tiempos de puesta en marcha, junto al precio de cómputo.

En ambos casos la decisión corresponde al propietario de la carga. El proveedor de hardware puede documentar la arquitectura y el operador puede medir disponibilidad. El responsable del proceso debe definir qué resultado acepta y qué errores son tolerables. Sin esa definición, el incremento de capacidad física puede confundirse con un incremento de productividad.

En un proyecto industrial, el coste de una simulación fallida incluye las horas que el equipo dedica a revisar datos y supuestos. Reservar más cómputo puede acortar la espera entre versiones, pero no corrige por sí mismo un modelo incompleto. El equipo puede comparar el número de versiones útiles aceptadas para una decisión con el tiempo total de ingeniería. Es importante registrar si la decisión se tomó antes y si el modelo fue reutilizable.

Una empresa con varias plantas puede tener reglas de acceso diferentes para cada conjunto de datos. Una plataforma compartida necesita permisos claros y costes asignados a cada proyecto. Si la capacidad se contabiliza solo por horas de GPU, un proyecto con mucha preparación de datos puede parecer barato aunque consuma muchas horas humanas. Esa diferencia puede cambiar qué proyectos reciben prioridad.

## Las cuentas y los compromisos

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/escala.html", anim_shell="on") }}

El ejercicio fiscal de NVIDIA terminado el 25 de enero de 2026 registró ingresos de 215.938 millones de USD. Data Center aportó 193.737 millones, frente a 115.186 millones en el ejercicio anterior. Dentro de Data Center, computación representó 162.361 millones y redes 31.376 millones. Son categorías de mercado final que la empresa presenta en sus notas. Los dos componentes suman el total de Data Center y no deben añadirse de nuevo a los ingresos del grupo. [NVIDIA · 10-K FY26](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm)

El trimestre terminado el 25 de octubre de 2026, tercero del ejercicio fiscal 2027, registró 115.844 millones de USD de ingresos frente a 57.006 millones un año antes. Data Center alcanzó 107.610 millones frente a 51.215 millones. El margen bruto GAAP fue del 74,8 %, frente al 73,4 % del trimestre comparable. La empresa comunicó que comenzó los envíos de producción de sistemas Rubin durante el trimestre. El calendario fiscal difiere del año natural. [NVIDIA · Q3 FY27](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27pr.htm)

El margen bruto refleja ingresos menos coste de ventas. No incluye todos los gastos de operación, como investigación y desarrollo. El trimestre registró 7.454 millones de USD de I+D. Una mayor proporción de sistemas integrados puede cambiar tanto los ingresos por instalación como el coste de los componentes vendidos. La evolución del margen debe leerse junto con la mezcla de productos, las provisiones y los costes de fabricación.

La empresa depende de fabricantes externos y de proveedores de componentes. El informe trimestral describe compromisos de suministro y capacidad de 390.000 millones de USD y 8.000 millones de activos prepagados a determinados proveedores. Los compromisos abarcan períodos futuros y no son gasto reconocido en el trimestre. Tampoco equivalen a ingresos de clientes ya asegurados. Si la demanda o el calendario de instalación cambian, pueden surgir costes por inventario o capacidad contratada. [NVIDIA · 10-Q Q3 FY27](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm)

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/inversion.html", anim_shell="on") }}

NVIDIA también describe acuerdos con proveedores de nube especializados. Algunos compromisos de compra de servicios entran en vigor cuando el proveedor obtiene financiación y la capacidad se despliega y acepta. Las garantías de infraestructura dependen de condiciones de construcción y de cumplimiento de las partes. La exposición máxima anunciada no es una pérdida realizada. Para evaluar el riesgo hay que distinguir importes contractuales, condiciones pendientes y pagos efectivos. [NVIDIA · commitments](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm)

Los ingresos de NVIDIA y el rendimiento de una instalación responden a preguntas diferentes. Un fabricante puede entregar un rack antes de que el operador disponga de energía suficiente. Si el arranque se retrasa, el cliente soporta costes financieros y posiblemente capacidad alquilada de forma temporal. Si la demora se extiende, también puede retrasar nuevas compras. El informe identifica disponibilidad de terrenos, energía, construcción y capital como restricciones del despliegue.

La concentración de clientes y los controles de exportación añaden riesgos a la previsión. El informe anual indica que dos clientes directos representaron el 22 % y el 14 % de los ingresos de FY2026. Un cliente directo puede suministrar equipos a varios usuarios finales. Por tanto, esa concentración no identifica por sí sola la demanda de cada aplicación. Las limitaciones geográficas también pueden afectar al calendario y al conjunto de productos vendibles.

La comparación trimestral permite observar el crecimiento publicado, pero no una serie de precios por rack. En la tabla de mercados finales del informe trimestral, Data Center representa cerca del 92,9 % de los ingresos del grupo. La proporción se obtiene dividiendo 107.610 entre 115.844. El denominador incluye otros mercados, como juegos y visualización profesional. La proporción puede cambiar aunque los ingresos de Data Center sigan creciendo, si cambia el crecimiento de las demás actividades.

El informe también explica que ciertas condiciones de financiación y aceptación pueden retrasar la entrada en vigor de compromisos. Para valorar exposición interesa revisar el calendario de vencimiento y las condiciones contractuales. Un máximo contractual no describe necesariamente una salida de caja inmediata. La lectura de liquidez debe incorporar cobros, pagos, anticipos y obligaciones a lo largo del tiempo.

## Coste por tarea aceptada

Una prueba económica debe comparar la misma carga y el mismo nivel de servicio. Supongamos un mes de operación con 10.000 tareas aceptadas en una instalación existente. El coste total asignado es de 100.000 USD, incluidos capacidad, energía, red, personal y mantenimiento. El coste por tarea aceptada es de 10 USD. En una instalación nueva se gastan 120.000 USD y se aceptan 15.000 tareas con igual calidad y latencia. El coste unitario baja a 8 USD.

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/coste.html", anim_shell="on") }}

El ejemplo es hipotético. El coste total aumenta aunque el coste unitario baja. La decisión depende de si existe demanda para las 5.000 tareas adicionales y de su valor. Si el volumen aceptado fuera de 11.000 con el mismo gasto, el coste subiría a unos 10,91 USD. La conclusión sobre el coste unitario cambiaría. El umbral para igualar los 10 USD anteriores sería de 12.000 tareas aceptadas.

El coste incremental de la migración puede incluir adaptación de software, pruebas, formación y operación paralela. Si son gastos de una sola vez, deben distribuirse sobre un horizonte explícito o presentarse como desembolso inicial. Una comparación mensual que los excluya puede favorecer la nueva instalación durante el período de transición. También conviene distinguir gastos evitables de costes fijos que seguirán pagándose aunque se libere capacidad.

Si se compran sistemas, el cálculo incorpora depreciación o una anualidad de capital, según la finalidad del análisis. No se deben contar ambas como costes independientes. Si se alquila, hay que incluir capacidad reservada sin usar, transferencias y tarifas de servicios adicionales. En ambos casos la energía debe medirse sobre el sistema completo cuando sea posible. Una cifra de potencia nominal sirve para planificar, pero no sustituye al consumo observado.

## Qué trabajo cuenta como aceptado

Para evaluar el trabajo aceptado, el equipo debe fijar una regla de revisión. En programación puede requerirse que una prueba funcional pase y que un responsable acepte el cambio. Los intentos fallidos y las sesiones abandonadas consumen recursos y deben permanecer en el numerador. Una mejora de la tasa de aceptación puede ser tan importante como el incremento del flujo de tokens.

Un presupuesto de prueba puede establecer antes de comenzar un plazo y una tolerancia de latencia. Conviene registrar el uso por franjas horarias y comparar períodos con demanda similar. Si la nueva instalación se prueba solo durante horas de baja carga, la diferencia puede desaparecer durante el pico. Una prueba con grupos equivalentes y una ventana suficiente permite observar tanto el coste medio como los casos lentos.

El cálculo puede extenderse a una decisión de capacidad. Si una instalación produce resultados que el negocio no necesita, el denominador técnico puede aumentar sin generar valor. Si reduce una cola que impedía entregar trabajos necesarios, la capacidad liberada puede tener valor aun cuando no reduzca el gasto. El responsable debe documentar cuál de estos efectos pretende conseguir y cómo lo comprobará.

El coste por tarea puede descomponerse para localizar la causa de una variación. Primero se separa el coste de capacidad reservada del coste que varía con el uso. Después se observa cuánta capacidad se ocupó y cuántos resultados pasaron la revisión. Si aumenta el uso sin mejorar la aceptación, el coste unitario puede permanecer alto. Si mejora la aceptación con igual uso, la diferencia puede aparecer sin añadir sistemas.

Una prueba debería registrar también los trabajos rechazados y las razones de rechazo. Si el equipo cambia el criterio de aceptación después de migrar, pierde comparabilidad. Conviene conservar una muestra revisada con la misma regla en ambos sistemas y revisar casos donde sus resultados discrepan. Una mejora económica robusta debe mantenerse cuando se incluyen costes de integración y tareas que no llegaron a buen término.

## Cuánto trabajo útil cabe en un megavatio

La propuesta de NVIDIA para vender capacidad de IA tiene un mecanismo económico concreto. Una fábrica de IA convierte electricidad, aceleradores, red, memoria, almacenamiento y software en tokens de inferencia. NVIDIA sostiene que los operadores deben mirar coste por token, utilización, disponibilidad y producción por vatio, porque una GPU ociosa no genera el servicio que justifica la inversión. En su publicación de mayo de 2026 la compañía atribuye a sistemas GB300 NVL72 hasta cincuenta veces más tokens por megavatio y un coste por token que, en el mejor caso, equivale a dividir por 35 el coste de Hopper. Son comparaciones del proveedor y dependen de carga, software y objetivo de latencia, no una tarifa universal ([economía de las fábricas de IA](https://blogs.nvidia.com/blog/ai-factories-the-new-infrastructure-of-intelligence/)).

La afirmación más atractiva sobre Vera Rubin requiere leer su condición de prueba. En agosto NVIDIA informó resultados de SemiAnalysis AgentX con trayectorias reales de programación, hasta treinta veces más rendimiento por megavatio y un coste por millón de tokens que en el mejor caso equivale a dividir por 45 el de GB300. La nota añade que los datos no incorporaban aún el rendimiento de Vera CPU para llamadas a herramientas. Otro análisis de diseño conjunto compara cuántas solicitudes puede atender el sistema por dólar fijando una velocidad de generación por usuario, lo que conecta memoria y concurrencia con coste de servicio. Estas cifras no demuestran que un cliente facture más o amortice un centro nuevo. Deben verificarse sobre la mezcla de modelos, contexto, latencia y tasa de utilización del comprador ([prueba Vera Rubin con AgentX](https://blogs.nvidia.com/blog/vera-rubin-nvl72-efficiency-ai-agents/), [memoria, rendimiento y coste por dólar](https://blogs.nvidia.com/blog/memory-full-stack-codesign/)).

La decisión de despliegue no se limita a comprar el rack anunciado. NVIDIA dice que los sistemas Vera Rubin están entrando en proveedores cloud y que su cadena incluye más de 350 centros de fabricación en 30 países. Esa expansión ofrece alternativas de alquiler frente a construir capacidad propia. Un artículo sobre infraestructura de cómputo de socios de capital describe una estructura multiinquilino y participación en ingresos, útil para financiar fábricas, aunque desplaza parte del control económico al contrato y a la utilización comprometida. Para datos sensibles, la propuesta de computación confidencial busca proteger modelos y datos en infraestructura de terceros, pero seguridad no sustituye la evaluación de disponibilidad ni del coste energético ([despliegues y ecosistema Vera Rubin](https://blogs.nvidia.com/blog/vera-rubin/), [financiación de fábricas y socios de capital](https://blogs.nvidia.com/blog/nvidia-unlocks-ai-compute-at-scale-capital-partners-to-power-ai-infrastructure-buildout/), [computación confidencial para infraestructura de IA](https://blogs.nvidia.com/blog/confidential-computing-model-builders-infrastructure/)).

El contrafactual apropiado es alquilar capacidad existente o escalonar la compra hasta observar carga sostenida. Antes de comprometer capital, el operador debe medir tokens útiles por megavatio en un objetivo de respuesta fijado, coste total incluyendo energía, refrigeración y red, utilización fuera de picos y penalización por demanda retrasada. Las cifras publicadas describen configuraciones y pruebas del proveedor, pero no revelan condiciones de precio de cada cliente ni retornos realizados. Si la demanda real no llena la capacidad, una mejora espectacular por vatio aún puede dejar un activo con coste fijo ocioso.

## Gobierno y límites de la tesis

Un despliegue requiere acuerdos entre ingeniería, compras, operaciones y seguridad. Ingeniería define la carga y los criterios de aceptación. Compras verifica precios, plazos y condiciones de soporte. Operaciones mide disponibilidad, energía y tiempos de recuperación. Seguridad controla accesos y el tratamiento de datos. Cada responsable necesita una evidencia que pueda revisar sin depender de un único indicador comercial.

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/resultado.html", anim_shell="on") }}

La arquitectura de referencia de NVIDIA puede orientar la integración, pero el operador debe validar la instalación concreta. Un cambio de refrigeración, alimentación o red puede alterar el calendario. Los equipos necesitan una forma de volver al servicio anterior si el nuevo sistema no cumple el objetivo. Mantener capacidad de respaldo cuesta dinero y debe figurar en la evaluación, especialmente durante la transición.

La comparación con otras plataformas exige la misma carga, precisión, nivel de calidad y latencia. Una cifra de rendimiento anunciada por un proveedor puede usar una configuración distinta de la disponible para el comprador. AMD y HPE comunicaron en diciembre de 2026 avances en el despliegue de Helios. Ese anuncio muestra una alternativa comercial. No aporta por sí solo un coste comparable para la carga SWE-2 de Cognition. [AMD / HPE](https://newsroom.amd.com/news/amd-hpe-accelerate-ai-deployment-enterprise-modernization/)

Los clientes también pueden seguir usando su infraestructura existente durante más tiempo. Esa opción evita una migración inmediata, aunque puede mantener una limitación de capacidad. Cuando el hardware antiguo ya satisface la demanda, el beneficio de una nueva generación depende de precios y costes evitables. Cuando hay una cola creciente, la capacidad adicional puede justificar un gasto superior si se demuestra que los trabajos terminan y se aceptan.

Nuestra interpretación hasta 2028 es que NVIDIA puede ampliar su participación en el coste de cada instalación al ofrecer sistemas y redes integrados. La tesis gana fuerza si clientes de distintos sectores despliegan, utilizan y renuevan esas instalaciones después de medir resultados económicos. Se debilita si la capacidad queda sin utilizar, si las restricciones de energía retrasan la puesta en marcha o si alternativas comparables reducen el coste total.

Los resultados publicados permiten observar ingresos y margen del proveedor. El caso Cognition permite identificar una carga y una referencia de rendimiento. El anuncio de Roche muestra una decisión de infraestructura compartida. Ninguna de esas evidencias publica una serie completa de costes por tarea aceptada para todos los clientes. La prueba económica sigue abierta y exige datos de operación que pertenecen a cada comprador.

La señal que conviene seguir es una renovación o ampliación posterior a una comparación de costes con calidad y latencia equivalentes. Si el cliente reduce el coste por trabajo útil y mantiene la demanda, hay una razón operativa para ampliar. Si no alcanza el umbral de utilización o debe pagar por capacidad de respaldo durante más tiempo, el resultado puede cambiar de signo. Esa posibilidad hace que la tesis sea comprobable.

Una señal temprana de riesgo aparece cuando los contratos de capacidad se firman antes de tener una fecha fiable de puesta en servicio. El responsable puede comparar el coste de reservar con antelación frente al coste de esperar y pagar más tarde. Debe considerar la posibilidad de que la demanda esperada llegue con retraso. La decisión depende de las condiciones de cancelación y de la capacidad de reasignar recursos.

Para revisar la tesis, conviene separar tres niveles de evidencia. Las cuentas muestran ventas y obligaciones del proveedor. Los anuncios de clientes muestran instalaciones o pruebas identificables. Los resultados económicos de cada operador requieren precios, utilización y trabajo aceptado. Una mejora en uno de esos niveles no demuestra automáticamente una mejora en los otros. Una revisión periódica puede conservar esta separación y señalar qué dato falta para decidir.
