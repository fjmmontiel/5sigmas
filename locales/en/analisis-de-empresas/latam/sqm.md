---
title: SQM · The truck queue that vanishes from the weighbridge
seo_title: SQM · The truck queue that vanishes from the weighbridge
description: SQM and Migtra brought arrival forecasts to the unloading bay. Four trucks show how to tell time saved from a queue that has moved elsewhere.
lang: en
date: '2026-12-23'
date_modified: '2026-12-23'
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

## Two problems behind the voice

The first task is understanding the enquiry. Counting every vehicle bound for Coya Sur gives the wrong answer if the supervisor cares only about those carrying sylvinite. The second is predicting arrival. The app can understand the question perfectly and still get it wrong because the latest recorded position is half an hour old.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/carga.html", anim_shell="on") }}

The announcement envisaged 28 initial supervisors and described an operation involving 400 trucks and 1,400 daily loading and unloading movements at five sites. Extending access to drivers was a future possibility. These figures describe the launch setting. A recent enquiry log would be needed to establish use today.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/flota.html", anim_shell="on") }}

## An hour of waiting and zero minutes of extra production

Return to the four trucks. If all arrive at eight, they wait zero, ten, twenty and thirty minutes before unloading starts. Space arrivals ten minutes apart and the bay still runs continuously for the same forty minutes. An hour of cumulative waiting disappears while tonnage stays the same.

The economics depend on what happened at origin. If drivers wait at the mine for their turn to leave, the queue has simply moved. If the vehicle uses the interval to complete another task, the extra capacity might avoid hiring an outside truck. I would check complete cycle times, from the end of one unload to the end of the next.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/origen.html", anim_shell="on") }}

## What lithium prices explain

In its [2025 annual report](https://ir.sqm.com/system/files-encrypted/nasdaq_kms/assets/2026/04/06/23-47-58/Memoria%20SQM%20S.A.%202025_%20VF.pdf#page=114), SQM recorded sales of lithium and derivatives of 257,900 tonnes of lithium carbonate equivalent, up from 208,800 in 2024. Revenue from that line rose from 2,241 million to 2,288 million dollars. Volume grew much faster than revenue. In its [fourth-quarter results](https://ir.sqm.com/static-files/69d006b6-964e-4754-b05d-cc50831e38fd#page=2) management also highlighted iodine’s contribution to gross profit.

{{ include_html("snippets/analisis-de-empresas/latam/sqm/litio.html", anim_shell="on") }}

None of those movements identifies the effect of a voice enquiry. I would look for two shifts with matching loads, distances and unloading capacity. I would measure arrival forecast errors, waiting minutes at both ends and cost per tonne delivered. If the forecast improves yet cost holds steady, the next question is what decision the supervisor could change on hearing the answer.
