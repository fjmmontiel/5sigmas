---
title: Caterpillar · How it uses AI
seo_title: "Caterpillar AI use cases in factory planning and operating data"
description: Validate operating data for reuse · Prepare factory forecasts and schedules
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "A shared platform collects and checks operating data."
  - "Caterpillar and NVIDIA are working on production forecasting and scheduling."
  - "Compare plants with similar workloads."
---

# Caterpillar · A record needs validation before reuse

{{ include_html("snippets/analisis-de-empresas/sp500/caterpillar/laboratorio.html", anim_shell="on") }}

## A record needs validation before reuse

A team receives machine data arriving through different systems. Before using it for a recommendation or plan, it needs to check that records identify the equipment and describe the correct period. A model can flag doubtful records. Correcting them requires a reliable source. This hypothetical scene makes the cost of detecting errors and repairing them later visible. The useful unit is a record validated for a defined downstream use.

<figure>
  <img src="/assets/images/caterpillar/caterpillar.jpg" width="1280" height="960" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Former Caterpillar headquarters in Peoria">
  <figcaption>Former Caterpillar headquarters in Peoria, Illinois, in August 2009.<br><small><a href="https://commons.wikimedia.org/wiki/File:Caterpillarhq.JPG">User: (WT-shared) Ethajek at wts wikivoyage · Wikimedia Commons</a> · 2009-08-29 · <a href="https://commons.wikimedia.org/wiki/Template:PD-author">Public domain</a> · Resized and recompressed</small></figcaption>
</figure>

Caterpillar describes Helios as a shared data platform and reports using models and validation services to improve accuracy. It also describes work with NVIDIA on manufacturing forecasting and scheduling. These are different decisions. The first determines whether a record can be reused. The second turns a forecast into a plan subject to plant constraints. Outcomes need measures specific to each workflow. Public disclosures provide a direction and architecture, while plant-level performance remains open.

{{ include_html("snippets/analisis-de-empresas/sp500/caterpillar/recorrido.html", anim_shell="on") }}

If the same machine appears twice in inventory, a forecast can count two service needs. Checking equipment identity is part of planning.

