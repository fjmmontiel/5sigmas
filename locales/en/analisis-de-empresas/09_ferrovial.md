---
title: "Ferrovial N.V. and the AI that adjusts a toll"
description: "How Cintra adds a temporary toll adjustment to dynamic pricing and what can be attributed to the models."
date: 2026-12-03
date_modified: '2026-12-25'
lang: en
seo_title: "Ferrovial N.V. and the AI that adjusts a toll"
video_date: 2026-12-21
---

# Ferrovial N.V. and the AI that adjusts a toll

{{ include_html("snippets/analisis-de-empresas/ferrovial/laboratorio.html", anim_shell="on") }}

_Documentary cut-off · 21 December 2026._

## A decision before entering the lane

Imagine a morning in Dallas. A driver approaches an entry point where she can continue in the general-purpose lanes or pay for a more reliable journey. The displayed price changes with traffic conditions. The operator of the tolled lane faces a difficult question. If fewer drivers choose it than expected, should the price fall, remain unchanged or wait until traffic changes? A poor response may leave capacity unused or attract more vehicles than the lane can accommodate. This scene is illustrative. It does not reconstruct a particular Cintra transaction.

The decision has a technological history. Before introducing machine learning, Cintra already adjusted tolls through a parametric algorithm. In 2022 it explained that a second system, Real-Time Propensity Factor, or RTPF, could temporarily change the price when drivers’ propensity to use the lane shifted. Control then returned to the base algorithm. The business question is how much that adjustment adds to pricing that already responded to traffic. [Cintra, explanation of RTPF, January 2022][cintra] · [Ferrovial, project profile][rtpf]

Recent figures help put the question in context. In the first nine months of 2026, LBJ recorded 36.1 million transactions and average revenue of $5.8 per transaction. These are figures for the entire concession. To establish the model’s return, we would need to identify which decisions it changed, what additional revenue or cost resulted and what would have happened under the previous algorithm. [Ferrovial, 9M 2026 results, slide 5][results]

{{ include_html("snippets/analisis-de-empresas/ferrovial/peaje.html", anim_shell="on") }}

## Infrastructure determines what can be sold

An electronic toll can record a journey without requiring the driver to stop at a barrier. Ontario’s 407 ETR provides an example of infrastructure with electronic charging and a long-term concession. The 1999 agreement established a 99-year term. The operator identifies journeys through transponders or number plate images under its billing terms. The charging system records use. How much to charge also depends on the applicable rules and tariffs. [Infrastructure Ontario, 407 agreement, p. 157][ontario] · [407 ETR, billing terms][billing]

<figure>
  <img src="/assets/images/ferrovial/ontario.jpg" width="1440" height="1080" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Highway 407 ETR at Highway 401 in Ontario">
  <figcaption><strong>407 ETR, Ontario.</strong> The Canadian highway illustrates the history of electronic tolling. The lanes using RTPF described by Cintra are in Texas.<br><small><a href="https://commons.wikimedia.org/wiki/File:Highway_407ETR_at_Highway_401.jpg">Haljackey · Wikimedia Commons</a> · 2013-06-17 · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · Resized and recompressed</small></figcaption>
</figure>

In Texas, the managed lanes in the TEXpress network offer a different choice. Users can remain in the free general-purpose lanes or enter the tolled lanes. TxDOT describes a design speed target of 50 miles per hour for managed lanes. Variable pricing helps regulate how many vehicles choose that option. Its value to a driver depends on conditions in both alternatives and the price displayed before entry. [TxDOT, TEXpress and Dallas–Fort Worth toll roads][txdot]

The LBJ agreement was signed in 2009 and the corridor fully opened in September 2015. The concession covers design, financing, construction, operation and maintenance. By the time Cintra dates its work on unusual choice patterns to 2019, the infrastructure had been operating for years. The machine learning project drew on that base of data and experience. The history matters when assessing the cost of reproducing it on another road. [TxDOT, LBJ agreements][lbj] · [FHWA, LBJ profile][fhwa] · [Ferrovial, RTPF][rtpf]

A concession lasting decades can accumulate information about peak periods, traffic mix and responses to different prices. It also has obligations that constrain commercial decisions. A price that maximises revenue over an interval may attract too many vehicles or fail to meet service objectives. A very high price may preserve speed while reducing use. The outcome depends on the balance between capacity, demand and contractual conditions.

