---
title: 'Repsol and AI: from demand forecasting to an order decision'
description: How Repsol applies forecasting and optimisation to shop orders, and what the evidence says about human intervention and economic impact.
date: 2026-12-03
date_modified: '2026-12-27'
lang: en
seo_title: "Repsol and AI: from demand forecasting to an order decision"
video_date: 2026-12-21
---

# Repsol and AI: from demand forecasting to an order decision

{{ include_html("snippets/analisis-de-empresas/repsol/laboratorio.html", anim_shell="on") }}

**10 · IBEX 35 and artificial intelligence · Evidence cutoff 21 December 2026**

A service station is preparing its fresh-food order for the next few days. The manager receives a proposal for quantities. She knows that a change in the weather may alter traffic and that a late delivery could leave some products unsold before expiry. She can accept the proposal or change the quantities. The decision has two possible costs. Ordering too much increases write-offs, while ordering too little can leave the shelf empty when the customer arrives.

This is an illustrative situation. In September 2026 Repsol described a suggested-order system combining demand forecasting and optimisation. According to the article, 85% of proposals are accepted unchanged and another 14% are accepted with quantity adjustments only. The company presents the system as support for the manager, who can incorporate local context. The figures describe how the recommendation is handled. To know whether it improves the order, we need to observe subsequent stock, lost sales, write-offs and working time. [R1]

**Our interpretation.** The opportunity is to spend less time preparing repetitive orders and focus attention on exceptions. High acceptance can indicate a useful proposal. It can also indicate that the system reproduces familiar rules or that proposals are accepted without a thorough review. The result depends on what happens when demand departs from the forecast and how much correction costs.

The favourable hypothesis is that forecasting and human review jointly reduce stockouts and write-offs while reducing minutes per complete order. The alternative explanation is that the digital workflow speeds up data entry without materially changing inventory or total cost. The test should compare similar stations and items over a defined period. [R1]

## Other digital decisions came before the order

**Company statement.** Repsol and the Barcelona Supercomputing Center date the start of their collaboration to 2007. Caleidoscopio applied computing to the formation of seismic images for exploration. The 2009 report identifies IBM, 3DGeo, Stanford and BSC as project partners. In its 2017 report Repsol describes the launch of Waylet for mobile payments at stations. These are different processes with different users and outcomes. [R10][R10], [R12][R12], [R13][R13]

<figure>
  <img src="/assets/images/repsol/estacion.jpg" width="1280" height="960" style="width:100%;height:auto" loading="lazy" decoding="async" alt="A Repsol service station in Spain">
  <figcaption><strong>Repsol service station, 2024.</strong> The photo shows the shop setting. It does not establish whether this station uses suggested orders.<br><small><a href="https://commons.wikimedia.org/wiki/File:Spain_Gas_Station.jpg">DgOlsen · Wikimedia Commons</a> · 2024-04-07 · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Recompressed</small></figcaption>
</figure>

A seismic image helps interpret the subsurface. A payment application records a commercial transaction. Neither precedent establishes that its code or data feed the suggested-order system. Their strategic importance is that they show a long relationship with technology and two kinds of capability developed in different businesses.

**Company statement.** The 2025 management report dates the start of the Digital Programme to 2017. The ARiA page, updated in August 2026, dates the first wave to 2018–2022 and the second to 2023–2027. In 2023 the generative AI competence centre announcement described the second wave with a 2023–2025 horizon. The start of the programme and launch of its first wave are different milestones. The extended horizon changes the monitoring period. [R7][R7], [R8][R8], [R14][R14]

The programme includes initiatives that do not necessarily share technology, users or outcome measures. To evaluate suggested orders, it helps to follow the specific commercial decision. Programme scale can facilitate access to resources and knowledge, while the value of each application depends on its use and the costs it introduces.

## Forecasting, proposing and deciding

