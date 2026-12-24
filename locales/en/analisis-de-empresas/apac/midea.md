---
title: Midea · A factory that uses less per unit
seo_title: Midea · A factory that uses less per unit
description: Midea combined AI and automation in Jingzhou. How can utility use per unit fall by 20% while total consumption goes up?
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- At Jingzhou, Midea combined sensors, flexible automation and AI.
- Production lead time fell by 25% and consumption per unit fell by 20%.
- Interpreting the plant meter requires knowing output.
---

# Midea · A factory that uses less per unit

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

## What a new motor can do

[Midea’s 2025 environmental report](https://www.midea.com/content/dam/midea-aem/id/2025-esg-report.pdf#page=26) describes three interventions that help interpret an energy dashboard. The group attributes annual savings of 100,000 kWh to upgrades on three fan systems at a dishwasher factory. It reports 600,000 kWh from replacing fifteen motors in Wuhu and another 140,000 kWh from moving to more efficient motors in Handan.

These are separate sites and projects. They matter because they offer a concrete alternative for the digital budget. At a candidate plant I would ask maintenance for power curves on existing motors and a replacement quote. I would ask software engineers how many hours they could leave them off without affecting orders. The price per avoided kWh would help rank the purchases.

If both go ahead, I would value switching off the new motor at its lower consumption. Using the old consumption twice would credit scheduling with electricity already saved by replacing equipment.

## From productivity to staffing

For a line starting at a hundred units per hundred labour hours, a 52% productivity gain would allow 152 units in those same hours under identical assumptions. Holding output at a hundred would require about 65.8 hours. That implies a theoretical reduction of 34.2% in hours. The calculation inverts a productivity rate. It says nothing about staffing changes at Jingzhou.

{{ include_html("snippets/analisis-de-empresas/apac/midea/horas.html", anim_shell="on") }}

The second calculation assumes hours can be adjusted continuously. At a plant with minimum staffing per shift, operators may spend the freed time preparing the next batch or checking quality. Economic value depends on whether this avoids another shift, reduces rework or allows an order that would otherwise be lost to ship on time.

## A twenty per cent gain with unchanged machinery

{{ include_html("snippets/analisis-de-empresas/apac/midea/contraste-economico.html", anim_shell="on") }}

To separate mix from efficiency I would choose a fixed basket of products and keep its weights throughout the comparison. I would measure each family before and after and reconstruct the bill with the original basket. If the gain disappears, sales has changed the product mix while the factory still needs the same energy to make each model.

## Midea’s scale and the limit of extrapolation

[Midea](https://www.midea.com/ph/news/midea-achieves-a-record-high-ranking-of-no--231-on-fortune-global-500) reports 2025 group revenue of 458.5 billion yuan and net profit attributable to shareholders of 43.95 billion. Overseas revenue reached 195.9 billion, about 42.7% of the total. These are group figures three years after publication of the factory case.

{{ include_html("snippets/analisis-de-empresas/apac/midea/mercado.html", anim_shell="on") }}

Applying 20% to a group expense line would require knowing which sites adopted the same technology mix, their comparable output and the variable share of their utility contracts. Prices can rise as consumption falls. The sales figures also leave Midea’s investment in AI at this site undisclosed.

## Why Hefei needs a different calculation

The [Hefei washing machine case](https://initiatives.weforum.org/global-lighthouse-network/case-study-details/midea---hefei---sustainability/aJYTG0000000LIz4AM) reports 24 industrial applications, a combined 36.4% reduction in Scope 1 and 2 emissions and solar supplying 31% of energy. These percentages have different bases. Subtracting them to infer an AI effect would mix the supply mix with changes in emissions.

A flexible order can move from night to noon to use on-site generation when available. If motors run the same hours, the line meter will barely change. Grid purchases may fall. I would value solar power at what exporting it or assigning it to another line would have earned and check whether the change extends the shift.

## What to test at the next site

I would replay historical orders with only the information available at shift start. I would compare the existing rule with a model-generated sequence and a third schedule that simply groups identical products. This last control is cheap and tests what prediction adds to a basic scheduling improvement.

{{ include_html("snippets/analisis-de-empresas/apac/midea/entrega.html", anim_shell="on") }}

In a second phase I would alternate policies during weeks of comparable demand. I would measure utilities per accepted unit and on-time orders while retaining absolute consumption. If simple grouping delivers the same savings but more late orders, AI’s value may lie in choosing when to break a long production run for an urgent order. That is where I would look for a return before funding another installation.

## Who answers for a rush order

I would leave the decision to interrupt a run with the planner and show the displaced order, its penalty and the next recovery slot. Energy staff would check consumption against the main meter and quality would account for parts going through twice. If a shift improves its figures by leaving rework for the morning, the weekly balance will reveal it.
