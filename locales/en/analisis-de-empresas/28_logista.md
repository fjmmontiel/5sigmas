---
title: "Logista: from the barcode to the delivery route"
description: "How NACEX moves from scanning a parcel to delivery and what first-attempt service measures."
lang: en
seo_title: "Logista: from the barcode to the delivery route"
---

# Logista: from the barcode to the delivery route

**Research draft · cut-off 3 December 2026**

## The problem is completing the delivery

**Our interpretation.** When a customer asks for a package at a different location or time, the delivery network has to fit that change around the rest of the load. At NACEX, Logista's express courier business, digital records made it possible to see what happened to each parcel. Planning adds another question. How should pickups and deliveries be assigned to vehicles and sequenced within their time windows? Spain's courier and parcel market handled **1,335 million shipments in 2025**, up **10%** from 2024, according to the CNMC. This is market context covering different operators and services. [L1] · [L3] · [L4] · [L8]

## Recording parcels and grouping stops

**Company statement.** In 2012, NACEX already described mobile terminals that transmitted data online and delivery confirmations by email and SMS. It introduced Smart Delivery in December 2014. Couriers could read the shipment barcode with a phone camera and make proof of delivery available in real time. NACEX also described recipient profiles with delivery history and a delivery-probability estimate, without specifying the method. Event capture and estimation already appeared as distinct features. [L1]

**Supplier statement.** Scandit describes franchisees verifying parcels on receipt and couriers scanning them again as they loaded the vehicle. The Android integration let couriers read multiple codes at once and highlighted parcels scheduled for a stop. The supplier reported scanning **about twice as fast** as with the previous dedicated handsets. The comparison measures scanning. Its case study gives no measurement window or protocol and does not isolate a change in on-time delivery or distance travelled. [L2]

**Company statement.** In May 2022, Logista introduced Journey as an app for NACEX couriers. It geocodes addresses and automatically groups pickups and deliveries. The courier can call the recipient to arrange another time or location. The announcement mentions machine learning and augmented reality, without specifying the algorithm behind each task or what was based on business rules. The workflow retains a clear point for the courier to agree changes with the customer. [L3]

**Company statement.** In August 2023, NACEX described a route-planning project with two components. Clustering groups customers by location, demand and preferences. Vehicle routing with time windows searches for routes that account for time, distance, traffic, capacity and cost. Paco Ontiveros of NACEX Digital Transformation says density and dispersion mean the approach needs adapting by agency and area. His account describes a project that was carried out. It leaves open how many routes used the system, whether this engine is part of Journey, who accepts or modifies the route and how outcomes compare with earlier planning. In 2026, Logista's sustainability report again describes AI use in routing, inventory and demand forecasting at group level. The same report dates approval of its AI governance policy to 30 September 2025. [L3] · [L4] · [L5]

{{ include_html("snippets/analisis-de-empresas/logista/primera-entrega-nacex.html", anim_shell="on") }}

## Sorting capacity has a different unit

**Company statement.** In October 2025, Logista said Körber had completed the sorter installation at the NACEX hub in Santo Tirso in the Porto area. The machine reads barcodes from five sides and has **32 exits**, with automatic recirculation to resolve sorting issues. Reported capacity was **6,000 items per hour**. The installation establishes physical automation at a specific hub. Rated capacity does not show how many parcels are actually handled per hour and does not measure route-planning performance. [L6]

**Our interpretation.** Better scanning, faster sorting and better routing can solve different problems. A scan identifies a parcel for a stop. A sorter sends it to the relevant exit. Clustering and optimisation seek an allocation and an order of visits. To attribute an improvement to that last step, hub capacity, stop density and delivery options such as home delivery or collection points would need to be comparable. The disclosures cover all three interventions, while their technical integration remains unverified. [L2] · [L3] · [L4] · [L6] · [L9]

## What explains the financial results

**Documented fact.** For the year from October 2025 to September 2026, Logista reported **€13,837 million** in revenue and **€1,840 million** in economic sales. Management defines economic sales as ordinary revenue minus procurement, its measure of gross profit. Adjusted EBIT rose **3.3%** to **€391 million**, while operating profit fell **0.4%** to **€317 million**. The report reconciles the measures, with adjustments including restructuring and amortisation of assets from acquisitions. [L7]

**Company statement.** Iberian transport reported **€762 million** in economic sales, up **4.2%**. That figure covers activities beyond express courier services. Logista reported high-single-digit growth in courier economic sales, primarily attributed to higher shipment volumes in Spain. The group also reported that in fiscal 2026 **8%** of NACEX ecommerce shipments went to NACEX.shop points, another change in delivery mode that may affect routes and missed deliveries. These disclosures do not identify the route planner's recurring or integration costs, or any commercial improvement attributable to its routes. [L5] · [L7] · [L9]

**Company statement.** First-attempt delivery effectiveness for NACEX’s **premium** services was **94% in FY2026**, compared with **89% in FY2025** and a **93%** target. The report describes daily monitoring of the cutoff for freight availability at depots. Upstream punctuality and the mix of delivery points can affect the service metric. The report gives no cohort of routes using the planning engine or comparison group. [L4] · [L9]

## What comparison could establish the value

**Our scenario · next twelve months.** An evaluation could compare similar franchise routes on the same shipment lists and constraints, using the existing planning approach and the version that adds clustering and optimisation. It would record which plans are accepted or changed, minutes and distance per completed delivery, punctuality, failed attempts and courier workload. Comparisons would hold timing, stop density, dispatch location and the mix of home deliveries and collection points constant. A net estimate would include licence, support and planner time. If scanning gets quicker or hub capacity rises while route outcomes barely change, those gains would belong to capture or sorting. [L2] · [L3] · [L4] · [L6] · [L9]

## Elsewhere in the series

- [Using recorded milestones to coordinate operations](08_aena.md)
- [How better records change a field decision](16_cellnex.md)
- [Who provides the service after a request is recorded](13_amadeus.md)

[L1]: https://blog.nacex.es/2014/nacex-agiliza-las-entregas-con-la-app-smart-delivery/ "NACEX, Smart Delivery, 30 December 2014"
[L2]: https://www.scandit.com/resources/case-studies/nacex/ "Scandit, NACEX case study"
[L3]: https://www.logista.com/es/home/media/press-releases/20220510.html "Logista, NACEX Journey, 10 May 2022"
[L4]: https://marketing.eae.es/prensa/EAE%20AI_potencialidades_desafios.pdf#page=26 "Paco Ontiveros of NACEX in EAE Business School, 2023, p. 26"
[L5]: https://www.logista.com/content/dam/documents/logista-corporate/informe-anual-qrs/es/Informe%20de%20Sostenibilidad%20Logista%202026%20VF%202026-05-11.pdf#page=140 "Logista, FY2026 Sustainability Report, innovation"
[L6]: https://www.logista.com/es/home/media/press-releases/20251021.html "Logista, Santo Tirso sorter, 21 October 2025"
[L7]: https://www.logista.com/content/dam/documents/logista-corporate/economic-financial-information/results-presentations/es/2026/1.%20Informe%20de%20Resultados%20FY26%20VF.pdf#page=3 "Logista, FY2026 results, 6 November 2026"
[L8]: https://www.cnmc.es/prensa/informe-anual-postal-20260805 "CNMC, 2025 postal and parcel sector, 5 August 2026"
[L9]: https://www.logista.com/content/dam/documents/logista-corporate/informe-anual-qrs/es/Informe%20de%20Sostenibilidad%20Logista%202026%20VF%202026-05-11.pdf#page=119 "Logista, FY2026 Sustainability Report, first delivery and NACEX.shop"
