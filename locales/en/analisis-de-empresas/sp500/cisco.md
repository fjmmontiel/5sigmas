---
title: Cisco · How it uses AI
seo_title: "Cisco AI use cases in sales forecasting and support escalation"
description: "How Cisco uses AI to review its sales pipeline and decide which support cases to resolve or escalate."
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "MyAgent brings sales information together for pipeline reviews."
  - "In support, case context can travel with a request to engineering."
  - "Cisco reported 25% to 30% faster resolution than through traditional channels."
---

# Cisco · How it uses AI

{{ include_html("snippets/analisis-de-empresas/sp500/cisco/laboratorio.html", anim_shell="on") }}

**Research cutoff:** December 21, 2026.

## A sales decision and a support case

A seller preparing for an enterprise customer meeting needs to reconstruct what the customer has committed to buy, what changed since the last review and who participates in the decision. An opportunity marked as committed in the forecast can face a delayed close after a pending conversation, even before the sales record changes. Cisco quotes Splunk staff who previously gathered information from several systems to find changes and risks. MyAgent helps prepare questions and follow-ups. The sales team still decides whether to amend the forecast. [Cisco · MyAgent](https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2026/m12/an-ai-super-agent-for-90-000-employees-cisco-doing-it.html)

<figure>
  <img src="/assets/images/cisco/cisco.jpg" width="1280" height="651" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Building 10 at Cisco’s San Jose campus">
  <figcaption>Building 10 at Cisco’s San Jose campus in 2006. Corporate context for the sales and support analysis.<br><small><a href="https://commons.wikimedia.org/wiki/File:Cisco_Systems_Headquarters_%28Building_10%29%2C_Cisco_San_Jose_Main_Campus.jpg">Travis Wise · Wikimedia Commons</a> · 2006-05-26 · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · Resized and recompressed</small></figcaption>
</figure>

