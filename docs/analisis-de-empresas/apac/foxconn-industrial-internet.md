---
title: Foxconn Industrial Internet · ¿Defecto o reflejo?
seo_title: Foxconn Industrial Internet · ¿Defecto o reflejo?
description: FII describe la inspección óptica con AION. Calculamos cómo influyen los falsos avisos y los defectos omitidos en el coste de revisar una placa.
lang: es
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Foxconn Industrial Internet describe su plataforma de IA AION.
- Entre sus usos figura la inspección óptica automática.
- En el ejemplo, solo una de cada seis piezas enviadas a revisión tiene un defecto.
video: foxconn-industrial-internet-video.mp4
video_poster: foxconn-industrial-internet-video.jpg
video_title: Foxconn Industrial Internet · ¿Defecto o reflejo?
video_summary: FII describe la inspección óptica con AION. Calculamos cómo influyen los falsos avisos y los defectos omitidos en el coste de revisar una placa.
video_duration: PT131.166667S
video_captions: foxconn-industrial-internet-video-visual-text.vtt
video_transcript: foxconn-industrial-internet-video-transcript.html
video_chapters:
- name: "La placa permanece quieta"
  start: 0
  end: 10.333333
- name: "Una placa bajo dos lámparas"
  start: 10.333333
  end: 20.833333
- name: "La inspección en la plataforma AION"
  start: 20.833333
  end: 31.866667
- name: "Una línea fuera del entrenamiento"
  start: 31.866667
  end: 42.9
- name: "Imágenes con referencia confirmada"
  start: 42.9
  end: 53.933333
- name: "Qué aprende el detector de la misma placa"
  start: 53.933333
  end: 64.966667
- name: "Dos formas de contar los nueve aciertos"
  start: 64.966667
  end: 76
- name: "Las revisiones que se evitan"
  start: 76
  end: 87.033333
- name: "Dónde aparece el defecto"
  start: 87.033333
  end: 98.066667
- name: "El año dentro del acumulado"
  start: 98.066667
  end: 109.1
- name: "Avance sobre el mínimo de inversión"
  start: 109.1
  end: 120.133333
- name: "Resultados de los nueve primeros meses"
  start: 120.133333
  end: 131.166667
---

# Foxconn Industrial Internet · ¿Defecto o reflejo?

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/laboratorio.html", anim_shell="on") }}

En una fotografía de una placa electrónica aparece un punto brillante sobre una soldadura. Al cambiar la luz de sitio también se mueve el punto. La pieza es la misma. Si para entrenar un detector se fotografiaron todas las placas rechazadas bajo una lámpara y las buenas bajo otra, el sistema podría aprender qué lámpara se usó.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/luz.html", anim_shell="on") }}

Ese fallo hipotético explica por qué me interesa cómo Foxconn Industrial Internet (FII) organiza los datos de inspección. Una cámara puede captar miles de imágenes por turno. Conseguir que cada una tenga un dictamen fiable y que los ejemplos representen la siguiente línea de producción es un trabajo distinto.

## Qué ofrece AION y qué ha medido la fábrica

