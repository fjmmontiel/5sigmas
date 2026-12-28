---
title: "LVMH · Preparar una conversación y descubrir un producto"
seo_title: "LVMH · Preparar una conversación y descubrir un producto"
description: "Cómo usan Tiffany y Sephora los datos de clientes y productos para preparar una conversación y orientar una compra en LVMH."
lang: es
date: 2026-12-03
date_modified: '2026-12-27'
hide:
  - navigation
video: lvmh-video.mp4
video_date: 2026-12-04
video_poster: lvmh-video.jpg
video_title: Cómo usa LVMH la IA en la atención
video_summary: Tiffany, Sephora y atención asistida
video_duration: PT132.166667S
video_captions: lvmh-video-visual-text.vtt
video_transcript: lvmh-video-transcript.html
video_chapters:
- name: "Dos recorridos de compra"
  start: 0
  end: 11
- name: "Cómo se distribuye el grupo"
  start: 11
  end: 21.833333
- name: "Dónde opera Sephora"
  start: 21.833333
  end: 32.866667
- name: "Del grupo a la tienda"
  start: 32.866667
  end: 43.9
- name: "Tiffany · Minutos de preparación"
  start: 43.9
  end: 54.933333
- name: "Hasta dónde llegaba el piloto"
  start: 54.933333
  end: 65.966667
- name: "Antes de mostrar una recomendación"
  start: 65.966667
  end: 77
- name: "La comunidad y el uso de la herramienta"
  start: 77
  end: 88.033333
- name: "Sephora · Cuántas compras faltan"
  start: 88.033333
  end: 99.066667
- name: "Ventas y resultado de LVMH"
  start: 99.066667
  end: 110.1
- name: "El margen del primer semestre"
  start: 110.1
  end: 121.133333
- name: "Distintos ritmos hasta septiembre"
  start: 121.133333
  end: 132.166667
video_takeaways:
  - "Cada maison mantiene separados sus datos de clientes."
  - "El piloto de Sephora ofrecía recomendaciones y dejaba el pago para una fase posterior."
  - "Las devoluciones afectan al margen de cada venta."
---

# LVMH · Preparar una conversación y descubrir un producto

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/laboratorio.html", anim_shell="on") }}

Una asesora de Tiffany tiene una cita por la tarde. El cliente compró una pieza hace meses y podría estar buscando un regalo. Antes de recibirlo, ella revisa el historial disponible y considera qué otras piezas tendría sentido mostrar. Una sugerencia automática puede ahorrar tiempo de búsqueda. También puede distraerla con una pieza que ya descartó en una conversación anterior. La escena es hipotética y plantea una decisión concreta. ¿Cuánto trabajo queda realmente por hacer cuando el sistema propone una recomendación?

En otra ciudad, una persona pregunta en una conversación digital por productos de belleza. Puede recibir opciones de Sephora, comparar alternativas y decidir si compra. El canal puede atraer a alguien que nunca habría abierto la aplicación de la tienda. También puede trasladar una compra que ya se habría producido por otra vía. Para la marca, el valor depende de lo que ocurre después de la recomendación y de cuánto margen queda al terminar la operación.

LVMH reúne ambos problemas. En Tiffany, una persona conserva la conversación y utiliza datos para prepararla. En Sephora, el descubrimiento puede comenzar en una plataforma externa. Al corte del 21 de diciembre de 2026 hay evidencia de ambos enfoques, con distintos grados de despliegue. La pregunta económica es qué parte del servicio mejora y qué coste añade cada recorrido. [Entrevista al director de sistemas de LVMH][cio] · [Piloto de Sephora][sephora]

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/recorrido.html", anim_shell="on") }}

## El valor económico de una relación con el cliente

