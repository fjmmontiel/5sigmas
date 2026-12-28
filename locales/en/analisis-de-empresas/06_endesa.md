---
title: 'Endesa and AI: from anomaly to maintenance diagnosis'
description: "What the Endesa and Comillas studies contribute to maintenance and how to measure their value separately from grid investment."
date: 2026-12-03
date_modified: '2026-12-27'
lang: en
seo_title: "Endesa and AI: from anomaly to maintenance diagnosis"
video_date: 2026-12-21
---

# Endesa and AI: from anomaly to maintenance diagnosis

{{ include_html("snippets/analisis-de-empresas/endesa/laboratorio.html", anim_shell="on") }}

_Documentary cut-off · 21 December 2026._

## A decision between two explanations

Imagine a maintenance team receiving an alert about a piece of generating equipment. The available information admits two explanations. There may be a problem with the equipment or a reading may no longer represent its condition accurately. The distinction matters to the decision of the person responsible and to the cost of the subsequent work. The scene is illustrative. It does not reconstruct a specific Endesa work order or describe how to intervene at a facility.

For an electricity company, the value of an alert depends on what changes after it arrives. If the team already knew about the problem, the alert may confirm an observation without bringing the decision forward. If it supplies new information, we still need to establish whether the review leads to a different action and whether that action improves availability or reduces costs. A signal that looks convincing on a chart may require time to analyse and yield no relevant finding.

Endesa and the Pontifical University of Comillas have documented studies that help examine this gap. A report from the Chair for Applications of AI to Data-Driven Maintenance presents diagnostic cases. A subsequent paper compares the analysis of a pump with its maintenance history. Both sources allow us to study past signals and decisions. The public evidence provides no measure of savings attributable to AI across Endesa’s entire fleet. [Comillas and Endesa, Chair report][chair] · [Bellido-López and others, 2025 paper][paper]

{{ include_html("snippets/analisis-de-empresas/endesa/diagnostico-turbina.html", anim_shell="on") }}

## The platform and the model do different jobs

The history predates the recent studies. According to the report, Endesa and Comillas began a research programme on AI and data-driven maintenance in 2018. The Chair was formalised in late 2022 and began its activities in January 2023. Its remit includes applied research, training and dissemination around the management of generation assets. Comillas records a second phase of the collaboration between 2026 and 2028, funded by Endesa Generación. The continuing agreement establishes a commitment to research. Results from the future phase require their own evidence. [Chair report, printed pp. 7–11][chair] · [Comillas, CE_AIAM_II register entry][renewal]

<figure>
  <img src="/assets/images/endesa/besos.jpg" width="1440" height="810" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Exterior of the Besós V combined-cycle power station">
  <figcaption><strong>Besós V combined-cycle power station.</strong> The exterior view illustrates the type of facility. The available sources do not locate the equipment studied at this plant.<br><small><a href="https://commons.wikimedia.org/wiki/File:Central_T%C3%A9rmica_de_Ciclo_Combinado_Bes%C3%B3s_V_-_01.jpg">Electro07 · Wikimedia Commons</a> · 2016-05-05 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

The report describes GMDigital as a platform for centralising maintenance data and processes. Endesa says the Chair’s developments are integrated into it and that the platform has been adapted to other regions and technologies within the Enel group. The company lists projects involving report analysis, diagnosis and assessment of equipment condition. The reported integration opens up the possibility of reuse. Measuring its operational reach would require data on active modules, covered assets and frequency of use. [Endesa, Chair projects and results][endesa]

A platform can improve management without incorporating a new model. Bringing previously scattered information together can help two teams share an asset’s history or ensure that a review is recorded. The benefit would be measured in search time, record quality or administrative work. A model’s contribution requires a separate comparison. The question is what additional information it produces and what decisions it allows people to review relative to the existing platform and maintenance programme.

The distinction affects cost attribution. The platform requires maintenance, access and support. Models also require data preparation, validation and performance monitoring. Some of the infrastructure can serve other tasks. Assigning the whole cost of digitalisation to a single model would make its return look lower than the return on the incremental change warrants. Ignoring integration and human review would have the opposite effect.

