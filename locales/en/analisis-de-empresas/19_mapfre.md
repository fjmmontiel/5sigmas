---
title: "Mapfre: over 60% of requests handled by voice completed without an agent"
description: "What the voice assistant can complete and how to measure the roadside service."
lang: en
seo_title: "Mapfre: over 60% of requests handled by voice completed without an agent"
date: 2026-12-03
date_modified: '2026-12-27'
video_date: 2026-12-21
video_takeaways:
  - "The direction of travel matters when dispatching a recovery vehicle."
  - "Drivers can request a human agent during the conversation."
  - "Correcting a location can use up the time saved on the call."
---

# Mapfre: over 60% of requests handled by voice completed without an agent

{{ include_html("snippets/analisis-de-empresas/mapfre/laboratorio.html", anim_shell="on") }}

_Evidence cut-off · 21 December 2026._

## Where the assistant’s work ends

Two drivers ask for help beside the same service station. A central reservation separates them. On the map the cars are only metres apart. Approaching from the wrong direction could add kilometres to a recovery vehicle’s journey. If both calls end with a request on file, the assistant’s metric could count two successes before the supplier discovers the problem.

The scene is hypothetical. The figure behind the question is public. In November 2026 Mapfre said its voice assistant completed **more than 60% of the requests it handled for breakdowns, battery trouble and punctures without transferring the call to an agent**. Measurement stops at the request. Following the journey to the car would require dispatch, acceptance by the supplier and arrival records. [Mapfre, 16 November][M1]

**Our assessment.** The opportunity lies in turning an imprecise description into an instruction someone else can carry out on the first attempt. If the supplier has to call back to identify the right access road, a conversation that disappeared from the contact centre resurfaces on the roadside. Who does that work, and how long does the customer wait for help?

The specific decision is how to locate the vehicle so that the request can proceed. The driver can give a landmark in the conversation or use a geolocation link sent by text. Mapfre attributes an accuracy rate above 90% to the location system without specifying distance tolerance, sample or which location methods the calculation covers. It says callers can ask for a human agent during the conversation. Where a person switches channel and what information the agent retains matter as much as the number of calls completed without a transfer. [Mapfre, voice assistant, location and human assistance sections][M1]

{{ include_html("snippets/analisis-de-empresas/mapfre/solicitud-asistencia.html", anim_shell="on") }}

## Two cars at the same point on the map

The assistant interprets free speech and asks for missing information. Mapfre also describes a link sent by text. These are two ways to establish a location and two ways to get it wrong. “Opposite the petrol station” could identify the right building while leaving the direction of travel unclear. A precise map pin could belong to the phone of someone calling from elsewhere. These are possible failures we would test. Mapfre gives no frequencies for them. [Mapfre on vehicle location][M1]

For the first case, keep the landmark the driver described, the location they confirmed and the destination the supplier received. For the second, check what happened when the phone’s coordinates disagreed with the description of the car. Correcting a detail on the call helps only if the change reaches the assignment that the recovery team sees.

{{ include_html("snippets/analisis-de-empresas/mapfre/dos-relojes.html", anim_shell="on") }}

The chart isolates one delay to make the arithmetic visible. In practice, finding a supplier may overlap with the conversation. Adding the duration of parallel tasks would overstate the customer’s wait. The primary calculation should subtract the time of the first request from the arrival time on the same case. Count the combined workload of everyone involved separately.

<figure>
  <img src="/assets/images/mapfre/roadside.jpg" width="1440" height="799" loading="lazy" decoding="async" alt="RACE roadside assistance staff beside a line of yellow and blue vehicles">
  <figcaption><strong>The work after the call.</strong> This photograph of RACE FIA Road Patrol illustrates the people and equipment behind roadside assistance. It does not show a Mapfre fleet or a Mapfre callout.<br><small><a href="https://commons.wikimedia.org/wiki/File:RACE_Asistencia_FIA_ROAD_PATROL.jpg">Uvsidiv74</a> · 2026-07-15 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized</small></figcaption>
</figure>

## The app could already submit the request

