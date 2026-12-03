---
title: "Redeia: forecasting how much wind power reaches the grid"
description: "How low prices affect the estimate of wind generation delivered to the grid."
lang: en
seo_title: "Redeia: forecasting how much wind power reaches the grid"
---

# Redeia: forecasting how much wind power reaches the grid

**Research draft · cut-off 3 December 2026**

## Available wind and expected power output

**Our interpretation.** When electricity prices fall, a wind farm may reduce output even if the wind keeps blowing. The system operator then has a different estimate of the energy available to balance the grid. RedEOL accounts for that commercial response. Spain's day-ahead market recorded a minimum price of **−€15/MWh in 2025**, according to OMIE. That is a market extreme. Individual facilities can respond differently. [R1] · [R2]

**Company statement.** Red Eléctrica de España (REE) says RedEOL went live in **August 2026**, with Elewit and the Knowledge Engineering Institute. REE distinguishes potential generation based on the weather resource from the energy it expects to reach the grid. A statistical layer identifies price-sensitive facilities. A multilayer perceptron estimates their output using potential generation, day-ahead prices, generation schedules and estimated price sensitivity. Plant availability and grid restrictions can also affect delivered generation. REE describes a counterpart for solar PV, RedSOLAR, as still in development. [R1]

**Our interpretation.** This estimate helps assess whether the system has enough balancing headroom if actual wind output is below what the weather alone would suggest. REE has statutory authority as system operator to issue operating instructions and manage adjustment services. An output reduction chosen by a producer in response to prices and an output reduction ordered for a technical constraint have different causes. RedEOL's documentation describes how the forecast is made. It gives no count of operating decisions that changed, reviewer for individual alerts or escalation protocol. [R1] · [R3] · [R4]

{{ include_html("snippets/analisis-de-empresas/redeia/prevision-eolica-redeol.html", anim_shell="on") }}

## The infrastructure that was already in place

**Documented fact.** In June 2006, REE opened its Renewable Energy Control Centre (Cecre) associated with its electricity control centre. In 2019, the World Bank's ESMAP programme described the centre using readings from facilities and forecasts from SIPREOLICO, a wind power forecasting system that used neural networks. The team already had a workflow for measuring and forecasting generation. REE's current documentation puts real-time measurement coverage at around **98% of installed wind capacity and 94% of installed solar PV capacity**, excluding self-consumption. The figures concern facilities above 1 MW regardless of connection level. [R1] · [R5] · [R6]

**Documented fact.** A paper by REE and Ravenwits staff, with an abstract publicly available from CIGRE, reports that deep-learning wind forecasts went live in **June 2025**. Its authors report a **1.58%** reduction in forecast error in a 2022 assessment and a **3.5%** improvement in May 2025. The open abstract lacks the error metric, denominators and comparator detail needed to reproduce the results. Both figures concern the earlier forecasting work and predate RedEOL's deployment. [R7]

**Our interpretation.** The hardest asset to replicate is the operating workflow built around the data. Cecre already monitored facilities, used forecasts and fed that information into electricity control. RedEOL's specific contribution is to bring wind farms' commercial behaviour into the estimate. A simpler explanation for any gain remains plausible. Generation schedules already convey some information about what producers expect to deliver. A rule using the schedule and price could capture part of the value. It would take a comparison against the model on the same events to find out. [R1] · [R5] · [R6] · [R7]

## What the system pays and what the company earns

**Documented fact.** Redeia is the group holding company. Spain's Electricity Sector Act assigns system operation to REE and names it the sole transmission company, subject to statutory exceptions. The same entity performs distinct functions. As system operator it coordinates the system and issues instructions. As transmission company it develops and maintains grid assets under its regulated duties. Forecasting serves the system operation mandate. [R3] · [R8]

**Company statement.** Over the first nine months of 2026, Redeia reported **€1,139 million** of group investment, including **€1,092 million** in REE's regulated activities. Its 2026–2029 plan projects **€6,500 million** in total investment, including **€6,000 million** in REE's regulated business. The figures cover investment already made and investment planned at different business levels. The disclosures leave development, maintenance and staff costs for RedEOL unspecified, along with how technical responsibilities are shared with its collaborators. [R8] · [R9]

