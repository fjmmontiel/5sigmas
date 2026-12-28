---
title: "Redeia: forecasting how much wind power reaches the grid"
description: "How RedEOL accounts for responses to prices and what evidence is still needed to assess its value in power system operation."
date: 2026-12-03
date_modified: 2026-12-26
lang: en
seo_title: "Redeia: forecasting how much wind power reaches the grid"
video_date: 2026-12-21
video_takeaways:
  - "Wind sets the potential output."
  - "The price can change how much each farm supplies."
  - "Test the forecast against metered generation."
---

# Redeia: forecasting how much wind power reaches the grid

{{ include_html("snippets/analisis-de-empresas/redeia/laboratorio.html", anim_shell="on") }}

*Evidence cut-off · 21 December 2026*

It is ten in the morning in a control room. Imagine two wind farms with enough wind to deliver 100 megawatts each over the next hour. Their generation schedules differ. One expects to deliver its full capacity. The other has reduced its schedule in response to a very low market price. A forecast based solely on the wind puts their combined output at 200 megawatts. If the second farm delivers the 40 it has scheduled, the total will fall 60 short of that first estimate. The operator wants to know before the hour begins.

This scene is hypothetical. It describes neither a recorded incident nor the result of a Redeia model. It illustrates a change in the information available. Red Eléctrica, the subsidiary that operates the Spanish electricity system, says it put RedEOL into production in August 2026 to anticipate reductions in wind generation associated with low or negative prices. Wind remains an essential input. The forecast now also incorporates signals about what producers might decide to deliver. [Red Eléctrica, renewable forecasting][R1]

The change matters to anyone following Redeia’s business. The operator needs useful estimates to coordinate the system. The company also invests in a physical network whose remuneration follows specific rules. To assess the model, we need to follow the information from the forecast to an operational decision and, if that decision changes, to its cost. Public sources let us describe the first step. The steps that follow require data the company has yet to publish for RedEOL.

<figure>
  <img src="/assets/images/redeia/enix.jpg" width="1440" height="809" loading="lazy" decoding="async" alt="Wind turbines along the ridge at Enix wind farm in Almería">
  <figcaption><strong>From the ridge to the grid.</strong> Enix wind farm in Almería. The image illustrates wind generation. We do not know how this site responds to prices or whether RedEOL models it.<br><small><a href="https://commons.wikimedia.org/wiki/File:Parque_eolico_enix_4.jpg">MdeVicente · Wikimedia Commons</a> · 2024-11-23 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

## From available wind to delivered electricity

A weather forecast estimates the resource available in an area. The power a wind farm could generate depends on that resource and the characteristics of its turbines. The energy it ultimately delivers can vary with availability, network limits or commercial decisions. A turbine shut down for maintenance and one reducing output in response to a low price can leave a similar gap between potential and delivery. The cause matters to the operator because it changes what to expect over the following hours.

Red Eléctrica distinguishes between two forecasts. The potential forecast estimates maximum generation from the wind or solar resource. The production forecast seeks to anticipate the energy that will reach the system, incorporating external factors that limit delivery. The company acknowledges that it still needs to improve data quality to separate the effects of network limits, market signals and participation in balancing services. That distinction determines what we can learn from differences between forecasts and measurements. [Red Eléctrica, renewable forecasting][R1]

RedEOL works in two stages. First, it analyses each installation’s behaviour to identify which ones appear sensitive to price and at what threshold. A neural network known as a multilayer perceptron then estimates expected production at price sensitive wind farms. It uses renewable potential, day-ahead market prices, market schedules and the identified thresholds. The public description explains the inputs and purpose. The precise selection rules, frequency of threshold updates and error by farm or forecast horizon remain unpublished.

{{ include_html("snippets/analisis-de-empresas/redeia/prevision-eolica-redeol.html", anim_shell="on") }}

An observed threshold alone also tells us little about the cost of production. Contracts, an installation’s obligations and its technical conditions can alter its exposure to the day-ahead price. Two farms with similar wind conditions may follow different schedules. A historical association between price and output can change when a portfolio of contracts changes or a new balancing service comes into play. To assess the forecast, we need to see how it responds to such changes and how often it mistakes a technical shutdown for a commercial reduction.

## Negative prices in the market record

The market provides a real example of the signal behind the project. OMIE records a Spanish day-ahead minimum of −€15 per megawatt hour in May 2025. The arithmetic mean day-ahead price that month was €16.93 per megawatt hour. The monthly table shows how a negative minimum can coexist with a positive average. The minimum identifies an extreme among the prices set in the market. By itself, it tells us little about the hours in which each farm was exposed to that price. [OMIE, July 2025 monthly report, table 5.7, p. 37][R12] · [OMIE, 2025 annual report, table 1.5, PDF p. 16][R2]

