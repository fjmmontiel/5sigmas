---
title: "Enagás: what does an alert add to an established maintenance programme?"
description: "How to assess Enagás’s maintenance alerts, distinguish their results from historical studies and measure their economic value."
date: 2026-12-03
date_modified: 2026-12-26
lang: en
seo_title: "Enagás: what does an alert add to an established maintenance programme?"
video_date: 2026-12-21
video_takeaways:
  - "Each pump has its own operating pattern."
  - "A deviation needs technical interpretation."
  - "To measure the value of a warning, check which decision changed."
---

# Enagás: what does an alert add to an established maintenance programme?

{{ include_html("snippets/analisis-de-empresas/enagas/laboratorio.html", anim_shell="on") }}

_Documentary cut-off · 21 December 2026._

## A signal reaches the technician

Imagine a morning when the maintenance team receives an alert about a pump. A reading differs from its usual behaviour. The work programme already includes inspections, and staff have information about the equipment’s condition. They must now decide whether the signal warrants an additional review, whether to keep observing or whether there is a known explanation. This scene is illustrative. The public sources do not make it possible to reconstruct a specific decision taken in response to an Enagás alert.

The gap between a signal and a decision is the starting point for assessing the project. A deviation may be relevant, reflect a routine change in operation or disappear without leaving a finding. A breakdown is a different outcome. Counting every deviation as a breakdown prevented would make any system that issued frequent alerts look extraordinarily effective. Counting only observed breakdowns could overlook the work that helps anticipate them. Each alert needs to be followed through to establish what it contributed to maintenance.

Enagás documents a collaboration with Keepler and AWS to detect abnormal behaviour in liquefied natural gas tank pumps. Keepler describes models that learn individual patterns from unlabelled data and flag deviations for technicians to assess. The company presents the initiative as support for maintenance. The publications reviewed do not say how many pumps the system covers today, how many alerts have been confirmed or how far in advance each warning arrived. They also provide no list of inspections that changed. [Enagás, examples of data analytics][E1] · [Keepler, anomaly detection case study][E2]

{{ include_html("snippets/analisis-de-empresas/enagas/alerta-y-revision.html", anim_shell="on") }}

## Maintenance already had a history

The baseline matters because Enagás had been working on condition-based maintenance for years. In 2013, Conde and Lana described improvements in instrumentation and the assessment of cryogenic pump condition. Their paper reports an initial extension of the average maintenance interval by 100% over the manufacturer’s recommendation. That recommendation was the reference point. The historical result does not measure the effect of the machine learning system presented years later. [Conde and Lana, technical paper, pp. 1 and 5][E3]

<figure>
  <img src="/assets/images/enagas/barcelona.jpg" width="1440" height="1080" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Enagás storage tanks seen from the Port of Barcelona">
  <figcaption><strong>Port of Barcelona.</strong> The exterior view shows the scale of the tanks. It does not identify the pumps in the Huelva study or establish that the model runs in Barcelona.<br><small><a href="https://commons.wikimedia.org/wiki/File:2016_Port_de_Barcelona_-_45.jpg">Jordiferrer · Wikimedia Commons</a> · 2016-05-12 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

A simple scale helps explain the figure. If a hypothetical recommendation were ten units of time, a 100% extension would take the interval to twenty. The example explains the percentage and does not represent an Enagás schedule. Converting an extension into euros would require the cost of each review, the share of the work that remains necessary and whether incidents or availability change. A longer interval alone answers none of those questions.

The comparison also changes when the current programme incorporates instruments and accumulated experience. Better signal quality can help the team even without a learned model. The model’s additional contribution depends on which signals it recognises earlier, which it misses and how many reviews it adds. Comparing it with an old manufacturer’s recommendation risks attributing years of prior improvements to machine learning.

The 2013 paper establishes that history. It cannot establish a common performance level across all facilities or show the effect on current costs. The more useful business question is how much a decision improves relative to the programme that would have remained in place without the new alert. That programme may include staff observations, scheduled reviews and existing monitoring tools.

## Three projects with different scopes