Differences between roads limit the comparison. 407 ETR and the Texas lanes can record journeys electronically, but free alternatives, pricing rules and ownership structures differ. The sources reviewed provide no evidence that 407 uses RTPF. Its relevance here is to show how much concession revenue can change through tariff decisions unrelated to the model under examination.

## Two algorithms and a temporary intervention

Cintra’s base algorithm already responded automatically to speed, density and flow. Ferrovial’s profile describes a price calculation every five minutes. That frequency allows the tariff to change with traffic. The algorithm uses observable variables and rules the operator can explain. This capability provides the initial economic reference for assessing any subsequent improvement. [Ferrovial, RTPF profile][rtpf] · [Cintra, “Introducing RTPF”][cintra]

The difficulty arises when drivers facing similar prices, time savings and times of day make different choices. One possible explanation is that conditions around the entry point change how drivers perceive the journey. The proportion of lorries or congestion at the decision point may provide information that the corridor’s average speed captures imperfectly. Ferrovial describes separate models for each entry, capable of identifying unusual changes in the share of traffic choosing the lane. [Ferrovial, “Finding More Efficient Solutions”][rtpf]

{{ include_html("snippets/analisis-de-empresas/ferrovial/avisos.html", anim_shell="on") }}

RTPF adds an adjustment based on those signals. According to Cintra, when it detects an unusual change in propensity, the system can temporarily raise or lower the price and then return control to the parametric algorithm. The project profile discusses proposed adjustments during the introduction of the workflow into production. The 2022 account describes an automatic intervention. The two publications cover different points in time and provide different levels of detail. [Cintra, “Introducing RTPF” and “Rolling it out”][cintra] · [Ferrovial, RTPF][rtpf]

In January 2022 the company said it was using the system on LBJ, NTE and 35W TEXpress. The planned extension to another US concession was an intention at the time. The evidence examined does not establish that all current assets use the model. Nor does it publish activation dates by entry point, software versions or the proportion of transactions subject to an adjustment.

Ferrovial identifies BigML as a Cintra US collaborator since 2018. Their joint page describes sensor and vehicle data, models by gantry and the ability for staff to review data and rerun the workflow. That review capability matters to the cost of maintaining the system. The intervention thresholds, specific authorisations and procedure when an input fails remain undocumented. The return to the base algorithm described by Cintra also does not establish a manual handover for every situation. [Ferrovial and BigML, “Business Problem” and “Key Features”][bigml]

## How many more trips can the lane handle at the target speed?

