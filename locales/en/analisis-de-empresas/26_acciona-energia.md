---
title: "ACCIONA Energía · How much wind power can an existing line take?"
description: "What separates a trial without intervention, commissioning and electricity delivered to the Chilean grid."
date: 2026-12-03
date_modified: '2026-12-26'
lang: en
seo_title: "ACCIONA Energía · How much wind power can an existing line take?"
video_date: 2026-12-21
video_takeaways:
  - "A line’s limit depends on conductor temperature."
  - "Regulation was disabled during the March trial."
  - "The 239 GWh estimate comes without a published time frame."
---

# ACCIONA Energía · How much wind power can an existing line take?

{{ include_html("snippets/analisis-de-empresas/acciona-energia/laboratorio.html", anim_shell="on") }}

*Evidence cut-off · 21 December 2026*

On 19 March 2026, the Chilean electricity operator's records noted trial operations at the Tolpan Sur and San Gabriel wind farms. The automated scheme on the Charrúa–Mulchén corridor could observe conditions and calculate its response. Regulation and disconnection functions were disabled during the trial. For an electricity seller, the distinction is decisive. A signal anticipating a constraint makes it possible to see it coming. Additional electricity reaches the buyer only if the grid can accommodate it and the equipment operates within its limits. [Coordinador Eléctrico Nacional, EAF 137/2026, p. 121][A8]

In August, ACCIONA Energía announced the commissioning of the Transfer Control Automation System, or ACT, on two 220 kV sections between Mulchén, Santa Clara and Charrúa. The company said the project would increase transmission capacity in the area by 60% and allow an additional 239 GWh of wind generation to be integrated. It presented the project as an application of artificial intelligence. The announcement published no series of figures for additional electricity already delivered. [ACCIONA Energía, ACT announcement, 6 August 2026][A1]

Several decisions lie between the trial and the income. The operator must determine how much power the line can carry safely, what to do if the grid changes and how much generation would otherwise have been constrained. The recovered electricity then has to be valued under each generator's commercial arrangements. The question about AI sits within that process. What calculation does a learned model perform, and how much does it add to engineering control that can already calculate thermal limits?

## A company exposed to wind, the grid and price

Corporación Acciona Energías Renovables began trading in July 2021 under the ticker ANE. Its business is to generate and sell renewable electricity. At 30 June 2026, ACCIONA, S.A. was its majority shareholder. On 17 December the boards of both companies approved a common merger plan under which the parent would absorb the subsidiary. The proposal requires the relevant approvals, with the shareholders' meetings planned for April 2027. The end of the separate listing is conditional on completion of the merger. The operating figures that follow refer to ACCIONA Energía as it was structured during the reporting period. [Start of trading][A2] · [ACCIONA Energía, 1H26 accounts, p. 13][A3] · [ACCIONA, filing with the CNMV, 17 December][A12]

A plant may have sufficient wind and available machines yet produce less than the resource would allow. The grid must carry electricity to points of consumption and remain secure in the event of contingencies. When export capacity is insufficient, some available generation is curtailed. The effect on the producer also depends on sales contracts, the price in each hour and the rules governing constraints. [ACCIONA Energía, 2024 memorandum, p. 35][A4]

The fleet includes wind farms in Spain and assets in other countries. In Spain, ACCIONA Energía was already describing in 2017 how it scheduled production using its own wind, water and solar radiation models. The CECOER control centre coordinated installations across several markets. The Chilean corridor poses a different question from resource forecasting. Even with a perfect forecast, the operator needs to know whether electricity can flow through the grid safely. [ACCIONA Energía, visit to CECOER, 2017][A5]

<figure>
  <img src="/assets/images/acciona-energia/rubio.jpg" width="1440" height="957" loading="lazy" decoding="async" alt="Wind turbines on the wooded ridge at Serra de Rubió">
  <figcaption><strong>Serra de Rubió, Catalonia.</strong> This photograph illustrates wind generation in Spain. The transfer control system discussed below operates on transmission lines in southern Chile.<br><small><a href="https://commons.wikimedia.org/wiki/File:Molinos_de_Rubi%C3%B3.jpg">Jennifer Vera Martín · Wikimedia Commons</a> · 2016-11-26 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