## What retrospective research can tell us

The Chair’s report studies four gas turbines with 21 thermocouples per machine. In figure 29, the authors distinguish indications related to a machine component from an anomalous reading they attribute to a sensor. They describe how the signals evolved over several weeks. The business interest lies in the distinction between the two explanations. An anomalous reading does not automatically mean an asset has failed. [Chair report, §5.1, printed pp. 15 and 35–38][chair]

{{ include_html("snippets/analisis-de-empresas/endesa/estudios.html", anim_shell="on") }}

The sample identifies the group studied. It does not establish that the results represent all Endesa facilities. Nor does it provide an overall false-alarm rate or a number of generation hours recovered. The timeline describes how indications emerged in the case examined. To establish that the method brought a decision forward, it would have to be compared with the point when the usual process detected the problem and with the information available at the time.

The paper by Bellido-López and others, published in 2025, offers a different comparison. The authors examine a feedwater pump at a combined-cycle plant and overlay risk indicators on its maintenance history. They report two failures identified four to five months earlier than by the conventional method. That lead time comes from reconstructing the case. The paper does not demonstrate that a prospective deployment across the fleet would have prevented two outages. [Bellido-López and others, §3.6, figures 18–19, and conclusions][paper]

{{ include_html("snippets/analisis-de-empresas/endesa/avisos.html", anim_shell="on") }}

The difference between reconstruction and live use is crucial. When reviewing a complete history, we know the subsequent events. A prospective assessment must preserve what information existed at the time of the alert, when it was reviewed and what decision was recorded. It must also count cases where the method would have generated an alert without a finding and those where a problem occurred without prior warning. Without that record, the lead time of favourable cases can give an incomplete picture.

The authors acknowledge that extending the methodology to other assets requires expertise and adaptation. A reusable analytical structure may reduce some implementation work. Data comparability and review of conclusions still carry a cost. To assess a fleet-wide extension, it would be useful to know the effort required for each addition and what performance is retained after changes in operating conditions.

## From signal to work order

One signal may open a review without changing the maintenance programme. Another may supply information that changes a decision. To distinguish them, the record should link the alert, the responsible person’s review, the finding and any resulting work order. The documents reviewed describe the involvement of plant staff and specialists in the projects. They publish no single rule identifying who authorises every action arising from a model across the organisation.

Authority matters because an analytical recommendation and an approved order are different things. The responsible person may have information that does not appear in the signal. If a review concludes that the alert adds nothing to the planned work, that outcome should be retained. If the programme changes, the record should distinguish the reason for the change and its subsequent effect.

Imagine forty alerts reviewed over a period. Ten produce a confirmed finding and six of those findings were already covered by the ordinary programme. The proportion of alerts with a finding would be 25%. The four additional findings would represent 10% of reviewed alerts. Neither percentage directly measures failures prevented. That would require establishing what would have happened without the changed decision.

The same logic applies to omissions. If only issued alerts are reviewed, we do not know what share of relevant events was detected. An assessment also needs to identify confirmed events that generated no alert. If several alerts refer to the same case, notifications and events must be counted separately. Otherwise, a tool that repeats signals may appear to cover more than it does.

Lead time also requires a reference. The interval between an alert and an order does not equal the time gained over the usual process. Estimating that gain requires comparable records of when the team would have learnt of the problem through the ordinary route. If that reference cannot be reconstructed reliably, it is preferable to report the observed interval and leave the question of improvement open.

## What an additional decision could be worth

The 2025 paper includes an economic estimate. It uses €180 for a typical preventive action. For corrective actions it presents scenarios of €2,400 and €10,200, with no production loss in those two cases because of available redundancy. The annual projection of corrective costs is between €57,600 and €244,800 under the frequency assumptions used. The text also considers scenarios with production losses and potential savings above €500,000. These are conditional estimates. They do not represent savings recorded by Endesa. [Bellido-López and others, §3.8, table 5 and §4][paper]

