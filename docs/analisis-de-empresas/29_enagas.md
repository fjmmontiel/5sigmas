---
title: "Enagás: qué añade una alerta al mantenimiento que ya existía"
description: "Qué decisiones permite revisar la detección de anomalías en bombas y cómo comprobar el efecto."
lang: es
seo_title: "Enagás: qué añade una alerta al mantenimiento que ya existía"
---

# Enagás: qué añade una alerta al mantenimiento que ya existía

_Corte documental · 3 de diciembre de 2026._

## Una desviación abre una revisión

La señal más difícil de interpretar puede aparecer cuando una bomba cambia de régimen sin estar averiada. Enagás documenta una solución con Keepler y AWS para detectar comportamientos anómalos en bombas criogénicas de tanques de gas natural licuado. Keepler describe un modelo por bomba que aprende a distinguir lecturas apartadas de su patrón habitual sin disponer de ejemplos etiquetados de anomalías. El equipo técnico recibe una señal que puede evaluar. Las fuentes no publican cuántas bombas cubría el sistema, qué inspecciones cambió, qué anomalías se confirmaron ni cuánto aviso llegó a dar. [Enagás, caso de analítica de datos][E1] · [Keepler, caso de detección de anomalías][E2]

{{ include_html("snippets/analisis-de-empresas/enagas/alerta-y-revision.html", anim_shell="on") }}

## El sensor ya había cambiado el mantenimiento

En 2013, técnicos de Enagás contaron cómo revisaban sus instrumentos de vibración y añadían variables de proceso para evaluar el estado de las bombas. En pruebas con equipos instalados y condiciones reales informaron de una mejora de la señal tras varios miles de horas. También declararon una primera extensión del intervalo medio entre mantenimientos del 100 % sobre la recomendación del fabricante. La base era la recomendación, no una comparación con el modelo posterior. Esa experiencia permite distinguir dos mecanismos: obtener una señal más fiable y decidir qué desviaciones merecen revisión. [Conde y Lana, artículo técnico de Enagás, pp. 1 y 5][E3]

Los trabajos de aprendizaje automático tampoco tienen todos el mismo perímetro. En otro estudio, autores de Enagás y de la Universidad de Sevilla usaron seis años de históricos de cuatro bombas criogénicas secundarias en una regasificadora para estudiar detección de anomalías y clasificación de fallos. El resumen propone un plan de actuación y describe el conjunto histórico. No establece que ese modelo se desplegara ni que fuera el mismo que el de las bombas de tanque descritas por Keepler. Cuatro unidades y seis años delimitan un estudio, no la cobertura operativa. [Liñán García y otros, resumen técnico, p. impresa 105][E4] · [Keepler, caso de detección de anomalías][E2]

## Un programa de fugas y una propuesta de predicción

Enagás dice que hace campañas anuales de detección, cuantificación y reparación de fugas en todas sus instalaciones. En 2025 el metano representó el 20,1 % de su huella de carbono de alcances 1 y 2. De sus emisiones de metano, el 80 % procedía de venteos y equipos de análisis y el 20 % de fugas continuas no controladas, según la compañía. En noviembre de 2026 seleccionó MIP en un reto tecnológico. La propuesta combina observación, variables operativas y meteorología para identificar y priorizar posibles emisiones. El comunicado acredita la selección, pero no una cobertura operativa ni reducciones verificadas. El programa de inspecciones y los cambios físicos pueden reducir emisiones por sus propios mecanismos. [Enagás, acción climática y programas de metano][E5] · [Enagás, Innovation Day 2026][E6]

## Qué parte del resultado depende de la operación

Enagás lleva la gestión técnica del sistema gasista desde 2000, según explica la compañía. Las herramientas de supervisión y gestión de acceso ya formaban parte de esa coordinación. Por otro lado, la CNMC fija la metodología de retribución de instalaciones de transporte y regasificación mediante una circular que distingue costes, instalaciones y conceptos de remuneración. En los nueve meses hasta septiembre de 2026, Enagás explicó que el marco regulatorio redujo en 45,1 millones de euros sus ingresos regulados y que otros ingresos amortiguaron el efecto. Una alerta puede ahorrar una revisión o evitar una indisponibilidad. El ingreso regulado y el gasto de mantenimiento requieren medidas diferentes. [Enagás, 25 años de gestión técnica][E7] · [CNMC, Circular 4/2026 en el BOE][E8] · [Enagás, resultados 9M26][E9]

## Comparar decisiones con la misma información de partida

Compararía el programa vigente con ese mismo programa más la señal del modelo. Los equipos conservarían el plan de revisiones y las reglas de seguridad. Antes de seleccionar avisos, definiría qué se considera un hallazgo confirmado. Después mediría horas de antelación, alertas sin hallazgo por hora de funcionamiento, visitas de inspección, tiempo de personal y horas de indisponibilidad no programada. Separaría los cambios de régimen habituales de los que dejan un hallazgo y controlaría mejoras de instrumentación. Con pocas averías, los intervalos amplios y la comparación con datos que se observaron después ayudan a evitar conclusiones a partir de un caso llamativo. [Conde y Lana, instrumentación histórica][E3] · [Liñán García y otros, estudio de históricos][E4]

## También en la colección

- [De una señal de bomba a un contraste retrospectivo](06_endesa.md)
- [Cuándo una alerta justifica una inspección](11_naturgy.md)
- [Cómo comparar el aviso del modelo con una regla sencilla](21_acciona.md)

[E1]: https://goodnewenergy.enagas.es/innovadores/el-impacto-del-big-data-en-la-energia-la-tecnologia-que-esta-transformando-el-sector/
[E2]: https://keepler.io/project/case-study-enagas-anomaly-detection/
[E3]: https://s3.amazonaws.com/NARAprodstorage/lz/electronic-records/rg-596/OFCComms/2013-04_Enagas_Actions_to_improve_the_predictive_maintenance_in_cryogenic_pumps_in_Enagas.pdf#page=5
[E4]: https://repositorio.ipv.pt/server/api/core/bitstreams/44320b85-0d40-48d9-8044-71f121e844b4/content#page=123
[E5]: https://www.enagas.es/es/conocenos/sostenibilidad/medioambiente/accion-climatica-eficiencia-energetica/
[E6]: https://www.enagas.es/es/sala-comunicacion/actualidad/notas-prensa/enagas-innovation-day-2026/
[E7]: https://www.enagas.es/es/sala-comunicacion/actualidad/notas-prensa/25-aniversario-gts/
[E8]: https://boe.es/diario_boe/txt.php?id=BOE-A-2026-19425
[E9]: https://www.enagas.es/es/sala-comunicacion/actualidad/notas-prensa/resultados-t3-2026/
