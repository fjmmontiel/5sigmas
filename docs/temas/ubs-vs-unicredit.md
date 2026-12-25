---
title: "UBS vs UniCredit: IA en asesoramiento y control bancario"
seo_title: "UBS vs UniCredit: IA en asesoramiento y control bancario"
description: "Red, CORISC XAI, DealSync y control de cheques: comparación de la IA aplicada al asesoramiento y operaciones."
keywords: "UBS, UniCredit, IA en banca, Red, CORISC, DealSync, cheques"
date: 2026-12-24
date_modified: 2026-12-25
---

# UBS vs UniCredit: IA en asesoramiento y control bancario

UBS ayuda al asesor a encontrar una fuente. UniCredit ayuda al cliente a encontrar una empresa con la que negociar. **¿Qué tiene que pasar después para que la búsqueda tenga valor?**

{{ include_html("snippets/temas/decisiones/ubs-vs-unicredit.html") }}

## Cuatro casos de uso

<details markdown="1">
<summary>Ver la tabla completa</summary>

| Banco | Aplicación | Métrica comunicada | Resultado que evaluar |
| --- | --- | --- | --- |
| UBS | Red | Más de 25 millones de consultas acumuladas | Respuesta correcta, verificada y útil |
| UBS | CORISC XAI | Alrededor del 20 % de alertas gestionadas automáticamente | Alertas correctamente resueltas |
| UniCredit | DealSync | 450 mandatos y más de 3.000 oportunidades identificadas desde lanzamiento en cuatro países | Mandatos que llegan a cierre |
| UniCredit | Cheques | 5.000 cheques al día de media | Cheques correctamente tramitados |

</details>

UBS describe el acceso a Red para unos 100.000 empleados y un ahorro semanal medio de 80 minutos según opiniones de usuarios. No publica el tamaño de muestra ni el uso semanal efectivo. CORISC actúa sobre alertas de menor riesgo. La cifra superior a diez millones de alertas anuales corresponde al ecosistema de control más amplio y no permite extrapolar el 20 %. [UBS, innovación e IA](https://www.ubs.com/global/en/our-firm/what-we-do/technology/innovation-and-ai.html).

UniCredit presenta DealSync para acompañar operaciones de compraventa de empresas medianas. El informe de 2025 señala actividad en siete países y distingue los recuentos desde lanzamiento en Italia, Alemania, Austria y Rumanía. Dividir mandatos y oportunidades no produce una tasa de éxito. En cheques, la fuente de 2024 indica producción en Italia y despliegue previsto en Alemania para 2025. [UniCredit, informe anual 2025, p. 54](https://www.unicreditgroup.eu/content/dam/unicreditgroup-eu/documents/en/investors/financial-reports/2025/4q25/2025-Annual-Reports-and-Accounts.pdf#page=56) · [Controles de cheques, p. 306](https://www.unicreditgroup.eu/content/dam/unicreditgroup-eu/documents/en/investors/financial-reports/2024/4Q24/2024-Annual-Reports-and-Accounts-General-Meeting-Draft.pdf#page=310).

## Dos economías distintas

Red puede liberar tiempo de un asesor que comprueba fuentes antes de hablar con su cliente. DealSync puede ayudar a encontrar contrapartes; el cliente valida la lista antes del contacto. En ambos casos la IA participa antes de que aparezca el resultado económico. Para Red importa la capacidad reasignada. Para DealSync importa la probabilidad de cierre, el importe de la comisión de éxito y el coste de mandatos fallidos. [Proceso DealSync](https://www.unicreditgroup.eu/en/strategy/business/corporate/deal-sync.html) · [Folleto comercial, p. 2](https://www.unicreditgroup.eu/content/dam/unicreditgroup-eu/documents/en/business/portals/DealSync-by-UniCredit-Client-Flyer-EN.pdf#page=2).

En control, la unidad común es un expediente resuelto con calidad comparable. Un error en la liberación de una alerta y uno en la tramitación de una imagen pueden tener impactos diferentes. Los modelos deben evaluarse sobre cohortes de complejidad semejante, incluyendo errores tardíos, derivaciones y revisión.

## Una prueba económica

{{ include_html("snippets/temas/decisiones/ubs-vs-unicredit-sim.html") }}

Supongamos 10.000 entradas de un proceso de control. Automatizar 2.000 ahorra cinco minutos por entrada, unas 167 horas. Si el resto necesita un minuto adicional de validación, se consumen 133 horas, dejando 33 horas y 20 minutos de capacidad antes de licencias y coste de errores. Este ejemplo hipotético muestra que la proporción automatizada necesita acompañarse de trabajo residual.

En asesoramiento estableceríamos otro panel: tiempo por respuesta verificada, candidatos aceptados por mandato, conversaciones iniciadas, cierres en cohortes maduras y remuneración neta. Para el segundo grupo mediríamos falsos positivos y negativos, excepciones por canal y coste por expediente correcto. Nuestra comparación se sostendría si los resultados se repiten con el mismo criterio de aceptación después de ampliar la cobertura.

## Análisis y vídeos relacionados

- [UBS — análisis de empresa](/analisis-de-empresas/europa/ubs/) · [Ver vídeo](/videos/analisis-de-empresas/europa/ubs-video/)
- [UniCredit — análisis de empresa](/analisis-de-empresas/europa/unicredit/) · [Ver vídeo](/videos/analisis-de-empresas/europa/unicredit-video/)
- [Análisis sectorial relacionado](/temas/ia-en-banca/)
