---
title: "Telefónica: faster network design leaves the activation date open"
description: "Fractal speeds up network project preparation at Vivo. What its figures measure and how to test the effect on cost and activation."
date: 2026-12-03
date_modified: '2026-12-27'
lang: en
seo_title: "Telefónica: faster network design leaves the activation date open"
video_date: 2026-12-21
---

# Telefónica: faster network design leaves the activation date open

{{ include_html("snippets/analisis-de-empresas/telefonica/laboratorio.html", anim_shell="on") }}

**15 · IBEX 35 and artificial intelligence · Evidence cutoff: 21 December 2026**

A Vivo team is preparing to connect a new mobile node in Brazil. It can take fiber along a short route that shares part of its path with another connection or examine a longer route that reduces the risk of a common cut. Before deciding, it needs to know what infrastructure exists, how much spare capacity remains and what construction each option requires. The technical project must reach the budget approver and the team that will check the route in the field.

This is an illustrative case. Telefónica describes Fractal as a network capacity planning tool for Vivo, its Brazilian operator. In a table published in March 2025, technical project creation goes from 60 days to one week. A Vivo manager speaks of projects previously delivered in an average of 60 days and now in less than a week. Both references describe engineering work. The date when the node begins carrying traffic still depends on approval, permits, construction, equipment and testing. [T1][T1], [T2][T2]

**Our interpretation.** The opportunity is to free engineering capacity and select routes that make use of available infrastructure. Earlier design delivery can advance activation when engineering is on the critical path. If civil works or permits dominate the schedule, the advantage may take the form of less preparation work without earlier service. Distinguishing the two outcomes requires dates and costs for each project.

The favorable hypothesis is that Fractal reduces cost per activated node while maintaining the required capacity and route diversity. The test must include rejected designs, field corrections and projects that never enter service. If the tool produces designs faster and increases rework or concentrates routes in a common physical corridor, the benefit can disappear.

## The decision starts with the inventory

Vivo connects access networks to transport, aggregation and core platforms. To expand capacity, engineers must relate locations, demand and existing elements. Telefónica describes work that previously required historical reviews and cross-checking several information sources. Fractal allows technicians to specify requirements and constraints that the system translates into proposed groupings, links between nodes and fiber routes. [T1]

The inventory determines which options appear. A recorded fiber may lack spare capacity or share a duct with the route it is meant to protect. A site may be listed as available and require another check before equipment can be installed. These are examples of conditions worth verifying before approving a design. The publication does not explain how often such discrepancies occur or what specific controls Vivo applies to each project.

<figure>
  <img src="/assets/images/telefonica/distrito.jpg" width="1440" height="775" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Southwest façade of Distrito Telefónica">
  <figcaption>Distrito Telefónica, the group headquarters in Madrid. Fractal concerns Vivo’s network in Brazil.<br><small><a href="https://commons.wikimedia.org/wiki/File:Distrito_Telef%C3%B3nica_%28Madrid%29_22.jpg">Luis García (Zaqarbal) · Wikimedia Commons</a> · 2015-08-03 · <a href="https://creativecommons.org/licenses/by-sa/3.0/es/">CC BY-SA 3.0 ES</a> · Resized and recompressed</small></figcaption>
</figure>

**Our interpretation.** Data quality is part of the system's cost. If the team spends several hours reconciling inventories before each run, rapid generation may shift work to an earlier stage. If the inventory improves and its data are reused, initial effort can be spread across later projects. Assessing the result requires counting work from the original request.

The objective is also rarely just the shortest path. The team may prefer to reuse fiber, reserve capacity for future demand or physically separate protection paths. Construction cost, equipment availability and topology resilience can compete. A proposal is useful when it meets engineering constraints and makes clear which decisions still require validation.

## What Fractal calculates

Telefónica describes a sequence of algorithms. DBSCAN groups sites by geographical density. The Coral Reef algorithm organizes groups and hubs while considering capacity and infrastructure reuse. House of Cats establishes logical adjacencies under hierarchy and topology constraints. Dijkstra searches for routes taking existing and new fiber into account. The publication presents a combination of clustering, optimization heuristics and path finding. [T1]

Each stage answers a different question. Grouping nearby sites helps narrow the alternatives. Selecting hubs determines where traffic will be aggregated. Defining adjacencies establishes which elements need to connect. Path finding turns those relationships into candidate routes over the represented infrastructure. An improvement at one stage can change the options at the next.

