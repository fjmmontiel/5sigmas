---
title: 'Aena: observing the turnaround to make earlier decisions'
description: "What video analytics can contribute to turnaround coordination and how to measure its economic value for Aena."
date: 2026-12-03
date_modified: '2026-12-25'
lang: en
seo_title: "Aena: observing the turnaround to make earlier decisions"
video_date: 2026-12-21
---

# Aena: observing the turnaround to make earlier decisions

{{ include_html("snippets/analisis-de-empresas/aena/laboratorio.html", anim_shell="on") }}

_Documentary cut-off · 21 December 2026._

## A decision in Barcelona

Imagine an aircraft parked at Barcelona-El Prat. The airline is preparing its next departure and the ground handling agent reports that one of the activities on the ground is taking longer than expected. Two questions remain for the team coordinating the turnaround. Is the delayed activity affecting the aircraft’s readiness? Is there still time for the responsible party to review the situation and revise its forecast? If the answer arrives when everything is ready, the information may explain the delay. If it arrives earlier, someone might make a different decision. This scene is illustrative and does not describe a turnaround recorded by Aena.

<figure>
  <img src="/assets/images/aena/elprat.jpg" width="1440" height="810" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Aircraft and ground service vehicles on the Barcelona-El Prat apron">
  <figcaption><strong>Barcelona-El Prat, 2013.</strong> The photograph shows concurrent work around aircraft. It predates the video project announced in 2026.<br><small><a href="https://commons.wikimedia.org/wiki/File:BCN-T1_A.jpg">Alef12 · Wikimedia Commons</a> · 2013-06-15 · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · Resized and recompressed</small></figcaption>
</figure>

In March 2026 Aena reported that it had deployed the first phase of video analytics in Barcelona, Madrid and Palma de Mallorca. Indra and Synaptic Aviation described a system that automatically records events observed around the aircraft. The announcement identifies a concrete application of artificial intelligence in the airport business. The sources reviewed leave open the question that matters to the operator and its shareholders. How much does access to these observations change the decision, and what share of the resulting value goes to Aena? [Aena, video analytics project][video] · [Indra and Synaptic, announcement][indra]

Answering that question means following information from the apron to the decision and from the decision to a cost avoided. A turnaround depends on several companies and shared procedures. An improvement may benefit the airline operating the aircraft, the handling agent or a passenger who makes a connection. Aena may benefit from more predictable use of airport infrastructure. To assess the investment for each party, we need to know who pays for the system, who uses its data and which financial outcome changes.

{{ include_html("snippets/analisis-de-empresas/aena/escala.html", anim_shell="on") }}

## Barcelona already shared a forecast

Turnaround coordination has a history predating the video system. EUROCONTROL dates the introduction of Airport Collaborative Decision-Making, known as A-CDM, to 2014 at Madrid-Barajas, 2015 at Barcelona-El Prat and 2017 at Palma de Mallorca. The process brings together information from different participants to improve operational forecasts. Aena and ENAIRE are listed as the organisations responsible for the documented Spanish implementation. [EUROCONTROL, Spain implementation report, p. 56][lssip] · [EUROCONTROL, A-CDM overview][acdm]

ENAIRE’s aeronautical information publication for Barcelona distinguishes two times that help explain the mechanism. TOBT is the target time at which the aircraft will be ready to leave its stand. TSAT is the target time for start-up approval. The airline or its agent participates in updating the first, and the control service issues clearances under the applicable procedure. Aircraft readiness and the ability to authorise departure are related questions that can be resolved at different times. [ENAIRE, Barcelona AIP, local procedures][aip]

{{ include_html("snippets/analisis-de-empresas/aena/avisos.html", anim_shell="on") }}

Return to the scene. If a delayed activity threatens the predicted readiness time, a more recent observation could help the airline update its forecast. If the aircraft is already ready and departure depends on another constraint, completing a ground activity earlier may leave the actual departure time unchanged. The economic effect depends on where the constraint lay. A measurement focused solely on the activity’s duration could assign value to minutes that never changed the flight’s outcome.