The episode occurred more than a year before RedEOL’s announced deployment. It offers a way to ask what each method would have forecast using the data available before delivery. OMIE’s record does not identify which installations reduced generation for commercial reasons. Establishing that would require matching prices, schedules, measurements and farm availability. Nor does output below the weather based estimate establish the cause. The difference could reflect a fault, an instruction from the operator or an error in the resource estimate.

The May episode suggests a concrete comparison. I would take intervals with negative prices and others with low prices, alongside periods with positive prices and comparable wind. For each, I would retain the forecasts as they stood before delivery. I would then compare all three series with measured production. Using a final price that was not yet known, or a measurement corrected days later, could give the model an advantage from information the operator did not have when deciding.

## Three forecasts for the same hour

The first benchmark would be the resource based potential forecast. The second would use that potential and the generation schedule, applying a simple rule that caps expected delivery when the schedule is lower and a price condition set in advance is met. The third would be RedEOL. All three should use the same issue time, horizon and set of farms. If data are missing, the gap should be recorded and a common rule applied to keep the observations comparable.

The second benchmark deserves attention because the schedule already contains the producer’s information about expected delivery. If a simple rule captures almost all the improvement over the weather based potential, the neural network would need to justify its cost through an additional gain. The model may learn differences between farms that the rule misses. Its advantage may also be concentrated in a few days of extreme prices. Both possibilities matter when deciding where to keep the model and where a simpler estimate would suffice.

Consider a hypothetical hour with three farms. The weather forecast totals 300 MWh. The schedules and price rule give 245 MWh. RedEOL estimates 230 MWh and the subsequent measurement totals 220 MWh. The aggregate absolute error would be 80 MWh for potential, 25 for the rule and 10 for RedEOL. In that hour, the model would improve on the rule by 15 MWh of absolute error. These figures illustrate the calculation. They have no connection to a published REE evaluation.

{{ include_html("snippets/analisis-de-empresas/redeia/hora.html", anim_shell="on") }}

The example can conceal errors that cancel each other out. If one farm delivers 20 MWh more than forecast and another delivers 20 less, the aggregate error is zero. The sum of absolute errors by farm is 40 MWh. I would publish both measures and specify the forecast horizon. I would also separate hours with technical restrictions and availability failures. The aggregate error helps us understand the system balance. The detail by installation reveals whether an apparent improvement comes from large errors cancelling each other out.

{{ include_html("snippets/analisis-de-empresas/redeia/balance.html", anim_shell="on") }}

Two hours with identical wind and prices can end with very different deliveries if the grid limit changes. To evaluate RedEOL I would retain the time the constraint became known. Including a later instruction in the forecast would give it an advantage the control room could never reproduce.

{{ include_html("snippets/analisis-de-empresas/redeia/contraste.html", anim_shell="on") }}

The timing of the instruction also changes the economics. If the operator already knew the limit, an adjusted delivery forecast might avoid buying balancing energy at short notice. If the instruction came later, the same deviation measures exposure to a grid change. Publishing the two series separately would reveal where to improve the forecast and where faster communication of constraints would help more.

## What we know about the earlier forecasts

RedEOL enters an operation that had been using forecasts for years. In its 2006 report, Red Eléctrica documented the launch of the Renewable Energy Control Centre, known as Cecre. The centre brought information from renewable installations into electricity system control. REE’s current documentation puts visibility through remote measurements at around 98% of wind capacity and 94% of photovoltaic capacity, excluding self-consumption. The company receives real-time measurements from installations above 1 MW regardless of their connection voltage. [REE, 2006 annual report, system operation section, PDF p. 19][R5] · [Red Eléctrica, renewable forecasting][R1]

Capacity coverage helps explain how much of the system the operator can observe. It does not measure forecast accuracy. A visible installation may report a measurement late or have incomplete data. Installed capacity also differs from the energy produced over an interval. To use measurements as an evaluation benchmark, we would need to know their quality, when they arrived and what corrections followed. Farms outside coverage need explicit treatment if the result is to be extended to wind generation as a whole.

A summary presented at CIGRE by staff from Red Eléctrica and Ravenwits dates the launch of deep learning wind models to June 2025. The authors cite a 1.58% reduction in error in a 2022 evaluation and a 3.5% improvement in May 2025. They describe forecasts by installation and models combining historical production with weather fields. The summary also identifies future online validation work for individual farms and solar PV. [CIGRE, Renewable energy forecasting with Deep Learning tools, D2_11642_2026][R7]

