---
title: "Cómo aplica Apple la IA en el dispositivo y en la nube"
seo_title: "Cómo aplica Apple la IA en el dispositivo y en la nube"
description: "Cómo se decide dónde ejecutar una tarea con Foundation Models, qué protege Private Cloud Compute y cómo medir su impacto."
lang: es
date: 2026-12-03
date_modified: 2026-12-03
hide:
  - navigation
video: apple-video.mp4
video_date: 2026-12-04
video_poster: apple-video.jpg
video_title: Cómo aplica Apple la IA
video_summary: Cómo se decide dónde ejecutar una tarea con Foundation Models, qué protege Private Cloud Compute y cómo medir su impacto.
video_duration: PT1M35S
video_captions: apple-video-visual-text.vtt
video_transcript: apple-video-transcript.html
video_chapters:
- name: ¿Dónde corre la IA de una app?
  start: 0
  end: 19
- name: El contexto cambia la decisión
  start: 19
  end: 38
- name: Qué cubre Private Cloud Compute
  start: 38
  end: 57
- name: Dónde está el negocio
  start: 57
  end: 76
- name: Medir la tarea completa
  start: 76
  end: 95
---

# Cómo aplica Apple la IA en el dispositivo y en la nube

**Corte de investigación:** 3 de diciembre de 2026.

**Interpretación propia.** Apple intenta que las funciones de IA tengan valor
dentro de tareas que empiezan en sus dispositivos y aplicaciones. Su
arquitectura permite usar modelos en el dispositivo y en Private Cloud
Compute. El entorno de desarrollo amplía la decisión a terceros: la interfaz
en Swift da acceso a los modelos de Apple y admite otros modelos. Para una
aplicación, importa dónde puede completar una tarea, con qué latencia, qué
datos se envían y qué ocurre cuando falta conectividad.
[Apple Developer, Foundation Models](https://developer.apple.com/foundation-models-framework)

El punto de partida económico está en los dispositivos y servicios. En el
ejercicio cerrado el 26 de septiembre de 2026, Apple registró 478.834 millones
de dólares en ventas netas. El iPhone aportó 254.098 millones, el 53,1 % por
cálculo propio, y Servicios 123.301 millones, el 25,8 %. Las categorías
financieras permiten medir el peso de cada vía comercial. Para atribuir una
mejora de renovación o de uso a la IA harían falta datos por función y por
cohorte, con controles por precio, promoción y ciclo de producto.
[Apple, estados consolidados, p. 1](https://images.apple.com/newsroom/pdfs/fy2026q4/FY26_Q4_Consolidated_Financial_Statements.pdf#page=1) · [Apple, 10‑K](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm)

En el dispositivo, Apple documenta que el modelo local puede operar sin
conexión. En la nube, su guía técnica describe la atestación del software,
las restricciones de acceso en operación y la publicación de software para
inspección independiente. Son afirmaciones de diseño de Apple. Para evaluar el
funcionamiento real, interesan tanto la verificación independiente de esos
mecanismos como la frecuencia con que cada función necesita recurrir a la nube.
La disponibilidad del SDK demuestra una capacidad de integración. Habría que
medir cuántas aplicaciones la usan de forma sostenida.
[Apple Developer, funcionamiento local](https://developer.apple.com/foundation-models-framework) · [Guía de seguridad de Private Cloud Compute](https://security.apple.com/documentation/private-cloud-compute/)

## Una aplicación elige dónde ejecutar la tarea

Un resumen breve con salida estructurada es un candidato a ejecutarse en el
dispositivo. La documentación de desarrollo describe un contexto de 4.096
tokens para una sesión del modelo local al que se refiere esa guía. Una tarea
que necesita más contexto o razonamiento puede usar Private Cloud Compute
u otro proveedor compatible. La decisión incluye cuándo dividir el trabajo
y cómo reaccionar al perder conexión. Para comparar ambas rutas hay que usar
la misma tarea, longitud de entrada, idioma y criterio de calidad. La garantía
de diseño documentada por Apple para su nube tiene el perímetro de esa ruta.
[Apple Developer, gestión del contexto](https://developer.apple.com/documentation/Updates/FoundationModels) · [Apple Developer, referencia de Foundation Models](https://developer.apple.com/documentation/FoundationModels/)

{{ include_html("snippets/analisis-de-empresas/sp500/apple/donde-se-ejecuta.html", anim_shell="on") }}

**Lectura alternativa.** La mejora comercial puede proceder de cámaras, diseño,
precio, disponibilidad o servicios, además de las funciones de IA. En junio de
2026 Apple anunció pruebas de Siri para desarrolladores. En septiembre publicó
el inicio de la beta de Siri AI en inglés y enumeró límites de disponibilidad
por producto, región e idioma. Una comparación debe identificar el sistema,
dispositivo y fecha en la que se pudo usar cada función.
[Apple, presentación de junio de 2026](https://www.apple.com/newsroom/2026/06/apple-intelligence-brings-powerful-ai-capabilities-into-everyday-experiences/) · [Apple, disponibilidad de septiembre](https://www.apple.com/newsroom/2026/09/major-updates-for-apples-software-platforms-are-now-available/)

**Escenario propio hasta 2028.** Si más aplicaciones añaden tareas repetidas que
se completan bien en el dispositivo y reservan la nube para las que se benefician
de ella, Apple podría aumentar el valor del hardware y de la plataforma para
desarrolladores. Debilitarían el escenario una baja recurrencia después de la
primera prueba, fallos que requieran corrección frecuente o una dependencia
mayor de servicios externos para tareas centrales. Los próximos datos que
buscaríamos son el porcentaje de tareas completadas, la participación local y
en nube, la tasa de corrección y el coste por tarea completada.

[Ver todos los análisis](../index.md)