LVMH registró 80.807 millones de euros de ventas en 2025 y 17.755 millones de resultado operativo corriente. El margen correspondiente fue del 22,0 %, frente al 23,1 % en 2024. Al cierre del ejercicio el grupo reunía 75 maisons y 6.283 tiendas. De estas últimas, 2.242 correspondían a Sephora. Son cifras del conjunto comercial y de una red concreta. Ninguna indica cuántas tiendas utilizan un asistente de IA. [Documento de registro 2025, cifras clave y red comercial][urd]

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/tiendas.html", anim_shell="on") }}

La escala ayuda a entender el interés por financiar una base tecnológica compartida. Una inversión en acceso a datos, herramientas y controles puede servir a varias marcas. El coste de adaptar esa base a una conversación de joyería puede diferir del de mantener un catálogo de belleza disponible en una plataforma externa. El presupuesto común solo se justifica si la suma de los usos cubre los costes que comparten y los que corresponden a cada marca.

El margen del grupo tampoco puede aplicarse directamente a una compra adicional. Incluye negocios, estructuras de costes y mercados distintos. Una venta de joyería y una cesta de belleza tienen costes comerciales diferentes. Para decidir si una herramienta merece mantenerse hay que identificar la contribución de la operación concreta después de los costes que cambian con ella.

Las cuentas más recientes ofrecen contexto para esa distinción. En el primer semestre de 2026 LVMH publicó ventas de 38.644 millones de euros y resultado operativo corriente de 8.691 millones, con un margen del 22,5 %. En los nueve primeros meses, las ventas ascendieron a 57.148 millones, con un crecimiento orgánico del 2 % y una caída del 2 % en cifras declaradas. Relojes y Joyería creció un 8 % en términos orgánicos y Distribución Selectiva un 6 %. Los segmentos contienen otras marcas y canales. La evolución no permite atribuir ventas a las herramientas descritas. [Resultados del primer semestre][h1] · [Ventas a nueve meses][q3]

## Tiffany · Preparar una recomendación para la conversación

En una entrevista publicada en junio de 2025, Franck Le Moal, director de sistemas de LVMH, situó la construcción del núcleo de la plataforma de datos en 2021 y 2022. Describió BigQuery como un componente central y explicó que las marcas conservaban una separación de sus datos. La plataforma permitía desarrollar servicios comunes mientras cada maison seguía siendo responsable de su implantación y soporte. [Entrevista de Google Cloud a Franck Le Moal][cio]

<figure>
  <img src="/assets/images/lvmh/tiffany.jpg" width="1280" height="720" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Tienda de Tiffany en la Quinta Avenida de Nueva York">
  <figcaption>La tienda de Tiffany en 2019, antes de su reforma. La preparación de la cita ocurre antes de que el cliente llegue al mostrador.<br><small><a href="https://commons.wikimedia.org/wiki/File:Tiffany_and_Co_Flagship_(48064047593).jpg">Ajay Suresh · Wikimedia Commons</a> · 2019-06-14 · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · Versión JPEG de Commons</small></figcaption>
</figure>

Tiffany apareció como ejemplo de trabajo con agentes para asesores. Según Le Moal, las herramientas pueden ayudar a conocer al cliente y sugerir piezas u ofertas a través del asesor. La conversación sigue en manos de la persona que atiende la cita. La entrevista describe el modo de uso y deja sin cuantificar las tiendas y los asesores que lo empleaban. Tampoco ofrece una tasa de aceptación de las sugerencias ni un efecto medido sobre las ventas.

La diferencia entre recuperar información y recomendar una pieza importa para evaluar el trabajo. Una ficha puede contener una compra anterior y una preferencia registrada. La sugerencia añade una interpretación sobre lo que podría interesar hoy. Esa interpretación puede ser útil aunque la compra anterior tenga poca relación con la nueva ocasión. La asesora conoce el contexto de la conversación y puede descartar una propuesta que el historial por sí solo no permite juzgar.

