---
title: "IAG: who decides where the aircraft parks when a connection is at risk?"
description: "How British Airways uses onward itineraries to allocate stands and what would measure the outcome."
lang: en
seo_title: "IAG: who decides where the aircraft parks when a connection is at risk?"
date: 2026-12-03
date_modified: '2026-12-27'
video_date: 2026-12-21
---

# IAG: who decides where the aircraft parks when a connection is at risk?

{{ include_html("snippets/analisis-de-empresas/iag/laboratorio.html", anim_shell="on") }}

_Evidence cut-off: 21 December 2026._

## The decision comes before the aircraft

A flight is running late into Heathrow. The passenger in row 12 has a tight connection. The person beside her is going home to London. Parking close to her next flight could save her journey. Her neighbour might spend longer on board waiting for that stand to clear. Another aircraft that could use the same space is still in the air.

**Our assessment.** The value of British Airways’ itinerary data depends on whether the team still has a choice when it arrives. If only one compatible stand remains, even a perfect prediction of who will miss a connection has little value for parking the aircraft. It could be extremely useful to the people arranging assistance on the ground. Those are different decisions.

British Airways credits an application that uses live onward travel plans to allocate stands with **160,000 minutes of delay saved**. The airline identifies the information it uses. How often did that information change a decision, and how many people caught their next flight as a result? [British Airways, May 2025][I1]

<figure>
  <img src="/assets/images/iag/heathrow.jpg" width="1440" height="1080" loading="lazy" decoding="async" alt="Two British Airways Boeing 787-9s on stands at Heathrow beside a boarding bridge and ground vehicles">
  <figcaption><strong>Heathrow, Terminal 5.</strong> From the apron you can see how far apart the aircraft are. What you cannot see is the detail that might change the allocation. Where does each passenger need to go next?<br><small><a href="https://commons.wikimedia.org/wiki/File:Two_British_Airways_Boeing_787-9_on_stand_at_London_Heathrow.jpg">Tvcameraop</a> · 2020-03-16 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized</small></figcaption>
</figure>

## How an aircraft stand assignment affects a connection

