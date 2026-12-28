---
title: "Indra. Cómo pasa un vehículo de la carretera a la factura"
description: "El peaje de la I-485 permite seguir un paso desde la detección hasta el cargo y entender qué parte del resultado puede atribuirse a Indra."
date: 2026-12-03
date_modified: '2026-12-27'
lang: es
seo_title: "Indra. Cómo pasa un vehículo de la carretera a la factura"
video_date: 2026-12-21
video: 20_indra-video.mp4
video_poster: 20_indra-video.jpg
video_title: "Indra. Cómo pasa un vehículo de la carretera a la factura"
video_summary: "El peaje de la I-485 permite seguir un paso desde la detección hasta el cargo y entender qué parte del resultado puede atribuirse a Indra."
video_duration: PT132.366667S
video_captions: 20_indra-video-visual-text.vtt
video_transcript: 20_indra-video-transcript.html
video_chapters:
- name: "El coche que pasa dos veces"
  start: 0
  end: 11.033333
- name: "Diez entradas posibles"
  start: 11.033333
  end: 22.066667
- name: "El rastro de una reclamación"
  start: 22.066667
  end: 33.1
- name: "La frontera de los 22 pies"
  start: 33.1
  end: 44.133333
- name: "Cuándo ayuda revisar"
  start: 44.133333
  end: 55.166667
- name: "Lo que queda tras corregir"
  start: 55.166667
  end: 66.2
- name: "El techo de inversión por lote"
  start: 66.2
  end: 77.233333
- name: "Más contratos, menos EBIT"
  start: 77.233333
  end: 88.266667
- name: "El peso de Londres"
  start: 88.266667
  end: 99.3
- name: "El coste de entregar"
  start: 99.3
  end: 110.333333
- name: "Años de servicio contratados"
  start: 110.333333
  end: 121.366667
- name: "Un registro por cada entrada"
  start: 121.366667
  end: 132.366667
video_takeaways:
  - "El sistema debe asociar las lecturas con el mismo coche."
  - "La tarifa inicial dependía del trayecto y el horario."
  - "El volumen de viajes no indica cuántos cobros fueron correctos."
---

# Indra. Cómo pasa un vehículo de la carretera a la factura

{{ include_html("snippets/analisis-de-empresas/indra/laboratorio.html", anim_shell="on") }}

**20 · IBEX 35 e inteligencia artificial · Corte de evidencia: 21 de diciembre de 2026**

Un conductor entra en un carril de peaje sin barrera de la I-485, en Carolina del Norte. Ve el precio anunciado y decide continuar. Su coche atraviesa la zona de detección. Días después consulta el cargo y descubre que se le ha aplicado la tarifa de un vehículo extendido. Si considera que hay un error, puede impugnar la transacción ante NC Quick Pass. Para resolverla hay que relacionar el paso, la clase de vehículo, la tarifa aplicable y el cargo emitido.