Una evaluación tendría que observar cuánto tarda la preparación completa de una cita. Si el sistema reduce la búsqueda de doce a cinco minutos, pero obliga a dedicar cuatro minutos adicionales a comprobar las sugerencias, el ahorro efectivo es de tres minutos. La comparación debe dar a ambos métodos acceso al mismo historial y catálogo. De otro modo, una mejora en la calidad de los datos podría confundirse con el valor del agente.

También hay citas sin historial suficiente. Un cliente nuevo puede llegar con una necesidad precisa, y un cliente habitual puede buscar un regalo para otra persona. En esos casos, la información histórica puede orientar poco. Conviene registrar cuántas citas entran en la evaluación y por qué algunas quedan fuera. Si se estudian solo clientes recurrentes con fichas completas, el resultado puede servir para ese grupo y resultar poco útil para decidir una extensión a toda la red.

La calidad de la preparación exige otra comprobación. Una cita más rápida puede acabar con una selección peor o con más correcciones durante la conversación. El tiempo ahorrado tiene valor si la calidad del servicio se mantiene. La revisión de una muestra de citas, junto con el motivo de los descartes, ayudaría a distinguir una sugerencia pertinente de una coincidencia superficial con una compra anterior.

## Una plataforma común con marcas separadas

Google Cloud publicó en julio de 2025 un balance de las plataformas generativas de LVMH. Hablaba de más de 40.000 usuarios mensuales y más de 1,5 millones de consultas. Entre los usos figuraban el análisis de documentos y las traducciones. La cifra se refiere a plataformas globales, con trabajos de muchas clases. La publicación no define inequívocamente la frecuencia del recuento de consultas. La entrevista de junio recoge 1,5 millones en su respuesta final, aunque su resumen automatizado omite la unidad de millón. [Balance de Google Cloud, apartado LVMH][usage]

Usuarios mensuales y consultas cuentan actividades diferentes. Dividir una cifra por la otra supondría conocer el periodo y la población de ambas. Tampoco permite identificar cuántas consultas tuvieron lugar antes de una cita de Tiffany. Una misma persona puede formular varias preguntas para completar una tarea, y varias consultas pueden terminar sin una decisión útil. Para estudiar la productividad de la atención habría que contar citas terminadas y tiempo de preparación.

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/avisos.html", anim_shell="on") }}

La separación entre maisons condiciona la economía de compartir infraestructura. Una herramienta puede reutilizar componentes comunes sin abrir el historial de clientes de una marca a otra. La gestión de permisos, la actualización de catálogos y la revisión de respuestas requieren trabajo permanente. Si una marca cambia su catálogo o su política de servicio, la aplicación necesita reflejarlo para que la sugerencia siga siendo útil.

En ese contexto, el coste de una plataforma puede repartirse de varias maneras. Si el grupo ya mantiene la base por otras razones, la decisión sobre un agente adicional debería considerar el gasto que provoca incorporarlo. Para decidir sobre toda la plataforma, también hay que contar la infraestructura compartida. La misma partida puede ser irrelevante para una decisión marginal y decisiva para una inversión de conjunto. Hacer explícita esa diferencia evita atribuir al agente costes ajenos o ignorar los que necesita para funcionar.

La entrevista presenta la colaboración con Google Cloud como parte de la construcción de la plataforma. Una relación de proveedor puede acelerar la implantación y generar dependencias en servicios, formatos y conocimientos internos. Para evaluar el coste total, el responsable necesita estimar el trabajo de mantener las integraciones y de revisar sus resultados cuando cambian los sistemas. Las fuentes consultadas no publican esos costes por maison.

## Sephora · Del descubrimiento a la compra

El 24 de marzo de 2026 Sephora anunció un piloto de su aplicación en ChatGPT en Estados Unidos. La propuesta ofrecía recomendaciones y descubrimiento de productos dentro de una conversación. Quien quisiera podía vincular su cuenta Beauty Insider para recibir sugerencias basadas en preferencias de su perfil. El anuncio también describía beneficios del programa, como promociones de envío y muestras. El pago dentro de la aplicación quedaba para futuras actualizaciones. [Sephora, anuncio del piloto][sephora]

