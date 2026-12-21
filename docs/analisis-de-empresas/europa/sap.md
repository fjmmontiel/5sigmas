---
title: "SAP · De proponer una coincidencia a conciliar un cobro"
seo_title: "SAP · De proponer una coincidencia a conciliar un cobro"
description: "Cómo pasa SAP de sugerir una factura para un cobro a conciliarlo y qué implica modernizar el ERP que registra la operación."
lang: es
date: 2026-12-03
date_modified: 2026-12-03
hide:
  - navigation
video: sap-video.mp4
video_date: 2026-12-04
video_poster: sap-video.jpg
video_title: SAP y la conciliación de cobros
video_summary: Conciliación y modernización del ERP
video_duration: PT54S
video_captions: sap-video-visual-text.vtt
video_transcript: sap-video-transcript.html
video_chapters:
- name: Un cobro pendiente
  start: 0
  end: 18
- name: Leer código antes de tocarlo
  start: 18
  end: 36
- name: Pedidos y uso
  start: 36
  end: 54
---

# SAP · De proponer una coincidencia a conciliar un cobro

**Corte de investigación:** 3 de diciembre de 2026.

**Interpretación propia.** SAP tiene dos vías para capturar valor de la IA. Puede facilitar el paso de un cliente a su ERP en la nube y puede cobrar por capacidades avanzadas que el cliente usa después en procesos como finanzas. La primera vía se mide en esfuerzo de migración y retención. La segunda depende del coste por operación bien resuelta. Para distinguirlas hay que seguir la actividad real del usuario, además de los contratos que incluyen la tecnología. [SAP, resumen financiero de 2025](https://www.sap.com/integrated-reports/2025/en/datahub/financial-data/five-year-summary.html) · [SAP, modelo comercial de IA](https://d.dam.sap.com/x/bpKWpah/SAP_Business_AI_Commercial_Model_Whitepaper_102726.pdf#page=4).

{{ include_html("snippets/analisis-de-empresas/europa/sap/recorrido.html", anim_shell="on") }}

## Del ERP vendido al ERP utilizado

**Hecho documentado.** SAP lanzó S/4HANA en 2015. En 2021 contabilizó 8.701 millones de euros de ingresos de nube sobre 26.953 millones totales. En 2025, fueron 21.023 millones sobre 36.800 millones. En el cuarto trimestre de 2025 SAP afirmó que más de dos tercios de las entradas de pedidos de nube incluían SAP Business AI. Ese dato describe lo que se contrató, con el uso, la facturación atribuible a IA y el rendimiento por proceso aún sin desglosar. [SAP, lanzamiento de S/4HANA](https://news.sap.com/spain/2021/07/todo-lo-que-debe-saber-sobre-sap-s-4hana-el-software-erp-definitivo/) · [SAP, serie de ingresos](https://www.sap.com/integrated-reports/2025/en/datahub/financial-data/five-year-summary.html) · [SAP, Form 20-F de 2025](https://www.sap.com/docs/download/investors/2025/sap-2025-annual-report-form-20f.pdf#page=49).

El modelo de octubre de 2026 describe capacidades básicas incluidas en la suscripción y capacidades avanzadas que consumen unidades de IA. La unidad depende de la función: una acción de agente, una solicitud, un registro o, para Joule for Consultants, una asignación mensual por usuario. **Interpretación propia.** Un comprador necesita relacionar esas unidades con trabajo completado, incluidas revisiones y correcciones. Para SAP, incluir capacidades en la suscripción puede ayudar a vender o retener contratos incluso cuando el cliente apenas consume unidades avanzadas. [SAP, modelo comercial, págs. 4 y 7](https://d.dam.sap.com/x/bpKWpah/SAP_Business_AI_Commercial_Model_Whitepaper_102726.pdf#page=4).

## Finanzas · De proponer una coincidencia a conciliar un cobro

**Declaración del proveedor y del cliente.** SAP presentó en 2025 cómo Accenture rediseñó funciones de tesorería y aplicación de cobros. El trabajo combinó análisis de procesos con Signavio y varias capacidades de automatización. SAP Cash Application propone correspondencias entre un cobro y una partida pendiente, y el especialista puede aceptar o rechazar la propuesta. El caso publicado reporta un aumento del 300 % de la tasa de conciliación automática. Es una variación relativa. La fuente no da las tasas inicial y final, el volumen de pagos ni el efecto aislado del modelo. [SAP, caso Accenture con testimonio de su responsable de proceso](https://www.sap.com/uk/asset/dynamic/2025/11/541ac8fd-2d7f-0010-bca6-c68f7e60039b.html).

**Interpretación propia.** La comparación útil empieza tras normalizar los datos de facturación y las reglas de conciliación. Sobre pagos equivalentes, mediríamos el porcentaje correctamente conciliado, los errores que hay que revertir, las horas de revisión y el coste por cobro resuelto. Si el trabajo administrativo baja porque se han eliminado variantes del proceso, atribuir todo el resultado a la IA sobrestimaría su contribución.

Compáralo con [el registro de gastos en Oracle](../sp500/oracle.md). Allí el dato de entrada es un justificante de gasto. En SAP hay que vincular el cobro a una factura pendiente.

## Implantación · Entender el sistema antes de cambiarlo

**Declaración del proveedor.** SAP comunicó la disponibilidad general de Joule for Consultants en el segundo trimestre de 2025. El asistente combina documentación de SAP con un modelo que ayuda a interpretar código ABAP. Un consultor puede usar la explicación para identificar lógica que debe revisar durante la migración. En enero de 2026 SAP presentó un caso de Siemens del que comunicó un ahorro del 25 % de tiempo de trabajo semanal por consultor. La diapositiva no indica número de consultores, periodo observado ni coste de validación. [SAP, novedades del segundo trimestre de 2025](https://news.sap.com/2025/07/sap-business-ai-release-highlights-q2-2025/) · [SAP, resultados de 2025, pág. 7](https://www.sap.com/docs/download/investors/2025/sap-2025-q4-presentation.pdf#page=7).

**Lectura alternativa y escenario propio hasta 2028.** La renovación del ERP, la estandarización y el acceso a documentación común podrían explicar parte del resultado. La tesis de valor propio de la IA sería más sólida si los clientes mostraran menos coste por cobro conciliado sin más reversión y menos horas por objeto migrado con igual tasa de defectos, frente a equipos que ya usan la misma base de datos y documentación. Si solo aumentan los pedidos con IA incluida y el uso avanzado o las mejoras netas siguen sin evidencia, el caso más sólido seguiría siendo el de venta y modernización del ERP.

[Ver todos los análisis](../index.md)
