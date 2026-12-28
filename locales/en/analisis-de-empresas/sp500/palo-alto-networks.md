---
title: Palo Alto Networks · How it uses AI
seo_title: "Palo Alto Networks AI use cases in customer support and help desk triage"
description: Assisting a customer support agent · Giving the internal help desk a useful signal
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "The internal help desk investigates connection issues before a ticket arrives."
  - "The customer support team uses its own assistant."
  - "Reopened cases affect the cost of resolving each issue."
---

# Palo Alto Networks · An agent needs to close a case that remains open

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/laboratorio.html", anim_shell="on") }}

## An agent needs to close a case that remains open

A company reports that several connections have become unstable after a configuration change. The support agent receives a case containing messages, screenshots and an incomplete timeline. The agent must establish what information is missing and what response can be sent without committing to an uncertain diagnosis. They could consult product history and request another check from the customer. They could also use an internal assistant to find relevant precedents. This hypothetical scene distinguishes the time it takes to produce an answer from the time the team needs to resolve the problem to an acceptable standard.

<figure>
  <img src="/assets/images/palo-alto-networks/palo-alto-networks.jpg" width="1280" height="960" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="South entrance to Palo Alto Networks headquarters in Santa Clara">
  <figcaption>Palo Alto Networks headquarters in Santa Clara in 2018. Corporate context for the support analysis.<br><small><a href="https://commons.wikimedia.org/wiki/File:Palo_Alto_Networks_Headquarters_South_Side_2018.jpg">Namaste jinx · Wikimedia Commons</a> · 2018-10-01 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

The customer company needs its service restored and a comprehensible explanation. Administrative closure can precede both. For the supplier, a wrong answer creates additional work, possible escalations and lost trust. A well-supported answer may reduce repeated requests to a specialist. The relevant cost includes hours across the whole chain, from the first reading to confirmation. Assistant speed has economic meaning when it is connected to that entire journey.

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/recorrido.html", anim_shell="on") }}

A customer reply and an internal diagnosis have different audiences. In both cases a reopened ticket reveals work left unfinished at first closure.

Palo Alto Networks operates two desks that should be examined separately. One supports customers of its security products and the other helps its own workforce. For the first, management described an internal assistant used in network security cases. For the second, a company case study explains how its global desk used digital experience information to investigate problems before receiving certain requests. Users, data and owners of acceptance differ. Evaluation should follow both chains without adding their results as if they belonged to one population.

The distinction also prevents a misleading commercial interpretation. Staff assistance may improve a supplier’s service capacity even if the customer buys no additional AI product. The internal desk may save time for workers in other departments without generating direct revenue. Management must decide how much to invest in each flow and what evidence to require before expanding it. Fewer minutes in a pilot provide a signal. Cost per accepted case and incidents avoided can show whether that signal becomes an operational improvement.

## What the support assistant knows

