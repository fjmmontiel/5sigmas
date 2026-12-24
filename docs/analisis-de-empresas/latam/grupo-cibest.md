---
title: Grupo Cibest · La alerta que nadie vio
seo_title: Grupo Cibest · La alerta que nadie vio
description: Grupo Cibest usa IA para investigar alertas de ciberseguridad. ¿Cómo medir los incidentes reales que podrían perderse al reducir la cola?
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Grupo Cibest usa IA en las investigaciones de ciberseguridad.
- En su informe de 2025 comunica menos falsas alarmas.
- ¿Quién revisa una muestra de los casos que se quedan fuera?
video: grupo-cibest-video.mp4
video_poster: grupo-cibest-video.jpg
video_title: Grupo Cibest · La alerta que nadie vio
video_summary: Grupo Cibest usa IA para investigar alertas de ciberseguridad. ¿Cómo medir los incidentes reales que podrían perderse al reducir la cola?
video_duration: PT54S
video_captions: grupo-cibest-video-visual-text.vtt
video_transcript: grupo-cibest-video-transcript.html
video_chapters:
- name: Una bandeja más corta
  start: 0
  end: 18
- name: La experiencia del banco
  start: 18
  end: 36
- name: Lo que no llega al analista
  start: 36
  end: 54
---

# Grupo Cibest · La alerta que nadie vio

**Corte de investigación · 22 de diciembre de 2026**

Un lunes por la mañana el equipo de seguridad encuentra veinte avisos en la bandeja. La semana pasada había cien. Antes de celebrar las horas que se ha ahorrado, le pediría al responsable que me enseñara los otros ochenta.

Las cifras son un ejemplo. La pregunta nace del [informe anual de Grupo Cibest ante la SEC, apartado 16K](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm). El grupo financiero colombiano dice que ha automatizado investigaciones de ciberseguridad con IA, ha reducido las falsas alarmas y ha acelerado el diagnóstico. Sus analistas disponen así de más tiempo para estudiar amenazas en profundidad, según la compañía.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/cola.html", anim_shell="on") }}

## A quién pertenece el aviso