## Trial and commissioning

The Chilean project is registered with the Coordinador under number NUP 3598. In March 2023 ACCIONA Energía Chile Holdings responded to observations on the transfer limit, response time and system redundancy. The response explains that the scheme dynamically calculates how much generation would need to be disconnected following certain contingencies. It also provides for power regulation to limit the disconnection and for independent backup. The permissible limit depends on the state of the line and environmental conditions. [ACCIONA Energía to the Coordinador, response of 23 March 2023, pp. 1–6][A7]

The thermal calculation helps explain the mechanism. A conductor heats up with current and loses heat to its surroundings. Temperature and the conditions considered allow an estimate of how much power can be carried before the design limit is reached. The documentation describes direct temperature measurements and a thermal balance under IEEE 738. It also explains how the effect of changing generation on power flows is estimated, taking account of the grid configuration. These are physical calculation and electrical control tasks that can be described without machine learning. [ACCIONA Energía to the Coordinador, pp. 3–6][A7]

A percentage increase does not mean the same additional power is available at every hour. The 2023 response gives examples in which the permissible overload duration changes with the prior loading and ambient temperature. More demanding conditions leave less time to act. The system must respect the approved constraints and protection coordination. Effective capacity may also vary when a line is out of service or export routes change. [ACCIONA Energía to the Coordinador][A7] · [WPD, letter to the Coordinador, January 2024, p. 1][A11]

The March 2026 records place Tolpan Sur and San Gabriel in the first stage of testing. The operator explicitly records that regulation and disconnection were disabled. This trial stage allows the intended behaviour to be observed without enabling those actions. It does not measure the electricity the plants injected thanks to them. The April records include work to load protection settings at Santa Clara and Mulchén. These are implementation milestones preceding the August announcement. [Coordinador, EAF 137/2026, p. 121][A8] · [Coordinador, EAF 182/2026, pp. 115–116][A9]

In August, the company attributed validation through simulations to the University of Santiago de Chile and the Coordinador. It also noted the participation of transmission operators and other generators, including Enel Green Power and WPD. The Coordinador announced approval of implementation and commissioning following assessments and tests. Operating a shared corridor requires coordination of responsibilities among generators, installation operators and the system coordinator. [ACCIONA Energía, ACT announcement][A1] · [Coordinador, commissioning communication][A13]

{{ include_html("snippets/analisis-de-empresas/acciona-energia/ensayo-y-puesta-en-marcha.html", anim_shell="on") }}

## Safety has to hold in every contingency

