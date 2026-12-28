---
title: AbbVie · How it uses AI
seo_title: "AbbVie AI use cases in maintenance and assembly checks"
description: Maintenance · Giving teams information before a failure · Manual assembly · Checking a step as the work happens
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "Maintenance records can trigger an early warning."
  - "Operators get an alert when assembly differs from the reference."
  - "False alarms also matter when evaluating the system."
---

# AbbVie · An operator encounters an assembly discrepancy

{{ include_html("snippets/analisis-de-empresas/sp500/abbvie/laboratorio.html", anim_shell="on") }}

## An operator encounters an assembly discrepancy

A worker assembles a device using a visual guide projected onto the table. The system compares progress with a reference and flags a difference. The worker needs to decide whether it is an unfinished step, acceptable variation or an error requiring review. The station may stop while the signal is clarified. This scene is hypothetical. It follows work from alert to accepted unit and identifies who bears the cost of an unnecessary alert.

<figure>
  <img src="/assets/images/abbvie/abbvie.jpg" width="1280" height="960" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Exterior of AbbVie’s North Chicago headquarters">
  <figcaption>AbbVie’s North Chicago headquarters in 2024. Corporate context for the analysis of its operations.<br><small><a href="https://commons.wikimedia.org/wiki/File:AbbVie.jpg">LittleT889 · Wikimedia Commons</a> · 2024-09-21 · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

AbbVie describes a visual assistant for manual assembly and a predictive use of maintenance data. The first operates during assembly work. The second helps teams anticipate machinery needs. Both belong to manufacturing, but outcomes have different units. Assembly concerns final quality and time per unit. Maintenance concerns equipment availability during scheduled operating hours. Business evaluation needs to retain that distinction.

{{ include_html("snippets/analisis-de-empresas/sp500/abbvie/recorrido.html", anim_shell="on") }}

A maintenance signal may change the next shift. A warning about an assembly step needs to arrive before the operator moves on.

Expansion requires comparing complete work under equivalent conditions. An early alert may prevent rework and also interrupt a correct operation. A maintenance recommendation may shift a stop without reducing total downtime. Management needs to know which intervention occurred and what followed. Published figures describe applications and the reach of some data. The economic test here uses its own assumptions and keeps quality requirements as an independent condition.

## Maintenance with earlier information

