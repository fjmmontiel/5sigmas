---
title: CrowdStrike · How it uses AI
seo_title: "CrowdStrike AI use cases in case triage and software review"
description: Reviewing cases that need attention · Reviewing changes to its own applications
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "Charlotte AI suggests which alerts to review first."
  - "Analysts check the proposed priorities against their own judgment."
  - "For internal software, track which changes get reviewed on time."
---

# CrowdStrike · How it uses AI

{{ include_html("snippets/analisis-de-empresas/sp500/crowdstrike/laboratorio.html", anim_shell="on") }}

## An alert in the queue

An analyst starts a shift with a queue of alerts. Two appear to concern the same episode and a third arrives without enough context. The clock is running, but closing the third on instinct may mean reopening the case later. This is a hypothetical scene. In a managed service, the job is to decide what deserves attention and record why. The order of the queue has consequences for the people waiting for an answer.

<figure>
  <img src="/assets/images/crowdstrike/crowdstrike.jpg" width="960" height="1440" style="width:100%;max-width:540px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="CrowdStrike headquarters building in Austin">
  <figcaption>CrowdStrike headquarters in Austin in 2025. Corporate context for the analysis of its AI services.<br><small><a href="https://commons.wikimedia.org/wiki/File:Crowdstrike_HQ_%2854987419728%29.jpg">ajay_suresh · Wikimedia Commons</a> · 2025-12-12 · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

[CrowdStrike describes Charlotte AI](https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-unleashes-new-agentic-outcome-driven-ai-innovations/) as an aid to classifying detections within Falcon Complete. It links the system to decisions made by its expert team. Separately, its product security team uses Falcon ASPM to monitor its own applications, including Charlotte AI. The two stories meet in the product and diverge in responsibility. One concerns client cases. The other concerns reviewing changes to software the company operates.

A queue has a memory. An alert left pending yesterday may return with a different owner and an unanswered question. Productivity comparisons need to distinguish working time from elapsed time. The first helps estimate capacity consumed. The second helps establish whether the client received attention on time. A tool may reduce reading minutes while leaving waiting time unchanged if approval is the bottleneck. A useful record therefore follows the case from arrival to final validation, keeping pauses and handovers visible.

## What the client buys

A managed service combines technology, people and commitments to respond. The client needs to know whether a case reached the right team and received a useful answer within the agreed period. Fast classification can free time for difficult cases. It can also transfer work to the next shift if the summary omits information they need. The economic unit is the validated case, including its reviews and waiting time.

The Falcon Complete documentation describes Charlotte AI assistance and analyst involvement. The specific scope depends on the agreed configuration and service permissions. The launch announcement refers to autonomy bounded by the customer. That wording raises questions about who sets the boundary, who may change it and who is accountable when a recommendation is disputed. A product demonstration helps explain the offer. Evaluating the contract requires records of the work actually commissioned.

{{ include_html("snippets/analisis-de-empresas/sp500/crowdstrike/recorrido.html", anim_shell="on") }}

A priority recommendation can be checked against a specialist’s assessment. For a code change, verification continues through testing and after release.

The contract also determines what counts as completing a case. Some clients need an explanation their own team can incorporate into a record; others have agreed a different communication process. If a proposal speeds up the summary but requires another person to rewrite it to meet the commitment, the initial saving is incomplete. The comparison must retain the same deliverable in both processes. It should also record requests returned for lack of context and the time spent resolving them, even when the first closure appeared satisfactory.

The ability to define autonomy has consequences for the contract. One customer may allow the system to prepare a classification while reserving the decision for a person. Another may accept a different scope within agreed limits. Comparing their results without recording that difference would confuse the product’s effect with that of the commercial commitment. The owner should retain the configuration in force for each period and note when it changed. It also matters who reviews an exception and how long resolution takes. These records help explain why two teams handling the same volume have different costs.

## What 98% means