The existence of A-CDM also changes the appropriate comparison. Video enters an environment where forecasts were already circulating and participants had their own means of checking turnaround progress. Estimating the additional contribution would require measuring what new information arrives in time to change a decision. The project documents do not detail a specific technical connection between video and A-CDM. That integration and the rules for validating each timestamp remain unverified in the public sources reviewed. [Aena, project][video] · [Indra and Synaptic][indra] · [EUROCONTROL, A-CDM][acdm]

## What a video timestamp adds

Aena lists activities including the placement of wheel chocks, baggage loading and unloading, refuelling and catering. Indra explains that Synaptic’s software analyses images from cameras near the stands and automatically records events. A timestamp can provide a common reference for when a visible activity began or ended. Its usefulness depends on its accuracy and on reaching someone who can act on it. [Aena, pp. 1–2][video] · [Indra and Synaptic, p. 1][indra]

An example helps separate observation from action. Suppose an activity appears incomplete when the team expected it to have finished. The timestamp could prompt a query to the responsible agent. A review might reveal that the activity is still under way, that the system confused two events or that the information had already been communicated through another channel. Only in the first case, and only if the query changes a relevant decision, does an opportunity for savings attributable to the new observation arise. The other cases may provide a better record, create extra work or change nothing.

{{ include_html("snippets/analisis-de-empresas/aena/puestos.html", anim_shell="on") }}

Temporal accuracy is worth measuring in terms that reflect the intended use. A difference of thirty seconds may be immaterial to a monthly report and decisive if the team is trying to anticipate a delay of a few minutes. The error against a sample reviewed by people, the proportion of events detected and false timestamps per turnaround are all worth recording. The delivery delay matters too. A very accurate record that arrives at the end of the turnaround may improve subsequent analysis without helping manage that departure.

Coverage adds another difficulty. Indra cites around 477 aircraft stands across the three airports together. The figure describes the size of those facilities. The announcement does not say that every stand has active cameras or publish how many turnarounds are observed. Aena describes a first phase and leaves expansion to other airports subject to assessment. Without an inventory of covered stands and eligible turnarounds, the reader cannot convert the 477 stands into an annual volume of operations served. [Indra and Synaptic, p. 1][indra] · [Aena, first phase][video]

It also matters what happens to turnarounds the system observes poorly. If coverage favours stands near certain terminals or periods of good visibility, the sample’s average result may differ from that of the entire network. An evaluation should count eligible turnarounds, observed turnarounds and those yielding usable timestamps. The difference between these three figures helps establish whether an improvement demonstrated in one setting can extend to another without assuming that all stands have the same conditions.

## A purchase with identifiable boundaries

Aena’s procurement portal identifies Indra Sistemas as the successful bidder for lot 2 of contract DIE-536/2023. The purpose is to supply an operational video analysis system for monitoring aircraft turnarounds. The net award value was €3,225,668.18, against a net tender value of €4,731,400. The record lists three bidders, a start date of 10 June 2024 and a current end date of 9 July 2027. A modification approved in April 2025 extended the term by three months. [Aena, contract record][contract]

The original procurement was divided into two lots and had an estimated value of €9,795,020. This is recorded in the March 2024 decision of the Central Administrative Tribunal for Contractual Appeals, which dismissed Assaia’s appeal against its exclusion from lot 2. The estimated value of the full procurement and the amount awarded to Indra answer different questions. The first describes the planned procurement for both lots. The second identifies a specific award. Neither alone measures the total cost Aena will ultimately bear over the system’s lifetime. [TACRC, decision 369/2024][tacrc] · [Lot 2 record][contract]

{{ include_html("snippets/analisis-de-empresas/aena/contrato.html", anim_shell="on") }}

The purchase makes a more precise return question possible. Answering it would require actual payments, the split between equipment, integration and services, internal oversight expenditure and costs after the contract ends. The public record does not provide that breakdown. Nor does it say what share of expenditure will be capitalised or what maintaining the service will cost once the contracted period ends. Dividing the award by three years would give an arithmetic average. It would establish neither actual annual spending nor the equivalent annual cost of the investment.

The contractual scope affects the decision to expand. If much of the cost relates to a shared platform, adding a stand could have a relatively low incremental cost. If each addition requires dedicated equipment, integration and review, expansion could become expensive quickly. Both possibilities are consistent with the published aggregate amount. The decision needs incremental prices and evidence of use by airport. The outcome at three large facilities does not automatically determine the profitability of a smaller one.

