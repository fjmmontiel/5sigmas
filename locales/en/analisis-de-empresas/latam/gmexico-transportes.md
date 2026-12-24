---
title: GMéxico Transportes · The diesel needed to haul a load
seo_title: GMéxico Transportes · The diesel needed to haul a load
description: GMXT installed Trip Optimizer on 361 locomotives in two years. How to separate power control from the effect of loading more freight per wagon.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Trip Optimizer adjusts power to the profile of the rail route.
- The company reported installations on 361 locomotives over two years.
- A fuel comparison needs matched loads, routes and directions.
---

# GMéxico Transportes · The diesel needed to haul a load

One train burns 200 litres of diesel and another 300 over the same hundred kilometres. The second hauls twice the freight. Which driver used less fuel for the work done? If the first carried 500 tonnes and the second a thousand, the answer changes as soon as fuel is divided by load and distance.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/trenes.html", anim_shell="on") }}

In this example the first uses four litres per thousand tonne-kilometres and the second three. A company that fills its wagons more effectively could improve the measure with no change to how the locomotives run. That is the first effect I would separate when studying automation at Grupo México Transportes, or GMXT.

My thesis for GMXT is that the highest-return work starts before buying another equipped locomotive. I would look for stretches where control is often disengaged and ask drivers what makes them intervene. A late restriction or a change to the consist in the yard can limit the value of an investment already made.

## The gradient ahead

In its [2025 annual report](https://gmxt.mx/wp-content/uploads/2026/04/reporteAnual_GMXT_2025_12_ENG.pdf#page=118) GMXT said it had installed Trip Optimizer on 361 locomotives over the preceding two years. The system regulates power according to topography. [Wabtec, its manufacturer](https://www.wabteccorp.com/digital-intelligence/energy-management/trip-optimizer), says it calculates a speed profile factoring in train composition, speed restrictions and operating conditions too.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/perfil.html", anim_shell="on") }}

The same distance can involve very different climbs depending on direction. A train leaving loaded may also return empty. Measuring the outbound trip alone omits return fuel. When comparing periods I would reconstruct the round trip, including time spent waiting in yards.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/vuelta.html", anim_shell="on") }}

## How much power the train needs

The [Trip Optimizer data sheet](https://www.wabteccorp.com/DE-Trip-Optimizer#page=1) identifies two actions, controlling throttle and using dynamic braking. A speed profile can exploit momentum before a descent and avoid accelerating only to brake shortly afterwards. I would measure fuel from before the grade until the train recovers its intended speed on exit. Stopping the comparison at the crest could reward a train that arrived slower and still needs to catch up.

Wabtec also describes [SmartHPT](https://www.wabteccorp.com/digital-intelligence/energy-management/trip-optimizer-smarthpt), an option based on a horsepower-per-ton target. Its functions include idling units that provide more power than required. This is a supplier capability. Counting it at GMXT would require checking licences, configuration and operating logs by locomotive. Applying a benefit for that option to all 361 installations would assume the very detail we lack.

## The cost of arriving early at an occupied track

Consider two runs through the same passing point. One saves eight minutes in motion and waits twelve for the opposing train. The other adjusts speed and waits four. Both leave at the same time. To compare strategies I would add fuel burned in motion and while waiting. A lower running speed can coexist with equally punctual delivery.

Across a [network exceeding 11,000 kilometres of track](https://gmxt.mx/es/inicio/), scaling that example means finding where the wait recurs. I would record which train had clearance, when that became known and how far each train was then from the passing point in minutes. If the timetable changed after the driver had acted, excluding the wait from the evaluation would give the system knowledge of the future.

## Two technologies and two counts

In 2019 [Wi-Tronix announced an expansion](https://www2.wi-tronix.com/grupo-mexico-transportes-chooses-wi-tronix-for-fuel-savings-productivity-and-safety-enhancements/) of connected equipment at Ferromex. It expected more than 525 equipped locomotives once rollout was complete. The release discusses data platforms and the supplier’s AI capabilities. The figure of 361 covers a different system and period. A single locomotive could carry both systems.

I would record telemetry that collects data, control that adjusts power and actual use of each function separately. The documents establish automation and optimisation. Calculating specific AI investment would require a breakdown of equipment, licences and development by component.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/uso.html", anim_shell="on") }}

## How to count a disengagement

I would retain assigned routes in the denominator even when they require manual intervention, then separate the reasons. A movement authority takes priority. An incorrect consist in the system calls for reviewing communication with the yard. A discretionary intervention in unexpected conditions warrants comparing the crew’s experience with the information available to the system.

The safety lead should be able to review these events without fuel incentives penalising a prudent disengagement. I would present destination delays and handling incidents under investigation alongside consumption. A stretch with high savings but frequent unexplained interventions would need review before expansion to another corridor.

## How much freight the network moved

GMXT recorded [66,931 million tonne-kilometres in 2025](https://gmxt.mx/wp-content/uploads/2026/04/reporteAnual_GMXT_2025_12.pdf#page=89), down 1.4%. Sales rose 6.6% to 64,674 million Mexican pesos. Rates, freight mix and the services included in revenue can move the two series in different directions. Neither reveals fuel consumption for the equipped fleet on its own.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/red.html", anim_shell="on") }}

I would request paired trips on the same corridor, in the same direction and load band, using comparable locomotives. I would subtract system cost from diesel savings and check whether deliveries stayed on schedule. A gain that forces the customer to hire other transport to catch up is unlikely to survive the next rate negotiation.

## More freight and less revenue per unit in 2026

The [first nine months of 2026](https://gmxt.mx/wp-content/uploads/2026/10/3TRIM2026_GMXT.pdf#page=2) change the context. Volume rose from 49,616 million to 52,311 million net tonne-kilometres, up 5.4%. Service revenue rose 1.7% from 48,741 million to 49,583 million pesos. Dividing one by the other gives a decline from 0.982 to 0.948 pesos per tonne-kilometre. This aggregate proxy depends on freight mix and the services included in revenue.

The company identifies an 860-million-peso increase in diesel costs. It also reported that [the price on 30 September was 8.35% higher](https://gmxt.mx/wp-content/uploads/2026/10/3TRIM2026_GMXT.pdf#page=5) than a year earlier. A closing price is a poor proxy for the average price paid per litre over nine months. To isolate efficiency I would reprice actual litres from both periods at a common price and keep customer surcharges separate.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/contraste-economico.html", anim_shell="on") }}

## Where I would put the next unit

If consumption falls at equal punctuality and the savings survive empty returns, I would prioritise routes with a similar profile. If gains occur only at predictable crossings, I would improve dispatch coordination first. If matching trains by weight eliminates the benefit, I would review freight consolidation. The next peso might earn more from filling a wagon than from changing how it is driven.
