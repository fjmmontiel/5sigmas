---
title: GMéxico Transportes · The diesel needed to haul a load
seo_title: GMéxico Transportes · The diesel needed to haul a load
description: GMXT installed Trip Optimizer on 361 locomotives in two years. How to separate power control from the effect of loading more freight per wagon.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Trip Optimizer adjusts power to the profile of the rail route.
- The company reported installations on 361 locomotives over two years.
- A fuel comparison needs matched loads, routes and directions.
---

# GMéxico Transportes · The diesel needed to haul a load

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/laboratorio.html", anim_shell="on") }}

One train burns 200 litres of diesel and another 300 over the same hundred kilometres. The second hauls twice the freight. Which driver used less fuel for the work done? If the first carried 500 tonnes and the second a thousand, the answer changes as soon as fuel is divided by load and distance.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/trenes.html", anim_shell="on") }}

In this example the first uses four litres per thousand tonne-kilometres and the second three. A company that fills its wagons more effectively could improve the measure with no change to how the locomotives run. That is the first effect I would separate when studying automation at Grupo México Transportes, or GMXT.

My thesis for GMXT is that the highest-return work starts before buying another equipped locomotive. I would look for stretches where control is often disengaged and ask drivers what makes them intervene. A late restriction or a change to the consist in the yard can limit the value of an investment already made.

## The gradient ahead

