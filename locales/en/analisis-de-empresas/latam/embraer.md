---
title: Embraer · Which part is worth expediting?
seo_title: Embraer · Which part is worth expediting?
description: Smart Planning helps Embraer forecast shortages and excess parts. Which order to expedite when two suppliers determine the assembly date.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Embraer developed Smart Planning with Aquarela Analytics.
- Its model forecasts material shortages and surpluses.
- Express freight only saves time if the other parts are available.
---

# Embraer · Which part is worth expediting?

{{ include_html("snippets/analisis-de-empresas/latam/embraer/laboratorio.html", anim_shell="on") }}

A supplier offers to ship two aircraft parts early. The warehouse holds twelve units of part A and eight of part B. If each aircraft needs one of each, choosing A raises inventory without completing a single extra kit. Choosing B lets the team prepare ten kits instead of eight.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/juegos.html", anim_shell="on") }}

That two-part warehouse is imaginary. Brazilian manufacturer [Embraer and Aquarela Analytics](https://www.embraer.com/media-center/en?detail=23600&mediatype=NEWS) spent ten months assessing more than two terabytes of information to integrate supply chain data. In December 2025 Embraer described Smart Planning, a dashboard that uses a predictive model to anticipate material shortages and surpluses and inform purchasing.

The costliest decision in this example might be promising the two parts to different aircraft. Purchasing clears two shortages, yet each line still waits for the component that went to the other. My hypothesis is that Smart Planning’s value depends more on resolving allocation conflicts across programmes than on predicting the factory’s average consumption.

## An order changes status before it reaches the shop floor

At the end of the third quarter of 2026, [Embraer’s backlog](https://www.embraer.com/media-center/en/?detail=33246&mediatype=NEWS) totalled 35.7 billion US dollars, including 15.8 billion in commercial aviation. The same release reported that Luxair converted three E190-E2 purchase rights into firm orders and secured one additional right. A poorly designed spreadsheet might treat all four transactions as aircraft requiring equally urgent procurement.

A right may justify reserving supplier capacity when manufacturing takes a long time. Committing to non-cancellable customer-specific parts is a different bet. It turns on whether another configuration can use them, cancellation charges and how long the supplier will hold the production slot. The release gives no procurement terms for those aircraft. The contract change illustrates the information a planner needs.

### The platform procurement already had

A year before presenting Smart Planning, Embraer [completed the ONEChain rollout](https://www.embraer.com/media-center/en/?detail=14879&mediatype=NEWS). In November 2024 it described bringing operations with suppliers and partners onto one platform. If a buyer learned about a delay sooner because the supplier’s confirmation went straight into the system, a source of improvement already existed before the predictive model was announced.

To measure the next improvement I would reconstruct three dates for the same order. When could the buyer see the first sign of delay in the shared data? When did the dashboard issue its alert? When did the order change? A week of advance warning can disappear if the buyer only has authority to change quantities at a monthly supplier meeting.

The [2024 filing with the SEC](https://www.sec.gov/Archives/edgar/data/1355444/000119312525069283/d914513d20f.htm) explains why Embraer wants partners to take responsibility for complete systems. Sharing development reduces the manufacturer’s investment needs and the number of direct suppliers per product. It also changes what procurement can see. A complete assembly can show as confirmed while the partner is still waiting for a part from its own supplier.

## Timing matters as much as quantity

The bill of materials says what a particular model and configuration require. The assembly schedule adds when it is needed. Two identical items in stock may be reserved for different customers’ orders. A third may be at the receiving dock awaiting document checks.

<figure>
  <img src="/assets/images/embraer/contexto.jpg" width="1280" height="853" loading="lazy" decoding="async" alt="Embraer EMB-120ER Brasilia beside the heavy maintenance hangar at Wagga Wagga">
  <figcaption>An Embraer EMB-120ER Brasilia beside the maintenance hangar at Wagga Wagga, Australia, in April 2014. The next outstanding job matters when deciding whether to expedite a part. An early delivery changes little if another task keeps the aircraft on the ground longer.<br><small><a href="https://commons.wikimedia.org/wiki/File:Embraer_EMB-120ER_Brasilia_%28N510KT%29_parked_at_the_REX_heavy_maintenance_hangar_at_Wagga_Wagga_Airport.jpg">Bidgee</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/au/">CC BY-SA 3.0 AU</a></small></figcaption>
</figure>

In our example, the two B parts arrive on Thursday. If the first shift that needs them starts on Wednesday, the order arrives late even though the weekend inventory report shows enough stock. I would ask the dashboard to display a ready-for-assembly date alongside the estimated arrival date.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/plazo.html", anim_shell="on") }}

There is a limit to what the buyer can resolve. If both kits also need a third part due on Monday, moving B from Friday to Thursday leaves assembly unchanged. The decision changes as soon as the supplier of that third item confirms a new date.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/tercera.html", anim_shell="on") }}

For that kind of assembly I would ask the partner for the last completed manufacturing milestone and the usual duration of remaining tests. Two suppliers can keep Friday as the delivery date even though one has packed the equipment and the other is waiting for a test result. The distinction matters if the buyer can still book transport or swap two assembly slots.

In its [2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/1355444/000162828026021824/erj-20251231.htm), Embraer puts materials and equipment purchased from risk-sharing partners and other major suppliers at 73.7% of consolidated production costs in commercial aviation, executive aviation and defense and security. That explains the interest in anticipating disruptions. Estimating the economic benefit requires knowing which purchases allow a date change and what the change costs.

I would ask the supplier for a second date, the last point at which it accepts a change without penalty. If two alerts predict the same delay cost, I would handle the one whose free adjustment window closes that afternoon first. A report sorted only by part value could miss a chance to move a delivery without paying an extra dollar.

## Who can release a reservation

An alert ought to show which aircraft loses priority if the buyer accepts it. Suppose a customer postpones acceptance of a completed aircraft. A spare might appear available in the system even though the contract requires delivery alongside the aircraft. Before reallocating it, I would ask planning to identify the affected order and the contract owner to confirm permission. Engineering approval of a substitute part would remain a separate decision.

The [supplier assessment guide](https://www.embraer.com/media/ut4dt50b/guia-de-fornecedores-esc-2024_final-2.pdf?rmode=pad&v=1dc5547e674de50#page=6) combines delivery performance and quality when shortlisting award candidates. In April 2026 [Embraer recognised suppliers in ten categories](https://www.embraer.com/media-center/pt?detail=25484&mediatype=NEWS) for work in 2025. Award criteria do not describe the dashboard rules. They do point to a tension worth measuring. A supplier may meet the agreed date and still appear late because the factory brought assembly forward after placing the order.

I would retain three dates for each batch. First comes the supplier’s commitment, then the assembly requirement when purchasing confirmed the order, and finally the actual release after receipt. If the first and last coincide but the requirement moved forward, penalising the supplier would degrade the data behind the next forecast.

### The same part on an aircraft already flying

In aftermarket services, [Embraer offers a pool of repairable components](https://embraer.com/commercial-aviation-service-support/parts-solution/en/). Customers can draw on available parts while a repair is arranged. Lending a unit depends on how many components will return from repair in time for the next operator. In assembly the question is which aircraft can be completed. In the pool the return date of the removed unit matters as well.

In 2019 [Airbus announced development of a flight-hour service linked to Skywise](https://www.aircraft.airbus.com/en/newsroom/press-releases/2019-06-airbus-services-launches-fhs-powered-by-skywise). It proposed connecting identification of a need with component delivery and installation. The useful comparison for Embraer comes at the end of that sequence. A package delivered to the airport can meet its logistics deadline and arrive after the shift of the team authorized to install it.

I would keep rights to factory inventory separate from rights to parts committed to operators. Finding a unit physically close to assembly can trigger an inquiry. The answer depends on ownership, approved configuration and obligations to the customer who funded its availability. Releasing a reservation without checking all three could move a production delay to another customer’s fleet.

## Part risks resolved before assembly

Embraer says in its [Smart Planning announcement](https://www.embraer.com/media-center/en?detail=23600&mediatype=NEWS) that the dashboard uses a predictive model to improve visibility into possible material shortages and excesses in aircraft production. Embraer and Aquarela evaluated more than two terabytes over ten months, but published no accuracy or shortages avoided. An operating test would follow a supply alert through a purchasing decision to the assembly station that needed the part.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/umbral-operativo.html", anim_shell="on") }}

I would take one hundred supply-risk alerts tied to specific parts and record aircraft configuration, supplier, required date and purchase order. An event counts as resolved before assembly only when purchasing documents an intervention and the part reaches the station before it is needed, without creating unused stock that remains tied up. An alert that disappears because the production date moved is not a recovery attributable to the dashboard. I would record that cause separately.

The chart sets out three hypothetical results for alerts resolved out of one hundred. At 25, I would keep Smart Planning as a search signal and require the planner to confirm every option with production and the supplier. At 60, I would consider prioritizing urgent purchases in part families with fewer reschedules. At 85, I would test expansion to another line, but only after checking that alerts do not increase excess orders. These bars are not Embraer results. They are thresholds that would trigger different operating decisions.

I would follow each alert with a part key and timestamp. The prediction must be frozen before the supplier call, and the reason for action recorded. If an urgent purchase brings delivery forward, I would compare the original promise and actual date with another part in the same family and lead-time range. I would also count cancellations, part-number substitutions and configuration changes. Otherwise the system could claim an improvement that came from engineering or a commercial decision.

The cost runs both ways. A shortage can stop assembly, push tests and affect aircraft delivery. Excess stock ties up cash, consumes storage and can become obsolete after a design change. I would therefore report stoppage days avoided, added inventory value and urgent orders that went unused beside the resolution rate. A stocking decision should reflect risk and criticality rather than one uniform score.

The announcement confirms an evaluation and purpose, not measured savings. To support an efficiency claim, Embraer would need to show shortage and excess rates by part family before and after, with comparable volume, configuration and periods. If more alerts are handled but excess stock or expedited freight grows, adoption alone would not justify its cost. If interventions prevent shortages without shifting the bill into inventory, the case for expansion would be stronger.

## The express freight test

Suppose expedited freight costs 1,200 dollars and avoiding one day of delay on the batch saves 800 dollars of variable costs. Recover one day and the decision costs 400 dollars. Recover two and it saves 400. A single day flips the outcome. The calculation still needs evidence that resources can actually be reassigned.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/flete.html", anim_shell="on") }}

To evaluate the forecast I would reconstruct the purchasing plan available each Monday. I would hide subsequent changes, including actual receipt dates. I would compare alerts with the team’s decisions and also record expedited shipments that ended up sitting in the warehouse.

Freight provides a way to measure the cost of a false alarm. If the supplier reports that part B is already moving ahead of schedule and the alert stays open, I would ask how late the rush pickup can be canceled. While cancellation is possible, a timely update is worth at most &#36;1,200 in the example. Once the carrier has left, the same information is worth less.

I would therefore distinguish the quality of the first recommendation from the ability to withdraw it. I would log free cancellations, partial fees and requests made too late. A model flagging more incidents can pay for itself if the team cancels unnecessary precautions in time. The transport contract determines the cost of being wrong early.

## How much certainty 1,200 dollars buys

At the time of payment the third part’s arrival is uncertain. If expedited delivery can save either two days or none, the potential gross benefit is 1,600 dollars. It must work three times in four to cover the premium. The supplier can meet its commitment and the model correctly identify a shortage, yet the buyer may still lose money if a different assembly condition fails.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/contraste-economico.html", anim_shell="on") }}

I would estimate that probability from similar cases closed before the decision. A week of simultaneous delays across suppliers calls for particular care. Treating their historical on-time rates as independent misses the possibility that a single transport disruption could leave several boxes on the ground.

For recurring shortages I would price a different way to buy time. Holding an extra interchangeable part for a year may cost less than repeated urgent shipments. Financing, storage and losses on a configuration change all belong in the comparison. For a customer-specific part nearing a design revision, the last item could decide the purchase.

To price a spare unit I would use the timetable of the program that can still consume it. If production of that variant ends in six months, there is little time to recover the money. Procurement should get an alert when the last compatible order is canceled even if total inventory value barely moves. The next way out may involve negotiating a return to the manufacturer.

Embraer’s accounting policy makes the risk concrete. For ordinary inventory it considers inactivity of more than two years together with no planned production use. It also covers expected losses from excess stock. For spare parts it applies a specific test including technical obsolescence or inactivity for more than two years. Buyers can act well before that deadline.

## The scale of Embraer

Embraer [delivered 244 aircraft in 2025](https://www.embraer.com/media/4i2hiv1w/release_earnings_4q25_eng.pdf#page=5), up from 206 in 2024. The 2025 deliveries included 155 executive jets, 78 commercial aircraft and 11 defence aircraft. The fourth quarter accounted for 91 deliveries. The purchasing schedule has to accommodate both that concentration and differences in configuration.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/entregas.html", anim_shell="on") }}

In its [2026 guidance](https://www.embraer.com/media/4i2hiv1w/release_earnings_4q25_eng.pdf#page=3) the company expected to deliver 80 to 85 commercial aircraft. That is a production target. To understand Smart Planning’s contribution I would track a different series, complete kits available at the start of each shift, alongside cash tied up in stock and express freight costs. Having everything on time tells us little if every part was bought twice.

### What made up the &#36;3.27 billion in inventory

The [balance sheet published with the 2025 results](https://www.embraer.com/media/4i2hiv1w/release_earnings_4q25_eng.pdf#page=20) provides three inventory snapshots. Starting in September, the manufacturer appears to have released considerable capital in three months. Using the previous year-end reverses the direction of change. That poses a problem for anyone trying to measure the impact of a dashboard announced in December using only the launch quarter.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/decision.html", anim_shell="on") }}

The inventory note in the 20-F explains much of the annual increase. Net raw materials climbed from &#36;1,218 million to &#36;1,356.1 million. Work in progress rose from &#36;840.9 million to &#36;995.4 million. Those changes add up to &#36;292.6 million, about 88% of the &#36;331 million net increase. Inventory still in transit moved the other way, from &#36;163.2 million to &#36;132.2 million.

Another change deserves a discussion with suppliers. Advances in that note rose from &#36;39.1 million to &#36;82.4 million. If a component maker requires early payment to secure a date, Embraer can protect its delivery schedule by parting with cash sooner. I would check how much of the increase fits that explanation and which orders received priority in exchange for payment.

Finished goods barely moved, from &#36;76.8 million to &#36;77.1 million. Yet the count rose from seven aircraft to ten. The table shows three Ipanemas at the end of 2025 against none a year earlier, with unchanged counts for the four Phenom and Praetor models listed. A difference of three aircraft can have little accounting impact because of product mix and the cost of individual aircraft.

## A factory spreading work more evenly

In [the first nine months of 2026](https://www.embraer.com/media-center/en/?detail=32874&mediatype=NEWS) Embraer delivered 175 aircraft against 153 a year earlier. The company highlighted progress in spreading production more evenly across the year. That offers a competing explanation. Smoothing workloads can reduce rush orders even with unchanged forecasts. The nine-month figure also combines aircraft families while the 80 to 85 guidance covers commercial aircraft alone.

I would match weeks by scheduled assembly positions within a programme. For a family just adopting the dashboard I would measure station hours lost to missing material. I would repeat the measurement for a later adopter using the same supplier. I would check whether improvements began before rollout and whether the newly equipped programme had simply taken parts from the comparison group.

### Which investment can be linked to Smart Planning?

Embraer reports &#36;167.9 million in 2025 capital expenditure across commercial aviation, executive aviation and services and support in its 20-F. The filing describes how it capitalizes certain product development costs and investments in facilities and equipment. The procurement application has no individual line in that figure. Aquarela and Embraer disclose the duration of the initial work and the volume of information studied.

{{ include_html("snippets/analisis-de-empresas/latam/embraer/capital-publicado.html", anim_shell="on") }}

In its [third-quarter 2026 results](https://embraer.com/media-center/en/?detail=33864&mediatype=Not%C3%ADcias) the company reported &#36;627.7 million of adjusted free cash flow excluding Eve. Among the reasons it cited customer payments before delivery. Linking any improvement in cash management to the dashboard would require separating those receipts from payments to suppliers and tracking which payment dates changed after an accepted recommendation.

I would add buyer time spent validating alerts and the cost of keeping connections current to the development contract. Once the system is running I would measure the expense of adding a supplier with different formats. If a second aircraft family can use the data without another manual reconciliation, the same saving per shipment will cover more of the next rollout.

## Smart Planning should anticipate critical parts without bloating inventory

Smart Planning covers purchases and production-part inventory, so success should mean a part is available when the line needs it, not that an alert was issued. [Embraer’s inventory strategy](https://embraer.com/media/pmepft3m/annual-sustainability-report-2025-_-embraer-2505.pdf?rmode=pad&v=1dcec580e506820#page=132) says it shares long-term plans with suppliers for critical materials to anticipate needs and reduce line-disruption risk. The trade-off is tied-up capital and excess stock. Bringing a purchase forward can prevent a shortage while increasing inventory if the forecast does not materialize.

A long-lead part that blocks an assembly station is the operating example. The dashboard can warn that available stock will fall below need, but the buyer must check supplier orders, safety stock, repair returns and programme consumption. [ONEChain](https://www.embraer.com/corporate-suppliers-supplier-relationship-management/en) integrates supplier operations and standardizes processes. [Supplier quality requirements](https://www.embraer.com/suppliers/quality-requirements/en/) call for a quality-management system that sustains product and process improvement. A dashboard recommendation still needs to connect to a documented action and timely receipt.

The decision is to start with materials that have long lead times, a history of interruptions and few substitutes. [The 2025 supplier council](https://www.embraer.com/media-center/pt?detail=22512&mediatype=NEWS) addressed digitalization and resilience, while [the Bharat Forge agreement](https://www.embraer.com/media-center/en/?detail=26116&mediatype=NEWS) illustrates sourcing diversification for forged materials. A second source does not remove qualification, transit or quality risks.

I would track assembly-station hours lost to shortages, expedite shipments, inventory days, obsolete excess, critical-part coverage, alert acceptance and actual receipt date. Keep a comparable programme without the recommendation and check whether improvements began before rollout. If shortages and urgent freight fall without obsolete stock rising, expand. If only stock rises, restrict purchases to parts with a confirmed supplier and a documented line-stop risk. To prevent the measure from rewarding early buying, calculate inventory days of supply by family and the value left unused at programme close. Compare each forecast with the actual need date and quantity received, not the supplier’s promise date. A rejected alert is useful evidence when the buyer records why, such as an approved substitute or design revision. Keeping that history supports learning without turning every recommendation into an automatic order.

## The quarter-end buying decision

I would expand the dashboard if lost hours fell consistently at stable capital tied up per equivalent aircraft. If availability improved by bringing every purchase forward, I would assess the result as an inventory investment against its financing cost. If production still stopped despite more accurate alerts, I would look at capacity contracts and change approval times before paying for another model.

The toughest test is following the part the buyer chose to leave in storage. Good planning should leave a trail of shipments that never happened because someone showed, in time, that the aircraft would have had to wait anyway.

I would leave one last check to finance. Whenever a buyer claims to have brought an aircraft delivery forward I would trace the file through customer acceptance. The factory might have gained two days while the customer kept the original appointment. In that case I would count overtime avoided and assembly slots released and keep the payment date actually recorded in the account.