In 2023 Mapfre Spain described a phone-free process in its app. The policyholder selected the vehicle, gave its location on the map and received a link to track the assistance vehicle and estimated arrival. Its current site still offers the app and customer area, and allows a customer to request help without registering. The voice assistant brings free speech to a process that already had a self-service digital channel. A useful comparison would use phone support and the app, allowing for the cases each channel can actually handle. [Mapfre, app-based assistance, May 2023][M2] · [Mapfre Spain, assistance channels][M3]

Alerting other road users is also a different task from requesting help from an insurer. Spain’s traffic authority explains that the connected V-16 beacon sends its location to the traffic platform when activated. The beacon’s warning function neither requests assistance nor calls emergency services. This matters when measuring location: a road warning and a request with enough information to send a tow truck are different events. [DGT, connected V-16 notice][M4]

## Three figures that cannot be chained together

Eight days after the voice announcement, Mapfre announced the integration of Mapfre Car with Android Auto and Apple CarPlay. It said mobile devices accounted for 80% of digital requests and reported 97% satisfaction with the digital roadside request service in Spain. The release does not isolate customers who spoke to the assistant or specify how many people responded and when they were asked. [Mapfre Car, 24 November][M12]

{{ include_html("snippets/analisis-de-empresas/mapfre/indicadores.html", anim_shell="on") }}

Consider two offices with a hundred requests each. In the first, the assistant handles twenty and completes thirteen. In the second, it handles eighty and completes fifty-two. Both offices would report a 65% completion rate without transfer among requests handled by voice. The second completes four times as many cases on the same total volume. This illustrates how the denominator matters. Mapfre does not disclose the split needed to run that calculation on its calls. [Mapfre on the scope of its voice figure][M1]

Seasonal volumes do not settle the question either. In a review of July and August, the insurer reported providing over 410,000 roadside services, 90% for breakdowns. Those were services delivered in a different period. Applying the assistant’s percentage to them would require knowing how many came through voice, how many attempts each incident involved and which requests went unfulfilled. [Mapfre summer assistance figures][M13]

### What should voice compete against?

The app could be faster for someone who already has the vehicle selected and recognises the location on a map. An agent might resolve an ambiguous description in one exchange. The assistant could help most when a customer prefers to explain the problem in their own words and only one detail is missing. If one channel attracts the easy cases, the average handling time in the others can rise even when staff performance is unchanged.

Start with similar incidents at comparable times and in areas with similar supplier availability. Record which channels each customer could use before observing their choice. Someone who starts in the app, calls and eventually reaches an agent should remain one person who asked for help three times.

## A photograph changes another decision

The IRIS precedent is about taking out a policy, before a new claim. Mapfre documented that it began photo verification in 2019. The work with ControlExpert automated the identification of pre-existing damage and, according to Mapfre, enabled real-time policy activation for used vehicles in cases where automated verification completed. Early errors included mistaking parking sensors for damage in poor images. The process records the car’s starting condition. Mapfre separately announced work with Tractable in Brazil for automated assessment of minor damage on cars already involved in a claim. Checking a vehicle before cover starts and estimating damage after an incident support different decisions. Neither release gives an independent sample to measure corrected payouts. [Mapfre, image verification, 2021][M5] · [Mapfre, IRIS project, 2022][M6] · [Mapfre and Tractable, Brazil][M7]

In its 2025 consolidated report, Mapfre listed more than 126 identified use cases and 30 generative AI cases under study, of which nine were already applied and operational according to the report. At its 2026 shareholder meeting, Mapfre reported more than 150 cases developed in 2025. The disclosures use different labels. An identified case, a development project and an operational workflow have different costs and coverage. Both sources place AI alongside the rollout of REEF and changes to insurance processes, leaving the incremental contribution of each investment an open question. [Mapfre, 2025 consolidated report, printed p. 418][M8] · [Mapfre, 2026 shareholder meeting][M9]

{{ include_html("snippets/analisis-de-empresas/mapfre/decisiones.html", anim_shell="on") }}

### A parking sensor and a missed turn

The parking sensor in the IRIS example offers a more useful test of automation than the number of projects in development. The system had to separate a feature of the vehicle from a mark on the bodywork. If it recorded pre-existing damage where there was none, the error could survive long after the customer took the photograph. A later claim might be the first time someone needed to consult the original image. That is a possible consequence, not a reported dispute. [Mapfre on vehicle verification][M5]

