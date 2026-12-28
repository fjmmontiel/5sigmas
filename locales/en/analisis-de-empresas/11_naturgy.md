---
title: "Naturgy and the AI that guides inspections"
description: "How UFD uses network measurements to guide inspections and what evidence can establish their economic impact."
date: 2026-12-03
date_modified: '2026-12-27'
lang: en
seo_title: "Naturgy and the AI that guides inspections"
video_date: 2026-12-21
---

# Naturgy and the AI that guides inspections

{{ include_html("snippets/analisis-de-empresas/naturgy/laboratorio.html", anim_shell="on") }}

_Documentary cut-off · 21 December 2026._

## The visit worth making

Imagine a distribution manager who has time to organise only a limited number of visits during the week. Some network signals suggest possible differences between energy consumed and energy recorded. A visit may clarify a discrepancy or end without a relevant finding. The manager must decide which cases to review first and how much work to devote to checking the available information. This scene is illustrative. It does not reproduce a particular UFD inspection.

Good selection may save journeys and help resolve an irregularity sooner. It may also leave cases unreviewed if the system concentrates attention on patterns that are easier to recognise. Both outcomes matter when assessing an artificial intelligence tool. The number of alerts it produces says little about which visits are worth making or the cost of cases left out.

UFD, Naturgy’s electricity distributor, and E.DSO describe how UFD and Ariadna Grid flag possible fraud. The case reports 95% accuracy without enough detail to reproduce the calculation. For the person scheduling visits, the question is how many more cases the team confirms and at what cost. [UFD and E.DSO, 2025 case][edso]

{{ include_html("snippets/analisis-de-empresas/naturgy/inspeccion-dirigida.html", anim_shell="on") }}

## Information arrives before the visit

UFD’s case describes combining aggregate network measurements with smart meter readings. The system estimates differences between energy consumed and recorded and generates alerts to guide inspections. The estimate helps prioritise the team’s attention. Field verification remains a separate stage from the calculation. The document does not publish the complete journey of each alert through to case resolution. [UFD and E.DSO, pp. 1–2][edso]

<figure>
  <img src="/assets/images/naturgy/verin.jpg" width="1440" height="1080" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Transformer building bearing the Fenosa name in Verín">
  <figcaption><strong>Verín, Ourense.</strong> The photograph illustrates the distribution network. It does not establish that the project installed sensors at this site.<br><small><a href="https://commons.wikimedia.org/wiki/File:Transformador_de_Fenosa_en_Ver%C3%ADn.jpg">Estevoaei · Wikimedia Commons</a> · 2021-04-08 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

The distinction has an immediate economic consequence. An alert may be correct and arrive too late to change a visit already planned. It may confirm a suspicion the team knew about through another channel. It may also provide a useful indication that changes the order of work. Estimating the system’s additional effect requires distinguishing these possibilities and recording which decision changed.

{{ include_html("snippets/analisis-de-empresas/naturgy/red.html", anim_shell="on") }}

UFD reports more than three million monitored meters and tens of targeted inspections each week. On the first page of the case, network sensor coverage is expressed differently. The sensors cover 50% of the network and allow monitoring of electricity for 75% of UFD’s customers. These are different measures of coverage. They do not indicate how many meters generated an alert or how many visits ended in a confirmed finding. [UFD and E.DSO, pp. 1 and 3][edso]

Coverage shapes the comparison. Observed customers may be concentrated in areas where data are easier to connect or where the distributor has more experience of intervention. If performance varies between areas, the average for selected cases may be unrepresentative of the whole network. Extending the solution requires the number of eligible points, those actually observed and those for which the information was usable.

## The unresolved meaning of 95%

The final page of the case attributes 95% accuracy to the system and mentions tens of targeted inspections each week. The publication identifies neither the sample, period nor formula used. It also provides no table separating confirmed alerts, dismissed alerts and cases the system did not flag. Without those data, the reader cannot tell what share of existing fraud was detected or how likely an alert is to lead to a finding. [UFD and E.DSO, p. 3][edso]

These are two questions with different denominators. Measuring alert precision requires knowing how many reviewed alerts were correct. Measuring sensitivity requires an estimate of all actual cases, including those that generated no alert. If only flagged points are visited, the first measure may be observable. The second remains open without a representative sample of unflagged points.