The range shows how much the calculation changes when intervention costs change. It also reminds us that preventing an incident does not always prevent a production loss. The availability of other assets and commercial conditions influence the economic consequence. Applying the calculation to another facility would require knowing event frequency, costs actually incurred and the share of the loss that an additional decision could prevent.

An illustrative calculation identifies the decisive variables. Suppose a group of assets is observed for a year. The system generates forty alerts, each requiring half an hour of review at €50 an hour. Initial review costs €1,000. Six additional checks cost €300 each, totalling €1,800. The platform, integration and support add €5,000 allocated to the period. Incremental cost comes to €7,800.

If two additional decisions each prevent a defensible cost of €5,000, the assumed benefit totals €10,000 and the balance is €2,200. If only one changes the outcome, the balance falls to −€2,800. The example uses hypothetical figures and does not estimate Endesa’s return. The threshold depends on the cost of each event being genuinely avoidable and on the additional reviews not replacing work already planned.

{{ include_html("snippets/analisis-de-empresas/endesa/coste.html", anim_shell="on") }}

The balance can also change if some alerts require more review time. An extra hour for every ten alerts would add €200 to costs at the assumed hourly rate. Better available information could reduce that workload, but this would need to be observed. If the programme requires updated baselines and training for new users, those costs should appear in the assessment. The economic comparison is most useful when it explains which assumption turns a positive balance negative.

## The grid has a separate investment history

Electricity distribution provides a second context for digitalisation. Endesa dates the installation of more than three million remotely managed meters to 2013 and reported eleven million installed in 2017. Spanish rules had established a replacement programme for supplies with contracted power of up to 15 kW. In its 2022 review, the company put replacement of the type 5 fleet with active contracts in the stated scope at 99.7%, with 12.02 million active customers using smart meters. The percentage refers to that specific group. It does not measure AI model coverage. [Endesa, history][history] · [2017 milestone][meters] · [Digitalisation review][digital] · [Order ITC/3860/2007][order]

In 2022, e-distribución presented the results of PASTORA in Málaga. The consortium tested solutions combining new measurement equipment, communications and AI analysis. The initiative built on the MONICA project. Endesa’s announcement describes tests and reliability objectives. It publishes no reduction in interruptions attributable to the model relative to the same infrastructure without that analysis. Grid modernisation has effects that can arise from instrumentation and remote management capability.

A comparison of service quality must therefore separate physical and digital changes. A reduction in losses or interruptions may coincide with renewals, changes in demand or different weather conditions. Studying an AI contribution would require comparing similar areas or periods, with the same level of instrumentation and measurement criteria. Interruption duration and frequency have their own denominators, distinct from the accuracy of a classifier. [Endesa, PASTORA, 5 April 2022][pastora]

The related-party disclosures provide another piece of economic context. In May 2025 Endesa reported a modification to the Grid Blue Sky licence between e-distribución and Enel Grids, and a meter supply agreement with Gridspertise. The latter has a base amount of €37.96 million and a maximum of €70.4 million including options and tolerance. The base period is three years from January 2026, with two possible annual extensions. These are equipment procurement terms. They do not quantify expenditure on the Chair’s models. [Endesa, related-party transactions filed with the CNMV, sections I and IV][related]

## What the accounts explain

In February 2026 Endesa presented an investment plan of €10.6 billion for 2026–2028. Of that, €5.5 billion was earmarked for distribution. The company made spending above the previous cap conditional on regulatory authorisation and recognition of the investment. Royal Decree 640/2026 regulates grid investment plans and their approval process. CNMC Circular 8/2025 establishes the methodology for distribution remuneration. The planned amount, actual investment and recognised remuneration are different measures. [Endesa, 2026–2028 plan][plan] · [Royal Decree 640/2026][rd] · [Circular 8/2025][circular]

{{ include_html("snippets/analisis-de-empresas/endesa/red.html", anim_shell="on") }}

In the first nine months of 2026, Endesa reported gross investment of €1,622 million, up 19.4% year on year. Networks received around €900 million, up 42%. The distribution business recorded EBITDA of €1,747 million, up 24.8%, and gross margin of €2,196 million, up 20.2%. The company attributed margin growth to the new regulatory framework in force since January and adjustments relating to previous years. [Endesa, 9M26 results][results]