## From time saved to money

A minute saved in turnaround has economic value when it changes resource use or the outcome of an operation. The airline may use a more punctual departure to reduce delay-related costs. The handling agent may avoid an additional visit or reassignment. Passengers may spend less time waiting. Aena could obtain more predictable apron operations. Each effect has its own beneficiary and method of measurement. Adding them together requires care to avoid counting the same minute twice under different names.

EUROCONTROL’s historical evaluation of A-CDM found effects on activities such as taxiing and flow management, with limited evidence for verifying the effect on turnaround times. The study predates the project announced in 2026. It helps identify outcomes worth measuring and reminds us that existing coordination may explain part of an improvement. Its estimates cannot be transferred directly to Aena’s video analytics. [EUROCONTROL, impact assessment, p. 81][impact]

Consider a purely illustrative example. A group of stands handles 10,000 eligible turnarounds a year. The system provides usable observations for 60% of them and a controlled comparison finds half a minute of delay avoided per covered turnaround. The result would be 3,000 minutes a year. If each minute avoided represents €40 of cost for the operators collectively, the gross benefit would reach €120,000. These figures are calculation assumptions and come from no Aena measurement.

Suppose operating the service costs €60,000 a year and reviewing errors and queries adds €30,000. That would leave €30,000 before recovering the initial investment. If the comparison reveals that only two tenths of a minute per covered turnaround are attributable to the system, gross savings fall to €48,000. With the same costs, the balance becomes negative by €42,000. The conclusion changes even though coverage and the assumed price of a minute remain constant. This is why estimating the attributable difference and publishing its uncertainty matter.

{{ include_html("snippets/analisis-de-empresas/aena/coste.html", anim_shell="on") }}

The initial investment may also change the favourable outcome in the first scenario. To compare alternatives, the outlay would need to be allocated economically over the expected useful life, including replacements and discounting cash flows where appropriate. If the additional equivalent annual cost exceeded €30,000, the balance in the first example would be negative. The threshold is useful for discussing the hypothetical case. It cannot evaluate the actual contract, whose costs and benefits have a different scope.

The distribution of savings remains unresolved. Imagine that the €120,000 gross benefit accrues mostly to airlines. Aena would need to identify the saving of its own, additional revenue or contractual mechanism that allows it to recover its expenditure. A joint gain may justify negotiation among participants, but individual profitability depends on the distribution. Passengers may also receive value without that value becoming airport operator revenue in full.

## Group accounts and the regulated network

Aena reported group traffic of 309.9 million passengers for January to September 2026, of whom 257.2 million were in Spain. Total consolidated revenue reached €5,283.9 million and EBITDA €3,077.9 million. The results release put aeronautical revenue at €2,781.3 million and commercial revenue at €1,574.1 million. The financial presentation distinguishes ordinary revenue from other operating income and breaks down segments on different bases. The interim management report is the appropriate source for reconciling the items. [Aena, 9M 2026 results][results] · [Management report, p. 2][management] · [Presentation, income statement][presentation]

These amounts describe a business that includes international operations and commercial activities. They do not identify the benefit of video in Barcelona. Investment paid for during the nine months was €1,133.5 million and included €343.5 million for the acquisition of 51% of Augusta. The aggregate combines outlays of different kinds. Using it as an AI budget would produce a comparison with no correspondence to the identified contract. [Aena, 9M 2026 results][results]

Traffic provides a later update. In December Aena reported 374,834,800 group passengers between January and November, 3.8% more than a year earlier, and 3,181,204 aircraft movements, up 3.5%. Growth may change facility utilisation and the potential volume of turnarounds. Group movements include operations outside the project’s three airports. They also do not equal observed turnarounds. Evaluating the system would require the volume corresponding to its stands and dates of operation. [Aena, November traffic, p. 1][traffic]

The regulatory framework introduces another distinction. In September 2026 the Council of Ministers approved DORA III for the Spanish network over 2027–2031. The document recognises €9,991.1 million of investment associated with airport services and sets the X component of maximum annual revenue per passenger at 0.33% annually. It is a broad infrastructure and services programme. The amount does not represent an allocation to video. [BOE, decision approving DORA III][dora]

