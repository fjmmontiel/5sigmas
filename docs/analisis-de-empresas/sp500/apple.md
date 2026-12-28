---
title: "Cómo aplica Apple la IA en el dispositivo y en la nube"
seo_title: "Cómo aplica Apple la IA en el dispositivo y en la nube"
description: "Cómo se decide dónde ejecutar una tarea con Foundation Models, qué protege Private Cloud Compute y cómo medir su impacto."
lang: es
date: 2026-12-03
date_modified: 2026-12-26
hide:
  - navigation
video: apple-video.mp4
video_date: 2026-12-04
video_poster: apple-video.jpg
video_title: Cómo aplica Apple la IA
video_summary: Cómo se decide dónde ejecutar una tarea con Foundation Models, qué protege Private Cloud Compute y cómo medir su impacto.
video_duration: PT132.033333S
video_captions: apple-video-visual-text.vtt
video_transcript: apple-video-transcript.html
video_chapters:
- name: "Tres decisiones de ejecución"
  start: 0
  end: 10.666667
- name: "Quién decide dónde se procesa la nota"
  start: 10.666667
  end: 21.7
- name: "Qué cabe en cada ventana de contexto"
  start: 21.7
  end: 32.733333
- name: "Del texto a una tarea que se puede comprobar"
  start: 32.733333
  end: 43.766667
- name: "Resúmenes aceptados sin conexión"
  start: 43.766667
  end: 54.8
- name: "De la respuesta a la tarea aceptada"
  start: 54.8
  end: 65.833333
- name: "Cuándo compensa la ruta mixta"
  start: 65.833333
  end: 76.866667
- name: "Inversión recuperable con la ruta mixta"
  start: 76.866667
  end: 87.9
- name: "Dónde se concentran las ventas"
  start: 87.9
  end: 98.933333
- name: "La evolución de las dos mayores categorías"
  start: 98.933333
  end: 109.966667
- name: "La inversión en investigación y desarrollo"
  start: 109.966667
  end: 121
- name: "La capacidad de generar caja"
  start: 121
  end: 132.033333
video_takeaways:
  - "Una app puede resolver una tarea en el dispositivo o pedir capacidad a un servidor."
  - "La longitud del texto influye en la elección."
  - "Comparar ambas rutas exige medir el tiempo y las correcciones hasta completar la tarea."
---


# Cómo aplica Apple la IA en el dispositivo y en la nube

{{ include_html("snippets/analisis-de-empresas/sp500/apple/laboratorio.html", anim_shell="on") }}

## Una nota que debe estar lista antes de la reunión

Una directora abre en su teléfono una nota de trabajo y pide un resumen antes de entrar en una reunión. Hay dos páginas de apuntes, varias decisiones y una lista de responsables. El teléfono tiene poca cobertura. Si la aplicación puede elaborar un resumen útil con el modelo del dispositivo, la directora podría leerlo allí mismo. Si necesita recuperar información de otros documentos o comparar una carpeta entera, la misma petición puede exigir más contexto y una conexión. La escena es hipotética. Permite ver la decisión que se esconde detrás de una promesa comercial muy sencilla, disponer de ayuda en el momento oportuno.

<figure>
  <img src="/assets/images/apple/apple.jpg" width="1440" height="1080" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Vista aérea del edificio circular de Apple Park al atardecer">
  <figcaption>Apple Park, Cupertino, en 2024. La sede ofrece contexto corporativo al análisis de IA en el dispositivo y la nube.<br><small><a href="https://commons.wikimedia.org/wiki/File:Apple_Park_aerial_view%2C_June_2024.jpg">Nils Huenerfuerst · Wikimedia Commons</a> · 2024-06-24 · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

La diferencia llega al negocio por varias vías. Un teléfono que resuelve tareas frecuentes puede resultar más valioso para su propietario. Una aplicación que funciona de forma fiable puede encontrar razones para integrar las herramientas de Apple. Una función que falla cuando el usuario viaja puede perder uso aunque su primera demostración haya sido brillante. Ninguna de esas consecuencias se deduce por sí sola del tamaño del modelo. Hay que observar si las personas terminan la tarea, cuánto esperan y si tienen que corregir el resultado.

Apple vende dispositivos y opera servicios que los acompañan. También ofrece a desarrolladores un marco para incorporar modelos a sus aplicaciones. Su apuesta reúne esas tres actividades en una misma experiencia. Conviene seguir el recorrido desde la petición hasta el resultado y después volver a las cuentas. Así se distingue lo que la compañía ha puesto a disposición del mercado de lo que todavía habría que medir para atribuirle valor económico.

