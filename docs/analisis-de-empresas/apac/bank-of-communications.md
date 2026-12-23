---
title: Bank of Communications · El disco que cambió de nombre
seo_title: Bank of Communications · El disco que cambió de nombre
description: Cómo usa Bank of Communications la IA en operaciones de almacenamiento y por qué una segunda pregunta puede cambiar el diagnóstico.
lang: es
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Bank of Communications y Huawei combinan reglas y modelos de IA.
- Una consulta técnica necesita identificar el disco y el periodo del diagnóstico.
- ¿Se puede reconstruir el diagnóstico a partir de los registros originales?
video: bank-of-communications-video.mp4
video_poster: bank-of-communications-video.jpg
video_title: Bank of Communications · El disco que cambió de nombre
video_summary: Cómo usa Bank of Communications la IA en operaciones de almacenamiento y por qué una segunda pregunta puede cambiar el diagnóstico.
video_duration: PT54S
video_captions: bank-of-communications-video-visual-text.vtt
video_transcript: bank-of-communications-video-transcript.html
video_chapters:
- name: Un aviso entre miles
  start: 0
  end: 18
- name: Dos caminos para investigar
  start: 18
  end: 36
- name: La pregunta siguiente
  start: 36
  end: 54
---

# Bank of Communications · El disco que cambió de nombre

«¿Qué le pasaba ayer?» Para contestar a esa pregunta en el centro de operaciones de un banco hace falta recordar qué disco se estaba investigando, a qué hora empezó la incidencia y si el equipo sigue ocupando la misma posición. Si durante la noche sustituyeron el disco, la consulta de hoy puede devolver un historial impecable del componente equivocado.

Es un caso de prueba para DataMaster, el asistente de operaciones de almacenamiento que [Huawei describe en su colaboración con Bank of Communications](https://e.huawei.com/au/case-studies/solutions/storage/bank-of-communications). El proveedor comunica más del 90 % de precisión en preguntas de un turno y más del 85 % en comprensión e integración del diálogo de varios turnos. La diferencia entre los dos enunciados importa tanto como los porcentajes.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-communications/dialogo.html", anim_shell="on") }}

## Qué está en juego dentro del banco

Bank of Communications [cerró 2025](https://www.bankcomm.com/BankCommSite/shtml/jyjr/cn/7158/7162/7053553.shtml?channelId=7158) con activos superiores a 15,5 billones de yuanes. Declaró ingresos de explotación de 265.071 millones de yuanes y un beneficio neto atribuible a los accionistas de la matriz de 95.622 millones. En el [primer semestre de 2026](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0929/2026092900348.pdf#page=7), el beneficio atribuible alcanzó 47.874 millones, frente a 46.016 millones en el mismo semestre de 2025.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-communications/cuentas.html", anim_shell="on") }}

En sus resultados anuales el banco también comunica más de 40.000 millones de yuanes de crédito acumulado para tres industrias, circuitos integrados, biomedicina e inteligencia artificial. Es financiación a clientes de los tres sectores. De esa cantidad no se puede deducir cuánto ha pagado por DataMaster ni cuánto crédito recibió la IA por separado.

Para conectar el almacenamiento con el negocio seguiría las solicitudes de clientes que se completaron tarde o requirieron un segundo intento. Un volumen de registros técnicamente enorme puede corresponder a una anomalía interna que el servicio absorbió sin afectar a nadie. Una incidencia con pocos avisos puede coincidir con una hora de mucho tráfico.

## Dos caminos hasta una explicación

Según [el caso técnico de Huawei](https://e.huawei.com/au/case-studies/solutions/storage/bank-of-communications), DataMaster combina reglas para reconocer problemas comunes con análisis mediante modelos de lenguaje. Traduce solicitudes en lenguaje natural a llamadas a interfaces de software y recupera información de una base de conocimiento. Puede descomponer tareas y elaborar informes con recomendaciones. Cada fuente tiene una función. La documentación explica el significado de una alerta y la telemetría permite comprobar si ocurrió en ese equipo.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-communications/disco.html", anim_shell="on") }}

En el ejemplo, la etiqueta «posición B» permanece aunque cambie la unidad física. Para reconstruir el incidente conservaría la correspondencia entre posición, identificador de dispositivo e intervalo de vigencia. Si el turno anterior hizo la sustitución a las dos de la madrugada, conviene consultar los dos tramos por separado y conservar la zona horaria en el informe.

La segunda comprobación es temporal. Un pico en la cola de escritura que aparece después de ralentizarse la aplicación podría ser una consecuencia de los reintentos. Compararía la secuencia con el tráfico de otra aplicación que usa el mismo almacenamiento. Si las dos muestran el mismo cambio y el retraso empieza en la capa compartida, aumenta el interés de investigar esa dependencia.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-communications/tiempo.html", anim_shell="on") }}

## El error de restar dos umbrales

«Más del 90 %» y «más del 85 %» podrían corresponder a 91 y 90, o incluso a 91 y 93. La publicación no facilita los recuentos, la mezcla de consultas ni una prueba emparejada que permita estimar una caída de cinco puntos. Cambia además la tarea, de acertar una respuesta a integrar el contexto de la conversación.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-communications/limites.html", anim_shell="on") }}

Prepararía parejas de consultas sobre incidentes cerrados. En la primera se indica el equipo y el período en una frase. En la segunda se reparten entre dos turnos y se introduce un cambio de disco. Mantendría oculto el diagnóstico final y contaría aciertos solo si el operador puede reconstruir el intervalo y verificar las observaciones que sustentan la conclusión.

## La respuesta rápida que retrasa la recuperación

Supongamos veinte investigaciones. El método habitual requiere quince minutos para localizar la evidencia y contrastarla en cada caso. Con el asistente se necesitan seis minutos por caso, pero cada pista falsa añade media hora de trabajo. Dos pistas falsas dejan un ahorro total de dos horas. Con seis, el equipo ha consumido los mismos 300 minutos que antes.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-communications/pistas.html", anim_shell="on") }}

Son supuestos de 5Sigmas. El ahorro de investigación solo acorta la incidencia si el diagnóstico estaba retrasando la recuperación. Cuando el equipo de sustitución ya estaba en camino y tardará más que ambos análisis, la ventaja puede limitarse a horas de personal.

Mantendría separadas la consulta de datos y la autorización de cambios. Una recomendación con un identificador ambiguo puede ser útil para que un operador haga otra pregunta. Para actuar sobre un dispositivo exigiría la identidad verificada, el alcance aprobado y una comprobación posterior del servicio al cliente. Mediría el tiempo hasta esa comprobación.