[CrowdStrike reports over 98% agreement](https://www.crowdstrike.com/en-us/blog/inside-crowdstrikes-science-backed-approach-to-building-soc-agents/) between Charlotte AI triage decisions and the expert decisions of Falcon Complete. The methodological note identifies that team as the benchmark. This is a comparison with human judgement, useful for showing how closely decisions resemble one another in the evaluation described. The figure does not directly count incidents prevented or establish the probability that any individual alert is correct.

{{ include_html("snippets/analisis-de-empresas/sp500/crowdstrike/avisos.html", anim_shell="on") }}

Consider a hypothetical sample of one hundred decisions. If 98 agree, two disagreements remain worth examining. They could concern low-consequence cases or be concentrated among the most important ones. The percentage alone cannot distinguish the two scenarios. The distribution of cases and the rule used to resolve disagreements change the interpretation. The CrowdStrike sheet does not provide a complete breakdown by severity from which to calculate these differences for a particular customer.

[The company also reports more](https://www.crowdstrike.com/content/dam/crowdstrike/marketing/en-us/documents/pdfs/data-sheets/crowdstrike-charlotte-ai-datasheet.pdf#page=1) than forty hours of average weekly savings. Its sheet explains the calculation using the average number of alerts triaged and an estimate of five minutes per alert. This is an estimate of equivalent manual work. Turning it into net savings would require deducting review, corrections and operating costs. An hour released may also be spent on other cases without reducing payroll. That additional capacity can have value even if it does not appear as lower staff expenditure.

The denominator deserves further attention. Agreement between decisions can be evaluated by alert, case or episode. If several alerts belong to one case, counting them separately can give repeated patterns considerable weight. CrowdStrike’s note defines the comparison with experts but does not allow the full grouping to be reconstructed for each environment. A buyer should establish the definition used in its own test. It should also check how many cases were not scored and why, as excluding those lacking information can substantially change the observed result.

A useful comparison retains disagreements even when they are resolved without consequence. If the team changes its classification policy during the period, the reference moves. The same proposal can become a disagreement without any change to the system. Recording the policy version and date allows the evaluation to be reconstructed. Where a change is justified, a sample can be scored under both policies to show how much of the movement comes from the definition. This check protects the interpretation of any internally reported trend.

## Human review

An analyst may accept a proposal, amend it or request information before deciding. Comparing teams is easier when each is recorded separately. Acceptance alone does not demonstrate that a proposal was correct, just as a correction may reflect new information. The evaluation needs to establish what was available at the time of the decision and who performed the subsequent check.

A second review of a sample can reveal errors that never led to a customer complaint. The owner can select cases by type and severity, keep the selection stable across periods and compare it with a review independent of the first evaluator. If difficult cases are overrepresented, results should be reported by group or weighted according to their actual frequency. Otherwise the overall figure may change simply because the queue’s composition changed.

Review needs protected time. When a shift is overloaded, an analyst may spend less time checking a proposal that looks routine. Acceptance may rise and recorded duration may fall. Neither change establishes that quality has been maintained. A sample reviewed later by another person can establish whether closures still meet the agreed criterion. The cost of that sample belongs to the evaluation programme and should appear in the budget when the net benefit of assistance is calculated.

## From priority to authorisation

CrowdStrike announced Charlotte AI Agentic Response to investigate detections and guide next steps within expert-defined guardrails. [Its April 2025 corporate release](https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-unleashes-new-agentic-outcome-driven-ai-innovations/) describes the offering but does not publish how many actions each customer executes or under what authorisation. Prioritising a detection is not the same as starting a response.

{{ include_html("snippets/analisis-de-empresas/sp500/crowdstrike/umbral-operativo.html", anim_shell="on") }}

An analyst receives a queue ordered by risk. An investigation can gather evidence, link assets and suggest next steps, but a sensitive action must respect customer permissions and require authorisation where the workflow demands it. Closing a false alert, isolating a host and blocking an account have different consequences. The system should record what it proposed, who approved it and what happened.

The example considers 100 prioritised detections and changes how many move to authorised investigation. In the first state, 90 are approved and that low-risk category could be automated with auditing. In the second, 60 proceed, so the team reviews its prioritisation rule. In the third, only 20 are authorised, so the action should not be automated for the rest. These are assumptions, not CrowdStrike data.

The transition from classification to investigation needs a record of the original signal, related entities, agent questions, retrieved evidence, confidence and approving person. If the investigation finds a privileged account or critical host, the workflow may escalate even when the score is low. Authorisation rules should depend on impact and each organisation’s configured permissions.

To evaluate the product, measure eligible detections, investigations started, approvals, completed actions, reversals and false negatives. The denominator cannot be only cases the system chose to investigate. A correct closure should be checked in a later audit over a fixed window, keeping investigation speed separate from containment and remediation.

The economics compare analyst hours released with review cost, licences and expected risk from an incorrect response. Automating a low-impact investigation may pay. An irreversible action without approval can outweigh those savings. If authorisation level changes, the number automatically closed also changes and should be reported by policy.

CrowdStrike confirms the announced capabilities and guardrails, not a universal result. If more authorised investigations preserve quality and reduce time without raising reversals or harm, the customer can expand that category. If serious errors rise or evidence cannot be audited, require human approval. The hypothetical counts make visible where autonomy changes.

## What happens when nobody disagrees

Two analysts and the assistant may agree because all three saw the same incomplete file. Reviewing disagreements alone excludes that shared failure. I would reserve some review time for randomly selected agreements and give a second team access to the original evidence.

CrowdStrike describes [Charlotte AI capabilities](https://www.crowdstrike.com/en-us/platform/charlotte-ai/), the [role of an agent](https://www.crowdstrike.com/en-au/cybersecurity-101/artificial-intelligence/ai-agents/) and [workflow automation](https://www.crowdstrike.com/en-us/blog/new-falcon-fusion-features-refine-workflow-automation/). Its discussion of [AI governance](https://www.crowdstrike.com/en-us/cybersecurity-101/artificial-intelligence/ai-governance/) helps frame who reviews a shared decision. In each check I would record whether the outcome changed or the team simply completed the file.

In this illustrative test there are a thousand decisions and twenty initial disagreements. Independent review finds ten errors among those twenty cases. Finding ten more among the 980 agreements doubles the number of detected errors even though initial agreement stays at 98%. These invented data illustrate a limitation of the metric.

{{ include_html("snippets/analisis-de-empresas/sp500/crowdstrike/decision.html", anim_shell="on") }}

## Another queue inside the company

A product team prepares a new version of an internal application. Before closing the change, it needs to determine whether differences from the previous version warrant further review. This scene is illustrative. [CrowdStrike says its product](https://www.crowdstrike.com/en-us/blog/how-falcon-aspm-secures-charlotte-ai-genai-applications/) security team uses Falcon ASPM in its infrastructure, including the Charlotte AI environment. The corporate article describes visibility into dependencies and changes and shows product views in its figures.

Internal use offers a different perspective from case triage. The tool helps gather information for reviewing a change. Acceptance belongs to the product security process. The source describes the use of the company’s own product, but does not publish how many changes were examined, how long each review took or what share needed a second intervention. Nor does it identify how much of the result comes from learned models as distinct from controls and human work.

Product review has a different timetable. A pending decision may delay a release, but it may also protect future working time if it identifies an important issue. Measuring speed alone creates an incentive to close matters before they are clear. A balanced comparison retains reopened reviews, approved exceptions and differences between small and large changes. The company describes monitoring its infrastructure with ASPM. The public documentation does not establish a timely review rate or the share of decisions changed after consulting the tool.

## Putting a price on recovered time

Suppose a month contains 5,000 comparable cases. The usual process takes six minutes of attention per case. The assisted process takes four, including reading and validation. The difference is 10,000 minutes, or about 167 hours. At an attributable cost of &#36;45 an hour, the gross value is &#36;7,500. This hypothetical calculation illustrates the method and does not represent a CrowdStrike price or reported result.

{{ include_html("snippets/analisis-de-empresas/sp500/crowdstrike/coste.html", anim_shell="on") }}

Add &#36;4,500 of monthly integration and operating costs and &#36;1,500 of additional reviews. The potential value is &#36;1,500. If those reviews cost &#36;4,000, the balance falls to minus &#36;1,000. Break-even occurs at &#36;3,000 of additional reviews. The comparison is valid only if the initial four minutes exclude that second piece of work. Counting it twice would make the system look less attractive than the measurement indicates.

The gross value of &#36;7,500 assumes the recovered hours have an alternative use at that price. If the team has spare capacity, fewer minutes may have little immediate effect on cash. If a backlog would otherwise require overtime, the value may be closer to the cost avoided. A budget decision needs to establish which situation describes the team. It should also distinguish initial integration expenditure from recurring monthly costs, so that a short horizon does not obscure the investment.

In a pilot it is worth deciding in advance what happens if volume falls. With 2,500 cases and the same two-minute difference, recovered time would be about 83 hours, worth &#36;3,750. If the &#36;4,500 operating cost remains and additional reviews cost &#36;1,500, the balance would be negative by &#36;2,250. The calculation shows why a favourable time average can coexist with an unfavourable economic decision for a small contract. Fixed and variable costs need separate measurement.

The example uses minutes actually worked. A system may respond in seconds yet require several minutes of human reading. It may also leave a recommendation pending until a supervisor is available. Generation speed is interesting for the user experience, but service capacity depends on the work accumulated across everyone involved. Compare complete shifts and retain the number of cases finished. If assistance increases initial closures and also reopenings, the monthly record should link both movements to the original case so that the same need does not count as two independent successes.

## The cost of being wrong

The previous calculation values time and leaves out the possible cost of an incorrect priority. A case handled late may generate additional work, service failures or consequences for the client. There is no uniform price for those outcomes. Record separately cases in which an important review was delayed and those that consumed unnecessary attention. An average can conceal a small group of cases with large consequences.

{{ include_html("snippets/analisis-de-empresas/sp500/crowdstrike/resultado.html", anim_shell="on") }}

A cautious test starts with closed cases and retains the information available at the time of the decision. A second group reviews disagreements without knowing which system proposed each option. The usual process can then be compared with assistance over equivalent periods. If assistance reduces minutes but worsens the number of important cases handled on time, the decision requires both effects to be valued. The published agreement figure provides a starting point for framing the test.

The price of a disagreement cannot be inferred from its frequency either. One group may record many cheap disagreements and another a few that consume entire working days. An estimate needs to link each review to the work it generated and separately record consequences that cannot yet be valued. It is reasonable to retain an unpriced category when the evidence does not support a figure. Assigning every error the same amount would give an appearance of precision to a calculation that depends on different circumstances.

A retrospective review can find cases in which both processes agreed and nevertheless made a poor decision. A control sample should therefore include agreements as well as disagreements. The expert reviewing it needs clear criteria and the information available at the time. If later information is used, identify that second assessment separately. Its result may help explain consequences, but it answers a different question. Retaining both views distinguishes disagreement between reviewers from a decision that appeared reasonable with incomplete information.

## Reviewing changes on time

In product security, the unit can be a change requiring review before release. Suppose there are one hundred changes in a month. Under the usual process, eighty are reviewed on time, compared with ninety when additional information is available. The improvement is ten timely reviews. To value it, check whether the same criteria determine which changes enter the denominator and whether the team maintains review quality.

If each avoided delay saves two hours of coordination at &#36;60 an hour, ten avoided delays have an illustrative value of &#36;1,200. A monthly cost of &#36;1,800 leaves a negative balance of &#36;600. The result changes if the hours avoided per delay are four and everything else remains constant. None of these figures comes from a CrowdStrike measurement. The company describes internal use of ASPM without quantifying this economic effect.

The example of one hundred changes needs a deadline defined in advance. If the deadline is extended after a change is late, recorded timeliness can improve without the work finishing any earlier. Keep the original and revised dates alongside the reason for the exception. A team may legitimately decide to postpone a release. The measure should distinguish that planning change from a review completed within the original commitment.

There is an important limit to the value of avoiding delays. Some releases have a contractual date while others can wait without material cost. Mixing them under a single rate may overstate the benefit. The owner should identify which delays actually displaced work, which consumed coordination time and which were resolved within the planned allowance. It is also worth separating the cost of maintaining visibility from the cost of performing reviews. A team may choose to review more changes because it has better information and spend more overall. That increase needs an explanation of scope before it can be interpreted as a loss of efficiency.

## Separating technology from organisation

A better organised queue can reduce time even when the model stays the same. Clearer documentation, adequately staffed shifts and a consistent escalation policy also help. To attribute an improvement to Charlotte AI, compare periods with similar conditions and record changes in process. When a new tool and a new working policy arrive together, the observed effect belongs to the combination until a more precise comparison is available.

The same care applies to the product team. Faster review may reflect smaller changes or a larger team. ASPM information can assist review, but the result needs a record linking each change to its date, size, owner and decision. Justified exceptions should remain visible so that an apparent improvement cannot depend on reclassifying unfinished work.

A comparison between teams needs to consider their responsibilities. A service with clients of different sizes may receive alerts of differing complexity. If a team adopts assistance and also receives a simpler portfolio, its average cost could fall even if each type of case takes the same time. Comparing equivalent groups helps separate the two movements. When the mix changes persistently, report both group results and the total cost actually borne by the service.

To isolate the effect of assistance, an organisation could compare groups of cases assigned on equivalent criteria over a defined period. Selection should be fixed before results are observed. If the team reserves assistance for easy cases, the time difference will also reflect that selection. If a person works in both groups, learning may carry across them. Record that overlap and examine whether it changes the interpretation. A small test can reveal measurement problems before the company commits to a wider integration.

## CrowdStrike’s accounts

In the third quarter of fiscal 2027, ended 31 October 2026, [CrowdStrike reported revenue](https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-reports-third-quarter-fiscal-year-2027-financial/) of &#36;1,583.419 million. Subscriptions contributed &#36;1,502.926 million and professional services &#36;80.493 million. The company reported &#36;6,260.640 million of annual recurring revenue, or ARR, at the closing date. This measure annualises the value of subscription contracts under its definition and has a different basis from revenue recognised in the quarter.

{{ include_html("snippets/analisis-de-empresas/sp500/crowdstrike/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/sp500/crowdstrike/escala.html", anim_shell="on") }}

The financial presentation does not establish how much of those sales relates to Charlotte AI or how much internal use saves. The distinction matters to readers seeking to connect a product decision to the accounts. Subscription revenue may reflect the purchase of several modules. Analyst time released may increase capacity without appearing as a cost reduction. Both routes merit tracking with their own measures and time horizons.

The distinction between subscriptions and professional services helps interpret the business. The former represent contracts for access to the platform and the latter are a separate revenue category in the accounts. Neither line is an income statement for Charlotte AI. Estimating the commercial effect of assistance would require data on purchases, renewals and associated costs, with a consistent product definition. Aggregate growth can include price changes, expansion by existing customers and new contracts.

## Automating triage with visible boundaries

A SOC alert queue consumes analyst time, but closing false positives quickly can also hide weak signals. CrowdStrike launched Charlotte AI Detection Triage with bounded autonomy and reports accuracy above 98% plus an average of more than 40 hours of routine work avoided each week in its [general-availability announcement](https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-delivers-next-breakthrough-ai-powered-agentic/). These are vendor results, not a universal rate for every customer or threat category.

The offer expanded with [AgentWorks for building and testing agents in Falcon](https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-launches-charlotte-ai-agentworks-ecosystem-building). Its [product page](https://www.crowdstrike.com/en-us/platform/charlotte-ai/charlotte-ai-agentworks/) lists triage, phishing, threat hunting and response workflows supported by platform data and connectors. The mechanism turns playbook knowledge into executable steps, but customers must define which actions can run without approval.

Announcements of [coordinated cross-domain investigations](https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-unveils-next-evolution-agentic-soc/) and [detection of agent insider threats](https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-extends-agentic-soc-detect-and-stop-agent-insider) show a direction toward broader investigations. Some functions were announced for later phases, so they should not be treated as generally deployed and proven. CrowdStrike also introduced an [agentic security workforce](https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-unleashes-agentic-security-workforce-transform) for automating specific workflows.

The alternative is to have each analyst investigate every alert manually, reducing automated-action risk while leaving the queue slower. An agent can summarize and prioritize first, escalating privileged credentials or ambiguous signals. The key limit is the accuracy denominator, alert type and customer data quality. A claimed labor reduction shows value only when review remains traceable, reversible and able to reach a human.

## What evidence would change the conclusion

The public evidence supports the company’s evaluation of decision agreement and its description of internal use of its monitoring product. Establishing an economic service improvement requires full elapsed work times, additional costs and results by severity in an identified population. Establishing a product security improvement requires change volumes, deadlines and comparable review criteria. Work records can answer these questions without disclosing sensitive client information.

A favourable conclusion should withstand changes in case mix and the cost of second reviews. If it disappears when difficult cases are included, the aggregate result will have described a limited part of the work. If it persists with stable criteria and full costs, the company will have a stronger basis for expanding use. The same principle applies to internal changes, where timeliness must be accompanied by reviews that maintain their quality.

A useful test for a service owner would bring together three views of the same period. One would show total work per validated case, another errors by severity and the third compliance with agreed deadlines. Each should identify included and excluded cases. If cost improves and the other measures remain within agreed limits, there would be a basis for expanding use in that population. If the result depends on removing difficult cases, that restriction would need to remain visible in the conclusion.

The final decision needs an owner and a review date. A favourable result in a normal month may cease to hold during a peak in demand. Volume changes the allocation of fixed costs and the pressure on reviewers. Periodic evaluation should retain the history of system and process changes alongside outcome figures. If the service policy changes, start a new comparison or explain the break in the series. The team can then expand use where the evidence holds and retain additional review where uncertainty remains.

[Explore all company analyses](../index.md)
