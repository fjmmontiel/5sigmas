---
title: "How Iberdrola uses AI on the electricity grid"
seo_title: "How Iberdrola uses AI on the electricity grid"
description: "How Iberdrola uses AI for grid inspections, maintenance and renewable generation forecasts, and what the evidence says about the results."
lang: en
date: 2026-12-03
date_modified: '2026-12-25'
video_date: 2026-12-04
video_takeaways:
  - "When STAR ended in 2018, Iberdrola reported 10.7 million digital meters in Spain."
  - "MeteoFlow adapts forecasts to each renewable generation site."
  - "The reported response time in Brazil does not isolate the effect of AI."
---

# How Iberdrola uses AI in the electricity grid

{{ include_html("snippets/analisis-de-empresas/iberdrola/laboratorio.html", anim_shell="on") }}

A maintenance manager receives two reports about a transmission line in Brazil. One arrives with recent images and a sign of a possible anomaly. The other comes from an earlier review. The team has limited time to assess both and must decide which file to examine first. This is a hypothetical scene. The economic question it raises can be measured. If a tool shortens the wait for assessment, does it also reduce the work required and interruptions to service?

Iberdrola offers a concrete lead. Neoenergia, its Brazilian subsidiary, reports that in 2025 it expanded the combined use of drones and artificial intelligence in transmission-line maintenance and cut inspection response time by 75%. The report mentions lower operating costs and more accurate detection. The published figure measures response time. The document does not establish how many working hours were saved, how many inspections entered the comparison or what share of the change came from the algorithm. [Neoenergia’s 2025 sustainability report][neo]

The distinction matters when assessing the business. An electricity network needs reliable data on dispersed assets and staff able to act when a signal warrants attention. A renewable generation forecast needs to anticipate how much a wind or solar farm will produce under changing conditions. Both tasks can draw on models, although their histories, decisions and measures of success differ. Iberdrola has been building these capabilities for years. Its more recent announcements also present agents for professionals and commercial projects involving AI. For anyone assessing the strategy, the question is how much value each application creates and who receives it.

## The network that became visible remotely

The transformation of Spanish distribution preceded much of today’s discussion of artificial intelligence. Order ITC/3860/2007 established a meter replacement plan for supplies with contracted capacity of up to 15 kW. The requirement helped create a regulatory reason to invest in metering and remote management. Iberdrola dates the development of PRIME to those years, using communications over the electricity network itself. A meter that can be read remotely changes the cost of obtaining information. That capability also allows the service to be organised differently. [Ministerial order][boe] · [PRIME project][prime]

In 2018 Iberdrola announced the completion of STAR in Spain. The company put investment at €2 billion and reported the installation of 10.7 million smart meters and the adaptation of around 90,000 transformation centres. Meters and centres describe different levels of the network. Their numbers give a sense of the scale of the programme and the infrastructure required to supervise it. The account provides no measure of benefits attributable to AI models. Investment covered equipment, communications and management systems. [STAR completion figures][star]

The difference becomes clear if two networks use an identical analytical model. One has recent readings and a consistent asset inventory. The other has incomplete records and takes time to link a reading to the relevant asset. In the first, a recommendation can reach the right file in time. In the second, part of the work involves reconstructing what is happening. The cost of preparing those data belongs to the business seeking value from the model.

<figure>
  <img src="/assets/images/iberdrola/algiros.jpg" width="1280" height="948" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Electricity substation in Valencia">
  <figcaption>Algirós substation in Valencia, as identified by Wikimedia Commons. The photograph illustrates grid infrastructure. AI use at this particular facility is unconfirmed.<br><small><a href="https://commons.wikimedia.org/wiki/File:Subestaci%C3%B3n_el%C3%A9ctrica_de_Benimaclet_03.jpg">Dorieo · Wikimedia Commons</a> · 2016-04-09 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

{{ include_html("snippets/analisis-de-empresas/iberdrola/red-digital.html", anim_shell="on") }}

## A second history under the same name

MeteoFlow began in 2004. According to Iberdrola, it incorporated neural networks in 2005 and evolved towards weather forecasts tailored to renewable generation sites. The fact sheet published in March 2026 describes horizons from one hour to ten days. The company says it had been sharing maps on its intranet since 2016. This history runs alongside the digitisation of Spanish distribution. The sources reviewed do not establish that STAR’s meters feed MeteoFlow. [MeteoFlow history][meteo] · [MeteoFlow project][meteoproject]

