---
title: IBM · How it uses AI
seo_title: "IBM AI use cases in employee requests and accounting entries"
description: Handle employee questions and requests · Prepare and approve journal entries
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "AskHR handles routine requests and passes complex ones to specialists."
  - "Jobotx checks data against the ledger before approval."
  - "Reopened cases change the cost of resolving a request."
---

# IBM · How it uses AI

{{ include_html("snippets/analisis-de-empresas/sp500/ibm/laboratorio.html", anim_shell="on") }}

## Two requests before the close

An employee needs a letter confirming her employment. In another office, a finance analyst has a journal entry pending, with data from several systems. Both scenes are hypothetical. The employee wants to know when the letter will arrive. The analyst needs the entry prepared for the appropriate approval. In both cases, time is spent moving between systems, checks and people with different responsibilities.

<figure>
  <img src="/assets/images/ibm/ibm.jpg" width="1280" height="766" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Exterior of IBM’s Armonk headquarters">
  <figcaption>IBM’s Armonk headquarters in 2010. Corporate context for the analysis of its internal processes.<br><small><a href="https://commons.wikimedia.org/wiki/File:IBM_Corporate_HQ%2C_Armonk%2C_NY.jpg">Mark Hillary · Wikimedia Commons</a> · 2010-08-03 · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · Resized and recompressed</small></figcaption>
</figure>

