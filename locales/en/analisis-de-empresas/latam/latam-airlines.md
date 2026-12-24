---
title: LATAM Airlines · The extra ticket an AI assistant sells
seo_title: LATAM Airlines · The extra ticket an AI assistant sells
description: Over 52,000 people tried LATAM’s planner in a month. Checkout prices and incremental ticket sales help test its value to the airline.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- LATAM reported over 52,000 trip planner users in one month.
- The search needs to refresh the price before payment.
- Does the contribution from extra tickets cover the cost of all enquiries?
---

# LATAM Airlines · The extra ticket an AI assistant sells

A traveller wants to land in Lima in time for a meeting. An assistant finds a 200-dollar flight. While they discuss arrival time and baggage, someone buys the last seat at that fare. There is still room on the plane, but the next ticket costs 240 dollars.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/tarifa.html", anim_shell="on") }}

The scene is hypothetical. Lima did rank among the three most popular destinations, alongside Santiago and Rio de Janeiro, when [LATAM unveiled its trip planner](https://www.latamairlines.com/cl/es/prensa/comunicados/LATAM-estrena-pionera-inteligencia-artificial-para-planificar-viajes) in September 2025. More than 52,000 people had used it in the preceding month. They could explore destinations, arrange activities and check flight dates and prices.

My hypothesis is that the planner is most useful before the passenger has picked a departure time. If either of two meeting times works and the airline has seats to fill in the afternoon, both parties could benefit. Where a single flight works and few seats remain, extending the conversation can reduce the chance of completing the purchase.

## What an 83.7% load factor leaves open

In the [third quarter of 2026](https://ir.latam.com/English/news/press-releases/news-details/2026/LATAM-Reports-US441-Million-in-Net-Income-for-the-Third-Quarter-of-2026-2026-Uw02BdFq6x/default.aspx) LATAM expanded consolidated capacity by 7.7% year on year and reported an 83.7% load factor. Passenger revenue reached about 4 billion US dollars, up 17.8%. The assistant had been announced, but capacity and revenue per unit of traffic were changing too. Quarterly figures alone cannot allocate that growth across channels.

Load factor weights distance as well as passengers. Imagine two hundred-seat flights. All seats sell on a thousand-kilometre leg and eighty on a three-thousand-kilometre leg. That carries 180 people across 200 seats but uses 340,000 of the available 400,000 seat-kilometres. The weighted load factor is 85% and the first flight has zero seats left. Spare network capacity may be far from Lima at the relevant time.

## A recommendation with an expiry time

LATAM said it took three months to put the product into production using Gemini, Vertex AI and curated in-house content. [Google Cloud also describes Cosmos](https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders), LATAM’s platform for applying common standards to AI deployments. That infrastructure allows projects to share work. For a passenger, the test comes at checkout.

A description of the historic centre can remain useful for months. A quote depends on inventory at that instant. I would measure the delay between the enquiry and final validation of the offer. I would record price changes, vanished itineraries and baggage differences between similarly named fares separately.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/vigencia.html", anim_shell="on") }}

Our traveller might prefer to fly the previous evening for 180 dollars. Add a 90-dollar hotel room and that alternative costs more than the revised flight. A useful answer depends on knowing what the traveller wants to minimise and which expenses they are willing to bear.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/hotel.html", anim_shell="on") }}

## Testing an itinerary that changes

The traveller learns that the meeting has moved. [LATAM’s flight change instructions](https://www.latamairlines.com/mx/es/centro-ayuda/preguntas/cambios/pasajes/cambiar-vuelo-fecha-pasaje) refer to the leg, new date, fare and ticket conditions. The airline also [explains where to see the cost of a change](https://www.latamairlines.com/us/es/centro-ayuda/preguntas/cambios/pasajes/costos-cambios). These are booking management operations. The planner announcement does not establish that the assistant can perform them.

I would test two requests for the same destination. One is for a new trip. The other concerns a return ticket where only the outbound leg needs changing. A fresh purchase might look cheap and leave the passenger with duplicate bookings. The critical check is knowing when to stop suggesting destinations and direct the traveller to the existing itinerary.

I would retain quote times and identifiers, the selected leg and the reason for repricing. Checkout would remain authoritative for price and conditions. When someone declines a higher fare the team could distinguish unavailable inventory from a misunderstanding about luggage. The first calls for a shorter path to checkout and the second for a different question.

## The sales that would have happened anyway

Someone asking about a specific flight is closer to buying than someone looking for holiday ideas. Comparing assistant users with everyone else would reward that initial difference. A cleaner test would randomly offer access before the first search within each market and device category.

Suppose ten of a hundred travellers with access buy, against nine of a hundred without it. The difference is one ticket. With such small groups chance could explain the gap. The example helps calculate how much an extra sale would have to contribute if the difference persisted at scale.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/billetes.html", anim_shell="on") }}

If each ticket contributes 30 dollars after variable costs, a hundred enquiries at 20 cents leave ten extra dollars before fixed expenses. At 40 cents the result is a ten-dollar loss. Refunds and the expense of resolving price disputes would also count. On a full flight the next passenger’s willingness to pay for that seat matters too.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/margen.html", anim_shell="on") }}

## The seat someone else would have bought

The ten-dollar contribution in the example assumes the seat would have remained empty. If it might have sold later to someone else at a forty-dollar contribution, that opportunity has a cost. At a 25% probability the expected displacement cost consumes the full ten dollars. The probability is an assumption and will vary with lead time, route and remaining inventory.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/contraste-economico.html", anim_shell="on") }}

To estimate that cost I would look for flights where only some customers had access to the assistant but measure the entire departure. When a treated passenger takes the last seat a control passenger can no longer buy it. I would repeat the test by assigning whole flights or markets in alternating weeks, matching departure dates and checking holiday periods separately.

## The cost of service after the sale

A connecting itinerary may create one ticket, two boardings and several enquiries. I would keep the whole journey together and deduct the cost of resolving discrepancies between recommendation and final booking. Separate passenger requests from airline-initiated changes. In a week of heavy rescheduling, attributing all later calls to the planner would penalise the channel that sold more affected journeys.

## The test I would ask LATAM to run

In [2025 the group carried 87.4 million passengers](https://ir.latam.com/English/news/press-releases/news-details/2026/LATAM-Airlines-Group-closes-2025-with-net-income-of-US1-5-billion-and-more-than-87-million-passengers-transported/default.aspx) and earned 14.5 billion dollars in operating revenue. Dividing one month of users by annual passengers would mix people exploring ideas with journeys taken. We also lack a count of users who eventually booked through another company channel.

I would follow each group to departure and measure contribution from flown tickets per thousand people offered the service. I would separate routes with spare capacity from those that usually sell out. The assistant’s best opportunity may be on the route that still has empty seats when the doors close.

## When I would change the offer

With spare seats and positive contribution, I would expand the range of departure times compared. If bookings rose but flight contribution fell, I would limit cheaper alternatives to passengers expressing flexibility. If enquiries about expired prices rose, I would prioritise retrieving a valid quote before spending more on destination content. The result I would take to the route manager is the economics of the flight that departed, including the seats nobody bought.
