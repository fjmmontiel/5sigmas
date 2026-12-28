---
title: Midea · A factory that uses less per unit
seo_title: Midea · A factory that uses less per unit
description: Midea combined AI and automation in Jingzhou. How can utility use per unit fall by 20% while total consumption goes up?
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- At Jingzhou, Midea combined sensors, flexible automation and AI.
- Production lead time fell by 25% and consumption per unit fell by 20%.
- Interpreting the plant meter requires knowing output.
---

# Midea · A factory that uses less per unit

{{ include_html("snippets/analisis-de-empresas/apac/midea/laboratorio.html", anim_shell="on") }}

Can a factory cut utility consumption per unit by 20% and end the month with a higher meter reading? Yes, if output rises by more than 25% with everything else unchanged. That threshold helps interpret a published figure for Midea’s Jingzhou factory.

{{ include_html("snippets/analisis-de-empresas/apac/midea/contador.html", anim_shell="on") }}

The [World Economic Forum](https://www.weforum.org/press/2022/03/factories-of-the-future-call-for-responsible-scaling-that-prioritizes-the-planet-and-people/) featured the facility in 2022 as an example of industrial transformation. It described a thirty-year-old site facing a more complex product range. Following a combination of flexible automation, connected devices and AI, the case reports a 52% rise in labour productivity, a 25% reduction in production lead time and a 20% fall in utility use per unit.

{{ include_html("snippets/analisis-de-empresas/apac/midea/ratios.html", anim_shell="on") }}

These measures have different denominators. The first relates output to labour, the second measures how long an order or batch spends in production, and the third divides utility consumption by units. The source refers to utilities collectively. Converting that result to kilowatt-hours or emissions would require a breakdown by resource and source.

## From the operations centre to the production order

[Midea describes the Jingzhou operations centre](https://mbt.midea.com/global/news/six-major-products-of-midea-building-technologies-ranked-on-the-) as a model of the site and production lines on its iBUILDING platform. It brings together quality, equipment status, output, emissions, energy use and safety data. A manager can use that combination to investigate why two shifts producing the same number of units record different consumption.

Imagine one shift makes a single product and the next alternates between two models requiring adjustments between batches. The machine draws power during setup even when the finished unit count stops. A planner might group orders for the same model to reduce changeovers. The cost could be a longer wait for the first buyer of the other model.

{{ include_html("snippets/analisis-de-empresas/apac/midea/turno.html", anim_shell="on") }}

In the example, grouping six batches of two products cuts changeovers from five to one. At ten minutes per change that releases forty minutes. Before accepting the sequence I would check due dates, intermediate storage and spare capacity at the next station. Time gained at one machine can become a queue a few metres downstream.

### When two tests run at once

In its [2023 account of Jingzhou](https://hvac.midea.com/news/653458969518149.shtml), the building division combines a digital model of the facility with fault detection and diagnosis. Consider a high power alert. It might mean that a motor is starting to encounter too much resistance. It could also mean that two operators started their respective test benches right after the break. The electrician needs to tell the two cases apart.

{{ include_html("snippets/analisis-de-empresas/apac/midea/decision.html", anim_shell="on") }}

The best sequence keeps peak demand in the example at 120 kW. Delaying the second test further pushes the peak to 140 kW because it coincides with higher demand elsewhere. All three schedules use 80 kWh. Under a flat energy-only rate they would cost the same. Whether peak demand matters depends on the bill.

Suppose part of the bill depends on the highest quarter-hour average demand recorded during the month. If another day already reached 155 kW, going from 160 to 120 in this window cuts the monthly peak by just five kilowatts, assuming every other interval stays below that level. Software that credits forty kilowatts of savings every morning will overstate the result.

To recommend a test time I would connect the work orders at both benches to the shared meter. The orders tell us which appliance a customer is waiting for and when it must ship. The meter captures both tests and anything else that starts up nearby. Together they show whether holding a finished unit for fifteen minutes is worthwhile.

## What a new motor can do

[Midea’s 2025 environmental report](https://www.midea.com/content/dam/midea-aem/id/2025-esg-report.pdf#page=26) describes three interventions that help interpret an energy dashboard. The group attributes annual savings of 100,000 kWh to upgrades on three fan systems at a dishwasher factory. It reports 600,000 kWh from replacing fifteen motors in Wuhu and another 140,000 kWh from moving to more efficient motors in Handan.

<figure>
  <img src="/assets/images/midea/contexto.jpg" width="1280" height="853" loading="lazy" decoding="async" alt="NASA Armstrong’s instrumented stand tests an electric aircraft-propulsion motor">
  <figcaption>NASA electric motor test stand. Repeating a test at the same load and speed helps isolate how much of the change in power consumption comes from the motor design.<br><small><a href="https://commons.wikimedia.org/wiki/File:Electric%20Motor%20Test%20Stand%20Will%20Help%20With%20Future%20X-planes%20(AFRC2016-0100-05).jpg">NASA Armstrong Flight Research Center / Lauren Hughes</a> · <a href="https://creativecommons.org/publicdomain/mark/1.0/">Public domain</a></small></figcaption>
</figure>

These are separate sites and projects. They matter because they offer a concrete alternative for the digital budget. At a candidate plant I would ask maintenance for power curves on existing motors and a replacement quote. I would ask software engineers how many hours they could leave them off without affecting orders. The price per avoided kWh would help rank the purchases.

If both go ahead, I would value switching off the new motor at its lower consumption. Using the old consumption twice would credit scheduling with electricity already saved by replacing equipment.

### What if the operation disappeared?

The [2024 report](https://www.midea.com/content/dam/midea-aem/id/2024-esg-report.pdf#page=19) describes a more radical solution in Hefei. The washing machine plant switched from spraying galvanized sheet to buying sheet with a color coating already applied. Midea estimates that removing the spray line cut annual carbon emissions by over 8,200 tonnes. The change affected sourcing, process engineering and safety.

The plant can quickly identify equipment it stopped powering. Measuring savings across the full chain requires asking the supplier about its oven, sheet yield and shipping distances. The paint now travels with the metal. A scratch in transit might force the plant to scrap a surface it once would have painted after unloading.

The case for digital investment shifts at that point. Optimizing oven start times loses its appeal once the oven leaves the plant. Checking sheet for defects on receipt and tracing each coil to its supplier become more valuable. Before approving a five-year software contract, I would check which operations the division plans to outsource.

## From productivity to staffing

For a line starting at a hundred units per hundred labour hours, a 52% productivity gain would allow 152 units in those same hours under identical assumptions. Holding output at a hundred would require about 65.8 hours. That implies a theoretical reduction of 34.2% in hours. The calculation inverts a productivity rate. It says nothing about staffing changes at Jingzhou.

{{ include_html("snippets/analisis-de-empresas/apac/midea/horas.html", anim_shell="on") }}

The second calculation assumes hours can be adjusted continuously. At a plant with minimum staffing per shift, operators may spend the freed time preparing the next batch or checking quality. Economic value depends on whether this avoids another shift, reduces rework or allows an order that would otherwise be lost to ship on time.

### Who gets the alert?

In its [2025 interim report](https://www1.hkexnews.hk/listedco/listconews/sehk/2025/0915/2025091500758.pdf#page=37), Midea described using Factory Agent in a dozen scenarios in China, including process, quality and production management issues. The functions range from querying technical information to issuing alerts and managing incidents. Labor savings depend on where the tool’s involvement starts and ends.

I would follow a maintenance technician through a recurring alert. Finding the manual in one minute instead of eight saves seven minutes. If the technician still walks the same distance to the electrical panel and waits for someone to authorize access, the machine could remain idle just as long. I would track search time separately from the interruption to production.

The measurement would have to include questions once settled by asking a colleague on the previous shift. A query might have taken a minute for the person asking and another five for the person interrupted during a repair. I would record both interventions and check whether new technicians can now solve the same issue without calling back the person who wrote the procedure.

## A twenty per cent gain with unchanged machinery

{{ include_html("snippets/analisis-de-empresas/apac/midea/contraste-economico.html", anim_shell="on") }}

To separate mix from efficiency I would choose a fixed basket of products and keep its weights throughout the comparison. I would measure each family before and after and reconstruct the bill with the original basket. If the gain disappears, sales has changed the product mix while the factory still needs the same energy to make each model.

The group publishes another measure that illustrates the effect of prices. The [2025 environmental appendix](https://www.midea.com/content/dam/midea-aem/id/2025-esg-report.pdf#page=75) lists total energy use of 3,622,857 MWh, rounded, and intensity of 0.07876 MWh per ten thousand in revenue. That works out to 78.76 kWh for that amount of sales. The indicator covers electricity, purchased heat and gas using conversion factors to express them in common units.

At unchanged output and energy use, a 10% price increase would reduce that intensity to about 71.6 kWh per ten thousand. The plant manager would still see exactly the same meter readings. To reconcile the reports I would value both years’ output at first-year prices and show changes to the product range in a separate column.

## Midea’s scale and the limit of extrapolation

[Midea](https://www.midea.com/ph/news/midea-achieves-a-record-high-ranking-of-no--231-on-fortune-global-500) reports 2025 group revenue of 458.5 billion yuan and net profit attributable to shareholders of 43.95 billion. Overseas revenue reached 195.9 billion, about 42.7% of the total. These are group figures three years after publication of the factory case.

{{ include_html("snippets/analisis-de-empresas/apac/midea/mercado.html", anim_shell="on") }}

Applying 20% to a group expense line would require knowing which sites adopted the same technology mix, their comparable output and the variable share of their utility contracts. Prices can rise as consumption falls. The sales figures also leave Midea’s investment in AI at this site undisclosed.

### Three budgets that may overlap

The closest figure to the AI question appears in the [annual report’s discussion of digital operations](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0424/2026042400678.pdf#page=73). In 2025 Midea allocated over three billion yuan to digitalization and artificial intelligence together. It also identifies a team of over four hundred AI professionals working in fields as different as appliances, offices and manufacturing. Jingzhou competes for resources with all of them.

The [R&D section](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0424/2026042400678.pdf#page=71) reports spending of over 17.8 billion yuan in 2025, up 9.6% year on year. For the next three years Midea outlined plans for over 60 billion across energy, healthcare, robotics and AI. The report leaves open how much of the digital specialists’ work also counted as research. I would keep the two 2025 figures separate.

{{ include_html("snippets/analisis-de-empresas/apac/midea/capital-publicado.html", anim_shell="on") }}

The third budget appears in energy conservation projects. In 2024 Midea reported 1,741 initiatives and investment above 107 million yuan. [In 2025](https://www.midea.com/content/dam/midea-aem/id/2025-esg-report.pdf#page=22), eight divisions reported 1,390 projects, investment above 91 million and annual savings of 156 million yuan. We can count the difference of 351 projects. Both investment figures are lower bounds, so subtracting them would create false precision.

Even with that limitation we can test a proposal. Dividing 91 by 156 and converting years to months gives seven months. This is the lower bound on simple payback if the two figures cover the same measures, savings persist and there are no other costs. A plant seeking a six-month payback would need to explain its advantage over the reported portfolio.

To decide what to pay for scheduling software, I would compare its proposal with a simple rule against starting two large machines in the same interval. If the rule delivers the same monthly peak and meets deadlines, the software needs to add value elsewhere. I would look for complex orders requiring changes across several lines and count how many the plant can accept without extending shifts.

## Why Hefei needs a different calculation

The [Hefei washing machine case](https://initiatives.weforum.org/global-lighthouse-network/case-study-details/midea---hefei---sustainability/aJYTG0000000LIz4AM) reports 24 industrial applications, a combined 36.4% reduction in Scope 1 and 2 emissions and solar supplying 31% of energy. These percentages have different bases. Subtracting them to infer an AI effect would mix the supply mix with changes in emissions.

A flexible order can move from night to noon to use on-site generation when available. If motors run the same hours, the line meter will barely change. Grid purchases may fall. I would value solar power at what exporting it or assigning it to another line would have earned and check whether the change extends the shift.

### What the factory roof contributes

The [group’s solar figures](https://www.midea.com/content/dam/midea-aem/id/2025-esg-report.pdf#page=27) show the pace of expansion. Generation went from 220 GWh in 2023 to 311 in 2024 and 376 in 2025. Installed capacity was 280, 379 and 412 MW in those years. Dividing annual generation by the latest capacity figure can penalize a year of rapid expansion if new rooftops came online in December.

To evaluate the production schedule I would ask for the generation profile of the building in question. During a rainy week the planner could delay an order waiting for a solar surplus that never arrives. I would save the weather forecast available when the decision was made. Rebuilding the schedule with actual sunshine would give the software an advantage unavailable on a real shift.

## What to test at the next site

I would replay historical orders with only the information available at shift start. I would compare the existing rule with a model-generated sequence and a third schedule that simply groups identical products. This last control is cheap and tests what prediction adds to a basic scheduling improvement.

{{ include_html("snippets/analisis-de-empresas/apac/midea/entrega.html", anim_shell="on") }}

In a second phase I would alternate policies during weeks of comparable demand. I would measure utilities per accepted unit and on-time orders while retaining absolute consumption. If simple grouping delivers the same savings but more late orders, AI’s value may lie in choosing when to break a long production run for an urgent order. That is where I would look for a return before funding another installation.

### A test against Haier

At its [Tianjin washing machine factory](https://imagegroup1.haier.com/global/csr/W020260121624405644751.pdf#page=16), Haier describes models of equipment loads and energy use per unit that diagnose energy-intensive processes and inform scheduling. The overlap with Midea’s problem is specific enough to ask both companies for the same demonstration. What happens if a machine breaks down midmorning and its work has to move to other equipment?

At [Jiaonan](https://smart-home.haier.com/en/gpxx/esg/P020240430516919834335.pdf#page=41), Haier had already described a cooling tower running two 15 kW pumps around the clock. At that power for a full day the pair would use 720 kWh. Stopping the machines that need cooling for an hour would leave pump consumption unchanged if the tower kept running at the same flow rate. I would ask who has permission to adjust that shared circuit.

Scale also requires comparisons between plants. [Haier’s carbon tracking system](https://imagegroup1.haier.com/global/csr/W020241008360459962808.pdf#page=50) was already receiving data from over fifty factories. Midea explains in its interim report that it used Italy’s Clivet project to develop a European manufacturing template. I would check whether both sets of records for a test wash include water heating, drying and time spent waiting at the bench.

## Shifts with matched consumption and output

The World Economic Forum attributes a 20% fall in utilities consumption per unit at Midea Jingzhou to a combined transformation involving automation, IoT and AI. [The Lighthouse Network release](https://www.weforum.org/media/factories-of-the-future-call-for-responsible-scaling-that-prioritizes-the-planet-and-people) also reports productivity and lead-time changes, but does not publish meter and output series by shift. To test a unit metric at another plant, first confirm that consumption and units produced belong to the same interval and product family.

{{ include_html("snippets/analisis-de-empresas/apac/midea/umbral-operativo.html", anim_shell="on") }}

A comparison can look favourable if the meter records a shutdown while the production counter includes the previous shift. It can also hide a product-mix change: one hundred small motors and one hundred refrigeration units are not the same energy denominator. The first quality gate is not attributing a change to technology. It is checking whether consumption can be divided by comparable, time-stamped output under a consistent rule.

The hypothetical exercise uses one hundred plant shifts and counts how many have a utilities reading and output linked to the same period and product family. With the current monthly export, assume 62 shifts form a valid pair and 38 need reconstruction. If the line meter is synchronised with shift close, 83 align and 17 still differ. If output is also separated by product family and the counter version is retained, 94 shifts are comparable and 6 remain out until data is corrected. These values are not a Midea series and do not reproduce the reported 20%.

If the committee needs at least ninety comparable shifts to decide on a rollout, the monthly export fails the gate: do not present consumption per unit as evidence. Synchronisation improves coverage but still leaves seven shifts below the minimum. The third policy clears the threshold and allows a family-level baseline, though it does not prove causality. Attribution to the technology package would still require comparable periods, the same product conditions and a counterfactual that separates volume changes.

At the next plant I would request meter ID and time, SKU, good units, rejects and downtime minutes by shift. I would publish absolute consumption beside the ratio so higher output cannot turn a unit reduction into a false claim of lower total use. Electricity, gas and water should also be separated instead of combined under an ambiguous utilities label. If data cannot be linked, instrumentation and record quality come first. If they align but the ratio worsens, the rollout needs a different intervention, not an optimistic story based on another site’s percentage.

## The 20 percent needs a product-level baseline

Jingzhou’s case calls for separating energy intensity from absolute reduction. Midea reported 20 percent less energy per unit and a 25 percent shorter production period after combining sensors, flexible automation and digital systems. The figure needs comparable good units by shift. If output grows, total consumption may rise even when each appliance uses less energy. The operating decision is not to copy the percentage across plants but to verify which system components and product mix explain the change.

[Midea’s official ECOMASTER release](https://www.midea.com/global/news/midea-ai-ecomaster-worldwide-debuts-in-ifa-2024) describes a different intervention, an algorithm that uses surroundings, history and weather forecasts to adjust a home appliance every 30 seconds. Midea reported an average 30 percent energy reduction for appliances. That does not prove factory savings. It is a useful contrast because it separates product optimization from manufacturing productivity. [Midea’s ECOMASTER launch overview](https://www.midea.com/global/news/friendly-Innovations-for-homes-midea-ifa-2024) says the stated goal is reducing consumption without sacrificing performance, but it also does not provide an independently based Jingzhou line comparison.

A more comparable manufacturing reference appears in the international business. [Midea’s Asia-Pacific dealer conference release](https://www.midea.com/nz/news/midea-holds-its-first-ever-dealer-conference-in-the-asia-pacific-market) reported the Thailand factory cut energy per air conditioner by 40.2 percent and carbon emissions by 68.3 percent, while deploying AI-powered quality and workplace-safety controls. These are company-reported figures from another facility. They do not prove Jingzhou’s reduction came from the same mechanism. Product, climate, energy and starting point differ.

The operating example is a line receiving an urgent order and shifting its starts into a lower-load period. Software can suggest a sequence, but the planner must see which order would be delayed, the penalty and the true recovery window. [Midea Energy describes its industrial footprint](https://energy.midea.com/about.html) as 73 manufacturing sites, including eight World Economic Forum Lighthouse factories. That scale makes reusable data and operating playbooks valuable, while a poorly normalized comparison can also multiply errors across sites.

To verify improvement, measure electricity, gas and water in absolute units, good units, rework, downtime minutes, SKU mix and ambient temperature by line and shift. Compare weeks with similar loads and keep a control line without the new scheduling program. Publish total energy and energy per good unit, and audit whether scrap was merely pushed to the next shift. The smart product also has a comfort boundary. [Midea’s ECOMASTER product page](https://www.midea.com/global/test_wuyue/ai-ecomaster) describes continuous adjustment and temperature control near ±0.3 °C. A factory KPI and household comfort are different objectives. If per-unit savings depend on lower quality or more rework, the right decision is to correct the cause before replicating the automation.

## Who answers for a rush order

I would leave the decision to interrupt a run with the planner and show the displaced order, its penalty and the next recovery slot. Energy staff would check consumption against the main meter and quality would account for parts going through twice. If a shift improves its figures by leaving rework for the morning, the weekly balance will reveal it.

I would give the electrical team authority to block a schedule that approaches the installation’s technical limit. That limit still applies even if the month has already seen a high peak and the financial incentive to cut it has disappeared. Each exception would record the software version, the reading the supervisor saw and the alternative chosen. That would distinguish a poor forecast from a missing constraint.

The first expansion budget would go to a line with three verifiable conditions. Orders allow some timing flexibility, the current schedule clusters startups and the shared meter confirms those startups account for the billed peak. At a factory with old motors and no scheduling slack, I would first request a quote to replace the motors. Both decisions could come from the same screen in Jingzhou.
