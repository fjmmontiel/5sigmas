---
title: Goldman Sachs · How it uses AI
seo_title: "Goldman Sachs AI use cases in software development and market research"
description: "How Goldman Sachs uses AI to implement software changes and prepare market summaries for internal teams."
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "The engineer sets the goal and guides the agent."
  - "Marquee AI combines research and data to answer a market query."
  - "The team can trace both claims and calculations."
---

# Goldman Sachs · A software change needs acceptance

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/laboratorio.html", anim_shell="on") }}

## A software change needs acceptance

An engineer receives a request to modify an internal application. She defines the expected result, reviews an implementation proposal and checks that tests cover the change. She can delegate part of the writing to an agent. Acceptance still needs evidence. This hypothetical scene makes the complete workload visible, including corrections after the first proposal. The useful unit is a change accepted under the repository’s criteria.

<figure>
  <img src="/assets/images/goldman-sachs/goldman-sachs.jpg" width="810" height="1440" style="width:100%;max-width:min(420px,32svh);display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Street-level view of Goldman Sachs headquarters">
  <figcaption>Goldman Sachs headquarters, photographed in 2024.<br><small><a href="https://commons.wikimedia.org/wiki/File:Goldman_Sachs_Headquarters_%2853876567922%29.jpg">Eden, Janine and Jim from New York City · Wikimedia Commons</a> · 2024-07-23 · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · Resized and recompressed</small></figcaption>
</figure>

Goldman Sachs describes assistants and agents in engineering and an internal market-research tool called Marquee AI. The first workflow produces software changes requiring review. The second brings information together to answer market questions. Both require traceability and human responsibility, while their outcomes and risks differ. Public sources describe mechanisms and limits in greater detail than unit costs. Expansion needs evidence for each workflow separately.

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/recorrido.html", anim_shell="on") }}

A software change can fail a reproducible test. A market summary can accurately reflect its source and still be out of date by the time the team uses it.

The expansion decision depends on whether cost per accepted change falls without deteriorating quality and whether a market answer can be verified with less work. Management describes a shift in the engineer’s role from executing specifications toward directing and supervising. That account does not publish accepted changes or defects by repository. The economic test below uses independent assumptions. [Goldman Sachs interview](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/how-ai-is-reshaping-the-workplace-at-goldman-sachs)

## Engineering guides implementation

The corporate interview describes a move from autocomplete tools to agents carrying out parts of implementation. Engineers set objectives and working guidelines. Management emphasises supervision and the firm’s rules. This is a description of workflow and direction, without quantified productivity by team. A specific repository may still need design, security and integration review before a change can be accepted. [Engineering interview](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/how-ai-is-reshaping-the-workplace-at-goldman-sachs)

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/avisos.html", anim_shell="on") }}

A request may be ambiguous about expected behaviour. If an agent implements the wrong interpretation, faster writing can increase rework. The engineer needs to clarify acceptance criteria and check the result against them. The cost of specifying the task belongs to the process. Measurement should record elapsed time from request to acceptance and active hours for each participant. A change awaiting a reviewer can have a long duration with little active work.

Review can identify integration problems that an isolated test misses. A small change in a shared function may affect several services. Evaluation needs to classify changes by scope and criticality before comparing routes. Test results provide partial evidence. The history after integration reveals defects and recovery work within a common observation window. Recent changes have less follow-up and should be counted separately until they reach that window.

## What can block a change that passes the tests?