Potential value emerges when a wind or radiation forecast changes the production estimate used by the business. Suppose two models produce similar results for tomorrow, but one anticipates a rapid change in wind more accurately over the next few hours. That difference may matter for an imminent commercial decision and contribute little to ten-day planning. A single average accuracy figure would combine circumstances with different economic consequences.

{{ include_html("snippets/analisis-de-empresas/iberdrola/trayectorias.html", anim_shell="on") }}

Iberdrola’s accounts also describe deep-learning developments for extreme events and seasonal forecasting. These are reported areas of development. To measure progress, the new version would need to be tested against the previous one over equivalent periods and sites, separating horizons and weather conditions. It would also be useful to observe whether the forecast was used in a decision or remained supplementary information. The documents reviewed do not publish a comparable error series from which a net MeteoFlow saving could be calculated. [Consolidated accounts 2025][cuentas]

An example shows why the measures should be kept separate. In a hypothetical portfolio, an earlier forecast has a mean absolute error of 12 MWh per period and another has 10 MWh over 100 comparable periods. If each MWh of error carried a constant effective cost of €20, the gross difference would be €4,000. If maintaining the additional model cost €5,000 over the same interval, the balance would be negative by €1,000. In the real market, imbalance prices vary and may depend on the direction of the error. A test would need to value each period at its own prices and separate changes in portfolio, horizon and weather. These figures are illustrative and do not come from Iberdrola.

## Brazil and the wait for an inspection

Neoenergia’s statement makes it possible to examine a different decision. An inspection gathers information about the condition of a line. Combining images and analysis can help identify which findings warrant review. The published result concerns inspection response time. In that passage, the subsidiary gives no starting duration, number of cases or unit cost. It does not break down the effects of drones, AI and changes in work organisation. [Neoenergia report][neo]

If the previous response time is represented by an index of 100, a 75% reduction leaves an index of 25. This is a way of visualising the reported percentage. The index does not turn the reduction into observed hours. Nor does it establish labour savings. A faster response can coexist with more minutes of human review, particularly if the system produces signals that need checking. The quality of the result depends on what is found and how doubtful cases are resolved.

The group accounts summarise the Brazilian development alongside a reference to operating costs. Their wording can be read broadly. The subsidiary’s report specifies that the 75% refers to response time and mentions a reduction in costs without quantifying it. For an economic assessment, the more specific scope is the starting point. Comparable costs, their period and the volume inspected would be needed to estimate the financial magnitude. [Group accounts, p. 377][cuentases] · [Neoenergia report, p. 98][neo]

{{ include_html("snippets/analisis-de-empresas/iberdrola/inspecciones-brasil.html", anim_shell="on") }}

## What would have to happen for costs to fall

Consider 100 comparable inspections. The example uses round assumptions to show the relationship between time, cost and review. The baseline requires two hours of work per inspection at €40 an hour. Labour costs amount to €8,000. With a new tool, initial work falls to an hour and a half per case, or €6,000. Add €1,200 for technology and €800 for review. The total cost returns to €8,000.

The calculation changes if ten files require an additional visit costing €80 each. Total cost rises to €8,800. It could also move in a favourable direction if additional visits fell relative to the previous practice. A sound comparison must include the baseline’s own repeat visits. The economic hypothesis is that the full cost per closed inspection falls without degrading detection quality. The example does not estimate Neoenergia’s actual results.

A verifiable trial would compare groups of similar inspections over a defined period. It would record the time from request to response, actual working hours, repeat visits, confirmed findings and total expenditure. The comparison should account for differences in terrain, weather, asset age and staff availability. Where feasible, allocating cases between the previous and new methods would reduce the risk of reserving the easiest files for the system.

{{ include_html("snippets/analisis-de-empresas/iberdrola/coste.html", anim_shell="on") }}

The test also needs a quality measure. A fall in cost per file can be misleading if important anomalies remain undetected. An independently reviewed sample would allow errors to be estimated and tracked. Cases the system cannot classify should remain in the denominator and have a cost assigned to them. If cost per correctly closed case does not improve after technology and review are included, the savings hypothesis would be weakened even if the response were faster.

There is also a difference between an hour freed up and a euro saved. If the workforce remains in place and uses the time for other inspections, immediate expenditure may stay the same. The benefit would appear in the number of files closed or in a smaller backlog. If the new capacity avoids external hiring, the effect could appear in another cost line. A financial assessment should establish which situation occurred and for how long. It would also separate initial integration costs from expenses that recur with each campaign.