En la [presentación de AION](https://panel.fii-foxconn.com/m/xwzx/226.html), FII describe una plataforma de servicios de IA con herramientas de desarrollo de bajo código, monitorización y opciones de despliegue sobre servidores y servicios de nube. Entre los campos de aplicación identifica la inspección óptica automática. En su [informe de sostenibilidad de 2025, página 74](https://panel.fii-foxconn.com/static/upload/2026/06/30/202606302260.pdf#page=74), sitúa este tipo de inspección entre las formas de reducir fallos de detección y estabilizar el control visual.

Una planta podría usar la plataforma para preparar conjuntos de imágenes, entrenar versiones y distribuir un modelo aprobado. Para acreditar el resultado en una línea pediría la versión desplegada, la fecha, los productos cubiertos y los defectos encontrados después en otras estaciones. Las dos publicaciones no dan esa cadena de pruebas para la soldadura del ejemplo.

### La cifra que viene de otra línea de Foxconn

En enero de 2021 [Hon Hai describió el primer uso de NxVAE](https://www.honhai.com/en-us/press-center/events/csr-events/533) en algunas líneas de dispositivos portátiles en China continental. Tras ocho meses de desarrollo, el grupo comunicó que las necesidades de personal para inspeccionar defectos en esas líneas se habían reducido a la mitad. El método aprendía de ejemplos de producto bueno sin etiquetar. Para un fabricante que empieza a montar una referencia y apenas dispone de piezas rotas, esa es una ventaja práctica.

La cifra pertenece a una tecnología, unas líneas y una empresa que hay que identificar antes de utilizarla como referencia. El comunicado no demuestra que esas líneas trabajaran con AION, que pertenecieran a FII ni que el grupo redujera a la mitad su gasto en inspección. Un empleado que deja de revisar cada pieza para investigar las excepciones sigue cobrando y puede estar haciendo un trabajo más valioso.

En [su informe anual de 2025](https://mirror.fii-foxconn.com/static/upload/2026/03/12/202603129732.pdf#page=56), FII incluye la inspección óptica en su oferta de automatización. Para seguir el recorrido desde una herramienta comercial hasta un resultado de fábrica pediría el primer pedido que especifique modelo de cámara, referencia que se inspecciona, volumen contratado y criterio de aceptación. Después buscaría el acta de entrega. Una aplicación que lleva seis meses funcionando en paralelo con el inspector todavía puede estar esperando la autorización para decidir por sí sola.

## Dos maneras de equivocarse con una fotografía perfecta

Un conector puede estar intacto y ocupar la posición que correspondía a otro. Una cámara centrada en arañazos y soldaduras defectuosas podría aceptar los dos. En ese caso hace falta comparar la disposición de la placa con la lista de materiales de la orden de fabricación. Si el cliente cambia de revisión a mitad del turno, el mismo conector puede pasar de correcto a incorrecto sin que cambie un solo píxel.

<figure>
  <img src="/assets/images/foxconn-industrial-internet/contexto.jpg" width="1280" height="960" loading="lazy" decoding="async" alt="cámara de inspección usada para medir uniones de soldadura">
  <figcaption>Cámara de inspección de una máquina que comprueba pasta de soldadura: el sistema mide el color, el área y el volumen de las uniones. Es un ejemplo documentado de inspección visual automatizada, no una línea de Foxconn.<br><small><a href="https://commons.wikimedia.org/wiki/File:Inspection_camera.jpg">Nelatan</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></small></figcaption>
</figure>

[MVTec LOCO AD](https://www.mvtec.com/research-teaching/datasets/mvtec-loco-ad) ofrece 3.644 imágenes de cinco categorías para estudiar, entre otros problemas, objetos permitidos en lugares indebidos y componentes ausentes. [MVTec AD 2](https://www.mvtec.com/research-teaching/datasets/mvtec-ad-2) plantea otra dificultad con más de 8.000 imágenes y condiciones de iluminación que pueden faltar durante el entrenamiento. Son dos referencias externas para diseñar pruebas. Ninguna publica la puntuación de AION en la línea de FII.

### Una prueba de diez minutos con la placa inmóvil

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/decision.html", anim_shell="on") }}

En la superposición se ve algo que cualquiera puede repetir con una muestra y dos lámparas. El brillo cambia con el ángulo y la raya permanece en la tercera posición. Eso basta para organizar el siguiente turno de inspección. Aún hay varias explicaciones para la raya. Puede ser una grieta, una fibra que cayó sobre la pieza o una marca en la ventana protectora de la cámara.

Desplazaría la placa unos milímetros y tomaría una tercera fotografía. Si la raya permanece en la misma coordenada de la imagen mientras se desplaza el contacto C, revisaría antes la cámara. Si se mueve con el contacto, el inspector puede examinar la superficie con aumento y decidir si necesita una prueba eléctrica. Es una forma barata de evitar que las fotos de una ventana sucia terminen etiquetadas como ejemplos de soldadura defectuosa.

[Basler describe cómo colocar filtros de polarización](https://www.baslerweb.com/en-in/learning/illumination/) en la fuente de luz y en la cámara para reducir reflejos, especialmente en superficies no metálicas. En la placa distinguiría la cubierta de plástico de un conector y la soldadura que lo sujeta. El ajuste que hace legible el código de la cubierta puede eliminar el detalle que delata una deformación en el metal. Para aceptar la iluminación pediría al laboratorio que mostrase los dos defectos en la misma tanda de ensayo.

## El negocio de fabricar y el de inspeccionar

[FII declaró en 2025](https://panel.fii-foxconn.com/static/upload/2026/06/30/202606302260.pdf#page=6) ingresos de 902.887 millones de yuanes y activos totales de 456.224 millones. El primer importe acumula ventas de un ejercicio y el segundo mide recursos en una fecha. Ninguno permite calcular el margen que aporta una cámara o la inversión dedicada a AION. Es importante conservar el perímetro de FII al leer las cifras de otras empresas del grupo Foxconn.

La [página 72 del informe](https://panel.fii-foxconn.com/static/upload/2026/06/30/202606302260.pdf#page=72) recoge 11.151 millones de yuanes en I+D durante el ejercicio y un acumulado de 21.780 millones en el programa que arrancó en 2024. El compromiso supera 50.000 millones en cinco años. La empresa expone estas cantidades al hablar de tecnología limpia y productos sostenibles. Sería incorrecto registrarlas como gasto exclusivo en IA o sumar el ejercicio al acumulado.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/presupuesto.html", anim_shell="on") }}

### Los servidores que vende y la cámara que compra

En [los nueve primeros meses de 2026](https://big5.sse.com.cn/site/cht/www.sse.com.cn/disclosure/listedinfo/announcement/c/new/2026-10-30/601138_20261030_AC7M.pdf#page=1), FII ingresó 941.414 millones de yuanes, un 55,88 % más que en el mismo periodo de 2025. El beneficio atribuible a los accionistas de la cotizada fue de 40.375 millones y el flujo de caja de explotación quedó en 3.216 millones. Son cifras redondeadas de un informe trimestral sin auditar. El crecimiento de la facturación convive con una entrada de efectivo pequeña frente al beneficio. Para saber por qué habría que conciliar existencias, plazos de cobro y pagos a proveedores.

[La dirección relacionó el crecimiento](https://big5.sse.com.cn/site/cht/www.sse.com.cn/disclosure/listedinfo/announcement/c/new/2026-10-30/601138_20261030_AC7M.pdf#page=4) con la demanda de capacidad de cálculo para IA, la cuota ganada entre sus principales clientes y la actividad de los proveedores de nube. Una empresa que monta más equipos para esos compradores puede necesitar muchas más estaciones de prueba aunque la productividad de cada una siga igual. Para identificar una mejora de AION compararía minutos por mil placas de la misma revisión y el valor del material rechazado en el mismo punto de montaje.

En las [cuentas de gastos](https://big5.sse.com.cn/site/cht/www.sse.com.cn/disclosure/listedinfo/announcement/c/new/2026-10-30/601138_20261030_AC7M.pdf#page=10) figuran 8.173 millones de yuanes de investigación y desarrollo hasta septiembre, frente a 7.606 millones un año antes. En el [estado de flujos](https://big5.sse.com.cn/site/cht/www.sse.com.cn/disclosure/listedinfo/announcement/c/new/2026-10-30/601138_20261030_AC7M.pdf#page=13), los pagos por activos fijos, intangibles y otros activos a largo plazo pasaron de 10.034 a 14.088 millones. La primera partida recoge trabajo de investigación que se lleva a resultados. La segunda incluye activos con usos muy diversos. Para calcular lo invertido en inspección con IA faltan las órdenes de compra de cámaras y servidores y el coste del equipo que mantiene los modelos.

## Quién paga por adaptar la inspección

FII puede capturar el ahorro de revisar menos placas si cobra una tarifa fija por unidad aceptada y mantiene el precio. En la siguiente negociación, un cliente con acceso al desglose de costes puede pedir una rebaja. Si aporta además las etiquetas de defecto y exige un entorno aislado para su producto, habrá menos trabajo reutilizable al pasar al contrato siguiente.

Para estimar el margen que permanece en la fábrica reuniría las horas facturadas por ingeniería al cambiar de referencia, el coste de mantener una muestra de control y las devoluciones que paga el proveedor. En una serie corta, preparar la primera placa puede consumir más recursos que todas las inspecciones ahorradas durante el pedido.

### La alternativa que tiene el cliente en Amberg

En su [fábrica de electrónica de Amberg](https://references.siemens.com/en/reference/siemens-ag?id=RMW659284bf-7eb0-4686-8a01-1e40a2866b14_1696503065533), Siemens documenta la inspección de terminales insertados en pasta de soldadura para equipos de la familia SIMATIC S7. Describe cómo entrena en la nube, empaqueta el modelo y lo envía a ordenadores industriales que ejecutan la inspección junto a la línea. En la instalación participan cámaras de terceros. Es un ejemplo de cómo un fabricante con equipo de ingeniería propio puede repartir las compras entre varios especialistas.

A FII le pediría una oferta para entregar esa capacidad completa y otra para integrarla con las cámaras que ya posee el cliente. La segunda puede exigir más ingeniería al principio. A cambio, el comprador evita retirar equipos que funcionan y conserva la posibilidad de sustituir al proveedor del modelo. La primera tiene más sentido si una sola empresa asume el coste de resolver una caída de precisión aunque el origen esté en la lente.

El precio de cambiar una referencia se entiende mejor al repartirlo entre unidades. Con una factura de adaptación de 60.000 yuanes, un pedido de un millón de placas soporta seis céntimos de yuan por placa. Una serie de veinte mil soporta tres yuanes. Si el mismo detector requiere otra adaptación al cambiar el color del plástico, el coste puede repetirse varias veces aunque el dibujo eléctrico sea idéntico. Son cifras ilustrativas para decidir qué variantes deben incluirse en el precio inicial.

## La prueba que reservaría para el final

Si una placa pasa cuatro veces bajo la cámara, una partición aleatoria de fotografías puede dejar tres tomas en el entrenamiento y la cuarta en la evaluación. El detector ya habrá visto la geometría, los arañazos y el color del mismo objeto. Para empezar, mantendría juntas todas las tomas de cada número de serie.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/linea.html", anim_shell="on") }}

Después reservaría una línea completa con su propia iluminación y un lote de otro proveedor. Haría que dos inspectores clasificaran por separado una muestra y guardaría sus desacuerdos. Una zona que ninguno puede resolver con la foto debe pasar a otra prueba, como una comprobación eléctrica cuando corresponda. Etiquetarla a la fuerza convertiría una limitación del instrumento en un error de entrenamiento.

En una línea de alto volumen dedicaría parte del presupuesto a encontrar defectos entre las piezas aprobadas. Supongamos que el inspector comprueba trescientas placas elegidas al azar y todas están bien. Si la tasa real de escapes fuera de una por mil placas aceptadas, la probabilidad de ver precisamente cero defectos en esa muestra sería de alrededor del 74 %. Basta elevar 0,999 a la potencia 300 bajo el supuesto de observaciones independientes.

Con tres mil placas esa probabilidad baja a cerca del 5 %. Aun así, tres mil unidades consecutivas pueden compartir el mismo rollo de componentes y la misma temperatura del horno. Repartiría el esfuerzo entre días, hornos y lotes de suministro. Guardaría aparte las piezas defectuosas preparadas por el laboratorio. Sirven para comprobar si el sistema reconoce una grieta conocida y distorsionan la frecuencia natural de grietas si entran en la estimación de la línea.

## Una referencia revisada vale más que muchas fotos

El informe anual de Foxconn Industrial Internet incluye inspección óptica automática entre sus soluciones de automatización y señala como objetivo reducir omisiones y estabilizar la revisión. [La tabla de productos del informe 2024 recoge esa función](https://static.cninfo.com.cn/finalpage/2025-04-30/1223421561.PDF#page=59), pero no publica tasas de detección, falsos avisos ni resultados por línea. Para evaluar una inspección visual, primero hay que confiar en la referencia usada para medirla.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/umbral-operativo.html", anim_shell="on") }}

Una cámara puede generar miles de fotografías y seguir sin demostrar que el sistema reconoce el defecto correcto. Si el conjunto de prueba está mal etiquetado, la puntuación del modelo mide acuerdo con una referencia equivocada. En una placa electrónica, una marca de soldadura aceptable podría confundirse con un puente real; una imagen con reflejo puede ocultar un daño pequeño. Antes de probar umbrales, el equipo necesita una selección de ejemplos con resolución técnica independiente.

El gráfico plantea un lote hipotético de cien fotografías de placas tomadas en una línea. La primera barra cuenta imágenes capturadas. La segunda cuenta imágenes con etiqueta revisada a ciegas por dos especialistas y con discrepancias resueltas mediante la pieza o una inspección de referencia. Cien capturas y ochenta y ocho referencias aprobadas dejan doce fuera del conjunto de evaluación. En el siguiente lote hay noventa y seis aprobadas y cuatro pendientes. Son cifras didácticas, no resultados de FII.

La decisión cambia antes de ajustar el modelo. Si faltan etiquetas confiables, el equipo debe completar la referencia y mantener la inspección manual. Si una muestra diversa está validada, puede congelar un conjunto de prueba y comparar el modelo con el procedimiento existente. La revisión de datos no demuestra que la inspección automática detecte defectos, pero hace verificable el ensayo que lo determinará.

La muestra debe incluir placas buenas y defectuosas, clases de defecto, variaciones de iluminación, cámaras, posiciones y revisiones de diseño. Separar entrenamiento y prueba por fotografía no basta si imágenes casi idénticas de la misma placa aparecen en ambos grupos. La unidad de separación debe ser la placa, el lote o la línea, según lo que se quiera generalizar. Dos revisores que discrepan no deben contarse como acuerdo hasta que una regla de adjudicación resuelva la diferencia.

El plan debe registrar imágenes capturadas, referencias aceptadas, placas independientes, clases cubiertas y ejemplos apartados por ambigüedad. Solo después se calculan sensibilidad, falsos avisos por cada mil placas y defectos omitidos, con intervalo y mezcla de productos. La métrica debe acompañarse de tiempo de revisión y resultado de reinspección, porque reducir avisos puede reducir trabajo y a la vez dejar más defectos sin detectar.

El informe público de FII confirma que ofrece AOI con un propósito de calidad, no su rendimiento cuantificado. Una prueba débil no justifica desplazar la inspección humana. Si la referencia y la muestra superan el control, la fábrica puede ensayar el sistema en paralelo y decidir por línea. Si no, el siguiente gasto debe ir a datos y criterio de calidad, no a ampliar una puntuación no verificable.

## El número de serie como frontera del ensayo

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/contraste-economico.html", anim_shell="on") }}

Guardaría juntas las imágenes tomadas antes y después de girar una placa, así como las que se repiten al atascarse la cinta. Reservaría después una semana completa con un lote de componentes distinto. La primera separación elimina pistas sobre ejemplares conocidos. La segunda expone cambios del proveedor que podrían afectar a toda una tirada.

Una devolución meses después suele describir el síntoma en el aparato montado. Para asociarla con una imagen hace falta mantener la relación entre el número de serie final y la placa instalada, incluidas las sustituciones del taller. Sin ese enlace, un defecto que escapó puede acabar en la cuenta de otra revisión del producto.

Otra inversión posible consiste en cambiar lo que se mide. [MVTec 3D-AD](https://www.mvtec.com/research-teaching/datasets/mvtec-3d-ad) reúne más de cuatro mil escaneos de diez categorías de objetos obtenidos con un sensor industrial tridimensional. El conjunto ofrece un punto de partida para comparar una imagen plana con una medición de profundidad. No hay constancia aquí de que sea el equipo de AION.

Separaría abolladuras y cambios de color en la compra de una cámara. Para las primeras pediría al laboratorio una referencia de profundidad. Para los segundos, una muestra bajo luz controlada. Si casi todas las revisiones caras nacen del color, la nueva dimensión puede aportar poco y exigir otra calibración por línea. Ese desglose permitiría comparar una inversión en iluminación con la segunda cámara.

Una dificultad contractual aparece al entrenar con imágenes de varios compradores. Una foto suficientemente detallada para identificar la ausencia de un componente puede revelar la disposición de una placa que el cliente aún no ha presentado. Antes de admitirla en un conjunto común comprobaría la autorización, el recorte permitido y el plazo durante el que puede conservarse. Para los casos restringidos mantendría el ensayo dentro del entorno del cliente y devolvería al proveedor los recuentos por clase de defecto.

La retirada de una foto plantea una pregunta posterior. ¿Qué versión del detector se entrenó con ella y qué cámaras siguen usando esa versión? Exigiría que el registro de producción permita pasar del identificador del conjunto de imágenes a las estaciones donde acabó instalado el modelo. El mismo recorrido ayuda cuando se descubre que una pieza etiquetada como buena procedía de un lote que el fabricante acaba de retirar.

## La paradoja de una línea con pocos defectos

Supongamos que en un turno salen mil piezas y diez tienen defectos. El sistema detecta nueve y deja escapar una. Entre las 990 buenas señala 45 por error. Encuentra el 90 % de las defectuosas y, al mismo tiempo, solo una de cada seis piezas que envía a revisión tiene un defecto. Los dos porcentajes describen el mismo turno.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/cola.html", anim_shell="on") }}

Con dos minutos por revisión se acumulan 108 minutos de trabajo. Una regla más selectiva que detectase ocho defectos y señalase doce piezas buenas dejaría cuarenta minutos de revisión. Ahorraría 68 minutos a cambio de un defecto adicional sin detectar. Son números ilustrativos para elegir el umbral que separa aceptar de revisar.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/umbral.html", anim_shell="on") }}

Valoremos el minuto de revisión en un yuan. Si el defecto extra se descubre en la siguiente estación y cuesta veinte yuanes corregirlo, el saldo mejora en 48. Si llega al cliente y provoca un coste de 500 yuanes, empeora en 432. Lo que cambia entre las dos cuentas es dónde sale a la luz la pieza problemática.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/coste.html", anim_shell="on") }}

Separaría los defectos críticos de las marcas estéticas antes de hacer esa cuenta. Una regla que ahorra minutos al aceptar riesgos incompatibles con la especificación del producto debe quedar fuera de la comparación económica. También seguiría una muestra de piezas aprobadas hasta la prueba final para conocer los fallos que el detector nunca envió a la cola.

La decisión de extender AION a otra línea dependería de repetir el resultado al cambiar la cámara, el lote y el turno. Si al mover una lámpara se dispara la cola, dedicaría el primer presupuesto a estabilizar la iluminación y etiquetar otra muestra. Comprar más capacidad de cálculo dejaría intacto el origen de la confusión.

### La cola que aparece al cambiar de proveedor

Los 108 minutos del ejemplo pueden caber sin problemas en un turno de ocho horas y desbordar la mesa de revisión durante el primer cuarto de hora. Si llegan veinte avisos juntos porque el proveedor ha cambiado el tono de un conector, un solo inspector tardará cuarenta minutos en despacharlos al ritmo supuesto. Mientras tanto, cada placa retenida necesita un hueco físico y una etiqueta que impida que vuelva por error a la cinta de salida.

Supongamos que en la mesa solo caben doce placas. Las otras ocho obligan a parar la línea o a utilizar un segundo puesto. Si ese puesto existe en la fábrica de demostración y falta en la planta que compra el sistema, repetir exactamente el mismo detector puede empeorar el plazo de entrega. Incluiría en la prueba de aceptación el máximo de piezas simultáneas en espera y el tiempo que tardó la última en recibir una respuesta.

Una intervención de compras puede resolver parte del problema sin tocar el modelo. Pedir al fabricante del conector que avise de un cambio de resina permite preparar una muestra aprobada antes de que llegue el camión. Para medir ese ahorro compararía las horas de retención en cambios comunicados con antelación y en cambios descubiertos por la cámara, siempre dentro de la misma familia de componentes.

## Una muestra revisada pesa más que muchas fotos

En una línea de montaje, una cámara puede capturar cientos de imágenes correctas y aun así no detectar una pieza ausente. La referencia de inspección debe definir qué defecto se busca, cómo se ilumina el objeto y qué decisión sigue a una alerta. Foxconn ha descrito proyectos de manufactura inteligente que combinan planificación digital, robots y visión artificial para supervisar operaciones y calidad. Eso explica el mecanismo potencial, pero no acredita precisión de una línea concreta. [visión artificial y simulación de fábrica](https://www.honhai.com/en-us/press-center/events/csr-events/1867)

Una fábrica puede usar gemelos digitales para probar recorridos de robots y cambios de layout antes de tocar la línea. En 2025 Foxconn presentó su trabajo con Omniverse y simulación de operaciones, con aplicaciones a plantas de servidores. El modelo virtual reduce la necesidad de ensayar cada alternativa físicamente, aunque debe contrastarse con el flujo real, las pausas de ciclo y el espacio disponible. [simulación digital de fábrica en GTC 2025](https://www.honhai.com/en-us/press-center/events/foxconn-events/1557)

El número de serie debe ser la frontera del ensayo. La misma referencia de producto puede cruzar revisiones de diseño, proveedor, turno y calibración. Al registrar lote, serie, versión de receta y cámara, el equipo puede separar un cambio legítimo de una desviación. Foxconn también expuso iniciativas de IA en su plataforma de manufactura, incluido el uso de IA generativa para ajustar parámetros, gestión de equipos e inspección de calidad. [IA generativa para parámetros e inspección](https://image.honhai.com/law_talk/Hon_Hai_3Q24_Results_Transcript_English_1731600296.pdf#page=8)

La iluminación puede cambiar lo que parece un defecto. Basler explica que contraluz, luz difusa y luz rasante resaltan geometrías o superficies distintas. En una comparación de modelos, usar iluminación distinta entre las imágenes de entrenamiento y las de producción puede crear falsos positivos. [técnicas de iluminación en visión artificial](https://www.baslerweb.com/en-us/learning/illumination/)

Para distinguir una rareza de un defecto real, los conjuntos de evaluación deben incluir imágenes sin defecto y tipos de anomalía no vistos. MVTec AD ofrece imágenes normales y anómalas con anotaciones a nivel de píxel. Ese benchmark ayuda a comparar métodos, pero su licencia es no comercial y sus imágenes no demuestran el rendimiento de Foxconn. [benchmark de anomalías industriales MVTec AD](https://www.mvtec.com/research-teaching/datasets/mvtec-ad?trk=article-ssr-frontend-pulse-little-text-block)

MVTec AD 2 añadió condiciones más exigentes para inspección industrial, como cambios de iluminación y variación normal. Esto sirve para diseñar una prueba que incluya turno, reflejos y cambio de lote, y que mantenga aparte la precisión de localización y la tasa de falsos rechazos. [escenarios avanzados de inspección en MVTec AD 2](https://www.mvtec.com/knowledge-base/news/article/advancing-anomaly-detection-vand-2025-challenge-at-cvpr-2025)

La primera unidad de una serie nueva debería pasar un control manual y una inspección automatizada paralelos. Si coinciden, se puede ampliar el muestreo; si difieren, el operador conserva la pieza y la imagen para averiguar si cambió el producto, la cámara o la receta. El resultado que importa es defectos escapados y unidades buenas rechazadas, no la cantidad bruta de fotos procesadas.

## La primera unidad de una nueva serie

Al cambiar de orden, producción confirmaría la referencia y calidad aprobaría una muestra física con la revisión correspondiente. El equipo de visión conservaría la imagen de referencia, la configuración óptica y la versión del modelo. Si cambia el color del recubrimiento, contrastaría primero las dos configuraciones sobre esas mismas piezas. Reetiquetar como buenas todas las alertas del primer turno borraría justo la evidencia que permitiría descubrir un problema de fabricación.

Al acabar la primera semana tomaría tres decisiones por separado. Dejaría en manos del sistema los defectos repetitivos que superen la prueba de aceptación acordada. Mantendría una segunda lectura humana donde los inspectores discrepen sobre el acabado. Si la discrepancia se concentra en una cámara, suspendería la ampliación hasta repetir la prueba con otra óptica. Una placa de referencia que viaja entre estaciones puede aclarar en una mañana si merece la pena dedicar otro mes a entrenar el modelo.