**Company statement.** The system estimates replenishment needs and generates proposals for products and quantities. Repsol describes predictive and optimisation algorithms. The manager can accept or adjust the recommendation according to station conditions. The company says the system incorporates new data and learns from decisions made at each location. The page does not publish an evaluation of predictive accuracy by category. [R1]

The distinction between forecasting and optimisation clarifies the work. A forecast estimates future demand using available information. An order proposal must also consider stock, supply conditions and operational constraints. The page does not detail all variables or the cost function used. We cannot establish what weight the system gives to availability, expiry or batch sizes.

**Company statement.** Repsol reports around 1,000 items per station and orders two or three times a week. It describes about 900 forecasting models and another 900 optimisation models run each day, plus more than 100,000 product suggestions per month. The main text places the system in more than 800 participating stations. The frequently asked questions refer to more than 900 stations in July 2026. [R1][R1], [R2][R2]

The coverage figures are compatible as thresholds, but the page provides no single count or explanation of whether they refer to the same date. The number of models is different from the number of stations. Product suggestions are different from complete orders or sales. A station can review several items in one order and an item can receive proposals in successive weeks.

The 85% and 14% refer to proposals accepted unchanged and with quantity adjustments only, respectively. The headline calls this “accuracy”. The page does not explain the number of proposals in the denominator, the measurement period or the fate of the percentage remaining after the figures are added. Rounding or other categories may be involved. There is no basis for classifying the remainder as rejections or interpreting 85% as the share of correct forecasts. [R1]

{{ include_html("snippets/analisis-de-empresas/repsol/aceptacion.html", anim_shell="on") }}

**Our interpretation.** In the fresh-food example, the manager might reduce a quantity after learning of a local closure that the system has yet to reflect. She might also increase it for a planned event. These situations are illustrative. The source mentions unexpected demand changes, logistics incidents and extreme weather as cases requiring human judgment. Evaluating an adjustment would require recording its reason and observing the subsequent outcome. [R1]

Unchanged acceptance can save time if the manager quickly checks a suitable proposal. It can also conceal a superficial review. An adjustment may improve the outcome or correct a recurring limitation. Comparing acceptance rates alone would penalise useful adjustments and reward agreement with a proposal even if the product eventually expired.

{{ include_html("snippets/analisis-de-empresas/repsol/pedidos.html", anim_shell="on") }}

## What a manager risks by cutting a fresh food order