The project name could invite an overly broad account of AI. The source identifies specific algorithms and technical inputs. It does not document a generative model drawing routes or issuing construction authorization. Nor does it publish a comparison isolating each algorithm's effect from data cleaning, engineering rules or changes to the workflow. [T1]

What happens between a design and a working connection? We propose that engineers check the constraints, capacity and route in Fractal’s design, and that field crews verify conditions the inventory misses. Public documentation does not list every approval and exception for each deployment.

{{ include_html("snippets/analisis-de-empresas/telefonica/diseno-red.html", anim_shell="on") }}

## What moving from 60 days to one week means

The Telefónica table contains several rows. Technical project creation is listed at 60 days before and one week afterward. Average project preparation appears separately at 10 days and then online. Selection of Metro Ethernet clusters goes from 15 days to hours. External network assessment goes from 60 days to hours. These are different activities, and online and hours have no precise numerical duration. [T2]

| Published activity | Before | After |
|---|---:|---:|
| Technical project creation | 60 days | 1 week |
| Average technical project preparation | 10 days | Online |
| Metro Ethernet cluster selection | 15 days | Hours |
| External network assessment | 60 days | Hours |
| Qualification and solution for new sites | 2 hours | 15 minutes |
| External network and Metro Ethernet project | 1 hour | 10 minutes |

The table also reports a 70–90% efficiency gain in route convergence and 60% quicker budget approval. It does not explain the denominators or calculation methods for these percentages. It gives no project count, observation dates or distribution. Vivo's testimony uses an average of 60 days and less than one week for delivery. Each source's wording should be retained, and the rows should be read separately. [T1][T1], [T2][T2]

A calendar week may include days without engineering activity. The source does not specify whether the original days are calendar or working days or whether the clock includes waiting. An exact percentage reduction in working hours cannot be derived from this comparison. It is also unknown whether the earlier and later projects were equivalent in size, complexity or infrastructure availability.

{{ include_html("snippets/analisis-de-empresas/telefonica/avisos.html", anim_shell="on") }}

For the business, duration and effort need separate treatment. A project may finish sooner because an approval queue was removed while engineering hours remain stable. It may also consume fewer hours and wait for the same external permit. Both improvements can be valuable, with different consequences for team capacity, expenditure and scheduling. The activation date needs its own clock.

## From approved project to a node in service

Suppose the design arrives one week after the request. The budget still needs approval and the municipality must authorize work on a public road. If authorization takes two months, earlier design can help prepare purchasing and coordination, while construction remains dependent on the permit. If authorization already exists and equipment is available, design could become the stage limiting activation.

In both cases, the request date, first design delivery, technical approval, construction start and finish, corrections and activation should be recorded. To measure effective service, the node should be checked for actual traffic and the planned routes for operation as designed. The first delivery may be incomplete and require further versions. Measuring only the first document would favor fast proposals that move work downstream.

{{ include_html("snippets/analisis-de-empresas/telefonica/cobertura.html", anim_shell="on") }}

Brazil's infrastructure situation adds context. Anatel reported 4,741 municipalities with fiber backhaul in the first half of 2026, 85.1% of the national total. Among municipalities served by fiber, 29.3% had only one backhaul provider. The indicator covers infrastructure declared by operators nationwide. A municipality with backhaul may still contain areas without fiber accessible to Vivo's particular route. [T7]

Brazil's Ministry of Communications describes 5G deployment requirements and the necessary transport infrastructure. Fiber availability, local permits and equipment installation constrain execution. The national figure does not identify which routes belong to Vivo, are contracted or can be reused. Comparing Fractal projects therefore calls for separating areas with reusable infrastructure from those requiring new construction. [T8]

## Autonomy in a specific scenario

Telefónica places Fractal within Autonomous Network Journey, its autonomous networks program. In February 2026 it reported ending 2025 with 12 level 4 use cases across Spain, Brazil and Germany. The list includes Vivo's Fractal II for creating customer fiber capacity. The company set a target of an average 3.75 in 2028 and level 4 in 2030 for those markets. These are roadmap targets. [T3]

TM Forum defines autonomy levels for specific network scenarios. Its methodology includes structured evaluation and it offers a service to validate that evaluation. The level describes capabilities in a bounded scenario. The case count does not reveal what proportion of group traffic, projects or interventions operates at that level. Nor does it measure financial savings. [T4]

The 2025 technical publication attributes level 4 to Vivo in transmission network creation and planning. The 2026 note includes Fractal II with a different description of scope. Both names and dates matter. The documentation reviewed does not support automatically applying the 2025 table's timings to every Fractal II project or establish independent validation of those timings. [T1][T1], [T3][T3]

