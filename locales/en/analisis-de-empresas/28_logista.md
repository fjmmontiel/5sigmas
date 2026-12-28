---
title: "Logista: from barcode to delivery route"
description: "How NACEX moves from parcel registration to delivery and what first-attempt delivery measures."
date: 2026-12-03
date_modified: '2026-12-27'
lang: en
seo_title: "Logista: from barcode to delivery route"
video_date: 2026-12-21
video_takeaways:
  - "Opening times can change the order of stops."
  - "First-attempt premium deliveries rose from 89% to 94%."
  - "Record courier changes to isolate the effect of routing."
---

# Logista: from barcode to delivery route

{{ include_html("snippets/analisis-de-empresas/logista/laboratorio.html", anim_shell="on") }}

*Evidence cut-off · 21 December 2026*

A courier has two shops on the delivery list. Shop A closes at 10. Shop B opens at 11. Both are expecting a parcel and are close to one another. If the vehicle reaches A before closing time, the courier may have to wait for B to open. Starting at B risks finding A closed. The distance between the two doors is short. The hour between A closing and B opening can determine how the delivery fits into the rest of the day.

This is a hypothetical scene. At NACEX, Logista's express courier business, Journey can guide couriers, group collections and deliveries, and allow them to call recipients to arrange another time or location. The company has also described a planning project that considers time windows. To establish its value, one needs to follow the proposed route through to delivery and count the work involved in resolving exceptions. [Logista, Journey launch][L3] · [NACEX in EAE Business School][L4]

{{ include_html("snippets/analisis-de-empresas/logista/ruta.html", anim_shell="on") }}

## An address has opening hours too

A loading and unloading access point in Meliana illustrates another dimension of the problem. The photographed sign specifies hours of 8 to 20 on working days. Anyone stopping there needs to consider that condition as well as the recipient's opening hours. A geocoded address places a point on the map. Access may change with the time of day, road conditions and the shop's activity.

<figure>
  <img src="/assets/images/logista/meliana.jpg" width="1080" height="1789" style="width:min(100%, 340px);height:auto" loading="lazy" decoding="async" alt="Loading sign in Plaça Major in Meliana showing working hours from 08:00 to 20:00 on working days">
  <figcaption><strong>Plaça Major in Meliana, Valencia.</strong> The sign photographed in 2018 illustrates an access restriction. The image does not establish that NACEX stopped here or that these hours still apply.<br><small><a href="https://commons.wikimedia.org/wiki/File:Senyal_de_c%C3%A0rrega_i_desc%C3%A0rrega_a_la_pla%C3%A7a_Major,_Meliana.jpg">Joanbanjo · Wikimedia Commons</a> · 2018-10-05 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

The sign is a historical reference from the public realm. It documents no NACEX stop and does not establish that Journey incorporates this restriction. It helps explain why a route plotted between coordinates needs additional information to become a feasible sequence. The conditions in force at each location must be checked before being used for planning.

Return to shops A and B. Suppose A can receive the parcel at 9.40 and B has staff available from 11. A route taking in A and then other customers might reach B when it opens. If the other destinations are in another area, that solution adds distance or time. The best sequence depends on the other deliveries, outstanding collections and the cost of waiting.

There is another possibility. The courier can call B and ask whether an authorised person can receive the parcel earlier. If the recipient agrees, the courier has a new option. If nobody can receive it, the time window remains unchanged. The call takes time and its outcome needs to be reflected in the handling of the shipment. A proposed route loses its validity if it relies on an agreement that has yet to be made.

## The parcel enters the system

In 2012 NACEX was already describing mobile terminals with online transmission and delivery confirmations by email and SMS. It introduced Smart Delivery in December 2014. The courier could read the barcode using the phone's camera and make proof of delivery available in real time. The company also mentioned recipient profiles with a history and an estimate of delivery probability. It did not explain how that probability was calculated. [NACEX, Smart Delivery, December 2014][L1]

Recording an event answers a precise question. Was the parcel received at the depot, loaded onto the vehicle or delivered to the recipient? The information is useful when someone checks a shipment's status and when the next worker needs to know what happened. Predicting a future delivery requires other data and a subsequent check of the prediction's accuracy.

Scandit describes a later stage of data capture. Franchisees checked the parcels received and drivers scanned them again as they loaded them. The Android app integrated with its technology can read several codes at once and highlight the parcels scheduled for a stop on screen. In the provider's case study, scanning is more than twice as fast as with the previous dedicated devices. [Scandit, NACEX case study][L2]

