---
title: "Colonial SFL · Measuring savings from fan motor upgrades"
description: "Motor replacement, controls and evidence of savings in two office buildings."
date: 2026-12-03
date_modified: '2026-12-27'
lang: en
seo_title: "Colonial SFL · Measuring savings from fan motor upgrades"
video_date: 2026-12-21
video_takeaways:
  - "The pilot changed motors and controls together."
  - "Savings depend on the comparison equipment."
  - "Keep comfort constant to isolate the contribution of prediction."
---

# Colonial SFL · Measuring savings from fan motor upgrades

{{ include_html("snippets/analisis-de-empresas/colonial-sfl/laboratorio.html", anim_shell="on") }}

**34 · IBEX 35 and artificial intelligence · Evidence cut-off 21 December 2026**

A facilities manager receives a proposal to replace the motors supplying and extracting air in an office building. The supplier promises to adapt operation to demand. To decide whether it is worthwhile, the manager needs to know how much electricity the motors currently use, what airflow they deliver and whether occupants will continue to receive the required service. Lower consumption can result from more efficient equipment, fewer operating hours or a change in building use.

Colonial reported average energy savings of 36% after replacing motors in air-handling units in two buildings, Diagonal 682 in Barcelona and Miguel Ángel 11 in Madrid. The case published in 2023 describes work by Colonial and Future Motors. A3E's profile gives supply and extraction results and annual estimates. The documentation allows us to examine the change in the motors tested. It does not assign a specific share of the saving to an artificial intelligence model. [Colonial, Future Motors pilot][C1] · [A3E, project profile][C2]

The distinction matters when comparing a new intervention with the controls already in place. If most savings come from replacing an old motor, modern equipment with conventional regulation could capture a substantial share. If prediction allows better adjustment without reducing comfort, that additional effect can also be measured. These investment decisions have different costs and require different tests.

## What changed in the two offices

In air-handling units, supply delivers air to spaces and extraction removes it. The motors contribute to the electricity used for this operation. Required airflow varies with building conditions and ventilation requirements. Changing speed can change consumption, although the effect also depends on system resistance and the time spent in each operating mode.

<figure>
  <img src="/assets/images/colonial/madrid.jpg" width="1440" height="1080" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Office façade at Miguel Ángel 11 in Madrid">
  <figcaption><strong>Miguel Ángel 11, Madrid.</strong> One of the two pilot buildings. The 2009 photograph predates the motor replacement.<br><small><a href="https://commons.wikimedia.org/wiki/File:Edificio_Miguel_%C3%81ngel_11_%28Madrid%29_01.jpg">Luis García (Zaqarbal) · Wikimedia Commons</a> · 2009-02-09 · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · Resized and recompressed</small></figcaption>
</figure>

A3E's profile reports a 39.3% reduction for the Barcelona supply motor and 33.9% for extraction. For Madrid it gives 38.3% for supply and 33.8% for extraction. The overall 36% figure comes from Colonial's communication. The profile also gives annual energy estimates for the motors. It does not explain a weighting that would unambiguously reconstruct the overall average. [C1] · [C2]

Comparing motors requires their baseline consumption. A motor going from 10,000 to 6,000 kWh saves 4,000 kWh, or 40%. Another going from 2,000 to 1,400 saves 600 kWh, or 30%. Combined savings would be 4,600 out of 12,000 kWh, approximately 38.3%. The arithmetic mean of the percentages would be 35%. This hypothetical example shows why baseline consumption is needed to calculate an aggregate percentage.

The public profile gives no measurement interval, occupancy during the trial or equivalence of airflow before and after. It also provides no test in which the same motor alternates between conventional and predictive control. The reported result applies to the replacement package described. Assessing expansion requires separating changes in equipment, regulation and conditions of use.

## The company operating the portfolio

Colonial was founded in 1946 to manage property assets. In the 1990s it shifted towards prime office rentals, and in 2004 it acquired SFL, gaining a presence in Paris. The absorption of Société Foncière Lyonnaise was registered on 1 October 2025. The listed company became Colonial SFL, SOCIMI, S.A., and retained ticker COL and ISIN ES0139140174. [Colonial history][C3] · [BME, company name][C4] · [CNMV, merger registration][C5]