A network can automate project generation while retaining human approval when physical or commercial constraints arise. To assess actual scope, it would help to know how many requests meet input requirements, how many produce a usable proposal and how many need review. Counting only cases that pass through the automatic flow leaves out work on exceptions.

This distinction affects the decision to expand the tool. A high automation rate in a small, repetitive set can justify local investment. Extending it to areas with incomplete inventories requires checking the cost of updating data and review times. A program average can hide differences between scenarios that determine where investment makes sense.

## Testing a network route in the field

Telefónica describes Fractal as a network capacity planning tool for Vivo. Engineers enter requirements and constraints, and it generates proposed groupings and fibre routes. [The project account](https://www.telefonica.com/es/sala-comunicacion/blog/automatizacion-inteligencia-artificial-creacion-capacidad-red-proyecto-fractal-vivo/) reports that technical project creation fell from 60 days to one week. It does not publish the share of designs accepted without field corrections.

{{ include_html("snippets/analisis-de-empresas/telefonica/umbral-operativo.html", anim_shell="on") }}

The team must decide whether a proposal meets capacity, location and route-diversity requirements before authorising budget and construction. Fractal can organise inventory data and speed up a first design, but the physical network includes shared ducts, permits and interference that may be missing from the data. A proposal can arrive quickly and still need a site visit, a route change and another review. The article documents the process design, not that every project passes these checks.

A quality test would start with all delivered projects and record the inventory version, constraints entered, proposal, engineering review and first field-check result. The measure would be designs accepted at first review divided by all designs in the cohort, with rejected and cancelled projects kept visible. The comparator would be a similar group from the prior process, stratified by route length, capacity and share of reusable infrastructure. The team should also count material corrections per hundred designs and separate missing data from an incorrect algorithmic decision.

The chart uses a hypothetical initial acceptance rate of 80% and shows three possible Fractal outcomes. It does not attribute those rates to Vivo. If acceptance is unchanged, the shorter timeline may free engineering capacity without proving better quality. If it rises by five or ten points, the team must check for increased redundancy problems or later repairs. If acceptance falls, planning savings could shift work to field crews. Comparable cohorts and field records linked to each design would change the conclusion. A return calculation would still need review, maintenance, construction and activated-node costs, not just generated plans.

## Other digital processes have other units

In Spain, Smart CapEx FTTH uses design rules and historical costs of deployments in similar areas to estimate resources and prioritize areas. The decision comes before committing investment to a location. A useful comparison would examine estimated and actual costs for equivalent scope, including deviations caused by construction and permits. The publication gives no causal return per project. [T5]

NetCheck, also described by Telefónica, automates IP network checks before and after interventions. Its unit of work is a check associated with a change. A favorable outcome would detect discrepancies in time and reduce review work without increasing subsequent incidents. The time for a check cannot be added to Fractal's design days. [T6]

The 2017 announcement on developing intelligent networks with Juniper and the ANJ program provide background to the automation strategy. Monitoring capabilities, change testing and capacity planning belong to different stages. Establishing their joint contribution would require following specific interventions and knowing which tools participated in each. [T3][T3], [T11][T11]

**A separate commercial business.** In September 2026 Telefónica Tech reported that Bizum had launched a generative assistant on its website and WhatsApp Business. It uses Bizum documentation and an API of bank contacts to direct queries that are the responsibility of financial institutions. The release reports 90% response accuracy and 30% fewer contact requests by email. It does not publish the evaluation sample or the change in total contacts to banks. [T10]

The unit of this service is a customer-support query. The accuracy percentage needs an evaluation criterion, and a fall in emails can coexist with more contacts through other channels. The initiative shows a technology offering from Telefónica Tech to an external customer. Its figures cannot establish Vivo's engineering savings or revenue attributable to Fractal.

## The accounts show the scale of investment

In the third quarter of 2026 Telefónica reported revenue of €8,433m. Residential contributed €4,985m, business €1,996m and wholesale €1,453m. The rounded segment figures sum to €8,434m. B2B represented approximately 24% of quarterly revenue. In the first nine months, group revenue was €24,825m and B2B was €5,950m. [T9]

The results presentation puts CapEx over revenue at 12.0% in 9M26, virtually stable against the same period in 2025. This is a group investment ratio. It includes decisions across numerous businesses and geographies. Its denominator is revenue, so the percentage can change while the cost of a network project remains constant. It gives neither the amount invested in Fractal nor the savings achieved by Vivo. [T9]

{{ include_html("snippets/analisis-de-empresas/telefonica/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/telefonica/planes.html", anim_shell="on") }}

B2B revenue covers diverse business services. Its evolution helps explain the commercial business, with its own sales cycle and costs. It does not identify assistant revenue. Internal design work can affect productivity or investment without appearing as AI revenue. Linking it to the accounts would require knowing how expenditure is treated, which assets are affected and when the effects are recognized.

In a network deployment, fewer engineering hours can free staff for other projects. Payroll expenditure may stay the same. Less new construction can reduce investment if the reused route meets technical conditions. Total investment could still grow because more nodes are activated. Cost per comparable node and the volume delivered help interpret changes in aggregate spending.

A faster schedule has a separate economic effect. Earlier activation can enable earlier revenue if there is demand and the service can be sold. Its value depends on margin generated during the time gained, capacity utilization and operating costs. A project that finishes design sooner but enters service on the same day has no such timing benefit. It may retain an advantage in hours or quality.

## A test from request to traffic

**Proposed design.** I would form cohorts of projects with comparable capacity requirements, density, expected length, initial inventory and permit regimes. I would separate new construction and reuse. Where feasible, I would assign equivalent projects to the usual and assisted workflows. If deployment is regional, I would document initial differences and compare changes over time with similar regions.

I would freeze a copy of the inventory available when the request arrives. I would record design versions and the reason for each correction. Engineering would document acceptance, rejection or exception. Field teams would confirm availability and physical route conditions before execution. The record would distinguish technical approval, budget approval, permits, construction start and finish, testing and service launch.

I would measure time from request to first delivery and to technical approval. I would also measure time to activation and the duration of each phase. I would count designs accepted without rework over all delivered designs, engineering hours per project and corrections per executed project. For service, I would measure activated nodes with verified capacity and route diversity over all requested nodes. Delayed and cancelled projects would remain visible.

Diversity requires checking that routes do not share a physical risk incompatible with the required protection. Two lines in the inventory may occupy the same duct. If rapid design overlooks that dependency, field teams may have to redo the work. The test should record that cost and any subsequent difference in service quality.

## How much saving would remain

I would add engineering and review hours, fiber, civil works, equipment and rework. I would include optimizer costs, integration, computing, maintenance and inventory updates. I would separate shared costs from incremental project costs. Cost per activated node would use nodes actually in service and meeting requirements as the denominator. Cancelled projects' costs would remain in the cohort cost.

**Hypothetical example.** Each of two groups requests 100 comparable nodes. In both, 90 are activated with the required redundancy. The usual workflow costs €900,000 in total. The assisted workflow costs €855,000 before the tool and a further €60,000 in integration and operation allocated to the period. Cost per node rises from €10,000 to approximately €10,167. The gross saving of €45,000 falls below the added costs. These are our assumptions and have no connection to costs published by Telefónica.

{{ include_html("snippets/analisis-de-empresas/telefonica/coste.html", anim_shell="on") }}

If the allocated tool cost fell to €30,000, the assisted total would be €885,000 and cost per node about €9,833. The conclusion depends on equivalent volume, quality and capacity. If some nodes were activated earlier, I would estimate incremental margin during the time gained separately. If construction delayed both groups equally, I would assign no earlier revenue to design.

The favorable hypothesis would lose support if cost per node did not fall, diversity proved worse or corrections consumed the hours freed. An intermediate result is also possible. Design arrives sooner and the team handles more requests, while activation time stays unchanged. That extra capacity can have value if there is a project backlog and additional hiring is avoided.

## When can the network act without approval?

Telefónica’s figures support a claim of portfolio progress, but they should not be blended as if they measured the same date or autonomy level. The company reported 12 Level 4 use cases at the end of 2025 and later described more than 500 AI use cases in production, 15 of them at Level 4. The [autonomous networks overview](https://www.telefonica.com/es/sala-comunicacion/blog/redes-autonomas-inteligencia-artificial-telefonica/) reflects a later state; the [end-2025 Level 4 update](https://www.telefonica.com/es/sala-comunicacion/prensa/telefonica-acelera-transformacion-hacia-redes-autonomas-alcanza-12-casos-nivel-4/) explains that assessment is split across network domains and processes.

For a specific operation, autonomy means something different in planning, testing, deployment and repair. A useful comparison records which decision is automated, what authority the team retains, and how often an action needs intervention or rollback. A case that autonomously repairs a bounded fault does not prove autonomy across the whole network or better experience for every customer. A level label is not enough if service quality falls or risk moves to another layer.

The alternative is automation with human approval for high-impact changes and deterministic rules for repetitive tasks. Scaling should depend on faults avoided, average recovery time, rolled-back changes and customer-perceived quality, separated by domain and market. Telefónica publishes a trajectory and a classification method, but the case counts do not report those outcomes for every use case. Growth in the portfolio shows more operational capability in use; it does not yet support attributing a uniform return to each AI case.

## What to watch in 2027–2028

**Our scenario — engineering limits deployment.** When permits, equipment and fiber are available, faster technical delivery can advance activation. Evidence would be a shorter end-to-end time in equivalent cohorts, with costs and route quality controlled.

**Our scenario — construction and permits dominate.** First delivery can accelerate while activation dates stay stable. The benefit would be concentrated in freed hours and capacity for new projects. The use of those hours and the cost of maintaining the system would need checking.

**Our scenario — review absorbs the improvement.** Incomplete inventories or routes requiring correction can shift work to the field. The decisive indicator would be total cost per accepted, active node. An earlier document has little value if it forces engineering to be repeated.

**Conclusion · our interpretation.** Fractal provides corporate evidence of faster planning tasks at Vivo. Published figures do not establish how much earlier traffic begins or how much money the group saves. The useful next test follows each project from inventory to activation, verifies physical diversity and reconciles costs. It identifies where automation frees capacity and where execution still determines the schedule.

## Also in the collection

- [Cellnex and telecom infrastructure operations](16_cellnex.md)
- [Aena and airport operations](08_aena.md)
- [Indra and decisions about complex systems](20_indra.md)

## Sources

- [T1] Telefónica, technical description of Vivo's Fractal, March 2025.
- [T2] Telefónica, Fractal indicator table.
- [T3] Telefónica, ANJ and level 4 cases, February 2026.
- [T4] TM Forum, evaluation methodology and [autonomous networks program](https://justask.tmforum.org/missions/autonomous-networks).
- [T5] Telefónica, Smart CapEx FTTH.
- [T6] Telefónica, NetCheck.
- [T7] Anatel, PERT 2026, executive summary, p. 2.
- [T8] Brazilian Ministry of Communications, 5G deployment.
- [T9] Telefónica, 3Q26 results, release and [presentation](https://www.telefonica.com/es/wp-content/uploads/sites/4/2026/10/rdos26t3-esp.pdf#page=3).
- [T10] Telefónica Tech, Bizum assistant, September 2026.
- [T11] Telefónica, intelligent network development with Juniper, 2017.

[T1]: https://www.telefonica.com/es/sala-comunicacion/blog/automatizacion-inteligencia-artificial-creacion-capacidad-red-proyecto-fractal-vivo/
[T2]: https://www.telefonica.com/es/wp-content/uploads/sites/4/2025/03/Automating-Network-Capacity-Creation-with-AI-Vivos-Fractal-Project6.jpg
[T3]: https://www.telefonica.com/es/wp-content/uploads/sites/4/2026/02/ndp_telefonica_redes_autonomas.pdf#page=2
[T4]: https://www.tmforum.org/resources/standard/ig1252-autonomous-network-levels-evaluation-methodology-v1-2-0/
[T5]: https://www.telefonica.com/es/sala-comunicacion/blog/como-inteligencia-artificial-revolucionando-planificacion-fibra-red/
[T6]: https://www.telefonica.com/es/sala-comunicacion/blog/netcheck-red-ip-mas-autonoma-segura/
[T7]: https://sistemas.anatel.gov.br/anexar-api/publico/anexos/download/d2b7fb1050cadb8baf5c6a0c4250145c#page=2
[T8]: https://www.gov.br/mcom/pt-br/noticias/noticias_alt/2026/julho/5g-uma-tecnologia-que-nao-so-conecta-pessoas-mas-tudo-o-que-esta-ao-seu-redor-delas/
[T9]: https://www.telefonica.com/es/wp-content/uploads/sites/4/2026/11/resultados-telefonica-3t-2026-nota-de-prensa.pdf#page=4
[T10]: https://www.telefonica.com/es/sala-comunicacion/prensa/telefonica-crea-asistente-virtual-modernizar-atencion-al-cliente-bizum/
[T11]: https://www.telefonica.com/es/sala-comunicacion/prensa/telefonica-comienza-el-desarrollo-de-redes-inteligentes/
