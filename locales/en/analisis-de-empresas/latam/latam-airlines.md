---
title: LATAM Airlines · The extra ticket an AI assistant sells
seo_title: LATAM Airlines · The extra ticket an AI assistant sells
description: Over 52,000 people tried LATAM’s planner in a month. Checkout prices and incremental ticket sales help test its value to the airline.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- LATAM reported over 52,000 trip planner users in one month.
- The search needs to refresh the price before payment.
- Does the contribution from extra tickets cover the cost of all enquiries?
---

# LATAM Airlines · The extra ticket an AI assistant sells

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/laboratorio.html", anim_shell="on") }}

A traveller wants to land in Lima in time for a meeting. An assistant finds a 200-dollar flight. While they discuss arrival time and baggage, someone buys the last seat at that fare. There is still room on the plane, but the next ticket costs 240 dollars.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/tarifa.html", anim_shell="on") }}

The scene is hypothetical. Lima did rank among the three most popular destinations, alongside Santiago and Rio de Janeiro, when [LATAM unveiled its trip planner](https://www.latamairlines.com/cl/es/prensa/comunicados/LATAM-estrena-pionera-inteligencia-artificial-para-planificar-viajes) in September 2025. More than 52,000 people had used it in the preceding month. They could explore destinations, arrange activities and check flight dates and prices.

My hypothesis is that the planner is most useful before the passenger has picked a departure time. If either of two meeting times works and the airline has seats to fill in the afternoon, both parties could benefit. Where a single flight works and few seats remain, extending the conversation can reduce the chance of completing the purchase.

## What an 83.7% load factor leaves open

In the [third quarter of 2026](https://ir.latam.com/English/news/press-releases/news-details/2026/LATAM-Reports-US441-Million-in-Net-Income-for-the-Third-Quarter-of-2026-2026-Uw02BdFq6x/default.aspx) LATAM expanded consolidated capacity by 7.7% year on year and reported an 83.7% load factor. Passenger revenue reached about 4 billion US dollars, up 17.8%. The assistant had been announced, but capacity and revenue per unit of traffic were changing too. Quarterly figures alone cannot allocate that growth across channels.

Load factor weights distance as well as passengers. Imagine two hundred-seat flights. All seats sell on a thousand-kilometre leg and eighty on a three-thousand-kilometre leg. That carries 180 people across 200 seats but uses 340,000 of the available 400,000 seat-kilometres. The weighted load factor is 85% and the first flight has zero seats left. Spare network capacity may be far from Lima at the relevant time.

### Competing for an already digital sale

In its [2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/1047716/000104771626000046/ltm-20251231.htm), LATAM reports that 61% of passengers purchased through latam.com during the year. It was also working on links to indirect channels using IATA’s NDC distribution standard. The ability to present its own offers can extend to agencies that already have a relationship with the customer planning a trip.

There are at least three ways the planner can lead to a direct booking. It might persuade someone who would have flown with another carrier, attract a passenger about to book the same flight through an agency or accompany someone already heading to checkout on the website. All three generate a booking linked to the conversation in a web analytics report. Their value to LATAM differs widely.

In the first case I would calculate the margin on carrying an additional passenger. In the second I would compare distribution costs across the two channels, including who will handle changes. In the third I would ask what improved for the traveler. A query preventing a booking at the wrong airport could save a call or refund even if the ticket was all but sold.

## A recommendation with an expiry time

LATAM said it took three months to put the product into production using Gemini, Vertex AI and curated in-house content. [Google Cloud also describes Cosmos](https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders), LATAM’s platform for applying common standards to AI deployments. That infrastructure allows projects to share work. For a passenger, the test comes at checkout.

<figure>
  <img src="/assets/images/latam-airlines/contexto.jpg" width="1280" height="960" loading="lazy" decoding="async" alt="LATAM Airlines check-in desks at Bogotá airport">
  <figcaption>LATAM Airlines desks in Bogotá in October 2023. Fares and availability can change between an itinerary recommendation and ticket issuance. To establish what the assistant contributed, preserve the offer the traveller saw and the booking they secured.<br><small><a href="https://commons.wikimedia.org/wiki/File:LATAM_check_in_desk.jpg">OhanaUnited</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></small></figcaption>
</figure>

A description of the historic centre can remain useful for months. A quote depends on inventory at that instant. I would measure the delay between the enquiry and final validation of the offer. I would record price changes, vanished itineraries and baggage differences between similarly named fares separately.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/vigencia.html", anim_shell="on") }}

Our traveller might prefer to fly the previous evening for 180 dollars. Add a 90-dollar hotel room and that alternative costs more than the revised flight. A useful answer depends on knowing what the traveller wants to minimise and which expenses they are willing to bear.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/hotel.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/decision.html", anim_shell="on") }}

Sixty dollars is the room price that puts the two options level. A passenger staying with family can save the entire fare difference. If two colleagues split a ninety-dollar room equally, flying a day early still saves fifteen dollars each. Asking about accommodation can do more to change the decision than refining a destination description.

A distinction LATAM already makes in its channels helps with conversation design. Its [Argentine help page for contact center bookings](https://www.latamairlines.com/ar/es/centro-ayuda/preguntas/compras/asistencia/reserva-contact-center) explains that a booking can confirm space while the price remains subject to change until payment. That condition applies to the channel described. For the planner I would check separately whether a query returns a search reference, a time-limited booking or a guaranteed fare.

I would keep the currency, local arrival time and number of travelers covered by the quote visible. If a single &#36;200 seat remains and two people are traveling, doubling the individual result creates an expectation the second passenger may discover too late. I would request a joint quote before comparing the trip with the shared room.

## Testing an itinerary that changes

The traveller learns that the meeting has moved. [LATAM’s flight change instructions](https://www.latamairlines.com/mx/es/centro-ayuda/preguntas/cambios/pasajes/cambiar-vuelo-fecha-pasaje) refer to the leg, new date, fare and ticket conditions. The airline also [explains where to see the cost of a change](https://www.latamairlines.com/us/es/centro-ayuda/preguntas/cambios/pasajes/costos-cambios). These are booking management operations. The planner announcement does not establish that the assistant can perform them.

I would test two requests for the same destination. One is for a new trip. The other concerns a return ticket where only the outbound leg needs changing. A fresh purchase might look cheap and leave the passenger with duplicate bookings. The critical check is knowing when to stop suggesting destinations and direct the traveller to the existing itinerary.

I would retain quote times and identifiers, the selected leg and the reason for repricing. Checkout would remain authoritative for price and conditions. When someone declines a higher fare the team could distinguish unavailable inventory from a misunderstanding about luggage. The first calls for a shorter path to checkout and the second for a different question.

### Two meanings of flexible

In its [change conditions published for Chile](https://www.latamairlines.com/cl/es/help-center/faq/cambios/pasajes/tu-tarifa-permite-cambiar-el-vuelo), LATAM distinguishes route, fare and timing of the request. For mixed fares on a round trip, it warns that the least flexible leg determines the conditions. An assistant that has found a convenient return would need to retrieve the outbound conditions too before estimating the cost of moving the meeting.

In its [description of LATAM Flex](https://www.latamairlines.com/cl/es/centro-ayuda/preguntas/cambios/latam-flex/que-es-latam-flex), the group explains an add-on for cancellations within a chosen deadline. The ticket amount returns as LATAM Wallet credit valid for 365 days. The service applies to every flight and passenger on the booking. The fee paid for it is excluded from the refund. For the traveler in the example, whether the colleague still needs to fly would matter.

I would use that very case to test the tool’s limits. Two colleagues want to start their journey together and only one needs to change the return. A good answer should leave the booking intact while asking who is traveling, what needs to change and which options the ticket allows. Before any change I would display the extra charge and exactly how the decision would affect both passengers.

## The sales that would have happened anyway

Someone asking about a specific flight is closer to buying than someone looking for holiday ideas. Comparing assistant users with everyone else would reward that initial difference. A cleaner test would randomly offer access before the first search within each market and device category.

Suppose ten of a hundred travellers with access buy, against nine of a hundred without it. The difference is one ticket. With such small groups chance could explain the gap. The example helps calculate how much an extra sale would have to contribute if the difference persisted at scale.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/billetes.html", anim_shell="on") }}

If each ticket contributes 30 dollars after variable costs, a hundred enquiries at 20 cents leave ten extra dollars before fixed expenses. At 40 cents the result is a ten-dollar loss. Refunds and the expense of resolving price disputes would also count. On a full flight the next passenger’s willingness to pay for that seat matters too.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/margen.html", anim_shell="on") }}

### What happened to distribution costs

LATAM’s distribution costs went from &#36;587.3 million in 2023 to &#36;606.2 million in 2024. The 20-F attributes the rise mainly to fixed commercial expenses and says that greater direct penetration helped lower commissions. A carrier can save on payments to intermediaries and spend more maintaining its own sales team and tools in the same year.

In 2025 the line fell to &#36;579 million. The company explains the &#36;27.2 million decrease primarily through lower booking system expenses. Isolating the September assistant’s contribution would require separating changes to supplier contracts, affected booking volumes and commissions actually avoided on each sale that switched channels. Crediting it with the annual reduction would prejudge that investigation.

Booking costs also depend on how often the system checks inventory before issuing a ticket. Under a hypothetical platform contract charging per search, an assistant exploring ten dates and three airports could be expensive even when it closes a sale. If the supplier bills per ticketed segment, query volume will carry different weight in the negotiation.

I would test two versions of the opening question. One would start with the budget and the other with the arrival deadline. For the Lima traveler, fixing the time removes flights the passenger would never buy and avoids pricing nights that may be unnecessary. For someone planning a vacation without fixed dates, starting with the budget may narrow the list of destinations sooner.

I would separate searches that fail for technical reasons from those that find no suitable alternative. If the budget group returns fewer flights because queries time out, it can look cheaper while leaving customers unserved. The cost measure needs to sit alongside the share of requests that reached a valid offer.

## The seat someone else would have bought

The ten-dollar contribution in the example assumes the seat would have remained empty. If it might have sold later to someone else at a forty-dollar contribution, that opportunity has a cost. At a 25% probability the expected displacement cost consumes the full ten dollars. The probability is an assumption and will vary with lead time, route and remaining inventory.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/contraste-economico.html", anim_shell="on") }}

To estimate that cost I would look for flights where only some customers had access to the assistant but measure the entire departure. When a treated passenger takes the last seat a control passenger can no longer buy it. I would repeat the test by assigning whole flights or markets in alternating weeks, matching departure dates and checking holiday periods separately.

I would also run the numbers in each direction. If the meeting can end at two different times, the return flight may determine the margin on the transaction. Selling an outbound flight with ample room while taking the last seat on the most popular return can exclude someone who could only fly back at that time. The result depends on the price of both legs and demand yet to arrive.

I would look for weeks when a trade show or conference changed its closing time. These are occasions when many travelers move their return together. I would check whether the assistant keeps suggesting one flight to everyone while seats remain or also shows an alternative that allows enough time to leave the venue and reach the airport.

## The cost of service after the sale

A connecting itinerary may create one ticket, two boardings and several enquiries. I would keep the whole journey together and deduct the cost of resolving discrepancies between recommendation and final booking. Separate passenger requests from airline-initiated changes. In a week of heavy rescheduling, attributing all later calls to the planner would penalise the channel that sold more affected journeys.

### Iberia helps with selection and Delta supports a trip in progress

In 2025 [Iberia GPT](https://www.iberia.com/es/noticias-novedades/gpt/) offered destination ideas, budget searches and multi-city routes within ChatGPT. In June 2026 [Iberia introduced an app](https://www.iberia.com/es/noticias-novedades/chat-gpt/) that let travelers select a flight and cabin before completing the booking in the airline’s own environment. The transition shows how much work can take place before reaching the sales page.

I would compare the step that is easiest to observe from outside LATAM. After choosing a flight with bags for two travelers, I would open checkout and check whether it retains the dates, cabin, passenger count and selected services. If travelers have to rebuild the query, I would measure how many switch flights or lose the fare during that second attempt.

[Delta Concierge](https://news.delta.com/more-control-fewer-taps-delta-concierge-expands-all-skymiles-members) extends into a different part of the trip. Delta says SkyMiles members can track bags, get help during disruptions and handle cancellations in its app. The context includes upcoming trips and account information. Savings here depend on resolving an issue without creating another one. A short chat that leads to two calls can make service more expensive.

At LATAM I would start by preserving the reason for the query when a traveler asks for a person. The agent needs to know whether the priority was arriving by a deadline, traveling together or getting money back. I would limit the handoff to those details and the authorized itinerary. A discussion about possible vacations can contain personal details unrelated to the transaction the agent will handle.

## The test I would ask LATAM to run

In [2025 the group carried 87.4 million passengers](https://ir.latam.com/English/news/press-releases/news-details/2026/LATAM-Airlines-Group-closes-2025-with-net-income-of-US1-5-billion-and-more-than-87-million-passengers-transported/default.aspx) and earned 14.5 billion dollars in operating revenue. Dividing one month of users by annual passengers would mix people exploring ideas with journeys taken. We also lack a count of users who eventually booked through another company channel.

I would follow each group to departure and measure contribution from flown tickets per thousand people offered the service. I would separate routes with spare capacity from those that usually sell out. The assistant’s best opportunity may be on the route that still has empty seats when the doors close.

### The software on the balance sheet

The 20-F intangible asset schedule shows &#36;124.9 million in additions to software under development in 2025, up from &#36;101.4 million in 2024. The development column also shows transfers out of about &#36;97.3 million in 2025. Counting those transfers as a second investment would duplicate part of the work as it moves between accounting stages.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/capital-publicado.html", anim_shell="on") }}

The airline describes an analytics and AI team working on personalized offers, network planning, fuel and predictive maintenance. Software under development covers company projects, and the intangible asset schedule leaves out costs recognized directly as expenses. A breakdown is still missing to establish how much went into the planner and what one more conversation costs.

To value shared use of Cosmos I would calculate two prices. The first would cover the incremental cost of serving trip queries, including repeated availability searches. The second would allocate platform maintenance and response quality review costs across projects. The first informs whether to handle more queries tomorrow. The second helps decide whether to renew funding next year.

## Who comes back to plan

LATAM’s Integrated Report says more than 52,000 people used its travel-planning agent in its first month in beta. [LATAM’s 2025 report](https://s205.q4cdn.com/986550758/files/doc_downloads/2026/Memoria-Integrada-2025-LATAM.pdf#page=109) confirms initial reach and adoption, but not how many people returned or booked a flight. The next product decision must distinguish a curious first query from a tool that supports a second step in the journey.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/umbral-operativo.html", anim_shell="on") }}

A first session may help someone discover a destination and end there. Another traveller may return after changing a date, losing a connection or comparing a quote with miles. Counting sessions blends these motives and can make a repeated answer look like a new traveller. To measure continuity, I would follow unique users for thirty days with consent and separate a new planning task from a repeat caused by an error or expired quote.

The chart is hypothetical and represents three experience tests with one hundred unique users each. If the agent only suggests destinations, assume 34 users return to plan within thirty days and 66 do not return during the window. If it can save an itinerary with dates and activities, 53 return and 47 do not. If it also refreshes a quote before showing an alternative and keeps the plan, 71 return and 29 do not. These are teaching cohorts, not LATAM’s reported 52,000 users or a booking measure.

With a product gate of fifty returning users per hundred, destination suggestions alone would not justify expanding personalisation work. A saved plan clears the threshold and merits a route-level trial, provided users can correct its details. The third state brings more return, but should not scale on that figure alone: the team must check that quotes remain available and travellers complete the planned trip, not merely receive more notifications.

In the real beta, LATAM could compare equivalent route groups with the same inventory and available fares. I would record destination, dates, plan changes, current quote, purchase start, issued booking and later cancellation. I would not attribute a booking to the agent if the user had already started that search in another channel. The test would change my recommendation if return use leads to viable itineraries and net bookings without increasing refunds or service contacts. First-month usage confirms reach; it does not yet establish repeat value or incremental sales.

## The fare changes the cost of rebooking

This case describes a screen that lets a customer review fare rules and cost before confirming a change. LATAM says the final amount appears in My Trips after a new date is selected, and depends on both any change fee allowed by the fare and the price difference between the flights. The support experience therefore needs to show the conditions and price together. [how the change cost is calculated after choosing another date](https://www.latamairlines.com/es/es/help-center/faq/cambios/pasajes/costos-cambios)

The ability to change a ticket is not uniform either. LATAM’s table varies by fare, route and whether the request comes before or after departure. On domestic flights, for example, Basic may allow a change with a fee before departure but no change after it, while Premium Economy may allow changes without a fee in both cases. An interface that says only “change allowed” hides the decisive condition. [fare and timing conditions for changes](https://www.latamairlines.com/es/es/centro-ayuda/preguntas/cambios/pasajes/tu-tarifa-permite-cambiar-el-vuelo)

The airline says a change must be requested before departure. Once a flight has started, a change is possible only if the fare allows it. The travel date and ticket status therefore need to be checked alongside fare conditions rather than inferred from a general notice. [the deadline for requesting a change](https://www.latamairlines.com/mx/es/centro-ayuda/preguntas/cambios/pasajes/plazo-cambios) [the deadline for requesting a change](https://www.latamairlines.com/mx/es/centro-ayuda/preguntas/cambios/pasajes/plazo-cambios)

To test the experience, I would compare an assistant’s answer with the result shown in My Trips for a sample of fares and routes. Each example should record the fee, fare difference, timing window and ticket-use status. The alternative is to direct the customer to self-service, but that does not justify an automatic answer that promises an amount before calculation.

The important measure is the share of questions resolved correctly without prompting a purchase or change the fare does not allow. I would separately review special invitations for free changes because LATAM says they apply only to invited customers and do not alter the general policy. If a restricted offer is presented as a rule for everyone, the assistant creates a false expectation even when its ordinary fare information is correct.

## When I would change the offer

With spare seats and positive contribution, I would expand the range of departure times compared. If bookings rose but flight contribution fell, I would limit cheaper alternatives to passengers expressing flexibility. If enquiries about expired prices rose, I would prioritise retrieving a valid quote before spending more on destination content. The result I would take to the route manager is the economics of the flight that departed, including the seats nobody bought.

I would add one test on routes with many queries and few sales. Some users would see a full trip cost comparison like the Lima example and others would see schedules with airfares. I would track payment and subsequent cancellations. If comparing total costs prevents mistaken purchases, fewer tickets may be issued on day one and more satisfied customers may actually take the trip.