In its [2025 annual report](https://gmxt.mx/wp-content/uploads/2026/04/reporteAnual_GMXT_2025_12_ENG.pdf#page=118) GMXT said it had installed Trip Optimizer on 361 locomotives over the preceding two years. The system regulates power according to topography. [Wabtec, its manufacturer](https://www.wabteccorp.com/digital-intelligence/energy-management/trip-optimizer), says it calculates a speed profile factoring in train composition, speed restrictions and operating conditions too.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/perfil.html", anim_shell="on") }}

The same distance can involve very different climbs depending on direction. A train leaving loaded may also return empty. Measuring the outbound trip alone omits return fuel. When comparing periods I would reconstruct the round trip, including time spent waiting in yards.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/vuelta.html", anim_shell="on") }}

### The locomotive on the empty return leg

Add a return trip over the same corridor to the example. The train carrying a thousand tonnes burned 300 liters on the outward leg. If it comes back empty and burns another 150, the round trip requires 450 liters to produce a hundred thousand net tonne-kilometers. The measure rises from three to four and a half liters per thousand. The engineer on the loaded leg could have followed exactly the same speed profile.

Finding five hundred tonnes for the return changes both sides of the calculation. Suppose the trip back now takes 200 liters. The network has burned fifty additional liters but generated a hundred and fifty thousand tonne-kilometers. Fuel use falls to 3.33 liters per thousand. Explaining that gain requires both the traction manager and the salesperson who found the load.

The return load might be ready five hours after the train arrives. Before taking it I would ask what service the locomotive was due to work back at the starting point. Missing that departure could mean renting another engine or delaying the next order. Fuel intensity can improve even as margin per locomotive day falls.

## How much power the train needs

The [Trip Optimizer data sheet](https://www.wabteccorp.com/DE-Trip-Optimizer#page=1) identifies two actions, controlling throttle and using dynamic braking. A speed profile can exploit momentum before a descent and avoid accelerating only to brake shortly afterwards. I would measure fuel from before the grade until the train recovers its intended speed on exit. Stopping the comparison at the crest could reward a train that arrived slower and still needs to catch up.

<figure>
  <img src="/assets/images/gmexico-transportes/contexto.jpg" width="1950" height="1488" loading="lazy" decoding="async" alt="Ferromex diesel-electric locomotive 4036 ahead of other locomotives and freight cars">
  <figcaption>Ferromex locomotive 4036 in the Tepic yard. Estimating the power needed for a trip takes the train’s weight and the grades along its route as well as locomotive data. The image shows the network where that decision arises.<br><small><a href="https://commons.wikimedia.org/wiki/File:Ferromex_4036.JPG">Eduardo López (House) · Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></small></figcaption>
</figure>

Wabtec also describes [SmartHPT](https://www.wabteccorp.com/digital-intelligence/energy-management/trip-optimizer-smarthpt), an option based on a horsepower-per-ton target. Its functions include idling units that provide more power than required. This is a supplier capability. Counting it at GMXT would require checking licences, configuration and operating logs by locomotive. Applying a benefit for that option to all 361 installations would assume the very detail we lack.

### What a railroad with years of measurement reports

In 2022 [Union Pacific reported](https://www.up.com/aboutup/community/inside_track/fuel-consumption-2021-it-220224.htm) that crews were starting to use its energy management system earlier and keeping it active longer on each trip. The railroad was also working to reduce engine idling and match horsepower to loads. That experience suggests a second phase for the Mexican rollout, measuring the distance actually covered under assisted control.

In [November 2024](https://www.up.com/news/service/energy-management-systems-it-241114) the US railroad reported software on more than 3,500 locomotives and over 4.2 million miles under intelligent cruise control in September. Union Pacific estimated fuel savings of nearly 4% relative to manual operation and put its 2023 savings at 18 million gallons. Those measures answer different questions.

The first figure tells procurement the extent of deployment. Distance shows how much the system ran. To interpret the percentage I would ask how the manual reference trips were selected, how much fuel they used and their gross weight. Applying 4% directly to GMXT’s bill would carry another network’s train makeup, schedules and operating conditions over to Mexico.

## The cost of arriving early at an occupied track

Consider two runs through the same passing point. One saves eight minutes in motion and waits twelve for the opposing train. The other adjusts speed and waits four. Both leave at the same time. To compare strategies I would add fuel burned in motion and while waiting. A lower running speed can coexist with equally punctual delivery.

Across a [network exceeding 11,000 kilometres of track](https://gmxt.mx/es/inicio/), scaling that example means finding where the wait recurs. I would record which train had clearance, when that became known and how far each train was then from the passing point in minutes. If the timetable changed after the driver had acted, excluding the wait from the evaluation would give the system knowledge of the future.

I would include the cost to the opposing train when studying a wait. Changing the crossing order might save twenty liters on the first train while forcing the second to regain speed on a grade that takes fifty extra liters. I would compare fuel for both trains from the last point where they ran independently to the first point where both had returned to their regular paths.

The same analysis helps decide between software and track investment. If long trains can pass each other in only a few places, software has little freedom to change the sequence. I would ask infrastructure planners to estimate the effect of extending a siding and replay the same traffic days with that option. The value of construction would include extra trips the network could accommodate.

## Two technologies and two counts

In 2019 [Wi-Tronix announced an expansion](https://www2.wi-tronix.com/grupo-mexico-transportes-chooses-wi-tronix-for-fuel-savings-productivity-and-safety-enhancements/) of connected equipment at Ferromex. It expected more than 525 equipped locomotives once rollout was complete. The release discusses data platforms and the supplier’s AI capabilities. The figure of 361 covers a different system and period. A single locomotive could carry both systems.

I would record telemetry that collects data, control that adjusts power and actual use of each function separately. The documents establish automation and optimisation. Calculating specific AI investment would require a breakdown of equipment, licences and development by component.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/uso.html", anim_shell="on") }}

The [2023 report](https://gmxt.mx/wp-content/uploads/2025/08/Reporte_Anual_2023_GMXT.pdf#page=113) already mentioned 275 locomotives with Trip Optimizer. The [following report](https://gmxt.mx/wp-content/uploads/2025/04/Reporte_Anual_2024_GMXT.pdf#page=114) mentions 275 again and explicitly dates them to 2023. Adding both references would count the same figure twice. The later 361 refer to a differently defined period. Unit numbers and commissioning dates would be needed to distinguish new installations, upgrades and replacements.

The [year-end 2025 inventory](https://gmxt.mx/wp-content/uploads/2026/04/reporteAnual_GMXT_2025_12_ENG.pdf#page=132) lists 893 locomotives, 850 owned and 43 leased. Dividing 361 by 893 gives roughly 40%. That would be a coverage rate only if every unit in the first count were still in the fleet at year-end and the count captured all active installations. The ratio also tells us little about the fuel those engines burned.

I would separate switching units from long-distance power. A locomotive assembling trains in a yard can accumulate many engine hours and few line miles. If equipped units handle most long trips they could account for a much greater share of traffic than their numbers suggest. Trip logs would let us test that.

## How to count a disengagement

I would retain assigned routes in the denominator even when they require manual intervention, then separate the reasons. A movement authority takes priority. An incorrect consist in the system calls for reviewing communication with the yard. A discretionary intervention in unexpected conditions warrants comparing the crew’s experience with the information available to the system.

The safety lead should be able to review these events without fuel incentives penalising a prudent disengagement. I would present destination delays and handling incidents under investigation alongside consumption. A stretch with high savings but frequent unexplained interventions would need review before expansion to another corridor.

Union Pacific describes eight simulators in its Omaha lab that allow simultaneous testing of energy management and train protection. That offers a clue to the cost of maintaining a deployment over the years. Each update requires verification that fuel optimization remains compatible with other functions sharing the locomotive.

For a monthly review I would bring repeated events at the same location with different crews into the simulator. I would compare the route data versions available on each date and the arrival time of the last change. If every crew receives the same restriction late, improving the distribution of onboard data could deserve priority. A follow-up test would check for timely receipt.

## How much freight the network moved

GMXT recorded [66,931 million tonne-kilometres in 2025](https://gmxt.mx/wp-content/uploads/2026/04/reporteAnual_GMXT_2025_12.pdf#page=89), down 1.4%. Sales rose 6.6% to 64,674 million Mexican pesos. Rates, freight mix and the services included in revenue can move the two series in different directions. Neither reveals fuel consumption for the equipped fleet on its own.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/red.html", anim_shell="on") }}

I would request paired trips on the same corridor, in the same direction and load band, using comparable locomotives. I would subtract system cost from diesel savings and check whether deliveries stayed on schedule. A gain that forces the customer to hire other transport to catch up is unlikely to survive the next rate negotiation.

### What GMXT purchased

At the [2025 year-end close](https://gmxt.mx/wp-content/uploads/2026/04/4TRIM_D_2025_GMXT.pdf#page=56), the property, plant and equipment schedule shows direct additions of 4.14 billion pesos in locomotives and 1.17 billion in telecommunications equipment. In the latter category the gross closing balance ended below the opening balance. Disposals and currency effects outweighed additions. Subtracting the two December balances would hide investment during the year.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/capital-publicado.html", anim_shell="on") }}

[Through September 2026](https://gmxt.mx/wp-content/uploads/2026/10/3TRIM2026_GMXT.pdf#page=55) the two categories recorded additions of 731.9 million and 1.45 billion pesos respectively. That compares nine months with a full year. Telecommunications equipment had already exceeded additions for all of 2025. The note also includes 2.78 billion in additions to tracks and structures. All three figures help put competing uses of capital on the network in perspective.

To allocate spending to Trip Optimizer I would request the purchase order identifying onboard equipment, the support contract and work performed during the shop visit. If the license came bundled with a new locomotive I would look for an equivalent quote without the option. The cited material establishes a use of automatic control and optimization. It leaves the amount specifically attributable to AI open.

### The cars that come back with the engine

The inventory also lists 35,103 railcars, of which 24,920 were leased. Of the 10,183 owned cars, 1,980 served internal needs including infrastructure maintenance. Moving those cars can feed into the network fuel bill while commercial tonnage for customers stays unchanged. I would identify work trains in the records before comparing two corridors.

A further source of return depends on lease terms. If a shorter cycle lets the railroad return cars at expiry, I would ask for the next period’s avoided cost. If leases are locked in for the year, I would check whether released cars can cover another route about to hire equipment. A day saved in circulation turns into cash savings only when one of those commitments changes.

A useful corridor measure would be time between two commercial loadings of the same car. It distinguishes a faster run from a shorter wait at the terminal. If the two options save the same time, spending on earlier unloading and fuel needed to arrive sooner can point to different choices.

## Fuel per comparable load and route

GMéxico Transportes says in its [2025 annual report](https://gmxt.mx/wp-content/uploads/2026/04/reporteAnual_GMXT_2025_12_ENG.pdf#page=118) that it installed Trip Optimizer on 361 locomotives over the prior two years. It describes automatic power regulation based on topography to optimize fuel per ton-kilometre, but publishes no route-comparable saving. To choose where to install the next unit, I would measure litres for the same transport work with route, load and weather matched.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/umbral-operativo.html", anim_shell="on") }}

I would define a hundred-kilometre segment, hauled weight and scheduled stops before comparing trips. The unit would be litres of diesel per thousand tonne-kilometres, not litres per locomotive or train consumption without load normalization. I would separate locomotives with Trip Optimizer on and off and record when the driver disengages it. If routes or gradients differ, the pair cannot be read as a system effect.

The chart shows three teaching tests against a reference of 120 litres per thousand tonne-kilometres. Controlled values are 115, 108 and 102 litres. In the first state, a five-litre saving is too small to decide expansion without accounting for trip variation. In the second, twelve litres would justify extending the pilot on matched routes and observing maintenance load. In the third, eighteen litres could guide a purchase if the result holds across weather and gradients. These are not GMXT or Wabtec results.

For each trip I would preserve route, locomotive, consist, net load, speed, running time, idling, gradient, temperature and equipment condition. I would alternate matched trips so driver skill or track improvements are not mistaken for an effect. The count of 361 locomotives shows deployment. It does not show eligible trips, actual hours of use or a no-optimizer counterfactual.

The cost of false attribution is concrete. Another locomotive can tie up capital and require software support, while an inflated estimate distorts fuel and emissions. There is also operating risk if a suggested profile misses a restriction or the system is disengaged and consumption rises again. I would review trips with the same route and load but anomalous results, and ask dispatch to record the reason and duration of every disengagement.

The test would change deployment if it repeatedly reduces litres per transport unit without slowing delivery or harming safety. GMXT states the goal of saving fuel, but does not publish a measurement here. If consumption per tonne-kilometre falls only on light trips or the effect disappears when idling is included, I would keep the system selective. The comparison must show fuel and tonne-kilometres over the same window so another reviewer can recalculate it.

## More freight and less revenue per unit in 2026

The [first nine months of 2026](https://gmxt.mx/wp-content/uploads/2026/10/3TRIM2026_GMXT.pdf#page=2) change the context. Volume rose from 49,616 million to 52,311 million net tonne-kilometres, up 5.4%. Service revenue rose 1.7% from 48,741 million to 49,583 million pesos. Dividing one by the other gives a decline from 0.982 to 0.948 pesos per tonne-kilometre. This aggregate proxy depends on freight mix and the services included in revenue.

The company identifies an 860-million-peso increase in diesel costs. It also reported that [the price on 30 September was 8.35% higher](https://gmxt.mx/wp-content/uploads/2026/10/3TRIM2026_GMXT.pdf#page=5) than a year earlier. A closing price is a poor proxy for the average price paid per litre over nine months. To isolate efficiency I would reprice actual litres from both periods at a common price and keep customer surcharges separate.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/contraste-economico.html", anim_shell="on") }}

### What changes when the three fuels are combined

The [operating cost note](https://gmxt.mx/wp-content/uploads/2026/10/3TRIM2026_GMXT.pdf#page=42) groups diesel, gasoline and natural gas. The line rose from 7,578.2 million pesos in the first nine months of 2025 to 8,417.1 million in the same months of 2026. The 838.9 million increase is about 21.1 million below management’s figure for diesel alone. The report uses two different scopes and a rounded figure in management commentary.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/decision.html", anim_shell="on") }}

The intermediate step holds combined 2025 spending per net tonne-kilometer constant and multiplies it by 2026 volume. That gives around 7.99 billion pesos. Under this convention 411.6 million of the increase is associated with volume. The remaining 427.3 million captures everything that changed in spending per unit of transport, from fuel prices to the distance traveled without cargo.

Next I would look for the monthly fuel reconciliation by terminal. I would separate liters issued to locomotives from those used by other vehicles and adjust for opening and closing tank inventories. Buying ahead of a price increase can raise September cash outflows and reduce the cost of October consumption. Invoice dates can fall well away from trip dates.

## Autopilot should save fuel on a comparable route

GMXT says Trip Optimizer is installed on lead locomotives and regulates power using route topography. [The 2023 annual report](https://gmxt.mx/wp-content/uploads/2024/05/Reporte_Anual_2023_GMXT-ENG.pdf#page=113) reports 275 locomotives with Trip Optimizer and fuel performance improving from 6.12 to 3.76 litres per thousand gross tonne-kilometres between 1999 and 2023. Coverage alone does not establish savings. Fuel use must be compared for loaded and empty-return trips on equivalent corridors, grades and weights.

[GMXT’s emissions calculator](https://gmxt.mx/es/calculadora-de-emisiones/) compares a rail shipment and route with truck transport, but does not measure Trip Optimizer’s effect. If fuel per net tonne-kilometre improves, the change could reflect assisted driving, more freight per locomotive, less idling or a fuel mix shift. An alternative to installing more equipment is improving dispatch and freight consolidation to reduce empty returns.

A lead locomotive on a hilly corridor is the operating example. Autopilot modulates power, but a valid comparison must record tonnage, train length, stops, weather, schedule, empty return and delivery time. The alternative is dispatch and freight consolidation improvements that can reduce waits or empty returns without installing another onboard system.

I would track litres per thousand net tonne-kilometres, punctuality, speed, idle time, payload and empty-return litres. Match locomotives and normalize by route. If fuel use falls without harming punctuality or safety, expand to comparable routes. If the improvement disappears after waiting and returns are included, fix train planning before equipping more units. The calculator frames a transport counterfactual, not a measured saving from the pilot. The final route, railcar type and payload must match the shipment record. To verify fuel, use litres issued by locomotive and reconcile tank balances at the start and end of the period. If savings per tonne-kilometre disappear once empty returns are included, the next investment should go to freight consolidation and scheduling. If fuel use falls but punctuality worsens, test a different grade profile before deploying across the network. A route-level baseline should also preserve weather, stops and train length so that traffic or operating changes are not credited to the control system.

## Where I would put the next unit

If consumption falls at equal punctuality and the savings survive empty returns, I would prioritise routes with a similar profile. If gains occur only at predictable crossings, I would improve dispatch coordination first. If matching trains by weight eliminates the benefit, I would review freight consolidation. The next peso might earn more from filling a wagon than from changing how it is driven.

Assume installation and support for one engine require annual recovery of 300,000 pesos and each liter avoided is worth twenty pesos. The target would be fifteen thousand liters a year. If eligible runs use half a million liters, the required saving is 3%. With only a quarter of a million liters available to optimize, it rises to 6%. These are 5sigmas investment assumptions.

I would adjust the value of a liter if the contract passes some actual costs on to the customer. At a retained saving of fifteen pesos per liter the target rises to twenty thousand liters. A surcharge tied to a market index may behave differently when a train improves its fuel consumption. I would review the clause for each corridor before ranking locomotives by expected return.

This calculation also changes the decision about the first replacement unit. If an equipped engine spends much of the year in the shop, restoring availability may deliver more assisted miles than fitting a locomotive that rarely leaves the yard. I would compare both proposals on margin recovered over the next twelve months and shop time required.
