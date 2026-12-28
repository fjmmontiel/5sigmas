---
title: "Roche · From digitizing a slide to changing how it is read"
seo_title: "Roche · From digitizing a slide to changing how it is read"
description: "How Roche uses data and AI in pharmaceutical research and digital pathology, with evidence and limits for each process."
lang: en
date: 2026-12-03
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
  - navigation
video_takeaways:
  - "The pathologist validates the report after reviewing the digital image."
  - "Agreement reached 92.00% for digital images and 92.61% for light microscopy."
  - "The 240 slides measure scanner capacity."
---

# Roche · From digitizing a slide to changing how it is read

{{ include_html("snippets/analisis-de-empresas/europa/roche/laboratorio.html", anim_shell="on") }}

**Research cutoff:** December 21, 2026.

**Our interpretation.** A digital slide can reach a specialist at another center. That possibility changes how work is organized even when the specialist performs the entire reading. An assisted-analysis capability may then change the time needed to review the image. These are two investments with different economic baselines. To assess the second, start with a laboratory that already has digital images and measure the cost through to the validated report, including cases requiring additional review. Clearance of an imaging system provides evidence about the reading modality. An algorithm's economic effect needs its own comparison. [FDA, Roche Digital Pathology Dx](https://www.accessdata.fda.gov/cdrh_docs/reviews/K232879.pdf)

