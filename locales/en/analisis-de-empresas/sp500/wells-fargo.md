---
title: Wells Fargo · How it uses AI
seo_title: "Wells Fargo AI use cases in account queries and software development"
description: "How Wells Fargo handles account inquiries in its mobile app and supports software developers with AI."
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "Fargo helps find transactions and can hand off the request."
  - "The bank reported more code where it deployed the tool."
  - "Rework per accepted change helps test how much effort is saved."
---

# Wells Fargo · An account question starts in the app

{{ include_html("snippets/analisis-de-empresas/sp500/wells-fargo/laboratorio.html", anim_shell="on") }}

## An account question starts in the app

A customer wants to know whether a transfer is still pending. She opens the app and asks about her activity. If Fargo can find the available information, it can help her check the status. If the question needs further intervention, a route to support must exist. This hypothetical scene distinguishes a displayed answer from a resolved inquiry. The latter requires knowing whether the customer understood the outcome and contacted the bank again.

<figure>
  <img src="/assets/images/wells-fargo/wells-fargo.jpg" width="979" height="1306" style="width:100%;max-width:540px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Entrance to a Wells Fargo building in San Francisco">
  <figcaption>Entrance to a Wells Fargo building in San Francisco in 2007.<br><small><a href="https://commons.wikimedia.org/wiki/File:Wellsfargohq.jpg">Laimerpramer · Wikimedia Commons</a> · 2007-01-01 · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · Resized and recompressed</small></figcaption>
</figure>

Wells Fargo describes Fargo as its virtual assistant and reports a separate use of generative AI with software engineers. The customer flow concerns account activity and service. The engineering flow concerns software changes. Both can save initial work while creating review or correction work later. The business decision depends on completed service and accepted changes, with quality measured for each population.

{{ include_html("snippets/analisis-de-empresas/sp500/wells-fargo/recorrido.html", anim_shell="on") }}

For an account enquiry it is possible to check whether the customer completed the task. In development the team must wait for the change to pass review and tests.

