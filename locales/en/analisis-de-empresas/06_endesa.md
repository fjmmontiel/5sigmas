---
title: 'Endesa and AI: from anomaly to maintenance diagnosis'
description: How Endesa uses turbine data, plant experience and instrumented networks
  to support maintenance diagnosis.
lang: en
seo_title: "Endesa and AI: from anomaly to maintenance diagnosis"
---

# Endesa and AI: from anomaly to maintenance diagnosis

**Research cut-off.** 3 December 2026

## Thesis

**Our interpretation.** Endesa’s most revealing case starts with a temperature discrepancy. A reading outside the expected range can come from a combustion chamber or the thermocouple that measures it. Each diagnosis calls for a different inspection. A model can help locate the anomaly. Its economic value depends on the action it prompts and on how many alerts can be acted upon. Endesa and Comillas document part of that workflow. [Chair activity report, pp. 35–38](https://files.griddo.comillas.edu/memoria-catedra-aplicaciones-de-la-ia-al-mantenimiento-basado-en-datos-2023-2025.pdf#page=37)

**Our interpretation.** Endesa faces two different operational problems. In generation it needs to keep equipment available as its condition changes with use. In distribution it needs to connect demand, manage changing flows and keep electricity available. Grid automation and physical investment can improve the latter through mechanisms the accounts do not attribute to AI. [CNMC Circular 8/2025, arts. 5, 11, 14 and 15](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-27018) · [Endesa 9M2026 results](https://www.endesa.com/es/prensa/sala-de-prensa/noticias/informacion-economica/resultado-primeros-nueve-meses-2026)

## The technology history predates the model

**Company statement.** Endesa dates the installation of more than three million remotely managed meters to 2013 and announced eleven million installed in 2017. Order ITC/3860/2007 set the replacement requirement for supplies with up to 15 kW of contracted power. The company expected to spend €600 million modernising its Spanish meter fleet from 2015 to 2018. Its 2022 digitisation update said that 99.7% of the type 5 fleet with active contracts in that scope had been replaced and that 12.02 million active customers had smart meters. The 2022 denominator is specific and the €600 million figure was an estimate. [Endesa history](https://www.endesa.com/es/sobre-endesa/quienes-somos/nuestra-historia) · [2017 milestone](https://www.endesa.com/es/prensa/sala-de-prensa/noticias/transicion-energetica/redes-inteligentes/endesa-alcanza-once-millones-contadores-inteligentes-instalados) · [Order ITC/3860/2007, first additional provision](https://www.boe.es/buscar/doc.php?id=BOE-A-2007-22458) · [Distribution digitisation, 2022 update](https://www.endesa.com/es/nuestro-compromiso/transicion-energetica/digitalizacion/digitalizacion-distribucion)

**Documented fact.** In 2022, e-distribución and its partners presented results of PASTORA, a trial in Málaga building on MONICA. They tested low-voltage boards providing more measurements and combined electrical variables with thermal images to identify potential faults. The consortium documented hardware, remote control and deep learning in the same project. Its release locates the equipment in a real test environment and gives no change in outage duration attributable to the models. [Endesa, PASTORA close-out](https://www.endesa.com/es/prensa/sala-de-prensa/noticias/transicion-energetica/digitalizacion/endesa-avanza-control-red-distribucion-con-inteligencia-artificial) · [University of Seville, 2022 report, pp. 31–32](https://departamento.us.es/ielectrica/wp-content/uploads/2023/05/MEMORIA-CATEDRA-ENDESA-US-2022.pdf#page=31)

**Our interpretation.** Remote management left the operator with measurements and equipment it could control at a distance. PASTORA illustrates a further step, combining signals to identify where an inspection might be warranted. Deployment and authority to act on the grid require separate evidence. The pilot material establishes testing and leaves the subsequent operational footprint open.

## Telling a sensor fault from a chamber fault

**Documented fact.** The chair’s activity report covers four gas turbines with 21 thermocouples per machine. The method combines neural networks, principal component analysis and measured temperature comparisons. It uses periods of normal operation in similar conditions to estimate expected behaviour. The location of the discrepancy matters. Several sensors in a chamber moving together point to a different problem from an isolated reading. [Comillas, 2023–2025 activity report, §5.1.1](https://files.griddo.comillas.edu/memoria-catedra-aplicaciones-de-la-ia-al-mantenimiento-basado-en-datos-2023-2025.pdf#page=15)

**Authors’ account.** Figure 29 highlights T16 and T17 beside chamber 3 and, separately, T6. The authors attribute the low temperatures to a problem with that chamber’s injector and describe T6 as reading abnormally high. They note that the relationship between thermocouples and chambers depends on the power regime, and the reference is sensitive to the turbine’s latest overhaul. The report describes the system moving from minor indications to a more pronounced signal over two or three weeks as the temperature difference grew. The case makes an observed signal and the associated diagnosis traceable. It leaves the fleet-wide false-alarm rate, lead time against the previous process and hours of generation recovered unquantified. [Comillas, Figure 29 and conclusions, pp. 37–38](https://files.griddo.comillas.edu/memoria-catedra-aplicaciones-de-la-ia-al-mantenimiento-basado-en-datos-2023-2025.pdf#page=37)

**Our interpretation.** The next test is prospective. Logging the time of each alert, the reviewer’s diagnosis, the work order and the equipment condition would let operators compare unnecessary sensor checks, failures caught in time and inspection cost. A value estimate would account for alerts the previous process would have detected and the work of maintaining a reference when operating conditions change.

{{ include_html("snippets/analisis-de-empresas/endesa/diagnostico-turbina.html", anim_shell="on") }}

## From a signal to maintenance work

**Company statement.** Endesa describes GMDigital as a platform for managing maintenance data and workflows centrally. The chair brings together applied research, tools and training. Its corporate project list includes language processing for fault reports, models that inform compressor cleaning and GMTwin for equipment failure analysis. Endesa says the developments are integrated into GMDigital and that the platform has been adapted to Enel technologies and regions. The page leaves open which modules are used routinely at each facility, how often alerts become work orders and who can approve the work. [Endesa, AI and maintenance chair, project list](https://www.endesa.com/es/proyectos/todos-los-proyectos/social/talento/catedra-aplicaciones-ia-mantenimiento-basado-en-datos)

**Documented fact.** In another study, Comillas and Endesa researchers plot the risk curves for one feedwater pump against historical preventive and corrective work orders. The overlay shows which changes in the curve coincide with maintenance work. A retrospective comparison on one pump leaves prospective warning time and avoided downtime open. [Bellido López et al., 2025, §3.6 and Figures 18–19](https://repositorio.comillas.edu/bitstreams/9a7ff745-5b6c-40e9-914c-fbfa88a7526a/download#page=11)

**Documented fact.** A related-party filing sets out the Grid Blue Sky licence between e-distribución and Enel Grids and a meter supply agreement with Gridspertise. The 2026–2030 supply agreement includes three base years and two extensions. Treating software, equipment and applied research separately keeps the effects of communications infrastructure and manufacturers out of the model attribution. [Endesa filing with CNMV, pp. 1 and 31](https://www.cnmv.es/webservices/verdocumento/ver?t=%7B47a68403-e7f3-41ba-b390-9f59e88d9b8e%7D#page=1) · [Meter supply agreement, p. 31](https://www.cnmv.es/webservices/verdocumento/ver?t=%7B47a68403-e7f3-41ba-b390-9f59e88d9b8e%7D#page=31)

**Our interpretation.** Shared software and expertise can help a development travel between Enel plants. That still requires comparable signals, models that hold up across operating regimes and a person with authority to act. The public material leaves the cost of shifting a component to another provider and the degree of model-level dependence unquantified.

## What else drives the grid economics

**Announced target.** The February 2026 plan raised planned 2026–2028 investment to €10.6 billion, including €5.5 billion for distribution. The company stated that investment above the previous cap depended on regulatory authorisation and recognition. The July decree set out the framework and approval process for grid investment plans. Project approval and remuneration are separate from the amount in Endesa’s plan. [Endesa, 2026–2028 plan, 24 February](https://www.endesa.com/es/prensa/sala-de-prensa/noticias/informacion-economica/resultados-2025-plan-estrategico-2026-2028) · [Royal Decree 640/2026](https://www.boe.es/eli/es/rd/2026/07/29/640)

**Company statement.** In 9M2026 Endesa reported €1.622 billion of gross investment, up 19.4% year on year, and a 42% increase in distribution investment. Regulated businesses, mainly distribution and non-mainland generation, accounted for almost half of EBITDA, up from around 40% a year earlier. Distribution EBITDA was €1.747 billion, up 24.8%. Endesa attributes the rise in distribution gross margin to the remuneration framework effective from January 2026 and settlements for prior years. Those are specific drivers to account for when assessing AI’s contribution. [Endesa 9M2026 results](https://www.endesa.com/es/prensa/sala-de-prensa/noticias/informacion-economica/resultado-primeros-nueve-meses-2026)

## What would strengthen or overturn the thesis

**Our scenario, 2027–2028.** Assisted maintenance creates value if a method fitted to one machine can be extended at a proportionate cost, preserves accuracy after an operating change and brings forward action that avoids downtime. Rebuilding the model for every asset or a false-alarm burden larger than the time and failures avoided would undermine that case. The test needs the previous process, hours of exposure, operating cost and follow-up after the intervention.

**Our scenario, 2027–2028.** Instrumentation and network capacity can expand independently of a measurable contribution from models. More connections, remote operations and asset replacements would be compatible with published AI cases that still lack coverage figures or comparable results. A reason to revisit this interpretation would be an evaluation isolating the model’s contribution from remote control, asset mix and weather.

**Provisional conclusion.** The injector case shows where to look for value: the time between detecting an anomaly and choosing the right action. How much of that value holds across repeated operation of a whole fleet remains open.
