---
title: Cerro Verde · More ore and a hundred kilos less copper
seo_title: Cerro Verde · More ore and a hundred kilos less copper
description: Cerro Verde modelled the trade-off between ore throughput and copper recovery. How should we read the team's reported gain of up to 6.5%?
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- What if the plant speeds up but recovers a smaller fraction?
- In 2022, Cerro Verde explained how it used AI to study that balance.
- The authors describe recovery estimates every three hours.
---

# Cerro Verde · More ore and a hundred kilos less copper

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/laboratorio.html", anim_shell="on") }}

**Research cut-off · 22 December 2026**

A concentrator processes a thousand tonnes of ore in one hour. Copper accounts for 0.5% of its weight, so five tonnes of the metal enter the plant. At 90% recovery, 4,500 kilos of copper end up in the concentrate.

Now we speed up the plant. It takes in 1,100 tonnes of the same grade, but recovery drops to 80%. Out come 4,400 kilos. In this hypothetical example, moving 10% more ore has cost the crew a hundred kilos of copper in an hour.

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/cobre.html", anim_shell="on") }}

## How much concentrate contributes

Peruvian miner Cerro Verde reported revenue of $4,728.3 million in 2025 and gross profit of $2,166 million. Revenue in 2024 had been $4,238.3 million. [Financial statements, PDF page 10](https://www.cerroverde.pe/pdf/Estados-Financieros-2025.pdf#page=10).

<figure>
  <img src="/assets/images/cerro-verde/contexto.jpg" width="720" height="480" loading="lazy" decoding="async" alt="Satellite view of the two Cerro Verde pits and the tailings pond to the north">
  <figcaption>Cerro Verde seen from Landsat 8 on 19 November 2016. The tailings pond lies north of the two pits. Some of the copper ends up there. Operators need both the mass and the copper grade of the tailings to measure that loss.<br><small><a href="https://commons.wikimedia.org/wiki/File:Cerro_Verde_mine_Peru.jpg">NASA · Landsat 8, Operational Land Imager</a> · <a href="https://commons.wikimedia.org/wiki/Template:PD-USGov-NASA">Public domain (US)</a></small></figcaption>
</figure>

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/cuentas.html", anim_shell="on") }}

Copper concentrate contributed $3,885.3 million, about 82% of revenue. [Note 14, page 53](https://www.cerroverde.pe/pdf/Estados-Financieros-2025.pdf#page=53) reveals something that sales figures alone would miss. Pounds sold on that line fell from 874 million to 805 million while revenue rose. To assess the plant it helps to return to physical units.

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/ventas.html", anim_shell="on") }}

### Freeport’s cheque and the money reaching the mill

There are three ways to find an investment figure next to Cerro Verde’s name. The first is to follow the shareholder. In May 2026 [Freeport purchased two million shares for US&#36;107 million](https://www.sec.gov/Archives/edgar/data/831259/000083125926000051/fcx-20260930.htm). Its holding went from 55.08% to 55.66%. For the buyer this is an investment in the company. The engineer running the concentrator cannot issue a purchase order for instruments against those US&#36;107 million.

Also in May the miner arranged a five-year revolving credit facility for US&#36;350 million. In the same filing Freeport says Cerro Verde had no borrowings outstanding on that facility at 30 September. Having credit available can reduce the need to hold cash for urgent repairs. Counting the whole limit as money that entered the mill would anticipate both the drawdown and the purchase.

The third approach follows payments by the mine itself. [In 2025 Cerro Verde spent US&#36;388.4 million on property, plant and equipment](https://www.cerroverde.pe/pdf/Estados-Financieros-2025.pdf#page=13), up from US&#36;345.8 million in 2024. It also capitalised US&#36;381.6 million in stripping costs, the work of removing material to access ore. Both lines absorb resources. A camera, an analyser and a pump upgrade would compete with very different projects in those accounts.

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/capital-publicado.html", anim_shell="on") }}

To estimate investment in the recovery model I would open each concentrator’s asset register and look for the extra instrumentation required by the project. I would add time spent by metallurgists, analysts and operators reviewing trials and the cost of maintaining the software afterwards. If a sensor already served routine operations, I would charge only the adaptation. The cited financial statements leave this AI-specific figure open.

## Four opportunities per shift

In a [paper published in October 2022](https://revistamineria.com.pe/mineria/541/), Cerro Verde’s Hugo Escobar and Aldo Aliaga explained how they used machine learning to model the relationship between throughput and recovery. The team estimated recovery every three hours, four times per shift. It also found that the first concentrator was more sensitive to throughput changes than the second. [The authors’ technical account](https://revistamineria.com.pe/tecnico-cientifico/uso-de-inteligencia-artificial-en-la-optimizacion-de-la-produccion-de-concentrados-de-cobre-%E2%80%93-sociedad-minera-cerro-verde).

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/turno.html", anim_shell="on") }}

The authors describe output rising from roughly 32,000 pounds of copper an hour to about 34,000. They report gains of up to 6.5% during a project that also involved physical and operational changes. The two rounded averages imply 6.25%. The reported peak and the change between averages answer different questions. [Team results and conclusions](https://revistamineria.com.pe/tecnico-cientifico/uso-de-inteligencia-artificial-en-la-optimizacion-de-la-produccion-de-concentrados-de-cobre-%E2%80%93-sociedad-minera-cerro-verde).

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/planta.html", anim_shell="on") }}

To find out whether speeding up pays today, I would measure each concentrator separately. I would compare shifts working ore of similar grade and hardness and record which recommendations the operator accepted. How many extra pounds per hour did the plant recover after allowing for downtime?

### What three hours of ore can contain

There is a way to obtain an initial benchmark independent of shift logs. [Table 10.2 of the technical report filed with the SEC](https://www.sec.gov/Archives/edgar/data/831259/000083125925000006/a2024trscerroverde-finalxp.pdf#page=36) estimates long-term concentrator copper recovery at 90% for primary sulphides and 85% for secondary sulphides. It also distinguishes a third ore type, transitional material. The interactive example uses only the first two to isolate blending.

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/decision.html", anim_shell="on") }}

With twenty kilograms of copper in primary sulphides and eighty in secondary, the benchmark is 18 plus 68, or 86 kilograms. With eighty in primary and twenty in secondary, it is 72 plus 17, or 89. Recovering 88 kilograms beats the first by two and falls one short of the second. The three kilograms between benchmarks come entirely from the origin of the metal.

The correct weight here is contained copper. Mix five hundred tonnes of rock grading 0.6% with another five hundred grading 0.3% and the scale gives each an equal share. The assay assigns three tonnes of copper to the first lot and one and a half to the second. The first needs twice the weight in aggregate recovery. That check avoids rewarding a shift for receiving a larger share of favourable feed.

Reserve estimates summarise years of operation and cannot set a target for three in the afternoon. Their use here is to identify a missing input. To evaluate the actual interval I would ask the lab to reconstruct the ore type reaching each line, its share and the uncertainty around it. If a stockpile blends several deliveries I would use a range of possible compositions and show the shift lead whether the recommendation changes within it.

## What comparison with Escondida reveals

In the Escondida collaboration documented by [BHP](https://www.bhp.com/es/news/media-centre/releases/2023/05/bhp-and-microsoft-use-ai-to-lift-escondida-copper-recovery), plant signals support recommendations to operators. At Cerro Verde the three-hour interval changes what I would ask of a model. If feed changes before the next estimate, even a good prediction for the previous block can lose its value. I would compare the actual interval between decision and feed change.

### The competitor changing the grind

There is another route to extracting more metal from installed equipment. In Peru [Anglo American reports incorporating coarse particle recovery at Quellaveco](https://www.angloamerican.com/our-portfolio/our-products/copper). The technique allows a coarser grind to be considered and some waste to be discarded earlier. A manager allocating funds could seek two offers, one for tuning existing conditions more frequently and one for changing the particle size the next stage can handle.

I would send both teams samples from the same deliveries and request cost per additional payable kilogram of copper. For prediction software I would include the hours operators retain the existing setting. For the physical change I would include line downtime during installation. A small gain starting next week could pay for itself before the higher-capacity alternative finishes installation.

### When the winning plant loses on average

Consider two campaigns of equal duration in which the concentrators receive two types of ore. With assisted adjustment, the first recovers 91% of the copper from the easier type and 86% from the harder one. The second, using the previous method, gets 90% and 85%. Within each type the first plant wins by one point. These hypothetical rates are chosen to make the arithmetic easy to follow.

Now give the first plant only a fifth of its copper in the easier type and the second plant four fifths. For every hundred kilograms of copper entering each plant, the first recovers 18.2 plus 68.8, a total of 87 kilograms. The second adds 72 and 17 and delivers 89 kilograms. Management’s ranking would reward the plant that lost both individual comparisons.

If next quarter’s mine plan splits copper evenly between the two types, the relevant comparison becomes 88.5 against 87.5. That extra point would be my starting hypothesis for the budget. Selecting weights before the trial makes it possible to establish at the end how much the result changed with the mining plan and how much with each concentrator’s performance.

One condition remains before taking the calculation seriously. Both concentrators must have processed enough of each type under comparable conditions. If only one received difficult ore throughout a campaign, I would ask for another observation window before assigning the second plant a rate nobody could measure. A missing comparison deserves a place in the investment report.

## The value of payable copper

A tonne of concentrate contains only some copper. I would price the change from settlement records with payable content, deductions and extra processing costs. The calculation uses additional payable copper tonnes against normal scheduling and holds sales terms fixed.

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/contraste-economico.html", anim_shell="on") }}

At 160 tonnes margin after support reaches $18,000. A cost increase of $112.50 per tonne consumes it. I would check energy and reagents in accelerated intervals, including material treated again.

### The second settlement from the same shift

In [its production process description](https://www.cerroverde.pe/procesos-productivos), Cerro Verde explains how a dedicated plant separates molybdenum from copper. The company describes the reagents used and how it packs molybdenum concentrate for export. Selling two products from the same feed requires checking whether a setting that recovers more copper also changes what reaches the second plant.

The earlier technical table illustrates the difference. It estimates long-term molybdenum recovery of 55% for primary sulphides and 52% for secondary. For this calculation the weights must be rebuilt from each lot’s molybdenum content. Using the copper proportions in the diagram would assume the two metals always occur in the same ratio.

Suppose the plant in the US&#36;18,000 margin example forgoes sales of 600 kilograms of payable molybdenum, each contributing US&#36;25 after avoidable costs. That leaves US&#36;3,000. If an extra US&#36;4,000 in reagents is needed, the shift finishes a thousand dollars below its starting point. To prevent double counting I would check whether the copper cost per tonne supplied by finance already deducts credits for other metals.

## When the sample arrives after shift change

The metallurgist would date sampling and laboratory results separately. I would preserve the reading actually available to the operator. A historical evaluation feeding in final assays can make recovery look predictable when nobody knew it at decision time.

I would bring together the sampling lead and the keeper of the command history. I would select one recommendation that went unused and another acted on within a minute. For each I would reconstruct the last grade visible on screen, the one later published for that material and the value used in training. If training received the final result of a sample still on its way to the lab, the model solved an easier task than the operator faced.

That reconstruction may reveal that the best improvement is a scheduling change. A sample taken ten minutes before a setting update may arrive too late. Moving collection an hour earlier could make the result useful at the price of representing older feed. I would compare the error from using an old sample with the cost of waiting for a new one while the mill runs. The answer depends on how much the blend changes in an hour.

## A recommendation waits for its check

Cerro Verde’s paper describes a recovery baseline estimated every three hours and an interface where operators could accept, reject or review a recommendation. [The PERUMIN 35 paper](https://app.ingemmet.gob.pe/biblioteca/pdf/PERM35-496.pdf#page=1) also says instruments were monitored for anomalies and recommendations depended on other implementation work. A forecast is not produced metal: the decision must wait for a balance and a sample tied to the same period.

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/umbral-operativo.html", anim_shell="on") }}

At a concentrator, a model can forecast tonnage and recovery while the laboratory sample is still on its way. If the team attributes a shift outcome to an earlier setpoint without reconciling feed, grade, circuit inventory and saleable concentrate, it may celebrate an improvement that only reflects a different ore mix or line allocation. The time link between recommendation and sample determines which part of the decision can be assessed.

The chart proposes one hundred operating recommendations, all from comparable periods. When the file does not retain sample and shift IDs, assume 58 can be matched to a final check and 42 remain unreconciled. If time, shift and laboratory sample are linked automatically, 79 become verifiable and 21 still await balance close. If feed by concentrator and circuit tonnage are also retained, 94 can be checked against the outcome and 6 remain pending. These are hypothetical recommendations, not the paper’s figures or an AI success rate.

The gate for studying a production effect would be at least ninety reconciled recommendations before using the result to scale the model. At 58, I would not fund expansion; first fix the record. At 79, I would keep the tool as decision support and limit conclusions to measured variables. At 94, a replication campaign can be designed for one concentrator and a defined ore type, but the six unresolved cases must stay in the denominator. This is an evidence-quality decision, not a machine-performance result.

The technical paper reports up to 6.5% more copper pounds after more than a year of operation and says concentrate quality was not lost. It attributes the result to a process combining models, variable review, anomaly detection and professional interaction. To assess a repeat, I would ask for processed tonnes, recovery, grade and payable pounds by period, plus overrides and sensors out of service. I would hold the C1/C2 feed split constant. If the gain disappears after matching ore mix and availability, I would not fund more automation until the plant change is understood.

## The tonne still in the circuit

When comparing shifts I would reconcile opening and closing intermediate inventory. Drawing down the circuit can raise concentrate output for hours without improving recovery from new feed. The next shift then has to rebuild inventory.

### What the shift leaves in the tanks

Imagine fifteen tonnes of contained copper entering over three hours and fourteen leaving in concentrate. Apparent recovery is 93.3%. Over the same period copper inventory inside the circuit falls by one and a half tonnes. Removing that drawdown leaves adjusted output of 12.5 tonnes for interval comparisons, or 83.3% of feed. This approximation assumes the inventory change can be valued on the same basis as recoverable product.

To close the physical balance I would check that the other 2.5 tonnes actually left in waste or other identified streams. Tank contents are estimated from level, slurry density and assay. An error in any of the three can resemble a recovery gain when divided by the few tonnes processed in a short interval. Extending the period until tanks finish at similar levels reduces that dependence.

[Freeport’s report on Cerro Verde tailings facilities](https://fcx.com/sites/fcx/files/documents/sustainability/Cerro_Verde_tailings_disclosure_report.pdf#page=11) identifies the three pits and the operation’s different treatment routes. The person reconciling the balance needs to know which route took each load from the mine. If some material went to leaching early in the week, that change belongs in the record before computing what the concentrators could have recovered.

## A different ore campaign

I would reserve a campaign of different hardness to check recommendation stability. I would report known-ore results separately from time until useful advice resumes after transition.

### Water availability in Arequipa

The [Cerro Verde and Sedapar partnership](https://www.cerroverde.pe/cerro-verde-y-sedapar-formalizan-alianza-estrategica-para-el-desarrollo-sostenible-de-arequipa-291) includes expansion conditional on exceeding treatment capacity at La Enlozada. It contemplates an extra 1,200 litres a second at an estimated US&#36;419 million under the Works for Taxes scheme. This is a sanitation project contingent on demand. The announced capacity is not automatically available to the mill and the investment does not measure the cost of setting its pace.

In plant trials I would fix each shift’s available fresh supply and the volume returned from previous processing. Two shifts can reach identical total consumption from very different sources. I would record a recommendation requiring more recovered water than available as infeasible even if the metallurgical calculation was right. Operations would decide on extending the trial with approval from water and tailings managers.

## Recovery must be compared with equivalent ore and water conditions

The concentrate-optimization case must separate process-control effects from changes in ore entering the circuit. [Cerro Verde’s proposed environmental modification](https://www.cerroverde.pe/pdf/Material-informativo-segunda-MEIA-D-2025.pdf#page=3) calls for increasing concentrator capacity from 408,000 to 420,000 tonnes per day and adding 500 litres per second of treated wastewater without increasing freshwater requirements. A grinding or reagent change may raise recovery but also increase energy, tailings or water use.

[The 2024 annual report](https://www.cerroverde.pe/pdf/Memoria-Anual-2024-y-anexos.pdf#page=49) reports an average reuse of 1 cubic metre per second from La Enlozada and average inflow of 1.81 cubic metres per second at that plant. [The sustainability report](https://www.cerroverde.pe/assets/img/publicaciones/reporte%20de%20sostenibilidad%202024-FINAL.pdf#page=132) distinguishes permitted surface, groundwater and treated-water supplies. That matters because a higher-tonnage campaign is not comparable if recycled-water share, ore hardness or head grade changes. The baseline must include mineralogy and water conditions, not just tonnes milled.

An operating trial could follow comparable ore lots by hardness, copper and molybdenum, assigning operating hours to the adjusted control and reference. [The water-management section](https://www.cerroverde.pe/ministro-de-energia-y-minas-realiza-visita-a-cerro-verde-en-arequipa-311) places La Enlozada within a system of reservoirs, treatment plants and conveyance infrastructure. [Cerro Verde’s innovation example](https://www.cerroverde.pe/cerro-verde-recibe-su-onceava-patente-de-indecopi-por-innovacion-en-su-proceso-productivo-244) shows that mechanical maintenance changes can also shorten an intervention before changing the process model.

I would publish copper and molybdenum recovery, concentrate grade, tons per hour, kWh per ton, freshwater and treated-water cubic metres, and metal lost to tailings. If recovery improves without shifting those costs or weakening safety, expand to another comparable campaign. If it rises only on more favourable ore, do not attribute the difference to control. If capacity or water is the real limit, prioritize debottlenecking and recycling before buying another optimization layer. To make the comparison repeatable, each shift should retain head and tailings samples with timestamps, mine face and estimated hardness. The lab can verify grade and metallurgical recovery before the calculation is closed. I would also compare pump and cell availability because a partial outage changes hourly throughput without any model change. If the gain requires more reagent, include its price and resulting residue. Higher recovery at the cost of more energy or water may be a valid choice, but it should be shown as an explicit trade-off rather than cost-free efficiency. The operator should keep the reference circuit and the adjusted setting under the same ore campaign when possible. Otherwise the attribution remains a directional signal, not proof of the control change.

## The limit of annual extrapolation

I would multiply observed gains by annual hours meeting comparable conditions. Scheduled downtime and periods with no production flexibility because of water constraints would be excluded even if estimates continue.

[Freeport’s technical report](https://www.fcx.com/sites/fcx/files/documents/operations/TRS-CerroVerde.pdf#page=53) gives a reason to question a site average. C1 has one comminution line, where rock is broken into smaller pieces. C2 has two and entered service in late 2015 with a design capacity of 240,000 tonnes a day. If a single line is unavailable for part of a shift, the mix of material processed across the site can change substantially. Before assessing a recommendation I would reconstruct which lines were available in each of the four intervals.

Suppose C1 recovers 80 of every hundred kilograms of copper it receives and C2 recovers 90. Equal copper inputs yield 85% overall. If C2 receives three quarters of the metal, recovery rises to 87.5% with each plant performing exactly as before. Reallocating feed can be an economic achievement in its own right. For an assessment of the team tuning each concentrator I would produce a second calculation holding the feed split constant.

One more boundary matters. [The site profile](https://www.fcx.com/operations/south-america) also lists leaching facilities with capacity of about 200 million pounds a year. I would keep that circuit on a separate line when reconciling project output with mine production. A capacity figure also tells us little about pounds actually produced during the trial hours.

For budgeting I would keep three outcomes open. If both concentrators improve on comparable ore and settlement preserves the margin, I would fund a longer campaign on both. If only C1 responds, I would restrict expansion to its most sensitive hours and retain C2 as a reference while it remains comparable. If the gain disappears once inventories and molybdenum sales reconcile, I would invest first in sampling and balances. That last choice also informs whether to accelerate the next time a thousand tonnes of rock arrive.