Repsol describes a suggested-order system that forecasts demand and optimises products and quantities. A manager can keep the recommendation or adjust it for local conditions. The company reports that 85% of proposals are accepted unchanged and another 14% with quantity adjustments, but it does not publish the denominator or measurement period. [Repsol separates forecasting, proposing and the manager’s decision](https://www.repsol.com/en/energy-move-forward/innovation/artificial-intelligence-service-stations/index.cshtml).

{{ include_html("snippets/analisis-de-empresas/repsol/umbral-operativo.html", anim_shell="on") }}

An acceptance rate does not show whether an order covered demand or left unsold stock. Consider one fresh product and a delivery meant to cover three days. The system hypothetically suggests 32 units. The manager knows about a local condition and considers reducing the order to 24. The chart measures how far each order falls from demand. It does not describe an actual station or a Repsol model output.

If demand ends at 20 units, both orders cover expected sales, although the 32-unit order leaves twelve units and the adjusted order leaves four before accounting for expiry or opening stock. At demand of 30, the suggested order covers sales and leaves two units. The adjustment falls short by six. If demand rises to 40, both orders run out, but ordering 32 covers eight more units than ordering 24. The same adjustment that helps under low demand can hurt service when the peak is absent from the model.

The cost of an error is not symmetrical. Leftover fresh food may become waste. Missing units may mean a lost sale or a customer choosing another product. A comparison needs sales by item and day, opening inventory, deliveries received, expiry dates, observed stock-outs and waste. The manager would need to record why the recommendation changed, so a useful local signal can be distinguished from coincidence.

The test should follow the same product across comparable stations and weeks. Results can be split among proposals accepted, adjusted and rejected, but every group needs a clear denominator and a window long enough to close the sales cycle. Improvement might mean less waste without more stock-outs, or better availability without excess waste. If the acceptance rate changes while those outcomes do not, the evidence cannot establish operational value from suggested ordering.

## Delivery notes change another part of the work

**Company statement.** Repsol is testing a generative AI tool to read delivery notes at some stations. The employee photographs the document with a phone. The tool extracts date, supplier, items and units, and a person reviews and validates the information. The company aims to reduce manual entry and transcription errors. The page presents the system as a test without publishing full coverage or an error rate. [R2]

Reading happens when goods arrive and can affect the stock record. If a unit is read incorrectly, available inventory for the next order may be distorted. Human review can detect discrepancies, although its cost depends on how often documents are difficult and how much reconciliation is required. Fast extraction that leads to many records being redone can consume the initial time saving.

To evaluate the pilot, I would measure correctly reconciled documents, corrected fields, review time and subsequent contacts with the supplier. I would compare similar documents entered through the usual method. The unit would be the correct delivery note from receipt to reconciliation. This test has a different denominator and outcome from acceptance of a suggested order.

## What money can be attributed to the programme

**Documented fact.** In the 2025 remuneration report, “Digital Programme” appears in the annual variable remuneration table with a target of €500 million and an achieved value of €557 million. Its weight is 6%. The table reports a 111% degree of attainment and a 120% achievement level. The note says the value is calculated using the reporting model in force when the target was set. [R6]

{{ include_html("snippets/analisis-de-empresas/repsol/indicador.html", anim_shell="on") }}

The figure indicates that the programme has an economic measure within incentives. The table publishes no reconciliation by initiative or net return specific to AI. It does not allocate a share to shops or Tarragona. The achievement level follows the remuneration scale. Interpreting it as a 120% return would confuse an incentive rule with a relationship between benefit and cost.

**Company statement.** The 2025 management report records more than 1,300 digital initiatives since the programme began in 2017 and more than 75 generative initiatives after two years of the competence centre. It describes a multi-agent platform developed with Accenture, with 34 agents organised into three workflows. Examples include exploration tasks, industrial documentation and commercial support. [R7]

Initiatives, agents and workflows are different units. Their numbers describe the reported scope of work but do not establish uniform adoption or savings per case. The February 2025 agreement with Accenture sought to accelerate adoption of generative and agentic AI. The subsequent report documents the platform. The public data examined cannot allocate the €557 million among its agents or calculate the cost of suggested orders. [R7][R7], [R9][R9]

**Our interpretation.** Reusing infrastructure may reduce the effort of introducing a tool. Cost still depends on integrating catalogues, maintaining data, supervising results and training teams. Staff time and product write-offs matter at a station. In a refinery, operating continuity and the prices of inputs and products dominate another part of the calculation. An aggregate figure cannot replace both evaluations.

## Tarragona's margin needs a different comparison

**Announced objective.** In June 2018 Repsol and Google Cloud announced a project to optimise management of the Tarragona refinery. The release estimated a potential additional $0.30 per barrel refined, which could amount to about $20 million annually for that facility. The formulation was conditional. The source described around 400 variables in the challenge and the intention to reduce resource consumption and improve performance. It published no measured result after implementation. [R3]

The $20 million figure depends on throughput and on achieving the expected improvement. Verifying it would require the incremental margin attributable to changed decisions and the cost of operating the system. Nominal refinery capacity does not guarantee that each barrel receives the same improvement. The effect may vary with crude mix, unit constraints and product prices.

**Documented fact.** In the third-quarter 2026 results, the Spanish refining margin indicator was $36.2 per barrel, compared with $14.0 in the previous quarter and $8.8 in Q3 2025. For January–September it was $20.6 versus $6.7 a year earlier. Repsol explained that refining operating income increased €1,971 million year on year, mainly because of higher middle-distillate and gasoline spreads and a wider heavy-to-light crude spread, partly offset by the kerosene price lag. [R4]

The Spanish indicator covers a different perimeter from the Tarragona refinery. Business operating income has another unit and scope. The report also shows diesel–Brent spreads of $83.3 versus $26.8 per barrel and gasoline–Brent spreads of $44.2 versus $19.6 in Q3 2026 and Q3 2025. These market changes can raise margins without a change in model performance. [R4]

The ECB observed that European diesel refining margins reached around three times their level before the Middle East conflict. Gasoline margins rose until September and weakened in October. The analysis provides context for international prices. Its time and geographic reference differs from Repsol's year-on-year comparison. It cannot establish the causal effect of the Tarragona project. [R5]

**Company statement.** In its 2024 management report Repsol described C43 Twin as a scenario simulation solution designed to monitor processes at the renewable fuels plant in Cartagena. It concerns a different asset and purpose. The description does not establish continuity with the Tarragona project or publish savings attributable to the tool. [R11]

An industrial decision requires knowledge of what an operator can change within safety, quality and capacity limits. An economic recommendation has value when it corresponds to a feasible operating state. If it requires a manoeuvre that cannot be executed, the calculated improvement does not materialise. Evaluating an intervention would require retaining the unit state, alternatives considered and the decision ultimately applied.

## How to test whether the order improves

**Proposed test.** I would select comparable stations and categories and observe them over several weeks. Where feasible, I would randomly assign availability of the assisted or usual workflow while maintaining normal service conditions. If deployment were already widespread, I would document station selection and use comparable periods, recognising the risk of prior differences. I would separate fresh food from long-life products.

{{ include_html("snippets/analisis-de-empresas/repsol/avisos.html", anim_shell="on") }}

The observation unit would be station, item and week. I would record days of availability and stockouts during opening hours. Expiry write-offs would use units received or an equivalent basis defined in advance as the denominator. I would measure time from preparation to order confirmation, including adjustments, reviews and subsequent corrections. I would retain unaccepted proposals and reasons for changes.

I would compare stations with similar demand, assortment and delivery lead times. Weather, promotions and local events can simultaneously change sales and decisions. If a shop changed supplier during the test, I would record it. Observed sales also fail to reveal all demand when an item sells out. Estimating lost sales would require an explicit assumption or additional information.

The economic measure would combine incremental sales margin, write-off cost and staff time. I would avoid counting the same benefit twice. A product that no longer expires can reduce waste cost, while the margin difference depends on whether it sells and what purchase it replaces. I would also assess capital tied up in inventory and emergency replenishment costs.

**Hypothetical example.** In a week, a comparable station spends 120 minutes preparing and correcting orders with the usual method. With assistance it spends 90. If the full cost of time is €18 per hour, the 30 minutes saved are worth €9. If write-offs rise by €6 and incremental technology and review cost is €5, the weekly balance is negative by €2 before changes in sales. These assumptions are illustrative and are not Repsol results.

{{ include_html("snippets/analisis-de-empresas/repsol/coste.html", anim_shell="on") }}

If the system prevented stockouts, the margin on additional sales could change the balance. It would need to be estimated through a comparison accounting for substitution across products and periods. If the manager uses freed time to serve customers, value may appear as better service without a reduction in payroll. The evaluation should distinguish cash savings, released capacity and additional margin.

The favourable hypothesis would lose support if acceptance increased without improvements in availability, write-offs or total time at comparable cost. It would also weaken if benefits were concentrated in stations with particularly good data. A positive result in one group would not justify extending the same cost and performance assumptions to the whole network.

## The cost of reading a delivery note

The document trial needs a separate comparison. I would select delivery notes from similar suppliers and formats and assign their entry to the manual or assisted method. I would measure from receipt to correct reconciliation with inventory. I would count corrected fields, documents requiring another photograph and contacts with the supplier. A misread date can cause a different error from an incorrect quantity.

Cost would include capture, processing, review and correction, as well as inventory integration. If human review detected almost all errors before entry, cost could concentrate in additional minutes. If errors reached the next order, I would record the resulting work and losses. Field extraction accuracy can help diagnose the system, while cost per reconciled document answers the decision about expansion.

## How to test the refining potential

**Proposed test.** For Tarragona I would select operating decisions and comparable periods for one unit or a group of units. I would record current constraints, recommendations, panel operator decisions and actions executed. I would compare yield, energy consumption and incremental margin per barrel processed. I would control for crude mix, product prices, available capacity, outages and operating conditions.

The economic margin should value physical changes at comparable prices. If the diesel spread rises during the trial, the same yield can produce a higher margin. A constant-price comparison would help separate changes in mix and yield from market movements. The actual commercial account would still require realised prices.

I would include computing, integration, maintenance and supervision costs. If a recommendation requires more operator work or an additional shutdown, that cost belongs in the result. Extending the solution to another refinery would require checking which constraints and data can be reused. The potential announced in 2018 would lose support if improvements disappeared after controlling for prices and availability or if complete cost absorbed the benefit.

## How much of the return can one order explain?

The most tempting figure to use in a business case for suggested orders covers a much wider operation and an earlier period. In June 2021, when it announced [plans to market its ARiA platform](https://www.repsol.com/content/dam/repsol-corporate/en_gb/sala-de-prensa/documentos-sala-de-prensa/2021/pr29062021-repsol-to-commercialize-aria.pdf#page=2), Repsol reported returns of up to €300 million from its digital programme through 2020. It linked €150 million of that total to data, analytics and artificial intelligence. Adding the two amounts would count the second one twice and produce a misleading €450 million.

{{ include_html("snippets/analisis-de-empresas/repsol/capital-publicado.html", anim_shell="on") }}

Even the €150 million covers businesses that save money in different ways. A station manager can follow the order, delivery, leftovers at closing time and lost margin when stock runs out. At a plant, a [digital twin of a machine](https://www.repsol.com/es/energia-avanzar/innovacion/gemelos-digitales-aplicacion-industria/index.cshtml) lets an operator test a change in configuration. If the crew replaces a part during a planned shutdown, crediting the model with every hour of that shutdown would inflate the saving. The relevant comparison is with the work the crew had already scheduled.

A store manager has an advantage when testing the recommendation. Two weeks with similar demand can help reconstruct what the usual order would have delivered. The manager also needs the time at which stock ran out. If the last unit sold at noon, afternoon sales can no longer reveal how many people wanted to buy one. An order that was too small can look perfect precisely because the store stopped observing the shortfall.

## What to watch in 2027–2028

**Our scenario — improvement in the complete order.** The combination of proposals and local review could reduce write-offs and stockouts with less time per order. Supporting that interpretation would require results by station and category, including adjustments and their reasons. High acceptance would remain useful for describing use, while the operational comparison would show value.

**Our scenario — limited administrative savings.** Reading delivery notes or preparing proposals could free minutes without materially changing inventory. The improvement would be valuable if the time went to useful tasks and maintenance costs were reasonable. If subsequent corrections consumed those minutes, the hypothesis would need review.

**Our scenario — refining shaped by the market.** High margins could coexist with a small incremental contribution from optimisation. Evidence that would change this reading would be a demonstrated improvement per barrel under comparable conditions, with traceable decisions and costs. The national indicator and Digital Programme value would provide context alongside that test.

**Conclusion · our interpretation.** Repsol publishes a concrete measure of how shop proposals are accepted and describes a separate pilot for reading delivery notes. Its digital programme has an economic expression in incentives, while refining margins also respond to market prices. The next useful test would follow an order from proposal through stock and write-offs, and an industrial decision from recommendation to cost per barrel. That would estimate what work is saved and what additional value remains after operating the system.

## Also in the collection

- [Naturgy and decisions in energy networks](11_naturgy.md)
- [Iberdrola and energy asset operations](02_iberdrola.md)
- [ArcelorMittal and plant decisions](07_arcelormittal.md)

## Sources

- [R1] Repsol, AI at service stations, 16 September 2026.
- [R2] Repsol, frequently asked questions and delivery-note pilot, same page.
- [R3] Repsol and Google Cloud, Tarragona project, 4 June 2018.
- [R4] Repsol, Q3 2026 results, 29 October 2026, printed pp. 2 and 7–8.
- [R5] ECB, refining costs and margins, Chart B.
- [R6] Repsol, 2025 remuneration report, printed pp. 32 and 34.
- [R7] Repsol, 2025 management report, §5.5.
- [R8] Repsol, ARiA.
- [R9] Repsol, strategic collaboration with Accenture, February 2025.
- [R10] Repsol, BSC collaboration, 2015.
- [R11] Repsol, 2024 management report, §2.6, C43 Twin.
- [R12] Repsol, 2009 results, Caleidoscope.
- [R13] Repsol, 2017 report, Waylet.
- [R14] Repsol, competence centre, June 2023.

[R1]: https://www.repsol.com/en/energy-move-forward/innovation/artificial-intelligence-service-stations/index.cshtml
[R2]: https://www.repsol.com/en/energy-move-forward/innovation/artificial-intelligence-service-stations/index.cshtml
[R3]: https://www.repsol.com/es/sala-prensa/notas-prensa/2018/repsol-y-google-cloud-optimizaran-la-gestion-de-una-refineria-con-big-data-e-inteligencia-artificial/index.cshtml
[R4]: https://www.repsol.com/content/dam/repsol-corporate/en_gb/accionistas-e-inversores/rif/2026/rif29102026-repsol-sa-3q-results.pdf#page=10
[R5]: https://www.ecb.europa.eu/press/economic-bulletin/focus/2026/html/ecb.ebbox202607_05~d82730508f.en.html
[R6]: https://www.repsol.com/content/dam/repsol-corporate/es/accionistas-e-inversores/informes-jga/2026/informe-anual-remuneraciones-consejeros-2025-version-accesible.pdf#page=33
[R7]: https://www.repsol.com/content/dam/repsol-corporate/es/accionistas-e-inversores/informes-anuales/2025/informe-gestion-consolidado-2025.pdf#page=47
[R8]: https://www.repsol.com/es/innovacion/digitalizacion/nuestro-modelo/aria/index.cshtml
[R9]: https://www.repsol.com/en/press-room/press-releases/2025/repsol-boosts-strategy-collaboration-accenture/index.cshtml
[R10]: https://www.repsol.com/content/dam/repsol-corporate/en_gb/sala-de-prensa/documentos-sala-de-prensa/NP01042015_Repsol_reafirma_apoyo_desarrollo_barcelona_supercomputing_center_ENG_tcm14-51526.pdf#page=1
[R11]: https://www.repsol.com/content/dam/repsol-corporate/es/accionistas-e-inversores/informes-jga/2025/informe-gestion-consolidado-2024-version-accesible.pdf#page=19
[R12]: https://www.repsol.com/content/dam/repsol-corporate/en_gb/sala-de-prensa/documentos-sala-de-prensa/resultados%202009_ing_tcm14-32712.pdf#page=16
[R13]: https://www.repsol.com/content/dam/repsol-corporate/es/accionistas-e-inversores/pdf/informe_interactivo_2017_tcm13-134159.pdf#page=17
[R14]: https://www.repsol.com/es/sala-prensa/notas-prensa/2023/repsol-crea-primer-centro-competencias-inteligencia-artificial-generativa-sector-energetico-europeo/index.cshtml