Roche also uses computing capacity in pharmaceutical research. There the unit of value can be a validated research decision, including its cost and the work it avoids. An infrastructure announcement tells us about capacity. The investment in PathAI reflects a commercial bet on a set of tools and services. Calculating the return on either route requires utilization, full costs and comparable outcomes. [Roche, AI infrastructure](https://www.roche.com/media/releases/med-cor-2026-03-16) · [Roche, PathAI agreement](https://www.roche.com/media/releases/med-cor-2026-05-07)

## Two businesses with different economic units

In 2025 Roche recorded CHF 61.516 billion in sales. Pharmaceuticals contributed CHF 47.669 billion and Diagnostics CHF 13.847 billion. Core research and development investment was CHF 12.2 billion across the group. Pathology Lab recorded CHF 1.723 billion, or 12.4% of Diagnostics sales. The report attributes its growth mainly to advanced staining, companion diagnostics and primary staining. The category includes activities beyond digital pathology. R&D spending covers group research and development. [Roche, 2025 results](https://www.roche.com/investors/updates/inv-update-2026-01-29) · [Annual report](https://www.roche.com/investors/annualreport25) · [Financial report, Diagnostics](https://assets.roche.com/f/176343/x/fca190f63e/fb25e.pdf#page=30)

<figure>
  <img src="/assets/images/roche/basel.jpg" width="1280" height="945" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Roche towers by the Rhine in Basel">
  <figcaption>Basel, Switzerland. Roche’s corporate towers beside the Rhine illustrate the group headquarters.<br><small><a href="https://commons.wikimedia.org/wiki/File:Roche_Towers_Basel_Switzerland.jpg">HerBauhaus · Wikimedia Commons</a> · 2025 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

In Pharmaceuticals, a decision can prevent resources being spent on a project that fails the next review or allow one that passes to advance sooner. The result depends on the cost of obtaining evidence and the quality of the decision. In Diagnostics, Roche can sell equipment, software and services. A laboratory receives an operating benefit if the combination reduces work, distributes workloads better or uses previously idle capacity. The price paid by the laboratory and the cost of delivering the service determine how that value is shared.

Figures published through September 2026 show the commercial trend. Pathology Lab recorded CHF 1.342 billion in nine months against CHF 1.281 billion a year earlier. Growth was 5% in Swiss francs and 10% at constant exchange rates. Diagnostics recorded CHF 10.281 billion against CHF 10.307 billion, stable in francs after company rounding and up 4% at constant rates. Pathology Lab's share moved from 12.4% to 13.0%. Currency differences matter when interpreting growth. [Roche, sales through September 2026](https://www.roche.com/investors/updates/inv-update-2026-10-22)

{{ include_html("snippets/analisis-de-empresas/europa/roche/segmentos.html", anim_shell="on") }}

The pathology category is growing within a division whose reported franc sales barely changed. Assessing AI's contribution would require the number of laboratories contracting for analysis capabilities, the price paid, implementation cost and sales attributable to other products. Published results allow the commercial category to be tracked. Attribution to a particular capability remains open.

## What happens when teams get their GPU allocations?

Roche announced 2,176 new GPUs and total Blackwell capacity above 3,500 units across on-premise and cloud infrastructure. [Its corporate release of 16 March 2026](https://www.roche.com/media/releases/med-cor-2026-03-16) links the infrastructure to accelerating research and development, but does not report how many hours are used or how many validated outputs it produces. That distinction matters when assessing the cost of reaching a useful scientific decision.

{{ include_html("snippets/analisis-de-empresas/europa/roche/umbral-operativo.html", anim_shell="on") }}

An available GPU is installed capacity. It is not the same as an occupied GPU, a completed experiment or a finding validated by a team. To compare alternatives, assume reference capacity of 3,500 GPUs and assigned workload rising from half to four-fifths and then all of that capacity. The workload bar is a hypothetical allocation. Capacity stays fixed in all three states.

This view separates two decisions. The first is whether to invest in local infrastructure or buy cloud capacity. The second is which jobs receive priority and for how long. At a pharmaceutical company, training, simulation, image analysis and data work can compete. A shorter queue may free time, although the final value depends on the output passing scientific checks and entering a relevant workflow. Roche’s release does not divide capacity among these activities.

A productivity measure would use GPU hours per reproducible experiment or reviewed report, alongside total cost of ownership, electricity use, queue time and failed-job rate. Its denominator should count only deliverables accepted under a stable protocol. Measuring utilisation alone could reward long or redundant jobs. Counting completed experiments alone could hide review, repetition and human oversight.

Idle capacity can be a useful reserve for peaks and confidentiality, but it still carries depreciation and energy costs. Saturated capacity can delay projects and push work to the cloud. Before concluding that cluster expansion improves research, I would compare cost per validated deliverable before and after the change, with the same task mix and review quality. If usage rises but accepted outputs do not, there is no evidence of incremental productivity. Roche’s announcement confirms infrastructure expansion, while utilisation, economics per output and scientific effect remain unpublished.

## Pharmaceutical research · What is worth testing

In 2023 Genentech announced a multi-year collaboration with NVIDIA. Teams were already using their own models and data. The agreement added DGX Cloud and NVIDIA engineering support. Roche described a cycle in which models generate predictions, scientists assess them and subsequent observations return to the team responsible for the model. Genentech retains control of access to its proprietary data. The announcement describes a way for scientific and computing teams to collaborate. [Roche, 2023 collaboration](https://www.roche.com/investors/updates/inv-update-2023-11-21)

In March 2026 Roche announced an expansion of its infrastructure with 2,176 Blackwell GPUs on premises in the United States and Europe. Combined on-premises and cloud capacity exceeded 3,500 GPUs according to the announcement. The company links the investment to research, development and other activities. The count describes equipment available. Actual utilization depends on hours used, tasks performed and time spent maintaining infrastructure. The announcement provides no cost account per validated decision. [Roche, infrastructure expansion](https://www.roche.com/media/releases/med-cor-2026-03-16)

A concrete business decision is how to allocate budget to the next stage of research. The team has proposals, accumulated evidence and a resource limit. A tool can help organize options or prepare information for review. The responsible team retains the decision and needs to understand the quality of the evidence. Economic evaluation should also track proposals that are dropped. Counting only those that advance leaves out the cost of work that did not produce a useful decision.

The appropriate comparator is the process teams would have used with their previous tools. It is useful to record comparable projects entering the decision, staff hours, compute cost, time to independent review and the result of that review. Projects can differ in difficulty and development stage. A comparison that concentrates easy projects in the assisted group can attribute an advantage from selection to the tool.

Cost per validated decision brings resources and quality together. Calendar time adds another dimension. A team can decide sooner while consuming more specialist hours. It can also save compute and retain the same timeline because human review limits the pace. A decision to expand capacity needs to identify which resource constrains the workflow. Roche's public evidence describes infrastructure and collaboration, while return by project cohort remains undetermined.

The cohort should be defined at the point where resources are committed. Counting only projects that later succeed would select on the outcome. A project that is stopped after a sound review may represent a valuable decision, even though it produces no new product. Conversely, an early decision that later needs to be reversed can consume more resources than the initial time saving suggests. The evaluation needs a consistent definition of a validated decision and a record of subsequent changes.

Compute costs should include the resources allocated to preparing and maintaining the models, alongside the cost of running an individual analysis. Shared infrastructure makes allocation important. A lightly used system may have low marginal cost per run while retaining substantial fixed costs. For an investment decision, the team can report both the marginal cost of another decision and the fully allocated cost at observed utilization. Neither figure can be inferred from the number of GPUs alone.

## Pathology · From slide to validated report

Ventana's history began with staining automation. Roche dates the first prototype to 1989. That change affected slide preparation. Subsequent digitization allows a professional to review an image on screen and the laboratory to manage work through software. Each transition changes a different part of the cost and requires a different check. [Roche, Ventana history](https://diagnostics.roche.com/us/en/article-listing/ventana-medical-systems-and-roche-tissue-diagnostics-change-the-pathology-landscape-over-the-last-40-years.html)

In June 2024 the US FDA issued a substantial equivalence decision for Roche Digital Pathology Dx with the VENTANA DP 200 scanner, software and display. A second decision in December added the DP 600. The submission describes 40 trays of six slides, up to 240 in total, against six for the DP 200. The instruments share the image acquisition unit. The principal documented change concerns loading capacity. The submission describes the role of the qualified pathologist in interpretation and the corresponding safeguards. [FDA, K232879](https://www.accessdata.fda.gov/cdrh_docs/reviews/K232879.pdf) · [FDA, K242783](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K242783.pdf)

Loading capacity helps a laboratory plan work, while the volume reaching sign-out depends on other resources. A tray can wait for equipment availability. An image can require a repeat if it does not meet quality criteria. Professional review and validation consume time. If that stage is the bottleneck, increasing scanner capacity can reduce loading interventions without proportionally increasing completed reports. Assessing the change requires observing the complete path.

{{ include_html("snippets/analisis-de-empresas/europa/roche/avisos.html", anim_shell="on") }}

The DP 200 evaluation included 7,562 adjudicated reading pairs with consensus. Observed agreement with the original signed-out diagnosis was 92.00% for digital reading and 92.61% for light microscopy. The digital-minus-microscopy difference was −0.61 percentage points, with a 95% confidence interval from −1.20 to 0.00 points. The analysis was designed to assess non-inferiority and used a prespecified four-point margin. The submission also presents modeled analyses. [FDA, K232879, evaluation and Table 6](https://www.accessdata.fda.gov/cdrh_docs/reviews/K232879.pdf)

The 7,562 pairs are adjudicated readings included in the analysis. They do not represent 7,562 independent patients. The result describes a comparison of modalities within the study design. The observed difference also does not measure improvement from an AI algorithm. For the DP 600, the submission relies on the earlier device and technical assessment of the change. The regulatory decision has a defined scope and leaves open questions about laboratory productivity and the incremental performance of future analysis capabilities. [FDA, K242783, technical comparison](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K242783.pdf)

## PathAI · A bet on the complete workflow

Roche and PathAI began collaborating in 2021 and expanded the relationship in 2024 to developing algorithms for companion diagnostics. On May 7, 2026 Roche announced a definitive agreement to acquire PathAI. Terms included $750 million upfront and up to $300 million more contingent on milestones. The half-year report classified the transaction as a future business combination and expected closing in the third quarter, subject to conditions. In November Roche described a joint offering around the AISight image management system, with integrated contracting, implementation and support. [Roche, agreement](https://www.roche.com/media/releases/med-cor-2026-05-07) · [Half-year report](https://assets.roche.com/f/176343/x/8a0b362d66/hy26e.pdf#page=62) · [Roche Diagnostics, joint offering](https://diagnostics.roche.com/global/en/diagnostics-insights/pathai-roche-digital-pathology.html)

{{ include_html("snippets/analisis-de-empresas/europa/roche/capital-publicado.html", anim_shell="on") }}

The announced price covers the company and its capabilities. The contingent amount is a conditional maximum and may differ from the final payment. The cited documentation provides a reference for capital committed under the announced terms. It assigns no price to each model and cannot establish the return per laboratory. The joint offering makes the commercial proposition visible, while revenue and costs attributable to each component would require more information.

For a laboratory, an integrated platform can reduce the effort of coordinating suppliers, maintaining interfaces and resolving incidents. It also introduces transition, training and service dependency costs. Value depends on how many existing systems are replaced and how much work remains local. A contract can be attractive for its support even when assisted analysis saves little time. An assessment of the complete contract needs to include both sources of value and their costs.

For Roche, commercial value capture depends on adoption and the cost of sustaining the offering. Equipment revenue can follow a different cadence from service revenue. Support includes work that may grow with the number of installations and the variety of local systems. Counting contracted customers describes reach. Counting active installations and use by capability helps assess utilization. Both measures should be accompanied by implementation cost and associated recurring revenue.

The scope of a platform contract matters as much as its headline price. A laboratory may already have storage, identity management and support arrangements. Replacing them can involve migration and parallel operation. A contract that preserves those systems may require ongoing integration work. The business case should identify which costs disappear, which remain and which arise only because of the change. Comparing the annual subscription alone can miss the cost of operating two systems during transition.

A supplier's revenue and a laboratory's saving also belong to different accounts. A fee paid by the laboratory is revenue to the supplier, while implementation and support consume resources on both sides. A contract can be profitable for the supplier without creating a measurable time saving for the customer, or useful to the customer while proving expensive to support. The relevant evidence is a sustainable relationship between price, adoption, service cost and the customer's complete operating outcome.

## An economic test per validated report

Suppose a laboratory already works with digital images and processes 10,000 comparable reports a year. The hypothetical comparison holds case mix and quality criteria constant. The unassisted digital procedure takes 12 minutes of review per report. With assistance, initial time is nine minutes. Twenty percent of reports require another six minutes of review. These are illustrative assumptions with no connection to Roche's published performance, prices or times.

{{ include_html("snippets/analisis-de-empresas/europa/roche/tiempo.html", anim_shell="on") }}

| Item | Digital unassisted | Digital assisted |
|---|---:|---:|
| Annual reports | 10,000 | 10,000 |
| Initial review per report | 12 min | 9 min |
| Additional review | Included in baseline | 20% × 6 min |
| Mean time per report | 12 min | 10.2 min |
| Annual hours | 2,000 | 1,700 |
| Value of hours at CHF 90/h | CHF 180,000 | CHF 153,000 |
| Incremental annual cost | CHF 0 | CHF 36,000 |
| **Total valued cost** | **CHF 180,000** | **CHF 189,000** |

The difference is 1.8 minutes per report. Across 10,000 reports this equals 300 hours a year. At CHF 90 per hour, released capacity is valued at CHF 27,000. License, integration and support are represented by an incremental annual cost of CHF 36,000. The balance is −CHF 9,000. Under these conditions the time reduction alone is insufficient to cover the additional cost.

{{ include_html("snippets/analisis-de-empresas/europa/roche/coste.html", anim_shell="on") }}

## The report volume needed to cover costs

Break-even occurs at approximately 13,334 reports a year if times, hourly value and fixed incremental cost remain constant. Each report releases capacity valued at CHF 2.70. Dividing 36,000 by 2.7 gives 13,333.3 reports and requires rounding to the next whole report. At 10,000 reports, the maximum incremental cost compatible with break-even is CHF 27,000. A usage-based fee would increase costs with volume and change the threshold.

Valuing hours describes available capacity. Cash savings require an actual reduction in spending or a demonstrable avoided cost. If the laboratory retains staff and uses the released time to handle more work, the benefit depends on demand and on other stages being able to accommodate it. If time is fragmented across shifts, reassignment may be difficult. Overtime, backlog and completed volume should be recorded alongside average minutes.

The example assumes additional review for 20% of reports is fully included in assisted time and that both methods achieve comparable quality. Common rescans and incident handling are excluded equally. If assistance changes their frequency, they must be included. Errors and disagreements require independent quality assessment. A reduction in minutes with degraded agreement does not meet the example's condition.

Sensitivity can be seen by changing one assumption at a time. If additional reviews rise to 40%, assisted time becomes 11.4 minutes and released capacity falls to 100 hours, valued at CHF 9,000. The annual balance becomes −CHF 27,000. If the percentage stays at 20% and annual cost falls to CHF 24,000, the valued balance becomes +CHF 3,000. These figures identify the conditions under which a contract could pay for itself.

## How to separate digitization and assistance

A comparison of three situations helps interpret implementation. The first is the previous procedure using a physical slide. The second uses a digital image and usual professional review. The third adds an assisted capability to a comparable digital workflow. The difference between the first two includes changes in distribution, access and storage. The difference between the last two allows the incremental contribution of assistance to be assessed when cases and working conditions remain comparable.

The laboratory should measure time from receipt of an available image to the validated report, alongside total time from slide entry. The distinction shows where waiting accumulates. It should also count repeat images, availability incidents, additional reviews and support work. Agreement requires an appropriate design and independent reference. Decisions about use of a capability belong to authorized leads and the requirements applicable in each setting.

Cases do not always carry the same workload. A comparison can be stratified by specimen type and operational complexity, with criteria established before results are analyzed. Excluded cases and reasons also need recording. If the capability is used only on the simplest cases, average time for assisted cases does not represent the whole laboratory. Cost per report should include work spent selecting cases and resolving exceptions.

An economic assessment can start with parallel observation while the authorized procedure remains in place. Teams can compare time, utilization and additional work using the same definition of a completed report. Valuing released capacity requires observing whether the bottleneck changes and whether output actually rises. Cost measurement should include integration, support, storage and periodic review of the capability. Each component should be allocated to the relevant period and volume.

There is a difference between comparing a technology and evaluating a contract. For the contract, the laboratory needs to add migration, training, integration with existing systems, storage and support. Some expenses occur at the outset and others grow with volume. An annual comparison can spread initial cost over an explicit useful life and also show first-year cash outlay. If the contract contains a minimum usage commitment, cost per report rises when utilization falls below expectations.

The value of sharing images is especially dependent on context. A center with irregular demand could use specialists at another center during peaks. The benefit would appear in backlog and time to validation. Measuring it would require recording coordination cost and access restrictions. A network with little variation in demand may gain less from redistribution, while retaining other operational benefits.

The test should distinguish contracted volume from actual processing. If a laboratory buys capacity for 15,000 reports and processes 10,000, spreading fixed costs over contracted volume artificially lowers observed unit cost. The investment calculation can show both scenarios as forecast and outcome. For a continuation decision, the relevant volume is what real demand can sustain, alongside the cost of increasing or reducing capacity.

The distribution of times also matters. An average can improve while some reports face long waits because of image incidents or the need for another review. Operating cost and service time describe different aspects of the result. Recording both helps establish whether a reduction in working minutes translates into faster delivery or whether the delay remains in another stage.

A practical comparison should distinguish stable workloads from periods of peak demand. If the laboratory's limiting resource changes by shift, the same time saving may have a different effect on completed work. Capacity freed during a quiet period can remain unused, while capacity freed during a peak can reduce a queue. The analysis can report the distribution of workload and compare the change in completed reports with the change in hours. This helps establish whether the estimated value is realizable.

For the contract decision, the laboratory can also test the consequences of lower adoption. At a fixed annual cost, the break-even calculation depends on the number of eligible reports that actually use the capability. Reports outside that scope cannot be counted as generating the time saving. A partial rollout may therefore have different economics from a full rollout even if the average time per assisted report is unchanged. Record the eligible, assisted and completed counts separately.

## Time saved before anyone opens the image

A laboratory scans a slide first thing in the morning. The pathologist assigned to review it works at another site and receives the image as soon as it is available. The physical slide would have waited until the afternoon courier run. If the report goes out earlier, how much of that gain belongs to the algorithm that highlights regions of interest?

[Roche’s UK description](https://diagnostics.roche.com/gb/en/diagnostics-insights/digital-pathology-solution.html) helps separate the steps. A scanner turns the slide into an image. Software manages distribution. Image analysis algorithms can then come into play. In its [2026 Diagnostics Day presentation](https://assets.roche.com/f/176343/x/d7d2be3148/diagnositcs-day-2026.pdf#page=126), Roche placed AISight Dx in image management and flagged the PathAI transaction as pending at the time. A system that removes hours of waiting could justify investment even if the specialist’s reading time barely changes.

Roche reports integrating more than 20 algorithms from 12 new collaborators into its [open environment](https://diagnostics.roche.com/us/en/products/product-category/lab-type/pathology-lab/digital-pathology/open-environment.html). On the same page it notes that several tools are still in development and labels some for research use only. A purchasing team needs to establish how many apply to its sample types and are authorised for the intended uses at its site.

I would split the evaluation into two comparisons. First, measure how long it takes a physical slide or a digital image to reach the specialist’s queue. Then keep the digital workflow fixed and compare matched readings with and without assistance, recording reviews, disagreements and repeat scans. That separates the case for buying another scanner from the case for improving work allocation or licensing an analysis tool.

## What to check through 2028

Our hypothesis is that commercial value from the integrated offering will depend on converting technical capacity into completed work at known cost. In pathology, we would look for active laboratories, validated reports per period, total time and cost per comparable report. We would separate the effect of moving to digital images from that of adding assisted analysis. For Roche, associated service revenue and margin after implementation and support costs would matter.

In research, we would look for cohorts of comparable decisions, full cost and time to independent review. Infrastructure size indicates the possibility of use. Utilization and project outcomes determine how much value it produces. Sustained improvement across several cohorts would strengthen the hypothesis. If the result depends on selecting easier projects or disappears when human work is included, the explanation would weaken.

One plausible alternative is that much of a laboratory's improvement comes from distributing images across centers and coordinating work better. That improvement can justify digitization even with manual reading. Another is that commercial growth reflects advanced staining and companion diagnostics. Pathology Lab sales alone do not separate these routes. Regulatory evidence supports a defined comparison of modalities and financial information shows the scale of the business. Incremental AI profitability still requires utilization outcomes and costs that the sources reviewed do not break down.

{{ include_html("snippets/analisis-de-empresas/europa/roche/comparacion.html", anim_shell="on") }}

[Explore all company analyses](../index.md)