In the nine months to September 2026, the company recorded €310.5 million in rental income against €295.7 million in the same period of 2025. It reported growth of 5%, or 4% on a like-for-like portfolio basis. In Madrid it linked part of the growth to Madnum entering operation. In Barcelona it highlighted higher rents and occupancy at several assets. The Madrid figure includes income from the Spanish residential business. [Colonial SFL, 9M26 results][C6]

{{ include_html("snippets/analisis-de-empresas/colonial-sfl/capital-publicado.html", anim_shell="on") }}

These figures provide context for investment in building systems. The landlord earns rental income and may bear maintenance, refurbishment and management costs. Occupants may pay for some utilities through service charges or their own contracts. The financial effect of an improvement depends on who pays for electricity and how costs are shared. Rental income does not measure the motors' electricity savings or ED-I's return.

## A baseline changes the percentage

A Southern California Edison study shows how strongly the choice of baseline matters. In 2018 it evaluated a 3 HP nominal switched reluctance motor with a software-controlled inverter for fans in a commercial air-conditioning unit. The study combined laboratory and field tests with annual energy forecasts for its service territory. The installation and conditions differ from Colonial's. [Southern California Edison, ET15SCE1330][C7]

In the laboratory-based forecast, table 26 uses 10,611 annual kWh for the fixed-speed induction baseline, 5,932 for induction with a variable-frequency drive and 5,261 for the evaluated motor. Against the first baseline, the reduction is about 50%. Against the motor with a drive, the difference is 671 kWh, approximately 11% of 5,932. The fixed-speed laboratory baseline was calculated assuming the fan would consume 125 W less without the frequency controller. These are annual estimates derived from testing and operating assumptions.

{{ include_html("snippets/analisis-de-empresas/colonial-sfl/avisos.html", anim_shell="on") }}

The study also presents a field-based forecast of 57% against the fixed-speed motor. That comparison uses another installation and different operating data. Results depend on fan size, external pressure, schedules and heating and cooling loads. Applying 50%, 11% or 57% to Colonial's offices would be unwarranted. The study illustrates how a speed-controlled baseline can substantially reduce the incremental saving attributed to replacement.

The comparison also does not identify an AI contribution. A software-controlled inverter can execute defined regulation without a model forecasting occupancy or comfort. To evaluate a predictive function, the team would need to know its inputs, the decision it changes and the behaviour of the same equipment under conventional regulation. The pilot sources publish no such comparison.

## From alerts to comfort forecasts

In 2018 Colonial described Smart Building System as software for monitoring installations, planning work and managing alerts. Its 2022 report presented ED-I, formerly PROPNET, as a platform bringing information together to manage buildings and client needs. Described capabilities include measuring comfort and forecasting needs from behaviour patterns. The company illustrates sensors by zone observing temperature, relative humidity and CO₂. [Colonial, Smart Building System][C8] · [Colonial, 2022 integrated report][C9]

The example raises a specific decision. If a zone is occupied earlier than usual, a system could anticipate demand and adjust air conditioning within permitted conditions. To determine whether it helps, the team would record what was expected, what happened and what adjustment was made. Forecast accuracy would be measured over defined periods and zones. The effect on consumption would require comparing results with an existing control rule under equivalent conditions.

The ED-I Colonial SFL app listing published by Aerin Sistemas describes authorised access to environmental data, consumption, occupancy and tools such as plans, alarms and maintenance. Availability depends on user profile and building modules. The listing identifies the application and its stated functions. It gives no model accuracy rate and does not establish which buildings have automatic adjustments enabled or who approves control changes. [Aerin Sistemas, ED-I Colonial SFL][C10]

Monitoring can help even when a recommendation is not executed automatically. A technician can review an alarm, check the equipment and decide whether to change a setpoint. In that workflow, both time to resolve the incident and energy consumed matter. If staff override a recommendation for comfort reasons, the intervention belongs in the record of results.

## Meters, models and buildings

At the end of 2025, Colonial reported that its energy management system monitored 2,876 electricity meters in Spain. Including other energy sources, water and environmental sensors, it counted 11,622 variables. It also reported 23 Spanish buildings modelled for energy and environmental simulation, eight in Barcelona and fifteen in Madrid. The models incorporate variables such as indoor and outdoor temperatures, occupancy and internal loads. [Colonial SFL, 2025 sustainability report, pp. 74–76][C11]

{{ include_html("snippets/analisis-de-empresas/colonial-sfl/edificios.html", anim_shell="on") }}