The timeline helps interpret the later publications. In February 2023, Enagás technicians described a proof of concept involving three pumps in Huelva in the journal of the Spanish Maintenance Association. The work included reviewing results with experts. The three units define the scope described for the trial. They do not measure current commercial coverage. The publication also does not establish that its model is identical to Keepler’s. [Serra and Liñán, proof of concept in AEM][E10]

That same month, Enagás presented its collaboration with Keepler and AWS. The supplier’s case study explains the move towards a predictive system and the use of individual models to detect anomalies. It describes the benefits as opportunities to save resources and prevent interference. It publishes no series of alerts with dates, outcomes and costs from which to calculate observed savings. The absence of such a series in the sources reviewed limits public assessment. It does not show that the company lacks internal records. [Enagás, Good New Energy][E1] · [Keepler, project benefits][E2]

In 2024, authors from Enagás and the University of Seville presented a retrospective study of six years of historical data from four secondary pumps at a regasification terminal. The abstract covers anomaly detection, failure classification and a proposed response plan. The period allows earlier records to be studied. The number of units defines the sample. Neither figure establishes how many units use a system in operation today. The abstract also does not establish that it is the same solution described by Keepler. [Liñán García and others, CONGREGA 2024, printed p. 105][E4]

{{ include_html("snippets/analisis-de-empresas/enagas/historia.html", anim_shell="on") }}

There is therefore a historical maintenance experience, a proof of concept, a documented commercial collaboration and a later retrospective study. Their results cannot be added together. The pumps in one trial may or may not overlap with those in another study, and the publications provide no verifiable mapping. Nor do six years of historical records amount to six years of operation for a deployed model. Establishing continuity would require versions, service-entry dates and an inventory of the scope of each initiative.

## What counts as a useful alert

An economic assessment needs a stable unit of measurement. The first record would capture the alert received, its date and enough context for the team to review it. The second would record the human decision and its rationale. The third would capture any finding and whether the review would have taken place anyway under the ordinary programme. This sequence distinguishes a new signal from one that repeats information staff already had.

Suppose twenty alerts arrive during a period. Eight lead to an additional review and three end in a confirmed finding under an agreed definition. Of all alerts, 15% lead to a finding, as do 37.5% of the additional reviews. The percentages have different denominators. We still do not know whether the three findings would have emerged during a scheduled review. Presenting them as three breakdowns prevented would require further evidence.

{{ include_html("snippets/analisis-de-empresas/enagas/avisos.html", anim_shell="on") }}

The remaining alerts need careful classification. An alert without a finding may be a false alarm, a case still open or a real deviation with no material consequence. A normal review does not necessarily mean the signal had no value. The assessment should set a time limit for closing each case in advance and distinguish the categories. Otherwise, the result will depend on when the record is consulted and who decides to close the incident.

Lead time also needs a reference point. An alert may arrive before a review but after the team has already identified the problem by another route. To estimate time gained, the alert timestamp should be compared with the first documented awareness under the usual programme. Without that reference, the interval between alert and finding can be reported, with the clarification that it measures something else. An early signal that changes no decision may have technical interest and little economic effect.

The team responsible for maintenance conducts the review. The sources describe expert involvement and the ability of technical staff to assess signals, although they do not detail a uniform public rule for escalation. The specific procedure, authorisation and limits of action belong to the people responsible for the facility. A business assessment can record who reviewed the signal and whether it changed a decision without disclosing sensitive operational information.

Across the three Huelva pumps, a warning repeating the last inspection’s diagnosis provides confirmation. One that lets staff order a spare sooner could change a shutdown. To tell them apart, I would reconstruct what maintenance knew at each alert in the proof of concept, excluding reports written later.

{{ include_html("snippets/analisis-de-empresas/enagas/contraste.html", anim_shell="on") }}

Consider a spare with a three-week lead time. A warning ten days ahead of the scheduled inspection might still arrive too late to change the intervention. For each pump I would compare the earliest diagnosis with the last day to order the part for timely delivery. If it was already in stock, the potential benefit instead depends on crew availability and the maintenance window.

## An example where the costs can outweigh the benefits

Consider a hypothetical programme for a group of assets over one year. The system generates twenty alerts. Each initial review takes half an hour of work, valued at €50 an hour. The cost comes to €500. Eight additional reviews cost €300 each, totalling €2,400. Assume a further €4,000 in annual incremental platform and support costs. The total additional programme cost would be €6,900.