{{ include_html("snippets/analisis-de-empresas/aena/inversion.html", anim_shell="on") }}

In June the CNMC had recommended an annual tariff change of −0.59%, against the +3.82% proposed by Aena. The disagreement included assumptions about traffic, operating expenditure and the cost of capital. The June figures belong to the discussion preceding the September agreement. The difference illustrates how much the choice of assumptions can matter when assessing the regulated business. A cost reduction in a specific operation must be assessed within that framework and the applicable agreements before it can be translated into a cash forecast for Aena. [CNMC, June report][cnmc] · [Approved DORA III][dora]

## Information has costs too

Video introduces data governance work. To assess the service, it would be necessary to know which images are retained, for how long, who can access them and how disputed detections are reviewed. The declared purpose, permissions and responsibilities determine part of the cost of maintaining the solution. The public project releases do not provide enough detail to quantify those costs or attribute a specific infringement to the apron system.

A separate case illustrates the business importance of documenting these boundaries. In November 2025 the AEPD fined Aena €10,043,002 for infringement of Article 35 of the GDPR in its biometric boarding programme. The decision ordered temporary suspension of the affected processing until a compliant impact assessment was available. Aena disagreed and announced that it would appeal. The case concerns facial recognition of passengers. It does not establish a defect in aircraft video analysis. The subsequent judicial outcome remains unconfirmed in the documentation reviewed. [AEPD, decision PS/00431/2024][aepd] · [Aena’s response][privacy]

For management, the economic lesson is that a data project may require review and governance resources alongside technology resources. Costs depend on the specific processing and its obligations. Transferring the biometric programme’s fine to the video budget would distort the assessment. The appropriate approach is to budget for the system’s own tasks and distinguish those already performed from those introduced by the new solution.

## A test that could change the decision

The most useful test for Barcelona would begin by defining a population of eligible turnarounds and an observation period. A staggered implementation would allow similar stands to be compared before and after service activation, provided differences between them were documented. Where feasible, random assignment of periods of use would provide a stronger reference. The evaluation should retain usual procedures and participants’ responsibilities.

The comparison would need to consider airline, aircraft type, time of day, weather, congestion and type of handling. A summer with more traffic may increase delays even if the system works. A staffing change may reduce them even if video contributes little. Comparing periods without adjustment would conflate those effects. Recording the conditions of each turnaround helps explain how much the result changes when controls are introduced and what uncertainty remains.

The first outcome would be effective coverage of eligible turnarounds. The second would measure timestamp quality against a reviewed sample, including missed events and false detections. The third would follow queries that changed a forecast or decision. Finally, delays to critical activities, turnaround times and actual departures would be compared. A change in timestamps without a change in decisions would establish an information improvement whose economic effect remains unproven.

The financial test would record minutes avoided, cost per minute by participant and incremental operating and review expenses. It would include investment outlay and distinguish who receives each benefit. It would also show the result under alternative prices and volumes. If the saving disappears when compared with well-executed usual coordination, the hypothesis of additional value loses strength. If it persists in later periods and covers full costs, there would be a firmer basis for considering expansion.

Two future scenarios could guide that decision. In the first, timestamps arrive in time and allow forecasts that previously lagged to be corrected. The effect recurs across shifts and cost per covered turnaround falls as infrastructure is shared. In the second, timestamps help reconstruct operations, but decisions are made through other channels and additional savings are small. An analytical use might remain for certain stands, subject to its own costs and data requirements.

The available evidence establishes that Aena contracted for a system and reported an initial deployment at three airports. It also places the project within a long-established system of airport coordination and a regulated business. Actual coverage, accuracy in use and the effect on decisions and costs remain to be established. Those figures will determine whether earlier observation improves decisions and how much of that value Aena can capture.

## When a video query changes the turnaround plan