The bank reported nearly 600 million autonomous customer interactions with Fargo in 2025. It also reported 35% more code written where generative AI was deployed with engineers, alongside shorter cycle times. These statements describe different measures. Neither identifies the bankwide reduction in spending or the rate of defects. A decision to expand requires a more complete account of outcomes. [Informe anual](https://www.wellsfargo.com/assets/pdf/about/investor-relations/annual-reports/2025-annual-report.pdf)

## Fargo handles questions within its scope

The 2022 announcement linked Fargo to Google Cloud AI. The 2025 report places it among the bank’s AI applications. Its interaction figure measures autonomous activity. That passage does not publish a correct-resolution rate by intent or the number of unique customers. One person may make several inquiries during a session. [Fargo announcement](https://newsroom.wf.com/English/news-releases/news-release-details/2022/Wells-Fargos-New-Virtual-Assistant-Fargo-to-Be-Powered-by-Google-Cloud-AI/) · [Annual report](https://www.wellsfargo.com/assets/pdf/about/investor-relations/annual-reports/2025-annual-report.pdf)

{{ include_html("snippets/analisis-de-empresas/sp500/wells-fargo/avisos.html", anim_shell="on") }}

An activity search may end when the customer finds a transaction. It can also open another question about an unfamiliar payment. Evaluation needs to identify the initial intent and subsequent outcome. If an inquiry changes category, the record should retain that transition. Counting every answer as a resolution can inflate the benefit of a long session. A session-level measure can show whether the original need was met.

Escalation is an operational outcome worth tracking. A transfer to an agent can be appropriate when the inquiry exceeds the assistant’s scope. Cost includes agent time and possible repetition of information. A failed transfer can generate a new contact through another channel. Teams should compare time to resolution and repeat contacts by inquiry type. A safe handoff can be valuable even when autonomous completion is impossible.

## Two enquiries, three outcomes

Wells Fargo reported nearly 600 million autonomous Fargo interactions in 2025. [The CEO letter in its annual report, page vii](https://www.wellsfargo.com/assets/pdf/about/investor-relations/annual-reports/2025-annual-report.pdf) counts activity, not resolved enquiries. Two customers may ask about a pending transfer and get different outcomes: a clear status or a handoff that later returns as another contact.

{{ include_html("snippets/analisis-de-empresas/sp500/wells-fargo/umbral-operativo.html", anim_shell="on") }}

The first enquiry asks whether a transfer is still pending. Fargo may read the available status, explain that it is in progress and close the question. The second asks about the same movement but finds no sufficient confirmation. It should hand off to the right channel, retain context and avoid promising the money will arrive within an hour without evidence.

This hypothetical example follows two cases from the start. In case A, two interactions lead to a resolution and zero later contacts. In case B, three interactions do not close the issue and a later contact occurs. In case C, the conversation is handed to a person, who resolves the case, but a follow-up is recorded to confirm the outcome. These are not Fargo data.

The annual interaction count does not reveal what happened after an answer. A per-enquiry record should link initial intent, messages, handoff, confirmed resolution and same-issue repeat contact in a fixed window. If the customer returns because the status changed, that contact may be an update, not necessarily a failure. Stable rules are needed for that label.

A sample audit would check transfer status, information shown, handoff channel and final outcome. It would separate answered enquiries from resolved issues and repeat calls. The bank could compare similar reasons by channel and measure total cost to resolution, including agent time spent collecting the information again.

In the first case, self-service makes sense if the status is verifiable. In the second, better data coverage is not enough if the system presents certainty without confirmation. In the third, handoff is appropriate if context arrives and the outcome is confirmed. A later contact matters because initial interaction, resolution and follow-up are different units.

Wells Fargo publishes annual volume but not the distribution of these journeys. This example does not turn nearly 600 million interactions into unique customers or 600 million closed issues. Evaluating service requires unique enquiries, verified closures and later contacts by reason. That avoids repeating the earlier visual mechanism and follows an enquiry end to end.

## Engineering reviews software changes

The annual report describes broad access to Microsoft tools and an internal platform offering multiple models and controlled data. About 190,000 employees had access to Copilot Chat and about 25,000 users to the internal platform, according to the report. These populations differ from the engineers where more code was observed. Tool availability does not establish daily use. [Annual report, p. 9](https://www.wellsfargo.com/assets/pdf/about/investor-relations/annual-reports/2025-annual-report.pdf)

Where generative AI was deployed with engineers, Wells Fargo observed 35% more code written and shorter cycles. Management said it had not reduced resources and could do more work. The report does not give the cohort size, observation period or defects per change. Code written can increase through changes in style and task size. A change accepted after review is a more useful unit for an economic test.

A software change passes through design, writing, testing and review. If writing speeds up, the review queue can grow. Total time depends on the bottleneck and the quality of proposed code. Recording time to acceptance and subsequent work shows whether capacity shifts between functions. Comparisons should group changes of similar size and risk. A change affecting a critical service can need more review than a routine update.

## What the accounts show

In 2025 Wells Fargo reported about &#36;83.7 billion in revenue, &#36;54.8 billion in noninterest expense and &#36;21.3 billion in net income. These are consolidated annual figures. Spending includes many activities unrelated to Fargo or Engineering. The bank reported a 66% efficiency ratio. Revenue changes can alter that ratio without reducing cost per inquiry. [2026 proxy](https://www.wellsfargo.com/assets/pdf/about/investor-relations/annual-reports/2026-proxy-statement.pdf)

The Q3 2026 release places revenue at &#36;21,870 million in the quarter’s financial presentation. The bank operates consumer, commercial, corporate and investment banking, and wealth management businesses. The aggregate includes businesses with different costs and revenue sources. Connecting a service improvement to the total account requires eligible volumes, costs and capacity changes. [Q3 results](https://www.sec.gov/Archives/edgar/data/72971/000007297126000327/wfc-20260930.htm)

An engineering improvement can increase delivery with the same team. Valuing that benefit calls for measuring accepted changes and delivery outcomes. If the extra work was unnecessary, more output may not justify the cost. The account should separate released hours, avoided spending and the value of approved additional work. The statement about stable resources supports that distinction.

## An economic test per resolved inquiry

Suppose there are 1,000 comparable inquiries per month. On the usual route each takes eight staff minutes at &#36;36 per hour. The proposal requires &#36;3,000 in operation, two minutes of oversight per inquiry and &#36;12 per additional follow-up contact. The baseline includes 100 subsequent contacts at &#36;12. These are hypothetical assumptions unrelated to the bank’s actual costs. Both routes must reach a correct outcome.

{{ include_html("snippets/analisis-de-empresas/sp500/wells-fargo/coste.html", anim_shell="on") }}

Baseline cost is 1,000 × 8/60 × 36 + 100 × 12 = &#36;6,000. Proposal cost is 3,000 + 1,000 × 2/60 × 36 + 12n = 4,200 + 12n. With 100, 150 or 200 follow-up contacts it costs &#36;5,400, &#36;6,000 or &#36;6,600. Savings are &#36;600, zero or −&#36;600. Break-even occurs at 150 contacts. The count covers events after the initial inquiry within the same follow-up window.

The test can assign eligible inquiries to both routes and check a sample of answers against authorised records. It should count subsequent contacts across channels and distinguish correct resolutions from abandonment. A decline in contacts can indicate difficulty finding help. If cost falls while significant errors rise, the result needs review. The quality limit should be defined before the test. The denominator is all assigned inquiries, including those that need an agent.

## The call that comes the next day

A customer asks about an unfamiliar charge in the app. Fargo finds the transaction and the conversation ends. The next morning she calls to dispute it. Counting conversations makes the first one look complete. Following the reason for contact reveals unfinished work.

I would compare [Wells Fargo’s digital figures](https://newsroom.wf.com/news-releases/news-details/2026/Wells-Fargo-Reaches-Major-Digital-Milestones/default.aspx) with its [customer service channels](https://www.wellsfargo.com/help/) and the difficulties described by the [CFPB](https://www.consumerfinance.gov/data-research/research-reports/chatbots-in-consumer-finance/chatbots-in-consumer-finance/). In an authorised sample I would link contacts by reason for seven days and check whether referrals reached the right person. A necessary call routed correctly can be a good outcome.

Of a hundred hypothetical conversations, eighty end inside the app. If twenty lead to another contact about the same issue, sixty remain without an observed repeat. Establishing how many actually solved the problem also requires asking customers who gave up.

{{ include_html("snippets/analisis-de-empresas/sp500/wells-fargo/decision.html", anim_shell="on") }}

## From code written to accepted changes

For engineering, a comparison can measure work hours until a change is accepted. The sample needs categories of complexity, criticality and team experience. Automated tests provide partial evidence of function. Reviewers can identify defects that appear after integration. Recording rework and review time avoids rewarding code that needs more corrections. A consistent observation window is necessary for later defects.

{{ include_html("snippets/analisis-de-empresas/sp500/wells-fargo/escala.html", anim_shell="on") }}

A team can compare a sample of assisted and unassisted changes under the same review criteria. If the team receives more complex tasks after deployment, a simple time comparison can mislead. Recording change type allows adjustment for mix. The account should include licences, support, training and human checking. Less writing time has value when it translates into accepted work. Review effort may be the limiting factor even as output grows.

The governance decision for Fargo starts by defining which types of inquiry can be resolved automatically. A change in available capabilities changes the mix of inquiries handled. Adding harder questions can raise escalation rates even if the system works better. Results should be retained by intent and enablement date. Comparisons need to identify when service scope changed.

An account response uses sensitive information. Evaluation design should check that the user accesses only authorised data and that answers follow channel rules. A sample of correct answers alone does not demonstrate access control. Incidents need an owner and an escalation route. The cost of maintaining those controls belongs to service operation.

A repeat contact may occur because the transaction changed after the first answer. Service assessment needs to distinguish a new situation from an incorrect or incomplete response. An intent identifier and timestamps help reconstruct the sequence under applicable privacy rules. A reviewed sample can estimate the share of repeat contacts that was avoidable.

Abandoned inquiries deserve their own category. A person may close the app after receiving a useful answer or because help was unavailable. Both situations produce a session without an immediate follow-up contact. Evaluation can combine completion signals with an authorised follow-up sample. Where evidence is insufficient, the unknown state should remain in the denominator.

In engineering, more code written can reflect changes in language, libraries or task scope. Counting lines requires a stable definition of generated, edited and accepted code. Integrated changes provide another view. Neither measure alone captures delivered value. A team can check work against service objectives and test outcomes.

Reviewing a change can uncover faults that automated tests miss. If assisted code increases review load, the author’s improvement may transfer work to others. Recording hours by role and time spent in the queue helps expose that transfer. The cost of a later defect depends on severity and recovery effort. A sample limited to integration can miss that burden.

An inquiry test needs a defined follow-up period. Observing subsequent contacts for one day can miss issues that recur a week later. A longer window may include unrelated contacts. The owner can compare several windows and review a sample of links. The decision should document how much the balance changes with the chosen definition.

In the economic example, the baseline eight minutes represent staff work. If some inquiries were already autonomous, the comparison should use only the volume that would change route. Assigning manual cost to all historical activity would exaggerate savings. The sample should identify eligible cases before assignment. It also needs to record oversight costs for inquiries that end with an agent.

The &#36;12 per follow-up contact is a uniform assumption. In practice, some contacts may be resolved quickly while others require a long investigation. An account by category can assess that difference. If the proposal generates fewer but more complex contacts, average cost may rise. Sensitivity should test both contact volume and cost, avoiding double counting of staff time already included.

A quality evaluation can compare a sample of inquiries resolved on each route with the expected answer from records. Discrepancies need human review and severity classification. An average may hide an inquiry type with significant failures. Before expansion, the owner should define category limits and a way to suspend use when data or the application changes.

Technology cost can include licences, infrastructure, testing and incident support. Some costs remain when volume falls. Others rise with each inquiry or change. Separating them helps calculate a volume threshold for expansion. The overall budget may also include other modernisation programmes. A documented allocation avoids attributing all the cost or benefit of those programmes to the assistant.

The annual report says management kept resources in the engineering areas described. This frames the improvement as reported additional capacity. Turning it into a financial measure would require observing necessary deliveries, available hours and spending actually avoided. If demand exceeds capacity, an improvement may reduce the queue. With low demand, additional capacity may have limited value.

An inquiry can start in Fargo and end in a call. Channel reporting would show an autonomous interaction and a human contact. To value the process, the team needs to link them where privacy rules and available identifiers permit. Total cost includes both steps. If linkage is unavailable, an interval can be estimated and the untracked share reported. This makes the uncertainty visible in the decision.

The annual source uses the term autonomous interactions. Interpreting that category requires knowing the rules for the start and end of an interaction. A session with several questions may generate more than one event. Instrumentation changes can move the figure without changing the experience. A metric dictionary and sample checks can preserve comparability across periods. The published total is a starting point for that analysis.

The owner can classify inquiries as information requests, attempted actions or exceptions. Each category has a different expected outcome. Displaying a correct status may be sufficient for an information request. An action requires checking completion. An exception may need an appropriate transfer. A single success rate needs explicit weights so easy questions do not dominate the reading. Reporting each category also reveals where improvements are needed.

In a handoff, the agent may receive enough context or ask the customer to repeat the inquiry. Handling time can vary because of that difference. A test can compare transfers with context against those requiring reconstruction, controlling for case type. The cost of securely transferring information should also be included. Evaluation needs to verify that context is correct and relevant before attributing savings to it.

Engineering can record the start, first review, acceptance and subsequent incident dates for each change. Differences between dates measure elapsed duration. Hours recorded by authors and reviewers measure work. If duration falls with stable hours, the improvement may come from less waiting. If review hours rise, the team should check whether final quality justifies that extra work. These clocks answer different management questions.

Defect comparison needs a common observation window. Recent changes have had less opportunity to produce detected incidents. Analysis can be limited to changes with sufficient follow-up and show how many remain outside the sample. It can also separate defects by severity. One significant incident may outweigh the value of many hours released. The service owner should agree expansion limits before seeing the result.

The monthly service calculation compares an eligible population moving between routes. Follow-up contacts are additional events within a common window. If someone returns twice, both events incur cost in the example. A team may count affected people to study experience and events to calculate expense. Each indicator’s definition should accompany the chart. Changing units can shift break-even without any change in service. The test should retain both measures where possible.

The financial hypothesis also depends on staff cost. An avoided hour can release capacity without reducing payroll. If demand allows time to be reassigned to other cases, the benefit appears in additional resolved work. If the bank avoids overtime, spending may change directly. The possibilities should be presented separately. The illustrative model values work at a uniform rate and needs real data before it can become a cash forecast.

A controlled test can assign eligible inquiries comparably by type and period. If random assignment is unavailable, the comparison should describe differences in customers, hours and channels. An app change during the test may affect outcomes. Keeping a version record helps separate those stages. Cases with missing data should appear in the report alongside an explanation of their possible effect. A favourable average should be tested against plausible outcomes for unknown cases.

The report mentions access to internal and Microsoft tools. Those figures show availability across populations with denominators different from Fargo interactions. An owner can measure active users per period and accepted tasks per user. Enabled access is a prerequisite for use, while some people may not need the tool in a given period. A licence renewal decision needs effective use and alternatives. It should also account for support and training.

A budget can show the cost of maintaining an existing capability separately from expanding it to another group. Expansion may require additional testing, training and support. If infrastructure has spare capacity, part of the initial spending may be small. Once a technical limit is reached, the next tranche can cost more. Scenario accounts help identify which volume and quality justify the next investment. The owner should revisit assumptions at that point.

Inquiry comparison can include a sample of users who do not complete the digital journey. Restricting measurement to finished sessions makes difficult cases disappear from the result. Authorised follow-up can identify whether resolution occurred later through another channel. Where information is insufficient, the number of unknown cases should be shown and their effect calculated under different assumptions. A decision sensitive to those assumptions needs more evidence.

For engineering, an accepted change can be defined as a reviewed modification meeting agreed criteria and integrated into the codebase. A release may contain several changes, so their relationship should be retained. Splitting work into smaller changes can raise the number of acceptances without delivering more value. The test should also observe service outcomes and the work required to maintain them. This guards against interpreting an administrative counting change as productivity.

The owner can close the test with a sensitivity account. First, volume and cost per contact are held fixed to identify the effect of repeat contacts. Then channel costs and the share of inquiries requiring staff can vary. The comparison needs the same definition of correct resolution. If the balance changes sign under plausible assumptions, further observation is useful before committing additional spending. The decision record can state which assumption drives the uncertainty.

An incident review can link a failure to the change that introduced it where evidence permits. Some failures have several causes and others lack a confirmed link. The team should retain those categories to avoid automatic attribution. Comparing assisted and manual changes requires the same investigation method and observation period. This identifies recovery work accompanying deliveries. The result can then be checked alongside time to acceptance and the number of accepted changes.

In engineering I would take the same care when matching [Copilot usage fields](https://docs.github.com/en/copilot/reference/copilot-usage-metrics/metrics-api-fields) to [code review](https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/code-review). I would follow the change through merge and check whether the team later had to revert it.

## A copilot needs a task and a boundary

A service call can begin with a simple question and end in a credit decision, a transfer, or a follow-up promise. Wells Fargo’s 2025 annual report says its AI agents are being deployed for routine tasks in contact centers and help desks, and to prepare parts of commercial underwriting analysis. The bank says employees review the material before making decisions. It reports a 35% increase in code written where GenAI was deployed, but also says that capacity is being used to do more work rather than reduce resources. That distinction makes workflow outcomes more useful than output volume alone. [investment priorities for AI automation](https://www.wellsfargo.com/assets/pdf/about/investor-relations/earnings/fourth-quarter-2025-financial-results.pdf#page=19)

Scale did not arrive all at once. In August 2025, Wells Fargo and Google Cloud announced use of Agentspace to help teams automate routine tasks and improve customer service. The release gives no resolution rate or hours saved. A call pilot should therefore compare equivalent inquiries and record whether the answer resolves the issue, whether an employee corrects it, and whether the customer contacts the bank again. A faster summary can still help without closing the case, provided it is not counted as a resolution. [Google Agentspace for customer-service tools](https://newsroom.wf.com/news-releases/news-details/2025/Wells-Fargo-announces-expansion-of-strategic-relationship-with-Google-Cloud/)

In July 2026 the bank introduced AI Teammate inside Advisor Gateway. The conversational tool lets advisors and support staff retrieve information and complete everyday work. This is a different setting from retail customer service. It does offer an operational clue: the assistant sits inside a workspace that already brings together data, tools, and workflows. The release says future capabilities may prepare client conversations, but that does not show that the tool already recommends investments or that such suggestions have been validated. [AI Teammate in Advisor Gateway](https://newsroom.wf.com/news-releases/news-details/2026/Wells-Fargo-introduces-AI-Teammate-bringing--AI-powered-support-to-the-advisor-experience/default.aspx)

Advisor Gateway launched in May 2026 with one-click access to more than 200 tools and applications. Wells Fargo said Wealth and Investment Management had invested $1 billion in technology over several years. That foundation helps explain why an assistant integrated into a common desktop might reduce searches across systems. To attribute savings to the assistant, the team would need to record time per task, source consulted, and corrections while keeping permissions and case complexity comparable. [more than 200 Advisor Gateway applications](https://newsroom.wf.com/news-releases/news-details/2026/Wells-Fargo-launches-Advisor-Gateway-for-financial-advisors/default.aspx)

{{ include_html("snippets/analisis-de-empresas/sp500/wells-fargo/capital-publicado.html", anim_shell="on") }}

In January 2026, Wells Fargo named Faraz Shafiq head of AI Products and Solutions. The bank said his role would include scaling enterprise platforms and working across business lines. The appointment is an organizational choice, not evidence that service improved. A next measure should track how long teams take to turn an approved use case into a used workflow, how many corrections it needs, and which incidents require a pause. [enterprise artificial-intelligence leadership](https://newsroom.wf.com/news-releases/news-details/2025/Wells-Fargo-Names-Saul-Van-Beurden-to-Lead-Artificial-Intelligence-Kleber-Santos-to-Expand-Responsibilities-and-Serve-as-Co-CEO-of-Consumer-Banking-and-Lending-with-Van-Beurden/)

The bank also expanded executive ownership of AI. In November 2025 it named Saul Van Beurden to lead AI across the company and said business leaders would need to rethink operations alongside technical teams. That supports assigning a process owner and risk owner to each use case. A useful trial would keep human review for credit decisions and payments, then measure classification errors and waiting time. If an agent only advances an answer that later has to be redone, a speed metric hides a cost passed on to the customer. [Faraz Shafiq to lead AI products](https://newsroom.wf.com/news-releases/news-details/2026/Wells-Fargo-Names-Faraz-Shafiq-as-Head-of-AI-Products-and-Solutions/default.aspx)

## Governance and signals through 2028

Expansion through 2028 can be evaluated by inquiry type and engineering team. For Fargo the relevant outcomes are correct resolution, escalation and repeat contact. For engineering they are time to acceptance and subsequent defects per change. Sustained improvement requires comparable series and identifiable versions. If the definition of interaction or accepted change changes, the owner should mark the break in the series.

{{ include_html("snippets/analisis-de-empresas/sp500/wells-fargo/resultado.html", anim_shell="on") }}

An alternative for frequent inquiries is better navigation to information already available. In engineering it may be better libraries, tests or documentation. Comparing those routes identifies where assistance adds value. A clearer interface can reduce inquiries without adding a model. Economic analysis should include the cost of maintaining each alternative and the population of tasks where it is useful.

The service owner can schedule sample reviews and a mechanism to withdraw failing capabilities. In engineering, repository owners retain review and testing. Suggestions require the same acceptance criteria as other changes. Recording exceptions helps identify recurring errors and decide whether tools, documentation or training should change.

Released capacity can be used for more complex inquiries. Valuing that effect needs handling time, quality and unmet demand. If agents receive a harder mix, their average time may rise while overall service improves. Comparing only minutes per call would miss the mix change. The denominator should cover initial needs and follow outcomes across channels.

Financial review can distinguish transition, operation and retirement costs. Initial investment can include integration and training. Recurring costs include support and controls. As volume expands, some costs change in steps. Evaluation should use the horizon over which the capability is expected to remain. A monthly estimate tests steady operation and needs an additional account for recovering initial investment.

The numerical test assumes each subsequent contact costs the same. An expansion can separate contacts by channel and difficulty, with measured costs. Contacts arising from a new transaction should be classified separately. If follow-up cannot link some sessions, that share needs to be shown. An apparent reduction may depend on incomplete linkage. The decision should check whether the result changes under prudent assumptions for unknown cases.

Published indicators identify substantial activity and a reported improvement in certain teams. Accounts establish the bank’s scale. Demonstrating return requires correct outcomes, staff time and full costs per comparable unit. If a test finds more subsequent work, the initial saving can disappear. The next decision depends on observations for each workflow and agreed quality limits.

## Sources and scope

[Wells Fargo, 2025 annual report](https://www.wellsfargo.com/assets/pdf/about/investor-relations/annual-reports/2025-annual-report.pdf)

[Wells Fargo, Fargo announcement, 2022](https://newsroom.wf.com/English/news-releases/news-release-details/2022/Wells-Fargos-New-Virtual-Assistant-Fargo-to-Be-Powered-by-Google-Cloud-AI/)

[Wells Fargo, Q3 2026 results](https://www.sec.gov/Archives/edgar/data/72971/000007297126000327/wfc-20260930.htm)

[Wells Fargo, 2026 proxy](https://www.wellsfargo.com/assets/pdf/about/investor-relations/annual-reports/2026-proxy-statement.pdf)

**Research cutoff** 21 December 2026. Scenes and simulations are hypothetical.

[Explore all company analyses](../index.md)
