---
title: Palo Alto Networks · Resolver un caso y detectar cuándo empieza el problema
seo_title: Palo Alto Networks · Resolver un caso y detectar cuándo empieza el problema
description: Asistir al agente de soporte de clientes · Dar a la mesa interna una señal útil
lang: es
date: '2026-12-03'
date_modified: '2026-12-27'
hide:
- navigation
video: palo-alto-networks-video.mp4
video_date: 2026-12-04
video_poster: palo-alto-networks-video.jpg
video_title: Palo Alto Networks · Resolver un caso y detectar cuándo empieza el problema
video_summary: Asistir al agente de soporte de clientes · Dar a la mesa interna una señal útil
video_duration: PT132.366667S
video_captions: palo-alto-networks-video-visual-text.vtt
video_transcript: palo-alto-networks-video-transcript.html
video_chapters:
- name: "Soporte al cliente y diagnóstico interno"
  start: 0
  end: 11.033333
- name: "El tiempo de resolución en la mesa interna"
  start: 11.033333
  end: 22.066667
- name: "El asistente de los casos NetSec"
  start: 22.066667
  end: 33.1
- name: "Qué necesita confirmar el agente"
  start: 33.1
  end: 44.133333
- name: "Qué sugerencias superan la revisión"
  start: 44.133333
  end: 55.166667
- name: "¿Cuántas interrupciones hubo?"
  start: 55.166667
  end: 66.2
- name: "Cierres sin reapertura"
  start: 66.2
  end: 77.2
- name: "El coste de reabrir cambia el saldo"
  start: 77.2
  end: 88.233333
- name: "El coste completo de dos rutas"
  start: 88.233333
  end: 99.266667
- name: "Cuánto invertir con reaperturas de 30 min"
  start: 99.266667
  end: 110.3
- name: "Ingresos del trimestre"
  start: 110.3
  end: 121.333333
- name: "El peso de suscripciones y soporte"
  start: 121.333333
  end: 132.366667
video_takeaways:
  - "La mesa interna investiga fallos de conexión antes de recibir una incidencia."
  - "El equipo que atiende a clientes utiliza su propio asistente."
  - "Las reaperturas afectan al coste de resolver cada caso."
---

# Palo Alto Networks · Un agente necesita cerrar un caso que sigue abierto

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/laboratorio.html", anim_shell="on") }}

## Un agente necesita cerrar un caso que sigue abierto

Una empresa avisa de que varias conexiones pierden estabilidad después de un cambio de configuración. El agente de soporte recibe un caso con mensajes, capturas y una cronología incompleta. Tiene que determinar qué información falta y qué respuesta puede enviar sin comprometer un diagnóstico todavía incierto. Podría consultar el historial del producto y pedir al cliente una comprobación adicional. También puede usar un asistente interno para localizar antecedentes relevantes. Esta escena es hipotética. Permite distinguir el tiempo que tarda en aparecer una respuesta del que necesita el equipo para resolver el problema de forma aceptable.

<figure>
  <img src="/assets/images/palo-alto-networks/palo-alto-networks.jpg" width="1280" height="960" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Entrada sur de la sede de Palo Alto Networks en Santa Clara">
  <figcaption>Sede de Palo Alto Networks en Santa Clara en 2018. Contexto corporativo para el análisis de soporte.<br><small><a href="https://commons.wikimedia.org/wiki/File:Palo_Alto_Networks_Headquarters_South_Side_2018.jpg">Namaste jinx · Wikimedia Commons</a> · 2018-10-01 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

El resultado que importa a la empresa cliente es que el servicio vuelva a funcionar y que la explicación sea comprensible. Un cierre administrativo puede llegar antes de que eso ocurra. Para el proveedor, una respuesta equivocada genera trabajo adicional, posibles escalados y pérdida de confianza. Una respuesta bien sustentada puede reducir las consultas repetidas al especialista. El coste relevante incluye las horas de toda la cadena, desde la primera lectura hasta la confirmación. La velocidad del asistente solo tiene sentido económico cuando se relaciona con ese recorrido completo.

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/recorrido.html", anim_shell="on") }}

La respuesta que recibe un cliente y el diagnóstico que recibe un técnico interno tienen destinatarios distintos. En ambos casos, una reapertura revela trabajo que el primer cierre dejó pendiente.