Imagine two earlier decisions each prevent a loss of availability valued at €5,000. The assumed gross benefit would be €10,000 and the net benefit €3,100. This is a conditional calculation. It uses no internal Enagás data and represents no published saving. To substantiate it, the assessment would need to document that both decisions changed the outcome, value the loss on a defensible basis and deduct any cost already included in the ordinary programme.

{{ include_html("snippets/analisis-de-empresas/enagas/coste.html", anim_shell="on") }}

If only one of the two decisions produces a €5,000 benefit, the balance turns negative by €1,900. If the two reviews that appeared additional replace work already planned, the incremental cost could be lower. If further visits are needed or more time must be spent checking alerts, it could be higher. The result changes with a few cases because relevant events may be infrequent, while the cost of reviewing alerts accumulates even when there are no findings.

The threshold in the example is transparent. With €6,900 in costs and €5,000 of attributable benefit per event, at least two events of that value are needed for a positive balance. If the average benefit were €2,000, four would be needed. The calculation sets no operational target. It shows which assumption determines the outcome and allows it to be tested against later observations.

There is also an alternative explanation for improved availability. The team may have changed its practices, renewed instruments or learnt to interpret the data better. A before-and-after comparison would mix these effects with the model’s contribution. Where possible, periods or groups of similar assets should be compared, simultaneous changes documented and the same finding criteria retained. Differences between facilities can still limit attribution.

## Methane has its own figures

Enagás publishes a separate line of work on methane emissions. According to its climate action information, methane represented 20.1% of its scope 1 and 2 carbon footprint in 2025. Of the methane emissions, 80% came from venting and analysis equipment and 20% from uncontrolled continuous leaks. The first percentage uses the scope 1 and 2 footprint as its denominator. The other two describe the distribution of methane emissions. [Enagás, climate action and energy efficiency][E5]

{{ include_html("snippets/analisis-de-empresas/enagas/metano.html", anim_shell="on") }}

The company describes annual campaigns to detect, quantify and reduce fugitive emissions at all its facilities. Physical measures and campaigns have their own mechanisms for reducing emissions. The published methane percentage does not indicate what share might have been avoided through a model. Nor does it measure the accuracy of pump maintenance alerts.

In November 2026, Enagás selected MIP at its Innovation Day for the emissions challenge. The proposal combines observation, operational variables, weather and artificial intelligence to help prioritise possible emissions. The announcement establishes the selection. It publishes no deployment results, operational coverage or tonnes avoided attributable to the project. Selection of a proposal is a different stage from entry into service and subsequent assessment. [Enagás, Innovation Day 2026][E6]

Assessing this initiative would require its own indicators. The volume of emissions detected does not automatically equal the volume avoided. A detection may correspond to an already known source or a scheduled campaign. The environmental result requires identifying the action taken, estimating its effect using a consistent method and avoiding double counting. Observation and review costs also belong in the assessment.

The separation matters to the financial reader. Methane percentages describe the composition of a footprint. Figures from a maintenance trial describe its sample. Intervention costs describe another economic unit. Combining them in a single effectiveness measure would obscure what each project did and which effects remain unmeasured.

## From availability to financial results

Enagás has carried out the technical management of the gas system since 2000, according to its own institutional account. That system coordination function has a different scope from the maintenance of individual assets. Group results bring together activities and items whose movements cannot be explained by a single alert. [Enagás, 25 years of technical management][E7]

The CNMC’s Circular 4/2026 establishes the remuneration methodology for transmission facilities and liquefied natural gas plants for the 2027–2032 period. The regulation distinguishes remuneration items and conditions. An estimate of operational value must therefore identify which cost changes and whether any applicable regulatory effect exists. The sources reviewed contain no published link between a Keepler alert and a specific regulated income item. [CNMC, Circular 4/2026][E8]

For the nine months to September 2026, Enagás reported profit after tax of €204.1 million and recurring profit of €195.8 million. EBITDA was €491.5 million. The company attributed a €45.1 million reduction in regulated revenue to the regulatory framework, partly offset by other income. Recurring operating expenses excluding new businesses were €213.4 million, down 0.4%. [Enagás, nine-month 2026 results][E9]

