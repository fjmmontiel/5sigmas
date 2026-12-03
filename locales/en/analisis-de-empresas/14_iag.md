---
title: "IAG: who decides where the aircraft parks when a connection is at risk?"
description: "How British Airways uses onward itineraries to allocate stands and what would measure the outcome."
lang: en
seo_title: "IAG: who decides where the aircraft parks when a connection is at risk?"
---

# IAG: who decides where the aircraft parks when a connection is at risk?

_Evidence cut-off: 3 December 2026._

## The decision comes before the aircraft

A flight is coming into Heathrow with passengers who need to catch another aircraft. Two free stands can look interchangeable on the map while leaving very different connection times. British Airways describes an application that uses onward passenger itineraries for an inbound flight when allocating stands. That is the documented operational change: booking information reaches a ground decision before the aircraft comes to a stop. The airline credits the application with saving 160,000 minutes of delays. The release gives neither the observation period nor the unit of measurement, and it does not explain how the airline estimates what would have happened under usual allocation. [British Airways, May 2025][I1]

British Airways separately describes a predictive tool that brings together live operational data to identify routes at risk of delay and give teams time to respond. The first case uses itineraries to allocate a scarce resource. The second helps staff anticipate where they may need to intervene. The airline groups both tools with forecasting and optimisation and does not specify the architecture of the stand application. The 160,000 minutes refer to the stand-allocation application. [British Airways, May 2025][I1]

## One group, several operating processes

British Airways and Iberia formed the group through their merger in January 2011. IAG acquired Vueling in 2013 and Aer Lingus in 2015. The group also includes LEVEL, IAG Loyalty and IAG Cargo. IAG reported €33,213 million in revenue and €5,024 million in operating profit before exceptional items in 2025. A connecting network sells a whole itinerary, while aircraft, crews, stands and slots face local constraints. IATA formalises the standard minimum interval for transferring a passenger and their baggage from one flight to another. That threshold constrains which connections can be scheduled. The ground decision deals with conditions on the day. [IAG, financial statement background][I2] · [IAG, current group][I3] · [IAG, 2025 annual report, financial highlights][I4] · [IATA, minimum connecting time][I5]

The digital foundations came before the predictive layer. British Airways credited modernisation in check-in, flight planning and load-control systems with part of its 2025 improvement. The May release places the tools within £100 million of investment in operational resilience, alongside changes in Heathrow working practices and 600 additional operational roles. With fewer system failures and more capacity to act, the same alert can have a different effect. [IAG, 2025 annual report, British Airways][I6] · [British Airways, May 2025][I1]

## What each punctuality measure covers

The British Airways section of IAG's annual report puts departures within 15 minutes across its network at 80% in 2025 and 73% in 2024. The airline's press factsheet gives 82% versus 73% for its mainline network. In May it had reported 86% at Heathrow in the first quarter of 2025. These disclosures label their periods and scopes differently. None measures whether a connecting passenger made the next flight. In parallel, EUROCONTROL estimated Heathrow-wide departure punctuality rising from 70% to 79% and recorded fewer weather-related flow regulations than in 2024. Heathrow includes British Airways flights, so the airport figure does not provide an independent control for the airline. It does show that the system was operating in a changing environment. [IAG, 2025 annual report, British Airways][I6] · [British Airways, mainline network][I7] · [British Airways, May 2025][I1] · [EUROCONTROL, 2025 report, Figure 8][I8] · [EUROCONTROL, 2025 annual review][I9]

The limits became visible in 2026. Through September, IAG's operated capacity in available seat kilometres fell 0.2% year on year, against an initial plan for around 3% growth. The group cited conflict-related cancellations in the Middle East, aircraft availability linked to engine issues, and air traffic control disruption. A tool can help reassign an aircraft or raise an earlier warning. Those decisions still depend on whether the flight can operate and what the network authorises. [IAG, 9M 2026 results, operated capacity][I10]

## What another airline can use

IAGi offers an observable path for transferring what teams learn. Aer Lingus tested AISmartPlan with real constraints from flight schedules, aircraft availability and staffing. In May 2026 IAG announced a rollout into maintenance production planning after the trial and said the airline had signed a multi-year commercial agreement. The planning manager said daily work that used to take hours could be done in minutes. The announcement gives neither rollout coverage nor avoided aircraft downtime. It describes work scheduling. IAG separately describes its in-house IAG.ai Engine Optimisation System for engine lifecycle costs, also linked to Aer Lingus. The sources describe different products and decisions. [IAG, AISmartPlan agreement][I11] · [IAG, H1 2025 results presentation][I12]

## How to test whether more passengers make their connection

A practical test would start with inbound flights carrying connecting passengers and more than one feasible stand. Within comparable connection banks, local rules would stay in place while authorised teams alternated between seeing and not seeing the recommendation. Log the stands available at the time, the recommendation, the decision and the reasons for any override. The primary outcome would be missed connections per eligible passenger, with baggage tracked separately. Measure waits for stands and delays shifted to following flights so that one connection does not improve at another's expense. Grouping by connection bank or operating window helps capture that interference.

{{ include_html("snippets/analisis-de-empresas/iag/puesto-conexion.html", anim_shell="on") }}

The business case would deduct the costs of integration and operation from observed savings in rebooking and recovered operating time, counting each benefit once. Days with restrictions, excluded flights and uncertainty should be reported. That would show whether the improvement follows the stand-allocation decision or an overall improvement in the operation. [IATA, minimum connecting time][I5] · [EUROCONTROL, 2025 report, Figure 8][I8] · [British Airways, May 2025][I1]

[I1]: https://mediacentre.britishairways.com/pressrelease/details/22785
[I2]: https://www.iairgroup.com/media/4qxgaavc/iag-annual-report-and-accounts-2024.pdf#page=162
[I3]: https://www.iairgroup.com/about-us/
[I4]: https://www.iairgroup.com/media/vdghgv15/iag-annual-report-and-accounts-2025.pdf#page=4
[I5]: https://www.iata.org/en/publications/manuals/station-standard-minimum-connecting-time-mct/
[I6]: https://www.iairgroup.com/media/vdghgv15/iag-annual-report-and-accounts-2025.pdf#page=48
[I7]: https://mediacentre.britishairways.com/factsheet/details/86/25/43
[I8]: https://www.eurocontrol.int/sites/default/files/2026-05/eurocontrol-annual-network-operations-report-2025.pdf#page=16
[I9]: https://www.eurocontrol.int/sites/default/files/2026-01/eurocontrol-european-aviation-overview-20260123-2025-review.pdf#page=8
[I10]: https://www.iairgroup.com/media/u1raahgn/interim-management-statement-for-the-nine-months-to-30-september-2026.pdf#page=7
[I11]: https://www.iairgroup.com/press-releases/2026/international-airlines-group-iag-strengthens-operational-innovation-with-aismartplan-deployment-at-aer-lingus/
[I12]: https://www.iairgroup.com/media/fjhjg0gj/iag-results-presentation-h1-2025-v_final.pdf#page=21