The business decision is whether to expand validation when full cost per useful record falls and significant errors remain controlled. For scheduling, the test should follow plan fulfilment alongside forecast error. Better data can benefit several uses. Attribution requires identifying which records were reused and which decisions changed. [Helios](https://www.caterpillar.com/en/news/caterpillarNews/2025/digital-data-journey.html) · [NVIDIA collaboration](https://www.caterpillar.com/en/news/corporate-press-releases/h/cat-nvidia-collab.html)

## Helios organises data for reuse

In November 2025 Caterpillar described a move from isolated applications to modular cloud architecture. Helios integrates data from millions of products, dealers and customers. The company describes machine-learning models and validation services to improve accuracy. The product count expresses data reach. It does not identify how many records were corrected automatically. The source summarises an MIT CISR case study and describes data as a product with lifecycle responsibilities. [Caterpillar, Helios](https://www.caterpillar.com/en/news/caterpillarNews/2025/digital-data-journey.html)

{{ include_html("snippets/analisis-de-empresas/sp500/caterpillar/avisos.html", anim_shell="on") }}

A record may contain a valid identifier and an incorrect date. A check for invalid formats can pass it even when it is unsuitable for forecasting. Evaluation needs to test usefulness for the data consumer. An owner can define integrity rules, compare samples with original sources and record exceptions requiring review. Different consumers may need different levels of freshness and completeness.

Correction has its own costs. A flag may be resolved by checking a source datum or requesting information from a dealer. An incorrect automatic correction may propagate to other services. The owner needs provenance, version history and a way to reverse changes. The source describes Caterpillar’s focus on quality and reuse, without publishing error rates by record type. A validation result should distinguish a confirmed error from a record that could not be checked.

## A recommendation starts with the right machine identity

Caterpillar describes Helios as a platform linking product, dealer and customer data to enable services and predictive maintenance. Its [digital data journey](https://www.caterpillar.com/en/news/caterpillarNews/2025/digital-data-journey.html) also explains data validation and a generative maintenance-recommendation engine launched in 2024. The company reports no count of corrected records or alerts that led to useful maintenance. A recommendation first depends on serial, dealer and customer matching the right asset.

{{ include_html("snippets/analisis-de-empresas/sp500/caterpillar/umbral-operativo.html", anim_shell="on") }}

A machine signal is not enough if its service history belongs to another unit. Helios must associate the serial identifier with a dealer record, maintenance date and responsible customer. The system validates format, currency and provenance. When a link is missing, the data remain pending and are not reused to recommend an intervention. A technician or data steward checks the source and corrects the relationship. Only then can it reach the recommendation engine, where a person assesses whether an alert merits a visit.

The chart is hypothetical and counts correctly linked records against pending records within 100 reviewed cases. It does not reuse the article’s cost-per-correction example. With a valid source, most records can support a recommendation while a small number are corrected. An inconsistent date requires checking dealer history before an alert is generated. If the customer link is missing, leave the case inactive and request identification. These are not Helios rates; they make visible the control that precedes a maintenance decision.

To evaluate the real system, Caterpillar needs records received, confirmed matches, exceptions, corrections, alerts issued, alerts verified and work orders completed. Periods, units and acceptance rules should be reported. Millions of records show scale, not matching quality. A recommendation sent does not prove that the dealer accepted it, the machine needed service or a breakdown was avoided. Cost includes cleaning, integration, review and visits that turn out unnecessary.

A recommendation should be blocked when a series conflicts or identity is ambiguous. If the link is confirmed, the technician checks the signal against inspection and schedule. Otherwise, the record stays quarantined for correction. Evidence that could change the thesis is a series connecting validated matches, confirmed alerts, completed maintenance and later outcomes against the previous process. Helios can enable a route; operational impact depends on that full chain.

## Missing hours at shift change

A machine stops reporting at ten and reconnects at noon. The site log records work during those two hours. Filling the gap with zeroes would turn a communications interruption into a production stoppage.

[VisionLink Productivity](https://www.cat.com/en_US/products/new/technology/visionlink/visionlink/132084.html) and [fleet management](https://www.cat.com/en_US/products/new/technology/visionlink/visionlink/132082.html) documentation help distinguish machine activity from asset tracking. The [metric descriptions](https://vlproductivity.cat.com/) include cycle counts and operating hours. To validate a shift I would retain the time zone, last meter reading and arrival time of each message.

During an eight-hour shift 120 cycles appear in six observed hours. Dividing by eight yields fifteen cycles per hour. The observed rate is twenty. Projecting it over the two remaining hours assumes work continued at the same pace. A cumulative reading after reconnection would allow a check.

If data arrives late, I would retain both the initial forecast and its revision. This separates the effect of recovering readings from the effect of changing the model.

{{ include_html("snippets/analisis-de-empresas/sp500/caterpillar/decision.html", anim_shell="on") }}

## From forecast to plant schedule

In January 2026 Caterpillar announced an expanded NVIDIA collaboration. The company said its manufacturing digital platform uses accelerated infrastructure and AI libraries to automate and accelerate processes including forecasting and scheduling. It also described factory digital twins under development. The source does not list deployed plants or fulfilment results by plant. [Caterpillar and NVIDIA](https://www.caterpillar.com/en/news/corporate-press-releases/h/cat-nvidia-collab.html)

A forecast estimates future demand or load over a defined horizon. A schedule assigns work to available resources and must respect constraints. A small forecast error may matter greatly when it affects a scarce component. A feasible schedule may still need adjustment after equipment failure or an order change. Evaluating both requires recording conditions known when each decision was made. Comparing a plan with hindsight can unfairly favour information unavailable at the time.

Digital twins can help simulate layout changes before construction. Simulation depends on assumptions about times, resources and flows. Results need checking against plant observations. The announcement describes a capability under development, without publishing realised savings per installation. Expansion valuation should separate design experiments from recurring scheduling decisions. Their time horizons and cost structures differ substantially.

## Evidence of use and its limits

Caterpillar had developed advanced systems for decades. Its 2024 account describes machine learning in condition monitoring and a generative workflow preparing recommendation reports for adviser review. That case provides context for the value of reliable data. It does not demonstrate performance of the manufacturing programme announced in 2026. [Caterpillar, AI history](https://www.caterpillar.com/en/news/caterpillarNews/2024/future-of-ai-at-caterpillar.html) The users and decisions differ from those in the factory planning workflow.

The Helios publication describes an architecture and governance change. The NVIDIA announcement explains technology and intended use. Both sources come from the company and lack a public plant-by-plant comparison with equivalent controls. The metrics proposed here are evaluation criteria. An observed result at one site would need volume, period and product-mix data. A change in the composition of work can alter the average even with unchanged performance.

Data monitoring can measure confirmed errors per thousand eligible records. The alert rate has a different denominator and can rise when detection improves. Sampling unflagged records helps estimate misses. Errors corrected before reuse and those discovered later have different costs. Classification should retain source and affected use. A record with several errors needs a consistent counting rule.

## What the accounts show

Caterpillar reported &#36;67.6 billion in sales and revenues in 2025 versus &#36;64.8 billion in 2024, rounded. It operates construction, resource and energy and transportation businesses, alongside financial services. The consolidated account includes activities with different cycles. Sales growth does not measure Helios effects or plant schedule fulfilment. [FY2025 results](https://www.caterpillar.com/content/dam/caterpillarDotCom/releases/4q25/4q25-caterpillar-inc-financial-results.pdf)

In Q3 2026 sales and revenues were &#36;20,682 million versus &#36;17,638 million in Q3 2025, up 17%. The quarter updates the scale of the business. The figure does not separate validation costs or scheduling savings. Estimating them requires operational records and cost comparison under equivalent workloads. [Q3 results](https://investors.caterpillar.com/financials/quarterly-results/)

{{ include_html("snippets/analisis-de-empresas/sp500/caterpillar/capital-publicado.html", anim_shell="on") }}

A plant account can distinguish integration investment, model operation, exception review and late-error costs. A reuse benefit may be shared across several consumers. Allocation should avoid counting the same saving for each use. If improvement releases hours without reducing spending, the outcome should be presented as available capacity. Using that capacity requires a subsequent decision. A cash forecast needs evidence of expenditure avoided.

## An economic test per validated record

Suppose there are 10,000 comparable records monthly. The usual route reviews each for one minute at &#36;60 per hour and corrects 500 errors at &#36;12 each. The proposal requires 0.4 minutes of initial review per record, &#36;5,000 in operation and &#36;12 per subsequent correction. These are hypothetical assumptions, unrelated to Caterpillar’s actual costs. Both routes must meet the same quality criterion. Corrections are additional to the initial review work.

{{ include_html("snippets/analisis-de-empresas/sp500/caterpillar/coste.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/sp500/caterpillar/escala.html", anim_shell="on") }}

Baseline cost is 10,000 × 1/60 × 60 + 500 × 12 = &#36;16,000. Proposal cost is 10,000 × 0.4/60 × 60 + 5,000 + 12n = 9,000 + 12n. With 400, 600 or 800 corrections it costs &#36;13,800, &#36;16,200 or &#36;18,600. Savings are &#36;2,200, −&#36;200 or −&#36;2,600. Break-even occurs at about 583.33 corrections. With integer counts, 583 corrections still leave a small saving.

The test can assign comparable batches to both routes. An independent sample checks missed errors and incorrect corrections. Records should be followed through subsequent use to detect late failures. If cost falls at the price of more significant errors, the proposal fails the criterion. The economic hypothesis fails when corrections and operation consume the initial saving. Record unknown outcomes alongside confirmed ones.

## Measure forecasts and fulfilment separately

For a product family, the team can record the issued forecast, observed demand and horizon. Absolute error shows distance between forecast and outcome. A volume-weighted aggregate can hide small families with operational impact. Analysis needs results by family and plant alongside the aggregate. Revised forecasts should retain their dates to avoid comparing later information with earlier decisions. Where demand is zero, percentage errors need an explicit treatment.

Plan fulfilment can be measured as units completed on time divided by units scheduled under a fixed plan version. When the schedule changes, retain the reason and time. A high rate against the latest plan can hide frequent revisions. The team can observe fulfilment of the original and revised plans, alongside priority changes and external constraints. A fair comparison groups plants with similar load and product mix.

Record validation can have several outcomes. A record may be confirmed correct, corrected with evidence or left pending for lack of a source. Classifying all three states exposes remaining work. If pending records disappear from the measure, one route can look faster while accumulating exceptions. The owner can show pending volume alongside corrections and resolution time. A record should retain its original source and the reason for any change.

Alert quality can be studied in two directions. Among flagged records, the question is how many contain a confirmed problem. Among records with real problems in a reviewed sample, the question is how many were detected. The rates have different denominators. A tool can increase detection while generating more false-alarm review. The economic decision needs to value both consequences. Sampling only alerts cannot establish the missed-error rate.

Update frequency matters for data that changes in the field. A correct record yesterday may be stale today. Measuring currency calls for event time and availability time. A delay may come from transmission or integration. If a forecast uses delayed data, error may have causes separate from the demand model. An owner can compare source freshness with the requirements of each consuming process.

A shared correction can affect several services. The owner needs to identify consumers and communicate definition changes. If a unit of measure changes, downstream calculations may need updating. Maintaining data contracts is part of platform cost. Reuse can reduce duplicate work where definitions are compatible. An account should also record coordination costs between owners. The same benefit should be counted once even when several applications use the corrected record.

In the 10,000-record test, subsequent corrections are events with a uniform incremental cost. If a record generates several corrections, the team needs to distinguish events from affected records. Break-even depends on that convention. At 583 events proposal cost is &#36;15,996. At 584 it rises to &#36;16,008. The economic threshold does not replace a quality limit. A severe error may require a pause regardless of the total.

A validation test can compare batches assigned to different routes with the same source mix. If one route receives more incomplete records, the result needs adjustment or separate reporting. An independent sample can find errors neither route flagged. Retaining sampling rates allows estimates for the eligible population. Follow-up continues until the record is used or the observation window closes. Cases without a confirmed outcome remain visible.

In scheduling, forecast error and fulfilment may move in different directions. A plant can meet its plan using available inventory despite an inaccurate forecast. It may also miss because of a breakdown despite a reasonable forecast. Evaluation needs constraints, changes and decisions recorded. Analysis by cause helps identify where better forecasting could actually change the schedule. The financial value depends on the costs of those changes.

An absolute-error measure needs a common unit. Summing errors across very different products may give greater weight to high-volume items. To compare families, show scale and, where appropriate, a relative measure with explicit treatment of zero demand. An average can be accompanied by distribution and extreme cases. Horizon matters because weekly and monthly forecasts support different decisions. Retain the forecast available when the plan was made.

Schedule comparison needs resources and constraints. Better fulfilment may require overtime or inventory. Those costs can exceed the benefit of on-time delivery. A plant account can separate sequence changes, extra capacity and delays. Each amount needs a reference volume and period. Owners can compare schedules under similar conditions before expanding use. Safety and operating limits remain independent conditions for an acceptable plan.

Digital twins offer an environment for exploring layouts and processes. Their usefulness depends on simulated constraints representing the plant. A favourable simulation needs validation before physical investment. The team can document assumptions that change between scenarios and observations supporting timings. Model maintenance costs belong in the decision as the plant changes. A design study and a recurring operational decision need separate evaluation.

Data governance requires defining who can change a rule and approve high-impact corrections. A model change can alter the distribution of alerts. A stable sample checks regressions and a recent one detects changes in use. Deployment can be limited to record types with sufficient evidence. A reversal mechanism helps when an incorrect correction is discovered. The owner should retain an incident trail and recovery time.

Expansion to another plant needs checks on product, system and process differences. Initial integration can consume resources even if later operation is more efficient. A staged evaluation can separate configuration, testing and steady operation. Unit cost depends on the volume actually using the capability. An estimate based on all plants would overstate benefits if only some adopt the workflow. Record adoption and eligible workload by site.

A data owner can agree mandatory fields and acceptable delay with each consumer. A maintenance service and a planner may need different windows. A validation rule should identify the use for which it is valid. If a correction changes a field’s meaning, the owner needs to notify its consumers. Maintaining these definitions costs money after source integration. A common platform makes ownership and change communication especially important.

A record can arrive twice from two sources. Merging depends on whether both refer to the same equipment and event. An incorrect merge can remove valid information. Evaluation should distinguish confirmed duplicates, ambiguous matches and independent records. A reviewed sample can check merge decisions. Resolving ambiguous cases belongs to quality cost. The decision also needs a way to restore records if a merge is later found to be wrong.

In a shared platform, a local improvement can change outputs for several consumers. The owner can compare rule versions on a stable sample before activation. Differences need review when they alter records already used. Recording which applications consumed a version helps locate consequences. Evaluation should include the cost of communicating and correcting downstream effects. A change that improves one consumer’s format may break another consumer’s assumptions.

The test assigns a uniform cost to each later correction. In practice, some errors can be resolved by checking the source and others require coordination across teams. A severity-based account can replace the uniform rate when sufficient data exist. If the proposal detects more errors before use, the benefit may appear as fewer later incidents. This needs record-level follow-up. Count the cost of checking false alerts as well.

A demand change can alter the plan during execution. Forecast evaluation should retain the version available at each decision date. Scheduling evaluation should retain the approved schedule and later revisions. If both are continually overwritten, initial error and adaptation become indistinguishable. Owners can record change reasons and associated cost. This creates a comparable history across plants with different rates of order change.

A family forecast can be evaluated across several windows. A component purchase may have a different horizon from shift allocation. An improvement at a short horizon can arrive too late to change a purchase. The team should select windows tied to specific decisions. Excess and shortage costs can be asymmetric, so average error does not determine financial outcome. Report the volume and direction of errors alongside the average.

Scheduling must respect capacity, component availability and priorities. A plan that improves one measure may be infeasible if it omits a constraint. Independent review can check constraints before fulfilment is measured. It also helps to record how many schedules needed human intervention. A change in that rate may reveal work shifted to planners. The goal is to compare usable decisions under equivalent conditions.

Plant costs depend on product mix and volume. A quarter with higher utilisation can improve a unit measure by spreading fixed costs across more units. Attributing a difference to scheduling requires observing load and capacity changes. A comparison can group similar weeks or document adjustments. Design limitations should accompany the estimate. A result from one plant may not transfer to another with different constraints.

A staged test can begin with historical decisions and continue with an authorised observation period. Historical data support reproduction if versions are retained. Later observation shows how constraints and human work change. Results from both stages should be identified separately. A favourable simulation supports a test closer to operation under agreed controls. It cannot establish realised plant savings.

An investment owner can distinguish initial integration, recurring operation and capacity expansion costs. A shared model may serve several sites with variable spending by volume. The account should identify additional expenses when a plant joins. Equal allocation despite different usage can distort assigned cost per record. Show the allocation rule. The decision should use incremental spending alongside the full service account.

Alert volume may rise when new sources contain more historical errors. Before-and-after comparison needs a stable mix or an explanation of changes. Owners can report results by source, error type and consumer. An average improvement can coexist with deterioration in one category. Where that category affects a critical process, the quality limit should apply independently. The next expansion decision should state which categories have sufficient evidence.

A historical scheduling test can compare the proposed plan with constraints known at the time. Orders arriving later should be identified as later information. Using them to evaluate an earlier decision can artificially favour a method. A date-by-date simulation retains the sequence of inputs and decisions. Cases with missing data need their own category. This makes the limits of historical reproduction explicit.

At a plant, fulfilment can depend on materials arriving from suppliers. An external delay can prevent a reasonable schedule from being executed. Evaluation needs to classify deviation causes and record which were within the planner’s control. Comparison can show the total business outcome alongside results by cause. This avoids attributing to the model changes arising from other conditions.

To value reused data, an owner can identify decisions that would have used the uncorrected record. Some corrections avoid immediate work and others reduce the risk of future errors. The second category needs sufficient follow-up to estimate frequency and consequences. A prudent account can show observed and potential benefits separately. Expansion decisions should explain which benefits support the business case.

The dealer relationship adds an information boundary. An incomplete record may require a query to someone familiar with the machine. Response time affects data currency and exception cost. Distinguish errors resolvable from internal sources from those requiring external input. Better detection may temporarily increase queries while a backlog is corrected. A steady-state estimate should identify that transition period.

## A useful answer ends at the right machine

In 2026 Caterpillar presented the Cat AI Assistant as a connection between machines, data, and service decisions. The tool draws on information from 1.5 million connected assets, operation and maintenance manuals, parts catalogs, and purchase history. It can answer questions about asset status, parts, or maintenance and guide users toward a dealer. This may reduce searches across disconnected systems, but the workshop still needs to know whether a part and procedure match the serial number and the actual fault. [Cat AI Assistant and connected-asset data](https://www.cat.com/en_US/support/technology/cat-ai-assistant.html)

Caterpillar’s CONEXPO release distinguishes digital assistance that is already available from a prototype inside the cab. The release describes in-cab support during an operator’s shift, using voice and AI models, but confirms that a prototype was on display. A web interaction should therefore not be counted as autonomous work on a machine. Each setting should separately measure the advice consulted, the action taken, and the result reviewed by a person. [VisionLink for connected fleets](https://www.cat.com/en_AU/news/machine-press-releases/caterpillar-brings-intelligent-solutions-to-life.html)

Cat Central brings equipment details, fuel levels, fault-code lookup, manuals, recommendations, and parts ordering together. Some fuel, location, and health views require a VisionLink subscription, a signed-in user, and a reporting machine. That condition limits what an answer can claim. When fresh data is missing, an assistant should show the last report time and request a check instead of turning a missing signal into an assertion that the machine is healthy. [manuals, faults, and maintenance in Cat Central](https://www.cat.com/en_US/support/technology/cat-central.html)

A two-day repair commitment offers another practical boundary. Caterpillar says that for certain Customer Value Agreements, if a covered repair takes more than two business days, the customer receives a payment. The operational measure is covered repair time, not the number of alerts. An assistant could help assemble the file and find parts, while the repair still depends on availability, diagnosis, and dealer work. [two-day repair commitment under CVA](https://www.cat.com/en_US/news/machine-press-releases/new-cat-cva-services-commitment-features-two-day-repairs-or-the-customer-gets-paid.html)

Caterpillar’s Remote Troubleshoot description explains how dealer experts and customers exchange fault-code information to solve some problems before a technician travels. If a visit remains necessary, the aim is for the professional to arrive with relevant information and parts. That is a lower-risk place to test summary quality. Compare calls with machine data to usual calls and count avoided trips, returns caused by a wrong part, and recurring faults. [remote troubleshooting with fault codes](https://www.cat.com/content/dam/catDotCom/documents/trade-press-releases/en_us/2025/march/47PR25.pdf#page=2)

VisionLink adds a connected-fleet view and safety features such as overspeed and seat-belt indicators, plus event-video playback. Caterpillar’s 2026 release puts the connected-asset base at about 1.6 million. That scale does not make an alert a root cause. Before approving a maintenance recommendation, a worker should be able to open the source record, confirm the machine, and correct its context before a work order is created. [connected-fleet safety alerts](https://www.cat.com/content/dam/catDotCom/documents/trade-press-releases/en_us/2026/march/40PR26.pdf#page=1) [condition-monitoring guidance](https://digital.cat.com/node/810)

## Governance and signals through 2028

Through 2028, a useful series would show eligible records, confirmed errors, corrections and pending cases by source. Scheduling needs forecast error by horizon and fulfilment against a fixed plan version. Results should be separated by family and plant. Changes in definitions or mix should be marked as breaks in comparability.

{{ include_html("snippets/analisis-de-empresas/sp500/caterpillar/resultado.html", anim_shell="on") }}

An alternative to assisted validation is improving capture rules and source processes. For scheduling it may be reviewing constraints and existing tools. Comparing options under the same load helps identify which investment reduces work or delays. A simple rule may resolve formatting errors while ambiguous cases still need review. The choice should reflect the mix of errors actually observed.

The next decision depends on costs and outcomes after data reuse. Helios provides a common foundation and the manufacturing announcement describes a technology direction. The hypothetical test shows how later corrections can consume initial savings. Expansion needs evidence of quality and fulfilment by plant, with full costs and defined owners.

## Sources and scope

[Caterpillar, Helios data journey, 2025](https://www.caterpillar.com/en/news/caterpillarNews/2025/digital-data-journey.html)

[Caterpillar and NVIDIA, collaboration, January 2026](https://www.caterpillar.com/en/news/corporate-press-releases/h/cat-nvidia-collab.html)

[Caterpillar, AI history, 2024](https://www.caterpillar.com/en/news/caterpillarNews/2024/future-of-ai-at-caterpillar.html)

[Caterpillar, FY2025 results](https://www.caterpillar.com/content/dam/caterpillarDotCom/releases/4q25/4q25-caterpillar-inc-financial-results.pdf)

[Caterpillar, Q3 2026 results](https://investors.caterpillar.com/financials/quarterly-results/)

**Research cutoff** 21 December 2026. Scenes and simulations are hypothetical.

[Explore all company analyses](../index.md)