[IBM presents AskHR and Jobotx](https://www.ibm.com/case-studies/ibm-finance) as examples of its internal transformation. AskHR combines answers to routine questions with employee services. Jobotx uses automation and AI to prepare accounting data for a manager to review. The company publishes figures for both processes, using different units and time horizons. Understanding what has been counted helps distinguish a service improvement from a projected saving that still needs testing.

The owner of each service sees the work differently. HR wants the employee to receive a correct answer and complete the request. Finance needs information to arrive for review with sufficient traceability. A minute saved can have value in either team, but when it is recovered changes its usefulness. During payroll or a financial close, a delay can affect other commitments. Outside those periods, a similar reduction may add capacity without changing a delivery date.

{{ include_html("snippets/analisis-de-empresas/sp500/ibm/recorrido.html", anim_shell="on") }}

An HR reply can settle an employee’s enquiry. A prepared journal entry remains open until it is approved and posted to the correct period.

## The starting point

AskHR has been developed over several years. IBM says it added watsonx Orchestrate in 2025 to extend its generative AI and automation capabilities. It describes around eighty automated tasks and a two-tier support model. The agent can handle routine enquiries while specialists take complex matters. Earlier simplification and integration matter because a conversational interface needs functioning services behind it.

In Finance, IBM dates the start of Jobotx to 2024, building on robotic automation that already covered parts of the work. The deployment described followed in early 2025. The team used ledger data and Apptio tools to identify opportunities. watsonx.ai models helped analyse causes and Orchestrate was integrated with existing automation. The sequence shows that the result combines changes in process, data and technology.

An economic comparison needs to retain that starting point. If the previous process contained manual steps that could be removed without a model, that alternative deserves its own estimate. For letters, a form and current data might have been sufficient. For an entry, a stable rule can check certain fields. The case for adding AI depends on the exceptions remaining after those options have been used and the cost of maintaining them.

AskHR’s evolution illustrates a difficulty in evaluating long-running internal programmes. The company may have changed the interface, available policies and connections to HR systems at the same time. If an enquiry no longer reaches a specialist, any of those changes may have contributed. To identify the model’s contribution, it is useful to compare questions that already had digital answers with others that previously required interpretation. Keeping the enquiry type visible reveals where coverage expanded and where an existing experience improved.

In Jobotx, the prior use of robotic automation provides a particularly useful baseline. The business decision can be compared with keeping those procedures and expanding their checks. The team would need to estimate the effort of adapting rules when systems or accounting policy change. Models also require maintenance and review. A complete comparison assigns update costs to each option and observes how many exceptions become manual work. This allows the expansion to be valued against an already automated process.

## AskHR and the resolved enquiry

Someone may ask where to find a payslip or request a letter. The first interaction seeks information. The second may require a transaction in another system. IBM says AskHR classifies the request, routes it to the relevant area and can initiate a task or generate a response. Human support remains available for more complex needs. The point of closure should reflect what the person asked for and what they actually received.

{{ include_html("snippets/analisis-de-empresas/sp500/ibm/avisos.html", anim_shell="on") }}

[IBM reports 94%](https://www.ibm.com/case-studies/ibm-askhr) containment for common questions. The figure applies to that set of questions. It does not measure the accuracy of every answer or the resolution of every transaction started. If someone asks again through another channel, a measure of isolated conversations may miss that continuity. To study the full service, link the original enquiry, any referral and the eventual resolution, with appropriate privacy protections.

IBM’s case study refers to over 2.1 million conversations annually. It also mentions more than 11.5 million interactions in 2024. [A later piece from HR leadership](https://www.ibm.com/think/leadership/the-way-work-moves/ai-is-changing-work/jcr%3Acontent) reports over 16 million interactions in 2025. A conversation may contain several interactions and the figures do not necessarily share a reporting period. They cannot establish a growth rate for conversations without knowing how each series was constructed.

Containment may mean that a question was not passed to a specialist during the observed contact. To understand the full experience, the team needs to establish how long it looks for subsequent contact and what counts as the same need. Someone may first ask where to find a document and return because it contains an incorrect detail. Depending on the definition, those contacts may constitute one request or two. The measurement policy should remain stable before periods are compared.

It is also worth examining cases where the digital channel was unsuitable. Some requests need contextual interpretation or a conversation with a person. A timely referral may be the right result even if it reduces containment. If the team is rewarded solely for increasing the percentage, useful referrals could be delayed. A balanced evaluation observes time to resolution and answer quality alongside the initial rate.

A common question may have different answers depending on the country or applicable employment conditions. Evaluation needs to check the policy version and authorised context supplied to the system. Samples should protect personal data and be limited to what is needed to verify the result. When information is missing, referral to a specialist may be correct. The containment measure should preserve that distinction so that an incomplete answer does not count as a success. Quality reviews can show which categories need better-maintained information.

## The letter still waiting for a signature

An employee needs proof of employment by Friday. AskHR collects the details on Monday and prepares the request in a minute. If signing happens only on Thursday, delivery depends on the signature queue. Saving another thirty seconds would do little for the employee waiting for the letter.

IBM describes [AskHR](https://www.ibm.com/case-studies/ibm-askhr) as part of its [HR transformation](https://www.ibm.com/case-studies/ibm-transformation/ask-hr). Its discussion of [process redesign](https://www.ibm.com/think/insights/ai-in-hr-needs-a-rethink) suggests following work beyond the conversation. For a new integration I would distinguish [agent functions](https://www.ibm.com/products/watsonx-orchestrate/ai-agent-for-hr) from [handoff to a person](https://www.ibm.com/docs/en/watsonx/watson-orchestrate/base?topic=agents-connecting-live-agent) and check whether all the information collected travels with the request.

In an example with sixty requests ready each morning and capacity to sign fifty, ten more letters are left each evening. In five days fifty accumulate. If the team increases capacity to sixty, the queue stops growing while the earlier backlog remains.

{{ include_html("snippets/analisis-de-empresas/sp500/ibm/decision.html", anim_shell="on") }}

When assessing [IBM’s experience as its own first customer](https://www.ibm.com/case-studies/ibm-client-zero), I would request the age of pending letters alongside the number issued. The oldest request would reveal difficult cases averages can hide.

## An information answer does not authorize a change

IBM describes AskHR as a combination of digital self-service for routine tasks and human advisers for complex cases. Its [AskHR case study](https://www.ibm.com/case-studies/ibm-askhr) reports more than 80 automated tasks and 2.1 million annual conversations, but does not define a resolved conversation or repeat contact. A policy question and a personal-data change do not need the same permission. The operating measure should follow a case through its answer or required approval.

{{ include_html("snippets/analisis-de-empresas/sp500/ibm/umbral-operativo.html", anim_shell="on") }}

An employee may ask how many leave days remain or request a bank-account change. In the first case, AskHR can retrieve the policy and identity-linked data, answer with a current source and let the employee check the calculation. In the second, the agent must verify identity, show the proposed change, check authorization and retain evidence before updating a record. If permission is missing or policy requires a signature, the case is routed to a person. The agent should not turn a conversation into a silent write.

The chart is hypothetical and compares checks per request. The bars add automated controls and human review steps. An information query checks policy and profile without changing data. An address update adds a confirmation before saving. A bank change requires stronger validation and approval under policy. These are teaching examples, not IBM observed counts. The central decision is whether to answer, save or route, not how many conversations enter the system.

A real test needs eligible requests, correct answers, completed transactions, reopenings, repeat contacts, escalations and human minutes by task type. The 2.1 million conversations do not equal correct closures. Net savings also include licenses, integration, review and error costs. Jobotx and finance work should remain separate: a prepared journal entry is not an HR conversation or completed HR transaction.

The owner should retain source, verified identity, permission, proposed change and approver. If the employee is not authenticated, AskHR can provide general information or route the case, but should not edit data. If a signature is required, the case waits for authorization rather than counting as done. Evidence that could change the conclusion is a task-level measure of correct resolution, repeat contact and total cost against the previous portal. Automation creates value when it closes the request under the right permission, not merely when it shortens the conversation.

## Accounting for HR time

In a hypothetical example, a team receives 10,000 routine questions a month. The reference process requires four minutes of human work per question. With assistance, average work falls to two minutes, including checking answers. The difference is 20,000 minutes, or about 333 hours. At &#36;36 an hour, the gross value is &#36;12,000. The calculation assumes comparable volume and question mix.

{{ include_html("snippets/analisis-de-empresas/sp500/ibm/resultado.html", anim_shell="on") }}

If operation costs &#36;7,000 a month and additional reopenings consume another &#36;3,000, the potential balance is &#36;2,000. If reopenings cost &#36;6,000, the balance is negative by &#36;1,000. Break-even occurs at &#36;5,000 of additional reopening costs. This simulation is independent of IBM’s figures. The value of the hours depends on their being put to useful work or avoiding actual expenditure.

IBM reports a 40% reduction in HR team operating costs over four years, saying the agent contributed. It also reports a 75% reduction in support tickets raised since 2016. These measures have different periods and denominators. To attribute a specific share to generative AI, earlier changes, staffing variations and service maintenance costs would need to be separated.

In the economic example, monthly volume determines how many hours can be recovered. With half as many questions and the same two-minute difference, gross value would fall to &#36;6,000. If operating cost remained &#36;7,000, the balance would be negative even before reopenings. In practice, some costs might fall with usage. Separating variable charges from fixed costs helps calculate the minimum volume needed to support the service.

Employee time may also have a different value from specialist time. A budget calculation should state which rate it uses for each group and why. If an employee spends less time looking for information, the benefit may be distributed across the organisation. Avoid adding employee and specialist hours when they represent the same elapsed waiting time. Actual work consumed is the basis for valuing released capacity without double-counting it.

The &#36;36 hourly rate is an assumption in the example. An owner using a local rate should clarify whether it includes salary alone or associated costs as well. If recovered work is spread across short intervals, it may not allow an entire shift to be removed. It may still improve response capacity at peak times. Track that effect with a waiting-time measure and keep the value of time separate from cash expenditure. A budget saving requires a staffing decision that makes it achievable.

## Jobotx and a journal entry

The process IBM describes brought together data from several systems and required checks before close. Jobotx combines models, robotic automation and management tools to validate inputs against the general ledger and prepare journal data. The finance manager approves before submission is scheduled. Analysts retain responsibility for exceptions. The system can reduce repetitive tasks while accounting responsibility remains tied to approval.

[The case study gives an estimated reduction](https://www.ibm.com/case-studies/ibm-finance) of more than 90% in close and reconciliation cycle time. It also projects about &#36;600,000 in annual savings. Both estimates come from the first three months of implementation. A shorter cycle may include less waiting between steps as well as less human work. The percentage cannot therefore be applied automatically to staff expenditure. Projected savings need a subsequent reconciliation with actual costs and volumes.

An entry prepared in an hour and approved the next day may consume few working minutes and many elapsed hours. Better scheduling of approvals could shorten the cycle even if preparation stayed the same. To examine each change, record arrival, preparation, approval and submission times. Keep active work separate from waiting. The data can show where the journey shortened and which owner controls each stage.

Journal preparation depends on the quality and availability of source data. When an input is incomplete, the tool may identify an exception that an analyst needs to resolve. The economic effect depends on how much work resolution requires and whether the problem recurs. Better data quality may reduce exceptions for every alternative. Recording that change avoids attributing to the model a result that came from an intervention in the source system.

A close includes entries of different significance and complexity. An overall average can improve when routine entries account for a larger share. To compare periods, classify entries using criteria agreed before measurement and retain results for each group. The volume of subsequent adjustments provides another view of quality. The team needs a sufficiently long observation window, even when some adjustments occur after the close being evaluated.

## A test for Finance

Suppose there are a thousand comparable entries a month. Usual preparation consumes twelve minutes of work per entry and assisted preparation eight, including initial review. That releases 4,000 minutes, or about 67 hours. At &#36;48 an hour, the gross value is &#36;3,200. If integration and operation cost &#36;2,000 a month, &#36;1,200 remains before later adjustments. This illustrative scenario does not come from IBM’s published calculation.

{{ include_html("snippets/analisis-de-empresas/sp500/ibm/coste.html", anim_shell="on") }}

If twenty additional adjustments take thirty minutes each, they consume ten hours and cost &#36;480 at the same rate. The balance falls to &#36;720. With sixty additional adjustments, the cost reaches &#36;1,440 and the balance turns negative by &#36;240. Break-even is fifty adjustments, provided the other assumptions remain constant. Actual cost may differ if some adjustments require more review or affect other close activities.

The denominator should include entries that entered the process and those that were ultimately approved. If complex cases are set aside before measurement, average preparation improves without reducing total work. Record returns from the manager and subsequent adjustments by close type. It also matters whether an adjustment reflects new information or an error in initial preparation. Each has a different implication for evaluating the tool.

IBM’s &#36;600,000 offers a hypothesis of value at the scale of the workflow described. Testing it requires the reference period, expected volume and costs included in the estimate. An annual projection based on the first months can be sensitive to seasonal closes and the addition of new systems. The owner should reconcile the projection periodically with actual expenditure and explain differences in volume, price and scope.

{{ include_html("snippets/analisis-de-empresas/sp500/ibm/capital-publicado.html", anim_shell="on") }}

The fifty-adjustment threshold in the example assumes each takes half an hour. If half require extensive review, the count alone is no longer sufficient. Recording minutes and owners allows a more precise cost estimate. Timing matters too. A change before approval may be part of initial review, while a later adjustment may require checks to be repeated. Classification avoids charging the same work twice.

An implementation cost review should include time spent connecting systems and maintaining mappings. Accounting operations can change when an entity is added or a policy is revised. The tool needs adaptation and the team must validate that the new output preserves the previous control. A monthly assessment may look favourable if it omits that initial work. To compare alternatives, spread implementation costs over a stated horizon and show the initial outlay separately. Payback depends on the volume that actually passes through the workflow.

## Who receives the benefit

In AskHR, time may be shared across employees, specialists and teams maintaining information. A quick answer benefits the employee even if the HR budget does not change. In Finance, value may emerge during a concentrated close period, when avoiding overtime has an identifiable price. Combining the effects requires a common unit and explicit attribution. Adding hours across groups without distinguishing their use can double-count benefits.

IBM’s Client Zero programme covers internal initiatives beyond these two cases. Its aggregate productivity figures span several technologies and areas of work. They cannot allocate a specific amount to AskHR or Jobotx. A project account should identify who pays for licences, integrations, data maintenance and review. It should also distinguish initial from recurring costs and retain the date on which each expense began producing benefits.

A reduction in manual work can benefit the group without immediately lowering expenditure. If staffing remains and absorbs new processes, the evidence is additional capacity with quality maintained. If temporary support is avoided during close, there may be an identifiable cash saving. These routes require different records. A useful estimate states which it measures and retains the link to budget decisions that can verify it.

## The group accounts

[IBM reported &#36;17.1 billion](https://newsroom.ibm.com/2026-10-21-IBM-RELEASES-THIRD-QUARTER-RESULTS) in revenue from continuing operations in the third quarter of 2026. Its 21 October release gives rounded figures of &#36;7.8 billion for software, &#36;5.3 billion for consulting and &#36;3.7 billion for infrastructure. Financing contributes about &#36;200 million. Segment amounts and the total are subject to rounding and eliminations. These accounts describe the group business and provide no separate result for the two internal initiatives.

{{ include_html("snippets/analisis-de-empresas/sp500/ibm/escala.html", anim_shell="on") }}

A process saving can release capacity without reducing total expenditure. A company may use the available hours on another task or absorb higher volume without hiring additional staff. To connect that effect to margin, Finance needs to identify expenditure avoided or reduced and control for other changes. Jobotx’s projected figure cannot be converted into a contribution to group margin simply by dividing it by quarterly revenue.

The release distinguishes continuing operations from the productivity measures management uses to describe internal changes. A productivity figure may include released capacity and process improvements across several areas. Linking it to public accounts would require a reconciliation showing which expenditure lines changed and when. Readers can follow group revenue and margins as financial context, but their movement also reflects demand, pricing, business mix and other decisions. It does not by itself identify the effect of the two projects.

## Controls and alternatives

In HR, answers need to reflect current policy and the relevant context. A policy change can make a previously correct answer obsolete. The owner needs to know when information was updated and which enquiries were affected. A sample reviewed by specialists can detect incorrect answers among contained conversations. If only referrals are examined, errors in cases that appeared resolved remain outside the evaluation.

In accounting, formal approval has value when the manager has enough information to decide. A useful record retains the origin of data, changes and exceptions that informed the decision. Review can focus on more significant entries while retaining a sample of routine ones. Separation of duties and exception handling need to survive a system change. A time reduction that weakens review can shift costs into subsequent closes.

Both initiatives have a measurable alternative. In HR, an up-to-date portal with search and rules can resolve some questions. In Finance, robotic automation with deterministic checks can prepare repetitive entries. The comparison needs to retain the same service scope. If the AI option also adds new transactions, value the expansion separately from cost per transaction. Otherwise the change in scope distorts the productivity assessment.

A rules-based pilot and an assisted one may produce different results for reasons unrelated to technology. If teams work in different regions, calendars and policies can explain part of the difference. A stronger comparison uses similar request groups and retains the information available at decision time. When staff are shared, learning may carry across groups. The pilot report should record those conditions and show which conclusions survive comparison by type of work. A small, well-defined test can offer more information than a broad average without context.

An owner seeking to track the budget effect can prepare a monthly reconciliation. Start with the former process costs at current volume and add the operating expenditure of the new workflow. Then identify overtime avoided and the cost of corrections. Explain volume differences separately. If the result depends on an internal rate that does not represent avoidable expenditure, present the amount as released capacity. The reconciliation lets Finance test the benefit without mixing it with the commercial value of selling the technology to third parties.

## Containing requests while keeping a human path

IBM turned internal HR support into a conversational channel connected to tasks, rather than only a policy search tool. The company reported that AskHR handled 11.5 million interactions in 2024, contained 94% of inquiries and let managers complete transactions 75% faster in its [HR transformation account](https://www.ibm.com/think/insights/embracing-future-of-hr-ai-first-enterprise). A separate company report cited 10.1 million interactions and 765,000 automated tasks, so dates and definitions matter when comparing [IBM Canada’s January 2025 update](https://canada.newsroom.ibm.com/articles-ai-driven-data-analytics-and-automation-ibm-as-client-zero).

The mechanism combines intent classification, local rules, information retrieval and actions in enterprise systems. The announcement of [HR agents with watsonx Orchestrate](https://www.ibm.com/new/announcements/reshaping-hr-with-ai-agents) describes configuration for an organization’s policies and processes. IBM’s pages about [HR chatbots](https://www.ibm.com/think/topics/chatbots-for-hr) and [enterprise AI agents](https://www.ibm.com/think/topics/ai-agents) help distinguish an informational answer from a transaction that needs permissions and access to Workday, SAP or Concur.

IBM emphasizes redesign before automation. Its [AI Ethics Board report](https://www.ibm.com/downloads/documents/us-en/1227c12efb38b2b3) uses AskHR as an agent example and discusses benefits alongside integration and oversight risks. That matters because an outdated policy can produce a convincing but incorrect answer.

The alternative to automated containment is to keep routine requests in human queues, with more administrative load and a visible exception path. IBM retains advisor routing for complex cases. The 94% containment figure does not show that every answer was correct or that HR work disappeared. A useful evaluation would separate accuracy, completed requests, reopenings and escalations by country or topic before attributing efficiency to the model.

## What to check next

An AskHR evaluation can follow a sample of comparable questions from first contact to closure. Record referrals, reopenings and human minutes across all channels. Compare quality with an independent review and retain the request type. If containment rises while repeat enquiries increase, the initial measure cannot establish improvement. If quality holds and cost per closed case falls, there will be favourable evidence for that population.

For Jobotx, the test brings together time by stage, active work, operating cost and subsequent adjustments. Compare similar close periods and separate entries by complexity. The savings projection becomes testable when expenditure actually avoided and costs that remain are identified. If the cycle shortens but corrections rise, the owner needs to assess both outcomes before expanding scope. Such a test can establish which parts of the change are worth retaining.

Follow-up needs an owner and a date. In HR, a policy change may alter enquiry volume and answer difficulty. In Finance, the year-end close may have a different mix from a quarterly close. Results should retain the period and population so another team can reproduce the comparison. If the benefit disappears when exceptions are included, use can be limited to categories where it holds. If it persists with full costs and stable controls, there is a basis for expanding scope.

[Explore all company analyses](../index.md)