**Announced target.** The same plan outlines around **€40 million** in investment by Elewit, the group’s technology platform, in innovation and digitalisation, with a focus on REE. The planned budget covers a broader portfolio than wind forecasting. [R9]

**Company statement.** In its November 2026 update, REE estimated technical constraint costs of **€4,358 million** for January through November. The same document put its regulated remuneration as system operator for those same eleven months at **€98.77 million**. The first figure is a system cost shaped by adjustment requirements and offers. The second is the operator’s regulated remuneration. The public amounts give no estimate of savings from RedEOL or its return on investment. [R3] · [R10]

## What would distinguish accuracy, savings and reliability

**Documented fact.** ENTSO-E's investigation of the Iberian blackout on 28 April 2025 attributed the incident to interacting factors that included oscillations and shortcomings in voltage and reactive power control. RedEOL went live in August 2026. Forecasting the energy balance and controlling voltage are distinct functions whose outcomes require their own evidence. [R1] · [R11]

**Our scenario · next twelve months.** An evaluation could compare RedEOL's operational forecast in parallel with a forecast using the same weather resource and generation schedule, with a simple rule for low or negative prices. It would measure error against observed generation by horizon and event type, distinguishing commercial reductions, unavailability and technical restrictions. A second test would check whether adjustment decisions and their net costs change under comparable conditions. If forecasting improves while decisions barely change, the evidence would establish an information gain. If the simple rule performs about as well, the model's incremental value would remain in question. [R1] · [R3] · [R4] · [R7] · [R10]

## Elsewhere in the series

- [Grid operation and outcome comparisons at Iberdrola](02_iberdrola.md)
- [From a technical warning to a maintenance decision at Endesa](06_endesa.md)
- [What changes when a model guides an intervention](11_naturgy.md)

[R1]: https://www.ree.es/en/operation/renewable-forecasting "Red Eléctrica, Beyond Weather: Renewable Forecasting"
[R2]: https://www.omie.es/sites/default/files/2026-03/informe-anual-2025_2.pdf#page=16 "OMIE, Informe anual 2025, §1.5"
[R3]: https://www.boe.es/eli/es/l/2013/12/26/24/con/20261121#art30 "BOE, Ley 24/2013, arts. 30, 34 y 36"
[R4]: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-5342 "CNMC, P.O. 3.1 y 3.2, marzo de 2025"
[R5]: https://www.ree.es/sites/default/files/downloadable/ree_2006_v5_0.pdf#page=19 "Red Eléctrica, Informe anual 2006, p. 19"
[R6]: https://cekh.ccreee.org/wp-content/uploads/2022/03/Using-Forecasting-Systems-to-Reduce-Cost-and-Improve-Dispatch-of-Variable-Renewable-Energy.pdf#page=16 "World Bank ESMAP, Using Forecasting Systems, 2019, Box 2.2"
[R7]: https://www.e-cigre.org/publications/detail/d2-11642-2026-renewable-energy-forecasting-with-deep-learning-tools.html "CIGRE, Renewable Energy Forecasting with Deep Learning Tools, 2026"
[R8]: https://www.redeia.com/es/sala-de-prensa/actualidad/nota-de-prensa/2026/10/redeia-acelera-un-193-sus-inversiones-para-reforzar-la-redes-electricas-y-facilitar-la-transicion-energetica "Redeia, resultados 9M2026, 28 de octubre de 2026"
[R9]: https://www.redeia.com/es/conocenos/plan-estrategico "Redeia, Plan Estratégico 2026–2029, 26 de febrero de 2026"
[R10]: https://www.ree.es/sites/default/files/2026-12/NP_Mensual%20SSAA_Noviembre.pdf#page=2 "Red Eléctrica, servicios de ajuste a noviembre de 2026, pp. 1–2"
[R11]: https://www.entsoe.eu/publications/blackout/28-april-2025-iberian-blackout/ "ENTSO-E, informe final del apagón ibérico, resumen, 20 de marzo de 2026"
