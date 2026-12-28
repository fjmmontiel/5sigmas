---
title: "Eli Lilly · From testing a change to bringing it to the plant"
seo_title: "Eli Lilly · From testing a change to bringing it to the plant"
description: "How Eli Lilly uses simulation to test manufacturing changes and what teams check before putting a tool into production."
lang: en
date: 2026-12-03
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
  - navigation
video_takeaways:
  - "Lilly uses assisted visual inspection on autoinjector lines."
  - "An internal catalog supports tool review."
  - "Access and actual use measure different things."
---

# Eli Lilly · A factory change reaches the decision table

{{ include_html("snippets/analisis-de-empresas/sp500/eli-lilly/laboratorio.html", anim_shell="on") }}

## A factory change reaches the decision table

A manufacturing owner receives two proposals to increase line capacity. One rearranges tasks and another requires a physical change that will need validation. She can compare them in a virtual representation before booking factory time. Simulation provides estimates of queues, utilisation and waiting. She still needs to know whether the configuration meets quality criteria and whether improvement persists in actual operation. This scene is hypothetical. It shows why a capacity prediction and an authorised decision carry different costs and evidence.

<figure>
  <img src="/assets/images/eli-lilly/eli-lilly.jpg" width="1280" height="960" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Eli Lilly corporate campus in Indianapolis">
  <figcaption>Eli Lilly’s Indianapolis campus in 2011. Corporate context for the operations analysis.<br><small><a href="https://commons.wikimedia.org/wiki/File:Eli_Lilly_%26_Company_corporate_campus%2C_Feb._2011.jpg">Paul Sableman · Wikimedia Commons</a> · 2011-02-16 · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · Resized and recompressed</small></figcaption>
</figure>

Lilly describes two manufacturing applications, virtual factory representations and visual inspection of autoinjectors. The first helps assess configurations, the second supports checks on manufactured devices. A separate technology programme distributes internal AI tools to employees. The three activities have different outputs and owners. More people with access to a tool cannot measure units accepted on a line. A manufacturing improvement likewise cannot establish whether an internal software submission was reviewed safely. Business assessment needs a distinct denominator for each decision.

{{ include_html("snippets/analisis-de-empresas/sp500/eli-lilly/recorrido.html", anim_shell="on") }}

The business purpose is to increase useful capacity while maintaining quality. A line may produce more gross units and deliver the same number of conforming units if rejects rise. An internal marketplace may receive more proposals and consume more review time. Follow work to an accepted outcome in both cases. The economic test below uses invented assumptions to show how a decision changes when rework absorbs released time. It does not estimate Lilly’s return.

## Simulating a configuration before using the plant

