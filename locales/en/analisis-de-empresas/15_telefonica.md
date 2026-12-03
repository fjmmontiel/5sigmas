---
title: "Telefónica: faster network design leaves the activation date open"
description: "What Fractal measures in network design and how to test the effect on activation."
lang: en
seo_title: "Telefónica: faster network design leaves the activation date open"
---

# Telefónica: faster network design leaves the activation date open

_Evidence cut-off · 3 December 2026._

## Why a week of engineering matters

When a new mobile site needs a connection, engineers decide whether they can reuse a fibre segment, how to reach a hub and which routes would remain separate if a fibre were cut. Vivo, Telefónica’s Brazilian operator, describes a change in that work. With Fractal, its team defines requirements and constraints and the system calculates groups of sites, hubs and routes. Telefónica’s table puts **technical project creation** at one week, down from 60 days. The operator is reporting on design work. Its account omits the number of projects, measurement periods and comparison method. Service activation also depends on what happens in the field. [Telefónica, Fractal technical account][T1] · [Fractal KPI table][T2]

{{ include_html("snippets/analisis-de-empresas/telefonica/diseno-red.html", anim_shell="on") }}

## From checking inventories to calculating routes

The opportunity comes from network inventory and engineering. In 2017 Telefónica was already announcing work with Juniper to develop monitoring and correction mechanisms for intelligent networks. It launched *Autonomous Network Journey* in 2021. Fractal addresses a narrower problem: cross-checking inventory and manually reviewing information when creating transport capacity between access sites and the network core. With sites, existing fibre, capacity constraints and demand as inputs, the documented workflow groups sites by density with DBSCAN, decides which hubs to reuse, organises links between sites and finds paths with Dijkstra. It combines clustering, optimisation heuristics and a pathfinding algorithm. That reveals specific decisions without assuming a generative model is designing the network. [Telefónica, 2017 announcement][T3] · [Telefónica, ANJ and 2025 use cases][T4] · [Telefónica, Fractal technical account][T1]

In Spain, Smart CapEx FTTH uses network design rules and historical costs from similar areas to estimate resources and prioritise areas. Telefónica lists it as operating at the end of 2025, but publishes neither completed projects nor a local return comparison. NetCheck, another company-reported workflow, automates checks on routers before and after interventions. Automation of a check does not tell us how much the modelling in the Brazilian design case contributes. [Telefónica, Smart CapEx FTTH case][T5] · [Telefónica, NetCheck][T6] · [Telefónica, ANJ and 2025 use cases][T4]

## Twelve use cases and two autonomy targets

Telefónica reported 12 Level 4 use cases in operation at the end of 2025 across Spain, Brazil and Germany. For those markets it set a path to an average of 3.75 in 2028 and Level 4 in 2030. TM Forum defines and assesses levels by network scenario, such as fault management in a specific domain. Telefónica says Fractal reaches Level 4 in transmission network creation and planning. The public documentation does not include independent validation of Fractal’s time figures. The use-case count also gives no share of traffic or routine changes covered. [Telefónica, ANJ and 2025 use cases][T4] · [TM Forum, IG1252 methodology][T7] · [Telefónica, Q3 2026 results summary][T8]

As a measure of the physical alternative, Anatel reported fibre backhaul in 4,741 Brazilian municipalities in the first half of 2026, 85.1% of the national total. This is infrastructure from all operators. A project that can reuse fibre has different routes available from a location that needs new civil works. Brazil’s communications ministry separately describes mobile rollout obligations, the need to build transport links and local permits. Those investments can improve coverage even if design takes the same amount of time. [Anatel, PERT 2026 executive summary][T9] · [Brazilian communications ministry, 5G rollout][T10]

## Selling an assistant is a different business

In September 2026 Telefónica Tech said Bizum had launched a generative assistant on its website and WhatsApp Business. It answers from Bizum’s documentation and directs customers to their bank when a payment issue belongs there. Telefónica credits the deployment with 90% accuracy and a 30% decline in email requests. The release neither defines the evaluation set nor says whether the total sent on to banks changed. These are claimed outcomes in a customer’s service, which cannot measure AI revenue or savings on Telefónica’s own network. In Q3 2026, Telefónica reported €1,996 million in B2B revenue, around 24% of group revenue. The segment includes services beyond assistants and data. [Telefónica Tech, Bizum case][T11] · [Telefónica, Q3 2026 results release, p. 4][T12]

## The test ends when the site carries traffic

Compare similar projects with the same starting inventory, grouping them by existing fibre versus new construction, density and permitting. Log four separate milestones: design delivery, engineering acceptance, construction and service activation. Design time is the first measure. Redesigns after field surveys, activation dates and actual route diversity show whether gains reach the live service. The economics need engineering hours, fibre and civil-work costs, rework and the cost of maintaining the data and optimiser. That would show when faster design brings forward capacity and when construction still determines the schedule. [Telefónica, Fractal technical account][T1] · [Anatel, PERT 2026 executive summary][T9]

[T1]: https://www.telefonica.com/es/sala-comunicacion/blog/automatizacion-inteligencia-artificial-creacion-capacidad-red-proyecto-fractal-vivo/
[T2]: https://www.telefonica.com/es/wp-content/uploads/sites/4/2025/03/Automating-Network-Capacity-Creation-with-AI-Vivos-Fractal-Project6.jpg
[T3]: https://www.telefonica.com/es/sala-comunicacion/prensa/telefonica-comienza-el-desarrollo-de-redes-inteligentes/
[T4]: https://www.telefonica.com/es/wp-content/uploads/sites/4/2026/02/ndp_telefonica_redes_autonomas.pdf#page=2
[T5]: https://www.telefonica.com/es/sala-comunicacion/blog/como-inteligencia-artificial-revolucionando-planificacion-fibra-red/
[T6]: https://www.telefonica.com/es/sala-comunicacion/blog/netcheck-red-ip-mas-autonoma-segura/
[T7]: https://www.tmforum.org/resources/standard/ig1252-autonomous-network-levels-evaluation-methodology-v1-2-0/
[T8]: https://www.telefonica.com/es/wp-content/uploads/sites/4/2026/10/rdos26t3-esp.pdf#page=3
[T9]: https://sistemas.anatel.gov.br/anexar-api/publico/anexos/download/d2b7fb1050cadb8baf5c6a0c4250145c#page=2
[T10]: https://www.gov.br/mcom/pt-br/noticias/noticias_alt/2026/julho/5g-uma-tecnologia-que-nao-so-conecta-pessoas-mas-tudo-o-que-esta-ao-redor-delas/
[T11]: https://www.telefonica.com/es/sala-comunicacion/prensa/telefonica-crea-asistente-virtual-modernizar-atencion-al-cliente-bizum/
[T12]: https://www.telefonica.com/es/wp-content/uploads/sites/4/2026/11/resultados-telefonica-3t-2026-nota-de-prensa.pdf#page=4
