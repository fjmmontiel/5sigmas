---
title: Air Liquide · How it uses AI
seo_title: "Air Liquide AI use cases in gas production and liquid gas deliveries"
description: Production · Allocating the load across connected plants · Distribution · Prioritizing liquid gas deliveries
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "Engineers on Jurong Island allocated production across seven plants."
  - "In Canada, tank readings help plan deliveries."
  - "Energy per tonne and on-time delivery measure different parts of the service."
---

# Air Liquide · Deciding which plant produces and when the truck leaves

{{ include_html("snippets/analisis-de-empresas/europa/air-liquide/laboratorio.html", anim_shell="on") }}

A planner receives two notices at the start of a shift. An industrial customer has brought an order forward and another liquid gas tank is being emptied faster than expected. Capacity is available at several points in the network, but the price of electricity is changing and transport already has commitments. This is a hypothetical scene. The decision it poses is a daily one for an industrial gas supplier. What combination of production and deliveries meets demand at the lowest full cost while preserving continuity of supply?

Air Liquide has used data to answer questions of this kind for years. In 2018 it presented a digital twin of its network on Jurong Island in Singapore that helped select a combination of equipment and loads. In Canada it subsequently described a programme connecting tanks and trucks to support delivery planning. The company places artificial intelligence in both areas of its industrial strategy. The sources identify decisions and scope. The size of the benefit attributable to the models remains open. [2018 investor day][jurong] · [Canadian case][ibo] · [2026 explanation of AI][ai]

{{ include_html("snippets/analisis-de-empresas/europa/air-liquide/recorrido.html", anim_shell="on") }}

One plant can use less electricity per tonne yet be further from the customer. Distance and the promised delivery time can change the balance.

## A business that has to deliver

Air Liquide recorded €26.94 billion in revenue in 2025 and €5.582 billion in recurring operating income. In 2024 it had generated €27.058 billion in revenue and €5.391 billion in recurring operating income. The margin rose from 19.9% to 20.7%. On a reported basis, revenue fell 0.4% and recurring operating income rose 3.5%. The company also presents comparable changes adjusting for currency, energy and significant changes in scope. [2025 universal registration document][urd] · [2025 results][fy]

{{ include_html("snippets/analisis-de-empresas/europa/air-liquide/capital-publicado.html", anim_shell="on") }}

The distinction matters for a business that buys energy for production and supplies markets with different contractual terms. A fall in reported revenue can coincide with improved profitability. Changes in an energy cost may be passed through in part to selling prices. Understanding performance requires looking at volume, price, cost and contract terms. An improvement in group margin contains effects that a planning tool cannot control.

<figure>
  <img src="/assets/images/air-liquide/vitry.jpg" width="1280" height="712" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Exterior of the Air Liquide factory in Vitry-sur-Seine">
  <figcaption>Vitry-sur-Seine, France, 2021. This photograph documents the group’s industrial presence in France. The load allocation case concerns Singapore.<br><small><a href="https://commons.wikimedia.org/wiki/File:Usine_Air_Liquide_-_Vitry-sur-Seine_(FR94)_-_2021-03-12_-_4.jpg">Chabe01 · Wikimedia Commons</a> · 2021-03-12 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

Industrial Merchant contributed €12.132 billion of revenue in 2025 and Large Industries €7.111 billion. The two activities encompass different supply relationships. In the industrial merchant market, delivering liquid or packaged gas can involve travelling across a network of dispersed customers. Large Industries customers may have a connected supply or production close to their premises. Customer density and the delivery arrangement determine which costs can change when a forecast improves. [Revenue by business][urd217] · [Industrial Merchant][merchant]

The group reported €631 million in efficiencies in 2025. This is a broad figure associated with its transformation. The sources reviewed do not separate out AI savings or allocate that amount to Jurong or the Canadian programme. Treating it as the return on the models would be misleading. A commercial decision requires identifying which expense fell, in which activity and over what period. [2025 results][fy]

## Jurong and the decision to allocate the load

In January 2018 Air Liquide announced the opening of its remote operations centre in Kuala Lumpur. The reported scope covered 18 production units in eight South-East Asian countries. In November, at an investor day, the company presented a specific Singapore case. Its Jurong Island network connected seven plants over 180 kilometres. The two counts refer to different scopes. [Kuala Lumpur centre][kl] · [Investor day transcript, p. 9][jurong]