Lilly reports deploying digital twins of its factories to simulate configurations before physical implementation. The company attributes higher volumes of incretin medicines to that technology than it believes conventional optimisation could have achieved. The publication does not quantify the difference or provide a comparison design across plants. This is a company statement about the outcome. Assessing scope requires knowing which constraints and changes were represented and which were resolved through human decisions. [Manufacturing and resilience](https://sustainability.lilly.com/impactareas/access-supply)

{{ include_html("snippets/analisis-de-empresas/sp500/eli-lilly/avisos.html", anim_shell="on") }}

A twin can represent relationships between stations, times and available capacity. In a scenario comparison, the team can change an assumption and observe which bottleneck appears. Simulation depends on starting data. If durations reflect an unusually stable shift, the result may overstate usual capacity. The owner should compare predictions with actual records from comparable shifts. Errors may grow when product mix changes or equipment is replaced. A promising configuration needs assessment within the quality system before becoming an operational change.

Calculated capacity also depends on staff and materials. A change improving one station may move the queue to another. Record conforming output at the end of the flow and waiting between operations. If a scenario increases volume only through overtime, that cost must accompany the estimate. A comparison with conventional optimisation needs the same quality, calendar and resource constraints. Otherwise, benefit attributed to the twin may come from more favourable assumptions.

## Inspecting devices during manufacturing

Lilly also reports deploying AI visual inspection on autoinjector lines. Its public description identifies the application and its position in the process. It does not report devices inspected, confirmed defects or misses. Inspection may support quality staff by flagging discrepancies. Product release retains its controls and responsibilities. Measuring improvement requires following each unit to final acceptance or rejection and recording additional reviews. [Lilly, Technology Enabling Speed and Progress](https://sustainability.lilly.com/impactareas/access-supply)

An alert may reflect a real difference, an unclear image or acceptable variation. Classification determines the work reaching the inspector. If a station stops for a doubtful signal, record time until operation resumes. A sample of units without alerts also needs review to estimate misses. Comparison can retain existing inspection on equivalent lines and evaluate the new system under approved controls. Results should be separated by device family and line condition.

Volume metrics require care. Counting correct inspections per image can overweight a unit photographed several times. The factory needs the accepted unit and review time. A useful comparison combines missed defects, false rejects and rework hours per thousand units. Economic improvement remains conditional on meeting quality criteria. A favourable average can conceal a rare, serious defect category. That category merits its own review before expansion.

## Commercial availability has a different scope

In December 2024 the FDA determined that the injectable tirzepatide shortage was resolved after reviewing availability, capacity and demand information. The decision concerns the national situation assessed at the time. It does not identify which supply came from a twin or visual inspection. It does not guarantee permanent availability at every pharmacy. Product authorisations have their own scope. The 2026 FDA Mounjaro label describes its indication for improving glycaemic control in type 2 diabetes under the label’s conditions. Manufacturing improvements do not establish a new indication. [FDA shortage memorandum](https://www.fda.gov/media/185577/download?attachment=#page=1) · [FDA Mounjaro label](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215866s044s045lbl.pdf#page=3)

Manufacturing statements, regulatory authorisation and clinical outcomes answer different questions. A conforming batch may enter an authorised market without providing new clinical efficacy evidence. A clinical study does not measure line hours or inventory availability. Business evaluation should retain the jurisdiction and date of each statement. When the company announces industrial expansion, construction and qualification determine when it can add commercial capacity. Absence of a declared shortage cannot allocate monetary return to a specific tool.

## An alternate source changes the risk

Lilly describes two decisions that should be kept separate: simulating a factory configuration and preparing supply redundancy. On its supply page, the company says it established two to three qualified sources for each major manufacturing step for Foundayo, with production across three regions. [Lilly’s supply policy describes that redundancy](https://sustainability.lilly.com/impactareas/access-supply); it does not report coverage by step or recovery tests for an interruption.

{{ include_html("snippets/analisis-de-empresas/sp500/eli-lilly/umbral-operativo.html", anim_shell="on") }}

A line can have enough capacity in a plan and remain exposed to losing a supplier, site or region. The operating question is not only how much the network can produce, but how many approved sources can complete each step and whether the product can move between them without a new validation that delays supply. The page says redundancy mitigates individual failures, but gives no recovery times or avoided interruption rates.

The chart is hypothetical and represents one critical step, not Lilly’s network. Both counts use the same unit: qualified sources able to perform the same step. With one primary source and no alternative, an interruption leaves no available route for that step. Adding a second source creates a recovery option, provided it has capacity and materials. A third may diversify further, but requires ongoing qualification, audit and trial volume. These values are not observed Foundayo data.

The investment decision changes when an alternative meets specifications and passes a lot test, not when a potential supplier appears on a list. The owner should check process comparability, quality records, reserved capacity, changeover time and shared raw-material dependencies. Two suppliers may still depend on the same input or region and provide less real protection than their count suggests.

A suitable indicator is the share of critical steps with at least two qualified sources, alongside available capacity over the selected disruption period. The denominator should be all major product steps, and the window should distinguish recovery days from releasable units. The test compares the plan with and without one unavailable source, including validation, transport, quality control and release. A nominal source that cannot produce within that window is not operational backup.

Lilly also attributes increased dose volume to digital twins, but provides no delta or counterfactual. That claim cannot establish supply continuity or replace a redundancy test. Before expanding an investment, the company would need to show which simulated step changed, how many accepted doses resulted and what execution uncertainty remained. For continuity, the criterion is more concrete: each alternate source must demonstrate capacity, quality and time to enter under the relevant disruption scenario.

## Distributing internal tools with controls

Anthropic describes Claude’s incorporation into Lilly’s internal platform and developer tools from 2024. In July 2025 it reported access for about 10,000 people, mainly in research. By April 2026 availability had expanded across the workforce. The vendor case reports over 50,000 employees with access and over 85% active engagement in selected key functions. That percentage has a different denominator from all employees. In October 2026 the vendor describes an additional Claude Science pilot. [Anthropic case](https://ipo.anthropic.com/documents/us/case-study-lilly.pdf#page=1)

The vendor explains that Lilly’s technology team added data auditing controls and a marketplace where teams publish tools. It describes an assisted first-pass review of submissions. Platform access does not establish that a published tool is used repeatedly or passes every review. An owner needs counts of submissions received, rejected, accepted and used. Data controls and technical review have different owners and costs. Automating an initial reading may release time and may also produce more candidates requiring later review.

A submission may incompletely describe its purpose or required access. An initial review can request more information and retain the relevant policy reference. The security owner needs to check permissions and scope before authorising use. The decision record should include version, reviewer and corrections. A tool changed after approval may require another review. Measuring only initial response time rewards a flow that transfers work to the final owner. The useful outcome is an accepted, maintained tool used under agreed controls.

## What the accounts show and leave open

In Q3 2026 Lilly recorded &#36;24,397 million in revenue, versus &#36;17,601 million a year earlier. The company attributed growth primarily to Mounjaro and Zepbound. These are consolidated revenues across products and markets. Manufacturing investment announced since 2020 is a cumulative commitment over another horizon. It should not be added to quarterly expense or treated as an AI budget. Management can evaluate additional capacity, quality cost and review efficiency using internal records. Public accounts do not isolate returns from twins, inspection or the marketplace. [Q3 results](https://investor.lilly.com/news-releases/news-release-details/lilly-reports-third-quarter-2026-financial-results-raises-full)

{{ include_html("snippets/analisis-de-empresas/sp500/eli-lilly/escala.html", anim_shell="on") }}

Manufacturing capacity and digital employee access can have different investment horizons. A plant has long-lived assets, qualification costs and utilisation constraints. An internal tool requires maintenance, version control and support while used. Comparison requires costs changing with each decision and a defined period. Released hours may become additional capacity without reducing expenditure. If staffing does not change, value may appear as more useful reviews. That conversion needs evidence of work actually completed.

## How much of the budget can be attributed to AI

Lilly announced a [3.5 billion dollar site in Lehigh Valley](https://investor.lilly.com/news-releases/news-release-details/lilly-breaks-ground-pennsylvanias-lehigh-valley-35-billion-site) and named machine learning and digital automation among the planned technologies. The figure covers the entire industrial project. Measuring actual AI spending would require payments made and a breakdown of equipment, integration, software and services attributable to that function.

{{ include_html("snippets/analisis-de-empresas/sp500/eli-lilly/capital-publicado.html", anim_shell="on") }}

The [Limerick description](https://www.lilly.com/ie/who-we-are/about-lilly-limerick) gives another example of data integration and automation. The [lab announced with NVIDIA](https://nvidianews.nvidia.com/news/nvidia-and-lilly-announce-co-innovation-lab-to-reinvent-drug-discovery-in-the-age-of-ai) is a research collaboration. Adding them together as manufacturing payments for the same period would mix projects, schedules and objectives.

To assess capacity, documents on [production controls](https://www.fda.gov/drugs/guidances-drugs/questions-and-answers-current-good-manufacturing-practice-regulations-production-and-process) and [active ingredient manufacturing](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/q7a-good-manufacturing-practice-guidance-active-pharmaceutical-ingredients) help identify the stage at which each measure was taken. I would compare installation with the first accepted output and the point at which the planned rate is sustained.

On a hypothetical line installed at the start of the year, each full month at steady output adds a hundred units. If commissioning takes the first quarter and no product ships during that time, annualised capacity exceeds that year’s deliveries by three hundred units.

{{ include_html("snippets/analisis-de-empresas/sp500/eli-lilly/decision.html", anim_shell="on") }}

## An economic test of the internal marketplace

Suppose there are 20 tool submissions per quarter. Usual review consumes 40 hours per submission at €60 an hour. Two proposals subsequently require €1,600 each in rework. The assisted route reduces initial review to 24 hours per submission and adds €12,000 in quarterly operating cost. In the central scenario five proposals require rework. All amounts and rates are hypothetical. Rework represents administrative or technical corrections within the authorised flow, excluding clinical decisions.

{{ include_html("snippets/analisis-de-empresas/sp500/eli-lilly/coste.html", anim_shell="on") }}

The usual route costs 800 hours × €60 plus €3,200 of rework, totalling €51,200. Assistance costs 480 hours × €60 plus €12,000 and €8,000 of rework, totalling €48,800. The central saving is €2,400. With three proposals requiring rework, cost falls to €45,600 and saving rises to €5,600. With seven, cost rises to €52,000 and the route loses €800. Break-even lies between six and seven proposals requiring rework.

The test should compare submissions of similar complexity using identical approval criteria. Record requester, reviewer and final owner time, corrections and issues detected after publication. Independent sample review can identify problematic approvals. If savings disappear after this work is included or quality falls, reject the hypothesis. If they persist across cohorts, the team can consider expansion. Policy and permission maintenance must be included in the €12,000 or shown as an explicit additional line.

## From prediction to usable capacity

A scenario comparison needs a reference the team recognises. The current configuration may vary by shift and maintenance calendar. If the twin reproduces only the mean, it can hide periods when the line is constrained. Compare the distribution of output and waiting as well as monthly totals. Differences between simulation and operation help identify assumptions needing revision. A precise estimate in a stable week may fail during a product transition. The owner should know the range over which the model has been checked.

Preparing data has a cost. Equipment records may use different clocks, and a stop may be classified differently across systems. Before fitting the simulation, the team should agree when each event starts and ends. If historical data are corrected, retain the version used in each scenario. A new result may change because the source changed or because the configuration under assessment changed. Traceability distinguishes these causes. Without it, a later comparison may attribute improvement from cleaning records to the tool.

Comparison with conventional methods should give both teams the same problem. An experienced planner may identify constraints the model does not yet represent. A twin can explore many combinations quickly. A useful test retains the alternatives available at the start and records what each method rejected. It then compares proposal quality under the same constraints. Preparation and review time belong in the account. The preferred method may depend on change frequency and line stability.

If a proposal requires line time for validation, there is an opportunity cost. The plant may reserve a maintenance window or displace planned production. Simulation may reduce the alternatives reaching that stage, while each physical change remains subject to applicable authorisations. Measure tests avoided and validation time per approved change. Fewer failed tests can be valuable even if final volume remains stable. The effect needs comparison with the extra work of maintaining current models and data.

## From visual alert to accepted unit

Visual control may be integrated into a line or occur at a separate station. Position changes the cost of reviewing a signal. An inline station may stop flow while an inspector confirms it; later review may require identifying and removing units already grouped. Lilly’s description does not establish one configuration for every site. A local assessment should record where the alert occurs and what route the unit follows. The same image accuracy can have different economic consequences depending on the control point.

The reference criterion should define a relevant defect. Some visual differences may be within tolerance. Others may require a formal quality decision. Review samples should include accepted units, rejects and units not flagged by the system. Examining alerts alone estimates the confirmed share among them while leaving the miss rate unknown. Independent sampling can reveal that blind spot. Results should be expressed per physical unit and family, retaining the number of units evaluated.

A false reject consumes capacity and may generate discarded material. Its cost depends on whether the unit returns to flow or is removed. The account should distinguish reviews that release a piece from those ending in disposal. Batch waiting time also matters. A small number of ambiguous cases may delay many units when release occurs in groups. Economic comparison should follow that effect without counting the same waiting time twice as equipment and labour cost.

Changing a camera, lighting or reference can alter system behaviour. The quality owner needs an inventory of versions and tests representative of authorised conditions. An update is evaluated with samples not used to tune the system. If coverage falls for a particular family, expansion can be restricted to validated families. Retaining the approved exception procedure allows controlled work to continue while the change is investigated. The cost of these reviews belongs in operating cost throughout the useful life.

## From digital access to accepted work

An internal marketplace may reduce the time a team needs to find previously reviewed tools. To check this, observe searches ending in use and requests requiring a new tool. A high publication count may reflect duplication. A useful catalogue maintains versions, owners and review status. Users need to know if a tool is no longer maintained. Evaluation can count verified reuse and time to find an appropriate option. The measure must include maintaining the information that enables selection.

An assisted first review may detect missing fields or permissions needing attention. Its quality is measured against specialist-reviewed decisions. Compare correctly routed proposals, relevant misses and clarification requests. If a system blocks too many valid proposals, teams may resort to informal channels. If it passes problematic proposals, the final owner receives greater risk. Testing should include samples from both groups. The cost of an exception depends on the work needed to resolve it and the data an incorrectly approved tool might access.

Active engagement reported by the vendor refers to selected key functions. Interpreting it requires the period and definition of activity. A session is not a completed task. Teams can compare groups with similar access and distinguish occasional from repeated use. It also matters which tasks cease to be manual and whether outcomes meet the intended criterion. Aggregate measurement can reduce exposure of personal data while retaining enough detail to identify usage and quality constraints.

A fair review comparison should group submissions by complexity and access type. If assistance receives simple requests, average time may fall without a process improvement. Record pending and withdrawn proposals as well as approvals. Withdrawals may indicate that required information is difficult to obtain. A reviewed sample can identify errors discovered after publication. If errors are serious, a saving in hours does not meet the acceptance criterion. The owner should establish that criterion before observing costs.

## How to interpret public figures

Quarterly financial figures reflect demand, prices, availability and product mix. Lilly’s reported growth combines effects beyond one line’s manufacturing. Estimating an operational contribution would require eligible volume, net change in accepted units and incremental cost per unit. Additional capacity also depends on distribution and available demand. Multiplying one plant’s improvement by group revenue would produce an unsupported estimate. Public evidence establishes business scale and describes specific applications.

An industrial expansion budget covers assets, facilities and qualification over multiple periods. Research and development expense has a different accounting purpose. Announced commitments may include investment not yet spent. A time comparison should distinguish commitment, actual expenditure and assets entering service. If a new plant incorporates several technologies, its benefits cannot be assigned entirely to one. Analysis by line and start date could separate new capacity from improvement on existing capacity. That distinction matters when assessing repeatability.

Authorisation of a particular presentation refers to conditions in its label and jurisdiction. A regulatory update may change those conditions without changing the scope of factory inspection. To avoid mixing statuses, track authorised product, approved process change and observed commercial availability separately. Assessment of a new clinical use requires its own evidence and regulatory review. No capacity improvement establishes that use. This analysis is limited to operational decisions and makes no individual healthcare recommendations.

The company describes over 50,000 employees with access to Claude Enterprise. That threshold sizes the technology rollout while leaving consumption, frequency and cost per task open. Key functions with higher engagement may have a different work mix from other areas. Expansion assessment should compare similar work cohorts and record support cost. An account can have option value even when immediate use is low. That option needs budgeting against the actual contract price and terms.

A review platform may produce a priority list. If processed submissions increase, the final team needs capacity to resolve exceptions. A longer queue can erase the first-pass advantage. Record arrivals, completions, age of pending work and reasons for return. The economic test below assumes all functions’ time is included in initial review. If work moves outside that measure, comparison loses validity. Proposal volume should remain comparable during the period.

A staged test can begin with de-identified historical submissions and known decisions. This checks whether assisted review finds relevant issues. A later stage needs observation of reviewers handling new submissions and actual permissions within the authorised environment. Historical comparison may favour well-written documents. Including incomplete cases and exceptions helps estimate operating burden. Results should preserve the difference between agreement with a past decision and quality of a current one. Final authorisation belongs to the owner defined by the company.

A metric review should account for changing demand for work. If the marketplace makes tool creation easier, security may receive more requests. Lower time per first review can coexist with higher total spending. Capacity planning should estimate proposal volume and the share reaching each stage. An exception queue grows when arrivals exceed completed decisions. The budget should include staff resolving exceptions and maintenance of controls, alongside variable model cost.

A continuation decision can set limits before results are observed. They may include serious review errors, maximum resolution time and cost per accepted proposal. If cost targets are met but an access control fails, expansion should stop until the issue is resolved. If quality holds and cost remains high, the team can limit use to higher-volume or more complex submissions. Reviewing these limits requires current data and an owner for exceptions. The criterion protects work quality and trust in the marketplace.

## Preparing capacity before scaling a medicine

Lilly is bringing physical capacity forward to meet expected demand for new medicines. In Houston it announced a $6.5 billion facility to make active pharmaceutical ingredients and expects more than 600 permanent jobs. That [project for Foundayo and other medicines](https://investor.lilly.com/news-releases/news-release-details/lilly-breaks-ground-houston-one-ten-us-manufacturing-sites) is an investment and future capacity, not a demonstrated improvement in operating performance.

The company proposes using digital twins to test configurations before changing a plant. Its account of [virtual models for supply chains and operations](https://www.lilly.com/news/stories/new-supercomputer-could-change-future-medicine) describes a way to compare alternatives and find bottlenecks, but it does not publish batch outcomes produced with that method. In Indiana, Lilly announced another $4.5 billion and a dedicated genetic-medicine facility for clinical and commercial production. The [announcement of new facilities and process designs](https://investor.lilly.com/news-releases/news-release-details/lilly-commits-additional-45-billion-across-indiana-manufacturing) shows the concrete industrial challenge of developing processes for modalities with no established commercial precedent.

AI infrastructure with NVIDIA may support discovery, development and manufacturing. The announcement of [LillyPod, TuneLab and AI applications](https://investor.lilly.com/news-releases/news-release-details/lilly-partners-nvidia-build-industrys-most-powerful-ai) lists digital twins and robotics as possible uses, not as measured factory savings. The [growth strategy outlined at Innovation Day 2026](https://investor.lilly.com/news-releases/news-release-details/lilly-showcase-depth-and-breadth-clinical-stage-pipeline) links manufacturing expansion to delivering therapies at scale, but does not attribute that capacity to AI either.

The decision is to build capacity and test digital tools in parallel. The risk is that construction, demand and regulatory validation move at different speeds. The alternative is to add conventional lines and learn from operations later. Simulation may prevent some physical configuration trials, but it does not replace process validation, batch quality or input availability. The evidence supports industrial investment and technology plans, not a causal number of extra units produced by AI.

## Governance and signals through 2028

Virtual representations require version control of data, assumptions and configurations. A simulation validated for one line may lose accuracy on another. Manufacturing and quality teams should retain acceptance conditions and test results. Process changes follow applicable validation procedures. Visual inspection needs independent samples and a defined treatment of ambiguous images. A traceable record allows investigation of a later rejection without automatically attributing its cause to the model.

{{ include_html("snippets/analisis-de-empresas/sp500/eli-lilly/resultado.html", anim_shell="on") }}

In the marketplace, permissions and data provenance need continuing attention. An initial review may detect incomplete requests, but needs an owner to resolve exceptions. The system should record the reviewed version and allow tools to be withdrawn when risk changes. Adoption measures should distinguish access granted, active use and completed tasks. Vendor data provides reach signals, while quality evidence depends on Lilly’s reviews. Comparison should respect privacy boundaries and authorised uses for each dataset.

Through 2028, conforming units per line hour, capacity prediction error and review cost per unit would be useful. For internal tools, accepted and used submissions per review hour matter alongside later corrections. Figures need defined populations and periods. Simultaneous improvement at several sites may coincide with physical investment and mix changes. Attribution requires comparisons accounting for those changes. The business can proceed in stages if outcomes persist under comparable conditions and quality controls continue to be met.

## Sources and scope

[Lilly, manufacturing and supply resilience, Technology Enabling Speed and Progress](https://sustainability.lilly.com/impactareas/access-supply)

[Anthropic, Lilly case study, p. 1](https://ipo.anthropic.com/documents/us/case-study-lilly.pdf#page=1)

[FDA, shortage memorandum, December 2024](https://www.fda.gov/media/185577/download?attachment=#page=1)

[FDA, Mounjaro 2026 label, section 1](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/215866s044s045lbl.pdf#page=3)

[Lilly, Q3 2026 results](https://investor.lilly.com/news-releases/news-release-details/lilly-reports-third-quarter-2026-financial-results-raises-full)

**Research cutoff** 21 December 2026. Scenes and simulations are hypothetical.

[Explore all company analyses](../index.md)