The public summary lacks the error formula, denominators and details of the comparator. It does not establish whether the percentages represent relative changes or differences between values of a metric expressed as a percentage. Nor does it link those results to RedEOL, whose reported deployment came later. To track accuracy over time, I would ask for a series using the same error definition, horizon and population of farms. The historical figures show that earlier evaluations took place. The size of any improvement specific to RedEOL remains open.

## Who decides when the forecast changes

A difference in the forecast can alter the picture of the future balance. The operator needs to assess whether enough resources are available to keep generation and demand in balance. The Electricity Sector Act assigns system operation functions to Red Eléctrica and identifies it, subject to statutory exceptions, as the sole transmission operator. As system operator it coordinates the system and applies the relevant procedures. As transmission operator it develops and maintains the transmission infrastructure. Wind forecasting serves the first set of functions. [Act 24/2013, arts. 30, 34 and 36][R3]

The procedure depends on the horizon and the physical problem. A commercial reduction decided by a producer can leave energy to be covered relative to an earlier schedule. A technical restriction can require generation changes to meet network security conditions. Operating procedures set out how schedules and restrictions are examined. Adjustment services include balancing and the resolution of restrictions, each with its own rules. A forecast alert does not itself constitute an instruction to increase or reduce production. [CNMC, procedures 3.1 and 3.2, March 2025 resolution][R4] · [REE, adjustment services][R13]

To observe how RedEOL is used, we would need to record the forecast available at each decision, the margin available and the intervention chosen. A forecast change may leave the action unchanged if there is sufficient margin. It may also bring forward an action that would have been necessary anyway. In that case, the value could lie in the timing or cost of the intervention. The sources describe the model and operating framework. How many decisions changed, who reviewed each case and what alternatives were available remain open questions.

There is an important limit to any interpretation of the safety implications. ENTSO-E’s investigation of the Iberian blackout on 28 April 2025 identified a combination of oscillations, gaps in voltage and reactive power control, differences in regulation practices and generation disconnections. The sequence occurred before RedEOL’s deployment. Energy balance forecasting and voltage control address different physical problems. Showing that the new forecast could prevent a blackout of that kind would require specific evidence that the documents do not provide. [ENTSO-E, Iberian blackout investigation][R11]

## System costs and the operator’s revenue

In the first nine months of 2026, Redeia reported €1,139 million of investment across the group. Red Eléctrica accounted for €1,092 million. The 2026–2029 strategic plan envisages €6,500 million across the group and €6,000 million in the national system and transmission operator. Elewit, the group’s technology platform, plans around €40 million for innovation and digitalisation over the period. That figure covers a portfolio of projects. The share spent on developing, integrating and maintaining RedEOL is unpublished. [Redeia, 9M26 results][R8] · [Redeia, 2026–2029 strategic plan][R9]

{{ include_html("snippets/analisis-de-empresas/redeia/capital-publicado.html", anim_shell="on") }}

Another figure measures system operation on a different scale. According to REE’s 1 December release, the estimated cost of technical restrictions between January and November 2026 was around €4,358 million. Red Eléctrica’s regulated remuneration as system operator amounted to €98.77 million over those eleven months. The first amount pays for energy offered and supplied mainly by generators. The second is the operator’s regulated remuneration. Confusing the two would distort any estimate of Redeia’s business.

{{ include_html("snippets/analisis-de-empresas/redeia/cuentas.html", anim_shell="on") }}

The same release reports a year-on-year increase of 21% in the energy required to resolve technical restrictions and 41.7% in their cost to consumers. REE relates the difference to the prices offered by participants. The period includes months before and after August. The amount depends on network conditions, the energy that needs to be mobilised and the offers available. A rise or fall in total cost after August would not isolate the effect of wind forecasting. [REE, adjustment services to November 2026, pp. 1–2][R10]

## An economic test that could fail

I would assess RedEOL through two successive checks. The first would measure accuracy in parallel without changing actual decisions. I would retain the forecasts issued, data availability and observed production. I would compare error against the simple rule by horizon, price and cause of reduction. I would separate farms identified as price sensitive from the rest. Before looking at the results, I would set the minimum difference that would justify continuing the evaluation and decide how to handle missing data and changes in the mix of farms.

The second check would follow the decisions. In an authorised operational simulation, the team would reconstruct episodes using the same physical constraints and the offers available at the time. It would compare the actions chosen with each forecast. The question is whether the information changes the quantity, timing or price of the resources mobilised. When an action alters the state of the network in later intervals, the simulation would need to follow that effect to avoid counting the same benefit twice.