{{ include_html("snippets/analisis-de-empresas/endesa/capital-publicado.html", anim_shell="on") }}

Energy distributed rose from 109 to 114 TWh and network losses fell from 9.5% to 9%. These are distribution business indicators. The announcement does not assign those changes to an AI model. Group EBITDA reached €4,577 million, up 8.4%. Regulated businesses contributed around half, against approximately 40% a year earlier. The movement reflects different activities and regulatory effects. It provides no estimate of the return on maintenance research.

For the financial reader, the distinction prevents the returns on physical investment or changes in remuneration being attributed to software. A maintenance improvement could reduce a cost or an outage. Its effect on results depends on the activity, commercial conditions and, where applicable, the regulatory framework. The analysis needs to identify the economic flow that changes and avoid counting the same improvement twice.

## A test that could disprove the hypothesis

A useful assessment would begin by defining a fleet and a period. It would compare the current programme with that same programme accompanied by the model’s signals. Assets and observation conditions should be comparable. The review would retain human responsibilities and existing safety criteria. The aim would be to observe useful additional decisions and their consequences, while preserving the operator’s obligations.

The record would include exposure hours, reviewed alerts, confirmed findings, omissions, review time and changed orders. Lead time would be measured against usual detection where a reliable reference exists. Hours of unplanned unavailability and costs actually incurred would also be observed. An assessment should state the number of assets and events so readers can judge the uncertainty of the rates.

The comparison would need to separate the effects of new measurements, staffing changes and management improvements. If these changes arrive alongside the model, a before-and-after comparison cannot identify how much each contributed. Where feasible, the improved programme without the model would provide an additional reference. Results should be checked in periods subsequent to those used to tune the analysis.

The economic hypothesis would weaken if additional reviews consumed more resources than they saved or if the relevant decisions were already being made in time by the usual method. It would gain support if the model produced additional timely, verifiable findings sufficient to cover integration, support and human work. A small sample could leave the conclusion open even with favourable results.

Endesa’s documentation establishes a history of research, a management platform and retrospective cases with specific findings. It also makes investment and remuneration in the network business visible. The link between alerts, decisions and costs for a defined fleet remains to be measured. That is the evidence needed to move from the promise of better-informed maintenance to an attributable economic estimate.

## The fault the crew was already going to find