At the presentation, the team explained that historical data had been used to represent equipment and link its models in a network twin. The tool helped identify a combination of equipment and loads with lower electricity consumption. Engineers at the Kuala Lumpur centre implemented decisions in real time. The company said the system had been running for months. The transcript offers a favourable assessment of energy savings and gives no figure for euros or kilowatt-hours saved. [Investor day, p. 9][jurong]

At Jurong, the distribution network links the decisions made at all seven plants.

{{ include_html("snippets/analisis-de-empresas/europa/air-liquide/red.html", anim_shell="on") }}

The economic interest arises because connected assets can contribute to supply in different ways. An option that looks attractive when viewing one unit may be less attractive across the network and its commitments. The model allows scenarios to be compared before the responsible team decides. Asset availability, demand and operating conditions limit the acceptable options.

For anyone assessing the investment, the relevant measure would be energy consumed per comparable tonne of gas produced and delivered under equivalent quality and service conditions. The effects of physical changes to the site, weather, electricity prices and product mix would need to be separated. A fall in spending in euros may reflect cheaper electricity while consumption per tonne remains constant. Physical and financial measurements answer complementary questions.

A useful comparison would retain the twin’s proposals, the decisions engineers accepted and the results for each period. It would also record occasions when proposals were rejected because of local constraints. Studying only intervals in which the model found a favourable solution could overstate its usefulness. Public sources do not provide that record for Jurong.

## Demand and available capacity