AbbVie explains that it analyses maintenance logs to give shop-floor teams earlier information about equipment needs. The same publication describes a packaging data layer aggregating availability, downtime and rejection indicators from dozens of machines. That count belongs to the data layer. The company does not publish how many machines receive predictions, what share of alerts is confirmed or how many hours were avoided. [Factory of the Future cases](https://www.abbvie.com/who-we-are/our-stories/five-technologies-transforming-how-we-make-medicines.html)

{{ include_html("snippets/analisis-de-empresas/sp500/abbvie/avisos.html", anim_shell="on") }}

A log may describe planned work or a breakdown. To use it as a prediction reference, the team needs to distinguish episodes and retain relevant dates. Grouping a problem appearing in several records avoids counting multiple hits. A signal can direct an authorised inspection. The technician needs to check equipment state and decide whether work can wait. Follow outcomes to return to service, including waits for staff or parts.

A useful comparison includes scheduled maintenance and threshold alerts already used by the plant. An additional system may detect patterns across signals that a simple rule misses. It may also produce recommendations without enough context. Record alerts issued, reviewed, confirmed and dismissed. Stops without alerts help estimate misses. Precision among reviewed alerts leaves unknown the share of failures not anticipated. Owners should define the window during which a signal counts as useful early warning.

A correct alert can arrive when a spare is unavailable. The team may plan a window, monitor the state or follow the approved stop procedure. The choice depends on consequences and production constraints. If the system brings a signal forward without changing intervention time, benefit may be better planning. Fewer urgent shipments or less coordination time can measure it. Separate those hours from reduced downtime to avoid double counting.

## A second look during assembly

The company describes an assistant mounted above the assembly station that projects a step guide. Its visual models compare progress with reference images and flag differences to workers as they work. The disclosure identifies function and point of use. It does not specify coverage by site or product, detection rates or quality outcomes. The same publication presents a separate robotic cell. Its results cannot be assigned to the visual assistant. [AbbVie, vision and video](https://www.abbvie.com/who-we-are/our-stories/five-technologies-transforming-how-we-make-medicines.html)

A traditional guide can show the sequence and require a manual check. The assistant adds comparison during work. To assess its contribution, keep references and training equivalent across groups. If the new station also receives a better-designed guide, some outcome may come from that improvement. Samples should cover lighting, position and operator experience. The quality team should establish which differences matter for device acceptance.

A visual difference may be a missing piece or an unfavourable camera angle. The operator needs to distinguish the signal and be able to request review when it is ambiguous. Evidence of a correct step should link to the physical unit. Counting frames can produce many apparent hits for one device. An independent sample of finished units can assess errors escaping the control. Units without alerts must be represented to estimate misses.

False rejects also have consequences. A review may release a unit or require rework. Waiting can affect the batch if acceptance occurs in groups. Record unique alerts, confirmations, reviews and final outcomes. Quality criteria take priority over average cost. A serious defect category may require specific review even when infrequent. Compare cost per accepted unit under applicable controls.

## A maintenance warning and an assembly defect call for different responses

AbbVie describes two plant-floor signals leading to different decisions: maintenance records flag equipment needs, while vision compares assembly steps with a reference image. [Its June 2026 corporate article](https://www.abbvie.com/who-we-are/our-stories/five-technologies-transforming-how-we-make-medicines.html) says a person reviews discrepancies. It reports no accuracy or line-level outcomes.

{{ include_html("snippets/analisis-de-empresas/sp500/abbvie/umbral-operativo.html", anim_shell="on") }}

A maintenance alert uses equipment history and may prompt inspection before a failure. A visual discrepancy appears during device assembly and calls for checking a component, orientation or sequence. Neither signal replaces technician judgement. Nor should the applications be combined into one quality rate.

The example compares 100 hypothetical cases in each workflow. For maintenance, 20 signals need inspection. In assembly, 12 discrepancies are confirmed against the reference. If confirmations rise, the team investigates the cause and corrects instructions. If many flags are not confirmed, it adjusts lighting, framing or threshold before expanding. These are not AbbVie observations.

The maintenance measure would be confirmed failures per alert reviewed and time from warning to intervention. Vision would measure assembly errors caught before unit completion and defects found at final quality control. Their denominators are not interchangeable: a machine can receive many alerts and a product several images. Each flow needs an asset or unit identifier.

A useful evaluation would retain input signal or image, human decision, confirmed cause, action and subsequent outcome. Assembly should compare similar lots using the same instruction and final inspection. Maintenance needs a failure window and counterfactual separating prevented breakdowns from premature replacement. Costs include review time, downtime, rejects and rework.

Thresholds change with risk. A discrepancy in a critical component requires stopping and checking, while a harmless variation may be logged without stopping the line. An equipment warning with severe consequences justifies extra inspection. Too many flags can slow the process; missed faults raise quality risk.

The corporate article confirms the functions described, not measured improvement. In the hypothetical scenario, 20 validated maintenance signals would justify reviewing the preventive plan. Twelve confirmed visual discrepancies would justify correcting the assembly step. Those decisions belong to separate workflows and do not prove one combined AI economic gain.

## From signal to accepted intervention

A maintenance programme needs a calendar and condition reference. Equipment with more operating hours may receive more interventions without lower reliability. Record scheduled hours, operating hours and confirmed episodes. Counting stops alone can make lower production look like improvement. Comparison can express hours lost over scheduled hours and also show totals. Product or shift changes can alter exposure. The process owner needs to explain these variations before attributing a difference to the tool.

Useful lead time depends on how long response takes. A signal arriving after maintenance has been booked may add little to the decision. An earlier one can prepare staff and parts if sufficiently reliable. Compare the alert date with the first feasible window and actual intervention. If the recommendation is not executed, a capacity constraint may explain why. Keep that case in tracking to estimate the gap between prediction and action.

An inspection may discover a problem different from the one that triggered the alert. Outcome classification should retain that distinction. A team may find a review useful because it identified another need, without confirming the original prediction. Reports can distinguish matching findings, different findings and reviews with no finding. Additional operational utility deserves its own measure. Mixing it with predictive precision would make comparison difficult across lines with different inspection practices.

An alert accumulates cost even when no stop occurs. A technician may review records, consult another function and close the signal. Many alerts late in a shift can exceed available capacity. Average cost should include those hours and pending cases. A test can compare alerts per technician and time to decision alongside avoided stops. If thresholds change to reduce noise, observe whether unanticipated failures increase.

## How to assess assembly under comparable conditions

The evaluation unit can be a completed device. For each, retain whether it was flagged, how many reviews it received and whether it was accepted. An independent criterion is applied to a sample of unflagged units. This helps estimate misses, although required sample size depends on defect frequency. Rare defects make small samples unstable. Comparison should show counts and uncertainty alongside rates. Combining all products may conceal an issue concentrated in one family.

Guidance can change how workers organise their tasks. An initial improvement may come from clearer instruction. The comparison group needs equivalent training and guidance. To separate learning from the tool, record prior experience and time since introduction. A newly trained shift may need extra support. Comparing only the most experienced shift would understate expansion cost. Effects can evolve as workers gain experience and new exceptions appear.

Camera position and station conditions are part of the system. If lighting changes, an image may appear different even when assembly is correct. Quality should validate operating conditions and define what happens when the image is unreliable. Test results need the reference version and configuration. A product update may require another review. Maintaining these conditions has a recurring cost that belongs in a comparison of assisted and conventional stations.

An error found late may require reviewing an entire batch. Earlier detection can reduce that work, but avoided cost depends on affected units and required correction. Separate a step error, errors propagated across units and documentation issues. If an alert avoids a batch-wide review, its value is not calculated by multiplying each frame by batch cost. Count the episode once. Traceability can establish which units shared the cause.

Work experience matters too. Frequent unhelpful signals may interrupt a task and increase attention burden. Measure review time and dismissed-alert frequency. Operators can contribute observations about ambiguous situations. Their knowledge helps identify references needing clarification. Collect observations under agreed controls without inferring individual performance from station signals. Expansion needs to consider stable work and quality as well as speed.

## When two stations show different instructions

The afternoon shift starts with a new assembly guide. One station displays the update while another still projects the previous version. Differences in discrepancies between operators may stem from the version each saw.

To reconstruct the episode I would record the guide actually displayed, its effective date and the units passing through each station. Central confirmation of distribution leaves open the possibility that a terminal retained an earlier copy.

The [process validation guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/process-validation-general-principles-and-practices), material on [change management](https://www.fda.gov/media/179081/download#page=56) and [FDA production control questions](https://www.fda.gov/drugs/guidances-drugs/questions-and-answers-current-good-manufacturing-practice-regulations-production-and-process) provide references for designing the review. The [postapproval inspection programme](https://www.fda.gov/media/164791/download#page=24) illustrates interest in implemented changes. These are general pharmaceutical manufacturing references. Specific treatment depends on the product and process.

In a hypothetical example twenty units per hour pass through the outdated station. Discovering the difference after three hours leaves sixty records to review. This measures exposure to the earlier instruction. Determining how many units have a defect requires examining them.

{{ include_html("snippets/analisis-de-empresas/sp500/abbvie/decision.html", anim_shell="on") }}

## What is missing from a complete account

AbbVie presents several technologies within Factory of the Future. A programme may include automation, data and organisational changes. Separating contributions requires dates and affected stations for each change. Public information does not provide a causal comparison by tool. Results from a robotic cell do not transfer to the visual assistant. An internal evaluation could use staged introduction and compare similar stations. Concurrent training and product changes should also be recorded.

{{ include_html("snippets/analisis-de-empresas/sp500/abbvie/escala.html", anim_shell="on") }}

Development spending is shared when stations use common components. The marginal cost of another station may be lower than building the whole platform. A new station may still require its own images and validation. Separate common, specific and recurring maintenance costs. Per-unit comparison depends on processed volume. Fixed costs weigh more when volume falls. Economic sensitivity should show how the balance changes across volumes within planned capacity.

In the example, assumed cost of a missed defect represents later work and expected loss. It does not replace a quality risk assessment. If a defect category is unacceptable, a route allowing it through cannot be approved even if cheap. For categories open to economic comparison, estimate cost from review and disposal histories. Document assumptions. The central proposal detects more defects than baseline, but false rejects and extra operation absorb the benefit.

A falsification test can retain usual review at comparable stations and observe the assistant in parallel. Later, with authorisation, limited use can be evaluated through independent follow-up. The first phase estimates detection differences and potential workload. The second observes actual work responses and time consumed. The phases produce different evidence. Improvement on historical images may disappear when station conditions change. Continuation criteria should be established before examining results.

## Interpreting the scope of Factory of the Future

The 2025 sustainability report places transformation within a broader industrial programme. The June 2026 publication offers specific examples. The documents have different dates and scopes. A programme description does not establish that each case is deployed at every plant. Identify covered sites, dates and processes before using a figure as a denominator. Expansion may vary by product and equipment. A favourable local case needs a transfer test before budgeting the whole network.

In financial tracking, sales growth may come from volume, prices or mix. Better quality may reduce manufacturing expense without appearing as incremental revenue. Fixed plant costs are allocated across accepted units. If conforming volume increases while fixed expense stays stable, unit cost may fall. Attribution requires separating utilisation and mix changes. Link the operating account to financial lines without treating every margin change as a technology effect.

Clinical information published by the company belongs to specific development programmes and product authorisations. Research status cannot be inferred from a manufacturing technology. Describing an authorised use requires checking jurisdiction, date and current label. A conforming device may be part of a product authorised under specific conditions. Device inspection does not expand those conditions. The factory business assessment can remain focused on cost, quality and availability without inferring therapeutic results.

An owner can request costs per thousand accepted units and hours per equipment-month. Both series should retain exposure and coverage changes. For maintenance, alert-to-decision time also matters. For assembly, track reviewed exceptions and missed defects. When a family expands, identify the start and compare equivalent prior periods. Metrics allow investment to be adjusted as mix changes. The conclusion should retain uncertainty when samples are small or conditions have varied.

## Group accounts and clinical boundaries

AbbVie recorded worldwide net revenue of &#36;17,404 million in Q3 2026, versus &#36;15,776 million in the same quarter of 2025. Reported growth was 10.3%. The immunology portfolio contributed &#36;9,165 million in the quarter. These figures establish commercial scale across products with different markets. They do not isolate maintenance or inspection effects. The 2025 filing describes a single operating segment for group evaluation. [Q3 results](https://investors.abbvie.com/news-releases/news-release-details/abbvie-reports-third-quarter-2026-financial-results) · [FY2025 10-K](https://investors.abbvie.com/static-files/c3b8b9e2-9d03-4d72-ad4b-2ae4ac0dedfc#page=37)

{{ include_html("snippets/analisis-de-empresas/sp500/abbvie/capital-publicado.html", anim_shell="on") }}

Sales of an authorised product depend on factors including demand, price and availability. The 2026 FDA Skyrizi label specifies indications and populations, including moderately to severely active Crohn’s disease in adults. The authorisation concerns those conditions in the United States. The manufacturing cases do not identify a new clinical indication or establish patient outcomes. They also do not establish that the visual assistant manufactures that particular product. Operational comparison should preserve that distinction. [FDA Skyrizi label](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/761105s053lbl.pdf#page=3)

Maintenance cost may include staff, spares, downtime and alert review. Fewer unexpected stops may coincide with more planned maintenance. The account should include both and distinguish hours with planned production. Assembly costs include inspection, correction, disposal and maintenance of cameras and references. Shared costs need a transparent allocation rule. A local yield improvement can release capacity without immediately changing the plant’s fixed expenditure.

## An economic test per thousand units

Suppose each route handles 1,000 units. The baseline misses 25 defects with an assumed downstream cost of €300 each. It has 50 false rejects at €20 and €4,000 of review cost. The proposed route costs €6,500 in operation and review, has 90 false rejects at €20 and, in the central scenario, 15 missed defects. These figures are invented to illustrate manufacturing and review costs. Quality limits apply before any economic comparison.

{{ include_html("snippets/analisis-de-empresas/sp500/abbvie/coste.html", anim_shell="on") }}

Baseline cost is 25 × 300 + 50 × 20 + 4,000 = €12,500. Proposal cost is 15 × 300 + 90 × 20 + 6,500 = €12,800. Better detection is insufficient to offset additional cost. With ten misses, cost is €11,300 and saving €1,200. With twenty, cost is €14,300 and loss €1,800. Mathematical break-even occurs at 14 missed defects.

The test does not estimate AbbVie’s performance or define an acceptable defect level. A quality limit may invalidate every simulated option. Falsification needs comparable units by product, shift and station. Independent review should confirm missed defects and false rejects. Record worker time, stops and rework through final acceptance. If the proposed route fails quality or savings disappear with full costs, expansion is not justified under those assumptions.

## A pilot needs a stable quality reference

Acceptance criteria should be agreed with quality before comparing routes. A reference may have legitimate exceptions by device variant. If the system does not know the variant, a correct difference may trigger an alert. Sample review needs to cover those variants and document reasons for acceptance. A later reference change alters comparison. Retain the version used for each unit and repeat evaluation when the relevant definition changes. This makes it possible to investigate a deviation without confusing criterion changes with performance changes.

The test can produce a results table by station. Each row would include processed units, unique alerts, confirmations, false rejects and defects found later. Add review and downtime. Independent sample review can estimate missed defects. The rate needs a denominator of observed units and a time window. Where a station has few events, show counts and uncertainty. A global figure may guide questions, while expansion decisions need checks of higher-risk segments.

False-reject cost requires knowing what happened afterwards. Some units can be reviewed and returned to flow. Others may need a formal decision before continuing. The example’s €20 cost summarises those differences in an assumed amount. A real plant would measure frequency and cost by category. If review shares staff with other stations, an alert may affect their queues. Total time should reflect that effect where material without counting the same resource twice.

The assumed €300 per missed defect can vary with detection timing. Before release, cost may be limited to review and rework. A later finding may require reviewing other units and documenting an investigation. The example groups economic consequences suitable for comparing routes. Risk assessment must first determine which defects need independent limits. A quality breach cannot become acceptable because of expected cost. The economic calculation operates within authorised conditions.

## What to observe in maintenance before expanding

Maintenance comparison can start with equipment of the same family and similar load. One group retains scheduled checks and existing thresholds. Another adds recommendations under approved controls. Record differences in age and spare changes. Follow-up should be long enough to observe infrequent episodes. If a site prioritises troublesome machines, a simple before-and-after comparison can confuse usual recovery with system effects. Prior trends and comparable groups help interpret the difference.

An alert may suggest review and the team may defer it for a legitimate constraint. The record needs the reason. Classifying every unexecuted recommendation as a model error distorts evaluation. Conversely, treating every accepted recommendation as correct can hide unnecessary reviews. The owner can review a sample of episodes and classify outcome, timing and cost. Cases without sufficient confirmation should remain uncertain. That category helps identify evidence missing for a firm conclusion.

Equipment availability depends on other resources. An early alert has little effect on downtime if a spare takes just as long to arrive. It may help if the part can be ordered earlier. Separate diagnosis time, waiting for parts and actual work. Improvement in one stage may be absorbed by another. Valuation should identify whether production time was recovered or the stop merely became more predictable. Both can matter to planners, with different costs and benefits.

Cost allocation can differ between installing a tool and continuing to use it. A new installation includes integration, validation and training. A continuation decision identifies avoidable expenditure and commitments that remain. Past investment alone does not determine the value of continuing. A multi-year assessment may include camera replacement and defect vocabulary maintenance. Document horizon and expected volume, as both change cost per accepted unit.

An expansion decision can reserve a group of stations for later evaluation. Follow-up should identify exceptions and reasons for any suspension. If a product or line changes, the team needs to review reference validity. Periodic comparison can detect accumulating false alerts or falling coverage. The owner retains an approved manual review route during investigation. Record its cost because it may become a recurring part of service.

Results should reach the teams making quality and maintenance decisions. A station-level table with denominators helps locate differences without ranking workers. Owners can review alerts producing no action and defects found outside the system. If workload varies by shift, staffing needs adjustment. The economic test offers a review threshold. The final decision also requires stable quality outcomes and a clear exception procedure.

## Designing digital factories around quality control

AbbVie is expanding manufacturing capacity with infrastructure intended to integrate data and automation. Its [Illinois manufacturing fact sheet](https://www.abbvie.com/content/dam/corporate/abbvie-com2/pdfs/manufacture/abbvie-illinois-impact-fact-sheet.pdf#page=1) describes new facilities that will incorporate AI to support medicine production, while the [Durham manufacturing project](https://www.abbvie.com/abbvie-north-carolina-manufacturing.html) also plans advanced laboratory and manufacturing technologies. These are investments in design and future capacity, not measured quality or output results.

The company distinguishes these plant decisions from AI in R&D. Its [AI and data convergence page](https://www.abbvie.com/science/areas-of-innovation/ai-and-data-convergence.html) describes molecular design and automated review of trial data and regulatory submissions, its [science and innovation overview](https://www.abbvie.com/science.html) mentions robotics and tools that support manufacturing. The mechanism is to bring process data together so teams can spot patterns before changing equipment or flow.

In pharmaceutical production, a predictive signal does not release a batch. FDA guidance on [electronic records and signatures](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/part-11-electronic-records-electronic-signatures-scope-and-application) sets expectations for systems and auditability, while its [CGMP data-integrity guidance](https://www.fda.gov/media/119267/download#page=8) calls for complete, consistent and attributable records. Those controls constrain automation and require quality review to remain intact.

The alternative to connected systems is fragmented data and manual reconciliation, which can delay trend detection. Integration could make rejects, downtime and recipe changes more visible, but also raises the cost of validation, permissions and traceability. AbbVie does not publish a quantified defect reduction or yield increase attributable to AI on these pages. The decision should be evaluated through process consistency, confirmed deviations and investigation time, not the number of connected systems.

## Governance and signals through 2028

Visual references need an owner, version and conditions of use. A product update may require new tests before the guide changes. Quality retains authority over acceptance and exceptions. The system should allow ambiguous signals to be reviewed and decisions recorded. Worker activity data needs a defined purpose and limited access. A quality comparison should avoid turning a station alert into an unsupported individual assessment.

{{ include_html("snippets/analisis-de-empresas/sp500/abbvie/resultado.html", anim_shell="on") }}

Maintenance evaluation should follow downtime per comparable asset and the share of confirmed alerts. Assembly needs missed defects and false rejects per unit, alongside review time. Teams can compare outcomes across equivalent shifts and review mix changes. The company describes applications and objectives. Informed expansion requires period data with defined coverage. Through 2028, decisions can remain limited to families where quality, availability and cost meet established criteria.

## Sources and scope

[AbbVie, five manufacturing technologies, June 2026](https://www.abbvie.com/who-we-are/our-stories/five-technologies-transforming-how-we-make-medicines.html)

[AbbVie, FY2025 10-K, pp. 37 and 99](https://investors.abbvie.com/static-files/c3b8b9e2-9d03-4d72-ad4b-2ae4ac0dedfc#page=37)

[AbbVie, 2025 ESG report, p. 25](https://www.abbvie.com/content/dam/abbvie-com2/pdfs/abbvie-esg-action-report.pdf#page=25)

[AbbVie, Q3 2026 results](https://investors.abbvie.com/news-releases/news-release-details/abbvie-reports-third-quarter-2026-financial-results)

[FDA, Skyrizi 2026 label, section 1](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/761105s053lbl.pdf#page=3)

**Research cutoff** 21 December 2026. Scenes and simulations are hypothetical.

[Explore all company analyses](../index.md)