In support, a similar situation begins when a customer seeks help inside the product. Contextual guidance can orient a familiar task and the assistant can answer questions about it. If the problem requires intervention, the case reaches technical staff with its context. The outcome depends on that information being sufficient and reaching the right person. A quick answer that makes the customer explain the problem again can consume more time than a well-prepared escalation from the start. [Cisco · CX Engineering](https://blogs.cisco.com/cisco-on-cisco/how-cisco-architected-ai-driven-support-and-validated-against-industry-benchmarks)

{{ include_html("snippets/analisis-de-empresas/sp500/cisco/recorrido.html", anim_shell="on") }}

In a sales opportunity it matters who takes the next step. In an incident it also matters how soon the specialist receives enough context to act.

These two paths expose a concrete Cisco decision. In sales the question is what it costs to prepare a reliable pipeline review. In support it is what it costs to close an incident without recurrence. Model request volume describes platform activity, while revenue and profit describe the whole business. None of those measures alone reveals savings in the workflows examined here.

The investigation focuses on tools Cisco uses in its own work and the support operation it provides to customers. The boundary matters because a customer improvement can require more internal work. Better guidance may avoid a contact, but it may also move a check previously performed by an engineer to the customer. Evaluating both sides requires observing case outcomes, customer time and staff effort, including subsequent contacts.

Reviewing an opportunity has an opportunity cost. A team with hundreds of records may spend much time locating irrelevant changes and little checking the opportunities with greatest exposure. A tool prioritising recent signals could change that allocation. To determine whether it helps, observe which signals sellers use and which opportunities remain outside the review. The number of generated questions does not reveal whether a material risk was detected in time.

Support has a different constraint. An apparently simple incident can require a specialist if it affects an unusual configuration. A policy rewarding only self-service could delay escalation of such cases. An evaluation should record the first severity signal, handoff time and time to resolution. This distinguishes a reduction in repetitive work from a transfer of work to customers who eventually need the technical team.

A pipeline has two calendars. The expected close date helps plan revenue and the next interaction date helps organise sales work. A tool can identify a next step without resolving uncertainty about closing. A review should preserve both dates and record why they change. This can reveal whether the tool speeds preparation or simply moves decisions to a later date.

The comparison has two users with partly different interests. The seller wants a relevant conversation and the sales manager needs a defensible aggregate forecast. A note useful for a meeting may contain details that should not influence close probability. Define which output feeds each decision and check whether owners use it accordingly.

## From BridgeIT to MyAgent

Cisco dates BridgeIT to fiscal 2024 and associates it with Webex. It later developed Circuit as a base for AI assistance and governance. The FY2026 annual letter says Circuit supported more than 295 million requests to large models during the year. One person can generate many requests and one task can require several. The figure does not identify unique users, hours saved or correct decisions. It also provides no split between sales and support. [Cisco · FY2024 Purpose Report](https://www.cisco.com/c/dam/m/en_us/about/csr/esg-hub/_pdf/CSCO-008_2024_Purpose-Report_v66_ADA.pdf#page=25)

MyAgent was introduced in August 2026 as an assistant for about 90,000 employees. Cisco describes connections to workplace applications including Salesforce, Outlook and Webex. Announced availability defines a potential population. Sales adoption would require active sellers, review frequency and the share of opportunities reviewed. Dividing annual Circuit requests by the MyAgent workforce would mix platforms and periods, while also including work outside sales. [Cisco · MyAgent](https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2026/m12/an-ai-super-agent-for-90-000-employees-cisco-doing-it.html)

{{ include_html("snippets/analisis-de-empresas/sp500/cisco/avisos.html", anim_shell="on") }}

In the technical assistance centre, TAC, Cisco was already describing an assistant supported by Splunk for observing its operation in 2025. The publication explains that observability helps engineers follow workflows. This is operationally relevant because a failure can occur in context retrieval, response generation or handoff. Logs can help investigate those stages, although their existence alone does not establish that an answer resolved the problem. [Cisco · TAC and Splunk](https://blogs.cisco.com/cisco-on-cisco/scaling-the-cisco-ai-assistant-for-support-with-splunk)

The sequence shows an evolution of tools and channels. It is not a uniform experimental series. BridgeIT, Circuit, MyAgent and embedded assistance serve different purposes. To evaluate transitions, the unit of work and comparison population should remain consistent. Model requests can rise while closed cases fall if queries are repeated because context is missing or answers are insufficient.

A changing tool also changes historical comparisons. When a company introduces assistance, it often changes instructions, training and information access. An improvement observed after launch could come from any of these changes. Deployment reviews should retain assistant version, activation date by team and available sources. An early-adopting team may have a different portfolio from one still using conventional reports.

Announced scale raises a denominator question. If the eligible population includes engineering, administration and sales, its size helps describe deployment breadth. Evaluating the sales process requires identifying people who actually review opportunities. A person consulting the tool monthly and another using it daily may both count as active under some definitions. A useful measure would state the time window and minimum activity required.

Moving from a messaging assistant to an agent connected to applications adds a permissions question. Reading a document and changing a record are different actions. A public description of connections does not confirm that all actions are enabled for every user. An internal evaluation should inventory allowed actions, approvals and sources consulted. The existence of an integration does not establish its operational scope.

Activity records can change when instrumentation changes. More requests can reflect more tasks, more steps per task or retries. Studying a trend would require a stable event definition and a way to group events by task. Cisco publishes an annual Circuit total. Without those details, the figure describes scale and cannot establish productivity.

## A promise that survived renewal

An account renewed in October. A sales summary retrieves a discount from the earlier agreement and the expiry date from the new one. Each detail has a valid source. Combined, they describe an offer the customer never signed.

Cisco documents the [early use of BridgeIT](https://blogs.cisco.com/our-corporate-purpose/how-cisco-leverages-ai-for-impact-fy24-purpose-report) and its evolution towards [MyAgent](https://blogs.cisco.com/news/my-agent-and-the-rise-of-ambient-intelligence-ciscos-next-step-in-enterprise-ai). To evaluate meeting preparation I would test accounts with renewals, amendments and rejected proposals. I would ask the salesperson to identify the document and effective period supporting each term on the brief.

## What happens in each review

In a sales review, the starting point is an opportunity with an amount, expected date and status. A seller can ask what changed since the previous review and prepare questions for the customer. Utility depends on separating recorded facts from inference. If a note mentions a future meeting, the system should not turn it into confirmation of a purchase. The seller needs to check the source before changing the commercial commitment.

Suppose an opportunity depends on budget approval. The CRM retains a closing date and a recent email says the committee has yet to decide. A useful review flags the discrepancy and suggests asking about timing. A flawed review interprets the CRM date as proof of approval and drafts an overconfident follow-up. This example is hypothetical. Cisco does not publish this case or a MyAgent interpretation error rate.

In support, in-product guidance knows where in the journey the customer requested help. The assistant can direct the customer to relevant documentation and collect context for the case. Cisco describes a common foundation connecting self-service with engineering. For the handoff to work, context must show what was tried and what remains wrong. A lengthy description that omits the main symptom makes subsequent work harder.

Cisco reports more than 25,000 weekly in-product self-service workflows and resolutions 25% to 30% faster than traditional paths. The first number counts workflows without establishing how many distinct incidents were resolved. The second compares times according to the company. The publication does not provide a randomized assignment or a decomposition separating model, guidance and handoff. It also does not justify automatically converting speed into cost savings. [Cisco · CX Engineering](https://blogs.cisco.com/cisco-on-cisco/how-cisco-architected-ai-driven-support-and-validated-against-industry-benchmarks)

Pipeline analysis requires resolving identity differences. A customer may appear under different names in sales records and communications. If a tool groups messages from the wrong account, the summary can sound coherent and remain incorrect. A practical check reviews a sample of answers alongside their references and verifies that each source belongs to the right opportunity. It should also count answers requiring manual searches for missing documents.

For an engineering handoff, a short record may be more useful than a full conversation if it preserves product, version, symptom and actions already attempted. Context selection should avoid unnecessary data. An engineer needs enough information to continue and the ability to request more when required. Cisco describes continuity across the journey, but the sources reviewed do not quantify the separate effect of each field on resolution time.

A support case can cross several channels before closure. If the first attempt occurs in the product and the second by phone, both need linking to measure the whole journey. Identification can be difficult when the person contacting support changes. A manually reviewed sample could estimate how many contacts are lost when records are joined. The goal is to prevent a channel change from appearing as an additional resolution.

Contextual documentation has value of its own. It can tell a user what information to collect and which routine checks to make before requesting help. A trial removing both documentation and the model would not identify the model’s contribution. A more informative comparison would retain guidance and escalation in both groups and vary generative assistance. It could show whether understanding improves or extra checking work appears.

## Permission sets the agent’s boundary

Cisco presented MyAgent as a proactive, secure internal agent for an announced population of 90,000 employees. Its [MyAgent account](https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2026/m12/an-ai-super-agent-for-90-000-employees-cisco-doing-it.html) describes an evolution from Circuit but reports no active use, completed tasks or errors. Available reach does not show that the agent can execute every workflow. The core decision is what it may read, what it may prepare and which action needs explicit human permission.

{{ include_html("snippets/analisis-de-empresas/sp500/cisco/umbral-operativo.html", anim_shell="on") }}

A request may ask for an internal policy, a response draft or a system update. For a read-only query, MyAgent retrieves an approved source and identifies the document. To prepare a change, it should show the proposed edit and target system. Before saving, sending or opening a case, it checks permissions and asks for authorization under the workflow. If permission is withdrawn, the agent stops acting and keeps the request for handoff. A fluent response does not replace authorization or access control.

The chart is hypothetical and compares minutes per task to prepare an output and complete human control. The states are different permissions, not Cisco rates. An information query needs retrieval and source checking. An internal draft adds review by the content owner. An action with effects outside a personal workspace needs extra authorization and may be rejected if permission is missing. The example shows why available tasks do not equal safe automation: review and escalation are part of total time.

To evaluate MyAgent, Cisco would need enabled population, active users, requested, completed, rejected and escalated tasks, plus net time saved and errors by permission type. The 90,000 employees are not a usage denominator. BridgeIT, MyAgent and support should be measured separately, with human reviews, corrections, data exposure and integration cost. A prepared task that is never approved should not count as a completed action.

Progress should require least-privilege access and a record of identity, source, proposal and approver. If a person revokes permission, the workflow stops immediately. If an action changes an external system, a traceable human confirmation must exist. Evidence that could change the thesis would show more tasks resolved within these controls, lower net time and no increase in errors or exposure. Until then, the announced rollout establishes potential reach, not measured productivity or operational safety.

## When support work begins

The [technical services guide](https://www.cisco.com/c/en/us/support/web/tac/technical-services-resource-guide.html) and [case creation instructions](https://www.cisco.com/c/en/us/support/docs/instructions-guides/220312-open-a-tac-support-case-for-fast-dedica.html) suggest asking what information the receiving team needs. The [Webex AI Agent transparency note](https://trustportal.cisco.com/c/dam/r/ctp/docs/white-paper/collaboration/ai-transparency-webex-ai-agent-technical-note.pdf#page=1) describes a particular product. Its conditions cannot simply be transferred to the internal sales tool.

In this example, preparing a case falls from fifteen minutes to five. Each return for missing information adds twenty minutes. Across forty cases, twenty extra returns use all the time recovered. I would check the first useful exchange with the engineer alongside the opening time.

{{ include_html("snippets/analisis-de-empresas/sp500/cisco/decision.html", anim_shell="on") }}

## What the accounts show

Cisco sells networking infrastructure, security, collaboration and services. Consolidated accounts put experiments in context while offering no attribution of a share of earnings to them. In the quarter ended October 24, 2026, revenue was &#36;18.5 billion and GAAP net income was about &#36;4.6 billion. GAAP gross margin was 63.7%, versus 65.5% in the comparable quarter. The change includes business mix and other factors. [Cisco · Q1 FY2027 10-Q](https://www.sec.gov/Archives/edgar/data/858877/000085887726000185/csco-20261024.htm)

{{ include_html("snippets/analisis-de-empresas/sp500/cisco/escala.html", anim_shell="on") }}

Year-on-year revenue growth was 24% and product growth was 32%. Cisco reported 43% growth in Networking. These figures describe broad commercial categories. They do not measure how many customers purchased because of a MyAgent-prepared conversation or how much support saved. Linking revenue growth to sales assistance would require comparisons of similar opportunities and controls for buying cycle, product and customer size. [Cisco · Q1 FY2027 10-Q](https://www.sec.gov/Archives/edgar/data/858877/000085887726000185/csco-20261024.htm)

{{ include_html("snippets/analisis-de-empresas/sp500/cisco/capital-publicado.html", anim_shell="on") }}

In sales, released time can go to more conversations or better preparation for existing ones. Its economic value depends on demand and on saved time not being consumed by checking answers. If a seller earns a fixed salary, an available hour does not automatically reduce expense. It can increase capacity or improve quality. Turning it into financial benefit would require evidence of realized incremental margin or avoidable expense with a defensible causal link.

In support, cost per case should include model queries, infrastructure, content maintenance and engineering time. Reopenings and customer effort also matter. Faster resolution can coexist with higher cost if it requires specialist review or consumes substantial computing capacity. The useful denominator is the number of comparable cases durably closed. Treating self-service sessions as closures can artificially improve the metric when several attempts relate to one problem.

Operating margin and gross margin answer different questions. The first includes operating expenses, while the second deducts cost of revenue. An internal assistant may affect selling expenses or the cost of providing support, depending on activity. Attribution requires locating the affected expense and separating changes in volume, prices, mix and acquisitions. A consolidated margin movement can hide improvements in a small process or reflect entirely unrelated factors.

The buyer may also capture some value. If self-service reduces the time needed to restore an operation, the customer can benefit while Cisco’s spending remains stable. The company might observe later effects on retention or expansion, but those variables depend on many factors. Studying them would require tracking comparable accounts, defining a window and separating changes in product, pricing and contracts. The public information reviewed does not support that attribution.

A time indicator needs a defined start and stop. Time to first response can fall while time to a stable solution rises. An average can also hide extreme cases with substantial customer impact. Interpreting Cisco’s comparison would benefit from a severity distribution and closure criteria. The publication reviewed gives an improvement range without enough detail to reconstruct the calculation.

Consolidated net income includes taxes and other items far removed from an individual sales review. Even a strong estimate of hours saved should therefore not be added to reported earnings. Economic analysis can use it to assess an operating decision if it identifies avoidable costs and how capacity is used. Reaching an earnings figure would require reconciliation with the accounts and removal of overlaps.

## Two economic tests

A sales test can assign comparable reviews to two paths for several weeks. One uses the automated CRM report and the other adds MyAgent. Record time from opening to approved review, including checks and corrections. At period end compare the forecast with actual outcomes and inspect rescheduled opportunities separately. Keep the definition of a committed opportunity consistent and avoid letting sellers select only easy cases for the tool.

In a hypothetical example, 1,000 monthly reviews save 8 minutes each after answer checking. That is about 133.3 hours. At &#36;60 per hour of capacity, this represents &#36;8,000. If incremental monthly tool, integration and control costs are &#36;6,000, the capacity balance is &#36;2,000. If actual time saved falls to 4 minutes, value drops to &#36;4,000 and the balance becomes −&#36;2,000. The rate values capacity, with no demonstrated accounting saving.

{{ include_html("snippets/analisis-de-empresas/sp500/cisco/coste.html", anim_shell="on") }}

For support, embedded assistance can be compared with contextual documentation and human escalation without a model. Classifying by product, severity and complexity first reduces differences between groups. Suppose there are 1,000 comparable monthly cases, human cost of &#36;24 per closure on the reference path and &#36;18 with assistance. If incremental technology and control cost is &#36;4,000, the balance would be &#36;2,000 favourable. This is an illustrative scenario without Cisco internal figures.

If 100 cases reopen and each costs another &#36;25 to resolve, the extra &#36;2,500 turns that balance into −&#36;500. This adjustment assumes reopening cost was excluded from the original &#36;18 and would otherwise be double counted. A useful trial follows cases beyond initial closure and applies the same window to both groups. If the assisted route has more reopenings, the comparison should use the difference between groups, including the cost of extra work.

The sales break-even point in the example is six net minutes per review. A thousand reviews times six minutes equals one hundred hours, valued at &#36;6,000. Below that threshold, released capacity does not cover the assumed cost. The formula depends on reviews actually performed and the chosen rate. If the team uses the time to review additional opportunities, measure the margin from resulting sales separately to avoid counting the same benefit twice.

In the support scenario, the assumed gross saving is &#36;6,000 before technology. After &#36;4,000 of additional cost, &#36;2,000 remains. At &#36;25 per incremental reopening, eighty extra reopenings consume that balance. Ninety make it negative by &#36;250. This sensitivity helps identify which data to instrument first. If reopenings are already included in average closure cost, the comparison should use that complete cost and remove the separate adjustment.

Trial assignment matters as much as the formula. In sales, a seller learns from the tool and may apply that knowledge to control reviews. Team-level assignment can reduce contamination, although it requires enough comparable teams. In support, severity may determine which cases must escalate immediately. The trial should respect that rule and compare eligible cases only. Results would be interpreted within that population.

A decision to expand deployment needs marginal as well as average costs. A fixed integration cost can be spread across more users while query cost increases with usage. Expansion may be attractive for one team and lose value for another with few reviews. Calculate the threshold by group and observe actual demand. The six-minute example changes if monthly volume or incremental cost changes.

## Cisco keeps context and control in the support workflow

Cisco presents Dialog as an agent layer for maintaining a continuous customer relationship when a conversation spans channels. In a renewal inquiry, it could preserve context and coordinate steps that otherwise remain with a person. The company describes the capability as part of its Webex platform, but publishes no resolution rate for the sales case in this report. The choice is to automate follow-up and preparation while keeping approval of commitments with the account owner. [The agentic collaboration announcement](https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2026/m10/cisco-unveils-new-agentic-collaboration-experiences.html) defines the scope.

Cloud Control proposes that human operators and agents share operational context across networking, security, compute and observability. This design can bring authorised infrastructure data into an application or support workflow from one environment. For a seller, the analogous mechanism is to retrieve account details from connected sources and prepare questions, not invent an opportunity’s status. Cisco announces connectors and human control, but a CRM integration still depends on permissions and record quality. [The Cloud Control launch](https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2026/m06/cisco-unveils-agentic-platform-for-operating-and-defending-critical-it-infrastructure.html) outlines the architecture.

Access to enterprise applications also expands the attack surface. Cisco AI Defense says it can discover AI assets, scan components and protect requests and responses at runtime with security, privacy and safety guardrails. If an agent summarises an account, policy must prevent it from exposing another company’s data or taking an unauthorised action. The product page does not show that every customer connector is configured correctly. Restricting a pilot to read access reduces the effect of mistakes, while leaving CRM updates to people. [The AI Defense data sheet](https://www.cisco.com/c/en/us/products/collateral/security/ai-defense/ai-defense-ds.html) details the controls.

Cisco also announced tools to evaluate agents using traces and expert feedback. Its November release says Eval-G1 turns those inputs into small models for running evaluations and guardrails, at an advertised cost up to 98 percent lower than a commercial model for that function. The comparison is not an independent trial and does not state the workflow’s total operating cost. To decide whether an account suggestion is useful, the team needs accepted outputs, factual errors and corrections per prepared meeting. [The evaluation and observability update](https://newsroom.cisco.com/c/r/newsroom/en/us/a/y2026/m11/cisco-unveils-frontier-ai-red-teaming-and-agent-observability-to-secure-the-agentic-enterprise.html) describes the feature.

For network tasks, Cisco offers Agentic Workflows as validated automations selected through natural-language conversation. The agent can guide an operator to a deterministic workflow in areas such as Catalyst Center, SD-WAN or ISE, as well as external tools. That distinction matters for sales because a flexible conversation can prepare context while a sensitive action should use tested steps. The data sheet gives no measure of reduced sales escalations. [The Agentic Workflows data sheet](https://www.cisco.com/c/en/us/products/collateral/networking/software/workflows/agentic-workflows-ds.html) shows the boundary between guided selection and execution.

## Governance and conditions for continuation

Human review needs a concrete owner. In sales, the opportunity owner can validate the date and record why it changed. In support, an engineer needs to see what the customer received and what remains open. A useful escalation signal combines the symptom, checks already performed and reported impact. If context is missing, the team must be able to request it without treating generated text as a verified fact.

Through 2028, decisive evidence would be repeatable improvement against simpler alternatives. For sales, net time per review should be read alongside forecast error and source quality. For support, cost per durable closure, customer time and reopening rate are needed. Comparisons should preserve version, period and case mix. If savings disappear after including review or maintenance, the economic hypothesis weakens even as usage rises.

{{ include_html("snippets/analisis-de-empresas/sp500/cisco/resultado.html", anim_shell="on") }}

The thesis is therefore bounded. Cisco offers public examples of sales assistance and integrated support, alongside activity indicators and a company-reported time comparison. A public reconciliation translating those indicators into incremental profit per workflow is missing. The proposed test can reveal either a gain or a loss. That possibility matters because a widely available system can be useful in some cases and costly in others, depending on context and handoff quality.

Oversight should distinguish recoverable errors from high-impact decisions. An email draft can be corrected before sending. An erroneous forecast update can propagate into planning decisions. Record who approved a change and what evidence they used. In support, the point of escalation needs rules appropriate to severity. Periodic sample review can reveal whether pressure to resolve within the channel delays specialist intervention.

A useful dashboard would keep coverage, quality and cost separate. Coverage would show which reviews or cases entered each path. Quality would include forecast errors and reopenings in comparable windows. Cost would capture human time and incremental spend without adding hours and dollars as if they were the same unit. If cases leaving self-service cannot be tracked, the dashboard should show that gap. A rate calculated only on observed cases can be optimistic.

Governance also requires a way to correct errors at the source. If the CRM contains an outdated date, correcting only the summary leaves the problem intact for the next review. A useful process identifies the data owner, records the correction and checks its effect in the next cycle. In support, an inadequate documented answer can signal a content gap. Feeding that signal into guidance maintenance can benefit future queries.

A continuation decision should include a withdrawal criterion. If net time improves but forecast error rises, the company could limit assistance to preparing questions. If support improves on simple cases and worsens on complex ones, it could adjust escalation. These are evaluation options, with no claim that Cisco has made those changes. The comparison thus retains a practical consequence even when the aggregate result is ambiguous.

Connecting business applications expands available information and the reach of an error. Cisco describes Circuit as a governance foundation and says files uploaded to MyAgent remain in the employee’s private space. That statement does not specify every retention, permission or audit policy for each application. Before expanding a workflow, teams should check what each identity can retrieve and whether a response preserves the source’s restrictions.

[Explore all company analyses](../index.md)