## Una aplicación elige dónde ejecutar la tarea

El marco Foundation Models permite utilizar modelos integrados en dispositivos compatibles, acceder a Private Cloud Compute y trabajar con proveedores de modelos en servidor. La documentación presenta también funciones para generar respuestas con estructura y conectar herramientas definidas por la aplicación. La integración ofrece piezas con las que el desarrollador puede construir un recorrido. La aplicación sigue siendo responsable de decidir qué información aporta, qué respuesta acepta y qué hace cuando el servicio no está disponible.

{{ include_html("snippets/analisis-de-empresas/sp500/apple/avisos.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/sp500/apple/donde-se-ejecuta.html", anim_shell="on") }}

Imaginemos que la nota contiene una frase como «Ana enviará el presupuesto el viernes». Una salida estructurada podría separar el nombre, la acción y la fecha. La aplicación tendría que comprobar que el texto identifica realmente a Ana y que el viernes corresponde a una fecha interpretable. Si hay dos viernes posibles o el autor escribió una condición, completar los campos con seguridad aparente puede introducir un error. Una interfaz bien diseñada conserva el fragmento original y permite revisar la propuesta antes de convertirla en un compromiso.

La ubicación del modelo cambia las opciones disponibles. Una tarea local puede continuar sin conexión si el dispositivo y la función la admiten. Una petición a un servidor depende de conectividad, disponibilidad y condiciones de acceso. La aplicación puede ofrecer una respuesta parcial, solicitar permiso para continuar o reservar la tarea para más tarde. La documentación de Apple no establece que todas las aplicaciones elijan automáticamente la misma ruta. Esa decisión tiene consecuencias sobre la espera, la privacidad y el trabajo que acaba haciendo la persona.

## El contexto cambia la decisión

La ventana de contexto determina cuánta información puede recibir el modelo en una sesión. Apple describe modelos locales Core de 3.000 millones de parámetros con ventanas de 4.000 a 8.000 tokens y Core Advanced de 20.000 millones con 8.000 tokens. Para AFM Cloud indica 32.000 tokens. Los tokens son unidades de texto procesadas por el modelo y su número depende del contenido y del idioma. La propia documentación advierte que el tamaño puede variar según el modelo, el dispositivo y la versión del sistema.

Un documento corto puede caber cómodamente en la ventana local. Una carpeta con actas, correos y anexos puede superar la capacidad disponible incluso si la respuesta solicitada ocupa apenas unas líneas. En ese caso cabe dividir el material, recuperar solo los pasajes pertinentes o recurrir a un modelo con una ventana mayor. Dividir reduce la carga de cada petición y crea otro riesgo. Una condición escrita al principio puede perderse cuando se resume una sección posterior. Reunir los resúmenes obliga a comprobar que las condiciones siguen presentes.

Pensemos en dos versiones de un contrato comercial. Una cláusula cambia el plazo de pago y otra modifica el momento en que empieza a contar. Si la aplicación resume cada página por separado, podría presentar un plazo correcto aplicado a una fecha equivocada. Un modelo con más contexto puede recibir ambas cláusulas juntas, aunque esa capacidad tampoco garantiza la interpretación correcta. La comparación útil exige medir respuestas verificadas contra el documento completo. Contar palabras producidas o campos rellenados dejaría fuera el error que importa al comprador.

## Qué cubre Private Cloud Compute

Cuando una aplicación utiliza el modelo de servidor de Apple, entra en un entorno con reglas específicas. La documentación de seguridad de Private Cloud Compute describe la atestación del software y un registro público que permite comprobar qué versiones se ejecutan. Apple afirma que el dispositivo cifra la petición para nodos cuyas mediciones cumplen las condiciones documentadas. La compañía publica componentes del software para facilitar la inspección independiente y explica límites sobre acceso y tratamiento de datos.

Estas propiedades describen el diseño del sistema. Para evaluar una aplicación concreta hay que examinar también los datos que la aplicación decide enviar y las operaciones que realiza antes y después. Si el desarrollador conecta una herramienta a un servicio externo, ese servicio tiene sus propias condiciones de acceso y conservación. El hecho de utilizar el marco de Apple no extiende automáticamente las garantías de PCC a cualquier proveedor. Una explicación clara al usuario debería indicar qué información sale del dispositivo, para qué se utiliza y quién la recibe.