The provider reports more than five million barcodes scanned a month. Its results section puts app use above 70% of franchisee drivers, around a thousand people. The opening summary refers to franchisees. The difference in denominator makes it important to retain the specific description from each section. One parcel can generate several scans along the way. The codes scanned indicate the scale of data capture and give no count of unique deliveries.

The speed comparison concerns scanning. If identifying the parcels for a stop takes less time, the driver can devote that time to other tasks. Calculating how much shorter the day becomes would require measuring the number of scans, how long each takes and what other activities continue to constrain deliveries. Scandit publishes no sample or protocol in the case study that would make the result reproducible. It also gives no reduction in kilometres attributable to scanning.

## Journey accompanies the courier

Logista announced Journey on 10 May 2022. NACEX had published its presentation a few days earlier. The app guides collection and delivery processes, geocodes addresses and automatically groups visits. The company mentions machine learning and augmented reality among the technologies used. The announcement does not assign each function to a particular model or publish the number of routes using the tool. [Logista, Journey, May 2022][L3] · [NACEX, Journey launch][L10]

The calling function illustrates how a digital proposal combines with the judgement of the person on the street. If B agrees to delivery before 11, the courier can communicate the agreed change. Evaluating the outcome would require checking whether the new time was available to those handling the shipment and whether it was ultimately met. The ability to call is documented. The announcement does not establish that all systems update automatically following the call.

An incorrectly located address can alter a proposed route. So can a delivery that is still unavailable at the depot when the vehicle leaves. In the first case, correcting the location helps the courier find the destination. In the second, the parcel may need another journey. Counting both as planner failures would obscure which part of the process needs attention.

Journey's coverage is a different question from the size of the network. In 2022 NACEX reported more than 2,000 vehicles and 33 platforms. In February 2026 Logista spoke of more than 2,600 vehicles, 35 platforms and more than 300 franchisees. It also cited more than 4,000 NACEX.shop points in Spain and Portugal. These are network figures at different dates. The announcement does not say how many vehicles receive Journey proposals or how many shipments pass through its planning process. [Logista, NACEX network, February 2026][L11]

## How a route is prepared

In August 2023 Paco Ontiveros of NACEX's Digital Transformation team described a route preparation project in an EAE Business School report. The text explains the use of clustering and the vehicle routing problem with time windows, known as VRPTW. Clustering groups customers by location, demand and preferences. Planning takes account of time, distance, traffic, capacity and cost. [EAE Business School, NACEX case, p. 26][L4]

The name VRPTW identifies an optimisation problem. Visits need to be assigned to vehicles and the route ordered around each destination's time window. Conventional methods can seek solutions to this problem. A learned forecast of traffic or demand could feed into the calculation, but its contribution would need to be measured separately. The name of the routing algorithm alone does not establish the existence of a trained model.

The NACEX representative points out that customer dispersion and stop density vary between areas. A rural branch may cover many kilometres between deliveries. In an urban area, streets, access and the availability of stopping space can constrain nearby visits. Adapting the method to each context requires knowing which restrictions matter in practice to drivers.

The EAE text describes a project that was carried out. It gives no figures for coverage or acceptance of proposed routes. Nor does it establish whether the engine described is the one Journey uses. In its 2026 blog, Logista again mentions machine learning and predictive analysis for calculating routes in the NACEX context. Its sustainability report for the year cites route optimisation among the group's AI applications. None of these descriptions publishes a comparable result by route. [Logista, last-mile logistics, 2026][L12] · [Logista, FY26 sustainability report, pp. 140–141][L5]

Separating the contributions would require comparing at least the usual planning method and the optimised proposal on the same set of shipments. If the system uses learned forecasts, a further comparison would keep the optimiser and change only the forecast. This would help establish whether the result improves because visits are assigned better, duration is estimated more accurately or the input information has changed.

{{ include_html("snippets/analisis-de-empresas/logista/primera-entrega-nacex.html", anim_shell="on") }}

## The depot also determines when the parcel leaves

In October 2025 Logista reported that Körber had completed the installation of a sorter at NACEX's Santo Tirso platform near Porto. The installation has 32 outlets, automatic recirculation and barcode reading from five sides. The stated capacity is 6,000 shipments per hour. The platform was expanded to 2,150 square metres. [Logista, Santo Tirso, October 2025][L6]

{{ include_html("snippets/analisis-de-empresas/logista/unidades.html", anim_shell="on") }}