El mismo anuncio mencionaba más de 80 millones de miembros activos del programa de fidelización en todo el mundo. Esa comunidad constituye una base potencial para servicios personalizados. El dato incluye mercados distintos y no mide cuántas personas vincularon su cuenta al piloto estadounidense. La vinculación voluntaria introduce una selección adicional. Quienes aceptan pueden tener más relación previa con la marca que quienes prefieren consultar sin identificarse.

En octubre Google anunció Universal Cart en Estados Unidos para Search y Gemini. Sephora figuraba entre los comercios con experiencias de pago simplificado. Google describió tanto el pago con Google Pay como la posibilidad de trasladar los productos al carrito del comercio para terminar allí. El vendedor conserva la confirmación y la atención al cliente. Es una integración distinta de la anunciada por Sephora en ChatGPT. [Google, Universal Cart, 15 de octubre][cart]

LVMH había presentado en VivaTech experiencias de Sephora en ChatGPT y Gemini con recomendaciones, selección y compra. Su descripción no fija fechas de activación del pago por integración o mercado. El anuncio de Google ofrece una referencia concreta para Universal Cart. Las fuentes revisadas no permiten fechar de igual forma una activación del pago dentro de ChatGPT. La distinción importa al medir conversiones, porque un traslado al sitio del comercio añade un paso y puede complicar el seguimiento. [LVMH, VivaTech 2026][viva]

## Una recomendación debe justificar cada dato