La atestación ayuda a establecer qué software participa en una petición bajo el modelo de confianza descrito por Apple. No certifica que el resumen sea correcto ni que la aplicación haya seleccionado los documentos adecuados. Una respuesta puede respetar las restricciones de tratamiento y omitir una decisión importante. También puede ser precisa y llegar demasiado tarde. La evaluación empresarial necesita conservar ambos planos. Las garantías de infraestructura reducen determinados riesgos de exposición, mientras que las pruebas de la aplicación muestran si el servicio entrega el resultado prometido.

## La disponibilidad cambia según el mercado

La presentación comercial de Apple ha evolucionado durante el año. En septiembre de 2026 la compañía anunció la beta de Siri AI en inglés. La actualización del 14 de diciembre, asociada a las versiones 27.3, amplió funciones e idiomas. Apple mantenía Siri AI en beta y señalaba que, en la Unión Europea, estaba disponible en macOS y visionOS, con restricciones para iOS, iPadOS, watchOS y tvOS. La disponibilidad también dependía de dispositivos compatibles, idioma y región. Las condiciones publicadas pueden cambiar con nuevas versiones.

Esta diferencia importa al comparar resultados. Una demostración realizada en un Mac en un mercado determinado no acredita la misma experiencia en un iPhone europeo. Una encuesta que mezcle dispositivos compatibles e incompatibles puede ocultar tanto el éxito entre usuarios habilitados como la falta de acceso entre los demás. Conviene registrar el sistema operativo, la versión, el idioma y la región en el momento de la prueba. También hay que distinguir la función anunciada de la que una persona pudo utilizar efectivamente.

Apple indicó además que ciertas funciones basadas en modelos de servidor están sujetas a límites diarios variables. El acceso ampliado está disponible en mercados seleccionados mediante determinados planes de iCloud+. Los límites pueden depender de la función, la complejidad de la petición y la demanda del sistema. Para una empresa que incorpora IA a una tarea repetida, alcanzar un límite a mitad de jornada puede cambiar la utilidad del servicio. El recorrido debe contemplar esa situación y registrar cuántas tareas quedan pendientes.

Para elegir la ruta por defecto de una aplicación de notas probaría una pérdida de conexión a mitad de una reunión. El usuario debería saber qué fragmentos entraron en el resumen y conservar el texto pendiente. Un resultado fluido que omite el anexo donde se acordó el precio fallaría la prueba, aunque el modelo hubiera devuelto una respuesta.

{{ include_html("snippets/analisis-de-empresas/sp500/apple/contraste.html", anim_shell="on") }}

El segundo momento llega al recuperar la red. Si la persona ya corrigió la nota, la aplicación debería conservar esa versión al ofrecerle un nuevo resumen. Contaría los minutos de revisión y las correcciones perdidas tras cada reintento. Ese coste puede cambiar la elección entre acortar el documento con permiso del usuario o esperar a que vuelva a estar disponible la ruta de nube.

## Dónde está el negocio

En el ejercicio cerrado el 26 de septiembre de 2026, Apple registró ventas netas de 478.834 millones de dólares, frente a 416.161 millones en el ejercicio anterior. El iPhone aportó 254.098 millones, un 53,1 % del total por cálculo propio. Servicios aportó 123.301 millones, un 25,8 %. En 2025 esas categorías habían registrado 209.586 y 109.158 millones respectivamente. Son ingresos de categorías comerciales completas que incluyen muchos factores ajenos a la IA.

{{ include_html("snippets/analisis-de-empresas/sp500/apple/escala.html", anim_shell="on") }}

La inversión en investigación y desarrollo ascendió a 45.765 millones de dólares, frente a 34.550 millones en 2025. El efectivo generado por operaciones fue de 145.097 millones, frente a 111.482 millones. Esas cifras muestran la escala de recursos y generación de caja del grupo. No permiten calcular cuánto costó Foundation Models, cuánto aportó PCC ni qué proporción del crecimiento procede de una función concreta. Una cuenta de resultados agregada no sustituye a la evidencia de uso de un producto.

{{ include_html("snippets/analisis-de-empresas/sp500/apple/capital-publicado.html", anim_shell="on") }}