Each figure has a different unit. A building may contain many meters and variables. The number of modelled buildings also does not indicate how many use a predictive function in daily operation. Establishing that coverage would require linking each model to its installations, activation date and the decisions it actually controls.

The report distinguishes the Spanish deployment from the initial steps planned in France for Biome, Cézanne Saint-Honoré and 92 Champs Élysées. The proof of concept was planned for the first quarter of 2026. The company noted differences among French assets that made sensor installation harder to standardise. It also described the use of Deepki for managing and tracking sustainability data in France. The 2025 report alone does not establish execution or results of the later trial. [Colonial SFL, digitalisation in France][C12]

## Portfolio consumption has a different scope

In 2025 the group reported energy consumption of 151,115 MWh against 144,256 MWh in 2024, an increase of 5%. On a comparable basis, the increase was 3%. The report attributes some of the change to new assets and acquisitions, including Madnum in Spain, and greater use of some properties. Refurbishment of Scope and Condorcet temporarily reduced consumption in France. The company also cites less favourable weather, with colder winters and hotter summers. [Colonial SFL, 2025 sustainability report][C13]

The total includes different energy sources and building uses. In some assets, the company directly controls only common areas and estimates consumption by tenants whose data it cannot access. The sustainability table indicates that 23% of reported electricity consumption is estimated. This matters when comparing small changes between years. The portfolio figure cannot be treated as a reading of the pilot motors.

A consolidated increase is compatible with a specific intervention having reduced a piece of equipment's consumption. Consumption could also fall because occupancy declined without any improvement in ventilation efficiency. To separate these possibilities, the team should retain building-level series, the comparable scope and operating conditions. Published data do not break out ED-I costs or savings attributable to its forecasts.

## A test that can disprove additional savings

To assess expansion, I would choose a unit where electricity and airflow can be measured reliably. I would maintain required ventilation conditions and contractual comfort limits. I would compare three situations where the installation allows this safely. The first would be the old equipment under its usual control. The second would be the modern motor with conventional regulation. The third would be the same modern motor with the predictive function enabled.

The comparison between the first and second would estimate the effect of the equipment change and available conventional regulation. The difference between the second and third would allow the incremental contribution of prediction to be studied. If the function cannot be isolated, the result must remain attributed to the installed package. There would be no basis for assigning a specific share to the model.

I would record airflow, pressure, motor electricity, outdoor temperature, schedules and occupancy. In occupied zones I would measure minutes outside agreed temperature, humidity and air quality conditions. I would also log staff interventions and sensor failures. I would compare periods of similar demand and alternate modes when equipment and operating rules permit. The energy measure could be kWh per volume of air delivered, alongside total consumption during the period.

Suppose, hypothetically, that during equivalent periods the old equipment uses 10,000 kWh and the modern motor with conventional regulation uses 7,000. With the predictive function, consumption is 6,500 kWh. Replacement and conventional control reduce consumption by 3,000 kWh against the initial baseline. The additional function reduces it by another 500 kWh, or 7.1% against the modern equipment's 7,000 kWh. Total savings are 3,500 kWh, or 35% against the old baseline. These figures do not describe Colonial's buildings.

{{ include_html("snippets/analisis-de-empresas/colonial-sfl/consumo.html", anim_shell="on") }}

The outcome would be favourable only if service is maintained. If predictive mode supplies less air than required or increases minutes outside comfort limits, lower electricity use does not demonstrate an acceptable improvement. If the 500 kWh difference disappears after adjustment for weather and occupancy, the hypothesis of additional savings would remain unsupported. A short sample may also leave too much uncertainty for a decision. In that case I would extend observation before expanding the control.

## Energy use per hour of building operation