Consider two systems reporting the same success rate among the visits they select. One might identify a small fraction of existing cases and the other a much larger fraction. The difference would affect the economic value recovered and the work remaining. The cost of each visit matters too. Selection that concentrates on complex cases may yield a high confirmation rate while requiring more time per case.

{{ include_html("snippets/analisis-de-empresas/naturgy/avisos.html", anim_shell="on") }}

The corporate balance for 2025 shows the scale of UFD’s anti-fraud work. The company reported more than 46,800 actions, around 13,300 cases opened and 149 GWh of energy recovered, 12% more than the previous year. These are results for the whole anti-fraud programme. The release does not attribute each action, case or GWh to Ariadna Grid. An opened case requires follow-up and does not by itself constitute a confirmed model detection. [Naturgy, 2025 anti-fraud balance][fraud]

Dividing cases by actions would produce a relationship between two general counts. It would establish neither the 95% nor sensitivity. It would also be insufficient to value recovered energy as cash for UFD. That would require the regularisation criteria, amounts actually collected and the economic treatment of losses under the applicable framework.

## From a meter discrepancy to a field inspection

UFD and E.DSO describe a specific signal before an inspection is sent. The system estimates energy consumed at each meter using feeder-sensor data and individual readings. It divides that estimate by registered energy. A ratio above one triggers a possible-shunt alert. [The technical case explains the ratio and alert threshold on page 2](https://www.edsoforsmartgrids.eu/content/uploads/2025/06/17.-e.dso-success-cases_ufd_fraud_detection-v1.0.pdf).

{{ include_html("snippets/analisis-de-empresas/naturgy/umbral-operativo.html", anim_shell="on") }}

The rule can guide a visit, but it cannot confirm tampering by itself. The chart uses an illustrative hourly period and meter. With four kilowatt-hours registered, an estimate of four gives a ratio of 1. If the network estimate is 4.4, the ratio becomes 1.1 and triggers the alert described in the case. An estimate of six gives 1.5. These values demonstrate the calculation and are not UFD readings.

The measure depends on two comparable quantities covering the same interval. If a feeder sensor aggregates more than 150 supplies, topology changes, technical losses or incomplete readings may affect how consumption is estimated for individual meters. The case says the algorithm calculates individual ratios from this integration. The publication gives no false-alert rates by installation type and does not explain how missing data are handled.

The next step remains physical. A visit may confirm a shunt, dismiss the alert or find another meter issue. Evaluating the selection requires linking each alert to its inspection and resolution, including estimated unregistered energy and the amount eventually regularised. Costs include travel, review and follow-up. A more sensitive threshold could raise alerts and field workload without increasing confirmed fraud.

The reported 95% cannot replace that record. Without the cases included in the calculation and its denominator, it cannot be translated into the probability of fraud after an alert or the share of fraud cases found. An audit should review a sample of alerts and a sample of unflagged meters from the same period under a common protocol. An expansion decision would depend on confirmations per visit, missed cases, regularised energy and total cost per result. A high ratio is a reason to prioritise a check, not to close the case.

## What does an additional finding cost?

An illustrative calculation shows why the decision can change when review costs are included. Suppose the usual method confirms 20 findings after 100 visits costing €100 each. Total field cost would be €10,000 and cost per finding €500. The example uses assumed figures. It does not represent a UFD measurement.

Assisted selection might require 80 visits costing €8,000. If 24 findings were confirmed and reviewing alerts and maintaining the model cost another €3,000, the cost per finding would be around €458. The unit saving would be modest, although findings would increase. If review confirmed only 18, the same €11,000 expenditure would raise cost per finding to around €611. The change in result comes from confirmations, not the number of alerts issued.

The comparison needs a common horizon. A visit may produce a finding that takes months to resolve. Comparing a period of mature cases with one of recently opened cases can mislead on unit cost. Visit cohorts should be followed through to resolution and pending cases reported. Staff, travel, review, data and support costs should be recorded on the same basis for both methods.

Another outcome is possible. The system may reduce cost per finding while leaving more high-value cases unidentified. A manager assessing unit cost alone might choose an option that reduces total recovered value. Energy associated with confirmed findings, actual resolution and estimated omissions also matter. Results should be expressed against the full eligible population over a defined period.

{{ include_html("snippets/analisis-de-empresas/naturgy/coste.html", anim_shell="on") }}

The benefit to the electricity system and the company’s result may differ. Reducing losses or regularising consumption has consequences for customers, the distributor and the system. Business valuation requires identifying who bears each cost and how the outcome is recognised. A quantity of recovered energy does not automatically produce an equivalent margin for shareholders. Prices, settlement rules and attributable cash flows are needed to calculate it.

## Photographing the network and closing a work order

Naturgy has described another line of work in network inspection. In 2021 it announced an agreement with eSmart Systems to use Grid Vision in the DALI project. The company expected to process around 2.5 million images of overhead lines and progressively adapt the models to UFD’s characteristics. The announced figure measures the planned image scope. The release does not say how many were ultimately reviewed, how many defects were confirmed or how many work orders changed. [Naturgy, eSmart Systems agreement, September 2021][grid]

The 2025 annual report presents MARVIN-24, a Fuvex project to increase aerial inspection productivity. Naturgy puts the distance inspected with UFD since 2022 at more than 20,000 km and describes productivity of 30 to 40 km a day. For the new aircraft it sets out ambitions of up to 200 km a day and operating cost reductions of up to 50%. The planned validation pilots cover 800 km of electricity lines and 200 km of gas pipelines. The productivity and cost reduction figures are project targets. [Naturgy, 2025 report, pp. 299 and 656][annual]

{{ include_html("snippets/analisis-de-empresas/naturgy/imagenes.html", anim_shell="on") }}

Distance travelled helps assess capture coverage. Image analysis has another denominator. One area may produce many images and a finding may require several to be reviewed. Connecting the activities would require knowing which kilometres yielded usable material, which images were analysed and which findings were confirmed. The sources reviewed do not link the 20,000 km to a specific volume processed by Grid Vision.

Higher aerial productivity may be valuable even if subsequent interpretation remains costly. If material increases faster than review capacity, a backlog will build. If confirmed findings do not lead to maintenance decisions, the effect on costs and service continuity may take time to emerge. A full evaluation would follow findings from identification to work order closure, with the person responsible for validating each decision.

## Sagunto and the limits of assistance

Thermal generation offers a different case. In December 2025 Naturgy reported that its Sagunto control centre monitored and operated its 17 combined-cycle plants in Spain in real time. The centre coordinates a fleet whose number of starts has increased. The 2025 results presentation puts starts at around 3,500, against 700 in 2019. This measures activity across the fleet. [Naturgy, Sagunto centre][sagunto] · [FY25 results, p. 29][fy25]

The annual report distinguishes the deployment of Azure Machine Learning for developing predictive models for critical assets from pilot projects to assist control centre operators. The latter focus on monitoring checklists and natural-language queries. The company aims to anticipate failures and improve maintenance. The document does not publish the number of assisted starts, accepted recommendations or incidents avoided. Nor does it establish that a model has authority to authorise a start. [Naturgy, 2025 report, pp. 299 and 659][annual]

The volume of starts may justify examining how operators’ time is spent. Measuring the contribution of assistance would require distinguishing eligible starts, those in which the tool was used and decisions a person confirmed or changed. Consulting a checklist may save time but also require additional review. Its effect should be compared with usual work and operational outcomes, retaining existing responsibilities.

The thermal business also experienced economic changes unrelated to AI. The 2025 information notes higher demand for balancing services and a positive exceptional EBITDA effect of €146 million from recovery of the hydrocarbon tax. These factors affect the interpretation of business profitability. The number of starts cannot allocate a share of EBITDA to the assistance project. [Naturgy, FY25 report, p. 15][fyreport]

## Network quality has several causes

TIEPI measures equivalent interruption time for installed medium-voltage power. The regulation weights interruptions of more than three minutes by affected power and normalises the result by reference power. The index summarises exposure across a set of facilities. A value of 32 minutes does not mean every customer experienced exactly 32 minutes of interruption. [Royal Decree 1955/2000, Article 100][tiepi]

Naturgy’s annual report records TIEPI of 32.0 minutes in 2025 against 32.6 in 2024 for Electricity Spain. A corporate release on investment reports 31.9 minutes for 2025. The 0.1-minute difference between publications remains unreconciled. When studying a series, the definition and source of each figure should be retained. Neither figure identifies the effect of a particular model. [Naturgy, 2025 report, p. 256][annual] · [Naturgy, 2025 network investment][investment]

In Galicia, UFD reported 43.8 minutes in 2025, 13% less than five years earlier. The company also documented the undergrounding of 3.9 km of the Mourente–Pontesampaio line, with investment above €5 million. The section entered service in November 2025 and subsequent work finished in June 2026. The intervention changes the line’s physical exposure to storms. The regional indicator does not separate its effect from other works or changes in management. [UFD, Mourente–Pontesampaio, June 2026][galicia]

The business assessment must distinguish a better-observed network from a physically reinforced one. Both may improve continuity and both consume resources. If an algorithm is evaluated during a period of new physical investment, a simple before-and-after comparison may attribute infrastructure gains to it. Recording works, weather and asset age helps construct a more comparable reference.

## The scope of the accounts

In the first nine months of 2026 Naturgy reported EBITDA of €4,380 million and net profit of €1,758 million. Investment was around €1,300 million, mainly in networks and renewables. The financial report puts capex at €1,280 million and distinguishes growth from maintenance. These are group amounts. They do not constitute an AI budget or establish the cost of a targeted inspection. [Naturgy, 9M26 results][results] · [Financial report filed with CNMV, capex definition][cnmv]

Electricity Spain recorded EBITDA of €733 million in the period against €565 million a year earlier. Naturgy attributes the change to a larger remunerated asset base, the new 2026–2031 regulatory framework and non-recurring retrospective adjustments of €126 million. The financial remuneration rate rose by 100 basis points to 6.58%. Growth in the result thus has explicit financial and regulatory explanations. The accounts do not isolate savings from assisted inspections. [Naturgy, 9M26 report, p. 11][cnmv]

The growth investment table assigns €85 million to Electricity Spain against €92 million in the comparable period. This figure excludes other investment categories. In April 2026 UFD announced at least €1,218 million through 2029 to reinforce and digitalise the Spanish network. The plan covers various activities and depends on the regulatory framework. Combining it with nine-month capex would compare a multi-year commitment with expenditure of a different scope. [9M26 report, investments][cnmv] · [Naturgy, UFD 2026–2029 plan][plan]

{{ include_html("snippets/analisis-de-empresas/naturgy/capital-publicado.html", anim_shell="on") }}

The 2025–2027 plan had envisaged €6,400 million of group investment, of which €3,300 million was for distribution networks. It is an earlier forecast with a different scope from the Spanish UFD plan. No publication breaks down licences, capture, human review and model maintenance. Valuing each project requires its own account, distinguishing initial investment from recurring expenditure. [Naturgy, 2024 report, investment plan, p. 131][plan24]

## A call, a field inspection and a combined-cycle plant

UFD’s fraud case should be read as one part of Naturgy’s digital operations, not as sufficient evidence that every form of automation already saves money. In its 2025 responsibility statement, the Networks section describes a generative-AI contact platform for electricity and gas distribution. Its aims include moving from reactive to proactive service, automating call-quality audits and automating inbound contacts. A later paragraph calls AI assistance for combined-cycle control-room operators a project. The [2025 corporate statement](https://stproportalcorporativo.blob.core.windows.net/uploads/2026/02/ANEXO-IPP-Naturgy-INDI-y-CONSO-2025.pdf#page=142) therefore distinguishes an implemented capability from work still under development.

That distinction helps set priorities. For fraud, the central measure should be confirmed detection through inspection, including false positives and visit costs. In customer service, the relevant outcomes include first-contact resolution, waiting time, repeat contacts and escalation to a person. In generation, an assisted checklist matters only if it improves safety, consistency or response time during frequent plant starts. These denominators cannot be combined.

The alternative to automating every step is to keep human intervention where uncertainty or operational risk is high and use assistance for repetitive work. The next decision should require a baseline by process, period and population, plus clear rules for overriding recommendations. The document shows several applications at different stages, but it does not quantify a combined return or prove that AI in service, fraud and generation shares the same results. Keeping cases separate avoids assigning a pilot the benefits of a platform that is already operating.

Each case should record the system version, the responsible team and manual exceptions. Without that trace, an observed improvement may come from process or staffing changes rather than the model. The same care applies to language bias and calls that require personalised explanation.

A stable reference cohort and a record of excluded calls are also needed so that a changing case mix does not look like an improvement.

## The test that would decide an expansion

An inspection evaluation would begin by setting comparable areas and periods. Where feasible, usual selection could be compared with assisted selection assigned to similar groups. Existing obligations and review criteria would need to remain in place. The comparison would record planned and completed visits, confirmed findings, resolved cases, associated energy and full costs. It should also review a sample of unflagged cases to estimate omissions.

The analysis would need to adjust for asset type, area and changes in inspection intensity. If more resources are assigned to an area after activation, an increase in findings may come from the additional work. If the case mix changes, cost per visit may vary even if model performance is stable. Publishing denominators and uncertainty would help distinguish these explanations.

The favourable hypothesis would lose strength if assisted visits produced no additional useful findings or review costs consumed the field saving. It would also weaken if significant omissions emerged among unflagged cases. It would gain support if the improvement persisted in later periods, covered full costs and maintained acceptable coverage. A small sample or incomplete follow-up could leave the conclusion open.

For aerial inspection, the test would follow kilometres captured, usable images, confirmed findings and closed work orders. For Sagunto, it would follow eligible and assisted starts, review time and decisions confirmed by the operator. The three cases concern different decisions. A favourable result in one helps guide new questions, while its costs and benefits need to be measured separately.

Naturgy has FactorIA and Digital Academy as adoption and training structures described in the 2025 report. Their existence may help teams share capabilities and evaluation criteria. Public evidence provides no return account by model. The next investment decision should rest on results linking information, decisions and cost, with a reference that establishes what would have happened under the usual method. [Naturgy, FactorIA and Digital Academy, p. 658][annual]

## Also in the collection

- [How to assess an alert against usual management](06_endesa.md)
- [Forecasting and the cost of an energy decision](21_acciona.md)
- [What an alert adds to existing maintenance](29_enagas.md)

[edso]: https://www.edsoforsmartgrids.eu/content/uploads/2025/06/17.-e.dso-success-cases_ufd_fraud_detection-v1.0.pdf
[fraud]: https://www.naturgy.com/notas-de-prensa/naturgy-incrementa-en-un-12-la-energia-recuperada-gracias-a-su-plan-contra-el-fraude-electrico/
[grid]: https://www.naturgy.com/notas-de-prensa/naturgy-se-alia-con-esmart-systems-para-digitalizar-la-inspeccion-de-sus-lineas-electricas-con-inteligencia-artificial/
[annual]: https://www.naturgy.com/files/Naturgy_CCAA_Conso_2025_ES.pdf
[sagunto]: https://www.naturgy.com/notas-de-prensa/naturgy-centraliza-la-operacion-de-todos-sus-ciclos-combinados-en-espana-en-un-centro-de-control-remoto-ccr-pionero-a-nivel-mundial/
[fy25]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7B3c56a5f7-c5cd-49ae-8354-e33e652e375c%7D#page=29
[fyreport]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7Be8855c9d-c773-49d9-b0a9-cbefd9a1d74d%7D#page=15
[tiepi]: https://www.boe.es/buscar/act.php?id=BOE-A-2000-24019#a100
[investment]: https://www.naturgy.com/notas-de-prensa/naturgy-invirtio-mas-de-400-millones-de-euros-en-2025-en-el-refuerzo-y-digitalizacion-de-sus-redes-electricas-en-espana/
[galicia]: https://www.naturgy.com/notas-de-prensa/ufd-culmina-el-soterramiento-de-la-linea-de-alta-tension-mourente-pontesampaio-en-pontevedra-tras-una-inversion-superior-a-5-millones-de-euros/
[results]: https://www.naturgy.com/notas-de-prensa/naturgy-mejora-su-beneficio-neto-un-5-en-los-nueve-primeros-meses-de-2026/
[cnmv]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7B48d229f3-9f92-4568-abda-511aa583a645%7D
[plan]: https://www.naturgy.com/notas-de-prensa/naturgy-invertira-un-minimo-de-1-200-millones-de-euros-en-su-red-electrica-en-espana-hasta-2029/
[plan24]: https://www.naturgy.com/app/uploads/2025/02/CCAA-Individuales-y-Consolidadas-NATURGY-2024.pdf#page=131