El valor potencial puede aparecer en una renovación de dispositivo, en el uso sostenido de una aplicación o en una suscripción. Son resultados diferentes. Una persona puede utilizar una función de IA todos los días y mantener la fecha de renovación que ya tenía prevista. Otra puede comprar un dispositivo por su cámara y descubrir después las funciones de IA. Para atribuir una venta incremental habría que comparar grupos similares con distinta exposición a la función, controlar promociones y disponibilidad y observar la decisión durante un horizonte definido.

## El desarrollador también toma una decisión económica

Para una aplicación independiente, la primera pregunta es cuántas tareas puede completar con las capacidades disponibles en el dispositivo. Si la mayoría son resúmenes breves, una ruta local puede evitar peticiones de servidor y ofrecer continuidad sin conexión. Si el trabajo depende de documentos largos, la aplicación puede necesitar una segunda ruta. Mantener ambas añade pruebas, decisiones de producto y soporte. Cada combinación de versión, modelo e idioma puede comportarse de forma distinta.

El acceso a Private Cloud Compute exige comprobar disponibilidad y los permisos correspondientes. La guía para desarrolladores describe un requisito de autorización para la capacidad de nube. Un proyecto debe probar qué ocurre cuando falta esa autorización o cuando un dispositivo no cumple las condiciones. También debe definir el tratamiento de los resultados incompletos. Una aplicación que anuncia una función general y descubre tarde estas restricciones puede acumular solicitudes de soporte y perder la confianza de usuarios que esperaban terminar el trabajo.

Un proveedor externo puede ampliar la elección de modelos. Esa posibilidad requiere evaluar contratos, tratamiento de datos y costes propios del proveedor. La comparación comercial debería usar la misma entrada y el mismo criterio de aceptación en cada ruta. Si una opción produce respuestas más largas pero obliga a revisar más texto, su coste real puede ser superior. Conviene separar el tiempo del modelo del tiempo total del usuario, que incluye seleccionar documentos, esperar, revisar y corregir.

## Una cuenta por tarea terminada

Consideremos una aplicación hipotética que procesa 10.000 solicitudes al mes. El equipo compara una ruta exclusivamente local con otra que envía a la nube los casos que requieren más contexto. En ambas exige que el resultado cumpla el mismo criterio de calidad. Supongamos que la primera ruta termina 8.000 tareas y la segunda 9.000. Quedan 2.000 y 1.000 solicitudes respectivamente sin completar. Estas cifras son supuestos de un ejercicio, sin relación con las tasas reales de Apple.

{{ include_html("snippets/analisis-de-empresas/sp500/apple/coste.html", anim_shell="on") }}

Para valorar la diferencia, el equipo asigna 3 euros de coste de trabajo a cada tarea fallida que debe resolverse manualmente. El coste mensual de revisar y mantener la ruta local es de 2.000 euros. En la alternativa se mantienen esos 2.000 euros y se añaden 3.600 euros por integración, servicio y seguimiento de la ruta remota. La primera cuesta 8.000 euros en total, con 6.000 de trabajo manual. La segunda cuesta 8.600 euros, con 3.000 de trabajo manual. A pesar de completar mil tareas más, la segunda consume 600 euros adicionales.

El resultado cambia si cada fallo cuesta 4 euros. La ruta local pasa a 10.000 euros y la mixta a 9.600. La diferencia favorece ahora a la segunda en 400 euros. El umbral es 3,60 euros por fallo evitado, porque se evita una tarea manual por cada 3.600 euros adicionales de coste mensual entre mil tareas. El cálculo deja fuera posibles ingresos por retención y costes de errores que pasen inadvertidos. Si esos efectos son materiales, deben medirse por separado antes de incorporarlos.

## Lo que una prueba puede demostrar

El primer paso de una prueba sería seleccionar solicitudes reales con permisos adecuados y separar tareas cortas, largas y ambiguas. Cada entrada se evaluaría en las rutas disponibles con el mismo idioma, documentos y criterio de calidad. Una revisión independiente clasificaría las respuestas como completas, corregibles o fallidas. El registro incluiría tiempo hasta la aceptación, número de correcciones y coste de soporte. Las solicitudes que no llegan a ejecutarse por falta de conexión o disponibilidad también contarían en el denominador.

{{ include_html("snippets/analisis-de-empresas/sp500/apple/resultado.html", anim_shell="on") }}