A capacity figure expresses how much the installation can process under the conditions considered. Establishing actual utilisation requires records of hourly throughput, downtime and shipments requiring additional handling. A depot able to sort more parcels may help vehicles leave. The effect on first delivery will also depend on when parcels become available and on destination hours.

The sorter acts before the driver completes the route. If waiting time at the depot falls, the vehicle may leave with more time to reach shop A before 10. That outcome does not establish that the planner found a better sequence. Equally, a well-ordered route may arrive late if the goods leave the depot later than planned.

Technical integration between the sorter, mobile capture and the routing engine requires its own evidence. The sources identify the three interventions, but do not describe a common architecture that would attribute their results to one system. For operations management, the distinction helps locate where waiting accumulates and which investment might reduce it.

## What the 94% says

Logista reported first-delivery effectiveness of 94% for NACEX premium services in FY2026, against 89% in FY2025. The target was 93%. For non-premium services, the report sets a target of 87%. The published 94% figure applies to the premium category. The company describes daily monitoring of the deadline for goods to be available at the depot, linked to route arrival times. [Logista, FY26 sustainability report, p. 119][L9]

{{ include_html("snippets/analisis-de-empresas/logista/premium.html", anim_shell="on") }}

The rise from 89 to 94 represents five percentage points. In a hypothetical set of a thousand premium shipments with the same definition, moving from one rate to the other would mean going from 110 to 60 shipments not delivered at the first attempt. The difference would be 50 shipments. The calculation illustrates the scale of the indicator and does not establish that the planner avoided those visits. That would require knowing which shipments used the system and the other conditions affecting each one.

What happens after a failed first attempt also matters. Some parcels may be delivered to an agreed collection point. Others require a later visit or return to the depot. A first-delivery rate summarises the initial outcome. The cost of the remaining cases depends on how many additional actions are needed and who performs them.

According to Logista, in FY2026 8% of NACEX's e-commerce shipments were delivered to NACEX.shop points. The figure concerns e-commerce. A greater proportion of collection points can bring several parcels together at one stop and change the likelihood of finding the recipient. Comparisons across years need to keep that mix of services and destinations visible. [Logista, FY26 sustainability report, p. 119][L9]

## The economics of a return visit

Consider a hypothetical route with a hundred deliveries to shops. Ten cannot be completed on the first visit. Suppose each case requires a second visit at an average incremental cost of €3, including time and travel. The additional cost would be €30. If better information on opening hours allowed six of those ten deliveries to be completed on the first round, four second visits would remain, costing €12.

The gross difference would be €18 per hundred deliveries under these assumptions. To achieve it, the courier may have spent time making calls or travelled further to meet time windows. If those actions cost an additional €10 in total, the balance would be €8 before the cost of the system. If they cost €22, the balance would be negative by €4. The decision depends on the full route and how often the situation recurs.

The €3 per visit is a simplification. A second visit on the same street may add little time if it coincides with another delivery. An isolated visit in another area may take a significant part of the day. Calculating the actual cost would require observing minutes, kilometres and resources used. If the vehicle had spare capacity, the immediate cost may differ from that of opening an additional route.

Costs are also distributed among participants. A franchise may bear the cost of the driver's time, while the depot and app incur costs elsewhere in the organisation. Assessing Logista's economic result would require knowing which party bears each cost and how it is passed on through contracts or rates. A time saving across the network does not automatically translate into the same amount of group margin.

In the case of A and B, calling B early may save a second visit if there is an agreed alternative. The call may achieve little if the shop keeps its opening time and the rest of the route does not allow waiting. Recording the reasons for changes would help distinguish resolved exceptions from those simply moved to another time.

## From route costs to Logista's accounts

In the financial year from October 2025 to September 2026, Logista reported revenue of €13,837 million and economic sales of €1,840 million. The company defines economic sales as ordinary revenue less procurement costs. Adjusted operating profit was €391 million, up 3.3%, while operating profit was €317 million, down 0.4%. The reconciliation includes restructuring costs and amortisation of assets arising from acquisitions. [Logista, FY26 results, pp. 3 and 6][L7]

{{ include_html("snippets/analisis-de-empresas/logista/capital-publicado.html", anim_shell="on") }}

Economic sales in Iberian transport reached €762 million, 4.2% more than in the previous year. The segment includes activities beyond express courier services. Logista reported high single-digit growth in economic sales for the courier business and attributed it mainly to more shipments in Spain. Higher volume can spread fixed costs over more shipments while also requiring additional capacity in some areas. The published accounts do not separate the planner's effect. [Logista, FY26 results, pp. 5–8][L7]