Volume affects the break-even point. An annual licence can be spread across many inspections and prove expensive for a small unit. Review of each finding, meanwhile, can grow with the number of files. Total and unit costs should therefore be presented alongside observed volume. Extrapolating the result from one area to the whole network requires knowing what share of inspections can use the tool and what happens to the rest.

## Two grid alerts and one available crew

Neoenergia says that expanded use of drones and artificial intelligence in 2025 cut transmission-line inspection response time by 75%. Its report also mentions lower operating costs and more accurate anomaly detection, but it does not separate their magnitudes or describe the comparison. [The transmission section of the annual sustainability report](https://www.neoenergia.com/documents/d/guest/annual_sustainability_report_2025_neoenergia#page=98) establishes the reported result while leaving open the calculation that matters to a grid operator.

{{ include_html("snippets/analisis-de-empresas/iberdrola/umbral-operativo.html", anim_shell="on") }}

Two power lines trigger alerts at the same time. There is only one crew. Which line should it visit first? A remote inspection may bring one assessment forward and help decide which site needs a visit. That sequence is plausible, but the report does not identify alerts, work orders or individual decisions. The 75% refers to inspection response time, not repair time, flight hours or outages avoided.

To test the mechanism, the company would need to record when each signal appears, when it is reviewed, what priority the system assigns and who confirms the visit. Each file would then need to be followed through the field finding, intervention and closure. A useful measure would be the median hours from alert to first assessment, with the number of eligible inspections and a prior or concurrent comparator. The share of alerts ending in a confirmed defect and the share of material anomalies not prioritised should also be reported. Without those denominators, a faster response could mean better triage or merely an accelerated administrative step.

The cost of error is asymmetric. Sending a crew to a harmless alert consumes resources. Delaying a real fault can affect safety and continuity. The chart converts hypothetical durations into waiting time saved. It does not reconstruct the hours behind Neoenergia’s published figure. To support an economic claim, full cost per confirmed anomaly should fall without increasing repeat visits, missed defects or outage time per asset. If response improves while cost or quality worsens, the evidence would support a speed improvement only. Comparable cohorts, field outcomes and costs with the same scope could justify a broader conclusion.

## The US and the decision to replace

In 2023 Avangrid announced the development of Predictive Health Analytics. The proposal sought to prioritise planned equipment replacements using information such as age, usage, manufacturer and maintenance notices. The announcement presents an alternative to a criterion based mainly on age or failure. The sources reviewed do not specify how many assets entered production under this approach or publish a comparison of interruptions avoided. [Avangrid announcement][avangrid]

Here the relevant outcome may take longer to emerge. Replacing equipment earlier brings investment forward. Waiting can preserve capital for a time and increase exposure to failure. A recommendation has value if it changes the order of decisions in a way that improves expected cost and service quality. An assessment needs to know what decision the team would have made without the model and under what conditions the recommendation was accepted or set aside.

The attribution risk is considerable. A company that renews old equipment may subsequently observe fewer failures because of the renewal. If prioritised assets differ from the rest, directly comparing the two groups can distort the result. An evaluation would follow comparable cohorts, retain recommendations and record human decisions. Over a longer period, it would measure interruptions and spending alongside replacements brought forward. The existence of an announced project leaves that balance unresolved.

## From use cases to agents

Iberdrola describes an AI Centre of Excellence operating since September 2022 in the context of IA4TES. Another company page dates an AI Technology Centre to 2023. The names and dates appear in different documents. The public information reviewed does not clarify whether they refer to the same unit, an organisational successor or distinct structures. A careful chronology keeps the two milestones separate. [Centre of Excellence][centro] · [Ethical AI model][etica]

In 2025 the company reported more than 150 AI use cases across the group. In August 2026 it spoke of nearly 500 agents deployed or in development to support professional work. The areas mentioned include maintenance, internal knowledge, planning and customer service. A use case can require several agents, and an agent can still be in development. Dividing 500 by 150 would produce a rate with no clear interpretation. Counts by stage, active users, completed tasks and supervision costs would help track deployment. [Ethical AI model][etica] · [Agent announcement][agentes]

{{ include_html("snippets/analisis-de-empresas/iberdrola/avisos.html", anim_shell="on") }}

The August communication assigns people control and responsibility for decisions. That responsibility has a cost worth observing. An assistant can reduce the time spent finding information and increase the time spent checking answers. It can also help a new employee find relevant documentation without reducing headcount. Measuring its contribution requires comparing equivalent tasks, counting errors and recording how much time review takes.

GURIA is a more narrowly defined case. In December 2025 AENOR announced a certification linked to the corporate use of generative AI. The certification concerns the management system and the scope described in the announcement. It provides evidence of organisational controls within that scope. The accuracy of each answer, error frequency and net savings require their own measurements. [AENOR on GURIA][guria]

## Governance, suppliers and the ability to reuse

Iberdrola’s policy on AI and algorithms was approved by the Board in May 2022 and revised in December 2025. It includes principles of transparency, security, privacy and non-discrimination. The 2025 corporate governance report describes oversight of AI risks in critical processes by the Audit and Risk Supervision Committee. AENOR also announced in February 2025 the ISO/IEC 42001 certification of the management systems of Iberdrola Clientes and Iberdrola Energía España in the stated areas. These responsibilities and scopes can be checked against specific applications. [AI policy][politica] · [Governance report][gobierno] · [AENOR, customers and energy][aenor]

Technology dependency has several layers. In 2024 Iberdrola selected AWS as its preferred cloud provider for generative AI workloads and described high-performance computing uses for weather simulation. MeteoFlow is described in the company’s communications as an in-house development. The cloud agreement alone does not establish which infrastructure runs each model version. Assessing dependency would require information on exit terms, data portability and the cost of maintaining an alternative. [AWS agreement][aws]

Transferring a tool between subsidiaries adds work. Equipment histories may use different categories, regulatory obligations change and each network retains its own approval processes. A solution that works in Brazil may need adaptation before it can serve a US team. The benefit of reuse will depend on integration effort and frequency of use. Group scale creates an opportunity to share capabilities that needs to be verified case by case.

## The money in the accounts

The 2025–2028 strategic plan envisages €58 billion in gross investment, including around €8 billion contributed by partners. Iberdrola allocates €37 billion to networks and €21 billion to generation and customers. Around €1 billion for innovation and digital transformation remains without geographic allocation within the plan. The company also announces €1.6 billion in R&D through 2028. The categories may overlap and neither constitutes an AI-only budget. [Strategic plan][plan] · [Plan presentation][planpdf]

{{ include_html("snippets/analisis-de-empresas/iberdrola/capital-publicado.html", anim_shell="on") }}

The consolidated accounts record €425 million of R&D expenditure and investment in 2025, compared with €403 million in 2024. These are group R&D amounts. Calculating the return on AI would require separating development, licences, computing, integration, training and supervision, alongside realised benefits in each activity. The 2018 announcement of €4.8 billion for digital transformation between 2018 and 2022 was an investment target. It does not provide a figure for actual spending exclusively on AI either. [2025 accounts][cuentas] · [Digital transformation announcement][digital]

In the first nine months of 2026 Iberdrola reported €6.3 billion of network investment and a regulated asset base of €56 billion, 14% higher than a year earlier. Investment is a flow over the period and the asset base is a stock. The company links growth in adjusted network EBITDA to the asset base and the contribution from transmission. None of these figures identifies a separate AI effect. [9M2026 results][resultados] · [CNMV presentation, p. 9][cnmv]

In Spain, Circular 8/2025 sets out the methodology for distribution remuneration applicable from 2026. Investment, operation and maintenance, and incentives relating to quality and losses form part of the economic framework. An operational improvement can benefit customers through continuity of supply and affect the company through costs and incentives. The division depends on the rules and observed outcomes. The information reviewed does not quantify how much value of this kind comes from AI. [CNMC circular][circular]

## Two businesses around technology

There is another reason to invest in digital capabilities. Iberdrola launched East-West Digital in 2025 with the intention of selling solutions for the energy sector through software as a service. In November that year it announced the joint venture with Echelon to develop data centres in Spain. These are commercial initiatives with their own markets and costs. Developing infrastructure for third parties and selling software have different success criteria from reducing the cost of an internal inspection. [East-West Digital][ewd] · [Echelon joint venture][echelon]

The distinction helps when reading future figures. An infrastructure contract can generate revenue while increasing the investment needed to build it. An internal tool can save hours without generating sales. A commercial platform can reuse group developments and require adaptation, support and selling costs. The profitability of each route needs attributable revenue, costs and capital. The number of agents developed tells us about technological activity, while leaving that calculation open.

## The test worth following

The available evidence identifies three trajectories. STAR expanded remote metering in Spanish distribution. MeteoFlow developed forecasts tailored to renewable generation sites. Neoenergia reported a change in response time for Brazilian inspections combining drones and AI. The first provides data infrastructure, the second forecasting and the third a partial operational measure. Each has its own scope and time horizon.

For the next review, a record for each deployed application would be especially useful. For inspections it should state the country, period, number of files, previous and subsequent response times, working hours, reviewed errors and cost per correct closure. For forecasting it should publish error by horizon, the value of imbalances and incremental model cost. For assistants it should distinguish active users, completed tasks and human review. A stable comparison over several periods would help separate lasting improvements from changes in weather, volume or asset mix.

The Brazilian figure of 75% deserves attention because it identifies a concrete outcome. The outstanding question is what happened after the response and how much it cost to get there. If comparable files close sooner, retain quality and cost less once all resources are included, there would be evidence of an economic improvement. If response time falls while repeat visits or supervision increase, the conclusion would be more limited. That difference determines how much a network operator can promise and how much value it can pass on to customers.

## Also in the collection

- [Inditex: from inventory coordination to the virtual fitting room](01_inditex.md)
- [Santander: common systems and the declared value of Data & AI](03_santander.md)
- [Back to Company Analysis](index.md)

[neo]: https://www.neoenergia.com/documents/d/guest/annual_sustainability_report_2025_neoenergia#page=98
[boe]: https://www.boe.es/buscar/act.php?id=BOE-A-2007-22458&lang=es&p=20120221&tn=1
[prime]: https://www.iberdrola.com/about-us/networks/distribution/prime-project
[star]: https://www.iberdrola.com/press-room/news/detail/iberdrola-completes-digitisation-distribution-networks-intelligent-electricity
[meteo]: https://www.iberdrola.com/documents/20125/5759604/2026.03.04.%2Bmeteoflow-es-.pdf#page=2
[meteoproject]: https://www.iberdrola.com/about-us/our-innovation-model/meteoflow-project
[cuentas]: https://www.iberdrola.com/documents/20125/5613162/gsm26-annual-accounts-consolidated-2025.pdf
[cuentases]: https://www.iberdrola.com/documents/20125/5613162/jga26-cuentas-anuales-consolidadas-2025.pdf#page=377
[avangrid]: https://www.iberdrola.com/press-room/news/detail/iberdrola-united-states-develops-artificial-intelligence-to-maintain-maximum-grid-quality
[centro]: https://www.iberdrola.com/about-us/our-innovation-model/our-innovation-centres/centre-excellence-ai
[etica]: https://www.iberdrola.com/about-us/our-innovation-model/artificial-intelligence/eu-ai-act-iberdrola-ethical-ai
[agentes]: https://www.iberdrola.com/press-room/news/detail/iberdrola-accelerates-adoption-agentic-ai-support-talent-professionals
[guria]: https://www.aenor.com/w/conocenos/sala-de-informacion-aenor/notas-de-prensa/iberdrola-se-situa-a-la-vanguardia-con-la-certificacion-del-uso-corporativo-de-la-ia-generativa
[politica]: https://www.iberdrola.com/documents/20125/1734854/policy_artificial_intelligence_algorithms.pdf
[gobierno]: https://www.iberdrola.com/documents/20125/5613162/gsm26-annual-corporate-governance-report-2025.pdf
[aenor]: https://www.aenor.com/w/conocenos/sala-de-informacion-aenor/notas-de-prensa/iberdrola-certifica-su-sistema-gestion-inteligencia-artificial-con-aenor
[aws]: https://www.iberdrola.com/press-room/news/detail/iberdrola-amazon-expand-renewable-energy-partnership-aws
[plan]: https://www.iberdrola.com/about-us/iberdrola-strategic-plan
[planpdf]: https://www.iberdrola.com/documents/20125/5481017/250924-iberdrola-invest-58-bn-to-2028-accelerate-growth-networks-us-uk.pdf
[digital]: https://www.iberdrola.com/press-room/news/detail/iberdrola-will-invest-billion-euros-digital-transformation-2022
[resultados]: https://www.iberdrola.com/press-room/news/detail/iberdrola-9m-2026-net-profit-up-10-to-5-8-billion-networks-growth-all-geographies
[cnmv]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7B52b5128c-a7d6-4fac-844c-a1c9797cc1aa%7D#page=9
[circular]: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-27018
[ewd]: https://www.iberdrola.com/documents/20125/5220656/Press%2BRelease%2B-%2BIberdrola%2B-%2BEWD%2BLaunch%2B-%2BPRL%2B-%2BEN.pdf#page=1
[echelon]: https://www.iberdrola.com/press-room/news/detail/echelon-iberdrola-digital-infra-created-invest-more-2-billion-euros-data-centres-spain