Sephora anunció un piloto estadounidense de su aplicación en ChatGPT para ayudar a descubrir productos mediante recomendaciones curadas. El [comunicado del piloto](https://newsroom.sephora.com/sephora-app-in-chatgpt-brings-a-new-personalized-beauty-experience/) presenta pagos y checkout directo como posibles actualizaciones futuras, no como funciones ya disponibles. La fuente tampoco publica usuarios, conversiones ni qué datos recibe cada sistema. Antes de medir compras, el flujo necesita decidir si una recomendación se puede sostener con información actual y autorizada.

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/umbral-operativo.html", anim_shell="on") }}

La consulta de una persona puede combinar tono de piel, preferencias, ingredientes y presupuesto. El sistema debe distinguir lo que la persona dijo de lo que infiere, y recuperar información vigente sobre el producto. Si falta un dato de ingrediente o hay una contradicción entre páginas, una asesora o fuente oficial debe intervenir. La salida puede ser una recomendación, una pregunta aclaratoria o una abstención. La decisión humana incluye qué datos se conservan, durante cuánto tiempo y si pueden reutilizarse fuera de la consulta.

El gráfico es hipotético y compara verificaciones de datos de producto por recomendación antes de mostrarla. Las unidades son comprobaciones, no sesiones ni compras. Una consulta sencilla requiere revisar categoría y disponibilidad. Una pregunta sobre ingredientes suma confirmación de composición. Una petición que cruza alergia y producto puede exigir fuente oficial y revisión humana; si no hay evidencia suficiente, la aplicación debería abstenerse. Más comprobaciones no prueban mejor conversión, pero hacen visible el coste de responder con seguridad.

Para evaluar el piloto, Sephora necesitaría consultas elegibles, recomendaciones mostradas, preguntas de seguimiento, clics, compras conservadas y devoluciones. Esos pasos deben mantener denominadores separados. La tienda también debería registrar campos utilizados, fuentes recuperadas, consentimiento, retención y motivo de escalado. El comunicado no facilita ese detalle ni prueba que la personalización incremente ventas. Atribuir una compra a la conversación exige un grupo comparable y una ventana que contemple devoluciones y compras que habrían ocurrido por otro canal.

La decisión de ampliar debe depender de evidencia del producto y del control de datos. Si una fuente está desactualizada, se detiene la recomendación y se ofrece una alternativa verificable. Si se usan datos sensibles sin justificación o consentimiento claro, el caso no debe liberarse aunque el embudo comercial mejore. El dato que cambiaría la conclusión sería una prueba por cohorte que informe calidad, compras conservadas, coste del canal y datos efectivamente compartidos. El piloto prueba una ruta de descubrimiento; no un retorno comercial ya medido.

## Tiffany · Cuánto vale preparar antes una cita

Consideremos una prueba hipotética con 10.000 citas al año. La preparación habitual requiere doce minutos por cita. Con la herramienta, la búsqueda y selección inicial requieren cinco minutos y la revisión otros dos. El tiempo total baja a siete minutos. Si la calidad del servicio se mantiene, el ahorro es de cinco minutos por cita, unas 833 horas al año. A 36 euros por hora, el valor de ese tiempo es de 30.000 euros.

Supongamos que el coste incremental anual del agente asciende a 24.000 euros. Incluye la integración atribuible al caso, la operación, la formación y el seguimiento de calidad. La diferencia es de 6.000 euros a favor de la herramienta. Se trata de un escenario ilustrativo con cantidades inventadas. El valor del tiempo tampoco equivale necesariamente a una reducción de nómina. Puede convertirse en capacidad para atender más citas o mejorar el servicio, siempre que exista demanda y el tiempo liberado sea aprovechable.

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/coste.html", anim_shell="on") }}

El punto de equilibrio es de cuatro minutos ahorrados por cita. Con 10.000 citas, cada minuto representa aproximadamente 6.000 euros al año a la tarifa supuesta. Si la revisión consume dos minutos adicionales y el ahorro real queda en tres, el valor baja a 18.000 euros y el saldo pasa a menos 6.000. Esta sensibilidad explica por qué medir solo la rapidez de la primera respuesta puede dar una impresión equivocada.

El coste también cambia con la cobertura. Si solo 5.000 citas tienen un historial utilizable y mantienen el ahorro de cinco minutos, el valor baja a 15.000 euros. Con el mismo coste fijo de 24.000, el saldo sería negativo en 9.000. Una evaluación del despliegue debería distinguir el coste fijo del variable y comprobar si la calidad de las fichas mejora con el tiempo. La cifra global de usuarios de IA no resuelve esa pregunta.

Para convertir las horas en valor comercial habría que observar qué ocurre con la agenda. Una asesora que recupera cinco minutos dispersos entre citas quizá no pueda ofrecer una cita más. Si el equipo utiliza ese tiempo para preparar mejor la atención, el beneficio puede aparecer en indicadores de calidad o de continuidad de la relación. Atribuirle ventas adicionales exige una comparación propia y un periodo suficiente para observar compras posteriores.

## Sephora · La conversión tiene un coste por canal

Supongamos ahora 10.000 consultas elegibles en un canal conversacional. En un grupo comparable, sin la nueva experiencia, compra el 4 % de las personas. Con ella compra el 5 %. La diferencia es de cien compras. Si cada compra aporta 18 euros de margen después de costes variables, descuentos y devoluciones esperadas, el valor incremental asciende a 1.800 euros. Con 2.000 euros de coste adicional para ese volumen, el saldo es de menos 200 euros.

El umbral está en 112 compras adicionales, equivalente a 1,12 puntos porcentuales sobre 10.000 consultas, redondeando al siguiente pedido completo. El cálculo supone el mismo margen por compra en ambos grupos. Si el canal añade descuentos, gastos de plataforma o devoluciones, la diferencia de margen puede cambiar incluso con igual conversión. Si las compras son más pequeñas, la herramienta puede elevar el número de pedidos mientras reduce la contribución total.

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/compras.html", anim_shell="on") }}

La comparación necesita un denominador estable. Una consulta puede incluir varios mensajes y una persona puede iniciar varias conversaciones antes de comprar. Contar cada mensaje como una oportunidad diluye la tasa y permite que un cambio en el diseño de la interfaz parezca una variación de demanda. Una prueba podría definir como unidad la persona elegible durante una ventana determinada, con reglas para deduplicar y atribuir compras entre canales.

La atribución es especialmente importante cuando el cliente empieza en una plataforma y termina en la web de Sephora. Una compra registrada en el último canal puede ocultar la contribución del anterior. También puede ocurrir que el nuevo canal se lleve el crédito por una compra que ya estaba decidida. Para estimar el efecto incremental conviene comparar grupos expuestos y no expuestos, seguir las compras observables en todos los canales y declarar la parte que no se puede enlazar.

Las devoluciones pueden alterar la conclusión semanas después. Una recomendación que conduce a más pedidos y también a más devoluciones exige esperar a que madure la ventana de retorno. Conviene registrar el margen realizado una vez descontados costes de envío, preparación y gestión de devoluciones. El coste de plataforma debe incluirse según las condiciones efectivas del acuerdo, que no se detallan en los anuncios consultados. Los 18 euros y los 2.000 del ejemplo son supuestos y no tarifas publicadas por Sephora.

## Quién conserva la relación con el cliente

La atención de Tiffany y el descubrimiento de Sephora plantean decisiones diferentes sobre la relación comercial. En la primera, el asesor puede contrastar la sugerencia con lo que escucha durante la cita. En la segunda, la plataforma participa en el momento en que el cliente formula su necesidad. La marca necesita conocer qué información recibe, qué puede usar con autorización y qué parte del recorrido puede observar después.

La vinculación voluntaria de Beauty Insider añade una decisión del cliente. Una experiencia personalizada depende de que el perfil contenga preferencias útiles y de que estas estén disponibles para el uso consentido. Los clientes que no vinculan su cuenta pueden necesitar recomendaciones generales. Comparar directamente a ambos grupos puede atribuir a la personalización diferencias que ya existían en su relación con Sephora.

Los catálogos y la disponibilidad también condicionan el servicio. Una sugerencia que no puede comprarse en el mercado del cliente añade pasos y puede generar una consulta al equipo de atención. Mantener precios, existencias y condiciones de entrega actualizados tiene un coste. Para valorar el canal, el responsable necesita observar la frecuencia de recomendaciones que requieren corrección y el tiempo dedicado a resolver excepciones.

La separación de datos por maison descrita por el director de sistemas ofrece una referencia de gobierno. Compartir infraestructura puede facilitar desarrollos comunes y exige mantener límites de acceso y responsabilidades claras. Las fuentes públicas no detallan los permisos de cada caso ni los acuerdos comerciales completos con las plataformas. Una evaluación empresarial debe reconocer esos límites antes de suponer que un dato disponible en un lugar puede trasladarse a otro.

## Una prueba que pueda cambiar la decisión

Para Tiffany, una comparación útil asignaría citas elegibles a la preparación habitual o a la asistida, manteniendo acceso al mismo historial y catálogo. El registro incluiría tiempo de preparación, revisión de propuestas, correcciones durante la cita y una medida consistente de calidad del servicio. El análisis separaría clientes con historial suficiente y clientes nuevos. También tendría que considerar la experiencia de los asesores y las diferencias entre tiendas.

La señal favorable sería una reducción persistente del tiempo total con calidad comparable y un valor aprovechable superior al coste incremental. Si el ahorro desaparece al incluir la verificación o si aumenta el trabajo posterior, la tesis se debilita. Una tasa alta de aceptación de propuestas puede ayudar a localizar usos útiles, aunque por sí sola no prueba satisfacción ni margen adicional.

Para Sephora, el contraste debería seguir personas o grupos comparables desde la consulta hasta la compra y el cierre de las devoluciones. El resultado central sería el margen adicional por persona elegible después de los costes de canal. Un experimento por fases podría ayudar cuando la asignación individual no sea viable. Habría que controlar campañas, promociones, disponibilidad de producto y diferencias de mercado para evitar atribuir al asistente un cambio comercial simultáneo.

Una conversión más alta dentro del canal podría coexistir con ventas totales sin cambios si las compras se desplazan desde la web propia. En ese caso, el resultado dependería de diferencias de coste y servicio. Si la prueba muestra compras nuevas y margen positivo incluso después de considerar las devoluciones, la explicación de crecimiento incremental gana fuerza. Si la diferencia desaparece al sumar los demás canales, la hipótesis de redistribución resulta más plausible.

Una prueba también debería fijar de antemano cuándo se considera terminada una cita o una compra. Si una asesora vuelve a revisar la selección al día siguiente, ese tiempo pertenece a la preparación del servicio. Si una compra se cancela después de haber sido atribuida al canal, debe corregirse el margen observado. Mantener el mismo criterio durante todo el periodo evita que una mejora en el registro aparezca como una mejora comercial. La empresa podría publicar resultados agregados sin revelar historiales individuales, siempre que identificara las exclusiones y la incertidumbre de la comparación.

## Quién conserva el contexto entre una recomendación y la venta

Una recomendación de lujo puede ahorrar búsqueda y también estrechar la conversación a lo que el sistema ya conoce. LVMH describe Client Development como apoyo a asesores y gerentes con información sobre preferencias, junto con analítica, IA y herramientas de clienteling. La decisión comercial sigue siendo qué usar durante la cita y qué dejar a criterio del asesor. [La descripción corporativa de Data y Client Development](https://www.lvmh.com/en/join-us/discover-our-metiers/digital/) presenta esa capacidad como soporte de la relación y no como sustitución del equipo de tienda.

La infraestructura común también convive con marcas distintas. LVMH Tech explica que su plataforma Atom se adapta a las necesidades de cada Maison y que Omni-Retail comparte procesos, código y herramientas de implementación. Ese diseño puede reducir trabajo duplicado, pero no vuelve equivalentes los catálogos, reglas de atención ni permisos de cada marca. [La ficha de tecnologías de información de LVMH](https://www.lvmh.com/en/join-us/discover-our-metiers/information-systems-technologies) identifica esos componentes y su foco en protección de datos. Una prueba de personalización debería conservar por separado la autorización y la información disponible en cada Maison.

La iniciativa AI for ALL sitúa el despliegue en muchos negocios, con la convicción de mantener a las personas en el centro. Eso describe orientación corporativa, no adopción homogénea. Antes de atribuir una venta a una recomendación habría que saber qué clientas eran elegibles, cuántas recibieron la sugerencia y si el asesor la revisó. [La actualización sobre AI for ALL](https://www.lvmh.com/en/news-lvmh/ai-for-all-lvmh-accelerates-its-transformation-through-artificial-intelligence) sirve como marco de transformación, pero no publica un efecto comercial por recomendación.

En VivaTech 2026, LVMH presentó proyectos de distintas Maisons. CELIA, de CELINE, se describe como asistente para conocimiento de producto, servicios al cliente, análisis de rendimiento y procedimientos internos. Louis Vuitton anunció una experiencia conversacional dentro de su aplicación. Sephora expuso un recorrido de descubrimiento y compra en entornos conversacionales. Son casos separados con usuarios, objetivos y controles propios. [La cartera Maisons x Tech Partners de 2026](https://www.lvmh.com/en/news-lvmh/for-vivatechs-10th-anniversary-lvmh-showcases-how-innovation-drives-every-stage-of-its-value-chain) ayuda a no tratar cada anuncio como si fuera el mismo piloto.

El escaparate tecnológico de 2025 también muestra una cadena de valor, desde digitalizar un objeto hasta desplegar activos de producto y apoyar la logística. Algunas iniciativas incorporan escaneo, visión artificial y datos del artículo para orientar tareas concretas. El mecanismo importa porque una representación digital solo resulta útil cuando mantiene correspondencia con el producto físico y con el dato de inventario. [La selección de proyectos de 2025](https://www.lvmh.com/en/lvmh-x-vivatech-2025/maisons-x-tech-partners) aporta ejemplos de producto y operación, no una comparación económica entre marcas.

En 2024 el grupo describió herramientas de IA para ayudar a asesores en tienda y experiencias inmersivas basadas en modelos 3D. La fecha permite tratarlo como antecedente de capacidad, no como prueba de que una función actual conserva el mismo diseño o alcance. [El recorrido del Dream Garden en VivaTech 2024](https://www.lvmh.com/en/news-lvmh/lvmh-takes-viva-technology-2024-visitors-into-its-dream-garden) documenta esa etapa temprana y su criterio declarado de uso centrado en personas.

La descripción reciente del puesto de Head of Data en Louis Vuitton asigna a equipos funcionales tareas de segmentación, puntuación, identificación de clientes potenciales y activación, mientras deja la ejecución de campañas y las decisiones comerciales en los equipos de negocio. Es una distinción útil para diseñar una prueba. La plataforma puede priorizar; una persona conserva la decisión de contactar. [La ficha del puesto de Head of Data](https://www.lvmh.com/join-us/our-job-offers/TP04045) es un documento de responsabilidades, no evidencia de resultados ni de que el puesto ya haya desplegado cada capacidad.

## Qué observar hasta 2028

Los resultados de 2026 muestran crecimiento orgánico en Relojes y Joyería y Distribución Selectiva hasta septiembre. Son señales comerciales de segmentos amplios. La red de tiendas y las ventas de otras marcas influyen en las cifras. No ofrecen una medida del efecto de los agentes de Tiffany ni de los canales conversacionales de Sephora. Para evaluar el avance de las aplicaciones hacen falta indicadores más cercanos a las decisiones descritas.

Un informe útil de Tiffany mostraría citas elegibles, citas asistidas, tiempo completo de preparación y calidad observada. Añadiría el coste anual y explicaría cómo se aprovechan las horas liberadas. En Sephora, el cuadro distinguiría personas que consultan, personas que compran, pedidos devueltos y margen realizado. También identificaría el mercado y el canal de cierre. Estas medidas permitirían saber dónde hay una mejora y dónde solo cambia el recorrido.

La hipótesis favorable sostiene que una mejor preparación permite prestar el mismo servicio con menos trabajo o atender mejor una demanda existente. En belleza, sostiene que el nuevo canal ayuda a descubrir compras que de otro modo no se producirían. La explicación alternativa atribuye la actividad a la novedad del canal, a promociones o a una base de clientes ya muy vinculada a la marca. Ambas explicaciones se pueden contrastar con grupos comparables y costes completos.

Para el lector de negocio, la decisión final requiere dos cuentas separadas. Tiffany necesita comprobar el valor del tiempo después de revisar las sugerencias. Sephora necesita medir el margen de las compras adicionales después de devoluciones y costes de canal. LVMH ha descrito la infraestructura y los usos, con cifras de actividad global y anuncios de integración. El retorno específico sigue abierto mientras no se publiquen comparaciones que conecten cada uso con su resultado económico.

[Ver todos los análisis](../index.md)

[urd]: https://urd.lvmh.com/en/2025
[cio]: https://cloud.google.com/transform/lvmh-data-ai-platform-interview-franck-le-moal-luxury-gen-ai-louis-vuitton-sephora-dom-perignon
[usage]: https://cloud.google.com/blog/topics/customers/cool-stuff-google-cloud-customers-built-monthly-round-up-july-2025
[sephora]: https://newsroom.sephora.com/sephora-app-in-chatgpt-brings-a-new-personalized-beauty-experience/
[cart]: https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/
[viva]: https://www.lvmh.com/en/lvmh-x-vivatech-2026/maisons-x-tech-partners-2026
[h1]: https://www.lvmh.com/en/publications/accelerating-growth-in-the-second-quarter---solid-first-half-results
[q3]: https://www.lvmh.com/en/publications/continued-growth-in-the-third-quarter-of-2026