The Spanish market provides context for this volume pressure. The CNMC counted 1,335 million parcels in 2025, 10% more than in 2024. Parcel revenues were €7,325 million. These figures cover the whole sector. An operator may grow at a different rate depending on its customers, services and locations. [CNMC, 2025 postal sector report][L8]

The scale of NACEX itself also needs a date. Logista's 2019 annual report recorded 24.94 million NACEX shipments. The figure puts the historical size of the business in context. It measures neither FY2026 shipments nor how many routes use the planner. The scanning provider's five million monthly codes cannot update it either, because one shipment can generate several scans. [Logista, 2019 annual report, p. 21][L13] · [Scandit, NACEX case study][L2]

## A test using comparable routes

To assess coverage, Logista would need to identify the total number of eligible routes, how many receive planner proposals and how many are executed as proposed. An acceptance rate can be calculated over proposals received. Modified and rejected routes should be recorded separately, along with the reasons. If a driver changes the order because a street is closed, that correction forms part of the operational result.

{{ include_html("snippets/analisis-de-empresas/logista/prueba.html", anim_shell="on") }}

A test would compare equivalent days using usual and optimised planning. It would keep the departure depot, availability of goods, schedules, load, destination density and proportion of deliveries to collection points comparable. It would also account for traffic and differences between branches. The central measure could be cost per completed delivery, accompanied by kilometres and minutes, on-time performance, failed attempts and courier workload.

The evaluation would include licences, support and time spent reviewing proposals. If the system reduces kilometres but increases delays, both consequences need to be valued. If the 94% first-delivery rate improves because vehicles leave the depot more punctually, the contribution belongs to the change observed upstream. If routes using optimised planning reduce repeat attempts under equivalent conditions, there would be a firmer basis for attributing part of the benefit to the planner.

The Meliana sign and the hours of A and B remind us that each stop has its own conditions. An app can bring together data and suggest a sequence. The courier needs to resolve changes that arise during the day. The outcome that matters to Logista becomes visible when the parcel arrives, the attempt is recorded and the additional work needed to complete delivery is clear.

## The coordinate has to reach the right door