Palo Alto Networks opera dos mesas que conviene separar. Una atiende a clientes de sus productos de seguridad y otra ayuda a los trabajadores de la propia compañía. En la primera, la dirección describió un asistente interno empleado en casos de seguridad de red. En la segunda, un caso publicado por la empresa explica cómo su mesa global utilizó experiencia digital para investigar problemas antes de recibir determinadas solicitudes. Los usuarios, los datos y los responsables de aceptar el resultado son distintos. La evaluación debe seguir ambas cadenas sin sumar sus resultados como si pertenecieran a una sola población.

La distinción también evita una lectura comercial engañosa. La asistencia al personal puede mejorar la capacidad de servicio de un proveedor, aunque el cliente no compre un producto adicional de IA. La mesa interna puede ahorrar tiempo a trabajadores de otros departamentos sin producir ingresos directos. El negocio debe decidir cuánto invertir en cada flujo y qué evidencia pedir antes de ampliar el uso. Una reducción de minutos en un piloto ofrece una pista. El coste por caso aceptado y las incidencias evitadas permiten comprobar si esa pista se convierte en una mejora operativa.

## Qué sabe el asistente de soporte

La dirección presentó en el segundo trimestre fiscal de 2025 el uso de un asistente interno en aproximadamente el 85 % de los casos de soporte de seguridad de red del ámbito inicial. También comunicó una reducción aproximada del 50 % en el tiempo de resolución. Son dos indicadores de naturaleza diferente. El primero describe uso en una categoría y el segundo un resultado comunicado por la empresa. La divulgación no ofrece suficientes detalles sobre muestra, periodo, gravedad o distribución de casos para reconstruir una comparación causal independiente. [Llamada Q2 FY2025](https://investors.paloaltonetworks.com/static-files/8fdb3ef6-2e39-4120-84e9-c5d160f56d84#page=11)

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/avisos.html", anim_shell="on") }}

Para un responsable de soporte, el dato de adopción abre preguntas sobre lo que ocurrió después de invocar la herramienta. Una sesión puede contener una respuesta útil, una búsqueda fallida o una propuesta descartada. Si el agente abre el asistente en casi todos los casos, eso indica que forma parte del recorrido habitual. Para conocer su aportación hace falta observar qué información recuperó, si el agente la utilizó y qué ocurrió cuando el cliente volvió a contactar. Un registro de uso y un registro de resolución pueden vincularse mediante el identificador del caso, conservando el acceso limitado a quienes lo necesitan.

La información disponible para el asistente condiciona la respuesta. Un caso puede mencionar una versión antigua del producto mientras la documentación vigente describe una versión posterior. Una recomendación recuperada sin fecha puede parecer correcta y conducir a una comprobación inútil. El agente necesita ver el origen y la versión de la referencia para decidir si se aplica al entorno del cliente. El sistema debería abstenerse de completar hechos ausentes. La medida relevante sería la proporción de propuestas aceptadas con referencias correctas y la frecuencia de correcciones posteriores, separadas por antigüedad de producto y tipo de consulta.

La revisión humana tiene un coste que debe aparecer en la cuenta. Leer una propuesta breve puede ser rápido, aunque verificarla contra un historial extenso puede consumir buena parte del ahorro inicial. El coste aumenta si el agente tiene que localizar manualmente la fuente que el sistema utilizó. Conviene registrar el tiempo de lectura y comprobación junto al de redacción. Una herramienta que redacta en segundos puede seguir siendo valiosa si mejora la consistencia, aunque esa utilidad se tendría que observar mediante calidad y recurrencia. El dato de tiempo comunicado por la dirección no permite asignar cada una de estas contribuciones.

## La mesa interna ve señales antes del ticket

El caso Global Help Desk describe una población de más de 16.000 trabajadores, incluidos empleados, contratistas y becarios. La mesa combina agentes telefónicos y personal de soporte de escritorio. La empresa explica el uso de Autonomous Digital Experience Management, ADEM, para comprender la experiencia digital e investigar problemas como los de conexión durante reuniones. La cifra de población atendida describe el alcance del servicio. No indica que todas esas personas sufrieran una incidencia, recibieran intervención o recuperaran tiempo gracias a una alerta. [Caso Global Help Desk](https://www.paloaltonetworks.com/customers/panw-global-help-desk-increases-staff-productivity-and-enhances-user-experience-with-ai-powered-adem)

Imaginemos que varios usuarios de una oficina experimentan dificultades durante una reunión. El equipo interno puede revisar señales de experiencia y detectar un patrón compartido. La hipótesis de un problema común merece comprobación, especialmente si una incidencia local coincide con una degradación externa. Una señal aislada también puede deberse al dispositivo de una persona. La actuación adecuada depende de cuántos usuarios se vean afectados y de la evidencia disponible. El sistema ayuda a orientar la investigación, mientras el responsable decide si abrir una incidencia, comunicarla o esperar una confirmación adicional.

El valor de anticiparse depende del intervalo entre la primera señal fiable y el momento en que habría llegado un ticket. Si la investigación comienza después de que la persona ya resolvió el problema, el beneficio puede ser escaso. Si un patrón compartido permite intervenir antes de una reunión crítica, el efecto puede ser importante. Para medirlo se necesita una cronología que distinga señal, confirmación, intervención y recuperación. Los tickets que nunca se crean requieren una definición previa de incidente y una forma de validar que existió. Contar alertas tempranas sin comprobarlas premiaría el ruido.

El contrafactual es difícil porque una intervención cambia lo que habría sucedido. Una comparación razonable puede usar oficinas similares o periodos anteriores con condiciones equivalentes de conectividad y calendario. Deben registrarse cambios simultáneos de red, personal y aplicaciones. También conviene incluir incidentes que no produjeron alerta para medir omisiones. Un resultado favorable sería una reducción del tiempo de afectación por trabajador, acompañada de una carga de investigación aceptable. La empresa no publica en el caso una serie completa que permita calcular esa diferencia para toda la población.

El caso de la mesa interna comunica además una reducción del 59 % en el tiempo medio de resolución de problemas de red y aplicaciones al usar ADEM. La fuente describe la integración con datos de calidad de reuniones y la posibilidad de identificar problemas antes de un ticket. El 59 % pertenece a esa mesa y a esos problemas. La publicación no proporciona la distribución de tiempos ni un grupo de control que permita separar el efecto de ADEM de otros cambios del servicio. [Caso Global Help Desk](https://www.paloaltonetworks.com/customers/panw-global-help-desk-increases-staff-productivity-and-enhances-user-experience-with-ai-powered-adem)

## Del mensaje recuperado a una decisión del agente

Un caso de soporte no contiene una única pregunta. Puede mezclar síntomas, cambios de versión, una explicación del cliente y observaciones de distintos turnos. Al recuperar antecedentes, el sistema debe mantener la relación entre cada afirmación y el caso del que procede. Una solución aplicada a otra arquitectura puede tener palabras muy parecidas. La comprobación humana necesita contexto suficiente para distinguir ambos entornos. Una prueba de calidad puede pedir a revisores que clasifiquen propuestas por pertinencia y respaldo documental, sin mostrarles qué ruta produjo cada una. Así se identifica si la herramienta aporta información útil o simplemente presenta mejor un resultado de búsqueda.

La siguiente pregunta es cuándo debe abstenerse. Si faltan datos sobre una versión o la documentación contiene instrucciones incompatibles, pedir una aclaración puede ser la respuesta de mayor calidad. Una evaluación que premie únicamente respuestas completas penalizaría esa conducta. Conviene registrar por separado las aclaraciones justificadas y las que el cliente tuvo que repetir porque el sistema ignoró información disponible. El primer grupo puede prevenir errores. El segundo añade trabajo. El criterio de aceptación debe acordarse con quienes atienden los casos y con quienes auditan la calidad de la solución.

Una manera de comprobar el valor de la recuperación consiste en comparar búsquedas sobre el mismo conjunto de casos históricos. El conjunto debe incluir casos frecuentes y excepciones poco comunes, con documentos disponibles en la fecha original. Usar documentación posterior introduciría información que el agente no tenía cuando decidió. Para cada caso, un revisor puede identificar si las fuentes recuperadas eran pertinentes y suficientes. La comparación ofrece evidencia sobre búsqueda y cobertura. Una prueba posterior con agentes permite observar cómo esas fuentes cambian el trabajo real y las decisiones de escalado.

También importa la organización del turno. Si el especialista recibe menos consultas pero dedica más tiempo a revisar propuestas dudosas, su carga puede desplazarse sin disminuir. La medida por agente omitiría ese cambio. Registrar minutos por función permite identificar dónde se produce el trabajo y si la capacidad liberada coincide con la demanda. En periodos de alta actividad, una pequeña reducción del tiempo especializado puede reducir esperas. Para atribuirle ese efecto habría que observar colas, dotación y distribución horaria, además del tiempo de cada caso.

## Una alerta necesita confirmación independiente

En la mesa interna, un indicador de experiencia puede surgir de una medición de red, del dispositivo o de una aplicación. Cada origen tiene una frecuencia y limitaciones distintas. Una caída de calidad en una reunión no identifica por sí sola el componente responsable. El personal puede contrastar la señal con otras observaciones autorizadas y con la información que comunica el trabajador. Si varias causas son posibles, conviene conservarlas como hipótesis hasta obtener evidencia. La alerta es una entrada a la investigación. Una intervención prematura puede interrumpir una sesión que habría continuado sin problemas.

El diseño del seguimiento debería distinguir alertas duplicadas de incidentes distintos. Una degradación compartida puede producir señales en muchos dispositivos. Si cada una se cuenta como un incidente evitado, el beneficio aparente aumenta con el número de dispositivos observados. Una unidad de incidente definida por causa y ventana temporal ayuda a agrupar señales relacionadas. Para estimar el impacto sobre trabajadores se puede contar por separado a las personas afectadas y la duración de la afectación. Ambas medidas son útiles y responden a preguntas distintas sobre la operación.

La cobertura también cambia con el despliegue. Una oficina con dispositivos gestionados puede aportar señales que faltan en una conexión doméstica o en una aplicación no instrumentada. La ausencia de alertas en ese entorno no demuestra ausencia de problemas. Conviene publicar la proporción de dispositivos observables y las ventanas en que faltaron datos. Si la cobertura crece durante el periodo de prueba, el número de incidencias detectadas puede aumentar aunque la experiencia permanezca igual. Una comparación por cohortes con cobertura estable ayuda a separar ambos efectos.

Una decisión de ampliación debería considerar el coste de investigar señales que finalmente se descartan. Si cada alerta requiere cinco minutos de un técnico, cien alertas irrelevantes consumen más de ocho horas. El cálculo es ilustrativo y permite traducir ruido a capacidad de soporte. Un umbral más estricto puede reducir esa carga y dejar pasar incidentes relevantes. La elección depende del daño asociado a una omisión y del tiempo disponible para investigar. Registrar ambos tipos de error permite revisar el umbral cuando cambian las condiciones de trabajo.

## La recomendación se detiene antes del cambio

Palo Alto Networks comunicó cerca de 85 % de uso del asistente en casos NetSec y aproximadamente 50 % menos MTTR frente a baseline. La presentación no detalla cohortes, gravedad ni reaperturas. [Palo Alto Networks, presentación Q2 FY2025](https://investors.paloaltonetworks.com/static-files/1aec3588-68f8-4ca3-b167-740453d1e11d#page=18)

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/umbral-operativo.html", anim_shell="on") }}

Un aviso de seguridad puede sugerir una contención y aun así no justificar un cambio inmediato de red. El analista debe comprobar el alcance del activo, confirmar que la actividad sigue presente y revisar si la regla propuesta puede cortar tráfico legítimo. La recomendación organiza el siguiente paso. La persona responsable decide si la evidencia alcanza para abrir una solicitud de cambio. El gráfico termina antes de aplicar una configuración.

En la diapositiva de resultados del segundo trimestre fiscal de 2025, Palo Alto Networks informó aproximadamente un 85 % de uso del asistente en casos NetSec y una reducción cercana al 50 % del tiempo medio de resolución frente a su línea base. En la misma página separó ese caso del copiloto de codificación y de la mesa de soporte a empleados. La lámina no explica gravedad, tamaño, duración ni reaperturas de los casos. [Palo Alto Networks, presentación Q2 FY2025, p. 18](https://investors.paloaltonetworks.com/static-files/1aec3588-68f8-4ca3-b167-740453d1e11d#page=18).

Para entender qué significa que una sugerencia llega a decisión, el gráfico usa cien casos con una recomendación de NetSec. En un flujo sencillo, el especialista confirma seis de ocho sugerencias. En uno de mayor alcance confirma nueve de catorce. En un escenario con evidencia ambigua, solo confirma diez de veinte. Todos los conteos son hipotéticos. Una recomendación no es una ejecución y una confirmación tampoco demuestra que el cambio se haya aplicado ni que el incidente se resolviera.

El registro debe conservar identificador del caso, señal original, activo afectado, versión de la regla, evidencia consultada y resultado de la comprobación humana. Si la alerta desapareció antes de revisar, se registra como no reproducida, no como confirmación. Si una regla de segmentación propuesta puede dejar usuarios sin servicio, el analista revisa dependencias y comunica el riesgo al responsable de cambios. La secuencia se pausa para aprobación. Ninguna acción de red se deduce de este ejemplo.

Para evaluar la calidad, mediría recomendaciones confirmadas por cada cien casos elegibles y proporción de falsas alarmas sobre todas las recomendaciones revisadas. Para evaluar velocidad, mediría por separado el tiempo desde la apertura hasta la confirmación y desde la aprobación hasta la resolución. La gravedad del incidente, número de activos, reaperturas y horas del analista deben mantenerse comparables con el proceso anterior. El 85 % de uso es cobertura de adopción, no tasa de acierto.

Un falso positivo puede consumir tiempo y provocar una ventana de cambio innecesaria. Una alerta válida ignorada puede prolongar la exposición. La tesis ganaría fuerza si la asistencia aumenta confirmaciones útiles por hora sin empeorar reaperturas ni falsos rechazos. Si solo acelera la preparación de una propuesta que el especialista debe rehacer, la mejora del MTTR agregado necesita otra explicación. La decisión de ampliar uso requiere ver la ruta completa, incluida la ejecución autorizada y el cierre del caso.

## Una caída, tres usuarios y dos avisos

Tres personas de una oficina pierden acceso a la misma aplicación. Una consulta la ayuda automática, otra abre un caso y la tercera espera. Cuando vuelve la conexión, el sistema puede registrar dos gestiones y la oficina ha sufrido tres interrupciones de trabajo.

El [registro del servicio de soporte](https://docs.paloaltonetworks.com/cloud-ngfw-azure/administration/manage-cloud-ngfw-for-azure-tenant/register-your-cloud-ngfw-tenant-with-a-palo-alto-networks-support-account) y la [apertura de casos para Cloud NGFW en Azure](https://docs.paloaltonetworks.com/cloud-ngfw-azure/administration/manage-cloud-ngfw-for-azure-tenant/cloud-ngfw-for-azure-create-a-support-case) describen un canal concreto. [ADEM](https://www.paloaltonetworks.com/sase/adem) y su [modalidad de autoservicio](https://docs.paloaltonetworks.com/autonomous-dem/administration/adem-self-serve) permiten estudiar otro. Antes de comparar equipos comprobaría quién podía usar cada vía. La documentación de producto por sí sola deja abierta la configuración del servicio interno.

Como referencia independiente, [ServiceNow distingue resolución y cierre](https://www.servicenow.com/docs/r/it-service-management/incident-management/resolve-and-close-an-incident.html). En el ejemplo agruparía los avisos por servicio, lugar e intervalo y comprobaría cuándo volvió a funcionar la aplicación. Mantendría aparte los [casos de protección de datos](https://docs.paloaltonetworks.com/enterprise-dlp/getting-started/incident-case-management), que pueden requerir una investigación aunque el servicio esté disponible.

Cien avisos cerrados pueden corresponder a cien interrupciones o a diez. Si la agrupación cambia durante una prueba, recalcularía ambos periodos con la misma regla antes de atribuir una mejora al asistente.

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/decision.html", anim_shell="on") }}

## Dónde aparecen los costes y los ingresos

En el primer trimestre fiscal de 2027, cerrado el 31 de octubre de 2026, Palo Alto Networks registró 3.445 millones de dólares de ingresos. De ellos, 595 millones correspondieron a productos y 2.850 millones a suscripciones y soporte. La segunda categoría representa aproximadamente el 82,7 % del total. Son cifras de ingresos consolidados del trimestre. La categoría de suscripciones y soporte reúne actividades distintas y no equivale al ingreso del equipo que utiliza el asistente. Tampoco se publica una línea de ventas atribuida a esa herramienta interna. [Resultados Q1 FY2027, tabla de operaciones](https://investors.paloaltonetworks.com/node/21041/pdf#page=1)

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/escala.html", anim_shell="on") }}

La relación económica más directa del asistente de soporte sería el coste de atender casos comparables. Los costes pueden incluir personal propio, especialistas, infraestructura de búsqueda, ejecución del modelo, mantenimiento de fuentes y controles de acceso. Una mejora de capacidad puede permitir absorber más casos con el mismo equipo. Para convertirse en ahorro de caja tendría que modificar contratación, horas extraordinarias u otro desembolso. Si el tiempo liberado se utiliza para mejorar el servicio, el valor puede aparecer en calidad o capacidad. Ambas vías requieren evidencia específica y no se deducen automáticamente de una reducción del tiempo medio.

La mesa interna tiene otra cuenta. Sus beneficiarios son trabajadores que recuperan tiempo y equipos que reciben menos interrupciones. El coste incluye licencias, despliegue, gestión de dispositivos, investigación y mantenimiento de la telemetría. El tiempo recuperado no se convierte necesariamente en ingresos adicionales. Puede reducir demoras o permitir que una persona termine una tarea prevista. Para valorar el efecto conviene medir horas afectadas por incidentes confirmados y estimar una fracción recuperable con supuestos explícitos. El mismo minuto no debería contarse como ahorro del equipo de soporte y del trabajador si ambas mediciones representan el mismo recurso.

Las cuentas consolidadas reflejan muchas fuerzas simultáneas. Las adquisiciones, la mezcla de productos, los contratos y la inversión comercial pueden alterar el crecimiento de ingresos y los gastos. Una variación del margen del grupo no demuestra la contribución del asistente. Para conectar una mejora local con las cuentas se necesitarían costes asignados de forma consistente, volumen de casos y una conciliación con las partidas pertinentes. En ausencia de esa conciliación, la evaluación puede estimar una oportunidad operativa con supuestos transparentes. La dirección del negocio tendría que validar cómo se convierte esa oportunidad en capacidad, gasto o calidad.

## Una prueba que puede perder dinero

Supongamos una prueba mensual con 1.000 casos comparables por ruta. En la ruta habitual cada caso consume 25 minutos iniciales y el 8 % se reabre. En la ruta asistida el trabajo inicial baja a 20 minutos y se reabre el 12 %. Cada reapertura requiere 30 minutos adicionales. El coste laboral cargado es de 45 euros por hora y el coste fijo incremental de la ruta asistida asciende a 2.500 euros al mes. Son hipótesis de evaluación, sin relación con costes o tasas observados de Palo Alto Networks. Las dos rutas deben compartir el mismo criterio de cierre.

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/coste.html", anim_shell="on") }}

La ruta habitual consume 25.000 minutos iniciales y 2.400 de reapertura. Son 27.400 minutos, equivalentes a 456,7 horas y 20.550 euros. La asistida consume 20.000 minutos iniciales y 3.600 de reapertura. Sus 23.600 minutos equivalen a 393,3 horas y 17.700 euros laborales. Tras añadir el coste fijo, el total asciende a 20.200 euros. El ahorro hipotético es de 350 euros. Una reducción de cinco minutos iniciales parece amplia, pero las reaperturas adicionales y el coste fijo absorben casi toda la ventaja. El cálculo usa horas sin redondear para obtener los importes.

La duración de una reapertura cambia el signo del resultado. Si requiere 15 minutos, los costes serían 19.650 y 18.850 euros respectivamente, con un ahorro de 800 euros. Si requiere 45 minutos, serían 21.450 y 21.550 euros, con una pérdida de 100 euros. Manteniendo las demás condiciones, el equilibrio aparece en aproximadamente 41,7 minutos por reapertura. Este umbral procede de dividir los 1.250 euros que quedan tras el coste fijo entre los 30 euros por minuto asociados a las 40 reaperturas adicionales. La cifra permite identificar qué incertidumbre merece medirse primero.

El resultado depende de una diferencia de cuatro puntos porcentuales en reaperturas. En una muestra pequeña, esa diferencia puede ser inestable. Antes de iniciar la prueba se deberían definir categorías de gravedad, ventanas de seguimiento y reglas para vincular contactos repetidos. Los casos podrían asignarse de forma aleatoria dentro de categorías cuando la operación lo permita. Si la asignación depende de la dificultad, hay que documentar esa selección y comparar grupos equivalentes. El análisis incluiría intervalos de incertidumbre y casos sin cierre, además del promedio de los resueltos. Una mayor tasa de errores graves invalidaría una conclusión favorable basada solo en euros.

## Gobierno y señales para ampliar el uso

El propietario de soporte debe decidir qué propuestas puede aceptar un agente y cuáles exigen escalado. El acceso a información de clientes tiene que respetar los permisos y el alcance del caso. Conviene conservar referencias a la fuente y registrar correcciones sin copiar datos sensibles a sistemas de evaluación no autorizados. Una respuesta generada puede contener una afirmación plausible que no figura en las fuentes. El flujo debe permitir señalarla, volver a la documentación y continuar manualmente. El responsable de calidad necesita muestras de casos cerrados y reabiertos para detectar errores que no aparecen en los registros de uso.

En la mesa interna, la telemetría puede revelar información sobre el entorno de trabajo de las personas. El diseño debe limitar la recogida a lo necesario para investigar incidencias, definir retención y separar acceso operativo de análisis agregado. La revisión de una alerta debería tener una razón trazable. Un indicador de experiencia no demuestra por sí solo un problema de desempeño individual. Si el equipo utiliza datos de reunión o dispositivo, debe definir quién puede consultarlos y cómo se tratan los falsos positivos. La confianza de los trabajadores forma parte de la sostenibilidad del servicio y requiere controles verificables.

La comparación más útil mantendría dos cuadros de seguimiento. Para soporte a clientes incluiría casos elegibles, uso del asistente, tiempo completo, reaperturas y coste por caso aceptado. Para la mesa interna incluiría incidentes confirmados, señales previas al ticket, tiempo hasta recuperación y minutos dedicados a investigar alertas descartadas. Cada indicador necesita una población y una ventana temporal. Una reducción del tiempo medio puede ocultar un aumento de casos difíciles. Revisar la distribución por gravedad y producto ayuda a identificar ese efecto antes de extender una práctica a otros equipos.

Hasta 2028, la evidencia decisiva sería una mejora sostenida en grupos comparables, con costes de operación completos y controles de calidad estables. Una actualización de producto o de documentación puede cambiar el desempeño sin modificar el modelo. Conviene conservar versiones del flujo y repetir la evaluación cuando cambien las fuentes o la mezcla de casos. Si el ahorro desaparece al incluir reaperturas o la mesa interna investiga demasiadas señales irrelevantes, habría motivos para ajustar el alcance. Si el beneficio persiste y se identifica quién lo captura, el equipo dispondría de una base concreta para ampliar la inversión.

Una prueba con agentes debe considerar la experiencia previa. Quienes conocen un producto de memoria pueden aprovechar poco una búsqueda asistida, mientras un agente nuevo puede encontrar antecedentes útiles. Si se asigna la herramienta primero a un grupo experto, la comparación confundirá experiencia con efecto. Conviene registrar antigüedad y tipo de producto, y distribuir casos dentro de grupos equivalentes cuando sea posible. La revisión de calidad debería incluir una muestra de respuestas rechazadas por los agentes. Esos rechazos pueden revelar problemas de cobertura que permanecen invisibles si solo se examinan sugerencias aceptadas.

La ventana de seguimiento importa cuando un cliente abre otro caso con un identificador distinto. Si el mismo problema reaparece, contarlo como una solicitud nueva puede mejorar artificialmente la tasa de cierre. Un criterio de vinculación debería combinar producto, entorno, síntomas y proximidad temporal, con revisión de casos ambiguos. La política necesita distinguir una recurrencia real de dos problemas independientes. El coste de mantener esa clasificación también forma parte de la prueba. Si vincular casos exige mucho trabajo manual, una muestra revisada puede ofrecer una estimación con incertidumbre explícita.

## Palo Alto lleva el diagnóstico al ticket de soporte

El caso de soporte de Palo Alto Networks comienza con un empleado cuyo equipo no accede bien a una aplicación. ADEM Universal Agent se puede desplegar en sedes con Prisma Access aunque usen hardware distinto, para obtener pruebas sintéticas desde la sucursal. La herramienta extiende visibilidad a lugares que antes dependían de otro SD-WAN. Así el ticket puede llegar con el punto de fallo más acotado y el analista compara dispositivo, red y aplicación. [El anuncio de Universal Agent](https://www.paloaltonetworks.com/blog/2026/04/announcing-adem-universal-agent/) indica que la disponibilidad general fue en abril de 2026.

Para separar una caída de oficina de un fallo general de SaaS, ADEM permite filtrar experiencia por sede, subred, SSID y punto de acceso. El rol Tier 2 limita al personal de mesa de ayuda a funciones de ADEM y excluye otros servicios y registros amplios. El diseño mantiene la intervención dentro del permiso necesario, aunque requiere que la red y el directorio asocien bien cada usuario con su ubicación. [Las novedades de marzo](https://docs.paloaltonetworks.com/autonomous-dem/new-features/by-date/autonomous-dem/march-2026) especifican esos filtros y límites de acceso.

En una videollamada degradada, las notas de agosto describen telemetría WebRTC correlacionada con señales del equipo como uso de CPU y presión de memoria. El tablero puede ayudar a distinguir dispositivo, red local o plataforma de comunicación y mostrar si el patrón afecta una oficina o toda la red. Esta información orienta la investigación, pero no confirma que la llamada se haya recuperado ni que el usuario quedara satisfecho. [Las funciones de agosto](https://docs.paloaltonetworks.com/autonomous-dem/new-features/by-date/autonomous-dem/august-2026) delimitan la observación disponible.

La versión de diciembre agrega incidentes cuando una aplicación no responde o su puntuación de experiencia queda por debajo de un umbral durante el intervalo configurado. El incidente se limpia cuando la aplicación se recupera y puede incluir pasos de mitigación. Esto desplaza la detección antes de que cada empleado abra un ticket, pero puede generar alertas si el umbral no corresponde al uso real. [La nota de incidentes de diciembre](https://origin-docs.paloaltonetworks.com/autonomous-dem/new-features/by-date/autonomous-dem/december-2026) explica las condiciones de apertura y cierre.

La documentación base confirma que ADEM observa la ruta desde el endpoint por Wi-Fi, LAN e ISP hasta Prisma Access y la aplicación. Combina pruebas sintéticas con monitorización real del navegador y no exige otra appliance cuando se usa la integración nativa. En el caso de helpdesk, el mecanismo ayuda a localizar la causa antes de asignar el ticket a red o aplicación. La visibilidad termina donde no hay instrumentación o permisos. [La guía general de ADEM](https://docs.paloaltonetworks.com/autonomous-dem/administration/autonomous-dem) enumera los segmentos y requisitos.

## Qué tendría que mostrar el siguiente informe

Un siguiente informe útil publicaría una cohorte definida de casos elegibles y explicaría cuántos llegaron a cierre y cuántos quedaron abiertos al final del periodo. También separaría el tiempo activo del tiempo esperando al cliente. Un cambio en la mezcla de productos o en el horario de cobertura puede modificar ambos. Para el lector externo, bastaría una distribución agregada por gravedad y una explicación de los cambios en el proceso. Los datos individuales de clientes pueden permanecer protegidos. Esa información permitiría comparar periodos sin convertir una observación interna en una promesa universal.

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/resultado.html", anim_shell="on") }}

Para la mesa interna, el siguiente paso sería publicar incidentes confirmados detectados antes del ticket, tiempo hasta recuperación y proporción de alertas descartadas. Una muestra revisada de incidencias sin alerta permitiría estimar omisiones. Los resultados deberían describir los dispositivos cubiertos y los cambios de instrumentación. Si una nueva oficina entra en el sistema, conviene identificarla como nueva cohorte. La ampliación puede producir más detecciones aunque la tasa de problemas por trabajador permanezca constante. Esa distinción importa al decidir si el equipo necesita más capacidad de investigación o una mejora de conectividad.

La conclusión empresarial permanece acotada. Existe evidencia de uso del asistente en un ámbito inicial y una declaración de mejora del tiempo de resolución. Existe también un caso corporativo sobre investigación anticipada en la mesa interna. Para presupuestar una extensión, cada propietario necesita comprobar resultados aceptados, costes completos y límites de cobertura. El ejemplo económico muestra por qué una mejora inicial puede dejar de compensar cuando cambia el trabajo posterior. La decisión puede revisarse con datos de operación sin atribuir a la herramienta todo el crecimiento o margen del grupo.

## Fuentes y alcance

[Palo Alto Networks, llamada Q2 FY2025, p. 11](https://investors.paloaltonetworks.com/static-files/8fdb3ef6-2e39-4120-84e9-c5d160f56d84#page=11)

[Palo Alto Networks, caso Global Help Desk](https://www.paloaltonetworks.com/customers/panw-global-help-desk-increases-staff-productivity-and-enhances-user-experience-with-ai-powered-adem)

[Palo Alto Networks, resultados Q1 FY2027, estado de operaciones](https://investors.paloaltonetworks.com/node/21041/pdf#page=1)

**Corte de investigación** 21 de diciembre de 2026. Las escenas y simulaciones son hipotéticas.

[Ver todos los análisis](../index.md)
