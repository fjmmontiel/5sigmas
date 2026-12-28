---
title: Grupo Aeroportuario del Pacífico · The Tijuana queue
seo_title: Grupo Aeroportuario del Pacífico · The Tijuana queue
description: GAP uses 3D sensors at Tijuana. How to test whether a wait forecast allows time to open a lane and which AI features are documented.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Grupo Aeroportuario del Pacífico uses Xovis sensors in Tijuana.
- Two queues of equal length can move at different speeds.
- How long does it take to get the next lane running?
---

# Grupo Aeroportuario del Pacífico · The Tijuana queue

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/laboratorio.html", anim_shell="on") }}

There are thirty people ahead. A passenger looking down the line wants to know whether there is time to reach the gate. The terminal manager needs to decide whether to open another lane. The first question depends on processing speed. The second also requires knowing how many people are about to arrive.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/ritmo.html", anim_shell="on") }}

[Grupo Aeroportuario del Pacífico, or GAP](https://www.linkedin.com/posts/aeropuertosgap_tij-activity-7370861495200649216-7VwY), says it uses the Xovis flow management system at Tijuana airport and in the NEP cross-border processing area. Three-dimensional sensors track passenger movement and help estimate processing times. At Tijuana a pedestrian bridge links the Mexican airport with a terminal in San Diego.

My hypothesis is that a terminal’s best investment may be shortening the delay between an alert and an actual opening. An excellent forecast helps little if nobody can leave their post. A more modest one can work when relief staff already know who authorises the move and which queue takes priority.

## Travellers crossing the bridge

[GAP describes Cross Border Xpress](https://www.aeropuertosgap.com.mx/es/tijuana-3/cross-border-xpress.html) as a 120-metre pedestrian bridge reserved for passengers at Tijuana airport. The bridge adds an important distinction. Two flights with equal seat capacity can send very different numbers through cross-border processing. The aircraft’s destination tells us little about the share of travellers using the bridge.

In [November 2026](https://www.sec.gov/Archives/edgar/data/1347557/000117184326007914/f6k_120426.htm), Tijuana reported 932,000 terminal passengers against 1,069,300 a year earlier. CBX users fell from 353,100 to 330,600. Overall traffic fell 12.8% and bridge use fell 6.4%. The second count represented 35.5% of the first in 2026 against 33.0% in 2025. Tijuana traffic already includes CBX travellers. Adding them again would overstate demand.

To plan a shift I would request crossings by direction in five-minute intervals. The monthly share can rise even as pressure eases on the busiest lane. Arrivals need only spread out across flights that previously landed together.

### Direction of travel changes the shift

The [bridge operator](https://www.crossborderxpress.com/tickets/) advertises round-the-clock service and quotes an average crossing time of fifteen to twenty minutes. That answers a different question from the one a passenger faces on reaching the terminal. After crossing, the traveler may have to check a bag, clear security and walk to the gate. I would separate those intervals from the start when managing queues.

[GAP’s annual breakdown](https://www.sec.gov/Archives/edgar/data/1347557/000119312526161714/pac-20251231.htm) provides an initial split by direction. In 2025 there were 30,581 fewer crossings than in 2024. Looking only at that difference could suggest a lighter departure workload in Mexico for passengers arriving overland from the United States. The bridge figures show that flow grew by 1,050 passengers. The entire net decline came from the other direction.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/decision.html", anim_shell="on") }}

In the direction of San Diego, an arriving aircraft carrying many bridge users can generate a concentrated wave. Toward departing flights in Tijuana, the flow also depends on when travelers choose to leave home. The same flight delay can shift the first wave and leave the second almost unchanged if passengers are already on their way.

I would isolate days when two flights arrive within minutes of each other. From each actual arrival I would measure the lag before passengers bunch up at the bridge entrance. With that estimate the supervisor can request extra staff when the landing forecast changes. Waiting until travelers are visible in the queue leaves fewer minutes to act.

## What the sensor knows

[Xovis offers AI features](https://www.xovis.com/solutions/airport) within its airport technology. GAP confirms the flow management installation. Identifying which parts of Tijuana’s calculation use AI would require the enabled features and the way the operator converts counts into forecasts. Dividing thirty people by three processed per minute already gives an initial ten-minute estimate.

A useful test would record that simple division and the system forecast as each group joins. On exit, compare both with the actual wait. I would give more weight to errors that leave a traveller thinking there is plenty of time. An average can conceal poor performance precisely when several departures coincide.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/error.html", anim_shell="on") }}

### What it means to be in a queue

In its [queue analysis product description](https://www.xovis.com/technology/queue-intelligence), Xovis explains how it identifies who belongs to each queue even in loosely structured areas. A terminal can have several kinds of waiting within a few meters. One passenger is looking for the right desk, two companions are holding a place and another group is crossing toward a café. Counting everyone inside a fixed area would mix all three behaviors.

The useful definition depends on who receives the number. All three family members count when sizing the waiting area. To estimate desk transactions remaining, one might suffice if they share a booking and check bags together. I would label each measure with its unit and avoid dividing people by desk transactions without knowing typical party size.

Another function the [vendor describes](https://www.xovis.com/technology/process-intelligence) connects counts and timings at successive stages. If check-in speeds up while the next checkpoint keeps the same capacity, the first measure improves before the second shows a problem. To decide whether to open another desk I would measure time from joining the first queue to clearing the final process the airport controls.

## Recognising a bad count

Where two flows merge someone may stop to wait for family. Another person may leave and return through the same gate. I would separately check how many people cross a line and how many remain in the area. A counter can record every crossing accurately and overstate the number of distinct passengers awaiting service.

For selected intervals I would make independent manual counts at the start and end. Subtract exits from the initial count and add entries. If the result diverges from the second count just after queue barriers move, I would review the area boundaries before attributing the change to a new demand pattern.

[Xovis describes processing on the sensor](https://www.xovis.com/3d-sensors-and-data-privacy). For this installation I would also ask what the external platform receives, how long it retains it and which other systems have access. Area counts and time intervals are enough to check the queue. Linking an individual journey to a boarding pass would add little. A device description alone cannot establish airport-wide data practices.

An audit that avoids retaining images can focus on intervals and zones. Two observers would independently count parties entering and leaving over five minutes. They would note any barrier movement or side entrance opening. Disagreements between observers would help locate places where even people disagree about who is waiting. I would start by redefining the queue boundaries there.

On the public display I would show when the estimate was last updated. A five-minute signal outage coincides with twenty-five arrivals in the next example. Keeping an old estimate on screen as though it were current could send more people to the wrong place. During a prolonged outage I would withdraw the estimate and leave directions to staff in the hall.

## A lane that takes ten minutes to open

Suppose five people join every minute and three get through. Start with thirty and ten minutes later there are fifty. A second lane processing three more people per minute lifts capacity to six. With five arrivals a minute, the queue shrinks by one person per minute. It takes another twenty minutes to get back to thirty.

<figure>
  <img src="/assets/images/grupo-aeroportuario-del-pacifico/contexto.jpg" width="1280" height="1707" loading="lazy" decoding="async" alt="Check-in counters at Malaysia’s KLIA terminal">
  <figcaption>Context photograph. Check-in counters at Malaysia’s KLIA terminal. Passenger flow moves through service positions that open and close with demand.<br><small><a href="https://commons.wikimedia.org/wiki/File:Check-In%20KLIA.jpg">Craig</a> · <a href="https://creativecommons.org/publicdomain/mark/1.0/">Public domain</a></small></figcaption>
</figure>

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/fila.html", anim_shell="on") }}

The same warning can produce different outcomes depending on staff location. If a team is two minutes away, the queue peaks at 34 people. If staff must move from another area, the wait left behind matters too. I would count passenger minutes across both locations.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/traslado.html", anim_shell="on") }}

### Frankfurt looks ahead and Amsterdam takes bookings

In [Frankfurt, Fraport described a trial](https://www.fraport.com/en/newsroom/press-releases/2021/q2-2021/travel-innovation-award-for-digital-transformation-in-the-frapor.html) using lidar sensors to reconstruct anonymous passenger movement in three dimensions. The aim was to predict security waits ten minutes ahead. It is a useful reference for Tijuana because the German airport’s proposed horizon matches the time needed to open the extra position in our example.

The supervisor still has to decide whether to trust the alert. Spending four minutes confirming the warning and ten opening the position puts a ten-minute forecast four minutes behind. I would ask how long confirmation takes at peak times, when the shift manager can authorize the change directly and how many alerts prove unnecessary. Looking further ahead helps only if the forecast remains reliable.

[Schiphol](https://www.schiphol.nl/en/timeslots/?lng=en&modal=timeslots) offers another lever. From three days before departure passengers can book a free fifteen-minute window to join a dedicated security queue with a QR code. The airport gets an advance signal for part of its demand. To adapt that idea to Tijuana I would first find out how accurately a family can commit to reaching the checkpoint after crossing the border.

I would keep space open for travelers who miss their window because of a crossing delay. A reservation requiring punctuality from people with little control over processing time may bring everyone in too early. If more people sit near the entrance while the recorded queue time drops, part of the wait has simply moved outside the measured area.

## The cost of an eight-minute delay

Consider congestion above the initial thirty people. With relief after ten minutes the extra queue grows from zero to twenty. An average of ten additional people for ten minutes makes a hundred passenger-minutes. Once the second lane opens the extra queue takes twenty minutes to disappear. That adds another two hundred passenger-minutes.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/contraste-economico.html", anim_shell="on") }}

With relief after two minutes the same calculation gives four additional passenger-minutes during the rise and eight during recovery. Opening eight minutes sooner avoids 288 passenger-minutes above the reference. The calculation assumes constant rates and staff available until the queue returns to thirty. No individual saves 288 minutes.

The passenger-minute calculation has a geometric interpretation. At the example’s rates each minute of opening delay adds two people to the peak and requires two subsequent minutes of recovery. A five-minute delay adds ten people at the peak and the whole episode lasts fifteen minutes. The resulting triangle covers 75 extra passenger-minutes compared with 300 in the ten-minute case.

That gives management a way to budget for a modest improvement. Going from ten minutes to five saves 225 passenger-minutes. Going from five to two saves another 63. If the first change requires moving staff and the second hiring another shift, I would evaluate them separately. The last part of the reduction may be both the most expensive and the one helping the fewest passengers.

## Who takes the wait in the other area

If redeploying a member of staff leaves another twelve people waiting an average of twenty extra minutes elsewhere, 240 minutes are lost and the net gain is 48. At an incremental cost of 240 pesos each net minute saved costs five pesos. If the employee was already available, the same outlay divided by 288 falls to about 83 centavos. These are illustrative amounts. The location of reserve staff changes the economics.

A favorable average can hide a poor result for people with little time to spare. Between two responses saving 48 net minutes, I would favor the one leaving fewer travelers with insufficient connection time. For the trial it would suffice to group flights by boarding window and measure the time needed to reach the gate from each area. I would avoid linking sensor paths to individual identities.

## Two airports and two decisions

According to [GAP’s filing with the SEC](https://www.sec.gov/Archives/edgar/data/1347557/000119312526161714/pac-20251231.htm), Tijuana and Guadalajara accounted for 54.6% of the 57.4 million terminal passengers at its Mexican airports in 2025. In an [interview on Guadalajara’s World Cup preparations](https://www.segurilatam.com/entrevistas/martin-pablo-zazueta-chavez-gap-plan-de-seguridad-y-facilitacion-mundial-de-futbol-2026_20251128.html), an executive outlined plans to expand video surveillance with behavioural analytics. That is a separate security project. The interview alone cannot establish that the proposed expansion was completed.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/red.html", anim_shell="on") }}

For Tijuana I would ask for cost per minute of waiting avoided at peak times, including additional staffing. I would also report the wait exceeded by just one in twenty passengers. That is where a line of thirty can end up costing someone a flight.

### Which part of the budget can be identified?

In its 2025–2029 development plan, [GAP announced over 11.4 billion pesos for Tijuana and Mexicali](https://www.aeropuertosgap.com.mx/es/comunicados-generales/4845-con-inversion-historica-gap-anuncia-ampliacion-de-los-aeropuertos-de-baja-california.html). It projected terminal building expansions of 47% and 23% respectively. The announcement covers two airports and five years. Assigning the figure to queue management would treat construction that adds floor space as a software budget.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/capital-publicado.html", anim_shell="on") }}

The 20-F reports 11.01 billion pesos of capital spending in Mexico during 2025. Projects included expansion of the transit processing building in Tijuana and work in Guadalajara, Puerto Vallarta, Bajío, Los Cabos and Mexicali. The resemblance to the Baja California plan can be misleading. One figure covers the Mexican network in one year and the other refers to two airports over five years.

In Tijuana total revenue grew 35.6% in 2025. Counting only aeronautical and non-aeronautical services, the increase was 17.6%. The cost of improving concession assets rose from 394.8 million to 1,131.9 million pesos. Operating income grew by 291.5 million. Construction progress affects the accounts even while passengers continue using the same checkpoint.

Specific investment would require invoices for sensors, communications, software and installation together with the maintenance contract. If construction forces the sensors to move, I would include recalibration and new reference counts. The cited documents leave that breakdown and the share attributable to AI open. The vendor’s product range also leaves the question of which modules GAP bought unanswered.

The same filing lists twenty gates at Tijuana, ten equipped with boarding bridges, and thirteen remote boarding positions. When comparing days of similar traffic I would separate departures requiring transport to the aircraft. A short queue at the bus can turn into a long wait if the last passenger cannot board and has to wait for the next vehicle.

Ahead of apron expansion I would ask gate planners for remote departures per half hour. If two flights use the same lounge, it helps to know whether the crowd consists of passengers still waiting for transport to the first aircraft or early arrivals for the second. Opening another entrance to the lounge has different consequences in each case.

The decisive record would pair each bus departure time with its unused capacity. If buses leave full and passengers remain behind, I would test an extra vehicle next. If buses have space because screening releases passengers too late, additional staff in the terminal could solve the problem without a larger transport fleet.

## The queue that shifts sides

GAP describes CBX as a 120-metre pedestrian bridge for Tijuana passengers crossing to San Diego. [The official page](https://www.aeropuertosgap.com.mx/es/tijuana/cross-border-xpress.html) confirms the connection and access points, but does not document AI queue forecasting. The operating challenge is deciding whether to staff the right side before two arrivals concentrate passengers.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/umbral-operativo.html", anim_shell="on") }}

Assume two flights arrive with 180 passengers each in nearby windows. Not everyone crosses CBX, and they do not all reach control at once. The supervisor must place staff in Tijuana, at the bridge entrance or in San Diego. This invented scenario uses people per interval; it is not actual traffic or an installed forecasting system.

With 90 passengers forecast in the next half hour, a four-agent team can open another position if the operating threshold is 80. The decision must use flow counts and waits on both sides. If one side clears while the other queue grows, staff should not be reassigned based on the combined total.

At 65, the supervisor can keep staffing and watch the second arrival. A forecast is useful not because it predicts one aggregate number, but because it avoids moving the same team twice with late data. Logs should separate landing time, CBX passengers, bridge crossing, control and terminal entry.

At 35, an extra shift could sit idle and pull coverage from baggage or passenger assistance. Before calling in support, confirm delays, CBX share and border-control capacity. Demand forecasting does not remove conditions on either side or turn a queue into a single-terminal issue.

A useful test compares forecasts with observed counts by side every 15 minutes. Record p50/p90 waits, opened positions, delays and staff moves between zones. Calculate error by interval and location, using comparable days as a control. GAP’s page confirms bridge geometry but contains no demand data or sensor detail.

Expand forecasting only if it reduces waits without increasing idle hours and maintains coverage on both sides. If it improves the total but misses location, it does not change the staffing plan. The supervisor retains the decision around customs, security and delays. Before buying, request labelled history and test peak hours, weekends and disruption days.

## A queue can move across terminals

GAP’s case concerns where to place staff when two close arrivals push passengers into the same passage area. Tijuana’s Cross Border Xpress adds a distinct flow because passengers can cross directly from the airport to San Diego on a pedestrian bridge. GAP lists airline counters, ground transport and other services on the San Diego side, so one combined headcount cannot show which side is building a delay. [the CBX bridge and services in San Diego](https://www.aeropuertosgap.com.mx/en/tijuana-3/cross-border-xpress/2407-cross-border-xpresss-2.html)

The bridge is 390 feet long and serves travellers seeking to avoid unexpected delays at the San Ysidro and Otay Mesa crossings, according to GAP. That difference between a direct route and nearby land crossings means a forecast should distinguish CBX passengers, other transport users and the control point handling each group. An alert that only says demand is rising does not tell a supervisor where to send agents. The operational decision needs counts by zone and interval, plus the stage of each passenger’s journey, before a post is opened or staff are sent to the other side. [GAP’s reported CBX crossing time and passenger volume](https://www.aeropuertosgap.com.mx/SlideArchivos/IA_GAP_espanol_300518_FINAL_paginas.pdf#page=24)

GAP also records that its TIJ-CBX Passenger Processing Building began operating in 2023. The physical arrangement matters when comparing periods because a new building can change observation points and staff walking times even when total passenger numbers are similar. The source establishes the asset and its opening, but does not show that the building has queue sensors or an installed forecasting system. [the TIJ-CBX passenger building in operation since 2023](https://www.aeropuertosgap.com.mx/es/tijuana/servicios/184-grupo/equipo-directivo.html)

Before expanding a forecasting tool, I would keep flight arrival time, CBX entry, each control point and the time a post actually opens as separate events. If a queue shifts, the comparison must preserve that sequence to distinguish a late alert from a poor staff assignment. Queues at two terminals should not be added as if they were one line, because available staff on one side may not be able to respond in time on the other.

The sensible decision is to test a shift reassignment during a period with close arrivals and measure waiting by zone, open posts, idle staff minutes and passengers who miss planned transport. If the warning gets the time right but the side wrong, I would correct location logic before buying more sensors. If congestion forms between controls, a terminal team may not be the resource that fixes it. The supervisor’s record should show which queue changed, what intervention followed and whether flow returned to its normal range.

## What supervisors should record

I would retain the original forecast, call time, actual opening and time of queue recovery. If the prediction misses, revise the arrivals model. If it is right but the lane opens late, reposition staff. If the lane opens on time and the next checkpoint fills up, test a coordinated move. The same picture of a crowded terminal can call for three different investments.

When an expanded area opens I would keep a separate series of results for several weeks. Walking distances, queue intersections and the time it takes staff to arrive can all change on the same day. The first measure I would review is the error in predicting when the queue will reach the level that triggers a call for help.

If the timing forecast is good and the position still opens late, I would shift funding to staffing and training. If warnings come too early and leave desks idle while the next queue grows, I would review the activation criteria. To justify another sensor I would first look for an area where staff lose sight of passengers before congestion builds.