Colonial reported average energy savings of 36% after replacing motors in the air-handling units at Diagonal 682 and Miguel Ángel 11. The figure belongs to those buildings and to the installed solution as a whole. [Colonial’s announcement identifies both buildings and the reported average saving](https://www.colonial-sfl.com/blog/colonial-alcanza-un-nuevo-nivel-de-eficiencia-energetica-de-la-mano-de-future-motors).

{{ include_html("snippets/analisis-de-empresas/colonial/umbral-operativo.html", anim_shell="on") }}

The percentage can change when building load changes. A motor consumes less when it runs fewer hours or serves a less occupied area. Attributing a difference to the installed solution requires comparing periods with equivalent service, not just adding up bills before and after. Temperature, humidity and indoor-air quality requirements must also be maintained. Using less energy by sacrificing comfort would not show an efficiency improvement.

The chart uses a teaching normalisation per thousand operating hours. It assumes the conventional motor consumes 10,000 kWh on that common basis. Three assumed consumption levels for the installed motor are compared: 6,400, 7,500 and 9,000 kWh. They imply reductions of 36%, 25% and 10%. Only the first matches Colonial’s reported average. The other two show how the decision could change if savings erode with schedules, filters, load or control tuning. These are not readings from the two buildings.

A test should record each motor’s kWh and operating hours, alongside cooling demand, occupancy and outdoor conditions. A before-and-after comparison would need to normalise those variables and keep only intervals with complete data. If possible, the same equipment should alternate conventional and predictive control under identical comfort rules. That would help separate a motor improvement from the incremental contribution of software.

The economic calculation needs verified savings multiplied by the marginal electricity price, less integration, maintenance, sensors and review. An average reduction is not automatically cash for Colonial. In some contracts the tenant pays for energy directly, or costs are passed through in another way. If normalised savings hold across seasons and cover costs borne by the owner, the investment gains support. If savings fall once hours and load are matched, the 36% figure is not enough to justify expansion or attribute the outcome to AI.

## Checking whether the result holds

A trial of a few days may coincide with low occupancy or mild temperatures. A simple schedule could then work almost as well as a more elaborate forecast. The result could differ on days with abrupt changes in occupancy. I would separate periods by ventilation demand and external conditions to see where the difference appears. I would reserve later weeks to check the result against data not used to tune the control.

I would also check measurement quality. Motor electricity must be measured at the same point in all three modes. If the drive uses energy, that consumption must be included consistently. Airflow needs a common measurement reference and suitably calibrated sensors. A filter change or a change in network pressure can alter the power required to move the same air. Logging maintenance helps interpret a difference that appears during the trial.

Comfort requires observations in occupied zones. An average building temperature can hide a meeting room receiving too little air. I would review time outside agreed limits by zone and incidents reported by users. If technicians change setpoints to resolve them, I would retain that change in the record. An average energy reduction accompanied by more incidents may require control revisions before expansion.

Finally I would distinguish the observed effect from its uncertainty. If comparable periods produce highly variable differences, I would report the observed range and expand the sample. If prediction improves results only in one zone or season, I would limit the conclusion to those conditions. To project annual savings I would use expected hours in each operating mode and state which inputs come from observations and which from assumptions. The annual forecast would still need subsequent verification against actual consumption.

## Who controls the building determines who captures the saving

The value of an efficient motor depends on who controls the equipment, who pays for electricity and what service must be maintained. Colonial reported average energy savings of 36% after replacing conventional motors in air-handling units at two buildings. That case shows a measured improvement for those units, but it does not isolate the effect of predictive control or establish a portfolio-wide result. The physical decision was to replace motors so their output could adapt to each building’s needs. [Colonial’s energy policy](https://www.colonial-sfl.com/sites/default/files/uploaded-files/2026-01/EN_Politica%20Energias%20Renovables%2016.12.2025.pdf) extends that mechanism by calling for automation, control and consumption monitoring, alongside phased improvements at asset level.

Scale matters because an office is not one load. [The corporate responsibility page](https://www.colonial-sfl.com/en/corporate-responsibility-esg) describes Colonial’s certified properties, energy monitoring and efficiency objectives. Operating systems also include lighting, climate control and maintenance. [The company’s sustainable office description](https://www.colonial-sfl.com/en/blog/how-be-sustainable-office) presents automatic lighting and air-conditioning controls, so a motor is one part of the system that determines comfort and cost. [Its energy-intensity commitment](https://www.colonial-sfl.com/en/blog/reducing-energy-intensity-commitment-number-1-colonials-sustainability-decalogue) lists equipment replacement, automated controls, LED lighting and on-site solar as measures. Those alternatives can improve performance without an advanced predictive feature.

Cost allocation creates an important counterfactual. If the landlord funds the equipment while a tenant pays its own electricity bill, part of the operating saving may accrue to the occupier while Colonial bears capital and maintenance costs. Shared building supplies can create a different incentive. Before assigning value to digital control, the measurement boundary, tariff, occupancy schedule and service cost must be fixed. A percentage saving without those limits is not the owner’s return.

A useful test compares similar units over equivalent seasonal periods. It should hold temperature, airflow and operating hours constant while tracking energy per occupied area, failures, comfort and maintenance expense. If adaptive control improves on an efficient motor with conventional scheduling, the incremental contribution can be measured. If both produce the same consumption and service quality, the simpler alternative may be sufficient. Colonial’s published case does not provide that comparison or split costs between landlord and occupier.

## What cost must the improvement recover?

With the preceding assumptions and an illustrative price of €0.20 per kWh, the additional 500 kWh would be worth €100 in the period. The 3,000 kWh associated with replacement and conventional regulation would be worth €600. To decide on the predictive function, compare those €100 with its incremental licence, integration, maintenance and supervision costs. If it costs €140 during the same period, the incremental balance would be negative by €40 before other effects.

{{ include_html("snippets/analisis-de-empresas/colonial-sfl/coste.html", anim_shell="on") }}

For the whole project I would add motor purchase and installation, electrical adaptations and expected maintenance. I would spread initial costs over the expected useful life and compare energy-price and operating-hour scenarios. If replacement was already necessary at end of life, the economic reference would be a viable conventional replacement. An avoided repair cost could be relevant and would require its own record.

Contractual allocation also changes the return. If the tenant pays for electricity, direct savings may accrue to the tenant while the landlord funds the equipment. If the expense is passed through a service contract, the applicable terms need checking. A reduction in kWh does not automatically become higher rent. Supporting that effect would require evidence on leases, occupancy or prices that separates it from other building characteristics.

The final decision requires two traceable results. The first is energy savings with equivalent service and comfort. The second is the net cost to each party over the investment horizon. Colonial's pilot provides an observation about replaced motors, and the ED-I documentation describes management capabilities. A test with the same equipment and different controls would establish whether the predictive function adds enough value to justify its cost.

{{ include_html("snippets/analisis-de-empresas/colonial-sfl/motores-y-control.html", anim_shell="on") }}

## Also in the collection

- [Data centre capacity, operation and rents](25_merlin.md)
- [What a plant-level ventilation figure covers](27_grifols.md)
- [Instrumentation and maintenance decisions](29_enagas.md)

[C1]: https://www.colonial-sfl.com/blog/colonial-alcanza-un-nuevo-nivel-de-eficiencia-energetica-de-la-mano-de-future-motors
[C2]: https://media.timtul.com/media/web_asociacion3e/2022%20Folleto%20Finalistas%20premios_vfinal_20240927110748.pdf#page=29
[C3]: https://www.colonial-sfl.com/sobre-nosotros
[C4]: https://www.bolsasymercados.es/dam/descargas/regulacion/renta-variable/bolsa-madrid/notas/2025/cambio-de-denominacion-inmo-colonial-aviso.pdf#page=2
[C5]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7B7d64a657-eb18-4c24-845f-5a36a7452065%7D
[C6]: https://www.colonial-sfl.com/sites/default/files/uploaded-files/2026-11/Resultados%20Trimestrales%203T%202026_1.pdf#page=4
[C7]: https://turntide.com/wp-content/uploads/2024/10/et15sce1330_software_controlled_motors_task_11_final.pdf#page=57
[C8]: https://www.colonial-sfl.com/blog/smart-building-system-software-de-colonial-la-gestion-de-oficinas
[C9]: https://www.colonial-sfl.com/sites/default/files/uploaded-files/2023-05/COLONIAL_2022_ESP_web_10.pdf#page=164
[C10]: https://apps.apple.com/fr/app/ed-i-colonial-sfl/id6741692508
[C11]: https://www.colonial-sfl.com/sites/default/files/uploaded-files/2026-02/Informe%20de%20Sostenibilidad%202025_Colonial%20SFL_Inf%20PwC_0.pdf#page=74
[C12]: https://www.colonial-sfl.com/sites/default/files/uploaded-files/2026-02/Informe%20de%20Sostenibilidad%202025_Colonial%20SFL_Inf%20PwC_0.pdf#page=79
[C13]: https://www.colonial-sfl.com/sites/default/files/uploaded-files/2026-02/Informe%20de%20Sostenibilidad%202025_Colonial%20SFL_Inf%20PwC_0.pdf#page=82
