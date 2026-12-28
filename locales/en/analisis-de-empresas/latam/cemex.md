---
title: Cemex · What happened in the Balcones mills
seo_title: Cemex · What happened in the Balcones mills
description: Cemex credits AI with about 93,000 additional tons at Balcones. How to reconcile pilot productivity with electricity per ton and sales.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Cemex attributes around 93,000 extra tons of cement to AI at Balcones.
- In raw and finish mills, energy use per ton fell by 5%.
- Higher output can reduce energy per ton while raising total consumption.
---

# Cemex · What happened in the Balcones mills

{{ include_html("snippets/analisis-de-empresas/latam/cemex/laboratorio.html", anim_shell="on") }}

A mill uses less electricity per ton of cement and the monthly power bill goes up. Both can happen even at an unchanged tariff. The mill only needs to run longer or turn out enough extra material.

{{ include_html("snippets/analisis-de-empresas/latam/cemex/contador.html", anim_shell="on") }}

The [Cemex Smart Operations pilot](https://www.cemex.com/documents/44331/9507144/cemex-integrated-report-2025-eng.pdf/1d772d6d-a90f-1cc3-7e94-e8d55277899f?download=true&t=1777266689400&version=1.0#page=21) in New Braunfels, Texas, offers a reason to do that calculation carefully. In its 2025 report the company attributed about 93,000 extra tons of cement to AI optimisation at Balcones. It also reported a 6% productivity improvement in the proof of concept and a 5% drop in kilowatt-hours per ton in raw and finish mills.

My reading is that the most transferable finding may be the one least like a sales figure. Cemex also reported an 8% reduction in standard deviation on quality targets against the 2025 average. A more consistent line lets operators reconsider the safety margin they build into grinding settings. Before adjusting that margin, they need to understand what happened to the batches at the extremes.

## What is being optimised

Raw material is ground before it enters the kiln. Finish grinding turns clinker and other constituents into cement meeting the required specifications. Cemex describes an AI control system operating across the mills and kilns. Each stage places a limit on the next. Speeding up the first can fill a silo without sending a single extra truck out of the gate.

<figure>
  <img src="/assets/images/cemex/contexto.jpg" width="1280" height="960" loading="lazy" decoding="async" alt="A CEMEX cement factory in Monterrey, with silos, chimneys and conveyor belts">
  <figcaption>A CEMEX plant in Monterrey, Mexico, in 2007. Material moves between several pieces of equipment, so speeding up one stage can shift a queue downstream. The pilot discussed in the text took place at Balcones.<br><small><a href="https://commons.wikimedia.org/wiki/File:CEMEX_Monterrey.jpg">Hector Martínez · Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a></small></figcaption>
</figure>

{{ include_html("snippets/analisis-de-empresas/latam/cemex/linea.html", anim_shell="on") }}

That distinction matters when reading the results. The productivity percentage covers the pilot. The power figure covers specific equipment. Adding them into an 11% saving would combine two different measures, and part of the improvement in one could explain the other.

### The recipe moves the meter too

There is a way to get closer to the mill without knowing which software governs its settings. [Cemex’s 2023 environmental declaration for Balcones](https://www.cemexusa.com/documents/d/cemex-us/922-epd_balcones#page=3) contains two recipes. In Type I/II cement, clinker accounts for 92.3% of mass with limestone, gypsum and other ingredients making up the rest. In Type IL the clinker share falls to 85%. In both cases the unit leaving the plant is a tonne of cement.

{{ include_html("snippets/analisis-de-empresas/latam/cemex/decision.html", anim_shell="on") }}

Switching from a hundred tonnes of one product to a hundred of the other changes clinker requirements by 7.3 tonnes. With an order divided equally between the two, the plant would need 88.65 tonnes of clinker. The IL share here refers to orders for two finished products. The actual sales mix during the pilot and the recipes used on individual days remain to be established.

If the kiln delivers a fixed amount of clinker, the plant can ship more tonnes of cement as IL gains share, provided it has the other inputs and sufficient grinding capacity. That physical gain can coexist with automatic control gains. To distinguish them I would request production logs by product code and each mill’s consumption during the hours it made that code.

The company returned to this issue in [its third-quarter 2026 presentation](https://www.sec.gov/Archives/edgar/data/1076378/000119312526430975/d110472dex3.htm). It identified a lower clinker factor as one contributor to the decline in group gross CO₂ emissions year to date. At an individual site, final mill power consumption and kiln emissions could even move in different directions. Each needs its own meter and associated output figure.

## Two mills with the same average

Imagine a laboratory targeting a product characteristic of 100 with an acceptable minimum of 95. One mill delivers batches measuring 94 and 106, the other 97 and 103. Both average 100, yet only the first produces a batch below the minimum. The second operator could explore a less energy-intensive setting, subject to the next shipment still meeting specifications. These are illustrative values for the decision a shift supervisor faces.

Standard deviation measures dispersion around the mean. Starting at 5, an 8% reduction would bring it to 4.6. That calculation tells us little about the number of batches requiring rework. A mean drifting towards the lower limit could increase rejects even as dispersion narrows. Cement grade and sampling frequency matter too.

The pilot page puts AI adoption in raw and finish mills at roughly 80%. To understand what is missing I would ask what the percentage counts. Is it hours under control, accepted decisions or connected equipment? If operators take over during product changes, measuring only automated periods would exclude precisely the transitions most worth improving.

The [New Braunfels cement plant profile](https://www.cemexusa.com/w/new-braunfels-balcones-cement-plant) helps establish the site boundary. For a plant comparison I would build a ledger by product and customer. If Balcones allocates more hours to faster-selling cement, the mills may increase saleable output even when no machine runs faster. I would repeat the calculation with the previous order mix to isolate scheduling.

### What happened in the remaining 20%

Consider a campaign with eighty hours in automatic mode and twenty under operator control. If each automatic hour produces a hundred tonnes and changeovers limit the remaining hours to fifty tonnes each, automation covers 80% of time and almost 89% of tonnage. The difference comes from when mode changes occur. These figures illustrate why I would ask for the adoption unit before comparing plants.

I would look for three situations in those twenty hours. The recipe is still changing and nobody expects stability, the operator has seen something of concern or the system has lost a signal. The first informs the team designing changeovers. The second warrants review of the operator’s reasoning and available information. The third usually belongs with instrumentation. Paying to retrain a model while pooling all three causes makes it hard to know what was bought.

For a plant alternating products, the most informative measure may be time to the first lot cleared by the lab after each change. Moving from two hours to one over twelve monthly transitions creates twelve potentially useful hours. To convert them into money I would follow the material previously set aside, reground or sold to another specification. Each destination has a different cost.

## The meter test

Suppose ten tons used a hundred units of electricity each. With a 5% improvement the same batch needs 950 units. Making eleven takes 1,045. Once volume rises by more than roughly 5.26%, total consumption exceeds the starting level. The illustration assumes constant intensity under the new operating conditions.

{{ include_html("snippets/analisis-de-empresas/latam/cemex/umbral.html", anim_shell="on") }}

For the actual bill I would add time of use and peak demand charges. I would also compare cement of the same specification. A mix requiring less grinding can improve a plant’s figures even with unchanged mill controls.

### The price of a peak hour

Suppose a mill can complete the same order with 95 megawatt-hours instead of a hundred. A uniform US&#36;60 per megawatt-hour leaves US&#36;300 in savings. If the new schedule consumes thirty of the 95 at US&#36;90 and the rest at US&#36;60, expenditure rises to US&#36;6,600 from US&#36;6,000. The comparison assumes the entire order previously fitted in the cheaper period.

The first question for procurement is whether the Balcones contract actually has that tariff difference. The second is whether the silo can hold enough cement for overnight grinding and early morning loading. A silo reserved for another product will not help even if it appears empty on the general inventory. To value the programme I would ask for available capacity by product when each decision was made.

## The reading that can force a stop

Plant records make the instruments tangible. In July 2026 Erthwrks [checked the relative accuracy of continuous emissions monitoring on Kiln 2](https://records.tceq.texas.gov/cs/idcplg?IdcService=TCEQ_EXTERNAL_SEARCH_GET_FILE&Rendition=Web&dID=10149230&searchType=External#page=4) using exhaust samples. The Texas environmental agency hosts the report. The test concerned an emissions measurement system. It neither audited the Cemex model nor certified the reported mill savings.

The [wastewater permit renewal application](https://www.tceq.texas.gov/downloads/permitting/wastewater/title-iv/tpdes/wq0002179000-cemexconstructionmaterialssouthllc-balconescementplant-comal-tpdes-adminpackage.pdf/%40%40download/file/wq0002179000-cemexconstructionmaterialssouthllc-balconescementplant-comal-tpdes-adminpackage.pdf#page=12) identifies the operating company and the New Braunfels site. I would retain both identifiers when joining environmental, energy and production records. A brand name and a year are too broad to assign an incident or an improvement to a particular kiln.

At a second plant I would first run the system without giving it control. The supervisor would see each recommendation and record whether it was acceptable, alongside the reading available at the time. An instrument outside calibration would suspend the trial on that unit. The laboratory would retain final authority over batch release. Stops and disagreements belong in the operating cost.

Cemex’s [risk assessment](https://www.cemex.com/documents/44331/9507144/cemex-integrated-report-2025-eng.pdf/1d772d6d-a90f-1cc3-7e94-e8d55277899f?download=true&t=1777266689400&version=1.0#page=246) mentions limitations in AI governance among several risks. It does not identify a specific failure at Balcones. What would let us evaluate control there is a record of exceptions, the action taken, who authorised it and the quality recorded at shift end.

### Quién puede devolverle el mando

There are two decisions to make on a shift with a questionable signal. The operator needs to be able to disengage automatic control in seconds. Before restoring it, the team needs to establish whether the instrument has recovered or the alarm has simply gone quiet. Under my proposed procedure, maintenance would record the equipment test, the lab would confirm the product and the shift supervisor would authorise a return to the specific recipe involved in the incident.

I would retain a window of data leading up to every disengagement. If the fineness reading arrives late, an adjustment that looks prudent in hindsight may have been impossible with the information available on screen. Reconstructing that screen with the original arrival times helps distinguish a poor decision from a reading still on its way from the lab.

## Stay within the quality limit before continuing

Cemex says it operated Balcones’ critical assets in autopilot mode and reports 5% more throughput and 3% less energy. [Its 2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/1076378/000119312526177605/d120395d20f.htm) attributes these figures to AI deployment across mills and kilns, but does not provide the interval series or a quality-deviation rate. Scaling requires another condition: a speed gain must not cross the chemical limit for the raw mix.

{{ include_html("snippets/analisis-de-empresas/latam/cemex/umbral-operativo.html", anim_shell="on") }}

In continuous production, a setpoint can raise tonnage while moving the raw meal toward the edge of specification. A laboratory result arrives later, while sensors and the model recommend real-time changes. If input composition shifts, the same adjustment may no longer be safe. An operator’s decision therefore needs to separate a recommendation inside range from one that must be held until the sample is checked.

The chart is a didactic simulation of one hundred control intervals, not a Cemex measurement. With poorly explicit limits, assume 84 intervals finish within specification and 16 need a hold or correction. If composition limits and a more recent quality signal are added, 92 pass and 8 stop for verification. If every raw-material change also triggers human confirmation before restarting, 97 intervals comply and 3 remain under review. The bars count intervals, not tonnes, hours or energy savings.

The gate for keeping automatic mode would be no more than five of every hundred intervals outside specification, with every critical event traceable. The first state calls for limiting autonomy and checking whether deviations coincide with a mix or sensor change. The second reduces holds but remains three cases above threshold, calling for a supervised campaign. The third clears the threshold in this example, but the test must show that human confirmation does not reduce throughput or move errors downstream to the laboratory.

To validate the real case, I would compare shifts with equivalent fuel, input mix, moisture, calibration and sampling intervals. I would report energy per tonne, accepted production, chemical deviations and operator overrides separately. The 20-F reports aggregate Balcones figures, not an independent control that attributes each point to the software. I would repeat the test during a different raw-material or fuel campaign before copying it to another plant. If output rises while held batches increase or final product quality falls, the 5% and 3% balance is not enough to authorise scale.

## A ton that finds a buyer

In the same report [Cemex describes AI order validation](https://www.cemex.com/documents/44331/9507144/cemex-integrated-report-2025-eng.pdf/1d772d6d-a90f-1cc3-7e94-e8d55277899f?download=true&t=1777266689400&version=1.0#page=20). That is another part of the business. To reconcile output with sales I would look at Balcones shipments, inventory movements and deliveries previously supplied from a more distant plant. Replacing a distant shipment with a local one can save freight without adding group revenue.

{{ include_html("snippets/analisis-de-empresas/latam/cemex/venta.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/latam/cemex/aporte.html", anim_shell="on") }}

The company reported [78 million metric tons of installed cement capacity](https://www.cemex.com/documents/44331/9507144/cemex-integrated-report-2025-eng.pdf/1d772d6d-a90f-1cc3-7e94-e8d55277899f?download=true&t=1777266689400&version=1.0#page=9) and described extending the use case to other US assets during 2026. Global capacity is an unsuitable base for extrapolating the Texas result. I would ask for each kiln’s activation date and the months it sustained the gain on the same product. The second plant is the test of how much can be repeated.

### Un camión que deja de cruzar Texas

An order previously served by another plant poses an interesting accounting problem. Balcones gains a customer in its records and the other plant loses one. Consolidate the two accounts and what remains is the change in manufacturing cost and the trip avoided. If the truck used the return leg to collect another material, the replacement route needs a price too.

[Cemex’s Form 20-F](https://www.sec.gov/Archives/edgar/data/1076378/000119312526177605/d120395d20f.htm) puts the US network at eight cement plants with 12.1 million tonnes of annual installed capacity at the end of 2025. I would ask each commercial team which terminal it can serve in peak weeks and at what delivered cost. Two neighbouring plants could be claiming the same sales opportunity as they prepare their budgets independently.

I would test this against orders that sales turned down for lack of supply. I would retrieve the date, destination and specification and see whether the mill hours saved allow delivery in that window. A tonne available on Friday is of little use to a job that booked a concrete pour for Tuesday. The relevant margin belongs to orders that survive this matching exercise.

## Why group savings cannot settle the plant economics

The [2025 report](https://www.cemex.com/documents/44331/9507144/cemex-integrated-report-2025-eng.pdf/1d772d6d-a90f-1cc3-7e94-e8d55277899f?download=true&t=1777266689400&version=1.0#page=15) credits Project Cutting Edge with about 200 million US dollars of recurring EBITDA savings. In its [third-quarter 2026 presentation](https://www.cemex.com/documents/44331/8445105/eventemi_1597618.pdf/60cd5009-049b-d15e-a34e-4b8cf0f813ec?download=true&t=1793009644743&version=1.0#page=37) the company adds 120 million from the first half and 60 million from the third quarter. That makes 380 million marked as achieved. The 475 million shown in the chart also includes 15 million expected in the final quarter and 80 million in 2027. The programme tracks recurring savings across overhead and operations.

{{ include_html("snippets/analisis-de-empresas/latam/cemex/contraste-economico.html", anim_shell="on") }}

Suppose the plant manager cuts outside work as the line stabilises and finance has already credited the lower invoice to the corporate programme. Adding the same saving to an AI total would count it twice. I would request a ledger by supplier, cost centre and month. One item can support both a technology initiative and an efficiency initiative while improving consolidated earnings only once.

### Qué compró Cemex

The [2021 integrated report](https://www.cemex.com/documents/d/cemex/integratedreport_2021#page=86) already described the evaluation of AI platforms for global item coding, spend analysis and inventory optimisation. This procurement story can have consequences for production. If a spare part appears under three descriptions, a stock query could leave one plant waiting for a part another already has. Establishing the identity of the item is a different job from adjusting a mill.

In April 2025, [Cemex Ventures announced that it had signed an investment agreement with OPTIMITIVE](https://www.cemexventures.com/deep-dive-optimitive/), a Spanish company developing software that can act on industrial processes in real time and observe the response to determine its next adjustment. That establishes a specific agreement with a technology provider. The announcement leaves open the size of the transaction and the identity of the software used at Balcones.

The [continuing operations figures](https://www.sec.gov/Archives/edgar/data/1076378/000119312526177605/d120395d20f.htm) show capital expenditure of &#36;1.38 billion in 2024 and &#36;1.243 billion in 2025. Outstanding capital expenditure commitments stood at about &#36;1.1 billion at the end of the latter year. The first two figures relate to separate financial years and the third measures obligations still outstanding on a given date. None establishes how much Cemex paid for AI in Texas.

{{ include_html("snippets/analisis-de-empresas/latam/cemex/capital-publicado.html", anim_shell="on") }}

To trace the money I would request the plant licence agreement, instrumentation work orders and the budget for the central team handling questions after start-up. When one licence covers several plants, the cost of adding another may be modest until the day the contract limit is reached. I would ask procurement to price that step before promising the same payback period across the network.

## What I would pay to repeat the pilot

Return to the 93,000 tons. For illustration, suppose a third supports incremental sales at ten dollars of contribution per ton, a third replaces shipments that cost three dollars more and the rest sits in stock. The first channel contributes 310,000 dollars and the second 93,000. Inventory ties up resources and has yet to earn a sales margin. The resulting 403,000 dollars puts a ceiling on what those two channels can fund in the example period.

I would deduct sensor maintenance, tuning for each product, training time and inventory financing. Before adding electricity savings I would check whether the ten-dollar margin already uses the improved energy cost. To compare the project with a conventional capacity expansion, I would evaluate both over the same period and hold the volume the market can absorb constant.

### El precio de esperar

The last third of that example comes with a specific bill. If each of those 31,000 tonnes ties up &#36;40 of cost, the plant has committed &#36;1.24 million. At a 9% annual funding cost and a wait of sixty days, carrying that balance costs about &#36;18,345. The principal would be recovered when the customer pays. The financing expense has already been incurred.

There is a second consequence if the cement occupies the only silo suitable for the next order. The plant manager may have to slow grinding just as a customer needs an urgent shipment. To decide whether producing ahead of sales is worthwhile, I would also value the margin on orders left waiting for the silo to empty.

## A plant pilot needs energy, quality and safety on the same scorecard

Cemex reported a 6 percent productivity improvement in its Smart Operations pilot, but that figure only supports a scaling decision if process control and savings are measured together. [Cemex’s results summary](https://www.cemex.com/documents/44331/9507144/cemex-integrated-report-2025-eng.pdf/1d772d6d-a90f-1cc3-7e94-e8d55277899f?download=true&t=1777266425397&version=1.0#page=13) gives the percentage. [The operations data-science role](https://jobs.cemex.com/job/San-Pedro-Garza-Garc%C3%ADa-%28CEN%29-OPERATIONS-AI-DATA-SCIENTIST-NLE-66215/1461961533/) distinguishes Smart Operations from the OPTIMITIVE investment and states aims to improve energy use and production efficiency. The initiatives should not be combined as if they were one experiment, and the result should not be attributed entirely to a model.

The concrete decision is to start with process stages where the pilot has clear levers, such as raw mill, kiln and finish mill, and record quality and energy limits before enabling adjustments. [The industrial transformation role](https://jobs.cemex.com/job/San-Pedro-Garza-Garc%C3%ADa-%28CEN%29-CONSULTANT-INDUSTRIAL-TECHNOLOGIES-NLE-66215/1462364733) for production optimization, predictive maintenance, asset health, safety computer vision and quality optimizers. Operators need the ability to recognize when a recommendation is infeasible because of a raw-material change or equipment maintenance.

A production recipe change that increases tons per hour is an operating example. The gain may be real while specific energy use, chemical variation or operating risk worsens. [Cemex’s process specialist role](https://jobs.cemex.com/job/Monterrey-%28CEN%29-SR-PROCESS-SPECIALIST-NLE-64000/1457306833) calls for validating models with data, confirming plant readiness and checking yield, heat and power use, quality stability and safety against a baseline.

I would track good tons per hour, kWh per ton, thermal fuel, deviation from the chemical target, downtime, operator overrides and safety events. Compare shifts with the same fuel and feed mix, and distinguish saleable output from held or reprocessed material. If productivity rises without an energy or quality penalty, expand to another plant and repeat the trial. If the 6 percent depends on one feed mix or a different loading profile, keep the pilot bounded and first adjust the models and operating procedures.

## Three destinations for the next investment

**Where tons are scarce**, I would choose a plant turning orders away or relying on distant shipments. I would follow each displaced order through delivery. If lower freight expense is matched by lost contribution at the former supplying plant, I would revisit the decision across the network.

**Where mill hours are abundant**, I would keep tons sold constant and test whether the most expensive shifts can be avoided. Higher throughput that lets a mill switch off earlier could pay with flat sales. The decisive record would be the hourly power curve matched to the actual tariff.

**Where the mix is unstable**, I would invest in raw material measurement first. Even a pilot whose software travels poorly could teach a valuable lesson by identifying the variable a plant must observe before it can safely speed up the next delivery.

### El rival que pondría a prueba el resultado

[Heidelberg Materials explains in its 2024 report](https://www.heidelbergmaterials.com/sites/default/files/2025-03/HM_ASR24_en_TRl4itRkMbHkmTP4.pdf#page=47) that it develops advanced automation solutions to reduce energy consumption, maintain quality and keep equipment in good condition. That combination suggests a useful competitive test. A mill delivering more today at the price of an earlier maintenance intervention could lose its advantage during the next shutdown.

I would wait for a full cycle between two comparable interventions. At the end I would divide the margin from accepted deliveries, after repairs and claims, by all calendar hours in the cycle. Downtime would count. That calculation would help me choose between paying to replicate the control system at another plant and spending the same budget on the storage problem limiting sales.