PASTORA should be assessed against the network’s actual inspection and maintenance work, not against an operation with no controls. Endesa reports more than 320,000 kilometres of lines serving 12.8 million customers. Its response already combines inspections, preventive maintenance, medium-voltage automation, remote control and reinforcement of critical components, according to the [official network plan description](https://www.endesa.com/es/prensa/sala-de-prensa/noticias/eficiencia-energetica/medioambiente/105-millones-euros-control-forestal-mantenimiento-inspeccion-red-verano). That context matters because an algorithmic alert adds value only when it changes a decision in time that the normal process would have made later or missed.

A comparison could follow assets and line sections with similar risk. For each alert, the record should include a confirming inspection, the defect found, the intervention required, time to action and the duration or reach of any outage avoided. It must also count alerts with no defect and failures the model did not flag. Looking only at published hits would bias the denominator and hide the cost of extra site visits.

A rule based on vegetation, weather or history may be enough when the signal is clear and cheap to apply. PASTORA would have an advantage if it prioritises work across hundreds of thousands of kilometres and increases useful findings per crew-hour while preserving safety and coverage. The announced €105 million for forest control, maintenance and inspection shows the scale of the operation, but it is neither a budget attributable to the model nor an AI return. Until its incremental effect over current practice is measured, the project supports network digitalisation but does not by itself prove profitable predictive maintenance.

The comparison should also distinguish an outage avoided from work brought forward. If an asset was already due for inspection that week, an earlier alert may improve coordination without preventing a failure. Savings arise only when the change against the normal plan reduces a consequence or net cost.

## Which PASTORA alert warrants a work order?

Endesa’s [PASTORA announcement](https://www.endesa.com/es/prensa/sala-de-prensa/noticias/transicion-energetica/digitalizacion/endesa-avanza-control-red-distribucion-con-inteligencia-artificial) describes sensors, AI and data analysis deployed on Málaga’s distribution grid. That evidence does not measure maintenance models at power plants. To assess the step from alert to value, records should separate alerts that prompt review from those that lead to an additional action that later avoids a verifiable cost.

{{ include_html("snippets/analisis-de-empresas/endesa/umbral-operativo.html", anim_shell="on") }}

The record starts with the asset and the time when the signal became available. The person responsible logs which data they reviewed, what other information they checked and whether they changed an inspection or work order. The confirmed finding, time spent and equipment outcome are then linked. If the asset was already scheduled for the same intervention, the alert may have brought the decision forward, but the whole intervention cannot be counted as new savings. The comparison needs the ordinary maintenance programme as its reference and must retain cases with no finding and events that produced no alert.

The chart shows a hypothetical teaching calculation per additional confirmed decision. In each state it compares the incremental cost of review and intervention with the cost reasonably avoided. Both values are in euros per case. The balance is positive only when the second exceeds the first. These amounts are assumptions, not Endesa results. A fleet with different equipment types would need separate estimates by asset class and a defined observation period.

The cost of being wrong runs in both directions. Treating a false alert as a fault can consume an inspection and displace higher-priority work. Ignoring a useful signal can miss an intervention window. Measuring the first requires reviewed alerts and false findings per period. Measuring the second requires checking all confirmed events, including those with no alert. Counting only favourable alerts would overstate performance.

The thesis would gain support if a prospective comparison found more timely actions than the ordinary programme, without a disproportionate increase in review work. It would weaken if the changes were already covered, full costs exceeded avoidable harm, or missed events clustered among the highest-risk assets. Until that denominator and comparator exist, PASTORA demonstrates a distribution-grid digitisation case, not a return from predictive maintenance in generation.

## Also in the collection

- [When an alert warrants an inspection](11_naturgy.md)
- [How to compare a model’s warning with a simple rule](21_acciona.md)
- [What an alert adds to an established maintenance programme](29_enagas.md)

[chair]: https://files.griddo.comillas.edu/memoria-catedra-aplicaciones-de-la-ia-al-mantenimiento-basado-en-datos-2023-2025.pdf#page=37
[paper]: https://repositorio.comillas.edu/bitstreams/9a7ff745-5b6c-40e9-914c-fbfa88a7526a/download#page=11
[renewal]: https://intranet.iit.comillas.edu/apps/memoria_visualizacion/visualiza_memoria.php.en?id=0&lan=es&mp=1
[endesa]: https://www.endesa.com/es/proyectos/todos-los-proyectos/social/talento/catedra-aplicaciones-ia-mantenimiento-basado-en-datos
[history]: https://www.endesa.com/es/sobre-endesa/quienes-somos/nuestra-historia
[meters]: https://www.endesa.com/es/prensa/sala-de-prensa/noticias/transicion-energetica/redes-inteligentes/endesa-alcanza-once-millones-contadores-inteligentes-instalados
[digital]: https://www.endesa.com/es/nuestro-compromiso/transicion-energetica/digitalizacion/digitalizacion-distribucion
[order]: https://www.boe.es/buscar/doc.php?id=BOE-A-2007-22458
[pastora]: https://www.endesa.com/es/prensa/sala-de-prensa/noticias/transicion-energetica/digitalizacion/endesa-avanza-control-red-distribucion-con-inteligencia-artificial
[related]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7B47a68403-e7f3-41ba-b390-9f59e88d9b8e%7D#page=1
[plan]: https://www.endesa.com/es/prensa/sala-de-prensa/noticias/informacion-economica/resultados-2025-plan-estrategico-2026-2028
[rd]: https://www.boe.es/eli/es/rd/2026/07/29/640
[circular]: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-27018
[results]: https://www.endesa.com/es/prensa/sala-de-prensa/noticias/informacion-economica/resultado-primeros-nueve-meses-2026