ACCIONA Energía announced that the ACT had entered service on two 220 kV transmission sections and said it increases transmission capacity by 60%. [The system account](https://www.acciona.cl/actualidad/noticias/acciona-energia-ia-transmision-electrica) says it was validated through simulations with the University of Santiago and the National Electric Coordinator. It does not publish how many scenarios were tested or what share kept operation within safe limits.

{{ include_html("snippets/analisis-de-empresas/acciona-energia/umbral-operativo.html", anim_shell="on") }}

The control room must decide how to respond when temperature, wind generation or line availability changes. ACT monitors conditions and calculates actions in advance to prevent overloads. Simulation approval shows that contingencies were tested, but it is not an operating series with real wind, sensor failures and simultaneous constraints. In a critical situation, an action that permits more transmission is useful only if it preserves safety limits and gives the operator a clear route to intervene.

An evaluation should list contingencies, severity, inputs, calculated action, thermal limit and operator decision. The denominator would be all predefined test scenarios, separated into single and combined contingencies. The primary rate would be cases within the limit divided by scenarios tested, comparing the prior system with ACT under identical conditions. The record should also include overrides, late alarms and cases with insufficient data. The announcement mentions validation but does not provide these rows or make the result reproducible.

The chart is a hypothetical safety check across one hundred contingency scenarios. Its starting point and ACT outcomes are teaching assumptions, not the announced test results. One additional case can matter if failures do not rise, but an aggregate gain could hide a rare, high-impact contingency. If ACT improves average transfer while a critical case exceeds limits, the decision should prioritise that case and retain safeguards. Results by contingency class, human intervention, availability and electricity actually delivered would change the thesis. Those data would distinguish design validation from an operating benefit.

## Where artificial intelligence comes in

The company describes the Chilean project as AI-based digitalisation. Its announcement refers to processing large volumes of data to forecast and optimise transfers. The 2023 technical response identifies physical equations, control logic and the proposed protections. The documentation reviewed contains no specification identifying a learned model, its training data, its output or the point at which it enters the decision. The verifiable classification of the mechanism is automated control with thermal calculation and protections. The specific contribution of a learned model remains open. [ACCIONA Energía, ACT announcement][A1] · [2023 technical response][A7]

A learned model might, for example, estimate a variable from historical data when no direct measurement is available. To establish that this happens in Chile, one would need to identify what it estimates, how it is validated and what the control system does when the estimate fails. The public documentation for the case does not establish that particular function. A temperature or wind forecast would need to be checked against subsequent measurements and against the physical or statistical method that would otherwise be used.

The distinction has economic consequences. Installing sensors and communications can improve the available information. Dynamic thermal calculation can make use of conditions that a fixed limit treats conservatively. Automation can respond to contingencies under approved rules. Each change can create value independently. If all are introduced together, the increase in capacity of the whole system cannot allocate that value among measurement, calculation, automation and learning.

The comparator matters. Against a static limit, a system with up-to-date thermal information may allow more transfers. Against the same thermal and control system, the value of a learned function would be only the additional difference it produces within the same constraints. If conventional calculation achieves the same result, the energy benefit attributable to the model would be small or zero, even if the overall project remained useful.

## WindBrain offers a different kind of evidence

ACCIONA Energía has described a use of machine learning in its wind business. In its 2020 sustainability report it presented WindBrain as a project to detect operating anomalies, analyse wind turbine behaviour and predict remaining useful life for predictive maintenance. The table explicitly identifies big data, machine learning and AI. In the same section SolarBrain is linked to detecting photovoltaic operation outside expected parameters and optimising production. [ACCIONA Energía, 2020 sustainability report, p. 32][A14]

WindBrain's task makes the expected role of the model easier to see. An anomalous pattern may flag a component for inspection. A forecast of remaining life may help determine when to schedule an intervention. The output needs to be checked against the actual condition of the equipment and maintenance procedures. Value may come from avoiding an unplanned shutdown, reducing an unnecessary visit or choosing a work window with less lost production. An alert alone cannot establish that outcome until what happened next is known.

{{ include_html("snippets/analisis-de-empresas/acciona-energia/mecanismo.html", anim_shell="on") }}

The 2020 source describes the objective and technology, but provides no public sample from which to calculate how many failures WindBrain avoided. Nor does it link the programme to the Chilean ACT. The comparison helps distinguish the tasks. WindBrain concerns machine behaviour. The ACT manages transfers and contingencies on a shared grid. Better maintenance can increase generation availability without changing a line's limit. Better export capacity can allow more electricity to be sold without changing a turbine's mechanical condition.

The 2021 registration document also describes CECOER's cognitive system, combining big data, machine learning and AI with diagnostic support and automation. The company reported an increase from 1,500 to 2,000 MW manageable per technician and a reduction in average resolution time from 12 to six minutes compared with SCADA-based operation. In 2020 it reported resolving 60% of management incidents remotely. The indicators describe the system and its combined operation. They do not identify the sample or isolate the effect of machine learning. [ACCIONA Energía, 2021 registration document, pp. 99 and 117][A6]

The human role changes with the task. In maintenance, a technician needs to interpret the alert, review the asset's condition and coordinate an intervention where appropriate. In a grid, operating rules and backups form part of a safety system whose approval and oversight involve the Coordinador. An evaluation of value should retain reviews, decisions and manual interventions. A shorter average time can coexist with complex incidents requiring more local work.

## From megawatts to megawatt-hours

The announced 60% refers to transmission capacity. The 239 GWh express an amount of energy that could potentially be integrated. Moving from power to energy requires knowing how long generation is available and how much would otherwise have been constrained. A corridor can have additional headroom without using it if there is no wind or another constraint prevents the electricity from being carried. In some hours the headroom may be particularly valuable because high production coincides with congestion.

The announcement compares 239 GWh with the annual consumption of around 100,000 households. That equivalence helps put the volume in perspective. The note gives no explicit period for the 239 GWh estimate or description of the reference scenario. It does not identify the initial limit in MW, the hours of congestion or the production distribution used to calculate the increase. The comparison with annual household consumption does not by itself establish the calculation's time horizon. [ACCIONA Energía, ACT announcement][A1]

An energy estimate needs a trajectory of generation and constraints. Suppose a hypothetical corridor has 120 MW of wind power available for ten hours and the previous limit allows 100 MW to be exported. A 20 MW restriction each hour would amount to 200 MWh over the period. If authorised control allows 115 MW to be exported during those same hours, 150 MWh would be recovered and 50 MWh would remain constrained. All 15 MW of extra capacity are used throughout those ten hours.

In another ten hours of the example, 80 MW is available. The previous 100 MW limit already allows all production to be exported. Additional control recovers no energy in that interval. If authorised capacity falls because of thermal conditions or an outage, the difference must be recalculated. These figures are illustrative and do not represent the limits of the Chilean corridor.

{{ include_html("snippets/analisis-de-empresas/acciona-energia/viento.html", anim_shell="on") }}

The economic calculation depends on price. If the 150 MWh recovered are sold at an assumed net price of €50 per MWh, they would yield €7,500 before system costs. If the attributable share of communications, maintenance and operating costs over that period totals €3,000, €4,500 would remain before initial investment and other contractual adjustments. Assessing the full investment would require accumulating revenues and costs over its useful life and considering when they occur.

{{ include_html("snippets/analisis-de-empresas/acciona-energia/capital-publicado.html", anim_shell="on") }}

If excess generation occurred during only two of the ten hours, with the same power differences, 30 MWh would be recovered. At €50 per MWh that would be €1,500. With the same €3,000 period cost, the balance would be negative by €1,500 before investment. The example shows why the frequency of congestion and available wind matter as much as the announced capacity percentage.

{{ include_html("snippets/analisis-de-empresas/acciona-energia/coste.html", anim_shell="on") }}

Even with identical MWh, income can change if the recovered hours have different prices or a contract specifies another settlement. The benefit to the electricity system may include displaced thermal generation and lower emissions. To translate that into ACCIONA Energía's result, one would need to know what volume belongs to its assets, who bears the cost and how benefits are shared with other participants. The announcement does not break down those items.

## What subsequent results show

In the first nine months of 2026 ACCIONA Energía reported total production of 20,746 GWh and consolidated production of 18,558 GWh, up 3.9% on the latter basis. The average captured price fell 8.1% to €57.3 per MWh. The report mentions generation curtailment, weather and the commissioning of new plants when explaining differences from expectations. It also points to favourable margins in the Chilean power purchase agreement portfolio. [ACCIONA Energía, 9M26 report, pp. 5 and 8][A10]

These figures aggregate different assets and markets. January to September includes months before and after the August announcement. The report does not separate additional MWh from the ACT or provide a series of avoided curtailment for Tolpan Sur or San Gabriel. Nor does it identify the cost of the scheme within the change in average price. Using consolidated growth to measure effectiveness would attribute changes in resources, portfolio and availability to the project when they have other causes.

Grid works are another possible explanation for variations. In January 2024 WPD warned that planned outages for works could alter export routes and constrain wind farms connected to Mulchén and Río Malleco. Comparing two months requires distinguishing such topology changes from the effects of the scheme. Higher injection after commissioning may coincide with better wind conditions or a line returning to service. [WPD, letter to the Coordinador, 2 January 2024, p. 1][A11]

The public documentation search up to the cut-off yielded no series of actual activations, duration of actions, attributable additional energy or itemised ACT costs. The records of tests and works establish implementation steps. Subsequent measurement would require data on available generation, constrained and injected energy, and the restrictions in force. Periods when the system was unavailable would also matter.

## A test to separate the contributions

The evaluation would start by reconstructing comparable operating intervals with the same wind, topology and availability conditions. A supervised replay would estimate what would have happened under the previous limits and what dynamic thermal calculation with the ACT allows. Safety rules would have to be maintained in both scenarios. Additional energy would be calculated as the sum of differences in permissible power actually used over each interval.

Measuring an AI contribution would require a third comparison. First, the learned function and its inputs would have to be identified. Its output could then be compared with the conventional alternative, keeping measurements and constraints the same. If the function cannot be identified, the test can still estimate the effect of the complete automated scheme. The conclusion about machine learning would remain unresolved.

The action log would show how often control intervened, for how long and with what consequences for generators. The operator would also need to assess incidents, availability and compliance with limits. A reduction in curtailment accompanied by more safety problems would require the expansion to be reviewed. Responsible staff need enough information to investigate deviations and apply approved procedures when a measurement or system becomes unavailable.

{{ include_html("snippets/analisis-de-empresas/acciona-energia/prueba.html", anim_shell="on") }}

The economic calculation would value recovered MWh at the applicable price or contract rate and deduct implementation, operating and maintenance costs. It would separate each generator's result from the value to the system. For WindBrain, the equivalent test would follow alerts through to inspections, confirmed failures, interventions and production preserved. In both cases, counting signals measures activity. Following decisions and their consequences makes it possible to assess the business outcome.

## Back to Tolpan Sur and San Gabriel

The March records establish one concrete point. Both wind farms participated in a trial in which regulation and disconnection functions were disabled. In August the company announced commissioning of the project, with a projected increase in capacity and an estimate of wind energy that could be integrated. Approval and testing are necessary steps towards operation. Establishing how much energy was actually recovered requires following the hours of production and the corridor's constraints.

For ACCIONA Energía, the opportunity lies in turning available resource into electricity sold under safe conditions. Thermal calculation, communications and control provide an identifiable mechanism. The company also has documented experience with machine learning in wind maintenance. Knowing how much a learned model adds to the Chilean ACT requires a description of that function and a comparison of results. The difference between the estimated 239 GWh and the energy subsequently measured will be one of the keys to assessing the project.

## Also in the collection

- [How operational alerts are measured at another group company](21_acciona.md)
- [What separates a forecast from a grid operator's instruction](23_redeia.md)
- [The distinction between validating a signal and operating with it](06_endesa.md)

[A1]: https://www.acciona-energia.com/es/actualidad/noticias/proyecto-inteligencia-artificial-amplia-capacidad-transmision-electrica-sur-chile
[A2]: https://www.acciona.com/updates/news/acciona-energia-admitted-trading-spanish-stock-exchanges
[A3]: https://www.cnmv.es/webservices/verdocumento/ver?e=AHB2OYVr%2BbGAzPaTwEXCtruKYjeWlFXD4OJE7g86xFH1xVx9TYwe6nqlQTLZolJy#page=13
[A4]: https://www.acciona-energia.com/content/dam/energiacom/media/5trld5s3/acciona-energia-ecp-programme-update-2024-information-memorandum-final.pdf#page=35
[A5]: https://www.acciona-energia.com/es/actualidad/noticias/presidente-ree-visita-cecoer
[A6]: https://www.acciona-energia.com/content/dam/energiacom/media/glifpe0w/registration-document.pdf#page=117
[A7]: https://cartas.coordinador.cl/download_saved_file/641d9eef3563574d8ddf3296#page=3
[A8]: https://www.coordinador.cl/wp-content/uploads/2026/04/EAF-137-2026.pdf#page=121
[A9]: https://www.coordinador.cl/wp-content/uploads/2026/05/EAF-182-2026.pdf#page=115
[A10]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7B54d6923c-aff6-4e40-a936-40003044f0ba%7D#page=8
[A11]: https://cartas.coordinador.cl/download_saved_file/659584a73563571f86128f13#page=1
[A12]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7B0ad47c78-4738-4ea1-80a3-7cdb200a14ab%7D
[A13]: https://es.linkedin.com/posts/coordinador-el%C3%A9ctrico-nacional_automatismo-charr%C3%BAa-mulch%C3%A9n-220kv-activity-7505990305742217216-nQB3
[A14]: https://www.acciona-energia.com/content/dam/energiacom/media/m0aen41k/sustainability-report-acciona-energia-2020.pdf#page=32