The location error has a shorter life. A driver or supplier may spot it within minutes. Both cases reward a system that lets a person challenge the interpretation and ensures that corrections survive. But the useful evidence differs. For a photograph, compare the original image, the damage attributed to it and a second assessment. For a roadside request, compare the confirmed location with the destination used by the supplier. Counting successful uploads or completed calls misses both errors.

The economics of a second look differ too. A request for another photograph costs the customer time but might settle a disagreement before cover begins. A second call during a breakdown adds to an ongoing wait. A useful investment decision would specify where to pay for that additional check, what error it prevents and who bears the consequence when it fails.

## When a person steps in

The group describes an AI Centre that coordinates initiatives and an oversight framework covering in-house and third-party systems. Its manifesto prioritises data governance. In roadside assistance, one form of human intervention is documented. Callers may ask for an agent at any time. The documents reviewed do not identify which errors trigger automatic escalation, how the model is updated or which suppliers are involved at each step. [Consolidated report, pp. 414 and 418][M8] · [Manifesto, principle 2][M14] · [Mapfre voice assistant][M1]

**Proposed test.** In a test environment, replay one call with a corrected location, a second where the link fails and a third where the customer asks for a person halfway through a question. Before testing, specify what the agent needs and which information should not be retained. The evaluation would distinguish three moments.

| Moment | What to check | What could go wrong |
|---|---|---|
| Before submitting | The driver can correct the vehicle, breakdown and location | A correction fails to replace the first interpretation |
| On transfer | The agent sees the latest details and knows what is missing | The call transfers successfully but the customer starts again |
| At dispatch | The supplier’s reference matches the right incident | A second attempt creates a duplicate order |

Effective oversight also needs to follow what happens after a handoff. If an agent corrects a classification, record the reason alongside the outcome the supplier reports. A breakdown that ultimately required towing might reflect a sparse initial description or a change in the vehicle’s condition. Before attributing the error to the assistant, reconstruct what information it had when it asked the question.

## The cost of assistance shows up beyond the call

In the nine months to September 2026, the Iberia motor combined ratio was 96.0%, an improvement of 2.5 percentage points that Mapfre attributed to technical measures. Mapfre adds the claims and expense ratios, both using earned premiums net of reinsurance as the denominator. Iberia includes Spain and Portugal. Brazil’s motor ratio reached 105.0%, up 3.6 points. Pricing, claim frequency, repair costs and policy mix can all move the ratio. The later voice figure measures a subset of a specific workflow. [Mapfre, 9M26 results, Iberia and Brazil sections][M10] · [Mapfre, 9M26 definitions, p. 30][M11]

{{ include_html("snippets/analisis-de-empresas/mapfre/capital-publicado.html", anim_shell="on") }}

Compare equivalent breakdowns, battery problems and punctures by channel and area, retaining access to a human agent. Count valid requests reaching dispatch without re-entering data. Then measure tow trucks assigned, time to assistance, repeat requests and resolved location errors, including any work handed off to an agent. The meaningful cost is the total per successful assistance case, from receipt to service. That distinguishes a request completed sooner from help arriving sooner. [Mapfre, voice assistant][M1] · [Mapfre, app-based assistance][M2]

Even a correct dispatch depends on fleet availability. I would compare arrivals and repeat calls within the same area, time slot and type of assistance. Pooling a stormy night with a quiet afternoon would charge the assistant for the effect of tow truck availability.

{{ include_html("snippets/analisis-de-empresas/mapfre/contraste.html", anim_shell="on") }}

## Where is the driver waiting for the tow truck?