{{ include_html("snippets/analisis-de-empresas/enagas/capital-publicado.html", anim_shell="on") }}

The decline in expenses merits attention, but the aggregate figure does not isolate predictive maintenance. It may include movements in other items. The announcement provides no reconciliation that would allow a specific share to be assigned to Keepler or the methane initiative. It would also be incorrect to multiply a hypothetical number of useful alerts by an assumed cost and present the result as an explanation of reported profit.

Business analysis can follow two complementary paths. The first measures maintenance costs actually changed, using invoices, staff hours and platform costs. The second studies changes in availability and their economic consequences under the applicable framework. Where an avoided loss is uncertain, it is useful to show a range of values and explain the evidence supporting each end. This keeps recorded savings distinct from estimated risk reduction.

## A test that could change the conclusion

The most informative comparison sets the current programme against that same programme with the model’s signals added. Before starting, the team would define what counts as a confirmed finding and which decisions can be attributed to an alert. It would retain the history of ordinary reviews and record the time spent checking signals. The assessment requires no change to safety rules or publication of equipment details.

The results would include alerts per operating hour, the proportion with a confirmed finding, lead time relative to usual detection and the number of reviews changed. They would also measure the review workload and hours of unplanned unavailability. Metrics would be presented alongside the number of assets and the observation period. Where events are few, uncertainty should remain visible. A single breakdown can substantially change a rate calculated from a small sample.

To reduce the risk of selecting only favourable cases, the evaluation period would be fixed before the results were known. Alerts closed without a finding and incidents that occurred without prior warning would be retained. The latter allow the team to ask what fell outside coverage. Changes in instrumentation and programme would be recorded separately. A retrospective comparison can guide research, although its performance needs to be checked against subsequent observations.

The economic test would add incremental costs and the documented value of decisions that changed. If the system generates more reviews and produces no timely findings or observable improvement in availability, the case for value would weaken. If it leads to additional useful decisions at a cost below the defensible benefit, there would be a reason to expand its use. The conclusion could vary across asset groups and observation periods.

Enagás’s public evidence establishes a maintenance history, a collaboration to detect anomalies and a separate line of innovation in emissions. It leaves open the questions that would determine the economic return on the alert system. The next decisive figure would be the balance between additional useful decisions and review costs, accompanied by a comparable baseline. That balance would show how much the signal adds to the work the team was already doing.

## Also in the collection

- [From a pump signal to a retrospective comparison](06_endesa.md)
- [When an alert warrants an inspection](11_naturgy.md)
- [How to compare a model’s warning with a simple rule](21_acciona.md)

[E1]: https://goodnewenergy.enagas.es/innovadores/el-impacto-del-big-data-en-la-energia-la-tecnologia-que-esta-transformando-el-sector/
[E2]: https://keepler.io/project/case-study-enagas-anomaly-detection/
[E3]: https://s3.amazonaws.com/NARAprodstorage/lz/electronic-records/rg-596/OFCComms/2013-04_Enagas_Actions_to_improve_the_predictive_maintenance_in_cryogenic_pumps_in_Enagas.pdf#page=5
[E4]: https://repositorio.ipv.pt/server/api/core/bitstreams/44320b85-0d40-48d9-8044-71f121e844b4/content#page=123
[E5]: https://www.enagas.es/es/conocenos/sostenibilidad/medioambiente/accion-climatica-eficiencia-energetica/
[E6]: https://www.enagas.es/es/sala-comunicacion/actualidad/notas-prensa/enagas-innovation-day-2026/
[E7]: https://www.enagas.es/es/sala-comunicacion/actualidad/notas-prensa/25-aniversario-gts/
[E8]: https://boe.es/diario_boe/txt.php?id=BOE-A-2026-19425
[E9]: https://www.enagas.es/es/sala-comunicacion/actualidad/notas-prensa/resultados-t3-2026/
[E10]: https://revista.aem.es/noticia/implantacion-de-un-modelo-de-redes-neuronales-para-mejora-del-mantenimiento