Air Liquide’s presentation describes a digital twin used to compare equipment combinations across Jurong’s seven connected plants. [The 2018 investor day transcript, page 9](https://www.airliquide.com/sites/airliquide.com/files/2018/12/10/transcript.pdf#page=9) also says that shift engineers in Kuala Lumpur implemented decisions. It does not publish a demand curve or measured savings by plant. The example below shows what an operator would need to check before moving load between two units.

{{ include_html("snippets/analisis-de-empresas/europa/air-liquide/umbral-operativo.html", anim_shell="on") }}

Assume two plants can make an equivalent gas. Network demand rises from 80 to 120 units per hour. Plant A can contribute more volume while B keeps a steady load. The system proposes an allocation, then the engineer checks pressure, maintenance, quality and delivery commitments before accepting it. The model output is not an automatic command: an operationally infeasible proposal is rejected even if its calculation appears to lower energy use.

The chart uses three demand levels and compares output from A and B. At 80 units, each plant supplies 40. At 100, A rises to 60 and B stays at 40. At 120, A reaches 80 while B remains at 40. Each allocation exactly covers demand. The final assignment would be feasible only if A can sustain 80 units at the required quality and availability. The chart does not establish that these capacities exist at Jurong.

The cost of a bad decision includes wasted energy, accelerated wear, off-spec product and a late delivery. A useful economic comparison would therefore record kWh per delivered tonne and the share of hours in which all demand was met, using the same quality and system boundary. It would also retain the proposal, engineer decision, active constraints and subsequent outcome. Without that trace, an aggregate energy reduction cannot show whether the digital twin caused it or whether product mix, prices or equipment changes did.

The chart’s assumption changes the allocation, not an observed savings figure. Testing improvement would require intervals matched for demand, product, hourly price and availability, while counting rejected proposals. If kWh per tonne did not fall without a service loss, the efficiency claim would lack support. A quality incident or lower on-time delivery could also erase the value of an energy optimisation. Air Liquide does not publish these denominators for Jurong, so the public evidence establishes the announced mechanism while leaving its economic result open.

The decision changes in the third state: with firm combined capacity of 100 units per hour, demand of 120 leaves a shortfall of 20. The operator needs another available plant, inventory or an explicit supply constraint. Reallocating between the same two units does not close the gap.

## The cost of electricity and the value of service

Consider a hypothetical network delivering 1,000 tonnes of gas with comparable characteristics over a period. The baseline uses 500 kWh per tonne and the alternative 490. The difference is 10 kWh per tonne, or 10,000 kWh in total. At a constant effective cost of €0.10 per kWh, gross savings would be €1,000. If maintaining the model, integrating data and reviewing proposals costs €1,200 over the same period, the balance would be negative by €200.

The conclusion would change with the energy price or use of capacity. At €0.15 per kWh, the same physical saving would be worth €1,500 and leave €300 after those costs. The calculation assumes the same effective price for both alternatives. If proposals shift consumption between hours with different prices, each hour would need to be valued at its applicable rate. The company may also face contracts in which the allocation of energy costs changes the benefit it retains.

{{ include_html("snippets/analisis-de-empresas/europa/air-liquide/avisos.html", anim_shell="on") }}

These figures are illustrative and do not come from Jurong. They show why consumption should be measured before its economic effect is valued. A network must also preserve availability and continuity. Electricity savings that increased the risk of missing delivery commitments would need to be assessed alongside that expected cost. Operations managers retain a decisive role in assessing exceptions a simplified comparison may omit.

The company-wide average electricity price would be an insufficient reference for valuing a local decision. Contract terms, schedules and the ability to pass costs on to customers change the result. A network-level assessment should use effective prices for the period and distinguish lower consumption from a change in the timing of purchases. That separation helps establish whether the benefit comes from using less energy or buying it at different times.

## Eight centres and hundreds of projects

In its 2025 universal registration document, Air Liquide listed eight Smart & Innovative Operations centres, known as SIOs. The company says they use predictive analytics and AI to manage plants remotely, assess performance and support complex analysis. The document also reports 3.5 billion data points collected daily at group sites and more than 500 projects using data and AI. These are measures of activity and reach in different units. [2025 document, section 7.2.2][urd68]

A company response to questions before the 2026 AGM referred to seven centres using 2024 information. The comparison suggests an increase in the reported number of centres. The sources do not specify how many units were added to each, how many recommendations were implemented or what share of consumption was covered. Nor do they allow data and AI projects to be converted into a count of deployed models. [2026 AGM responses, p. 27][agm]

Scale can help reuse knowledge. A central team can compare experience across units and identify patterns worth reviewing. Each site retains its own conditions, and adaptation requires reliable information on availability, demand and costs. An additional centre may cover more assets, replace an earlier arrangement or incorporate new functions. Counting centres provides a view of the organisation. Measuring their contribution requires knowing which decisions changed and with what result.

In October 2026 Air Liquide presented BEYOND, its strategic plan through 2030. The company announced five roadmaps to accelerate AI integration and set out an operating margin improvement of 400–600 basis points over the period. The objective combines several measures, including streamlining, procurement and local efficiencies. The plan’s figures do not assign a specific share of the improvement to AI. [BEYOND plan][beyond]

## Canada and the journey of each delivery

The second decision begins at the customer’s tank. Integrated Bulk Operations, or IBO, aims to connect assets across the liquid gas supply chain and use the data to forecast consumption and plan deliveries. Air Liquide presented Canada as one of its most advanced markets in 2020. It reported that 90% of 2,000 tanks and all 150 trucks in the case were connected. It also reported 18 million kilometres travelled per year. [Canadian IBO case][ibo]

The percentage represents around 1,800 connected tanks. The 150 trucks are the reported total for the case. Connectivity makes information available for planning. It does not establish how many routes AI changed or how distance per tonne delivered changed. Annual kilometres give a sense of scale, while tonnes delivered and comparable conditions are needed to calculate logistics intensity.

{{ include_html("snippets/analisis-de-empresas/europa/air-liquide/flota.html", anim_shell="on") }}

The company’s article describes a dispatcher checking data consistency, available resources and customer needs before planning. The driver participates in delivery and recording information. In June 2026 the company explained that its tools analyse past consumption to forecast demand and support plant and route selection. The explanation is general. It does not identify which specific model each Canadian vehicle used in 2020. [Canadian IBO case][ibo] · [AI webinar][ai]

The 2021 universal registration document set a target of reducing kilometres travelled by delivery trucks by 10% by 2025 through IBO. The later documentation reviewed provides no closing result directly comparable with the target. Verification would require baseline kilometres, the period, countries included and volume changes. Applying 10% to the 18 million Canadian kilometres would mix two scopes. [2021 document, p. 67][ibo21]

## A shorter route can cost more

Imagine 1,000 tonnes delivered over a period to comparable customers. The usual plan covers 12,000 kilometres, equivalent to 12 km per tonne. An alternative covers 10,800 kilometres, or 10.8 km per tonne. The reduction is 10%. If each kilometre avoided saves €1.50 of actual variable cost, gross savings reach €1,800. If technology, integration and review cost €2,000 over the period, the alternative costs €200 more.

Suppose a better forecast allows a further 200 kilometres to be avoided while meeting committed deliveries. Additional gross savings would be €300 and the balance would turn positive by €100. The example uses our own assumptions and does not estimate IBO performance. The calculation depends on cost per kilometre genuinely being avoidable. If much of the cost relates to staff and vehicles that remain available, immediate cash savings may be smaller.

{{ include_html("snippets/analisis-de-empresas/europa/air-liquide/coste.html", anim_shell="on") }}

Delivered volume also changes the interpretation. A reduction in distance achieved by delivering less gas may raise cost per tonne. Similarly, consolidating deliveries can save distance while requiring more inventory at customer sites. The assessment needs to observe full supply cost, punctuality and availability. The customer may bear some of the cost removed from the carrier’s accounts.

A commercial test would compare areas or periods with equivalent demand, distances, products and capacity. It would record tonnes delivered, kilometres, visits, urgent deliveries, delays and planning cost. The baseline could be a fixed route adjusted for tank levels and rules known to the team. If the model improves distance without increasing incidents and the net balance remains positive after including its costs, there would be evidence in favour of its use.

## Where prediction ends

A consumption forecast becomes less reliable when orders change, a customer is interrupted or recent readings are missing. A tank reading may be out of date because of connectivity problems. In such cases, the planner needs to recognise uncertainty and have an alternative procedure available. Decision quality depends on how these cases are resolved and how much additional work they require.

Errors should be measured by horizon. A forecast for tomorrow and one for the following week serve different decisions. Average error can hide unexpected consumption that generates urgent trips. An assessment should record the cost of those episodes and compare errors that produce excess capacity with those that threaten continuity of supply. The value of reducing an error depends on its commercial consequences.

The same reasoning applies to production. An alternative based on operating rules can work well when demand and prices are stable. The twin may contribute more in periods of variation where several compatible options exist. Establishing that difference would require comparing similar periods and retaining the previous benchmark. Simultaneous improvements to equipment or procedures may explain part of the observed result.

Air Liquide’s sources describe predictive tools, network models and AI applications. The public information reviewed does not attribute every Jurong decision to a particular technique or identify one model shared by production and distribution. Optimisation tools, business rules and professional judgement can work together. For economic analysis, the question is which decision changed and why.

## Digital infrastructure with its own cost

Connecting assets requires equipment, communications, data quality and maintenance. An initial deployment may concentrate integration and training expenses. Expansion into new areas can reuse some of the work and require new connections. Cost per connected tank depends on the number of assets that remain available and how long they are used.

In an industrial network, continuity of service limits the windows for changing systems. Human supervision may be more intensive when a new tool is introduced or extended to assets with different characteristics. Recording the time teams spend reviewing recommendations and resolving discrepancies would be useful. An hour freed from planning can become capacity to serve more customers, even when labour expenditure does not fall immediately.

The division of responsibilities deserves contractual attention. A software supplier may maintain a platform while the operator remains responsible for local data and service decisions. An update may require review by engineering and logistics teams. The budget should identify initial costs, recurring expenses and the cost of adding a new plant or route. The communications reviewed publish no complete cost account per SIO centre or IBO deployment.

The value of reusing a platform also depends on the ability to change it. A company needs to know which historical data it can transfer, who maintains integrations and how much work replacing a component requires. These questions affect total cost over several years. A solution that is inexpensive during a trial may require more resources when extended to a network with heterogeneous data.

## Reading the 2026 figures carefully

In the third quarter of 2026 Air Liquide reported revenue of €7.259 billion, up 10% as published and 3% on a comparable basis. Industrial Merchant grew 5% on a comparable basis. The comparison excludes currency, energy and significant scope effects. The acquisition of DIG Airgas and other portfolio changes affect the reading of published figures. Commercial growth does not identify how much value comes from IBO or SIO centres. [Third-quarter results][q3]

The BEYOND plan combines growth, profitability and capital allocation objectives. The company aims for a recurring return on capital employed above 11% in 2030, as defined in the plan. To assess AI’s contribution, it would be useful to observe results by activity before linking them to a group target. Industrial investment, prices, demand and acquisitions can move the aggregate return. [BEYOND plan][beyond]

In December 2026 Air Liquide announced a long-term supply agreement for Generation Steel’s future Collie steel mill in Western Australia. The agreement envisages an on-site production facility that the company will build, own and operate. The announcement mentions automated operation and predictive maintenance. The planned supply may avoid certain transport journeys, but the facility is future and the announcement gives no realised saving. The physical location of supply can change the economics before any model is considered. [Collie agreement, 18 December][collie]

## The recommendation the operator turned down

A scheduling system proposes shifting production to a plant with cheaper electricity. The shift supervisor knows that the road the tanker would take is closing that night and rejects the change. How would that decision show up in the savings calculation? Keeping only the chosen route loses the chance to identify the information the system lacked.

[Air Liquide’s AI charter](https://www.airliquide.com/sites/airliquide.com/files/2026-05/group-artificial-intelligence-charter.pdf#page=1) calls for human oversight and accountability. In dispatch, one way to implement that principle would be to record the original plan, when it changed, the reason and the outcome of the delivery. Those records could help distinguish interventions that prevent a missed delivery from those that preserve a familiar route despite a cheaper alternative.

The company describes another example of allocating attention. In its [innovation report](https://www.airliquide.com/stories/integrated-annual-report/innovating-and-our-customers-and-patients), it explains how it identifies patients with sleep apnoea at risk of giving up treatment from the first week of therapy. In both settings, a prediction changes where people spend their time. In gas distribution, the outcome to check is whether intervening early allowed the team to deliver on time without an emergency trip.

In [the first half of 2026](https://www.airliquide.com/group/press-releases-news/2026-07-28/h1-2026-results-acceleration-second-quarter-air-liquide-combines-growth-continuous-performance), the group reported nearly €300 million in efficiencies and a year-on-year increase of 110 basis points in operating margin, excluding energy and PPA effects. To isolate the possible contribution of dispatch, I would compare similar routes subject to the same service requirements and add the cost of extra mileage and emergency deliveries to the electricity bill. A well-founded override can look like poor adoption and still be the most valuable decision of the shift.

## The test that would decide expansion

Jurong shows an application where a representation of the network helps choose between production options and engineers participate in the decision. Canada shows a distribution chain with connected tanks and trucks and a dispatcher using suggestions. SIO centres and IBO offer ways to extend capabilities. Each case needs a denominator matching the decision under evaluation.

In production, the comparison should publish kWh per tonne for equivalent products, effective energy cost and availability. In distribution, kilometres per tonne delivered, punctuality, urgent visits and cost per delivery would establish whether a shorter route improves the full service. The assessment would gain credibility by separating the effect of new equipment, changes in demand and human decisions.

For group strategy, the most useful figure would be realised net benefit per deployment over a defined interval, with implementation and maintenance costs. Results should include units unable to use the tool and periods when the previous method was used. A sustained comparison would help establish whether benefits grow with scale or local adaptation absorbs much of the saving.

The planner at the start needs to deliver gas on time and understand the cost of the decision. A more accurate forecast can help make a better choice. Value is confirmed when the network delivers a comparable volume with fewer resources, preserves availability and covers the cost of technology. Repeating that calculation across different areas and conditions would turn an industrial promise into a verifiable result.

## Also in the collection

- [Inditex: from inventory coordination to the virtual fitting room](../01_inditex.md)
- [Iberdrola: AI in the electricity grid](../02_iberdrola.md)
- [Explore all company analyses](../index.md)

[urd]: https://www.airliquide.com/sites/airliquide.com/files/2026-04/air-liquide-2025-universal-registration-document-eaccessible.pdf#page=50
[urd217]: https://www.airliquide.com/sites/airliquide.com/files/2026-04/air-liquide-2025-universal-registration-document-eaccessible.pdf#page=217
[urd68]: https://www.airliquide.com/sites/airliquide.com/files/2026-04/air-liquide-2025-universal-registration-document-eaccessible.pdf#page=68
[fy]: https://www.airliquide.com/group/press-releases-news/2026-02-20/2025-record-performance-and-confident-its-transformation-dynamic-air-liquide-confirms-its-growth
[merchant]: https://www.airliquide.com/group/activities/industrial-merchant
[kl]: https://www.airliquide.com/group/press-releases-news/2018-01-23/air-liquide-continues-its-digital-transformation-opening-new-remote-operation-center-southeast-asia
[jurong]: https://www.airliquide.com/sites/airliquide.com/files/2018/12/10/transcript.pdf#page=9
[ibo]: https://www.airliquide.com/ibo-harnessing-power-digital
[ai]: https://www.airliquide.com/stories/shareholding/discover-boursolive-webinar-involving-individual-shareholders-promises-ai
[agm]: https://www.airliquide.com/sites/airliquide.com/files/2026-05/answers_to_written_questions_submitted_prior_to_2026_agm.pdf#page=27
[ibo21]: https://www.airliquide.com/sites/airliquide.com/files/2022-03/air-liquide-2021-universal-registration-document.pdf#page=67
[beyond]: https://www.airliquide.com/group/press-releases-news/2026-10-05/beyond-air-liquide-accelerates-lasting-value-creation-new-strategic-plan-2030
[q3]: https://www.airliquide.com/group/press-releases-news/2026-10-29/q3-2026-results-air-liquide-accelerates-driven-sales-growth-and-launch-its-strategic-plan
[collie]: https://au.airliquide.com/air-liquide-supply-industrial-gases-generation-steels-collie-steel-mill