La comparación necesita evitar que la ruta de nube reciba únicamente los casos más difíciles y luego parezca peor por esa selección. Se puede evaluar una muestra común en ambas rutas y medir por separado la política de reparto que se pretende desplegar. Para el resultado comercial, un experimento con grupos comparables permitiría observar si el acceso cambia la frecuencia de uso o la renovación. La prueba debería fijar de antemano el periodo y controlar cambios simultáneos de precio, promociones y producto.

Una mejora de finalización acompañada de más correcciones humanas puede desaparecer al calcular el coste por tarea aceptada. Una mejora económica en documentos largos puede convivir con una experiencia peor cuando hay poca cobertura. Los resultados deben presentarse por tipo de tarea y condición de acceso. Si la ventaja depende de un grupo pequeño de solicitudes, la aplicación puede reservar la ruta más costosa para ese grupo. Si la ventaja no se reproduce, el equipo tendría motivos para mantener la opción más sencilla.

Una forma de comprobar esa cuenta sería registrar cada solicitud desde su entrada hasta la aceptación final. Un identificador permitiría unir la primera respuesta con sus reintentos, siempre bajo las reglas de privacidad de la organización. Si una petición consume recursos en dos rutas, su coste pertenece al mismo intento de trabajo. Contar cada respuesta como una tarea independiente inflaría el volumen y podría hacer parecer barata una experiencia que obliga a repetir pasos. El equipo debería conservar también la categoría del fallo para distinguir falta de conexión, respuesta incompleta y error de contenido.

El coste de mantenimiento merece una revisión al cambiar la versión del sistema. Una integración que funciona hoy puede necesitar pruebas nuevas cuando cambia el modelo o se amplía la disponibilidad a otro idioma. El coste fijo del ejemplo se repartiría entre las tareas que realmente se aceptan durante el periodo. Si el volumen cae a la mitad y el gasto permanece constante, el coste fijo por tarea se duplica. Ese efecto puede cambiar la decisión incluso cuando la calidad media de las respuestas permanece estable.

Para la renovación del dispositivo conviene seguir a las personas durante el ciclo en el que suelen comprar. Una observación de pocas semanas puede medir interés inicial y dejar fuera la decisión económica. La comparación debe tener en cuenta la antigüedad del equipo y las ofertas recibidas. Si un grupo renueva antes porque sus teléfonos estaban al final de su vida útil, atribuir esa diferencia a la función sobrestimaría su contribución. La incertidumbre de esa atribución es una razón para publicar resultados por cohortes con criterios claros.

## Gobierno, límites y responsabilidad

Apple publica documentación para que el desarrollador compruebe capacidades y disponibilidad. Esa comprobación es una parte del gobierno del producto. Otra es definir quién puede autorizar el envío de contenido sensible, quién revisa las respuestas y qué sucede si se detecta un error. Una organización que trabaja con documentos confidenciales puede decidir que ciertos materiales permanezcan en el dispositivo incluso cuando una ruta remota ofrezca mayor capacidad. La política debe reflejarse en el comportamiento de la aplicación y en sus pruebas.

También importa distinguir las funciones del sistema de las aplicaciones de terceros. Siri AI tiene sus propias condiciones de disponibilidad y se distribuye con versiones del sistema. Una aplicación que utiliza Foundation Models decide su propia experiencia dentro de las capacidades permitidas. Las novedades de Siri no acreditan automáticamente que una aplicación independiente haya incorporado las mismas funciones. De igual modo, contar aplicaciones que mencionan IA no permite saber cuántas utilizan modelos de Apple de forma recurrente.

La documentación de seguridad y las cuentas financieras ofrecen evidencias de naturaleza diferente. La primera explica compromisos y mecanismos del servicio. Las segundas muestran resultados económicos del grupo. Entre ambos extremos falta una medición pública que conecte uso, calidad y resultado comercial por función. Una evaluación rigurosa puede aceptar ese límite y formular una hipótesis comprobable. La hipótesis se debilitaría si la adopción cae después de las primeras pruebas, si las correcciones consumen el tiempo ahorrado o si los usuarios habilitados renuevan al mismo ritmo que grupos comparables.

Una prueba de empresa también debería distinguir el coste de capacidad del coste de uso. La compra de un teléfono compatible puede responder a otros motivos y repartirse entre muchas aplicaciones. Para decidir si una función justifica sustituir un equipo antes de tiempo, interesa el coste incremental de adelantar esa compra y el valor de las tareas que se completarían durante los meses ganados. Si los usuarios ya disponen de equipos compatibles, imputarles de nuevo todo el precio del teléfono exageraría el coste de añadir la función.