A hypothetical example shows the economic threshold. Suppose that in one episode the more accurate forecast makes it possible to avoid 10 MWh of adjustment at a net cost of €80 per MWh, calculated after taking account of the alternative resource. The gross benefit would be €800. If operating and integrating the model cost an additional €500 attributable to the episode, €300 would remain. If only 4 MWh were avoided, the gross benefit would fall to €320 and the net result would be a loss of €180. These are assumptions for the calculation. The 15 MWh reduction in error in the earlier example does not guarantee that 10 MWh of adjustment can be avoided.

{{ include_html("snippets/analisis-de-empresas/redeia/coste.html", anim_shell="on") }}

The calculation requires a distinction between savings for the system and revenue for the company. The net cost of an action depends on the resource that replaces it, the price of offers and possible later effects. The model’s cost would include data, infrastructure, monitoring and staff time. An annual assessment would need an explicit basis for allocating those costs and enough episodes to estimate uncertainty.

The hypothesis would be weakened if the simple rule achieved similar accuracy, if decisions remained unchanged or if the cost of alternative resources absorbed the gain. Better information could also yield no measurable saving in the period observed. Publishing that result would help determine whether to keep the tool for its operational usefulness, expand the sample or revise the design. To attribute savings, we would need to document the link between forecast, action and cost under comparable conditions.

## What is deployed and what remains to be demonstrated

The available evidence places RedEOL in production from August 2026 and describes a specific mechanism for incorporating price sensitivity into wind forecasts. REE is working to extend the approach to solar PV through RedSOLAR. Existing remote measurements and the control centre’s experience provide a basis for evaluating both processes. The extension would change the population of installations and would need its own assessment. [Red Eléctrica, renewable forecasting][R1]

For a business reader, the next useful publication would compare errors for the same population and horizons, with examples of decisions that changed. The next questions would concern net cost to the system and the resources used to maintain the model. Until those data are available, group investments and adjustment costs describe the scale of electricity operations. The economic return attributable to RedEOL remains unquantified.

Return to the two farms in the control room. The operator can receive a forecast that already discounts some of the generation the second farm expected to withdraw. If the information arrives in time and changes a useful decision, we can follow the outcome through to its final cost. If the subsequent measurement shows that the farm delivered its full capacity, the episode can inform a review of the threshold and the cause of the error. In either case, retaining the schedule, forecast and measurement makes it possible to check what the new tool contributed.

## Elsewhere in the series

- [Grid operation and outcome comparisons at Iberdrola](02_iberdrola.md)
- [From a technical warning to a maintenance decision at Endesa](06_endesa.md)
- [What changes when a model guides an intervention](11_naturgy.md)

[R1]: https://www.ree.es/es/operacion/prevision-renovable "Red Eléctrica, renewable forecasting"
[R2]: https://www.omie.es/sites/default/files/2026-03/informe-anual-2025_2.pdf#page=16 "OMIE, 2025 annual report, table 1.5"
[R3]: https://www.boe.es/eli/es/l/2013/12/26/24/con/20261121 "BOE, Act 24/2013, arts. 30, 34 and 36"
[R4]: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-5342 "CNMC, procedures 3.1 and 3.2"
[R5]: https://www.ree.es/sites/default/files/downloadable/ree_2006_v5_0.pdf#page=19 "Red Eléctrica, 2006 annual report"
[R7]: https://www.e-cigre.org/publications/detail/d2-11642-2026-renewable-energy-forecasting-with-deep-learning-tools.html "CIGRE, D2_11642_2026"
[R8]: https://www.redeia.com/es/sala-de-prensa/actualidad/nota-de-prensa/2026/10/redeia-acelera-un-193-sus-inversiones-para-reforzar-la-redes-electricas-y-facilitar-la-transicion-energetica "Redeia, 9M26 results"
[R9]: https://www.redeia.com/es/conocenos/plan-estrategico "Redeia, 2026–2029 strategic plan"
[R10]: https://www.ree.es/sites/default/files/2026-12/NP_Mensual%20SSAA_Noviembre.pdf#page=2 "Red Eléctrica, adjustment services to November 2026"
[R11]: https://www.entsoe.eu/publications/blackout/28-april-2025-iberian-blackout/ "ENTSO-E, Iberian blackout investigation"
[R12]: https://www.omie.es/sites/default/files/2025-08/informe-mensual_072025_final_2.pdf#page=37 "OMIE, July 2025 monthly report"
[R13]: https://www.ree.es/es/operacion/garantia-suministro/servicios-ajuste "Red Eléctrica, adjustment services"