In fiscal second quarter 2025 management described an internal assistant used in approximately 85% of network security support cases in the initial scope. It also reported an approximate 50% reduction in resolution time. These indicators have different meanings. The first describes use in a category and the second is a company-reported outcome. The disclosure does not provide enough detail about sample, period, severity or case mix to reconstruct an independent causal comparison. [Q2 FY2025 call](https://investors.paloaltonetworks.com/static-files/8fdb3ef6-2e39-4120-84e9-c5d160f56d84#page=11)

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/avisos.html", anim_shell="on") }}

For a support manager, adoption raises questions about what happened after the tool was invoked. A session can contain a useful answer, a failed search or a discarded suggestion. If the agent opens the assistant in most cases, it has become part of the normal workflow. To understand its contribution, the team needs to observe what information was retrieved, whether the agent used it and what happened when the customer contacted support again. Usage and resolution records can be linked through the case identifier with access restricted to those who need it.

The information available to the assistant constrains the response. A case may mention an old product version while current documentation describes a later release. An undated recommendation can appear correct and lead to an unhelpful check. The agent needs the source and version of the reference to decide whether it applies to the customer environment. The system should avoid filling in missing facts. Relevant measures would include the share of accepted suggestions with correct references and subsequent corrections, separated by product age and query type.

Human review has a cost that belongs in the calculation. Reading a short suggestion may be quick, while checking it against an extensive history can consume much of the initial saving. The cost rises if the agent has to find the source used by the system manually. Reading and verification time should be recorded alongside drafting time. A tool that drafts in seconds may still be valuable if it improves consistency, but that benefit should be observed through quality and repeat contacts. Management’s reported time figure cannot allocate the contributions of these activities.

## The internal desk sees signals before a ticket

The Global Help Desk case describes a population of more than 16,000 workers, including employees, contractors and interns. The desk combines phone agents and desktop support staff. The company explains its use of Autonomous Digital Experience Management, ADEM, to understand digital experience and investigate issues such as meeting connectivity. The population figure describes the service’s reach. It does not show that everyone experienced an incident, received intervention or recovered time because of an alert. [Global Help Desk case](https://www.paloaltonetworks.com/customers/panw-global-help-desk-increases-staff-productivity-and-enhances-user-experience-with-ai-powered-adem)

Imagine several users in an office struggling during a meeting. The internal team can examine experience signals and identify a shared pattern. The hypothesis of a common problem deserves investigation, especially if a local issue coincides with external degradation. An isolated signal may also originate on one person’s device. The appropriate action depends on how many users are affected and what evidence is available. The system helps direct the investigation while the owner decides whether to open an incident, communicate it or await further confirmation.

The value of acting early depends on the interval between the first reliable signal and the time a ticket would have arrived. If investigation starts after the person has already solved the problem, the benefit may be small. If a shared pattern enables intervention before a critical meeting, the effect may be substantial. Measurement requires a timeline separating signal, confirmation, intervention and recovery. Tickets that are never created require a prior incident definition and a way to validate that an incident existed. Counting early alerts without confirmation would reward noise.

The counterfactual is difficult because intervention changes what would otherwise have happened. A reasonable comparison can use similar offices or earlier periods with comparable connectivity and calendars. Simultaneous changes in networks, staffing and applications should be recorded. Incidents that produced no alert should also be included to measure misses. A favourable result would be less affected time per worker with an acceptable investigation burden. The company case does not publish a complete series from which to calculate that difference across the whole population.

The internal desk case also reports a 59% reduction in mean resolution time for network and application issues when using ADEM. The source describes integration with meeting quality data and the ability to identify problems before a ticket. The 59% belongs to that desk and those issues. The publication supplies neither the time distribution nor a control group that would separate ADEM’s effect from other service changes. [Global Help Desk case](https://www.paloaltonetworks.com/customers/panw-global-help-desk-increases-staff-productivity-and-enhances-user-experience-with-ai-powered-adem)

## From retrieved message to an agent’s decision

A support case rarely contains a single question. It may combine symptoms, version changes, a customer’s explanation and observations from several shifts. When retrieving precedents, the system needs to preserve the relationship between each claim and its source case. A solution used in a different architecture may contain very similar words. Human verification needs enough context to distinguish the environments. A quality test can ask reviewers to classify suggestions by relevance and documentary support without telling them which route produced each one. This can establish whether the tool contributes useful information or presents search results more effectively.

The next question is when the system should abstain. If version details are missing or documentation contains incompatible instructions, requesting clarification may be the highest-quality response. An evaluation rewarding only complete answers would penalise that behaviour. Justified clarification should be recorded separately from information the customer had to repeat because the system ignored it. The first can prevent errors. The second adds work. Acceptance criteria should be agreed with both the people handling cases and those auditing solution quality.

One way to test retrieval value is to compare searches on the same historical cases. The set should include common cases and rare exceptions, using documents available at the original date. Later documentation would introduce information the agent did not have when deciding. For each case, a reviewer can identify whether retrieved sources were relevant and sufficient. The comparison provides evidence about search and coverage. A subsequent agent test can observe how those sources change actual work and escalation decisions.

Shift organisation also matters. If specialists receive fewer questions but spend more time reviewing doubtful suggestions, their workload may move rather than fall. An agent-only measure would miss that change. Recording minutes by role shows where work occurs and whether released capacity matches demand. During busy periods, a small reduction in specialist time may reduce waiting. Attributing that effect would require observing queues, staffing and hourly demand as well as the handling time of each case.

## An alert needs independent confirmation

At the internal desk, an experience indicator may come from network, device or application measurements. Each source has different frequency and limitations. A drop in meeting quality does not identify the responsible component by itself. Staff can compare the signal with other authorised observations and information from the worker. If several causes remain possible, they should be retained as hypotheses until evidence is available. An alert is an input to investigation. Premature intervention may disrupt a session that would otherwise have continued.

Tracking should distinguish duplicate alerts from separate incidents. Shared degradation may produce signals on many devices. If each is counted as an avoided incident, apparent benefit rises with the number of devices observed. An incident unit defined by cause and time window helps group related signals. Impact on workers can be estimated separately by counting affected people and duration. Both measures are useful and answer different operational questions.

Coverage also changes during rollout. An office with managed devices may provide signals missing from a home connection or an uninstrumented application. An absence of alerts there does not establish an absence of problems. The share of observable devices and periods of missing data should be reported. If coverage expands during a test, detected incidents may rise even when experience stays constant. Comparing cohorts with stable coverage helps separate these effects.

An expansion decision should consider the cost of investigating signals that are ultimately dismissed. If each alert takes five technician minutes, a hundred irrelevant alerts consume over eight hours. This illustrative calculation translates noise into support capacity. A stricter threshold may reduce the burden while missing relevant incidents. The choice depends on the harm from an omission and time available for investigation. Recording both error types allows the threshold to be reviewed when working conditions change.

## The recommendation stops before the change

Palo Alto Networks reported about 85% assistant use in NetSec cases and roughly 50% lower MTTR against baseline. The presentation does not detail cohorts, severity or reopenings. [Palo Alto Networks, Q2 FY2025 presentation](https://investors.paloaltonetworks.com/static-files/1aec3588-68f8-4ca3-b167-740453d1e11d#page=18)

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/umbral-operativo.html", anim_shell="on") }}

A security alert can suggest containment without justifying an immediate network change. The analyst must check the asset’s scope, confirm that the activity is still present and review whether the proposed rule could cut off legitimate traffic. The recommendation organizes the next step. The accountable person decides whether evidence is strong enough to open a change request. The chart stops before configuration is applied.

In its fiscal second-quarter 2025 earnings presentation, Palo Alto Networks reported about 85% assistant usage in NetSec cases and an approximately 50% reduction in mean time to resolution against its baseline. The same slide separated this case from the coding copilot and employee support desk. It does not explain severity, sample size, duration or reopened cases. [Palo Alto Networks, Q2 FY2025 presentation, p. 18](https://investors.paloaltonetworks.com/static-files/1aec3588-68f8-4ca3-b167-740453d1e11d#page=18).

To show what it means for a suggestion to reach a decision, the chart uses one hundred cases with a NetSec recommendation. In a straightforward flow, the specialist confirms six of eight suggestions. In a broader case, they confirm nine of fourteen. With ambiguous evidence, they confirm only ten of twenty. All counts are hypothetical. A recommendation is not execution, and confirmation does not show that a change was applied or the incident resolved.

The record should retain the case ID, original signal, affected asset, rule version, evidence checked and human verification outcome. If the alert has disappeared before review, log it as not reproduced, not confirmed. If a proposed segmentation rule could disconnect users, the analyst checks dependencies and communicates risk to the change owner. The sequence pauses for approval. No network action is inferred from this example.

To assess quality, I would measure confirmed recommendations per hundred eligible cases and false alerts as a share of all reviewed recommendations. To assess speed, I would separately measure time from case opening to confirmation and from approval to resolution. Incident severity, affected assets, reopenings and analyst hours should be comparable with the prior process. The 85% usage figure describes adoption coverage, not accuracy.

A false positive can consume time and trigger an unnecessary change window. An ignored valid alert can prolong exposure. The thesis would strengthen if assistance increases useful confirmations per analyst hour without worsening reopenings or false declines. If it only speeds preparation of a proposal the specialist must rebuild, the aggregate MTTR improvement needs another explanation. An expansion decision requires the full route, including authorized execution and case closure.

## One outage, three users and two reports

Three people in one office lose access to the same application. One consults automated help, another opens a case and the third waits. Once connectivity returns, the system may show two interactions while the office experienced three interruptions to work.

[Support registration](https://docs.paloaltonetworks.com/cloud-ngfw-azure/administration/manage-cloud-ngfw-for-azure-tenant/register-your-cloud-ngfw-tenant-with-a-palo-alto-networks-support-account) and [case creation for Cloud NGFW on Azure](https://docs.paloaltonetworks.com/cloud-ngfw-azure/administration/manage-cloud-ngfw-for-azure-tenant/cloud-ngfw-for-azure-create-a-support-case) describe one channel. [ADEM](https://www.paloaltonetworks.com/sase/adem) and its [self-service option](https://docs.paloaltonetworks.com/autonomous-dem/administration/adem-self-serve) illustrate another. Before comparing teams I would check who could use each route. Product documentation alone leaves the internal deployment configuration open.

As an independent reference, [ServiceNow distinguishes resolution from closure](https://www.servicenow.com/docs/r/it-service-management/incident-management/resolve-and-close-an-incident.html). In this example I would group reports by service, location and time window and check when the application worked again. I would keep [data protection cases](https://docs.paloaltonetworks.com/enterprise-dlp/getting-started/incident-case-management) separate, as they can require investigation while the service remains available.

A hundred closed reports might represent a hundred interruptions or ten. If grouping changes during a trial, I would recalculate both periods under the same rule before crediting the assistant with any improvement.

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/decision.html", anim_shell="on") }}

## Where costs and revenue appear

In fiscal first quarter 2027, ended 31 October 2026, Palo Alto Networks recorded $3,445 million in revenue. Products accounted for $595 million and subscriptions and support for $2,850 million. The second category represents approximately 82.7% of the total. These are consolidated quarterly revenue figures. Subscriptions and support covers different activities and does not equal revenue earned by the team using the assistant. The company also does not publish a sales line attributable to that internal tool. [Q1 FY2027 results, statement of operations](https://investors.paloaltonetworks.com/node/21041/pdf#page=1)

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/escala.html", anim_shell="on") }}

The support assistant’s most direct economic link is the cost of handling comparable cases. Costs may include employees, specialists, search infrastructure, model execution, source maintenance and access controls. More capacity may allow the same team to handle more cases. To become cash savings, it would have to change hiring, overtime or another outlay. If released time is used to improve service, value may appear in quality or capacity. Both routes require specific evidence and cannot be inferred automatically from a lower average handling time.

The internal desk has a different account. Its beneficiaries are workers who regain time and teams that experience fewer interruptions. Costs include licences, deployment, device management, investigation and telemetry maintenance. Recovered time does not necessarily become additional revenue. It may reduce delays or allow someone to finish a planned task. Assessment should measure hours affected by confirmed incidents and estimate a recoverable fraction using explicit assumptions. The same minute should not be counted as a saving for both the support team and the worker if both measurements represent the same resource.

Consolidated accounts reflect many forces at once. Acquisitions, product mix, contracts and commercial investment can change revenue growth and expenses. A change in group margin does not establish the assistant’s contribution. Connecting a local improvement to the accounts would require consistently allocated costs, case volume and reconciliation to the relevant lines. Without that reconciliation, an evaluation can estimate an operational opportunity using transparent assumptions. Business owners would need to validate how the opportunity translates into capacity, expenditure or quality.

## A test that can lose money

Suppose a monthly test has 1,000 comparable cases per route. The usual route takes 25 initial minutes per case and 8% reopen. The assisted route takes 20 initial minutes and 12% reopen. Each reopening takes another 30 minutes. Loaded labour costs €45 per hour and the assisted route has an incremental fixed monthly cost of €2,500. These are evaluation assumptions unrelated to observed Palo Alto Networks costs or rates. Both routes must share the same closure criterion.

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/coste.html", anim_shell="on") }}

The usual route consumes 25,000 initial minutes and 2,400 reopening minutes. That is 27,400 minutes, equivalent to 456.7 hours and €20,550. The assisted route consumes 20,000 initial minutes and 3,600 reopening minutes. Its 23,600 minutes equal 393.3 hours and €17,700 in labour. Adding the fixed cost brings the total to €20,200. The hypothetical saving is €350. A five-minute initial reduction looks substantial, yet additional reopenings and fixed cost absorb nearly all the advantage. The calculation uses unrounded hours for the amounts.

Reopening duration changes the sign of the result. At 15 minutes, costs would be €19,650 and €18,850 respectively, saving €800. At 45 minutes, they would be €21,450 and €21,550, a €100 loss. Holding other conditions constant, break-even occurs at approximately 41.7 minutes per reopening. This threshold divides the €1,250 remaining after fixed cost by €30 per minute for the 40 additional reopenings. It identifies which uncertainty deserves measurement first.

The result depends on a four-percentage-point difference in reopenings. In a small sample that difference may be unstable. Before testing, the team should define severity categories, follow-up windows and rules for linking repeat contacts. Cases could be assigned randomly within categories where operations allow. If assignment depends on difficulty, selection should be documented and comparable groups examined. Analysis should include uncertainty intervals and unclosed cases as well as the average for resolved ones. A higher rate of serious errors would invalidate a favourable conclusion based only on euros.

## Governance and signals for expansion

The support owner should decide which suggestions an agent may accept and which require escalation. Access to customer information must respect permissions and case scope. Source references and corrections should be retained without copying sensitive data into unauthorised evaluation systems. A generated answer can contain a plausible claim absent from its sources. The workflow should allow the agent to flag it, return to documentation and continue manually. Quality owners need samples of closed and reopened cases to identify errors that do not appear in usage records.

At the internal desk, telemetry can reveal information about people’s working environment. Design should limit collection to what is needed to investigate incidents, define retention and separate operational access from aggregate analysis. Reviewing an alert should have a traceable reason. An experience indicator alone does not establish individual performance problems. If the team uses meeting or device data, it should define who may access it and how false positives are handled. Worker trust is part of service sustainability and requires verifiable controls.

The most useful comparison would keep two scorecards. Customer support would include eligible cases, assistant use, total time, reopenings and cost per accepted case. The internal desk would include confirmed incidents, pre-ticket signals, time to recovery and minutes spent investigating dismissed alerts. Each measure needs a population and time window. A lower mean can conceal an increase in difficult cases. Reviewing the distribution by severity and product helps identify this effect before extending a practice to other teams.

Through 2028, decisive evidence would be sustained improvement in comparable groups, with full operating costs and stable quality controls. A product or documentation update can change performance without changing the model. The team should retain workflow versions and repeat evaluation when sources or case mix change. If savings disappear after reopenings are included or the internal desk investigates too many irrelevant signals, there would be reasons to adjust scope. If the benefit persists and its beneficiary is identifiable, management would have a concrete basis for expanding investment.

A test with agents should account for prior experience. People who know a product by heart may gain little from assisted search, while a new agent may find useful precedents. If the tool is first assigned to an expert group, the comparison will confound experience with effect. Record tenure and product type and distribute cases within comparable groups where possible. Quality review should include a sample of suggestions rejected by agents. Those rejections may reveal coverage problems invisible when only accepted suggestions are examined.

The follow-up window matters when a customer opens another case under a different identifier. If the same issue recurs, counting it as a new request can artificially improve closure rates. A linking criterion should combine product, environment, symptoms and temporal proximity, with review for ambiguous cases. The policy must distinguish a real recurrence from two independent issues. Maintaining that classification also costs money and belongs in the test. If linking cases takes substantial manual work, a reviewed sample may provide an estimate with explicit uncertainty.

## Palo Alto brings diagnosis into the support ticket

Palo Alto Networks’ support case starts with an employee whose device has trouble reaching an application. ADEM Universal Agent can be deployed at Prisma Access branches using different hardware and run synthetic tests from the site. It extends visibility to locations that previously depended on another SD-WAN. A ticket can therefore arrive with a narrower fault area so an analyst can compare device, network and application. [The Universal Agent announcement](https://www.paloaltonetworks.com/blog/2026/04/announcing-adem-universal-agent/) says general availability began in April 2026.

To distinguish an office outage from a general SaaS failure, ADEM can filter experience by office, subnet, SSID and access point. The Tier 2 role limits helpdesk personnel to ADEM functions and excludes other services and broader logs. That keeps intervention within the required access, although it depends on accurate network and directory mappings between users and locations. [The March feature notes](https://docs.paloaltonetworks.com/autonomous-dem/new-features/by-date/autonomous-dem/march-2026) specify the filters and access boundary in production.

For a degraded video call, August notes describe WebRTC telemetry correlated with device signals such as CPU use and memory pressure. A dashboard can help distinguish endpoint, local network or communications platform and show whether a pattern affects one office or the wider network. That evidence guides investigation, but does not confirm the call recovered or that the user was satisfied. [The August features](https://docs.paloaltonetworks.com/autonomous-dem/new-features/by-date/autonomous-dem/august-2026) define the available observation for diagnosis.

The December release adds incidents when an application is unavailable or its experience score stays below a configured threshold for the specified interval. An incident clears when the application recovers and can include remediation steps. This can surface an issue before every employee files a ticket, but may produce alerts when the threshold does not reflect real use. [The December incident note](https://origin-docs.paloaltonetworks.com/autonomous-dem/new-features/by-date/autonomous-dem/december-2026) explains the opening and clearing conditions for support.

The base documentation confirms that ADEM observes the path from an endpoint through Wi-Fi, LAN and ISP to Prisma Access and the application. It combines synthetic tests with real browser monitoring and does not require another appliance when native integrations are used. In the helpdesk case, this can locate a cause before a ticket goes to networking or application teams. Visibility ends where instrumentation or permission is missing. [The ADEM guide](https://docs.paloaltonetworks.com/autonomous-dem/administration/autonomous-dem) lists the segments and requirements.

## What the next report would need to show

A useful next report would publish a defined cohort of eligible cases and explain how many closed and how many remained open at period end. It would also separate active time from time waiting for the customer. Changes in product mix or coverage hours can affect both. For an external reader, an aggregate distribution by severity and an explanation of process changes would suffice. Individual customer data can remain protected. This would enable comparisons across periods without turning an internal observation into a universal promise.

{{ include_html("snippets/analisis-de-empresas/sp500/palo-alto-networks/resultado.html", anim_shell="on") }}

For the internal desk, the next step would be to report confirmed incidents detected before a ticket, time to recovery and the share of dismissed alerts. A reviewed sample of incidents without alerts would help estimate misses. Results should describe covered devices and instrumentation changes. A newly connected office should be identified as a new cohort. Expansion can produce more detections even while the problem rate per worker stays constant. That distinction matters when deciding whether the team needs more investigation capacity or a connectivity improvement.

The business conclusion remains bounded. There is evidence of assistant use in an initial scope and a reported improvement in resolution time. There is also a company case about early investigation at the internal desk. To budget for expansion, each owner needs to verify accepted outcomes, full costs and coverage limits. The economic example shows why an initial improvement can stop paying off when subsequent work changes. The decision can be revisited using operational data without attributing all group growth or margin to the tool.

## Sources and scope

[Palo Alto Networks, Q2 FY2025 call, p. 11](https://investors.paloaltonetworks.com/static-files/8fdb3ef6-2e39-4120-84e9-c5d160f56d84#page=11)

[Palo Alto Networks, Global Help Desk case](https://www.paloaltonetworks.com/customers/panw-global-help-desk-increases-staff-productivity-and-enhances-user-experience-with-ai-powered-adem)

[Palo Alto Networks, Q1 FY2027 results, statement of operations](https://investors.paloaltonetworks.com/node/21041/pdf#page=1)

**Research cutoff** 21 December 2026. Scenes and simulations are hypothetical.

[Explore all company analyses](../index.md)
