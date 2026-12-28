---
title: SQM · The truck queue that vanishes from the weighbridge
seo_title: SQM · The truck queue that vanishes from the weighbridge
description: SQM and Migtra brought arrival forecasts to the unloading bay. Four trucks show how to tell time saved from a queue that has moved elsewhere.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- In 2022 SQM presented ArmonIA, a voice assistant for transport supervisors.
- Staff could ask which loads were on the way and when they would arrive.
- In the example, waiting falls by an hour and the last truck leaves at the same time.
---

# SQM · The truck queue that vanishes from the weighbridge

{{ include_html("snippets/analisis-de-empresas/latam/sqm/laboratorio.html", anim_shell="on") }}

Four trucks leave the unloading bay at 8.10, 8.20, 8.30 and 8.40. Departures alone cannot tell us whether the drivers lost an hour between them or went straight in to unload. For that we also need the arrival times.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/turno.html", anim_shell="on") }}

Chilean mining company SQM described its [work with Migtra in January 2022](https://www.sqm.com/centro-de-prensa/noticias/startup-chilena-y-sqm-lanzan-el-primer-asistente-virtual-de-voz-para-la-logistica-minera/) to put that information in the hands of field staff. ArmonIA let supervisors ask aloud how many vehicles carrying a particular load were heading to Coya Sur, how far away they were and when the next one was due. Previously they might have had to return to the office or call a colleague.

My hypothesis is that what the supervisor gains is time to choose a dispatch sequence. Knowing four trucks are coming changes little if all four are at the gate. Learning it while two are still at origin can keep unloading steady and let the carrier fit in another job. Where the trucks are when the information arrives matters as much as its accuracy.

## The contract that prices a wait

[SQM’s account of transport and storage](https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2026/04/23/10-54-00/Memoria%20SQM%20S.A.%202025.pdf#page=153) describes dedicated third-party trucking under long-term contracts. It also identifies Tocopilla as an important storage and dispatch facility for several product lines. That network extends beyond the voice example. The rate applicable to each pilot vehicle and whether it served that terminal remain unknown.

With a fixed shift fee the carrier may be first to benefit from released time. The miner gains if it avoids hiring another truck or protects a delivery that would have been late. When detention charges start after a grace period, savings depend on which truck crossed the threshold. Average waiting time across the fleet cannot reconstruct the invoice.

### One word can send a truck to a different port

The route taken by each product explains why a voice query can save one call and trigger another. According to the annual report, finished nitrates from Coya Sur travel by road to Tocopilla. Some packaged product can also be stored and shipped through Mejillones. If a customer asks for an order “for the port”, the supervisor needs the associated shipping booking before moving a truck forward.

Material travelling to a site for further processing follows another clock. Twenty minutes may be immaterial if the receiving store has several hours of supply. With very little left, those minutes could determine whether the plant keeps running. I would check the contract for loads with unloading appointments and loads covered solely by a daily delivery volume.

[The SEC copy of SQM’s annual report](https://www.sec.gov/Archives/edgar/data/909037/000090903726000023/sqm-20251231.htm) lists separate technical reports for Salar de Atacama, Nueva Victoria, Pampa Blanca and Pampa Orcoma among other properties. I would preserve that separation between origins in valuing the service. A short route with six daily trips per truck offers six opportunities to miss a slot. One long trip may concentrate the full cost in missing a vessel.

## Two problems behind the voice

The first task is understanding the enquiry. Counting every vehicle bound for Coya Sur gives the wrong answer if the supervisor cares only about those carrying sylvinite. The second is predicting arrival. The app can understand the question perfectly and still get it wrong because the latest recorded position is half an hour old.

<figure>
  <img src="/assets/images/sqm/contexto.jpg" width="4256" height="2832" loading="lazy" decoding="async" alt="Polyethylene pipes carrying brine from SQM wells toward evaporation ponds in the Atacama Salt Flat">
  <figcaption>SQM pipelines carry brine from wells to evaporation ponds in the Salar de Atacama. The voice application concerns a different part of the operation, where each query must be matched to a specific load.<br><small><a href="https://commons.wikimedia.org/wiki/File:SQM_Brine_pipelines,_Salar_de_Atacama.jpg">Chris Hunkeler · Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a></small></figcaption>
</figure>

{{ include_html("snippets/analisis-de-empresas/latam/sqm/carga.html", anim_shell="on") }}

The announcement envisaged 28 initial supervisors and described an operation involving 400 trucks and 1,400 daily loading and unloading movements at five sites. Extending access to drivers was a future possibility. These figures describe the launch setting. A recent enquiry log would be needed to establish use today.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/flota.html", anim_shell="on") }}

### What changed between voice assistance and load allocation

[SQM included ArmonIA in its 2021 sustainability report](https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2024/12/08/20-16-14/SQM-Reporte-2021-ingles_Final_compressed.pdf#page=152). The Migtra project appeared under innovation management and sought continuity in transport operations. The January 2022 release put figures on the planned initial rollout. The proximity of those documents helps date the start of the initiative. Establishing operation in 2026 requires more recent records.

In [its description of the ETA service](https://www.migtra.com/blog/migtra-eta-machine-learning-al-servicio-de-tu-flota-de-transporte), Migtra identifies SQM as the customer asking for a better arrival forecast. The supplier cites vehicle type, route, driver profile and driving and rest patterns. Its example on Route 5 North describes a clear road where a break may still be needed. Dividing remaining distance by the last recorded speed would leave that time out.

Later [Migtra describes ADI and ArmonIA separately](https://www.migtra.com/blog/adi-y-armonia-dos-soluciones-migtra-para-una-gestion-mas-productiva-del-transporte/). The former allocates loads and the latter answers by voice. The supplier credits ADI with reducing equipment dwell time and eliminating manual allocation tasks at an SQM operation in the Salar de Atacama. In evaluating the Coya Sur assistant I would retain that experience as evidence about another application. The publication cannot assign savings from an allocation rule to voice interaction.

That distinction can become a procurement test. I would give two supervisors the same forecast, one on a dashboard and one through spoken queries. Next I would keep the channel fixed and change only the arrival estimate. In a third stage I would give both the same information and allow an application to propose allocation. The first test values access to the data, the second accuracy and the third the change in decisions.

## Testing the last known position

I would freeze the information available at query time and compare the voice answer with a written query specifying the same destination, load and time. Different truck lists point to a problem upstream of travel estimation. If both agree but trail events, I would review gaps between position updates and typical time to enter the facility.

The [annual filing in the United States](https://ir.sqm.com/static-files/ab418621-9175-41b9-a110-4569f86a4986#page=75) distinguishes mining properties and their technical reports. I would keep that geographical precision in testing. Similar names in conversation may refer to areas requiring different routes. A useful answer would repeat the interpreted destination and material, show the age of the observations and let the user correct just the disputed field.

### Getting the minutes right and the order wrong

{{ include_html("snippets/analisis-de-empresas/latam/sqm/decision.html", anim_shell="on") }}

Both models miss by three minutes per truck. Pay on average error and they tie. If the person in charge commits the first slot on receipt of the forecast, only one picks the truck that arrives first. Before penalising the other I would check whether bookings can be swapped and how long a swap takes. With interchangeable loads the error may be fixed at the gate. Different unloading tools could mean setting up the bay twice.

Keeping only the last forecast before a truck crosses the gate would flatter the supplier. For a decision taken half an hour earlier I would preserve the forecast visible at that point. I would then compare predicted order thirty, fifteen and five minutes ahead with the moment the operator started preparing the bay. Improvements after that point arrive too late to prevent the first setup cost.

## An hour of waiting and zero minutes of extra production

Return to the four trucks. If all arrive at eight, they wait zero, ten, twenty and thirty minutes before unloading starts. Space arrivals ten minutes apart and the bay still runs continuously for the same forty minutes. An hour of cumulative waiting disappears while tonnage stays the same.

The economics depend on what happened at origin. If drivers wait at the mine for their turn to leave, the queue has simply moved. If the vehicle uses the interval to complete another task, the extra capacity might avoid hiring an outside truck. I would check complete cycle times, from the end of one unload to the end of the next.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/origen.html", anim_shell="on") }}

### When two queues form

To see whether the queue moved I would link the time the driver became available at origin, departure authorisation, site entry, first weighing and the time the truck became available again. The first record is easiest to lose. If timing starts only when someone releases the truck, the software can hide a half-hour delay at the mine and show perfect punctuality at the scale.

I would also request times for the next load. A driver leaving unloading twenty minutes earlier may arrive at a site that is still unprepared. With the same trips and shift length, the benefit may be confined to a better organised waiting area. To contract one truck fewer the team must demonstrate coverage of every trip, including hours when several tight windows coincide.

In the harder case I would track two sites sharing a fleet. Bringing a truck forward at Coya Sur can make another supervisor wait for that vehicle’s return. I would compare decisions using chargeable waits at both sites and deliveries that missed bookings. A person with access to the full schedule should settle priorities when both supervisors request the same truck.

## How many minutes reach the invoice

Give each truck fifteen minutes of free waiting time. The third waits twenty and bills five. The fourth waits thirty and bills fifteen. The first two stay within the allowance. Of the accumulated hour, twenty minutes carry a direct charge under this hypothetical contract. Staggering arrivals eliminates those twenty if waiting at origin incurs no other charge.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/contraste-economico.html", anim_shell="on") }}

At two dollars per chargeable minute the difference would be forty dollars for this sequence. A service costing 4,000 dollars a month would need a hundred equivalent sequences with the same result. The 1,400 daily movements in the announcement include loading and unloading. Treating them as 1,400 chances to save forty dollars would count journeys multiple times and assume identical congestion at every facility.

### What changes at renewal

Imagine documenting 130 sequences a month with the forty-dollar saving calculated above. Avoided charges total US&#36;5,200, leaving US&#36;1,200 after service fees. At renewal the carrier offers a lower monthly rate in exchange for extending the allowance to twenty-five minutes. Only the last of the four vehicles in the example would incur five chargeable minutes. At two dollars per minute the software improvement is now worth ten dollars per sequence.

The same 130 occasions save US&#36;1,300 under the second contract, leaving US&#36;2,700 uncovered. Savings on the new base rate belong to the transport negotiation unless the supplier demonstrates that the revised schedule enabled the offer. To retain the assistant under those conditions I would look for another verifiable contribution, such as urgent orders that used to require outside vehicles.

## Who can change the dispatch sequence

In 2022 SQM announced [certification of its road safety management system](https://www.sqm.com/centro-de-prensa/noticias/sqm-es-la-primera-empresa-minera-en-certificarse-en-la-iso39001-de-seguridad-vial/). That certification concerns the management system. To evaluate the assistant separately I would record the query, recommendation and dispatch decision as distinct events. A shift lead should be able to retain the planned route and record the constraint that required it without a productivity penalty.

A trial should avoid rewarding drivers for making up time on the road. Its purpose would be to reduce idle time caused by poor coordination. I would check whether apparent improvement coincided with more interruptions to scheduled breaks or a queue moving outside the monitored site.

[Codelco describes how Andina operators proposed digitising equipment checks](https://www.codelco.com/prensa/2020/division-andina-activa-chequeo-en-linea-de-camiones-y-palas) and integrating the information into dispatch. Comparing that work with an arrival forecast reveals a potential gap in position records. A vehicle can be in the right place while awaiting a check that rules it out for loading. Before assigning a departure I would first verify the status authorised by operations staff.

The driving profile cited by Migtra calls for an explicit governance decision. The bay supervisor needs an arrival estimate and an indication of whether it is still current. A trip ID may be enough for arranging that bay. I would separate personal history used in forecasting from the answer heard in a shared area. During the trial I would ask drivers to identify cases where the system mistook a scheduled break for a delay.

### The call that comes back through another channel

To attribute savings to voice I would follow the query from the first question until the carrier gets an answer it can use. If a driver asks the assistant, the office and the shift supervisor about the same load, service systems show three contacts for a single information need. I would keep a shipment identifier to link them without having to circulate the recording among all three teams.

Suppose dispatch used to handle a hundred four-minute questions. Now a hundred go to the assistant and twenty of those come back to dispatch. The remaining questions are more complex and take ten minutes apiece. Human calls fall by 80% while staff time goes from 400 to 200 minutes. If ten five-minute conversations also need review, time recovered falls to 150 minutes.

In a shift operation I would want to know when each of the two tasks takes place, answering calls and reviewing them. If dispatch gains two hours in the morning and the person reviewing recordings has to stay beyond their shift, overall time savings could come with a higher overtime bill. That expense belongs in the decision to keep the voice channel.

## A query does not confirm the operation

SQM and Migtra described ArmonIA as a voice assistant for checking truck route, load, distance and estimated arrival time. [The launch announcement](https://www.sqm.com/en/press-center/news/chilean-startup-and-sqm-launch-first-mining-logistics-virtual-voice-assistant/) projected 28 initial supervisors supporting 400 trucks and 1,400 daily movements, but published no rate of confirmed arrivals or completed loads. The key test is whether a spoken answer reaches the operating record a supervisor can use.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/umbral-operativo.html", anim_shell="on") }}

A correctly understood question may still be insufficient to change a shift. The truck may have reached another site, the load may have changed, or the driver may have lost coverage after the answer. If a supervisor reshuffles a queue using a stale ETA, voice information creates confidence without updating dispatch. I would separate intent recognition from the physical outcome: who arrived, what they loaded and which gate recorded the movement.

The chart is hypothetical and covers one hundred dispatch queries. With a voice answer and no later confirmation, assume 68 can be linked to a confirmed loading or unloading operation and 32 need a call or manual search. If each query includes truck and site IDs, 85 are linked and 15 remain open. If an operator also confirms the operation at the loading point and records its time and movement type, 94 reconcile and 6 remain pending. These are simulated queries, not ArmonIA data.

The threshold for using voice in sequencing decisions would be no more than ten queries per hundred without operation confirmation. An answer with no closeout is far above that and should serve only as a reference. IDs reduce the pending work, but fifteen cases still exceed the limit. Point-of-load confirmation clears it in this example and supports a supervised trial. I would not change the truck queue merely because the system understood the question.

A real pilot would record the audio or transcript under applicable privacy rules, vehicle and site identity, query, displayed ETA, actual arrival, load, unload and sequence change. Intent errors should be measured separately from arrival and operation errors. I would also retain a group of drivers receiving the usual response to see whether voice reduces coordination time or simply adds another channel. The thesis would change if linked operations rise and billed waiting time falls without more empty movements or dispatch work. The announcement confirms the described design and field use, not that outcome.

## What lithium prices explain

In its [2025 annual report](https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2026/04/06/23-47-58/Memoria%20SQM%20S.A.%202025_%20VF.pdf#page=114), SQM recorded sales of lithium and derivatives of 257,900 tonnes of lithium carbonate equivalent, up from 208,800 in 2024. Revenue from that line rose from 2,241 million to 2,288 million dollars. Volume grew much faster than revenue. In its [fourth-quarter results](https://ir.sqm.com/static-files/69d006b6-964e-4754-b05d-cc50831e38fd#page=2) management also highlighted iodine’s contribution to gross profit.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/litio.html", anim_shell="on") }}

None of those movements identifies the effect of a voice enquiry. I would look for two shifts with matching loads, distances and unloading capacity. I would measure arrival forecast errors, waiting minutes at both ends and cost per tonne delivered. If the forecast improves yet cost holds steady, the next question is what decision the supervisor could change on hearing the answer.

### A defensible investment figure

In [its 2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/909037/000090903726000023/sqm-20251231.htm), SQM recorded capital expenditure of US&#36;876.7 million that year and US&#36;971.8 million in the previous one. The difference is US&#36;95.1 million. The company describes capacity expansion across its businesses. To find the cost of ArmonIA I would request integration invoices, usage charges and logistics team time. Some of these costs may be current expenses even when management regards the project as an investment.

In [its September 2026 results](https://www.sec.gov/Archives/edgar/data/909037/000090903726000042/a6-ksqmx3q2026earningsrele.htm), the company estimated about US&#36;3 billion for 2026 through 2028. Roughly 60% was for Novandino and 20% each for the other two divisions. The total already includes about US&#36;300 million a year of sustaining investment. Adding those roughly US&#36;900 million again over the three years would inflate the budget by almost a third.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/capital-publicado.html", anim_shell="on") }}

In the same update SQM reported nine-month revenue of US&#36;6,340.5 million against US&#36;3,252.4 million in the comparable period. A strong sales year can call for more trucks and longer waits even as forecasts improve. In comparing routes I would hold requests for entry per hour constant and separate days when a bay was closed.

## A shift determines what a voice assistant changes

SQM’s operating scene depends on where information is requested during a shift. A voice assistant would help only if it reduces interruption without hiding uncertainty in safety, maintenance or production. The company describes lithium operations at Salar de Atacama as an industrial chain where output and sales face material changes in volume and price. In 2025 it sold 257.9 thousand tonnes of lithium carbonate equivalent, 24% more than the prior year. [annual lithium sales volume](https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2026/06/08/11-37-39/2025%20Annual%20Report.pdf#page=110)

The fourth-quarter result was more pronounced. SQM reported 66.2 thousand tonnes sold by Nova Andino Litio, 52% above the same quarter of 2024, while its international division reported 67.3 thousand attributable tonnes of spodumene concentrate. These are different flows, so a voice query should clarify which product and operation it concerns before returning a figure. [fourth-quarter volumes by division](https://ir.sqm.com/static-files/b30e61e9-840c-4413-910d-5dc432a12100#page=3)

The same release says the average realized price rose almost 14% quarter over quarter to nearly US$10 per kilogram. That market movement does not show that an assistance system improved a crew’s work. To evaluate the case, I would measure time to find a current instruction, corrected answers by shift and escalations to supervisors rather than infer plant productivity from company revenue. [realized price and market commentary](https://ir.sqm.com/static-files/b30e61e9-840c-4413-910d-5dc432a12100#page=3)

A useful test would preserve the original question, available operating context and source behind the answer. If an operator asks about equipment condition, the response should distinguish a manual, a current procedure and an asset reading. A quick search must not replace a physical inspection or authorize a restart. The responsible person retains the final decision.

The counterfactual matters. If an operator can already reach a terminal quickly, removing voice may add maintenance and noise without reducing delay. If hands are occupied and the same question recurs across shifts, spoken lookup may save time, provided it identifies the asset correctly and returns a verifiable reference. Before expanding, I would compare equivalent tasks by shift and record errors, latency, ambient noise and safety steps that must stay outside automation.

## What I would request before expansion

If the system identifies the right trucks and reduces billed minutes, I would look for a site with similar detention terms. If forecasts are accurate but trucks have already left, move the query to dispatch. If journeys without recent positions account for most error, spend next on data coverage. None of those decisions requires assuming that the adoption envisaged in 2022 became widespread.

At pilot close I would record three decisions. Retain voice where it saves calls for field staff. Buy better forecasts where the dashboard is already consulted in time but arrival order is wrong. Review load allocation where everyone knows the right times yet trucks still compete for a single bay. Each renewal would need its own evidence, from query records to the carrier’s monthly invoice.