El error de este ejemplo es hipotético. La North Carolina Turnpike Authority, NCTA, describió en 2024 un diseño de Indra con detección LiDAR 3D para clasificar vehículos y correlacionar el paso con imágenes y lecturas de dispositivos de pago. Indra anunció la entrada en operación del sistema en febrero de 2026. La autoridad gestiona las cuentas, la facturación y el servicio al cliente, según su [presupuesto FY2026](https://www.ncdot.gov/divisions/turnpike/investor/Documents/fy-2026-budget-report.pdf#page=6). El registro de carretera es una parte de una operación que termina en el sistema del operador. [I1][I1], [I2][I2], [I3][I3]

**Interpretación propia.** El valor de la clasificación asistida depende de que el cargo final sea correcto y de cuánto trabajo haga falta para resolver los casos difíciles. Un sensor puede producir más registros sin reducir reclamaciones. Una revisión adicional puede evitar errores a costa de retrasar la factura. Las fuentes públicas acreditan la apertura del corredor y describen la tecnología, mientras dejan sin medir la precisión por clase y el coste de revisión.

La hipótesis favorable es que la clasificación asistida reduzca errores y trabajo total por cargo correcto frente al proceso habitual, manteniendo el cobro de los pasos válidos. La prueba debe incluir pasos perdidos, duplicados, disputas y reversos. El volumen de viajes por sí solo no permite estimar ese efecto.

## El paso físico y el registro comercial

La I-485 Express Lanes añade un carril de peaje por sentido a lo largo de aproximadamente 17 millas entre la I-77 y la U.S. 74. La página de NC Quick Pass divide el corredor en diez segmentos de peaje y señala que el cargo se aplica al entrar en cada segmento. Un viaje puede producir varios cargos. La unidad que hay que verificar depende de la pregunta. Para estudiar movilidad interesa el viaje; para revisar exactitud de facturación interesa cada transacción de segmento. [I3]

En el diseño que presentó NCTA, los sensores se sitúan sobre la vía y el LiDAR mide la forma del vehículo. La información se utiliza para clasificarlo y correlacionar otros elementos de la transacción, como imágenes o lecturas de etiquetas. Una interfaz transmite transacciones desde la vía al sistema de back office. El diseño prevé transmisión cercana a tiempo real. La fuente describe la arquitectura prevista antes de la apertura. [I1]

{{ include_html("snippets/analisis-de-empresas/indra/tramos.html", anim_shell="on") }}

La lectura del vehículo no determina por sí sola el importe. Según las reglas publicadas para la I-485, los vehículos de dos ejes de menos de 22 pies y las motocicletas pagan la tarifa indicada con una cuenta NC Quick Pass. Los vehículos extendidos y determinados remolques tienen otra tarifa. Sin cuenta, se aplica una factura con un precio mayor. Hay también exenciones concretas. El sistema necesita aplicar la regla correspondiente al segmento y al momento del paso. [I3]

En la apertura, NCDOT explicó que el precio se fijaría inicialmente por longitud del vehículo, hora y día de la semana. La FAQ de NC Quick Pass mantiene esa descripción y sitúa el precio dinámico según el tráfico como evolución futura. En junio la autoridad ajustó algunas tarifas en cinco segmentos y determinados horarios. Un ajuste de la tabla de precios puede responder a cambios de demanda sin demostrar que se haya activado un algoritmo de precio dinámico. [I3][I3], [I4][I4]

## De la detección al cargo

Para seguir una transacción conviene separar cinco decisiones. Primero se identifica que un vehículo ha pasado por el segmento. Después se estima su clase. A continuación se vinculan las evidencias del paso con una cuenta o una futura factura. El sistema aplica la tarifa y genera un registro para cobro. Por último, el operador atiende discrepancias y, cuando corresponde, corrige el cargo.

Estas funciones pueden tener reglas, sistemas y responsables diferentes. La clasificación puede ser correcta y el vínculo con la cuenta equivocado. También puede identificarse la cuenta correcta y aplicarse una tarifa de clase incorrecta. Una métrica de lectura de etiquetas o de clasificación aislada dejaría fuera otros errores que afectan al conductor.

NCTA atribuye al diseño de Indra el LiDAR y la correlación de elementos de la transacción. La autoridad conserva cuentas, facturación y atención. La documentación de preparación de febrero menciona pruebas de interfaz, formación y recursos de soporte, incluida revisión de imágenes. NCDOT anunció que las transacciones se revisarían manualmente durante las primeras semanas y que ello retrasaría temporalmente su aparición en las cuentas. [I1][I1], [I3][I3], [I5][I5]

Ese anuncio confirma un control inicial. La fuente no indica qué porcentaje de transacciones se revisó después, qué causas disparan una revisión o qué función concreta de IA está activa en cada caso. Tampoco publica una comparación entre una clasificación automática y otra asistida. Para evaluar el sistema en régimen ordinario habría que registrar el estado de cada operación y la intervención humana que recibió.

{{ include_html("snippets/analisis-de-empresas/indra/registro-peaje.html", anim_shell="on") }}

## Qué ocurre cuando el cargo se impugna

Volvamos al vehículo del ejemplo. La autoridad necesitaría comprobar si el paso corresponde al vehículo, si la clase aplicada coincide con las reglas y si el precio corresponde al segmento y a la hora. Si la evidencia respalda la reclamación, el proceso debe corregir el importe y dejar constancia del resultado. Si la rechaza, debe poder explicar la decisión con los datos disponibles. La FAQ pública permite impugnar transacciones, pero no detalla todo el circuito interno de revisión. [I3][I3], [I4][I4]

La disputa es un expediente distinto del cargo. Una persona puede reclamar varios cargos y un cargo puede requerir más de un contacto. Para medir carga de trabajo registraría expedientes por mil cargos y minutos por expediente, además de cargos corregidos por mil cargos. Una tasa baja de disputas puede coexistir con errores que los conductores no detectan o deciden no reclamar. Hace falta una muestra independiente para estimar la calidad total.

{{ include_html("snippets/analisis-de-empresas/indra/avisos.html", anim_shell="on") }}

La autoridad comunicó más de 750.000 viajes acumulados desde la apertura hasta junio de 2026. La cifra acredita utilización del corredor. Un viaje puede incluir varios segmentos y no equivale a un cargo correcto. Tampoco identifica usuarios únicos, expedientes resueltos ni importe neto cobrado. La publicación no ofrece un denominador para calcular precisión o coste por transacción. [I4]

El retraso anunciado durante la revisión inicial ofrece otro motivo para observar el proceso completo. Un registro de carretera puede llegar rápidamente al back office y tardar más en aparecer en la cuenta. Para el conductor importa cuándo puede consultar un cargo fiable. Para el operador importa cuánto trabajo consume cada excepción. Medir solo el tiempo de detección podría pasar por alto ambos costes.

## Cuándo retirar la revisión manual de los peajes

NCDOT anunció que revisaría manualmente las transacciones de la I-485 durante las primeras semanas para asegurar su exactitud, con varios días de retraso en las cuentas. El aviso confirma un control inicial, pero no dice cuántas operaciones se revisaron ni qué errores aparecieron. [El comunicado de apertura describe la revisión manual temporal](https://www.ncdot.gov/news/press-releases/Pages/2026/2026-02-03-I-485-express-lanes-turnpike-authority-opening.aspx).

{{ include_html("snippets/analisis-de-empresas/indra/umbral-operativo.html", anim_shell="on") }}

Una revisión manual puede contener errores durante la puesta en marcha, pero también puede ocultar si el flujo automático ya está listo para funcionar sin ese apoyo. NCDOT es responsable de las cuentas, los cargos y la atención al conductor. Indra aporta la arquitectura de detección y correlación que se describe para la vía. Mantener separados esos papeles evita convertir una decisión del operador en una métrica de precisión del proveedor tecnológico.

El gráfico formula un control hipotético sobre cien transacciones de tres clases. Se cuentan cargos cuya clase final es correcta antes y después de revisar los casos dudosos. En un paso claro, la revisión no cambia el resultado supuesto, 99 cargos correctos. Cerca del umbral de longitud de 22 pies, el ejemplo pasa de 91 a 96. Con una etiqueta de pago parcialmente legible, pasa de 82 a 94. Los valores no describen I-485 ni desempeño de Indra. Representan una pregunta que la autoridad podría responder con sus propios registros.

Una auditoría real debe distinguir el error de detección del error de facturación. Puede leerse bien una matrícula y vincularse a una cuenta equivocada. También puede identificarse la cuenta correcta y aplicarse la tarifa de clase incorrecta. Para cada caso hay que guardar imágenes y lecturas disponibles, clase propuesta, tarifa aplicada, intervención humana, cargo final y resultado de cualquier disputa. El denominador debe ser todas las transacciones elegibles, no solo aquellas que alguien decidió revisar.

El coste incluye minutos de revisión, retraso de la factura, reclamaciones y devoluciones. Una revisión extensa puede elevar la exactitud y hacer que el cliente espere más para ver un cargo. La prueba debería comparar la etapa manual inicial con una muestra auditada después de retirarla, estratificando por clase, calidad de lectura y segmento. Si los errores se concentran en una condición, un control dirigido puede ser más barato que revisar todo. Si la tasa de cargo correcto cae al retirar la revisión, todavía falta evidencia para ampliar la automatización sin esa salvaguarda.

## Dos corredores, dos responsabilidades

Indra describe una oferta distinta para la I-66 Outside the Beltway, en Virginia. Su anuncio de 2019 presentó Mova Collect para peaje dinámico, con capacidades de aprendizaje profundo y detección automática de ocupación. El precio de los carriles de pago se relaciona con la densidad de tráfico. El contrato de concesión atribuye al desarrollador obligaciones de operación, revisión y cobro. La distribución de tareas entre el desarrollador y sus proveedores depende de sus contratos. [I6]

La asociación IBTTA reconoció en 2024 la tecnología de Indra en ese proyecto. El premio documenta reconocimiento sectorial. Para medir la eficacia operativa seguirían haciendo falta resultados de clasificación y revisión por clase, junto con el coste de las correcciones. La documentación citada no publica una tasa independiente de error o de resolución de reclamaciones. [I6][I6], [I11][I11]

En Carolina del Norte, la regla inicial de la I-485 usa longitud, hora y día. En Virginia, la oferta de Indra incluye precio dinámico y detección de ocupación. La diferencia cambia qué dato debe verificarse y quién soporta las consecuencias de un error. No conviene trasladar una regla de ocupación a la I-485, donde NCDOT señala que no existe el descuento general por alta ocupación de otros carriles de la región. [I3][I3], [I6][I6]

También hay sistemas complementarios. Indra describe la entrega de un subsistema de comunicación vehículo-infraestructura, C-V2X, en diciembre de 2025. STV y NCTA comunicaron en abril de 2026 un piloto de peaje conectado. Por separado, NCTA identifica Lanternn, de Valerann, en un piloto de detección de incidencias. Son funciones y estados de implantación distintos. La presencia de varias soluciones en un corredor impide atribuir sus resultados indistintamente a Indra. [I2][I2], [I7][I7]

## El negocio de integrar y mantener

Indra lleva años trabajando en tráfico y peajes. Su informe de 2005 recoge proyectos de control y gestión en Santiago de Chile y un sistema de peaje en un tramo del Circuito Exterior Mexiquense. El de 2011 describe peajes sin barrera en concesiones de Texas. La trayectoria muestra una actividad de integración de carretera y sistemas comerciales. Esos antecedentes no acreditan el uso de aprendizaje automático en los proyectos históricos. [I10]

<figure>
  <img src="/assets/images/indra/alcobendas.jpg" width="1280" height="573" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Sede de Indra en Alcobendas">
  <figcaption>Sede de Indra en Alcobendas. La división de Movilidad integra sistemas de peaje como el estudiado en Carolina del Norte.<br><small><a href="https://commons.wikimedia.org/wiki/File:Indra_headquarters_%28Alcobendas%2C_Spain%29_01.jpg">Luis García (Zaqarbal) · Wikimedia Commons</a> · 2016-04-18 · <a href="https://creativecommons.org/licenses/by-sa/3.0/es/">CC BY-SA 3.0 ES</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

En la I-485, Indra anunció su adjudicación junto a Parsons y un periodo base de mantenimiento de cinco años con posibles prórrogas. El contrato cubre trabajo de implantación y operación tecnológica. Para el proveedor, el retorno depende de ingresos contractuales, costes de instalación, mantenimiento, soporte y responsabilidades asumidas. Para el operador, el resultado depende además de exactitud de cobro, disponibilidad, atención y recaudación efectiva. Son cuentas económicas diferentes. [I2]

El contrato puede crear ingresos al instalar equipos, integrar interfaces y prestar servicios posteriores. Las fuentes públicas consultadas no desglosan el precio ni el margen de la función de clasificación en la I-485. Tampoco publican cuánto paga la autoridad por cada disputa. Un sistema más eficiente puede beneficiar al operador sin trasladar todo ese beneficio al margen de Indra. Para conocer la distribución harían falta condiciones de remuneración, niveles de servicio y costes de cumplimiento.

La apertura de un corredor tampoco equivale a la firma de un contrato. Entre ambos momentos se encuentran instalación, pruebas, aceptación y puesta en operación. La información de NCTA sobre preparación incluye pruebas de interfaz y formación de personal. Un equipo de soporte puede seguir siendo necesario tras la apertura. Evaluar el contrato exige incluir estas etapas y los costes de mantener equipos y software durante su vigencia. [I5]

## Contratación, cartera e ingresos

Indra declaró 264 M€ de ingresos de Movilidad en los primeros nueve meses de 2026, frente a 258 M€ en el mismo periodo de 2025. El margen EBIT pasó de 3,7 % a 2,2 %. El EBIT publicado fue de 9 M€ y 6 M€, respectivamente. Las cifras de importe están redondeadas. El margen refleja el resultado del segmento, que incluye negocios y proyectos distintos del peaje de Carolina del Norte. [I8]

En el mismo periodo la contratación neta pasó de 292 M€ a 942 M€. La cartera al cierre pasó de 976 M€ a 1.699 M€. Indra identifica 605 M€ de Transport for London, TfL, dentro de la contratación. La contratación recoge nuevos compromisos del periodo. La cartera representa trabajo contratado pendiente. Los ingresos corresponden al trabajo reconocido en el periodo según las condiciones contables aplicables. Una firma plurianual puede aumentar contratación y cartera antes de producir ingresos a lo largo de la ejecución. [I8]

{{ include_html("snippets/analisis-de-empresas/indra/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/indra/negocio.html", anim_shell="on") }}

TfL confirma un contrato de siete años para operar, mantener y desarrollar su sistema de recaudación de transporte, incluido Oyster y el pago sin contacto. En noviembre su comité de auditoría seguía tratando la transición. Es un sistema de transporte público distinto del peaje I-485. El importe registrado como contratación de Indra no representa pagos de pasajeros ni facturación ya realizada por la empresa. [I9]

Esta separación importa al interpretar el crecimiento. La entrada de un contrato grande puede elevar la cartera sin mejorar de inmediato el margen. La entrega de un proyecto puede generar ingresos mientras consume recursos de integración y soporte. La evolución del EBIT del segmento combina todos esos efectos. La publicación no ofrece un margen de IA ni el resultado individual de la I-485.

Para valorar la clasificación hay que distinguir también la recaudación de la autoridad del precio de la tecnología. Si un conductor paga diez unidades monetarias por un trayecto, ese importe no es automáticamente ingreso del proveedor. El contrato puede remunerar instalación, mantenimiento u otros servicios en condiciones específicas. Sin el contrato económico no cabe inferir un porcentaje de cada peaje para Indra.

## Una prueba por cargo correcto

**Diseño propuesto.** Tomaría una muestra de pasos autorizada para evaluación y construiría una referencia revisada de clase, segmento, hora, cuenta y tarifa aplicable. La revisión debería incluir muestras de vehículos de longitud distinta, remolques, condiciones de iluminación y densidad de tráfico. Conviene separar clases poco frecuentes porque una media global elevada puede ocultar errores concentrados en ellas.

Vincularía cada paso con el registro emitido, el cargo y cualquier corrección posterior. Un paso sin cargo se mantendría en la muestra. Un cargo duplicado se contaría como error adicional. Para cada clase mediría clasificaciones correctas sobre pasos de referencia y cargos correctos sobre pasos facturables. Registraría también cargos erróneos por mil cargos emitidos y diferencias monetarias por tipo de error.

El flujo de impugnación tendría sus propios denominadores. Mediría expedientes por mil cargos, proporción resuelta, reversos sobre cargos impugnados y tiempo hasta resolución. Una reclamación puede incluir varios cargos, de modo que habría que enlazar cada expediente con sus transacciones. La auditoría de una muestra de cargos no impugnados permitiría detectar errores silenciosos.

Para aislar el aporte de la clasificación asistida compararía dos procesos equivalentes sobre una muestra permitida. Uno seguiría el flujo habitual y otro usaría la asistencia evaluada. Siempre que fuera viable asignaría casos al azar y mantendría el mismo criterio de revisión final. Una prueba retrospectiva ayudaría a medir clasificación sobre los mismos pasos, aunque la carga de trabajo real exigiría observar tiempos y excepciones en operación.

La evaluación incluiría la revisión humana de casos difíciles. Si el sistema deriva más casos al personal, el tiempo de detección puede bajar mientras aumenta el tiempo total de resolución. Si deja pasar errores que antes se corregían, el ahorro inicial puede reaparecer como reclamación. El resultado debe observarse durante una ventana suficiente para incorporar cargos tardíos y reversos.

## Cuánto cuesta resolver bien

Sumaría el coste de captación, procesamiento, integración, mantenimiento, revisión y atención. Separaría costes fijos de costes variables y registraría el tiempo empleado por autoridad y proveedor. El coste por cargo correcto dividiría el coste total de la cohorte entre los cargos válidos correctamente emitidos. Los costes de pasos fallidos, duplicados y casos pendientes seguirían dentro del numerador.

**Ejemplo hipotético.** Dos procesos reciben 10.000 pasos facturables comparables. Ambos terminan con 9.800 cargos correctos después de las correcciones. El proceso habitual cuesta 19.600 € en total. El asistido cuesta 15.680 € antes de integrar y mantener la herramienta, que añade 5.000 € imputados al periodo. El coste por cargo correcto sería 2 € en el habitual y 2,11 € aproximadamente en el asistido. El ahorro operativo de 3.920 € no cubre el coste añadido.

{{ include_html("snippets/analisis-de-empresas/indra/coste.html", anim_shell="on") }}

Si el coste imputable de la herramienta fuera 2.000 €, el coste asistido total sería 17.680 € y el coste por cargo correcto, unos 1,80 €. La mejora dependería de mantener la calidad y el número de pasos cobrados. Son cifras ilustrativas sin relación con costes publicados para la I-485. Una diferencia de cobro pendiente o una pérdida de pasos válidos cambiaría la conclusión.

El operador también debería medir el importe recuperado y el corregido, porque los errores tienen consecuencias monetarias distintas. Un cargo excesivo puede generar un reverso y trabajo de atención. Un paso válido sin cobrar puede reducir la recaudación. La comparación debe usar tarifas equivalentes y evitar tratar cobros indebidos como ingresos sostenibles.

Para evaluar el retorno de Indra habría que conocer qué parte de sus ingresos depende de la implantación, de la operación o de los niveles de servicio. El ahorro del operador puede quedar en la autoridad o repartirse según el contrato. Una mejora técnica puede exigir inversión adicional del proveedor. La publicación segmentada carece de datos suficientes para calcular esa distribución.

## El peaje conectado necesita cerrar el cargo

El piloto C-V2X de Indra propone que el coche reciba avisos de peaje en la pantalla y que el vehículo pueda participar en el pago con una norma común [comunicado del piloto C-V2X](https://www.indracompany.com/sites/default/files/250602_np_indra_tecnologia_c-v2x_coche_conectado_.pdf#page=1). El mecanismo intenta retirar pasos de aplicaciones y dispositivos distintos, además de reducir detenciones o cambios de carril en los pórticos. La mejora de interfaz solo tiene valor económico si también deja un cargo correcto, atribuible al viaje y conciliado con la cuenta del conductor.

La prueba debe seguir el recorrido de cada cruce desde la detección hasta el cargo final. Registrar identidad del vehículo, clase, tarifa mostrada, autorización, importe facturado, correcciones y reclamaciones permite separar velocidad de lectura y precisión de facturación. Un sistema puede leer antes y aun así enviar una categoría errónea o generar una disputa posterior. Por eso el coste por cargo correcto es más informativo que el número de transacciones procesadas.

Una comparación válida emparejaría tramos y horas de tráfico parecidos entre el flujo actual y el nuevo. Mantendría constante la política tarifaria, contaría operaciones fallidas y seguiría los ajustes posteriores. Si la nueva ruta reduce tiempo y contactos por cargo sin subir omisiones ni reversos, Indra y el operador podrían extenderla a más carriles. Si el mismo resultado se obtiene con una mejora del identificador actual, la opción simple tendría menor coste de integración y soporte.

El comunicado describe un método basado en SAE J3217 y una experiencia potencialmente menos fragmentada, pero no publica una tasa de lectura, error, coste o reducción de congestión. Tampoco permite inferir ahorros de plantilla o ingresos. La inversión se justificaría con resultados por viaje y una explicación de quién absorbe los errores de cobro. Hasta entonces, el piloto demuestra arquitectura posible, no rendimiento medido del servicio en producción. La fecha y el sentido de cada viaje deberían quedar unidos a los datos del sistema para poder comparar los casos de forma auditable.

## Qué observar en 2027–2028

**Escenario propio — menos revisión por cargo correcto.** Si la clasificación mejora sin perder pasos válidos, el operador podría reducir trabajo manual y correcciones. La evidencia sería una caída del coste completo por cargo correcto junto con errores y reversos controlados por clase.

**Escenario propio — velocidad con trabajo desplazado.** Una lectura rápida podría trasladar discrepancias a facturación o atención. Subirían los contactos por cargo o el tiempo por expediente. Una reducción del tiempo en carretera tendría valor limitado si el coste posterior absorbiera el ahorro.

**Escenario propio — expansión contractual.** Nuevos contratos podrían aumentar ingresos futuros de Movilidad. La cartera y contratación ofrecerían señales de actividad comercial, mientras los márgenes mostrarían el resultado agregado de ejecución. La prueba de una mejora específica de IA seguiría requiriendo resultados operativos y costes atribuibles.

**Conclusión · interpretación propia.** La I-485 ofrece un caso documentado de tecnología de detección integrada con un operador que conserva la facturación y las reclamaciones. La I-66 ilustra otra configuración con precio dinámico y responsabilidades de concesión diferentes. Para valorar la contribución de Indra hay que seguir el paso hasta el cargo correcto y su eventual corrección. La calidad y el coste de ese recorrido todavía no se pueden deducir de los viajes acumulados ni de la contratación de Movilidad.

## También en la colección

- [Ferrovial y las decisiones del operador de carriles](09_ferrovial.md)
- [Aena y la coordinación de operaciones](08_aena.md)
- [Amadeus y la ejecución de una reserva](13_amadeus.md)

## Fuentes

- [I1] NCTA, comité de operaciones, abril de 2024, p. 20.
- [I2] Indra, adjudicación de la I-485 y [apertura de febrero de 2026](https://www.indragroup-usa.com/en/news/indra-group-marks-u-s-milestone-with-official-opening-of-i-485-express-lanes-in-north-carolina).
- [I3] NCDOT, apertura, y [NC Quick Pass, reglas I-485](https://www.ncquickpass.com/i-485-faq/).
- [I4] NCDOT, ajuste de tarifas de junio de 2026, y [NC Quick Pass, disputas](https://www.ncquickpass.com/dispute-a-toll/).
- [I5] NCTA, preparación de operación, febrero de 2026, p. 37.
- [I6] Indra, I-66, y [VDOT, contrato Transform 66](https://p3.virginia.gov/media/p3/documents/p3-agreements/transform-66-otb/CA-Exhibit-C-c.pdf#page=162).
- [I7] STV, piloto C-V2X, y [NCTA, detección de incidencias](https://www.ncdot.gov/divisions/turnpike/Pages/roadway-incident-detection-program.aspx).
- [I8] Indra, resultados 9M26, p. 7, y [presentación](https://www.indragroup.com/cms-content/2026/10/Equity-Story-Octubre-1.pdf#page=68).
- [I9] TfL, cuentas 2025/26 y [comité de noviembre de 2026](https://content.tfl.gov.uk/aac-20261111-agenda-papers-public.pdf#page=163).
- [I10] Indra, informes 2005 y [2011](https://www.indragroup.com/cms-content/2025/08/indra-informe-anual-eng.pdf#page=100).
- [I11] Indra, reconocimiento IBTTA, septiembre de 2024.

[I1]: https://www.ncdot.gov/about-us/board-offices/boards/turnpike-authority/Documents/2024-04-18-operations-committee-meeting-presentation.pdf#page=20
[I2]: https://www.indragroup.com/en/news/indra-awarded-contract-north-carolina-us-implement-advanced-tolling-system-3d-lidar
[I3]: https://www.ncdot.gov/news/press-releases/Pages/2026/2026-02-27-i-485-express-lanes.aspx
[I4]: https://www.ncdot.gov/news/press-releases/Pages/2026/2026-06-23-I485-toll-rates-adjusted.aspx
[I5]: https://www.ncdot.gov/about-us/board-offices/boards/turnpike-authority/Documents/2026-02-19-turnpike-operations-committee-presentation.pdf#page=37
[I6]: https://www.indragroup.com/cms-content/importacion/191030_np_indra_awarded_a_eu75_million_contract_in_the_us_to_implement_a_state-of-the-art_ai_toll_system.pdf#page=1
[I7]: https://stvinc.com/news/stv-and-north-carolina-turnpike-authority-complete-nations-first-connected-vehicle-tolling-pilot/
[I8]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7B1d2abf3d-c5b9-4a00-8e3c-fb24fdcab91c%7D#page=7
[I9]: https://tfl.gov.uk/api/document/annualreport2026.pdf?id=06e92c97-6e88-4a16-b29d-bde6ca626875&type=document#page=48
[I10]: https://www.indragroup.com/cms-content/importacion/Activities%20Report%202005.pdf#page=51
[I11]: https://www.indragroup.com/en/news/indra-awarded-ibtta-toll-excellence-award-private-sector-innovation-category-tolling