British Airways says an application uses live onward travel plans to allocate Heathrow stands and credits it with 160,000 minutes of delays avoided. [The airline’s punctuality announcement](https://mediacentre.britishairways.com/pressrelease/details/22785) explains the mechanism, but does not publish how often the stand decision changed or which connections were preserved. Without that information, the tool’s contribution cannot be reconstructed.

{{ include_html("snippets/analisis-de-empresas/iag/umbral-operativo.html", anim_shell="on") }}

The decision comes before the aircraft reaches the stand. The team may choose between feasible positions, considering connections, baggage, distance and expected occupancy. A recommendation may not be used because safety, availability or a local constraint takes priority. If it is applied, it might protect one connection while transferring waiting time to another aircraft. BA’s figure does not identify these changes or show that every suggested decision shortened a traveller’s journey.

To test the mechanism, BA could count inbound flights with connecting passengers and at least two feasible stands. For every hundred eligible flights, it would record the recommended stand, the assigned stand, whether the recommendation was accepted and why it was rejected. The adoption denominator would be those hundred flights, not all Heathrow flights. The allocation would then be linked to passengers who boarded their onward flight and delays imposed on the rest of the apron. A comparison across similar time bands, keeping restrictions and congestion visible, could show whether the change improves connections without worsening the wider operation.

The chart shows how many recommendation-linked stand changes might occur per hundred eligible arrivals, against a hypothetical reference of five manual changes. It does not estimate BA’s 160,000 minutes or identify a real adoption rate. More changes are useful only if connections improve and delay is not transferred to other flights. Thirty changes without more passengers boarding on time could add work without benefit. A cohort linking recommendation, decision, boarding and side effects would change the conclusion. A return claim would also need integration and staffing costs, plus the counterfactual delay per flight.

## Who has the last word at Terminal 5?

Stand planning starts hours before arrival. Heathrow’s manual separates two levels of authority. British Airways handles day-to-day allocation at T5. The airport’s Aircraft Operations Unit (AOU) retains overall authority. BA’s allocations reach the AOU through IDAHO and TMS. The unit validates them before publication and Heathrow can override them. The airport also checks aircraft dimensions against stand sizes held in a database. [Heathrow aerodrome manual, §14.2.1–4][I13]

Consider the same arrival at two points in time. Early in the day, the passenger in row 12 is due to leave from a building near the planned stand. During descent, her onward flight changes gates. The booking is still accurate, yet the walk that justified the allocation has changed. A useful recommendation would show which version of the plan it used and which alternative remained available when the team saw it.

A connecting passenger may have to change terminals and clear security. Their bag takes a different route. Two outcomes matter here. Does the passenger reach the gate in time? Does the bag make the same flight? In the example, switch the first aircraft’s stand and watch what happens to the second. [Heathrow flight connections guide][I14]

{{ include_html("snippets/analisis-de-empresas/iag/stand-choice.html", anim_shell="on") }}

## One group, several operating processes

British Airways and Iberia formed the group through their merger in January 2011. IAG acquired Vueling in 2013 and Aer Lingus in 2015. The group also includes LEVEL, IAG Loyalty and IAG Cargo. IAG reported €33,213 million in revenue and €5,024 million in operating profit before exceptional items in 2025. A connecting network sells a whole itinerary, while aircraft, crews, stands and slots face local constraints. IATA formalises the standard minimum interval for transferring a passenger and their baggage from one flight to another. That threshold constrains which connections can be scheduled. The ground decision deals with conditions on the day. [IAG, financial statement background][I2] · [IAG, current group][I3] · [IAG, 2025 annual report, financial highlights][I4] · [IATA, minimum connecting time][I5]

The digital foundations came before the predictive layer. British Airways credited modernisation in check-in, flight planning and load-control systems with part of its 2025 improvement. The May release places the tools within £100 million of investment in operational resilience, alongside changes in Heathrow working practices and 600 additional operational roles. With fewer system failures and more capacity to act, the same alert can have a different effect. [IAG, 2025 annual report, British Airways][I6] · [British Airways, May 2025][I1]

{{ include_html("snippets/analisis-de-empresas/iag/capital-publicado.html", anim_shell="on") }}

## Where does the AI enter the decision?

In 2023, two years before announcing the 160,000 minutes, BA was already telling investors how Mission Control gave teams a live view of aircraft and vehicles. They could adjust the stand plan in advance to help passengers and bags make connections. In the same presentation, Pathfinder combined weather, air traffic control, capacity and connection information to anticipate delays. Digital coordination predates the savings now attributed to the application. [IAG Capital Markets Day 2023 transcript, p. 39][I15]

The 2025 release again distinguishes stand allocation from predicting which routes face delays. It is tempting to match the two names from 2023 to the two tools described in 2025. We lack an explicit link between versions and a deployment history. That matters for the baseline. Comparing the application with an empty whiteboard could give it credit for capabilities BA already had. [BA on operational resilience][I1] · [IAG operations demonstration][I15]

| Question | Published evidence | Missing test |
|---|---|---|
| What enters the system? | Onward itineraries for the inbound flight | Age of the data and treatment of last-minute changes |
| What does it predict? | BA separately describes routes at risk of delay | Whether predictions feed stand allocation and how accurate they are |
| What does it optimise? | BA links the allocation to onward connections | How it weighs waiting time, passengers, bags and competing arrivals |
| Who can intervene? | BA allocates at T5 and Heathrow validates and can override | A record of recommendations, human changes and overrides |

**An alternative explanation.** A simple rule could count travellers with tight connections for each gate and rank compatible stands by distance. A trained model might improve on that rule if it could estimate walking times more accurately as congestion changes. A useful comparison would give the simple rule and the deployed system the same inventory of stands. Public disclosures do not identify the allocation algorithm, its training data or any incremental gain from machine learning.

The airport’s architecture does establish one boundary. IDAHO and TMS are part of the documented allocation process. The manual describes no direct connection between BA’s application and those systems. To reconstruct a single case we would ask for three records, each with a timestamp and plan version. The first would capture the choices visible to the team, the second the allocation submitted and the third the airport’s validation. A difference between the last two could reflect intervention by Heathrow. Counting that as a model error would distort the evaluation. [Heathrow, §14.2][I13]

## Which clock recorded the 160,000 minutes?

Suppose a stand change lets an aircraft carrying a hundred passengers leave ten minutes earlier. The aircraft record shows ten minutes gained. If every traveller still has those ten minutes in hand at the final destination, that adds up to a thousand passenger minutes. If one person avoids spending the night in London, the most valuable consequence of the change might fall outside both counts. **This is an illustration.** BA’s release does not say which clock it used, how long it counted savings or how it estimated the delay that would have occurred without the application. [BA, 14 May 2025][I1]

One way to audit the total is to ask the team to reconstruct a single flight. When was the previous plan frozen? Was another aircraft waiting? How many people boarded before the gate closed? Then repeat the calculation for every eligible flight, including those where the tool changed nothing or made the wait worse. Selecting only successful interventions would inflate the saving.

The same release credits a weather programme with a further 243,000 minutes. A storm can delay the very arrival that later needs a stand change. Adding the two estimates would require checking for common flights, overlapping intervals and a shared definition of delay. We also lack a breakdown of the £100 million investment by application. Dividing the whole budget by one tool’s minutes would give a cost figure with no useful economic meaning. [BA on operational resilience][I1]

## What each punctuality measure covers

{{ include_html("snippets/analisis-de-empresas/iag/punctuality.html", anim_shell="on") }}

The passenger in row 12 could watch her onward flight depart exactly on time without her. The departure record would count that flight as a success. To understand her journey we need a boarding record. The three series in the chart cover different populations, and BA’s 86% at Heathrow covers a single quarter. Heathrow includes BA flights, so part of the sample we want to evaluate also appears in the airport comparison. EUROCONTROL recorded fewer weather-related flow restrictions than in 2024. A milder year could lift all three series together. [IAG on BA performance][I6] · [BA mainline][I7] · [BA first quarter][I1] · [EUROCONTROL, figure 8][I8] · [2025 review][I9]

The limits became visible in 2026. Through September, IAG's operated capacity in available seat kilometres fell 0.2% year on year, against an initial plan for around 3% growth. The group cited conflict-related cancellations in the Middle East, aircraft availability linked to engine issues, and air traffic control disruption. A tool can help reassign an aircraft or raise an earlier warning. Those decisions still depend on whether the flight can operate and what the network authorises. [IAG, 9M 2026 results, operated capacity][I10]


## What transfers to another airline?

IAGi offers an observable path for transferring what teams learn. Aer Lingus tested AISmartPlan with real constraints from flight schedules, aircraft availability and staffing. In May 2026 IAG announced a rollout into maintenance production planning after the trial and said the airline had signed a multi-year commercial agreement. The planning manager said daily work that used to take hours could be done in minutes. The announcement gives neither rollout coverage nor avoided aircraft downtime. It describes work scheduling. IAG separately describes its in-house IAG.ai Engine Optimisation System for engine lifecycle costs, also linked to Aer Lingus. The sources describe different products and decisions. [IAG, AISmartPlan agreement][I11] · [IAG, H1 2025 results presentation][I12]

The 2025 report explains how the engine system balances regulatory requirements, parts availability and labour when scheduling maintenance. Two tools can compete for the same resource even when they optimise different tasks. If an engine inspection takes the only shift with qualified staff, the daily schedule needs to reflect that commitment. To verify integration we would ask to see how a job approved in one system reserves capacity in the other. [IAG on transformation][I18]

The useful thing to take from Heathrow to another airline is the testing method. Bringing a maintenance task forward could keep an aircraft in service tomorrow or occupy the only team available for another repair today. A faster schedule frees a planner’s time. Fleet availability also requires parts, people and a maintenance window. We would count planning hours separately from aircraft hours recovered and track which other job moved.

## Who answers for a poor allocation?

IAG’s 2025 annual report identifies a group AI governance committee and equivalent committees at the operating companies. They assess initiatives. The report does not disclose an approval record for this application, intervention thresholds or who reviews a particular allocation inside BA. Heathrow’s authority over the stand and IAG’s oversight of its technology address different problems. [IAG risk management, p. 86][I16] · [Heathrow, §14.2][I13]

**Controls we would test.** To compare journeys, the team could begin with counts by onward flight and time remaining. When would it need a traveller’s identity? Who could see that detail and how long would the history survive? BA does not disclose the fields it uses. The evaluation should look separately at passengers who need assistance. A journey time based on an unassisted walk can hide the wait for an accessible vehicle.

If gate updates stop arriving, a recovery test would show the age of the last plan, withdraw the stale recommendation and record how the team allocates the stand under its usual procedure. A system that works only on quiet days could perform well on average and fail at the very times when missing a connection costs most.

## How to test whether more passengers make their connection

A practical test would start with inbound flights carrying connecting passengers and more than one feasible stand. Within comparable connection banks, local rules would stay in place while authorised teams alternated between seeing and not seeing the recommendation. Log the stands available at the time, the recommendation, the decision and the reasons for any override. The primary outcome would be missed connections per eligible passenger, with baggage tracked separately. Measure waits for stands and delays shifted to following flights so that one connection does not improve at another's expense. Grouping by connection bank or operating window helps capture that interference.

{{ include_html("snippets/analisis-de-empresas/iag/puesto-conexion.html", anim_shell="on") }}

The business case would deduct the costs of integration and operation from observed savings in rebooking and recovered operating time, counting each benefit once. Days with restrictions, excluded flights and uncertainty should be reported. That would show whether the improvement follows the stand-allocation decision or an overall improvement in the operation. [IATA, minimum connecting time][I5] · [EUROCONTROL, 2025 report, Figure 8][I8] · [British Airways, May 2025][I1]

For every stand reassignment I would reconstruct the route from the original stand, including checks and waiting times. I would credit the move with a saved connection only if the passenger boarded and the alternative route would have left them behind. Estimates that hinge on a few seconds of queueing are the least certain.

{{ include_html("snippets/analisis-de-empresas/iag/contraste.html", anim_shell="on") }}

## From a saved connection to an avoided cost

If the passenger in row 12 misses her flight, there is a second decision to make. She might receive an alternative in time to leave that afternoon or spend the night in London. IAG describes automated messages and self-service options during disruption. Iberia, Vueling and BA have expanded these services on the web and WhatsApp. The quality of recovery changes the economics of preventing the original problem. An empty seat an hour later carries a different marginal cost from missing the last flight of the day. [IAG on customer care during disruption][I17]

To separate the two effects we would keep the original booking and the actual arrival time at the final destination, even if the system rebooks the passenger before landing. Otherwise an early rebooking could erase a missed connection from the count. We would publish two outcomes. How many travellers caught their original flight? How long did it take the others to reach their destination?

{{ include_html("snippets/analisis-de-empresas/iag/break-even.html", anim_shell="on") }}

The chart allocates a hypothetical integration and running cost across ten thousand travellers. The €200 saving per connection already deducts extra costs of handling that journey. If delays transferred to other flights cost a further €400 in total, the threshold rises from ten connections to twelve. If savings fall to €100 a traveller and that €400 remains, it takes twenty-four. The answer depends on who benefits and who absorbs the wait.

In the accounts we would look for payments to hotels and suppliers, transport, baggage expenses and incremental rebooking costs. An empty seat on a BA flight and a ticket bought from another airline can solve the same problem at very different prices. We would also exclude the original fare from automatic savings. The passenger has already paid it. To value future loyalty we would need to observe repeat purchases and compare them with those of similar travellers.

## The twenty minutes that change a Heathrow connection

Connection analysis cannot treat every minute saved as a minute of reusable capacity. At Heathrow, British Airways operates from Terminals 3 and 5, and passengers must be at the gate at least 20 minutes before departure. Minimum connection times depend on the itinerary and airport. The [British Airways connections guide](https://www.britishairways.com/content/information/airport-information/flight-connections) shows why a decision to hold or protect a connection is constrained by terminal transfers, security, baggage and boarding closure.

An evaluation of a prediction tool should start with the population of itineraries that could connect, not only travellers who arrived late. For each case, record the expected arrival time, assigned gate, transfer time, boarding, bag and alternative flight. Results should distinguish connections saved, passengers held who still missed the flight and customers harmed by an unnecessary delay. Counting only protected connections hides the cost of delaying the aircraft and the effect on passengers already on board.

The alternative is to apply published connection thresholds and escalate exceptions to a coordinating team that knows the inbound flight status, occupancy and next departure. A model adds value if it predicts more accurately which connections remain feasible and what delay is proportionate using data available before doors close. BA’s public guidance gives practical constraints, not a measurement of IAG performance or proof that a particular prediction avoids costs. Value should be measured per passenger and operation, including baggage and compensation, not only the punctuality of the held flight.

The decision time must also be recorded. A correct recommendation that arrives after the gate closes cannot save the connection, even if the forecast classified the risk correctly.

Opportunity cost includes other passengers relying on the same aircraft and belongs in the same accounting.

## What would change our assessment?

**If more people connect and the rest of the operation holds steady**, look for the mechanism on flights where teams switched stands in time. Keep every flight in the assigned time windows when estimating the overall effect. Comparing only reassigned flights would select precisely those cases where the team spotted a problem.

**If punctuality improves while missed connections hold steady**, system upgrades, staffing and weather become stronger explanations. The next question is whether the application cut coordination work. Measure staff time and calls avoided, including on flights that kept their original stands.

**If more passengers make it but more bags stay behind**, weigh the rebooking savings against delivery costs and claims. An avoided night in a hotel and a bag delivered the following day both leave observable costs. A minute saved is worth more if the airline can put the freed resources to work elsewhere.

Return to row 12. The strongest evidence would let us follow her transfer from the gate change through boarding and reconstruct what happened to the second aircraft. BA has explained why the onward itinerary matters before an aircraft parks. Valuing that decision also requires counting the people who waited because of it.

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
[I13]: https://www.heathrow.com/content/dam/heathrow/web/common/documents/company/team-heathrow/airside/useful-publications/Airside_Aerodrome_Manual_V10_1.pdf#page=51
[I14]: https://www.heathrow.com/connecting-flights
[I15]: https://www.iairgroup.com/media/ie2jwyfp/iag-capital-markets-day-2023-event-recording-transcript-2.pdf#page=39
[I16]: https://www.iairgroup.com/media/vdghgv15/iag-annual-report-and-accounts-2025.pdf#page=88
[I17]: https://www.iairgroup.com/media/vdghgv15/iag-annual-report-and-accounts-2025.pdf#page=25
[I18]: https://www.iairgroup.com/media/vdghgv15/iag-annual-report-and-accounts-2025.pdf#page=63