A geocoded address only helps if it takes the courier to the right entrance. Logista’s scale means that a small improvement per shipment can accumulate value, but it also multiplies the cost of a repeated error. In fiscal 2025 it recorded 1,809 million euros in economic sales, up 3%, and 13,536 million in total revenue, while adjusted EBIT fell 1.9% to 378 million [Logista annual results](https://www.logista.com/en/home/media/press-releases/20251106.html). Higher activity alone does not prove that route planning makes a delivery cheaper.

The corporate structure matters when interpreting those figures. Logista Integral says the holding company does not operate directly and activity is carried out through its operating company and other group entities [Logista Integral accounts](https://www.logista.com/content/dam/documents/logista-corporate/economic-financial-information/financial-reports/en/4.%20CCAA%20Logista%20Integral%20SA%20FY25%20ENG.pdf#page=45). A correct-address metric should preserve shipment unit, operating company, service type and location. If the model proposes a coordinate and an operator fixes it before loading, that cost differs from a wrong destination that makes the driver search or return.

The declared network exceeds 200,000 delivery points across six European countries, spanning pharmacies, temperature-controlled transport and parcel businesses [distribution and sustainability profile](https://www.logista.com/content/dam/documents/logista-corporate/informe-anual-qrs/en/7.%20Informe%20de%20Sostenibilidad%20Logista%202025%20-%20English.pdf#page=20). These routes should not be combined into one average without distinguishing constraints. A refrigerated pharmaceutical delivery has different windows and traceability from a convenience-goods drop. An average improvement could hide deterioration in the flow with the greatest operational risk.

The alternative to more complex geocoding may be to confirm doubtful addresses with the sender before dispatch. To decide, Logista should compare correct destinations before departure, search minutes, extra kilometres, failed deliveries and contacts per hundred shipments. The denominator should be an eligible delivery and unique destination, not the number of scans. If prior corrections lower detours and failures without increasing customer calls, automation adds value. If exceptions or late confirmations erase the saving, a simple check for low-confidence addresses may cost less. Published financial results do not yet isolate the impact of Journey or geocoding.

## The coordinate still has to get to the door

NACEX’s [Journey announcement](https://www.logista.com/es/home/media/press-releases/20220510.html) says the app geocodes addresses and groups collections and deliveries. That function can prepare a sequence, but a coordinate linked to the wrong entrance still leaves the courier to find the destination. A useful test separates the initial match, correction before departure and confirmed location on the route.

{{ include_html("snippets/analisis-de-empresas/logista/umbral-operativo.html", anim_shell="on") }}

An address arrives as text, sometimes with abbreviations, repeated numbers or an entrance on a side street. The geocoder proposes a location and the plan uses it to estimate the sequence. If the person preparing the route sees a discrepancy before loading the vehicle, they can correct it or ask the sender for more information. If nobody catches it, the detour appears later, after the courier has spent time looking for the door or must call the recipient.

The chart proposes one hundred addresses included in a dispatch, distinguishing those verified at the correct location before planning from those needing a correction first. The three states are assumptions and do not describe NACEX or Journey. The denominator does not count scans or delivery attempts. An address may receive several scans in one shipment, so the appropriate unit is the unique destination for an eligible delivery.

A real evaluation would retain the submitted text, proposed coordinate, available review level, operator correction and confirmed location on arrival. It would also record whether the courier accepted the sequence or changed it, why, and how much time or distance the search added. Timing matters: a correction available before loading may prevent a detour, while the same correction received after a first attempt may only prepare a second visit.

The main metric would be destinations correctly located before departure per one hundred eligible stops. Separate outcomes would include search minutes, extra kilometres and deliveries completed on the first attempt. The comparator would need similar route density, depot, destination type, opening window and parcel availability. Without that comparison, a high rate of correct addresses does not show that the app improved the route.

The feature would gain support if it reduced on-route corrections and search time without shifting work to more costly manual preparation. It would weaken if the map looked precise while couriers still corrected entrances on the route, or if difficult addresses disappeared from the denominator. The announced geocoding is a capability. The service test begins when a person can find the delivery point and record what happened there.

## Also in the collection

- [Coordinating operations through their milestones](08_aena.md)
- [What changes when field work begins with better data](16_cellnex.md)
- [Who provides the service after a request is registered](13_amadeus.md)

[L1]: https://blog.nacex.es/2014/nacex-agiliza-las-entregas-con-la-app-smart-delivery/ "NACEX, Smart Delivery, December 2014"
[L2]: https://www.scandit.com/resources/case-studies/nacex/ "Scandit, NACEX case study"
[L3]: https://www.logista.com/es/home/media/press-releases/20220510.html "Logista, NACEX Journey, 10 May 2022"
[L4]: https://marketing.eae.es/prensa/EAE%20AI_potencialidades_desafios.pdf#page=26 "Paco Ontiveros of NACEX in EAE Business School, 2023, p. 26"
[L5]: https://www.logista.com/content/dam/documents/logista-corporate/informe-anual-qrs/es/Informe%20de%20Sostenibilidad%20Logista%202026%20VF%202026-05-11.pdf#page=140 "Logista, FY2026 sustainability report"
[L6]: https://www.logista.com/es/home/media/press-releases/20251021.html "Logista, Santo Tirso sorter, 21 October 2025"
[L7]: https://www.logista.com/content/dam/documents/logista-corporate/economic-financial-information/results-presentations/es/2026/1.%20Informe%20de%20Resultados%20FY26%20VF.pdf#page=3 "Logista, FY2026 results"
[L8]: https://www.cnmc.es/prensa/informe-anual-postal-20260805 "CNMC, postal sector 2025"
[L9]: https://www.logista.com/content/dam/documents/logista-corporate/informe-anual-qrs/es/Informe%20de%20Sostenibilidad%20Logista%202026%20VF%202026-05-11.pdf#page=119 "Logista, first delivery and NACEX.shop"
[L10]: https://blog.nacex.es/2022/nacex-optimiza-sus-entregas-con-la-aplicacion-journey/ "NACEX, Journey, 5 May 2022"
[L11]: https://www.logista.com/es/home/media/press-releases/20260206.html "Logista, NACEX network, February 2026"
[L12]: https://www.logista.com/es/home/blog/20260427-Logistica-de-ultima-milla-para-ecommerce.html "Logista, last-mile logistics, 2026"
[L13]: https://www.logista.com/content/dam/documents/logista-corporate/economic-financial-information/annual-reports/es/INFORME_ANUAL_2019.pdf#page=21 "Logista, 2019 annual report"
