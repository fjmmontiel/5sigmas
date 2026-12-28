---
title: TSMC · The AI at work away from the chips
seo_title: TSMC · The AI at work away from the chips
description: How TSMC applied a neural network to chilled water at its fabs and how to test the estimate of 180 GWh in annual electricity savings.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- In 2025 it recorded US$122.42 billion in revenue.
- In 2019 TSMC added a neural network to its cooling controls.
- TSMC estimated combined electricity savings of 180 GWh a year.
---

# TSMC · The AI at work away from the chips

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/laboratorio.html", anim_shell="on") }}

**Research cut-off · 22 December 2026**

Imagine a chip factory powering down a machine while it waits for the next batch of wafers. Its electricity meter drops straight away. In another room the system that removes heat from the factory also has less work to do. If the managers of both rooms report their savings separately, how do we work out which change deserves credit for what?

That question matters at Taiwan Semiconductor Manufacturing Company. While customers design processors to run AI models, TSMC itself has spent years using neural networks for a job few people outside the factory ever see. In February 2020 it reported deploying a chilled water control system at twelve 12-inch wafer fabs. It credited the system with annual electricity savings of 180 gigawatt-hours. [TSMC on the system and its rollout](https://esg.tsmc.com/en-US/articles/136).

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/frio.html", anim_shell="on") }}

The number twelve appears twice. One counts the fabs using the system in January 2020. The other gives the diameter of the wafers they handled. To compare that experience with a new plant we still need to know how much heat each installation removed and under what conditions.

## The scale of a business that builds to order

TSMC manufactures semiconductors from designs supplied by its customers. In 2025 the annual capacity of facilities managed by the company and its subsidiaries exceeded 17 million 12-inch equivalent wafers. The conversion expresses the capacity of facilities working with different diameters in a common unit. Actual output depends on how much of that capacity the company uses. [TSMC’s 2025 annual report](https://investor.tsmc.com/static/annualReports/2025/english/index.html).

The group recorded consolidated revenue of NT&#36;3,809.05 billion in 2025, up 31.6% from NT&#36;2,894.31 billion in 2024. In US dollars the company reported &#36;122.42 billion compared with &#36;90.08 billion, an increase of 35.9%. These are the same sales expressed in different currencies. Net income in 2025 was equivalent to US&#36;55.21 billion. [TSMC’s annual financial performance](https://investor.tsmc.com/static/annualReports/2025/english/index.html).

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/ventas.html", anim_shell="on") }}

Operating margin increased from 45.7% to 50.8% over that period. If we tried to explain the change in margin using electricity savings reported five years earlier, we would at least need the actual price of energy, evidence that the project continued, the set of fabs involved and the product mix. Even with those details, we would have to separate the other changes in costs and prices.

The mix moves quickly. In the third quarter of 2026 TSMC reported revenue of NT&#36;1,494.24 billion and net income of NT&#36;763.06 billion. Within wafer revenue, 2-nanometre processes contributed 8%, 3-nanometre 33%, 5-nanometre 28% and 7-nanometre 10%. Together they accounted for 79% of wafer revenue. The company uses that specific denominator for its technology breakdown. [Third-quarter results, 15 October 2026](https://pr.tsmc.com/english/news/3346).

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/nodos.html", anim_shell="on") }}

A wafer that requires more processing steps may spend longer in equipment. Comparing electricity per wafer without knowing the manufacturing route could penalise a plant for the type of order it receives. To evaluate the chilled water system I would start with a unit closer to the work it performs.

### Paying for a fab and saving in its plant room

On the [October 2026 earnings call](https://investor.tsmc.com/schinese/encrypt/files/encrypt_file/reports/2026-10/eba4fac72873bf546b669bd2b5d973df5c93215d/TSMC%203Q26%20Transcript.pdf#page=4), management maintained its full-year capital budget of US&#36;60 billion to US&#36;64 billion. It discussed the decision in relation to expected customer demand, including customers developing AI applications. This is one way AI affects capital allocation at TSMC. A customer needs more advanced chips and the company commits money to be able to make them. The bill for installing a system to lower electricity use in those buildings arises from a separate decision.

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/capital-publicado.html", anim_shell="on") }}

There is a useful check for anyone building a spreadsheet on this subject. In its [third-quarter management report](https://investor.tsmc.com/japanese/encrypt/files/encrypt_file/reports/2026-10/f83780000ddc0c3b48e57a87eab6814c4ab35058/3Q26%20ManagementReport.pdf#page=5), TSMC shows NT&#36;919.77 billion in cash generated from operations and NT&#36;443.21 billion of capital expenditure. Subtraction gives quarterly free cash flow of NT&#36;476.56 billion. The second figure records an actual outlay in local currency. Management’s range covers the whole year in US dollars. Even to study progress against the overall budget, both time period and currency would need to match.

To isolate the cost of the cooling decision I would start with a different document, the plant purchase order. For a recent expansion I would request two bids to remove the same heat with the same spare capacity. One would use the conventional control system the team already knows how to operate. The other would itemise extra sensors, model commissioning and validation hours required by the change. The difference is a starting point for incremental capital. A chiller needed in both bids could be the largest item on the project and have little bearing on the choice.

## What a neural network does in the water circuit

In a cooling loop, water picks up heat and is cooled again to repeat the journey. Knowing how much electricity the system uses solves only half the problem. The other half involves measuring how much heat it removes. In our example we would record water flow and the temperature difference between supply and return, alongside the electricity used by chillers and pumps.

<figure>
  <img src="/assets/images/tsmc/contexto.jpg" width="1280" height="960" loading="lazy" decoding="async" alt="SCADA panel at a central chilled-water plant">
  <figcaption>Control panel at an Arizona State University chilled water plant. Energy use can fall because the building needs less cooling. A comparison of control strategies should match periods with similar thermal loads.<br><small><a href="https://commons.wikimedia.org/wiki/File:SCADA_system_at_a_central_chilled_water_plant.jpg">Rsparks3</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a></small></figcaption>
</figure>

TSMC’s account has two stages. In 2017 the company developed a control programme to improve how the chilled water system worked. In 2019 it introduced AI. The company says it used a neural network to model consumption and select operating parameters. It credited the system with an average efficiency improvement of 10% to 19%. [TSMC on the timing and operation of the controls](https://esg.tsmc.com/en-US/articles/136).

Aga Chuang, who TSMC identifies as the inventor of the algorithm, highlighted the challenge of introducing changes that could affect cleanroom stability and manufacturing yield. That is an important economic constraint. Saving electricity for an hour can be expensive if the number of chips that pass testing falls during the same hour. [Account published by TSMC](https://esg.tsmc.com/en-US/articles/136).

The first comparison I would request is with the control programme that already existed in 2017. Comparing the new configuration with a facility without any controls would give the neural network credit for some of the improvements the earlier engineering work already made possible.

### What Fab 15A learnt two years later

In November 2022 [TSMC revisited the cooling circuit](https://esg.tsmc.com/en-US/articles/9). This time it described three functions. One detected unusual energy use by a compressor. Another forecast how loads would be distributed across compressors. A third improved water pressure control. The company dated implementation at Fab 15A to January 2022 and reported two million kWh saved by November. For the wider rollout it projected annual savings of a hundred million kWh.

A consumption alarm saves electricity only when someone changes what would otherwise happen. Suppose a technician would find fouling during a scheduled Friday inspection. If the algorithm flags the deviation on Wednesday and the technician can fix it that day, the specific benefit of the alert is two days of excess consumption avoided. Comparing a whole year after cleaning with consumption by the dirty machine would give a huge advantage to an alarm that actually brought a job forward two days.

Load forecasting poses a recurring decision. At some hours several combinations of machines can deliver equal cooling. A combination that looks attractive for twenty minutes might require another change as the next lot arrives. To see whether forecasting helps I would extend the observation window through that second change. That picks up the transition minutes missing from a chart confined to steady operation.

## When a 10% efficiency gain saves less than 10%

**A 5Sigmas example.** Suppose a plant room removes 1,000 kWh of heat using 200 kWh of electricity. Each unit of electricity removes five units of heat. If that ratio improves by 10%, it reaches 5.5. Removing the same 1,000 thermal kWh now takes about 181.8 electrical kWh. At a constant price, the energy bill falls roughly 9.1%.

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/rendimiento.html", anim_shell="on") }}

There is a second way to express an improvement. If the chosen metric is electricity required per unit of heat removed, reducing that metric by 10% would bring consumption to 180 kWh. The difference between 180 and 181.8 comes from inverting the fraction. Before putting the 10% to 19% range into a spending forecast, I would ask TSMC for the precise definition of efficiency, the equipment covered and the distribution of test hours.

The estimate of 180 GWh a year also offers a useful sense of scale. Dividing by the twelve fabs in the announcement gives an arithmetic mean of 15 GWh per fab per year. That helps size the original project. To budget for a new plant I would look for a comparator with a similar thermal load, climate and equipment age.

## A comparison with lithography

In September 2025 TSMC described another programme, this time aimed at reducing energy use in extreme ultraviolet lithography equipment. The company reported a 44% cut in instantaneous power and, based on a pilot in a fab, estimated annual savings equivalent to 8% of the tool’s energy use. It also projected that the programme would accumulate 190 million kWh in electricity savings by 2030. [TSMC’s dynamic energy saving programme for lithography](https://esg.tsmc.com/en-US/articles/371).

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/horizonte.html", anim_shell="on") }}

Those 190 million kWh equal 190 GWh. The proximity to the 180 GWh figure for chilled water is deceptive. One figure accumulates projected savings through 2030 and the other was reported as a single year’s saving. We also lack information on whether demand on the cooling system changed during the hours when the tools drew less power. That brings us back to the two meters at the start.

### The fan blade that changes the comparison

A cooling tower helps discharge heat collected inside the fab. In December 2023 [TSMC described work with suppliers](https://esg.tsmc.com/en-US/articles/292) on the material and finish of its fan blades. They replaced aluminium alloy with fibreglass-reinforced plastic and applied a coating to reduce air resistance. The company attributed savings of 6.54 million kWh to the interventions described. Its list of sites included Fab 15.

Seeing the number 15 in two publications poses an audit question. Before joining readings we need to establish which tower served which room and in which months. A fab may have both shared and dedicated utilities. If both projects affect the same circuit, the first can remove some of the consumption the second was supposed to address.

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/decision.html", anim_shell="on") }}

The two-kWh difference in the example is the portion both teams could claim if each compared its work with the original equipment. To decide what to pay for software today I would use the row representing the blades currently installed. To assess the year’s combined work I would retain the comparison between opposite corners. Both numbers can be right for different decisions without arbitrarily apportioning the overlap.

## The test I would run in a fab

I would compare hours with similar outdoor temperature and humidity, equivalent thermal loads and a comparable production mix. I would separate the periods when the operating mode of the lithography machines changed. For each block I would compare electricity use across the whole circuit, cleanroom stability and the proportion of output that passed inspection. Where the plant uses a main meter and separate equipment meters, I would check that each saving is counted only once.

I would then assess the financial effect using the tariffs for those hours, including the cost of maintaining sensors and reviewing the model. The result I would look for fits into one question. How much does it cost to remove the same amount of heat without reducing usable output? That figure would help decide whether to extend the controls to the next fab.

### Comparing with Intel starts with the instrument

In [a paper on fault detection in its factories](https://www.intel.com/content/dam/www/central-libraries/us/en/documents/2023-11/it-fault-detection-for-factory-paper.pdf#page=2), Intel lists monitoring lithography chemical temperatures among projects in production. Both manufacturers have a reason to watch a temperature curve before a defective wafer appears. The temperature of a process liquid, however, is closer to the part than that of a room serving many tools. The same five-minute detection delay could carry very different economic consequences.

In comparing investments I would ask what it costs to investigate ten alerts and how much work remained exposed by the time the last was checked. Where one reading lets maintenance identify the affected tool, the system may save a lengthy search. A signal coming from a shared utility may demand several more measurements to isolate the source. That difference determines how many alerts a shift can handle and the cost of providing coverage outside normal hours.

## Efficiency does not offset a thermal excursion

TSMC reported that its neural-network chilled-water system raised average energy efficiency by 10% to 19% and was operating in twelve 12-inch wafer fabs in January 2020. [TSMC’s ESG publication details the aggregate figure](https://esg.tsmc.com/en-US/articles/136), but does not show temperatures by fab or how process stability was verified.

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/umbral-operativo.html", anim_shell="on") }}

A semiconductor fab cannot evaluate cooling control solely from the electricity meter. Chilled water serves equipment and rooms where stability can affect production and yield. Lower consumption that coincides with lower manufacturing load does not prove that the algorithm improved efficiency. Nor does an average across several fabs show whether a particular site moved outside its operating band.

The chart uses a hypothetical test of absolute return-water temperature deviation from a fab-defined setpoint. The bars compare reference control with candidate control under the same thermal load. The ±2 °C threshold is only a teaching condition for this test, not a TSMC specification or published quality limit. An observation outside that band requires a control review before savings are attributed.

In the first state, deviation falls from 2.8 °C to 1.7 °C, entering the illustrative band. The team can continue the pilot while tracking energy and thermal response. In the second, it falls from 1.6 °C to 1.0 °C, although it was already within the band; that change alone does not justify altering the system without net energy savings. In the third, it moves from 2.3 °C to 2.2 °C and remains outside. That configuration should not be expanded.

The comparison needs intervals with equal output, chiller state, ambient conditions and equipment demand. Record kWh, supply and return temperatures, flow, alarms, excursions and operator actions. Separate total fab consumption from chilled-water circuit consumption. A lower-production window should be matched with an equivalent-load window or normalised by an explicit method.

Use two decision gates. First, maintain the agreed setpoint and limits in every critical period. Second, demonstrate energy consumed per unit of thermal load served. An average improvement with isolated excursions can hide yield risk; stable temperature without savings may not justify extra maintenance. Repeat tests by fab because configuration, climate and process mix differ.

TSMC reports aggregate annual savings but publishes neither the by-fab series nor adjustment method. The 180 GWh figure should therefore remain attributed to the company. Before extrapolating it to another site, the operator needs a paired sample, agreed thermal limits and an explanation of any load change. Only control that preserves stability and reduces net consumption merits scaling.

## Two plants with the same meter

The operations centre described by [Midea](https://mbt.midea.com/global/news/six-major-products-of-midea-building-technologies-ranked-on-the-) connects energy, production and equipment status. In a chip fab I would also request tool heat-load changes. If a room slows during an upgrade, its water loop may need less cooling even with the previous controller. I would reserve weeks with matching production schedules.

TSMC’s [manufacturing indicators](https://esg.tsmc.com/en-US/ESG-data-hub/framework-disclosure/sasb) offer a way to see the scale without adding projects together. Total energy consumption rose from 98,840,381 gigajoules in 2024 to 111,556,617 in 2025, about 12.9%. The table also shows the renewable share going from 13.2% to 18.66%. Fabs can use more energy overall, buy it from a changing mix of sources and need less electricity per unit of heat removed.

Converting those gigajoules into familiar units reveals another trap. Dividing the 2025 figure by 3,600 gives about 30,988 GWh of total energy equivalent. The conversion is exact but the result still covers all uses in the table. To put the 180 GWh annual estimate announced in 2020 in context we would have to reconstruct consumption at the twelve fabs at the time and isolate their cooling circuits. It would be odd to value a five-year-old change against sites that had yet to take part.

## Pricing one additional gigawatt-hour

For a new plant budget I would take only incremental savings against the best conventional control available there. This exercise assumes a variable tariff of three Taiwan dollars per kWh with fixed charges unchanged. One GWh equals one million kWh.

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/contraste-economico.html", anim_shell="on") }}

Eight GWh leave a six-million surplus. If the contract saves only two dollars per kWh, eight GWh are worth sixteen million and the shortfall is two million. Applying the average bill rate would include charges the plant still pays.

An investment decision would also need the cost of securing those eight hypothetical GWh. If connection and validation cost NT&#36;12 million up front and the NT&#36;6 million annual margin holds, simple payback is two years before tax. Suppose the first six months are spent validating the installation while the company already pays the NT&#36;18 million annual maintenance fee. It saves only NT&#36;12 million on electricity in year one. The first year would run at a loss of NT&#36;6 million even before the initial investment.

That schedule leaves NT&#36;18 million to recover at the start of year two. It would take three further full years at the expected rate. The start of billing moves payback from year two to year four without changing a single neural network parameter. At renewal I would propose starting part of the fee when the fab accepts the system under verifiable load conditions.

## Reclaimed water with process controls

In an advanced fab, reclaimed water is not an environmental decision separate from process performance. The operator must prove stable quality, reduce chemicals and avoid an excursion that could put wafers at risk. TSMC says reclaimed water reached an 18% substitution rate at Taiwan fabs in 2025, according to its [sustainability report and water measures](https://esg.tsmc.com/en-US/file/public/e-APractitionerofGreenPower_2.pdf#page=5). That shows supply diversification, not that every fab can use the same mix or that impact is identical across nodes.

The plant itself is another alternative. The [STSP reclaimed-water plant project](https://esg.tsmc.com/en-US/articles/10) was developed to meet advanced-process requirements and supply southern fabs. For a fab far from a plant, the [2025 water-exchange and supply arrangement](https://esg.tsmc.com/en-US/articles/401) allows collaboration with industrial users and reduces geographic constraints. TSMC’s report records cumulative use of 23.53 million cubic meters and planned daily supply to Fab 22, but those figures describe infrastructure and supply, not product performance.

TSMC is also testing [nanobubble cleaning for pipes and equipment](https://esg.tsmc.com/en-US/articles/418), with thresholds for cleanliness and bubble quality and projected annual savings across Taiwan 12-inch fabs. The [reuse of residual etchant in wastewater treatment](https://esg.tsmc.com/en-US/articles/425) has reached three backend fabs and reports annual benefits, but that result concerns waste treatment and chemicals, not wafer yield. TSMC’s [Q2 2026 results](https://investor.tsmc.com/english/encrypt/files/encrypt_file/qr/phase4_reports/2026-07/887682617ea280c69ee0bbec7665804756464837/2Q26%20EarningsRelease_WoG.pdf) say 2 nm accounted for 3% of wafer revenue that quarter. During an early ramp, stability and specification matter more than extrapolating savings from a mature line.

I would increase use if water quality, defects, chemical consumption and cost per cubic meter improve together through seasonal variation. If parameters hold only in mild weeks, cap flow and retain conventional water for critical recipes. The alternative is added storage or on-site treatment. The decision should follow accepted lots and total water cost, not one environmental metric in isolation.

The counterfactual must include the price and reliability of municipal water, not only reclaimed volume. Treatment plants have their own energy, chemical and maintenance costs, while external supply can be constrained by drought, distance or permits. A reclaimed-water plant may reduce exposure to a local restriction, but it does not remove the cost of polishing water to process specifications. I would compare total cost per qualified cubic meter and continuity during a supply interruption. I would expand a recipe only after quality control confirms that conductivity, TOC and residues do not affect wafer cleanliness. If treated water requires extra chemicals, savings in one system may disappear in the fab’s total account.

## The peak demand week

Facilities would check service stability and the process team would review lots affected by any deviation. I would keep annual energy savings separate from contracted peak demand. Lower overnight use can improve the first without changing the capacity needed on the busiest afternoon.

[TSMC’s responsible AI policy](https://esg.tsmc.com/file/public/Responsible_Artificial_Intelligence_Policy_e.pdf#page=2) calls for defined boundaries around systems and the decisions that remain human. A plant room manager should be able to translate that into a question answerable without calling a supplier. If the model proposes a change during an exceptionally hot week, who can keep the earlier regime and what evidence do they need to approve the new one? The public policy states a general principle. Actual permissions in each room would need checking on site.

I would distinguish three outcomes next season. If savings per unit of heat hold on the toughest afternoons and lots retain their quality, I would examine deployment at another fab. If savings appear only at night, I would restrict the budget to periods where they have been demonstrated and revisit pricing. If savings vanish against equipment already running the new blades, I would use the next trial to separate the two interventions. Returning to the two meters at the start costs much less than buying the same expected saving twice.
