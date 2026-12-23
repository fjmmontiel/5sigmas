---
title: Tokio Marine · Dos expedientes con la misma fotografía
seo_title: Tokio Marine · Dos expedientes con la misma fotografía
description: Tokio Marine & Nichido busca imágenes repetidas o manipuladas en Japón. Calculamos qué cuesta investigar una alerta en un seguro de incendios.
lang: es
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Una foto repetida puede documentar daños que afectan a varios asegurados.
- El sistema busca imágenes reutilizadas y señales de manipulación con IA.
- ¿Cuánto esperan mientras tanto los clientes con daños reales?
video: tokio-marine-video.mp4
video_poster: tokio-marine-video.jpg
video_title: Tokio Marine · Dos expedientes con la misma fotografía
video_summary: Tokio Marine & Nichido busca imágenes repetidas o manipuladas en Japón. Calculamos qué cuesta investigar una alerta en un seguro de incendios.
video_duration: PT54S
video_captions: tokio-marine-video-visual-text.vtt
video_transcript: tokio-marine-video-transcript.html
video_chapters:
- name: La segunda fotografía
  start: 0
  end: 18
- name: Dos señales distintas
  start: 18
  end: 36
- name: El coste de comprobar
  start: 36
  end: 54
---

# Tokio Marine · Dos expedientes con la misma fotografía

Después de un incendio en un edificio, dos vecinos envían a su aseguradora la misma fotografía del tejado. Uno de ellos recibió la imagen del administrador de la comunidad. La coincidencia es exacta y la explicación puede ser legítima. ¿Qué debería hacer el tramitador con ese aviso?

Es un ejemplo para examinar dos capacidades que [Shift Technology atribuye a su trabajo con Tokio Marine & Nichido en Japón](https://www.shift-technology.com/resources/news/tokio-marine-expands-use-of-shift-ai-to-detect-ai-manipulated-images-in-insurance-claims). Desde septiembre de 2026, según el proveedor, la aseguradora analiza indicios de generación o manipulación de imágenes con IA y compara fotografías con información de siniestros anteriores. En el seguro de incendios, una fotografía auténtica puede estar vinculada al expediente equivocado y una imagen repetida puede documentar un daño común.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/foto.html", anim_shell="on") }}

## Qué cambió respecto al sistema anterior

En [junio de 2022 la propia aseguradora](https://www.tokiomarine-nichido.co.jp/company/release/pdf/220615_01.pdf) describió su colaboración con Shift para detectar pronto posibles reclamaciones irregulares. El sistema consideraba información de la póliza, la comunicación del siniestro y datos externos como los meteorológicos. La ampliación de 2026 añade una fuente de información visual. Shift señala expresamente que los profesionales de siniestros mantienen la decisión sobre el expediente.

Un equipo que reciba la alerta del tejado podría comprobar la relación entre las direcciones, la fecha del incidente y el origen de la imagen antes de pedir más información. Si la misma foto aparece vinculada a otra ciudad dos años antes, cambia la hipótesis. Aun entonces conviene comprobar que un intermediario no adjuntó el archivo equivocado durante la carga.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/ruta.html", anim_shell="on") }}

Separaría en el registro la coincidencia técnica, el motivo para pedir una segunda revisión y el resultado final. Si una alerta se convierte automáticamente en etiqueta de fraude para entrenar la versión siguiente, el sistema acaba aprendiendo a repetir los criterios de sospecha del anterior. Los casos aclarados a favor del asegurado son especialmente útiles para corregir ese sesgo.

## Qué se puede leer en las cuentas del grupo

En el [ejercicio cerrado en marzo de 2026](https://www.tokiomarinehd.com/en/ir/event/presentation/2025/f5hrqd0000008l5a-att/4Q_FY2025_Summary_Report_e.pdf#page=7), Tokio Marine Holdings declaró primas netas emitidas de 5.566.337 millones de yenes y pagos netos por siniestros de 2.883.345 millones. En el ejercicio anterior las cifras eran 5.305.182 y 2.765.817 millones respectivamente. El grupo opera en más ramos y mercados que la cobertura japonesa estudiada aquí.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/grupo.html", anim_shell="on") }}

Una prima emitida en marzo puede cubrir daños del ejercicio siguiente y un pago efectuado en marzo puede liquidar un siniestro anterior. Dividir esas partidas daría una comparación de flujos con calendarios distintos. Mucho menos se podría identificar así el fraude evitado por una función que comenzó a operar después del cierre. Los importes de inversión y explotación del detector quedan sin desglosar.

## Cuánto cuesta abrir un expediente por segunda vez

Supongamos que en una mañana llegan diez alertas y cada comprobación lleva quince minutos. Son 150 minutos de trabajo. Si el especialista solo tiene dos horas libres antes de la siguiente tanda, quedan dos expedientes para más tarde. Con una segunda comprobación de diez minutos en tres casos, el trabajo pendiente se duplica hasta una hora.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/cola.html", anim_shell="on") }}

La cola no se reparte por igual. El primer expediente puede resolverse enseguida y el último esperar hasta el siguiente turno. Para evaluar el sistema registraría cuánto tardan en cobrar quienes recibieron un aviso que luego se descartó. Revisaría por separado los pagos de emergencia y los casos en que varios hogares comparten documentación de un edificio.

## El expediente que el método anterior también habría encontrado

Imaginemos que se confirman tres irregularidades entre esas diez alertas. Dos ya habían sido señaladas por las reglas anteriores. Solo queda un caso adicional bajo ese supuesto. Para medir el dinero recuperado habría que saber qué parte del pago cambió después de la investigación, si se mantuvo tras una reclamación y qué habría hecho el equipo con la información que ya tenía.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/adicional.html", anim_shell="on") }}

Tomemos un coste de revisión de 40 euros por hora y una duración total de tres horas. Un ajuste adicional firme de 200 euros deja 80 antes de pagar por la herramienta. Si solo se sostienen 100 euros tras revisar el expediente, el saldo pasa a ser negativo. Son cifras inventadas para hacer visible el coste de oportunidad. Las fuentes no publican esa cuenta para Tokio Marine.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/saldo.html", anim_shell="on") }}

Probaría el sistema en paralelo con la revisión anterior y conservaría una muestra aleatoria de casos sin aviso. Una segunda lectura independiente permitiría detectar errores en ambas direcciones. Ampliaría el uso si aparecen irregularidades adicionales confirmadas y se mantiene el plazo de los pagos legítimos. Si el detector solo vuelve a encontrar expedientes ya abiertos, lo emplearía para reunir las pruebas dentro de esos casos antes de crear otra cola.