Goldman Sachs describes engineers setting guidelines for coding agents and reviewing how they implement a request. [The interview transcript, page 7](https://www.goldmansachs.com/pdfs/insights/goldman-sachs-exchanges/how-ai-is-reshaping-the-workplace-at-goldman-sachs/transcript.pdf#page=7) describes a role shift, not an acceptance rate. A useful prototype still needs technical tests and an owner’s decision.

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/umbral-operativo.html", anim_shell="on") }}

An internal request arrives with a goal, permissions and constraints. The agent proposes changes. The engineer examines the diff, runs tests and checks effects on data and neighbouring systems. If a critical condition fails, they reject the proposal and record why. If it passes, the change owner decides whether to approve, deploy or request another review.

The example compares one hundred proposed changes across three hypothetical outcomes. In A, 80 pass tests and 70 are approved. In B, 55 pass and 40 are approved. In C, 20 pass, but a security test fails and all are rejected until it is fixed. Code volume is not the outcome.

Evaluation should follow each change from instruction to approval and production. Measure specification, generation, review, test execution, correction, later incidents and rollback hours. A green test does not prove a business rule is correct. Rejection is valuable when it prevents a production defect, but the work it creates belongs in the cost.

Comparisons should use changes of similar risk and size, with acceptance rules set in advance. Record who writes guidance, who reviews output and who authorises deployment. Access and test data must be bounded. An agent editing financial reports needs different controls from one changing internal documentation.

If 70 of 100 proposals pass and are accepted, the trial can expand with audit and follow-up. If only 40 are accepted, the team should locate rejections caused by instructions, architecture or quality. If a security test fails, reject even when the rest of the code works. That case shows why oversight cannot be reduced to a final formal sign-off.

The interview confirms Goldman Sachs’ stated guidance and supervision, not measured productivity. An economic decision would measure cost per accepted change after review, rework and defects. If coding time falls but correction or production risk rises, there is no net capacity released. The timeline makes the rejection point and decision owner visible.

## Marquee AI prepares a verifiable synthesis

In a capital-markets discussion, Goldman Sachs describes Marquee AI as internally available at the time. A question is broken into research topics and can retrieve reports, trading-floor commentary and Market View analytics. The response brings those materials together and may incorporate auditable calculations. The source describes an intention to link claims to documents or calculations. It does not publish a measured accuracy rate for all queries. [Marquee AI](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/building-ai-systems-for-capital-markets)

A team may ask what changed in a variable over a period. The answer needs to retain each datum’s date, unit and provenance. Two sources may use different definitions. A general link helps locate a report, but verifying a claim requires the passage or calculation that supports it. A reviewer can record discrepancies and return the answer for correction. The time spent tracing evidence belongs in the cost of a usable response.

The interview stresses that a convincing answer may contain claims that are difficult to verify. The team describes specific work to ground sentences and calculations. A favourable demonstration does not establish reliability on days with incomplete data or different permissions. Measure supported claims over checkable claims and record unanswered questions. Abstention can be appropriate when evidence is insufficient. Report the answered share alongside accuracy so a tool cannot appear reliable merely by refusing difficult questions.

## From demonstration to operational use

The 2025 annual report describes AI initiatives within the firm’s strategy. Availability of general assistants and the existence of engineering agents do not establish that every repository uses the same workflow. Evidence for each case needs a date. The 2026 interview offers a later account of engineering, while Marquee AI is described as internal in the source reviewed. [Annual report](https://www.goldmansachs.com/investor-relations/financials/current/annual-reports/2025/annual-report.pdf) · [Interview](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/how-ai-is-reshaping-the-workplace-at-goldman-sachs)

Deployment can start with lower-risk tasks and expand after results are reviewed. The owner needs to identify included repositories, change types and tool versions. A count of enabled users expresses access. Completed tasks show use and accepted changes show a later outcome. Interpreting trends requires retaining all three populations and their periods. A change in the proportion of routine tasks can alter the average even when performance within each category is unchanged.

In markets, scope can vary with rights to research, commentary and vendor data. A user may access the interface without having rights to all data. Evaluation should test equivalent questions under different permissions. Outputs need to retain restrictions when moved into a document or email. A correct answer that exposes information outside the permitted scope fails acceptance. The owner should retain an auditable record of which sources were available for each reviewed query.

## What the accounts show

Goldman Sachs recorded net revenues of &#36;58,283 million in 2025 versus &#36;53,512 million in 2024. Net earnings in 2025 were about &#36;17,180 million. Consolidated figures include markets, banking and asset and wealth management. The account reflects client activity, market conditions and costs of many functions. It does not identify returns from engineering agents or Marquee AI. [Annual report](https://www.goldmansachs.com/investor-relations/financials/current/annual-reports/2025/annual-report.pdf) · [FY2025 results](https://www.goldmansachs.com/pressroom/press-releases/2026/2026-01-15-q4-results)

In Q3 2026 net revenues were &#36;18,679 million and net earnings &#36;5,294 million. Annualised return on common equity was 18.7%. The video uses the exact net-revenue figure from the 8-K. These quarterly figures establish firm scale. ROE uses equity as its denominator and has no direct relationship with the cost of reviewing code. [Q3 results](https://www.goldmansachs.com/investor-relations/financials/8k/2026/8k-10-13-26.pdf)

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/capital-publicado.html", anim_shell="on") }}

A technology account should distinguish fixed spending, cost per task and review work. Licences and infrastructure may be shared across teams. Expansion depends on incremental spending and available capacity. An allocated shared-service cost can differ from avoidable spending. Evaluation should state whether it measures the economic value of work or cash outflow. A released hour creates capacity and may have no immediate effect on payroll.

## An economic test per accepted change

Suppose there are 100 comparable changes monthly. The usual route requires six hours per change at &#36;100 an hour, plus eight rework incidents at &#36;500 each. The assisted route requires four initial hours per change, &#36;10,000 in monthly operation and &#36;500 per subsequent incident. These are hypothetical assumptions, unrelated to Goldman Sachs’ actual costs. Both routes must meet the same acceptance and quality criterion. Initial hours include author and reviewer work.

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/coste.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/escala.html", anim_shell="on") }}

Baseline cost is 100 × 6 × 100 + 8 × 500 = &#36;64,000. Proposal cost is 100 × 4 × 100 + 10,000 + 500n = &#36;50,000 + 500n. With 20, 28 or 36 incidents, cost is &#36;60,000, &#36;64,000 or &#36;68,000. Savings are &#36;4,000, zero or −&#36;4,000. Break-even occurs at 28 incidents. Each incident represents additional work outside the initial hours. The count covers events within the same follow-up period.

The test can assign eligible tasks to both routes and compare hours to acceptance, incidents and severity. If assistance changes the mix of accepted changes, rejected or abandoned work also needs counting. An independent limit on significant defects can stop the test despite a positive balance. Follow-up should capture late rework. If savings disappear after including it, the economic hypothesis fails. A stable observation period makes the result reproducible.

## A change that passes tests and breaks a report

A team updates a function returning amounts. The interface still delivers a number, now in units instead of thousands. A format check accepts it. The first report summing those values inflates a line item a thousandfold.

Goldman Sachs accounts of its [API platform](https://www.goldmansachs.com/alumni/spotlight/2026/sameer-punde-managing-director-in-engineering) and [engineering work](https://www.goldmansachs.com/careers/blog/engineering-at-gs-a-boomerang-story) give context to dependencies between teams. To assess an AI-generated proposal I would ask for a test covering a downstream report with known inputs and output. I would store the unit alongside the expected figure.

As an external comparison, GitHub documents [code review](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review) separately from [repository metrics](https://docs.github.com/en/copilot/reference/copilot-usage-metrics/repository-insights-metrics). Those references help design a measurement without assuming which products individual bank teams use.

In a trial of a hundred changes, ninety pass initial review. If six of those need a later fix and each fix takes two hours, twelve hours are lost. I would compare that cost with writing time saved across all hundred attempts.

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/decision.html", anim_shell="on") }}

## Verifying a market answer

For Marquee AI, the unit can be a query with a defined universe, date and purpose. A specialist prepares relevant sources and a reference answer. The reviewer measures search, checking and editing time. A short synthesis may require verification of several claims. If the answer enters a later document, the additional adaptation and review work should be identified. The same quality criteria should apply to the existing search and analytics workflow.

A test can separate supported claims, unsupported claims and outdated data. Documentary accuracy is calculated over checkable claims. Coverage needs a set of relevant sources defined by experts. A system can correctly cite one report while omitting another that changes the conclusion. Questions with conflicting or incomplete data show when a user needs to expand the search. Record abstentions and unanswered queries in the denominator of attempted work.

Calculations need their own controls. An answer can use a correct datum with the wrong unit or apply an operation to incompatible periods. The reviewer can reproduce the calculation from identified sources. Evaluation should also check access restrictions. Explanation quality and authorisation to use its data are different conditions for acceptance. An audit trail should retain the query, source dates and calculation version under the applicable retention rules.

In engineering, a work record can separate design, generation, review and correction hours. Elapsed time from request to acceptance includes waiting. If an agent produces several proposals before one is accepted, all consume resources. Cost should include failed attempts. Measurement limited to the final change would omit work needed to reach it. Retain the link between the request and its proposals. A request can end without an accepted change, and its cost remains part of the cohort.

Repository mix affects the result. An interface change may require coordination with other teams, while a local correction can be reviewed quickly. Comparing averages across those groups would attribute differences in the work to the tool. The owner can define categories before the trial and report results by category. Expansion estimates should apply those results to the expected mix of tasks. Changes to shared components may need a distinct review window.

A change test needs subsequent defects recorded under common criteria. An incident may have multiple causes and affect several services. Attribution to a modification needs review evidence. Where it cannot be established, it should remain uncertain. A short follow-up favours recent changes. Reporting how many changes have completed the window and how many remain under observation makes the denominator visible. Severity should be reported alongside event counts.

Cost review can identify the bottleneck. If writing takes fewer hours but the review queue grows, delivery time may stay unchanged. Reviewer capacity then becomes a constraint. Expansion may require training or checking tools. The account should include those costs before valuing new licences. The team can compare waiting time, active hours and accepted changes. If demand is limited, released capacity may not translate into additional useful deliveries.

In the economic model, &#36;500 per incident represents work after initial hours. If initial review already includes some of that work, double counting needs to be avoided. Real incidents may vary greatly in severity. An extension can use costs by category and an independent limit for significant failures. The calculated break-even depends on uniform assumptions. A positive balance cannot override a failed quality criterion.

In markets, a query may need data from different dates and vendors. The reviewer can first check whether sources cover the same universe. A daily figure and a monthly series need different treatment. The answer should make the period visible. If the user changes the question, retaining the evaluated version makes the check reproducible without confusing two queries. A revised question should be counted consistently in the workload.

Answer evaluation can use common queries and difficult cases selected by specialists. Common queries help estimate workload. Difficult cases help detect rare failures. Results should be reported separately when the sample deliberately oversamples exceptions. Mixing them without weighting can produce a rate that does not describe actual use. The test needs correctness criteria defined before answers are reviewed. Reviewers can document disagreements and the process for resolving them.

The internal availability described for Marquee AI defines the evidence’s scope. Extending it to clients appears as a future direction in the discussion. An extension would require assessing distribution rights, controls and external user experience. An internal test cannot automatically be transferred to that setting. The source also publishes no accuracy rate by question type or cost per approved answer. The business case needs to identify who will review outputs in each environment.

The markets account can separate shared infrastructure, marginal query cost and validation time. A user who asks several times before getting a useful answer generates work and consumption on each attempt. Counting only the final query understates cost. Define a work session and link its attempts. Cost per approved answer uses all cohort spending as the numerator and answers meeting criteria as the denominator. Report the share of sessions ending without an approved answer too.

A governance review can examine which changes require human approval and who can stop a tool’s use. In engineering, repository owners retain acceptance criteria. In markets, information owners maintain permissions and conditions of use. Incidents need reporting and a decision record. Maintaining these functions requires capacity and forms part of service cost. An expansion should state the conditions under which work returns to the existing process.

Changes in models and sources can alter outcomes without changing the interface. A stable task sample helps compare versions. Recent cases are also needed to detect changes in work. A review should record regressions and improvements over comparable periods. If a version worsens on critical tasks, the owner can limit use while investigating the cause. The record should identify the affected scope and the evidence required to restore it.

An expansion decision can proceed by groups with verifiable outcomes. For each group, record eligible volume, actual use, approved work and subsequent quality. Differences between teams may reflect prior experience or task mix. Before-and-after comparison needs to document those changes. When evidence is weak, expanding the sample can be more useful than expanding deployment. The owner can set a date for the next review and specify the evidence needed.

A change specification can include examples of expected behaviour and cases that must be rejected. Engineers need to check whether the proposal satisfies those conditions. A test generated alongside code can repeat the same mistaken interpretation. Independent review of the criteria helps detect that problem. The cost of preparing criteria belongs in both routes. A test that passes establishes only the behaviour it covers.

An agent may produce several iterations for one request. Each attempt consumes capacity and may require review. To calculate cost per accepted change, the team sums work on completed, rejected and abandoned requests in the period. If some work remains open at cutoff, it should be shown separately. Otherwise comparison can favour a route leaving more corrections pending. The same completion rule should apply to both cohorts.

Follow-up can distinguish defects found before and after integration. The former affect review cost and the latter may create operational incidents. Recording both prevents reduced initial time from hiding recovery work. If an incident has several causes, attribution should be documented. A small sample may provide little evidence about rare serious events. The decision can retain a separate stop condition for those events.

Sensitivity in the example changes with the cost per incident. If later incidents require more time than assumed, break-even arrives sooner. If some work was already counted, there is a risk of duplication. The owner can review a sample of incidents and estimate incremental cost. The calculation can then be repeated by severity category and change volume. A category with major impact may need an independent quality limit.

A tool comparison should include a conventional engineering alternative. Better tests and documentation may reduce review work without changing how code is written. If a team introduces both improvements at once, attribution becomes difficult. A staged test can record what changed in each period. Differences in tasks and experience should accompany the result. The aim is to identify which investment changes the cost of accepted work.

For a market query, the source set may vary with query time. Data published later can change a previously correct answer. Evaluation needs the reference time and version of each source. If a calculation is requested, retaining inputs and the operation also helps. A reviewer can then check whether a discrepancy comes from data, formula or interpretation. The record needs to follow applicable retention and access rules.

Synthesis coverage requires identifying relevant sources the reviewer expected to find. A broad question may have several legitimate interpretations. The evaluator should record those disagreements and clarify the query’s purpose. If the reference is built after seeing the answer, it may favour that answer. A set of questions prepared in advance supports repeatable comparison. Include queries that should remain unanswered because information is insufficient.

A user may need to turn a synthesis into a document for another audience. That adaptation introduces a second review of facts and permissions. An internally approved query does not itself authorise sending its data to a client. The workflow should identify who approves communication and which sources can be shared. The cost of checking depends on the destination and applicable rules. Internal review results cannot establish external readiness.

Cost per useful query needs to include attempts that did not produce an approved answer. If a user repeatedly reformulates a question, each attempt belongs to the session’s cost. The share of completed sessions helps interpret the average. A tool can give fast answers while increasing verification work. Recording both times shows where human effort is concentrated. A useful comparison also includes the existing search route.

Management describes changing responsibilities in engineering. That account raises a need for training and supervision. A team can assess how long an engineer needs to review a proposal and detect significant errors. Initial training and subsequent reviews incur costs. Released capacity can be used for more deliveries if demand exists. Its value requires checking that those deliveries meet team objectives. Payroll savings require evidence of spending actually avoided.

Reading an improvement requires identifying who receives the benefit. An author may finish sooner while a reviewer spends more hours checking the result. An account by role exposes that transfer. If total work falls and quality holds, there is evidence of released capacity. Turning it into cash savings requires identifying spending that can be avoided. If the team uses the time to deliver more changes, the value and demand for those deliveries should be measured.

A market-answer review can distinguish a reproducible calculation from interpretation of the result. Two analysts can accept the same calculation and disagree on its meaning. The review record should retain that difference. An accuracy measure mixing facts with judgement makes errors harder to locate. For the test, identify checkable claims and document interpretations subject to professional judgement separately.

## Control starts before the first agent

Goldman Sachs’ 2025 earnings presentation identifies six One Goldman Sachs 3.0 workstreams: client onboarding and KYC, vendor management, regulatory reporting, lending, enterprise risk management, and sales enablement. It also sets aims to automate error-prone workflows, improve data lineage, and simplify processes. These priorities map tasks whose errors have different consequences. This list maps work whose errors have different consequences. A business report summary can be corrected before it is sent; a KYC omission or misattributed risk figure can block a relationship or distort a control. A trial should assign owners by error type instead of judging every workflow with one productivity figure. [six One GS 3.0 workstreams](https://www.goldmansachs.com/pressroom/press-releases/current/pdfs/2025-q4-earnings-results-presentation.pdf#page=14)

The 2025 earnings presentation describes aims that include simplifying processes, automating error-prone workflows, accelerating AI adoption, and improving data lineage. These are design goals, not outcomes already achieved. To verify progress, record every change a tool proposes, the source record behind it, and the person who accepts or rejects the recommendation. If a correction disappears as it passes through an agent, an audit should reconstruct what changed and why. [AI for coding and customer service](https://www.goldmansachs.com/insights/articles/what-will-it-take-for-companies-to-capitalize-on-the-rise-of-ai)

Goldman Research says companies are starting to use agents to synthesize real-time data and support client engagement as well as productivity. The same analysis identifies cybersecurity and trust challenges. This broader purpose also adds control work: a tool that prepares an interaction should show where each detail came from and should not send messages or instructions before human review. [agents executing task sequences](https://www.goldmansachs.com/insights/articles/ai-agents-to-boost-productivity-and-size-of-software-market)

In an interview about AI and work, Goldman’s CIO described coding and customer service as areas where outcomes can be checked more clearly. That does not justify extending the same result to credit judgment or client relationships. Each process needs an acceptance condition defined before the trial, such as a successful build, a complete file, or an identified market datum. The evaluation unit should be a completed and accepted task, not a suggestion generated. [executive accountability for AI adoption](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/goldman-sachs-chairman-and-ceo-david-solomon-on-ai-implementation-accountability-and-jobs)

Goldman Research distinguishes agents that can perform sequences of actions with less intervention from assistants that produce responses from data. Its software study says effects depend on a stable platform, contextual memory, and the ability to respond to an environment. Inside a bank, those capabilities widen the control surface. I would start with bounded information retrieval and human review, then allow follow-on actions only when permissions, evidence, and reversal are explicit. [agents synthesizing client interactions](https://www.goldmansachs.com/insights/articles/ai-agents-go-beyond-productivity-to-drive-client-engagement)

David Solomon’s discussion of accountability adds an organizational condition. Goldman has used models on trading platforms for nearly two decades and maintains human accountability around them. That is a governance reference for newer work, although it does not show that every agent already has the same control. Before expansion, a committee should require a decision log, an escalation route, and a comparison with manual work. Without those three facts, the automation claim does not establish a better customer outcome.

## Governance and signals through 2028

Through 2028, useful evidence would be a series of accepted changes with design, review and correction hours, plus later defects. For Marquee AI, time to a verified answer, source coverage and compliance with access restrictions matter. Results should be separated by task and version. An average improvement may hide deterioration in critical components or questions with incomplete data.

{{ include_html("snippets/analisis-de-empresas/sp500/goldman-sachs/resultado.html", anim_shell="on") }}

An engineering alternative is improving existing templates, libraries and tests. In markets, search and analytical tools may remain suitable for familiar questions. The comparison needs the same scope and quality criterion. The firm can focus use where synthesis adds measurable value and retain simple routes where they complete the task at lower cost.

The conclusion requires outcomes observed after review. The interview documents a direction of work and the Marquee source explains an answer workflow. Accounts establish business scale. The cost example shows how rework can consume initial savings. The next decision depends on error rates, complete times and actual costs for each group.

## Sources and scope

[Goldman Sachs, AI and workplace interview](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/how-ai-is-reshaping-the-workplace-at-goldman-sachs)

[Goldman Sachs, Marquee AI for capital markets](https://www.goldmansachs.com/insights/goldman-sachs-exchanges/building-ai-systems-for-capital-markets)

[Goldman Sachs, 2025 annual report](https://www.goldmansachs.com/investor-relations/financials/current/annual-reports/2025/annual-report.pdf)

[Goldman Sachs, Q3 2026 results](https://www.goldmansachs.com/investor-relations/financials/8k/2026/8k-10-13-26.pdf)

[Goldman Sachs, FY2025 results](https://www.goldmansachs.com/pressroom/press-releases/2026/2026-01-15-q4-results)

**Research cutoff** 21 December 2026. Scenes and simulations are hypothetical.

[Explore all company analyses](../index.md)