Aena’s [video analytics announcement](https://www.aena.es/doc/detalleprensa/260316-aena-proyecto-analitica-video.pdf#page=1) places the system at Madrid-Barajas, Barcelona-El Prat and Palma, and says it provides real-time information to support operational decisions. It does not report how many event markers arrive in time or change coordination. Counting by eligible turnaround would separate technical availability from usefulness to staff.

{{ include_html("snippets/analisis-de-empresas/aena/umbral-operativo.html", anim_shell="on") }}

The unit of observation would be a turnaround that meets coverage and operating conditions defined before measurement. For each one, the record would capture visible tasks, markers produced, receipt time and the person or team reviewing them. The chain continues with any query to the handling agent or airline, a plan change if one occurred, and the actual completion time. This separates a correct marker that merely documents events from a signal that enables resources to be reassigned or another team to be warned earlier.

The chart holds reviewed queries at eighteen per hundred turnarounds and varies how many change a decision. These figures are illustrative, not results from the three airports. A denominator of one hundred eligible turnarounds helps prevent a rate based only on alerts or the best-covered stands from appearing representative of all traffic. In operation, the report would also need eligible, observed and usable-data turnarounds, since a high share in a small sample can conceal limited coverage.

A changed decision does not mean the aircraft departs earlier. A query may correct a forecast without affecting the schedule, or reveal a delay that can no longer be recovered. The decision metric must connect to an outcome that matters, such as departure-delay minutes per turnaround, and be compared with similar operations using ordinary coordination. Adjustments should account for airline, aircraft type, time of day, weather and congestion. Without that comparator, a quieter season could make the system appear responsible for an improvement caused by lower congestion.

Intervention costs can fall on different parties. Aena may provide cameras and coordination, while the airline or handling provider supplies staff and changes shifts. A full evaluation should record who reviewed the marker, who carried out the action and who received the benefit. If one company’s staff minutes fall while another’s rise, the aggregate result can hide a transfer of cost.

The hypothesis would gain support if additional queries reduced delays in later periods and across several shifts, with stated coverage and no increase in workload or false markers. It would weaken if decisions were already made by radio or markers arrived after the useful window. Aena’s announcement confirms an initial deployment and its coordination objective. Effects on punctuality, cost and value distribution still need measurement.

## Also in the collection

- [Coordinating an airline operation](14_iag.md)
- [How to assess an alert against usual management](06_endesa.md)
- [The economics of a decision with incomplete information](35_solaria.md)

[video]: https://www.aena.es/doc/detalleprensa/260316-aena-proyecto-analitica-video.pdf#page=1
[indra]: https://www.indragroup.com/cms-content/2026/03/260316-NP-Indra-Plataforma-IA-aeropuertos-Aena-1.pdf#page=1
[lssip]: https://www.eurocontrol.int/sites/default/files/2019-06/lssip2018_es_release.pdf#page=56
[acdm]: https://www.eurocontrol.int/concept/airport-collaborative-decision-making
[aip]: https://aip.enaire.es/AIP/contenido_AIP/AD/AD2/LEBL/LE_AD_2_LEBL_es.html
[contract]: https://contratacion.aena.es/contratacion/principal?idexp=9610161658&portal=infocontrato&tipoexp=417
[tacrc]: https://www.hacienda.gob.es/tacrc/resoluciones/a%C3%91o%202024/recurso%200177-2024%20%28res%20369%29%2014-03-2024.pdf#page=1
[impact]: https://www.eurocontrol.int/sites/default/files/2019-04/a-cdm-impact-assessment-2016.pdf#page=81
[results]: https://www.aena.es/es/prensa/aena-obtiene-un-beneficio-de-1.7747-millones-de-euros-en-los-nueve---primeros-meses-de-2026.html
[management]: https://www.aena.es/sites/Satellite?blobcol=urldata&blobkey=id&blobtable=MungoBlobs&blobwhere=1576875361402&ssbinary=true#page=2
[presentation]: https://www.aena.es/sites/Satellite?blobcol=urldata&blobkey=id&blobtable=MungoBlobs&blobwhere=1576875361384&ssbinary=true#page=24
[traffic]: https://www.aena.es/doc/detalleprensa/261214-mad-estadisticas-noviembre.pdf#page=1
[dora]: https://boe.es/diario_boe/txt.php?id=BOE-A-2026-19507
[cnmc]: https://www.cnmc.es/prensa/informe-dora-20260602?page=0
[aepd]: https://www.aepd.es/documento/ps-00431-2024.pdf#page=83
[privacy]: https://www.aena.es/es/prensa/comunicado-de-aena-ante-la-resolucion-sancionadora-de-la-aepd.html