En mayo de 2025 Bancolombia dejó de desempeñar dos papeles a la vez. El banco siguió prestando sus servicios a los clientes. Grupo Cibest asumió la función de matriz que hasta entonces también ejercía el banco. Al presentar el cambio, la compañía habló de más de 33 millones de clientes en el conjunto de sus negocios. [Comunicado de Bancolombia, 16 de mayo de 2025](https://prensa.bancolombia.com/noticias/resultados-corporativos/grupo-cibest-nueva-matriz-bancolombia).

Imaginemos que un cliente pierde temporalmente el acceso a su cuenta. Lo que le importa es cuánto tarda en recuperarlo. Desde el centro de operaciones, ese mismo episodio puede generar varias señales. Y en un informe de grupo puede quedar agregado con el de otra entidad que tiene una base de clientes y una forma de registrar los avisos diferentes. Contar personas, episodios y alertas produce tres cifras distintas incluso si todos los registros son correctos.

Para evaluar el cambio empezaría por una sola entidad. Escogería un servicio, marcaría las horas durante las que los sistemas de registro estuvieron disponibles y agruparía las señales que pertenecen a un mismo incidente. Si el número de avisos baja al consolidar los registros, el equipo ha eliminado trabajo repetido. Todavía hay que averiguar si ha mejorado su capacidad para reconocer un problema nuevo.

## Un balance que se mueve en dos direcciones

En 2025, el grupo registró 31,488 billones de pesos colombianos en ingresos por intereses y valorización, frente a 32,854 billones en 2024. En esas cifras entran los préstamos, el arrendamiento financiero y las inversiones. Los gastos por intereses cayeron más deprisa, un 11,88 %, hasta 12,061 billones. [Informe 20-F, resultados de operaciones continuadas](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm).

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/cuentas.html", anim_shell="on") }}

El resultado neto de intereses y valorización subió un 1,35 %, hasta 19,426 billones de pesos. El margen, en cambio, bajó del 6,39 % al 6,13 %. El primero mide dinero y el segundo lo relaciona con los activos que generan intereses. Los importes del [informe](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm) están redondeados. En la bandeja del analista también cambiará nuestra conclusión según el denominador elegido.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/margen.html", anim_shell="on") }}

## Qué se puede reconstruir del sistema

El [apartado 16K del informe de 2025](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm) sitúa la automatización en varias fases. Cibest describe asistentes para orientar a usuarios internos, comprobaciones de controles y trabajo sobre el modelo que evalúa la importancia de los activos. Al hablar de las investigaciones, atribuye a la IA parte de la reducción de falsas alarmas. También menciona controles sobre el uso de esas herramientas.

La diferencia entre investigar y resolver importa. Una herramienta puede reunir los antecedentes de un aviso y presentarlos al analista. Otra puede proponer que dos avisos se estudien juntos. Una tercera decisión sería cerrar el expediente. Cada paso elimina una tarea distinta y cambia el coste de equivocarse. La descripción de Cibest permite situar el uso de IA en la investigación. No detalla qué datos consulta cada modelo, la regla que determina el cierre ni los permisos que conserva cada persona. Por eso usaré un filtro hipotético para medir el problema.

Hay una segunda explicación para que cambie la bandeja. En su [informe de gestión de septiembre de 2026, apartados sobre modelos y ciberseguridad](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000337/cib-20260930xigcibest3q26.htm), el grupo describe cambios en la frecuencia de revisión y en la forma de reunir información sobre exposición. Menciona a Bancolombia, Bancoagrícola, Bam y Nequi. También explica cómo está incorporando umbrales de seguimiento específicos para los modelos. Con más cobertura, un equipo competente podría recibir más avisos durante varios meses. Comparar únicamente dos lunes mezclaría lo que ahora puede observar con lo que ha aprendido a clasificar.

## La prueba con los mismos cien avisos

Supongamos que, tras investigar los cien casos originales, un equipo independiente confirma diez incidentes. Pasamos ese mismo conjunto por un filtro de prueba. Entre los veinte avisos que conserva hay nueve incidentes y once falsas alarmas. La proporción de incidentes entre los avisos que llegan al analista pasa del 10 % al 45 %.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/precision.html", anim_shell="on") }}

El décimo incidente quedó fuera. Si afectaba a un servicio esencial, su coste podría superar el tiempo que ahorraron las 79 falsas alarmas descartadas. En el [apartado de ciberseguridad](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm), Cibest describe la mejora cualitativa. Las tasas de este ejercicio son nuestras y la empresa tampoco especifica ahí qué avisos puede cerrar una máquina por sí sola.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/perdida.html", anim_shell="on") }}

[La guía de respuesta a incidentes del NIST de 2025](https://csrc.nist.gov/pubs/sp/800/61/r3/final) integra la respuesta en la gestión del riesgo de la organización. Para trasladar esa perspectiva a las cuentas de Cibest separaría el coste de clasificar un aviso del coste de recuperar el servicio y atender a los clientes. Un incidente puede producir muchas alertas. Cada registro puede requerir revisión, pero el tiempo de interrupción para una oficina se cuenta una vez.

En el cierre trimestral pediría dos firmas. Operaciones confirmaría cuándo se recuperó la actividad y el equipo que revisa las alertas indicaría qué información cambió el curso de la investigación. Donde solo se adelantó la redacción del informe contabilizaría horas de analista. Dejaría fuera de la cuenta cualquier reducción de interrupciones que los responsables del servicio no pudieran confirmar.

## Cuánto vale recuperar una hora

En el ejemplo, el filtro conserva el 90 % de los incidentes y deja escapar uno de cada diez. Con una muestra tan pequeña, acertar o fallar en un único caso mueve el resultado diez puntos porcentuales. La próxima tanda podría invertir la conclusión. Reservaría por adelantado varias semanas para comprobarla, sin escoger únicamente periodos tranquilos.

Pongamos precio al tiempo con otro supuesto de 5Sigmas. Una primera revisión dura seis minutos. Antes hacían falta 600 minutos. Ahora se revisan los veinte avisos visibles y una muestra de veinte descartados. Son 240 minutos. Si mantener el proceso y resolver discrepancias ocupa otros 90, quedan 270 minutos libres, cuatro horas y media. Eso representa capacidad para investigar otros asuntos. El gasto en nóminas puede seguir idéntico.

Si el coste completo de una hora fuera de 80.000 pesos colombianos, el valor máximo de esas horas a ese precio sería de 360.000 pesos por tanda. De ahí habría que descontar el coste adicional del software, el trabajo de integración repartido entre las tandas que lo utilizan y las consecuencias de detectar tarde un incidente. Bastaría un solo retraso que costara 3,6 millones de pesos para consumir el valor bruto de diez tandas. Estos importes ilustran un umbral de decisión y no describen el presupuesto de Cibest.

## Quién puede descubrir un error que desaparece de la cola

Según el [apartado de gobierno del informe anual](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm), la alta dirección recibe información mensual de ciberseguridad y el responsable de seguridad presenta semestralmente indicadores al comité de auditoría. Esas frecuencias dicen cuándo se informa a esos órganos. Dejan abierta una cuestión más inmediata. ¿Quién puede pedir que se vuelva a revisar un grupo de avisos durante el mismo turno?

En la prueba que propondría, un segundo equipo revisaría los casos sin ver el veredicto anterior. Si recupera un incidente grave entre los descartados, devolvería ese tipo de aviso a la revisión humana mientras se estudia el motivo. Si los errores permanecen estables y se reduce el tiempo hasta resolver los incidentes importantes, ampliaría el ensayo a una segunda entidad. Un aumento del porcentaje de aciertos acompañado de retrasos en los casos graves me haría rechazar la ampliación.

Para medir el efecto real revisaría cada mes una muestra aleatoria de descartes y todos los incidentes graves que se descubrieron por otra vía. Separaría por gravedad el tiempo que transcurrió hasta su detección. ¿En qué casos habría cambiado el desenlace si el aviso original hubiese llegado al equipo?

## La alerta que ocupa a dos equipos

En el caso que presenta Huawei para [Bank of Communications](https://e.huawei.com/au/case-studies/solutions/storage/bank-of-communications), el operador consulta información de almacenamiento. En Cibest una investigación puede involucrar a varias áreas a la vez. Si dos analistas dejan de leer los mismos registros se libera tiempo aunque el incidente tarde lo mismo en cerrarse. Para valorarlo separaría horas de personal y duración de la investigación.

Mantendría una partida de revisión independiente al calcular la capacidad liberada. Dejar de revisar casos difíciles produciría un ahorro aparente allí donde menos se conoce la calidad. El modelo siguiente estudia exclusivamente si la reducción de trabajo repetido puede financiar esa segunda lectura.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/contraste-economico.html", anim_shell="on") }}

Con 410 horas quedan 8,8 millones de pesos para formación y seguimiento. Si de esas horas cien correspondían a comprobaciones independientes que deben mantenerse, el margen baja a 800.000. El equipo de control clasificaría ambos tipos de trabajo antes de asignar presupuesto.

## Quién puede cuestionar un cierre

El responsable de riesgos conservaría el motivo del cierre, las discrepancias posteriores y el tiempo hasta su resolución. Presentaría los resultados al comité junto al tamaño de la muestra revisada y los casos pendientes. Una reducción de trabajo solo justificaría la ampliación si las comprobaciones independientes mantienen su cobertura.
