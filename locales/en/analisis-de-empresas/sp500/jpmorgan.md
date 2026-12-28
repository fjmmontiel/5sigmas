---
title: JPMorgan Chase · How it uses AI
seo_title: "JPMorgan Chase AI use cases in transaction review and employee support"
description: Reviewing transactions with fewer manual checks · Getting help and acting from an internal workplace tool
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "CIB reported reviewing more than twice the volume."
  - "The bank said manual checks fell by half."
  - "Calculating the absolute change requires the original counts."
---

# JPMorgan Chase · How it uses AI

{{ include_html("snippets/analisis-de-empresas/sp500/jpmorgan/laboratorio.html", anim_shell="on") }}

**Research cutoff:** December 21, 2026.

## Reviewing transactions

A Commercial & Investment Bank team reviews transactions and decides which require staff checks. A tool can help prioritise work, while the outcome must preserve required controls. JPMorgan Chase says AI enabled it to review more than twice the volume while halving manual operator checks. The letter gives neither the period nor baseline counts. The figures describe different dimensions of the process. [JPMorgan Chase · CIB 2025](https://www.jpmorganchase.com/ir/annual-report/2025/ar-ceo-letter-petno-rohrbaugh)

<figure>
  <img src="/assets/images/jpmorgan/jpmorgan.jpg" width="719" height="959" style="width:100%;max-width:540px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="JPMorgan Chase headquarters at 270 Park Avenue, New York">
  <figcaption>270 Park Avenue in New York in July 2025. Corporate context for the JPMorgan Chase analysis.<br><small><a href="https://commons.wikimedia.org/wiki/File:JPMorgan_Chase_Headquarters_New_York_City.jpg">Wobbanight · Wikimedia Commons</a> · 2025-07-12 · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a> · Resized and recompressed</small></figcaption>
</figure>

Elsewhere in the bank, an employee needs help completing an internal task. LLM Suite provided controlled model access and Employee Assistant was rolled out as an entry point for help and actions. Value depends on correctly completed requests and the effort required from owning teams when requests are referred. A fast answer that makes staff repeat a request can increase total work.

{{ include_html("snippets/analisis-de-empresas/sp500/jpmorgan/recorrido.html", anim_shell="on") }}

One fewer check can lighten the payments team’s workload. The decisive question is what that check would have found and how much it costs to review a sample of dismissed cases.

The two cases share infrastructure. A platform can reduce effort integrating models and controls into new workflows. Each process retains its own decisions and risks. Transaction review needs control quality; employee assistance needs resolution and action traceability. Platform adoption helps describe reach while leaving each process’s economics open.

Economic testing should compare each journey with a plausible operating alternative. For transactions it might be the usual procedure with rules and human review. For assistance, a self-service portal and support queue. Include exceptions, maintenance and corrected errors. Fewer interventions may release capacity without reducing the staffing budget.

An investment decision needs a defined problem. If review time is the constraint, recovered minutes may allow more volume. If another team is the constraint, benefit may be shorter waits without lower expense. The bank would need to observe what happens to released capacity. An aggregate budget lacks this operating detail.

Both cases need a unit following a complete request or transaction. One transaction can generate several checks and one request can reopen. Counting isolated events can overstate completed outcomes. A stable identifier links initial activity, exceptions and closure. This allows total workload to be compared per equivalent result.

Company evidence offers a concrete productivity hypothesis. Turning it into a financial estimate requires time, cost and quality criteria. The letter describes no randomised trial and publishes no case-level data. External assessment must preserve that limitation. It can also identify what future observation would change the conclusion.

An annual report reader should ask what unit each figure counts. Someone who enters the tool repeatedly may appear once in an active-user measure. A file can receive several reviews and remain a single file. A reduction in manual checks needs to specify whether it counts steps, files or minutes. Without that distinction, higher processed volume could look like a productivity improvement even while the team carries the same workload per case.

Review denominators depend on the question. Team workload calls for files received and closed. Control evaluation calls for the eligible population and an independently reviewed sample. Productivity calls for total time per comparable file. These measures can move in different directions. An apparent volume improvement can coexist with more minutes per file when complexity rises. A useful evaluation therefore retains case categories and measures work through final resolution.

## The platform and the employee

The Operations letter in the 2024 report described more than 6,000 applications and a multi-cloud strategy. That environment explains the importance of a shared layer for model and data access. Integrating a tool separately into each application can duplicate security and support work. A common platform enables reuse, while permissions and requirements for each procedure still need local definition. [JPMorgan Chase · Operations 2024](https://www.jpmorganchase.com/ir/annual-report/2024/ar-ceo-letter-jennifer-piepszak)

In 2024 LLM Suite was offered to more than 200,000 employees in a controlled environment. The letter describes access to generative capabilities and reuse by business teams. This is launch reach. The 2025 CIB letter reports more than 65,000 colleagues in that division actively using LLM Suite. The populations and definitions differ, so dividing the figures would not produce a meaningful adoption rate.

The 2025 Operations letter announces Employee Assistant as a personalised resource for help and actions. Moving from drafting text to executing an action changes authorisation requirements. An informational answer can be checked before acting. A record change needs appropriate identity, permission and approval evidence. The publication does not detail controls for every assistant action. [JPMorgan Chase · Operations 2025](https://www.jpmorganchase.com/ir/annual-report/2025/ar-ceo-letter-jennifer-piepszak)

The announced 2026 technology budget was about &#36;19.8 billion. It covers infrastructure and technology activities broader than AI. Management placed it about 10% above the prior year in its update. The sources do not allocate it to LLM Suite, Employee Assistant or transaction review. The budget provides scale context and cannot establish a unit cost for the cases. [JPMorgan Chase · Company update](https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/2026-company-updates/company-update-firm-overview-transcript.pdf#page=5)

{{ include_html("snippets/analisis-de-empresas/sp500/jpmorgan/capital-publicado.html", anim_shell="on") }}

A common architecture can reduce duplication when a team adds a case. Fixed integration cost can be spread across processes. Reuse requires stable interfaces and an owner to maintain them. If teams need very different sources and permissions, local work may dominate cost. Platform assessment should separate shared capabilities from case-specific onboarding.

Models change and internal procedures do too. An update can change answers without altering the interface employees see. To assess stability, record the version used and sample outcomes before and after. Owners need criteria for reversing an update if corrections increase. Maintaining these tests is part of platform operating cost.

Adoption has stages. Accessing a tool once demonstrates initial reach. Using it in recurring work and completing tasks with quality provides different evidence. Interpreting the more than 65,000 active CIB users would require the window and minimum activity. The letter does not publish those details. It also does not directly link that population to the transaction-review case.

An internal platform can shorten new workflow development while concentrating dependencies. An interruption may affect several teams. Assessment needs to consider continuity, support and the ability to return to the usual procedure. Resilience costs should be allocated under an explicit rule. A comparison omitting them would artificially favour the assisted path.

An Employee Assistant evaluation can separate informational questions, approval requests and specialist referrals. The first group measures time to a valid answer. The second requires confirmation of action and approval. The third depends on handoff quality. An overall mean can hide deterioration in the most expensive group. The bank could expand only categories meeting its criteria, keeping the usual channel for the others until the evidence improves.

## What activity figures say

The CIB case concerns transaction screening. The letter reports more than twice the reviewed volume and half the manual operator checks. It does not identify transaction types or selection criteria. Comparing periods would require eligible volume, mix changes and repeated reviews. The bank’s overall processed-transaction count has a different scope.

If volume more than doubles and manual checks halve, checks per unit of volume fall. Under equivalent definitions and periods, the ratio would be less than one quarter of baseline. The letter does not provide the data needed to verify that per-case rate. It also does not establish that each check takes equal time or detection quality remained constant.

{{ include_html("snippets/analisis-de-empresas/sp500/jpmorgan/avisos.html", anim_shell="on") }}

For control assessment, an independently reviewed sample can identify errors and corrected decisions. Comparison needs to distinguish eligible cases and exceptions. If the system routes more complex cases to another team, initial operator checks may fall while total cost rises. Follow the case to resolution and retain subsequent review results.

A test can compare usual and assisted procedures on equivalent transaction groups. Time from entry to decision should include queues and reviews. Quality criteria can include disagreement with an independent reference and later corrected errors. A workload reduction that fails the agreed control level cannot justify expansion.

Fewer manual checks can result from better classification or a changed review population. To distinguish mechanisms, keep transaction categories and risk criteria consistent. An independent sample can estimate errors among accepted and referred cases. Reviewing exceptions alone leaves unflagged errors unobserved.

Check count differs from time consumed. Remaining checks may be more complex and take longer on average. A 50% reduction in count does not establish an equivalent reduction in hours. Record time by review type and professional role. Economic valuation should include time spent supervising the system.

Reviewed volume can grow through customer activity or expanded coverage. Productivity would relate comparable volume to resources used. If the earlier period had a different mix, a raw comparison can mislead. A category-level trial with stable criteria helps separate demand growth, automation and organisational changes.

Later review provides an important signal. A decision corrected after closure can generate work and affect the customer. Follow-up windows should match across groups. Rare errors require sufficient volume to estimate uncertainty. No errors in a small sample leaves open the possibility of relevant failures in production.

A capacity test must distinguish duplicate checks from necessary controls. If the reduction is concentrated in repeated checks, the economic hypothesis is that time is released without losing coverage. If coverage changes, the outcomes of that change need measurement. The public letter does not establish which mechanism explains the reduction. Independent review of comparable samples would help distinguish them.

## More reviews do not guarantee a shorter queue

JPMorgan Chase’s Commercial & Investment Bank letter says AI enabled more than twice the screening volume and cut manual checks in half. The [2025 annual report](https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/annualreport-2025.pdf#page=64) does not publish the window, starting counts or discrepancy rate. The claims are separate measures. To know whether the queue shrinks, compare incoming files with files actually reviewed over the same period.

{{ include_html("snippets/analisis-de-empresas/sp500/jpmorgan/umbral-operativo.html", anim_shell="on") }}

The team receives files, applies rules and models, then manually reviews exceptions or signals above a threshold. Fewer checks per file may increase capacity, but incoming volume can also grow. A “reviewed” file may need a second check, be reopened or wait for documentation. The operating decision is whether the control standard holds while more work closes than arrives.

The chart is hypothetical and compares incoming and reviewed files per day. It does not reconstruct JPMorgan’s claim or connect its corporate percentages to a real queue. If 120 arrive and 100 are reviewed, the balance grows by 20 files. If arrivals rise to 200 and capacity reaches 180, the queue still grows. Only when 230 of 200 arrivals are reviewed, and reopenings do not erase the difference, does the balance fall. A lower manual-check share may help, but errors and reopenings need monitoring too.

A test needs arrivals, closures, exceptions, false alerts, reopened files and manual controls by period. It should also record complexity, documentation quality and audit results. Twice the volume and half the checks do not show whether both measures share a baseline or whether quality held. Total cost includes staff, technology and added review for difficult cases.

Expansion should depend on net queue movement and control failures. If closures rise but reopenings or discrepancies rise too, apparent capacity may hide risk. If arrivals exceed review over repeated windows, add resources, adjust criteria or prioritize cases without weakening safeguards. Comparable series of arrivals, correct closures and reopenings with audit evidence could change the conclusion. Activity is a scale signal, not sufficient proof of a shorter queue or savings.

## Assistance through closure

Employee Assistant aims to provide one entry point for help and actions. A request may be resolved with available information or need a specialist team. Outcomes depend on referral preserving context and reaching the right owner. A useful measure distinguishes received, resolved without referral, referred and reopened requests. Completed actions also need verification that they produced the authorised change.

Common access can reduce time spent finding internal documentation. An answer needs current policy and employee context. Outdated information can cause an incorrect action and a later query. Measurement should include corrections and extend beyond first-response time. Content has owners who must maintain it.

Actions require a clear responsibility boundary. Reading an instruction and changing a record are different activities. Deployment assessment benefits from knowing enabled actions, required approvals and identity records. The public report describes the product broadly. It does not establish that every action is available to every employee.

An alternative is improving the existing portal and request routing. If that resolves frequent questions cheaply, the assistant must demonstrate added value on complex cases. A trial can assign comparable requests to both paths and follow them through closure. Include employee time, support and content maintenance to avoid transferring work between teams.

An internal request can start with a simple question and end in an action requiring approval. The interface should make the responsibility change clear. Evaluation should identify the expected outcome, executed action and confirmation received. An answer describing an action without completing it can generate another request and additional support time.

First-contact resolution needs a follow-up window. If an employee returns to the portal for the same issue, the first closure may have been premature. Link contacts and distinguish new requests from reopenings. Comparison with the usual channel should use the same definition. Cost per durable closure includes work by all teams involved.

Internal documentation changes with policies and organisation. An owner must maintain sources and resolve contradictions. An assistant can make outdated content more visible than before. Evaluation should record unanswered queries and content corrections. These tasks have a cost even when they also improve the conventional portal.

Employee and support time can have different values. A tool may save minutes for many users and add specialist work for a few. Record both and apply rates appropriate to each role. An average rate can hide increased cost for the scarcest resource.

Cost per file can include operator time, quality review and exceptions. Each component should be valued once. If an incident moves to another team, its hours remain part of resolution cost. Shared technology needs an explicit allocation rule. An expansion decision should also show incremental cost, which may differ from fully allocated cost. Both measures can be useful when their purpose and boundaries are clear.

## The exception that vanishes in a summary

A client confirms an instruction subject to a condition in the last email. The summary retains the original instruction and drops the condition. A reviewer who sees only the summary might close the case in seconds. To catch this failure in a test sample, I would give a second reviewer the full thread in order and withhold the first reviewer’s conclusion.

The bank describes [LLM Suite](https://www.jpmorganchase.com/about/technology/blog/llmsuite-ab-award) as a workplace tool and separately discusses the [risks of granting agents access](https://www.jpmorganchase.com/about/technology/blog/frontier-ai). The example involves three permissions. Reading a file allows a summary. Updating its status changes the work queue. Sending an instruction could commit funds. Each transition warrants a separate test with a user who lacks the next permission.

[FINRA’s report](https://www.finra.org/sites/default/files/2025-12/2026-annual-regulatory-oversight-report.pdf#page=27) puts the use of summaries among its members in context. Its [notice on supervision](https://www.finra.org/sites/default/files/2024-06/regulatory-notice-24-09.pdf#page=1) and the [OCC’s revised guidance on model risk](https://www.occ.treas.gov/news-issuances/bulletins/2026/bulletin-2026-13.html) have different scopes. Neither establishes how JPMorgan handles this hypothetical case.

Suppose the team saves one minute per summary across a hundred files and each reopened file takes twenty minutes. Five additional reopenings erase the time advantage. An incorrect instruction can also cause losses even if the case closes on time.

{{ include_html("snippets/analisis-de-empresas/sp500/jpmorgan/decision.html", anim_shell="on") }}

## The bridge to the accounts

The Q3 2026 supplement reports net revenue of &#36;50,172 million versus &#36;46,427 million in Q3 2025. Noninterest expense was &#36;27,295 million versus &#36;24,281 million. Net income was &#36;15,305 million. These are consolidated firm figures. The movement includes many businesses and costs, so it cannot attribute a share to the AI work examined. [JPMorgan Chase · Q3 2026 10-Q](https://www.sec.gov/Archives/edgar/data/19617/000162828026069523/jpm-20260930.htm)

{{ include_html("snippets/analisis-de-empresas/sp500/jpmorgan/escala.html", anim_shell="on") }}

Noninterest expense includes personnel, technology and other operating items. Fewer manual checks can increase team capacity without reducing the aggregate. Increases elsewhere can offset savings. Financial contribution requires activity costs, comparable volume and evidence of avoidable expense or incremental revenue. The report does not reconcile the two cases on that basis.

Management can allocate shared investment across processes in several ways. Allocation by users reflects one aspect of usage and by requests reflects computing load. Neither measures business value alone. Expansion decisions should show incremental cost and a separate transparent allocation of shared costs. Profitability can change with the allocation rule.

Customer benefit may appear as shorter waits while the bank gains processing capacity. Quantifying both requires avoiding treating transfers as additional value creation. A bank assessment can focus on its resources and service quality. A joint assessment would need customer data absent from the public sources reviewed.

The income statement separates revenue, expense, provisions and income. Reported net revenue includes activities far beyond these workflows. Directly comparing an operating improvement percentage with total revenue lacks a defined economic link. Estimating impact requires identifying affected cost and applicable volume against a verifiable baseline.

The technology budget includes maintenance of existing systems, infrastructure and development. Some can benefit multiple businesses. Attributing the entire budget to AI would overstate specific investment. A project assessment should identify incremental outlays, recurring costs and shared resources. The announced budget is an annual expectation subject to execution and changing priorities.

Avoidable expense may fall later when staffing contracts are fixed. During that period value can be additional capacity. Analysis needs a horizon and explicit demand assumption. If capacity serves higher volume, value incremental contribution without also treating the same staff cost as removed.

The 10-Q and supplement verify scale and movement with explicit accounting definitions. Operational letter metrics have different frequency and scope. Useful comparisons preserve those boundaries. If the bank later publishes cost per case, check whether support, control and infrastructure are included before comparing with consolidated figures.

The employee-assistance trial needs to measure demand emerging after launch. Easier access can generate requests that previously went unmade. That activity may improve service and raise total cost. Valuation needs to distinguish new demand from requests shifted from other channels. Category-level comparison helps estimate the support capacity actually released. Employee time saved should be tracked separately from support-team time.

## Two economic tests

Suppose there are 10,000 monthly operations and two net minutes of work recovered per operation. That is about 333.3 hours. At &#36;45/hour of capacity, gross value is &#36;15,000. If tool, integration and control cost &#36;12,000 monthly, the balance is &#36;3,000. At one minute, value is &#36;7,500 and the balance −&#36;4,500. These are hypothetical assumptions without JPMorgan Chase internal data.

Break-even is 1.6 net minutes per operation under those assumptions. Include corrections and referred work. If capacity goes unused or does not reduce avoidable spending, financial value can be lower. Testing needs to establish control quality and time before valuing results. An available hour does not automatically equal an hour of expense removed.

{{ include_html("snippets/analisis-de-empresas/sp500/jpmorgan/coste.html", anim_shell="on") }}

For Employee Assistant, suppose 5,000 monthly requests, three net minutes recovered and &#36;40/hour. Gross value is &#36;10,000. With &#36;8,000 incremental cost, the balance is &#36;2,000. At two minutes, value falls to about &#36;6,667 and the balance to −&#36;1,333. Comparison should follow referred and reopened requests to estimate net time.

Assistant break-even is 2.4 minutes per request under these assumptions. A real trial should compare a sample of requests with the usual procedure at the same resolution quality. Employee and support time may carry different rates. If the tool shifts work between roles, value each separately.

In a transaction trial, the key assumption is net time after exception review. Each minute per operation represents about 166.7 monthly hours at 10,000 operations. At &#36;45/hour that is &#36;7,500 of capacity. The relationship permits volume and cost sensitivity. If tool cost rises with queries, recalculate the threshold with that dependency.

In the assistance example, &#36;8,000 includes assumed integration, support and control. The &#36;40/hour rate is illustrative. If recovered time mainly belongs to roles with lower opportunity cost, the balance falls. Estimate by role and request type. Break-even changes with volume and referral share.

Before-and-after comparison can coincide with training or rule changes. A phased rollout can observe groups still using the usual path. Group selection should avoid assigning the easiest cases first. If comparable populations are unavailable, results should be presented with that limitation.

Expansion needs quality limits as well as a balance. If faster processing coincides with more corrected decisions, expected cost may exceed capacity value. Include late corrections and escalations. An independently reviewed control sample helps estimate that risk. A trial can stop if the agreed criterion is not maintained.

Interpreting the quarter requires a consistent accounting basis. Reported net revenue includes businesses with different dynamics, and expenses can vary with compensation, activity and other factors. A small operational improvement may be hidden in that variation. A useful test would reconcile affected processes to expense lines, identify shared costs and avoid assigning every favourable movement to AI. Public accounts do not provide that reconciliation.

## JPMorgan turns AI access into a workflow question

JPMorganChase reports more than 500 AI use cases in production and 200,000 employees with access to LLM Suite. [Its Innovation Week account](https://www.jpmorganchase.com/about/technology/blog/innovation-week25) describes enterprise reach, while [the 2026 Tech Week account](https://www.jpmorganchase.com/about/technology/blog/jpmorganchase-2026-west-coast-tech-week-18th-annual-technology-innovation-symposium) describes governed software factories with reusable testing, security, observability and human approval for agentic engineering. Reach does not establish value per workflow. The next decision is whether general drafting and retrieval can connect to bounded tasks with validated data and accountable owners. Logins would be the wrong proxy for completed work.

The 2026 technology budget is approximately $19.8 billion. [The COO’s shareholder letter](https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/chief-operating-officer-letter-2025.pdf#page=1) places that spend alongside data foundations, AI-enabled operations and risk management. A central platform can reduce duplicate tool procurement and give control teams a common boundary. The alternative is business-unit deployment with local tools, which may move faster but raise integration and oversight costs. A shared environment is economical only if teams reuse models and connectors and demonstrate lower support or review work.

JPMorgan’s public account of AI use describes value in fraud, credit and personalization, where output feeds a defined decision. [JPMorgan’s Fence framework](https://www.jpmorganchase.com/about/technology/blog/fence-framework) also frames the gap between model capability and a reliable operating process. A coding or drafting assistant can help without taking authority over payments, customer outcomes or credit judgments. Compare task completion, reviewer time and error correction by role. If analysts spend saved minutes validating unsupported content, the efficiency claim disappears in net hours.

A rollout gate can begin with one repeatable internal task, a fixed baseline period and a human-reviewed sample. Record eligible tasks, completed outputs, rejected outputs, corrections, model and prompt versions, and support time. Tie a capacity claim to work actually redeployed or expense actually avoided. This matters when the platform is available to 200,000 people because a large access count can coexist with uneven use. Public figures do not disclose unique active users, workflow usage or a bank-wide causal P&L effect. Scale only when task-level quality and cost survive a matched comparison.

## Governance and conditions for expansion

For the assistant, permissions should match the employee and requested action. Records need to support review of information accessed and changes approved. Out-of-scope requests need a referral path. A common platform helps organise controls, while verifying their application requires evidence from the specific workflow.

Through 2028, useful signals would be time and cost per closed case at comparable quality, and resolved requests with reopening rates. Results should separate teams and versions. Rising late corrections or referrals warrant scope review. If the balance remains favourable after support and control, there is a basis for studying expansion.

{{ include_html("snippets/analisis-de-empresas/sp500/jpmorgan/resultado.html", anim_shell="on") }}

Responsible decisions retain traceability without exposing unnecessary information. Evaluation records can use controlled identifiers and restricted access. They should support discrepancy investigation and identify the version involved. Retention and access need policies appropriate to the data. Records alone do not establish that exceptions are reviewed or causes corrected.

Process owners need to distinguish model, data and interface errors. Each calls for a different response. Correcting a source may benefit several workflows and should be checked in them. If a rule is outdated, changing only generated text leaves the cause in place for the next case.

For a 2028 review, report coverage, quality and cost separately. Coverage describes cases entering the assisted path. Quality shows errors and corrections under common criteria. Cost includes staff, platform and support. Improvement in any one dimension needs reading alongside the others to decide whether deployment merits expansion.

The hypothesis remains testable. If checks fall at equal quality and capacity is used, operational improvement may be valuable. If errors or referred work rise, the balance can deteriorate. Public evidence identifies cases and reported measures. Process economics requires internal data unavailable in the letters and consolidated accounts.

Review governance requires owners for rules, models and decisions. An independent sample can check that fewer interventions do not hide errors. Retain versions, data available at the time and referral reasons. If transaction mix changes, prior results may cease to represent current risk. Expansion decisions should retain quality limits set by process owners.

[Explore all company analyses](../index.md)
