---
title: Grupo Aeroportuario del Pacífico · The Tijuana queue
seo_title: Grupo Aeroportuario del Pacífico · The Tijuana queue
description: GAP uses 3D sensors at Tijuana. How to test whether a wait forecast allows time to open a lane and which AI features are documented.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Grupo Aeroportuario del Pacífico uses Xovis sensors in Tijuana.
- Two queues of equal length can move at different speeds.
- How long does it take to get the next lane running?
---

# Grupo Aeroportuario del Pacífico · The Tijuana queue

There are thirty people ahead. A passenger looking down the line wants to know whether there is time to reach the gate. The terminal manager needs to decide whether to open another lane. The first question depends on processing speed. The second also requires knowing how many people are about to arrive.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/ritmo.html", anim_shell="on") }}

[Grupo Aeroportuario del Pacífico, or GAP](https://www.linkedin.com/posts/aeropuertosgap_tij-activity-7370861495200649216-7VwY), says it uses the Xovis flow management system at Tijuana airport and in the NEP cross-border processing area. Three-dimensional sensors track passenger movement and help estimate processing times. At Tijuana a pedestrian bridge links the Mexican airport with a terminal in San Diego.

My hypothesis is that a terminal’s best investment may be shortening the delay between an alert and an actual opening. An excellent forecast helps little if nobody can leave their post. A more modest one can work when relief staff already know who authorises the move and which queue takes priority.

## Travellers crossing the bridge

[GAP describes Cross Border Xpress](https://www.aeropuertosgap.com.mx/es/tijuana-3/cross-border-xpress.html) as a 120-metre pedestrian bridge reserved for passengers at Tijuana airport. The bridge adds an important distinction. Two flights with equal seat capacity can send very different numbers through cross-border processing. The aircraft’s destination tells us little about the share of travellers using the bridge.

In [November 2026](https://www.sec.gov/Archives/edgar/data/1347557/000117184326007914/f6k_120426.htm), Tijuana reported 932,000 terminal passengers against 1,069,300 a year earlier. CBX users fell from 353,100 to 330,600. Overall traffic fell 12.8% and bridge use fell 6.4%. The second count represented 35.5% of the first in 2026 against 33.0% in 2025. Tijuana traffic already includes CBX travellers. Adding them again would overstate demand.

To plan a shift I would request crossings by direction in five-minute intervals. The monthly share can rise even as pressure eases on the busiest lane. Arrivals need only spread out across flights that previously landed together.

## What the sensor knows

[Xovis offers AI features](https://www.xovis.com/solutions/airport) within its airport technology. GAP confirms the flow management installation. Identifying which parts of Tijuana’s calculation use AI would require the enabled features and the way the operator converts counts into forecasts. Dividing thirty people by three processed per minute already gives an initial ten-minute estimate.

A useful test would record that simple division and the system forecast as each group joins. On exit, compare both with the actual wait. I would give more weight to errors that leave a traveller thinking there is plenty of time. An average can conceal poor performance precisely when several departures coincide.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/error.html", anim_shell="on") }}

## Recognising a bad count

Where two flows merge someone may stop to wait for family. Another person may leave and return through the same gate. I would separately check how many people cross a line and how many remain in the area. A counter can record every crossing accurately and overstate the number of distinct passengers awaiting service.

For selected intervals I would make independent manual counts at the start and end. Subtract exits from the initial count and add entries. If the result diverges from the second count just after queue barriers move, I would review the area boundaries before attributing the change to a new demand pattern.

[Xovis describes processing on the sensor](https://www.xovis.com/3d-sensors-and-data-privacy). For this installation I would also ask what the external platform receives, how long it retains it and which other systems have access. Area counts and time intervals are enough to check the queue. Linking an individual journey to a boarding pass would add little. A device description alone cannot establish airport-wide data practices.

## A lane that takes ten minutes to open

Suppose five people join every minute and three get through. Start with thirty and ten minutes later there are fifty. A second lane processing three more people per minute lifts capacity to six. With five arrivals a minute, the queue shrinks by one person per minute. It takes another twenty minutes to get back to thirty.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/fila.html", anim_shell="on") }}

The same warning can produce different outcomes depending on staff location. If a team is two minutes away, the queue peaks at 34 people. If staff must move from another area, the wait left behind matters too. I would count passenger minutes across both locations.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/traslado.html", anim_shell="on") }}

## The cost of an eight-minute delay

Consider congestion above the initial thirty people. With relief after ten minutes the extra queue grows from zero to twenty. An average of ten additional people for ten minutes makes a hundred passenger-minutes. Once the second lane opens the extra queue takes twenty minutes to disappear. That adds another two hundred passenger-minutes.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/contraste-economico.html", anim_shell="on") }}

With relief after two minutes the same calculation gives four additional passenger-minutes during the rise and eight during recovery. Opening eight minutes sooner avoids 288 passenger-minutes above the reference. The calculation assumes constant rates and staff available until the queue returns to thirty. No individual saves 288 minutes.

## Who takes the wait in the other area

If redeploying a member of staff leaves another twelve people waiting an average of twenty extra minutes elsewhere, 240 minutes are lost and the net gain is 48. At an incremental cost of 240 pesos each net minute saved costs five pesos. If the employee was already available, the same outlay divided by 288 falls to about 83 centavos. These are illustrative amounts. The location of reserve staff changes the economics.

## Two airports and two decisions

According to [GAP’s filing with the SEC](https://www.sec.gov/Archives/edgar/data/1347557/000119312526161714/pac-20251231.htm), Tijuana and Guadalajara accounted for 54.6% of the 57.4 million terminal passengers at its Mexican airports in 2025. In an [interview on Guadalajara’s World Cup preparations](https://www.segurilatam.com/entrevistas/martin-pablo-zazueta-chavez-gap-plan-de-seguridad-y-facilitacion-mundial-de-futbol-2026_20251128.html), an executive outlined plans to expand video surveillance with behavioural analytics. That is a separate security project. The interview alone cannot establish that the proposed expansion was completed.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/red.html", anim_shell="on") }}

For Tijuana I would ask for cost per minute of waiting avoided at peak times, including additional staffing. I would also report the wait exceeded by just one in twenty passengers. That is where a line of thirty can end up costing someone a flight.

## What supervisors should record

I would retain the original forecast, call time, actual opening and time of queue recovery. If the prediction misses, revise the arrivals model. If it is right but the lane opens late, reposition staff. If the lane opens on time and the next checkpoint fills up, test a coordinated move. The same picture of a crowded terminal can call for three different investments.