Hay una segunda decisión cuando el usuario debe corregir una respuesta. Supongamos que un resumen ahorra cuatro minutos en promedio entre las tareas aceptadas. Si una de cada diez respuestas requiere una revisión adicional de veinte minutos, ese trabajo consume dos minutos por solicitud de media. La ventaja restante depende de que ambos tiempos se midan sobre la misma población y de que los fallos más graves aparezcan en la revisión. El promedio puede seguir siendo positivo mientras algunas personas pierden mucho tiempo. Conviene registrar también el extremo lento de la distribución y el tipo de error.

La evaluación financiera de una aplicación de pago debe separar el precio que recibe el desarrollador de los ingresos de Apple. Una venta adicional de la aplicación puede generar una comisión o tener condiciones comerciales diferentes según el canal y el mercado. Los estados del grupo agrupan actividades que exceden esta función. Sin una conciliación entre transacciones y contratos, el valor creado para el usuario y el ingreso capturado por cada participante seguirán siendo magnitudes distintas.

También conviene medir el trabajo que desaparece de la pantalla. Si la persona tiene que trasladar una nota a otra aplicación para terminarla, el primer producto puede registrar una sesión satisfactoria mientras la tarea sigue abierta. Una prueba observada permitiría seguir el recorrido completo y preguntar cuándo se alcanzó un resultado utilizable. El registro de eventos tendría que diferenciar abandono, transferencia y finalización. Así se evita premiar una interfaz por producir rápidamente una respuesta que alguien debe rehacer después.

El coste de oportunidad cambia con el momento del día. Durante una reunión, diez segundos de espera pueden impedir que una sugerencia llegue a tiempo. En una tarea que se prepara para mañana, la misma espera puede ser irrelevante. Por eso interesa fijar un plazo de aceptación junto al criterio de calidad. La proporción de respuestas correctas que llegan antes de ese plazo permite comparar experiencias con objetivos distintos. El plazo elegido debe reflejar el trabajo real y quedar registrado antes de examinar los resultados.

## Qué observar después de la demostración

La próxima evidencia útil sería una serie de tareas completadas por dispositivo y mercado, con la proporción que se resuelve localmente, la que utiliza servidor y la que requiere intervención humana. La distribución del tiempo de respuesta ayudaría a identificar experiencias lentas que un promedio esconde. Los costes deberían incluir integración, soporte y corrección, además de las peticiones remotas. Un segundo conjunto de datos seguiría cohortes de usuarios a lo largo del ciclo de renovación, con controles por precio y disponibilidad.

Apple dispone de una base comercial que hace relevante cualquier mejora sostenida en la utilidad de sus dispositivos. También afronta el coste de mantener una experiencia coherente entre equipos, idiomas y regiones. El resultado hasta 2028 dependerá de qué tareas se repitan, de qué forma se resuelvan y de cuánto esfuerzo de verificación exijan. Las ventas actuales permiten situar el tamaño del negocio. La prueba decisiva para esta tesis sería que una función utilizada de forma repetida mejore resultados verificables y que esa mejora sobreviva al coste de entregarla.

## Fuentes y alcance

[Apple, estados consolidados FY2026, p. 1](https://images.apple.com/newsroom/pdfs/fy2026q4/FY26_Q4_Consolidated_Financial_Statements.pdf#page=1) · [Apple, 10-K FY2026](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm)

[Apple Developer, Foundation Models](https://developer.apple.com/documentation/foundationmodels) · [Disponibilidad de modelos](https://developer.apple.com/documentation/foundationmodels/detecting-available-apple-foundation-models) · [Acceso a PCC](https://developer.apple.com/documentation/foundationmodels/adding-server-side-intelligence-with-private-cloud-compute)

[Apple Security, Private Cloud Compute](https://security.apple.com/documentation/private-cloud-compute/) · [Apple, actualización 27.3 del 14 de diciembre](https://www.apple.com/newsroom/2026/12/apple-expands-siri-ai-to-be-even-more-helpful-with-27-3-software-updates/) · [Apple, disponibilidad de septiembre](https://www.apple.com/newsroom/2026/09/major-updates-for-apples-software-platforms-are-now-available/)

**Corte de investigación** 21 de diciembre de 2026. La escena y la simulación económica son hipotéticas. Las cifras de ventas, gasto y efectivo corresponden al grupo.

[Ver todos los análisis](../index.md)