Mapfre says its assistant can collect a location reference by voice and offer a geolocation link by SMS. The company reports more than 90% accuracy for that geolocation, but it does not define an acceptable distance or publish whether assistance arrived. [Mapfre describes its location methods and reported rate](https://www.mapfre.com/comunicacion/negocio-espana-comunicacion/mapfre-gestiona-mas-del-60-por-ciento-de-las-solicitudes-atendidas-por-su-asistente-de-voz-en-carretera/).

{{ include_html("snippets/analisis-de-empresas/mapfre/umbral-operativo.html", anim_shell="on") }}

Location determines which provider receives a request and how long it takes to arrive. A spoken reference may identify an exit, a service station or the opposite direction of a motorway. An SMS link supplies coordinates, but a precise map point still needs to be matched to the correct carriageway and a usable access point. For a stranded driver, an error can mean another call, a provider change or a longer wait.

The chart is a teaching pilot with one hundred requests in each type of place. It counts how many are correctly located before dispatch. The figures are assumptions, not Mapfre results. For an easy reference, it assumes 78 correct locations using conversation alone and 91 after adding the link. At an ambiguous exit, the comparison is 65 versus 91. On a stretch without a clear address, it is 52 versus 92. The important outcome is a location the provider can use, not the share of calls completed without an agent.

The link should not become a mandatory step. It can fail because of coverage, battery, permissions or because the driver cannot safely use a phone. The assistant needs to retain spoken directions and let a person check the point before dispatch. A technically precise location can still be useless if the vehicle is on the other carriageway or behind a barrier that a tow truck cannot cross.

To measure value, each request should be linked to the first point sent, later corrections, assigned provider, dispatch time and arrival time. The comparison can separate easy and ambiguous locations and record how many cases require a second call. Report correct locations per one hundred eligible requests and minutes from call to arrival using the same start rule. If corrections fall without increasing waits or safety incidents, the link adds operational value. If map accuracy improves but the provider still receives the wrong side of the road, the case does not hold.

## When a shorter call pays off

Suppose staff recover two minutes on each of a thousand incidents. That frees two thousand minutes. If a hundred cases need a ten-minute call to redo the request, half the saving has gone. If fifty suppliers also spend twenty extra minutes locating the vehicle, the other half disappears across the operation. These figures are illustrative. The cost in euros still depends on who bears the wait, supplier contracts and the cost of each hour.

The insurer might value extra capacity at peak times even if staffing stays constant. Check whether fewer callers who need an agent abandon the queue and whether the longest waits shorten. Examine the median and the 90th percentile of arrival times alongside cancellations. Dropping requests cancelled during long waits could improve reported times without improving service.

Valuing the investment also requires the cost of each conversation, integration with assistance systems, quality reviews, upkeep and incident handling. One conversation might replace a long call to an agent. Another could divert a request that would have gone through the app with little extra work. Crediting both with the same saving assumes that each started in the most expensive channel.

### The case files that would settle the question

We would start with a week of requests and keep the original incident identifier through every callback. For a location correction, record whether the customer, the agent or the supplier first noticed it. That would distinguish a question that consumed an extra minute on the initial call from a wrong turn that cost a vehicle half an hour. We would also ask suppliers to record jobs they declined. Looking only at accepted jobs could hide the time it took to find someone willing and able to attend.

Then repeat the comparison in peak season. A gain that disappears at peak load deserves a different investment decision from one that releases people to deal with the most demanding calls. We would publish results both for customers who stayed with the assistant and for the entire eligible group. Otherwise sending difficult cases to a person could improve the assistant’s score precisely when customer service deteriorates.

## A call ends in a request, not in roadside help

Mapfre Car adds an interface on the vehicle screen to request assistance, locate workshops and access driver resources. Mapfre says a Help Flash IoT beacon linked to its app can automatically start an assistance request and share the incident location with Spain’s traffic authority [Mapfre usage and satisfaction figures](https://www.mapfre.com/comunicacion/negocio-espana-comunicacion/mapfre-ofrece-app-conexion-help-flash-iot/). These measures help decide where to place the service. They do not measure time from breakdown to tow-truck arrival or confirm that the transmitted location is correct.

That limit matters because roadside assistance combines two systems. The first captures driver information and opens a case. The second finds a provider, transmits the destination and dispatches a truck. An integrated screen can reduce app switching and errors when re-entering a registration or location, but it cannot create vehicle availability or remove coverage gaps. For a breakdown near a motorway exit, a completed request without another conversation can still leave the driver waiting on the wrong side of the road.

The next decision should compare similar cases handled by voice, mobile and the vehicle screen. The clock starts when the incident is confirmed and ends when the provider accepts the job and arrives at the verified point. The record should include the first location, corrections, rejections, reassignment and follow-up contacts, while separating breakdowns, batteries and punctures. Public reporting should distinguish the share of requests completed from the share receiving assistance within a defined period.

If the integrated experience reduces location errors and minutes to provider acceptance without increasing repeat calls, the channel merits expansion. If it only changes the interface while physical waiting remains unchanged, the alternative lies in truck availability and dispatch. The 97% satisfaction figure cannot settle that comparison on its own. It measures reported experience of a digital service, not causal speed or a guarantee for every journey. A trial should also check that a person can resume the case when the system fails to understand a landmark or type of breakdown.

The check should preserve the exact point before dispatch instead of accepting a geolocation that only identifies a nearby road. The record should keep the beacon location, the point received by the provider, any manual change and the time of each update. If location fails in tunnels, parallel carriageways or split exits, the flow needs a clarifying question or immediate handoff. That limit can be measured by area and condition without turning a national average into a guarantee for a particular incident.

## What would change our assessment?

**A gain for the customer.** If voice reduces both time to assistance and repeat requests for comparable breakdowns, investigate how much comes from locating the vehicle more accurately. Fewer corrections before dispatch would strengthen that explanation.

**An internal improvement.** If agent workload falls while arrival times barely change, examine how long suppliers take to accept a job and how far they travel. With one recovery vehicle available, submitting the request earlier can leave the driver’s wait unchanged.

**Work passed downstream.** If completions without transfer rise alongside callbacks or duplicate orders, examine what the team is rewarded for. Closing a conversation can be a poor target if someone else has to reopen the case.

For the two drivers beside the petrol station, the decisive evidence could fit on one line per car. Which location did the caller confirm, what destination reached the supplier and when did help arrive on the correct side of the road? Mapfre’s voice figure lets us frame that question. The public evidence still ends before arrival.

## Elsewhere in the series

- [Handing off a digital process to a person at CaixaBank](05_caixabank.md)
- [Observing a turnaround and getting a flight out at Aena](08_aena.md)
- [From a model alert to a field inspection at Naturgy](11_naturgy.md)

[M1]: https://www.mapfre.com/comunicacion/negocio-espana-comunicacion/mapfre-gestiona-mas-del-60-por-ciento-de-las-solicitudes-atendidas-por-su-asistente-de-voz-en-carretera/
[M2]: https://www.mapfre.com/comunicacion/negocio-espana-comunicacion/mapfre-agiliza-asistencia-en-carretera-gracias-nueva-app/
[M3]: https://www.mapfre.es/particulares/contacto/asistencia-carretera/
[M4]: https://www.dgt.es/comunicacion/notas-de-prensa/20251125-dgt-recuerda-la-obligacion-de-disponer-de-la-baliza-v-16-para-senalizar-averias-y-accidentes-en-carretera/
[M5]: https://www.mapfre.com/actualidad/innovacion/inteligencia-artificial-valoracion-vehiculos/
[M6]: https://www.mapfre.com/comunicacion/innovacion-comunicacion/premio-cionet-vocento-verificacion-automatica-inteligencia-artificial/
[M7]: https://www.mapfre.com/comunicacion/corporativo-comunicacion/mapfre-tractable-brasil-ia-peritacion-siniestros-autos/
[M8]: https://www.mapfre.com/media/2026/02/cuentas-anuales-e-informe-gestion-consolidados-2025.pdf#page=428
[M9]: https://www.mapfre.com/comunicacion/corporativo-comunicacion/junta-general-de-accionistas-2026/
[M10]: https://www.mapfre.com/comunicacion/corporativo-comunicacion/presentacion-resultados-9m-2026/
[M11]: https://www.mapfre.com/media/2026/10/presentacion-analistas-9m2026-caratula.pdf#page=31
[M12]: https://www.mapfre.com/comunicacion/innovacion-comunicacion/mapfre-car-servicio-seguros-autos-integrado-android-auto-apple-carplay/
[M13]: https://www.mapfre.com/comunicacion/negocio-espana-comunicacion/el-90-de-las-asistencias-en-carretera-en-verano-son-averias/
[M14]: https://www.mapfre.com/media/Manifiesto-IA-interactivo-ES-movil.pdf#page=4
