---
title: Embraer · Which part is worth expediting?
seo_title: Embraer · Which part is worth expediting?
description: Smart Planning helps Embraer forecast shortages and excess parts. Which order to expedite when two suppliers determine the assembly date.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Embraer developed Smart Planning with Aquarela Analytics.
- Its model forecasts material shortages and surpluses.
- Express freight only saves time if the other parts are available.
---

# Embraer · Which part is worth expediting?

A supplier offers to ship two aircraft parts early. The warehouse holds twelve units of part A and eight of part B. If each aircraft needs one of each, choosing A raises inventory without completing a single extra kit. Choosing B lets the team prepare ten kits instead of eight.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/juegos.html", anim_shell="on") }}

That two-part warehouse is imaginary. Brazilian manufacturer [Embraer and Aquarela Analytics](https://www.embraer.com/media-center/en?detail=23600&mediatype=NEWS) spent ten months assessing more than two terabytes of information to integrate supply chain data. In December 2025 Embraer described Smart Planning, a dashboard that uses a predictive model to anticipate material shortages and surpluses and inform purchasing.

The costliest decision in this example might be promising the two parts to different aircraft. Purchasing clears two shortages, yet each line still waits for the component that went to the other. My hypothesis is that Smart Planning’s value depends more on resolving allocation conflicts across programmes than on predicting the factory’s average consumption.

## An order changes status before it reaches the shop floor

At the end of the third quarter of 2026, [Embraer’s backlog](https://www.embraer.com/media-center/en/?detail=33246&mediatype=NEWS) totalled 35.7 billion US dollars, including 15.8 billion in commercial aviation. The same release reported that Luxair converted three E190-E2 purchase rights into firm orders and secured one additional right. A poorly designed spreadsheet might treat all four transactions as aircraft requiring equally urgent procurement.

A right may justify reserving supplier capacity when manufacturing takes a long time. Committing to non-cancellable customer-specific parts is a different bet. It turns on whether another configuration can use them, cancellation charges and how long the supplier will hold the production slot. The release gives no procurement terms for those aircraft. The contract change illustrates the information a planner needs.

## Timing matters as much as quantity

The bill of materials says what a particular model and configuration require. The assembly schedule adds when it is needed. Two identical items in stock may be reserved for different customers’ orders. A third may be at the receiving dock awaiting document checks.

In our example, the two B parts arrive on Thursday. If the first shift that needs them starts on Wednesday, the order arrives late even though the weekend inventory report shows enough stock. I would ask the dashboard to display a ready-for-assembly date alongside the estimated arrival date.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/plazo.html", anim_shell="on") }}

There is a limit to what the buyer can resolve. If both kits also need a third part due on Monday, moving B from Friday to Thursday leaves assembly unchanged. The decision changes as soon as the supplier of that third item confirms a new date.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/tercera.html", anim_shell="on") }}

## Who can release a reservation

An alert ought to show which aircraft loses priority if the buyer accepts it. Suppose a customer postpones acceptance of a completed aircraft. A spare might appear available in the system even though the contract requires delivery alongside the aircraft. Before reallocating it, I would ask planning to identify the affected order and the contract owner to confirm permission. Engineering approval of a substitute part would remain a separate decision.

The [supplier assessment guide](https://www.embraer.com/media/ut4dt50b/guia-de-fornecedores-esc-2024_final-2.pdf?rmode=pad&v=1dc5547e674de50#page=6) combines delivery performance and quality when shortlisting award candidates. In April 2026 [Embraer recognised suppliers in ten categories](https://www.embraer.com/media-center/pt?detail=25484&mediatype=NEWS) for work in 2025. Award criteria do not describe the dashboard rules. They do point to a tension worth measuring. A supplier may meet the agreed date and still appear late because the factory brought assembly forward after placing the order.

I would retain three dates for each batch. First comes the supplier’s commitment, then the assembly requirement when purchasing confirmed the order, and finally the actual release after receipt. If the first and last coincide but the requirement moved forward, penalising the supplier would degrade the data behind the next forecast.

## The express freight test

Suppose expedited freight costs 1,200 dollars and avoiding one day of delay on the batch saves 800 dollars of variable costs. Recover one day and the decision costs 400 dollars. Recover two and it saves 400. A single day flips the outcome. The calculation still needs evidence that resources can actually be reassigned.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/flete.html", anim_shell="on") }}

To evaluate the forecast I would reconstruct the purchasing plan available each Monday. I would hide subsequent changes, including actual receipt dates. I would compare alerts with the team’s decisions and also record expedited shipments that ended up sitting in the warehouse.

## How much certainty 1,200 dollars buys

At the time of payment the third part’s arrival is uncertain. If expedited delivery can save either two days or none, the potential gross benefit is 1,600 dollars. It must work three times in four to cover the premium. The supplier can meet its commitment and the model correctly identify a shortage, yet the buyer may still lose money if a different assembly condition fails.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/contraste-economico.html", anim_shell="on") }}

I would estimate that probability from similar cases closed before the decision. A week of simultaneous delays across suppliers calls for particular care. Treating their historical on-time rates as independent misses the possibility that a single transport disruption could leave several boxes on the ground.

For recurring shortages I would price a different way to buy time. Holding an extra interchangeable part for a year may cost less than repeated urgent shipments. Financing, storage and losses on a configuration change all belong in the comparison. For a customer-specific part nearing a design revision, the last item could decide the purchase.

## The scale of Embraer

Embraer [delivered 244 aircraft in 2025](https://www.embraer.com/media/4i2hiv1w/release_earnings_4q25_eng.pdf#page=5), up from 206 in 2024. The 2025 deliveries included 155 executive jets, 78 commercial aircraft and 11 defence aircraft. The fourth quarter accounted for 91 deliveries. The purchasing schedule has to accommodate both that concentration and differences in configuration.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/entregas.html", anim_shell="on") }}

In its [2026 guidance](https://www.embraer.com/media/4i2hiv1w/release_earnings_4q25_eng.pdf#page=3) the company expected to deliver 80 to 85 commercial aircraft. That is a production target. To understand Smart Planning’s contribution I would track a different series, complete kits available at the start of each shift, alongside cash tied up in stock and express freight costs. Having everything on time tells us little if every part was bought twice.

## A factory spreading work more evenly

In [the first nine months of 2026](https://www.embraer.com/media-center/en/?detail=32874&mediatype=NEWS) Embraer delivered 175 aircraft against 153 a year earlier. The company highlighted progress in spreading production more evenly across the year. That offers a competing explanation. Smoothing workloads can reduce rush orders even with unchanged forecasts. The nine-month figure also combines aircraft families while the 80 to 85 guidance covers commercial aircraft alone.

I would match weeks by scheduled assembly positions within a programme. For a family just adopting the dashboard I would measure station hours lost to missing material. I would repeat the measurement for a later adopter using the same supplier. I would check whether improvements began before rollout and whether the newly equipped programme had simply taken parts from the comparison group.

## The quarter-end buying decision

I would expand the dashboard if lost hours fell consistently at stable capital tied up per equivalent aircraft. If availability improved by bringing every purchase forward, I would assess the result as an inventory investment against its financing cost. If production still stopped despite more accurate alerts, I would look at capacity contracts and change approval times before paying for another model.

The toughest test is following the part the buyer chose to leave in storage. Good planning should leave a trail of shipments that never happened because someone showed, in time, that the aircraft would have had to wait anyway.