Cintra’s base algorithm already changes tolls every five minutes and aims to keep managed lanes at least 50 miles per hour. RTPF adds an adjustment when drivers’ choices depart from what the system expects under comparable conditions. Cintra describes it as a temporary intervention on top of the existing algorithm, not as a separate pricing system. [Cintra explains RTPF and its relationship with the base algorithm](https://www.ferrovial.com/blog/es/2022/01/aprendizaje-automatico-asignacion-dinamica-de-precios-en-tiempo-real-cintra/).

{{ include_html("snippets/analisis-de-empresas/ferrovial/umbral-operativo.html", anim_shell="on") }}

To assess that layer, the operator would need to retain every interval in which RTPF intervened, the toll applied and the toll the base rule would have proposed at the same speed, density, time of day and travel-time saving. It would also need to record the external conditions that made driver behaviour appear unusual. The comparison unit would be eligible trips in equivalent intervals, not every transaction on the corridor.

The chart is a teaching example for every thousand eligible drivers. The base rule produces 300 completed trips in all three states. With RTPF, the assumed result is 260, 300 or 340 trips depending on how demand responds to the adjustment. These are hypothetical values, not LBJ, NTE or 35W data. A higher capture rate could help if the extra traffic fits within operating limits. If it pulls in enough traffic to push speed below the target, more trips would not establish better service.

The system can raise or lower the toll. An increase may preserve flow while losing drivers who would otherwise have paid. A decrease may attract trips and bring the lane closer to capacity. In either case, the effect of RTPF needs to be separated from vehicle-classification changes, incidents, weather and general-purpose-lane prices. Cintra’s own account says the system uses environmental variables and seeks to balance capture with performance.

A useful evaluation would alternate comparable periods under the base rule and RTPF, preserve speed obligations and review exceptional interventions. Its denominator would include every eligible interval, including those where the layer left the toll unchanged. Trips, speed and revenue change per interval could then be compared after deducting operating and review costs. If capture improves without harming service and the margin covers those costs, the case strengthens. If the effect disappears after conditions are matched, the base rule is sufficient.

## Pricing is subject to service limits

TxDOT sets a design target of 50 mph for managed lanes. Ferrovial explains that the framework includes a soft cap on tariffs. Under certain conditions, Mandatory Mode requires the cap to be exceeded to maintain the minimum service level. The rule matters because higher average revenue can arise when contractual conditions force the price above the cap. [TxDOT, “TEXpress Lanes System”][txdot] · [Ferrovial, 9M 2026 results, note 1 on slide 5][results]

Mandatory Mode and RTPF address different questions. The former relates to meeting a service level under traffic constraints. The latter seeks to adjust the tariff when user choice departs from expectations. Both can affect the observed price. An evaluation that attributes every tariff increase to the model would conflate different mechanisms.

The effect on free lanes also matters. If a price reduction attracts vehicles from the general-purpose lanes, it may improve utilisation of the tolled lane. The overall impact depends on congestion in both and the available entry points. Higher operator revenue may coincide with time savings for users or with a higher price for a similar service. Revenue alone leaves that distinction unresolved.

A useful comparison would retain service and price constraints in both scenarios. If the base algorithm is assessed against a cap that Mandatory Mode can in practice exceed, the result does not represent a viable alternative. Comparing a heavily congested hour with a period of free-flowing traffic may also capture differences in demand. The contractual framework forms part of the economic calculation.

## What the LBJ accounts show

In January–September 2026, LBJ recorded 36.1 million transactions against 34.8 million a year earlier. Reported growth was 3.9%. Average revenue per transaction rose from $5.2 to $5.8. Ferrovial calculates an increase of 12.0% using unrounded figures. Asset revenue reached $211 million against $181 million and adjusted EBITDA $176 million against $152 million. These figures cover 100% of the asset. [Ferrovial, 9M 2026 results, slide 5][results]

The company attributes part of the rise in unit revenue to a favourable mix with more heavy vehicles and technology improvements in 2025 that enhanced classification. Completion of an I-635 feeder road supported LBJ use during the third quarter. Higher insurance and technology costs affected the quarterly margin. The report therefore offers several explanations for changes that might initially look like a single pricing story.

The other Dallas–Fort Worth corridors show why volume and unit value need to be separated. At NTE, transactions fell 2.2% while revenue per transaction rose 17.1%. At NTE 35W the changes were −0.2% and +15.6%. Ferrovial mentions more Mandatory Mode events at both and capacity constraints on some sections of 35W. Higher average tariffs can coexist with fewer journeys. [Ferrovial, 9M 2026 results, slides 4–6][results]

{{ include_html("snippets/analisis-de-empresas/ferrovial/corredores.html", anim_shell="on") }}

The financial report helps assess the concessions’ business. Its denominator includes all reported transactions, regardless of whether RTPF intervened. It does not identify intervals when the model changed the price, the tariff the base algorithm would have applied or the resulting revenue in that scenario. Multiplying the difference in average revenue by current transactions would attribute effects of mix, classification, rules and traffic to the model.

Vehicle classification illustrates the problem. If a vehicle is identified more accurately and pays the tariff applicable to it, recorded revenue increases without any change in demand prediction. That improvement can have economic value of its own. To estimate RTPF’s contribution, periods with equivalent classification criteria would need to be compared or the change explicitly adjusted for.

## How much would the model need to generate?

Ferrovial’s profile identifies $1.5 million of innovation investment and a payback period of two to four years. The heading dates the project to 2019. The company does not publish on that page the timing of outlays, the net flows used to calculate the period or the split between licences, integration, data and maintenance. The period expresses an expected payback whose basis cannot be reconstructed from the available information. [Ferrovial, RTPF profile metrics][rtpf]

{{ include_html("snippets/analisis-de-empresas/ferrovial/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/ferrovial/limites.html", anim_shell="on") }}

A simple calculation illustrates the scale. If an investment of $1.5 million were recovered over four years through constant annual flows, it would require $375,000 net a year. Over two years it would require $750,000. The calculation divides the initial outlay by the period and excludes discounting, taxes and variations in flows. It is an illustrative condition for simple payback. It does not establish that Ferrovial generated those amounts or that the published figure includes every cost.

Now suppose a hypothetical corridor has one million annual transactions exposed to decisions in which RTPF could intervene. After comparison with the base algorithm under equivalent conditions, imagine that the system adds $0.60 of revenue per exposed transaction. Incremental revenue would be $600,000. If additional annual operating, review and support costs were $150,000, $450,000 would remain before recovering the initial investment. With an outlay of $1.5 million, simple payback would be around 3.3 years.

The conclusion changes if only $0.20 per transaction is attributable to the model. Additional revenue would be $200,000, leaving $50,000 after the same annual costs. Simple payback would extend to thirty years. If additional revenue fell below operating costs, there would be no payback under those assumptions. All values in this example are illustrative and do not correspond to LBJ’s actual flows.

The exposed volume deserves as much attention as unit revenue. An intervention may affect a few intervals and produce a meaningful change in each. It may also reach many transactions with a minimal difference. Applying the example to the real project would require defining when a transaction is exposed to an adjustment and avoiding multiple counts of the same journey. LBJ’s 36.1 million transactions do not provide that denominator.

{{ include_html("snippets/analisis-de-empresas/ferrovial/coste.html", anim_shell="on") }}

Costs also change as the system expands. A shared platform may spread some development costs across corridors. Each entry may require its own calibration, data monitoring and validation. If choice patterns change with roadworks or new alternative routes, maintaining the model may require extra work. A decision to extend it needs incremental costs by asset and a comparison with an improvement to the base algorithm.

## From concession to portfolio

At September 2026, Ferrovial reported a 54.60% interest in LBJ, fully consolidated. Its 48.29% interest in 407 ETR was equity-accounted. The 407 stake rose from 43.23% in June 2025 through a purchase of CAD 1,990 million. Asset figures and consolidated group revenue cover different scopes. Ownership also determines how financial results reach a Ferrovial shareholder. [Ferrovial, 2025 integrated report, p. 33][annual] · [Ferrovial, 9M 2026 results][results]

The 407 recorded CAD 1,790 million in revenue in the first nine months of 2026, up 18.4%, while vehicle kilometres travelled fell 1.7%. Ferrovial identifies January’s tariff increase as the main driver of toll revenue. The case is a reminder that price and volume can move in opposite directions. It provides no evidence of an RTPF intervention in Ontario. [Ferrovial, 9M 2026 results, 407 ETR section][results]

Across the group, revenue reached €7,402 million and adjusted EBITDA €1,210 million in the period. The latter is an alternative performance measure, defined and reconciled in the report. Construction and other activities form part of the total. Portfolio results establish the scale of Ferrovial’s business. Measuring the return on RTPF requires project-specific flows and their distribution among partners.

The portfolio continues to change. Ferrovial reported commercial close for I-24 in Tennessee in September 2026. For I-285 East in Georgia, the Ferrovial-led consortium was selected in October. GDOT placed commercial close in December on its planned schedule. Selection and commercial close represent different stages. The public profile reviewed does not demonstrate financial close or operation of the new lanes. [Ferrovial, I-24 commercial close][i24] · [I-24 presentation, slide 3][i24slides] · [GDOT, I-285 East][i285]

For I-24, Ferrovial puts the present value of payments to TDOT at $21,000 million. Revenue sharing above the base case is additional under the agreement’s terms. This is a figure for concession commitments, with a different horizon and basis from the investment announced for RTPF. Direct comparison would misrepresent technology spending. [Ferrovial, I-24 presentation][i24slides]

## Another application, another measure of success

Sentinel offers a contrast within the innovation portfolio. The project involving Ferrovial Construcción, Adif, Alstom and Insitu began in July 2016 with a budget of €1.44 million, including €646,000 of ERDF co-financing. The company describes tests on two lines in 2018 and a pre-commercial prototype for creating a georeferenced inventory of railway assets. Maintenance staff could consult that inventory. [Ferrovial, Sentinel, “pruebas de validación”][sentinel]

The documented outcome belongs to a different stage from managed-lane pricing. A capture and inventory test establishes that information could be obtained under the conditions tested. To assess the economic outcome, we would need to know how many maintenance decisions or work orders changed and what it cost to keep the data current. The profile does not publish that frequency or realised savings. Adding its budget to RTPF’s would obscure differences in purpose and maturity.

The two cases share a management question. When does additional information change a decision that already had an established procedure? For Sentinel, the use of the inventory would need to be tracked. For RTPF, the applied price and subsequent choice can be observed if the intervention is identified. Each project needs its own denominator, costs and verifiable outcome.

## A test that could change the decision

To assess an RTPF expansion, the first step would be to define entry points and comparison windows. On the corridors where use was reported, the base algorithm could be compared with the same algorithm supplemented by RTPF. If feasible, alternating comparable periods of use would help separate the effect of traffic changes. The comparison would need to respect contractual limits and retain service objectives.

The record should include the offered price, traffic with access to both options, the share choosing each, vehicle type, journey time and the dispersion of those times. Roadworks, incidents, capacity restrictions and Mandatory Mode events matter too. For each intervention, its duration, applied adjustment and the tariff the base algorithm would have proposed are needed. A simulation can reconstruct that tariff. Driver behaviour at an alternative price requires additional evidence.

The financial evaluation would measure incremental revenue and additional operating, validation and integration costs. It would then incorporate investment, useful life and sharing terms with partners or authorities. The result for 100% of the asset and the share attributable to Ferrovial should be presented separately. An aggregate improvement at the concession may have a different effect on distributable cash.

The test must also observe the driver. Higher revenue with unchanged journey times and reliability may come from a higher tariff for those who would have used the lane anyway. If the adjustment improves reliability or reduces costs without worsening service, there would be a stronger basis for claiming an operational improvement. If the effect disappears after adjusting for mix, capacity and mandatory pricing, the hypothesis of additional RTPF value loses strength.

Two scenarios remain possible for expansion. In the first, the system identifies useful patterns at different entries and cost per intervention falls as infrastructure is shared. Results persist in periods after those used to fit the model. In the second, each corridor requires expensive calibration and simpler rules adequately explain demand changes. The operator could retain the base algorithm and concentrate investment on entries where the difference had been demonstrated.

The public evidence confirms a reported application of machine learning on top of existing dynamic pricing. It also identifies the size of the announced investment and provides recent concession results. The share of revenue or service performance changed by RTPF, and the cost of achieving it, remain to be measured. That comparison would determine where repeating the intervention is worthwhile and where the established rule remains appropriate.

## Also in the collection

- [Coordinating an airline operation](14_iag.md)
- [How to observe an airport turnaround earlier](08_aena.md)
- [The economics of a decision with incomplete information](35_solaria.md)

[cintra]: https://www.ferrovial.com/blog/en/2022/01/how-machine-learning-is-leveling-up-cintras-real-time-dynamic-pricing/
[rtpf]: https://www.ferrovial.com/en-ca/business/projects/real-time-propensity-factor/
[bigml]: https://www.ferrovial.com/en/south-summit/bigml/
[results]: https://www.sec.gov/Archives/edgar/data/1468522/000162828026067625/ferrovial-9m2026operatin.htm
[ontario]: https://www.infrastructureontario.ca/contentassets/cb2cf048813141cda82fbb32e1cc091b/amended_restated_services_agreement_hwy407.pdf#page=157
[billing]: https://407etr.com/en/billing-and-payment-terms
[txdot]: https://www.txdot.gov/discover/toll-roads-managed-lanes/txdot-toll-roads/dallas-fort-worth-area-toll-roads.html
[lbj]: https://www.txdot.gov/business/road-bridge-maintenance/alternative-delivery/i635/executed-agreements.html
[fhwa]: https://www.fhwa.dot.gov/ipd/project_profiles/tx_lbj_express.aspx
[annual]: https://static.ferrovial.com/wp-content/uploads/2026/02/25231840/iai-2025-ferrovial.pdf#page=33
[i24]: https://www.sec.gov/Archives/edgar/data/1468522/000146852226000069/a6kclosei-24choicelanesten.htm
[i24slides]: https://www.sec.gov/Archives/edgar/data/1468522/000146852226000077/prslideeng.htm
[i285]: https://www.dot.ga.gov/systems/ProjectDocuments/Projects/0013914/0013914_FactSheet.pdf#page=3
[sentinel]: https://www.ferrovial.com/es-es/negocio/proyectos/sentinel-sistema-inteligente-lineas-ferrocarril/
