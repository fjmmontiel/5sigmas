---
title: SQM · The truck queue that vanishes from the weighbridge
seo_title: SQM · The truck queue that vanishes from the weighbridge
description: SQM and Migtra brought arrival forecasts to the unloading bay. Four trucks show how to tell time saved from a queue that has moved elsewhere.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- In 2022 SQM presented ArmonIA, a voice assistant for transport supervisors.
- Staff could ask which loads were on the way and when they would arrive.
- In the example, waiting falls by an hour and the last truck leaves at the same time.
---

# SQM · The truck queue that vanishes from the weighbridge

Four trucks leave the unloading bay at 8.10, 8.20, 8.30 and 8.40. Departures alone cannot tell us whether the drivers lost an hour between them or went straight in to unload. For that we also need the arrival times.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/turno.html", anim_shell="on") }}

Chilean mining company SQM described its [work with Migtra in January 2022](https://www.sqm.com/centro-de-prensa/noticias/startup-chilena-y-sqm-lanzan-el-primer-asistente-virtual-de-voz-para-la-logistica-minera/) to put that information in the hands of field staff. ArmonIA let supervisors ask aloud how many vehicles carrying a particular load were heading to Coya Sur, how far away they were and when the next one was due. Previously they might have had to return to the office or call a colleague.

My hypothesis is that what the supervisor gains is time to choose a dispatch sequence. Knowing four trucks are coming changes little if all four are at the gate. Learning it while two are still at origin can keep unloading steady and let the carrier fit in another job. Where the trucks are when the information arrives matters as much as its accuracy.

## The contract that prices a wait

[SQM’s account of transport and storage](https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2026/04/23/10-54-00/Memoria%20SQM%20S.A.%202025.pdf#page=153) describes dedicated third-party trucking under long-term contracts. It also identifies Tocopilla as an important storage and dispatch facility for several product lines. That network extends beyond the voice example. The rate applicable to each pilot vehicle and whether it served that terminal remain unknown.

With a fixed shift fee the carrier may be first to benefit from released time. The miner gains if it avoids hiring another truck or protects a delivery that would have been late. When detention charges start after a grace period, savings depend on which truck crossed the threshold. Average waiting time across the fleet cannot reconstruct the invoice.

## Two problems behind the voice

The first task is understanding the enquiry. Counting every vehicle bound for Coya Sur gives the wrong answer if the supervisor cares only about those carrying sylvinite. The second is predicting arrival. The app can understand the question perfectly and still get it wrong because the latest recorded position is half an hour old.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/carga.html", anim_shell="on") }}

The announcement envisaged 28 initial supervisors and described an operation involving 400 trucks and 1,400 daily loading and unloading movements at five sites. Extending access to drivers was a future possibility. These figures describe the launch setting. A recent enquiry log would be needed to establish use today.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/flota.html", anim_shell="on") }}

## Testing the last known position

I would freeze the information available at query time and compare the voice answer with a written query specifying the same destination, load and time. Different truck lists point to a problem upstream of travel estimation. If both agree but trail events, I would review gaps between position updates and typical time to enter the facility.

The [annual filing in the United States](https://ir.sqm.com/static-files/ab418621-9175-41b9-a110-4569f86a4986#page=75) distinguishes mining properties and their technical reports. I would keep that geographical precision in testing. Similar names in conversation may refer to areas requiring different routes. A useful answer would repeat the interpreted destination and material, show the age of the observations and let the user correct just the disputed field.

## An hour of waiting and zero minutes of extra production

Return to the four trucks. If all arrive at eight, they wait zero, ten, twenty and thirty minutes before unloading starts. Space arrivals ten minutes apart and the bay still runs continuously for the same forty minutes. An hour of cumulative waiting disappears while tonnage stays the same.

The economics depend on what happened at origin. If drivers wait at the mine for their turn to leave, the queue has simply moved. If the vehicle uses the interval to complete another task, the extra capacity might avoid hiring an outside truck. I would check complete cycle times, from the end of one unload to the end of the next.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/origen.html", anim_shell="on") }}

## How many minutes reach the invoice

Give each truck fifteen minutes of free waiting time. The third waits twenty and bills five. The fourth waits thirty and bills fifteen. The first two stay within the allowance. Of the accumulated hour, twenty minutes carry a direct charge under this hypothetical contract. Staggering arrivals eliminates those twenty if waiting at origin incurs no other charge.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/contraste-economico.html", anim_shell="on") }}

At two dollars per chargeable minute the difference would be forty dollars for this sequence. A service costing 4,000 dollars a month would need a hundred equivalent sequences with the same result. The 1,400 daily movements in the announcement include loading and unloading. Treating them as 1,400 chances to save forty dollars would count journeys multiple times and assume identical congestion at every facility.

## Who can change the dispatch sequence

In 2022 SQM announced [certification of its road safety management system](https://www.sqm.com/centro-de-prensa/noticias/sqm-es-la-primera-empresa-minera-en-certificarse-en-la-iso39001-de-seguridad-vial/). That certification concerns the management system. To evaluate the assistant separately I would record the query, recommendation and dispatch decision as distinct events. A shift lead should be able to retain the planned route and record the constraint that required it without a productivity penalty.

A trial should avoid rewarding drivers for making up time on the road. Its purpose would be to reduce idle time caused by poor coordination. I would check whether apparent improvement coincided with more interruptions to scheduled breaks or a queue moving outside the monitored site.

## What lithium prices explain

In its [2025 annual report](https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2026/04/06/23-47-58/Memoria%20SQM%20S.A.%202025_%20VF.pdf#page=114), SQM recorded sales of lithium and derivatives of 257,900 tonnes of lithium carbonate equivalent, up from 208,800 in 2024. Revenue from that line rose from 2,241 million to 2,288 million dollars. Volume grew much faster than revenue. In its [fourth-quarter results](https://ir.sqm.com/static-files/69d006b6-964e-4754-b05d-cc50831e38fd#page=2) management also highlighted iodine’s contribution to gross profit.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/litio.html", anim_shell="on") }}

None of those movements identifies the effect of a voice enquiry. I would look for two shifts with matching loads, distances and unloading capacity. I would measure arrival forecast errors, waiting minutes at both ends and cost per tonne delivered. If the forecast improves yet cost holds steady, the next question is what decision the supervisor could change on hearing the answer.

## What I would request before expansion

If the system identifies the right trucks and reduces billed minutes, I would look for a site with similar detention terms. If forecasts are accurate but trucks have already left, move the query to dispatch. If journeys without recent positions account for most error, spend next on data coverage. None of those decisions requires assuming that the adoption envisaged in 2022 became widespread.
