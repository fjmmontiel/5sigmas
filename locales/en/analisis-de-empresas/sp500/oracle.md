---
title: Oracle · How it uses AI
seo_title: "Oracle AI use cases in expense reports and support routing"
description: Record and substantiate expenses · Classify and route support requests
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "Fusion Cloud ERP extracts receipt data and matches charges."
  - "Oracle attributed a 70% reduction in time per line to the combined automations."
  - "Corrections also matter when evaluating performance."
---


# Oracle · How it uses AI

{{ include_html("snippets/analisis-de-empresas/sp500/oracle/laboratorio.html", anim_shell="on") }}

## A receipt and a request await different teams

An employee returns from a trip and needs to substantiate a meal. She has a receipt and a card charge. Meanwhile, a customer opens a support request whose subject appears to relate to two products. The first task ends when finance accepts an expense line. The second ends when the request reaches the right team and the customer gets a useful answer. These hypothetical scenes illustrate two processes Oracle describes in its own operations.

<figure>
  <img src="/assets/images/oracle/oracle.jpg" width="1280" height="385" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Panorama of Oracle’s former Redwood Shores headquarters">
  <figcaption>Oracle’s former Redwood Shores headquarters in 2005. The image provides corporate context for the finance and support analysis.<br><small><a href="https://commons.wikimedia.org/wiki/File:Oracle_Headquarters_%283771320%29.jpg">Peter Kaminski · Wikimedia Commons</a> · 2005-01-18 · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · Resized and recompressed</small></figcaption>
</figure>

Both involve information that needs to reach the right place. The receipt contains an amount, date and currency. The request needs a product identifier, a description of the problem and context about what has already been tried. A tool can reduce typing and searching. If it classifies a detail incorrectly, someone else must correct it. The outcome depends on the entire process, including exceptions.

Oracle sells management applications, cloud services and infrastructure. It also uses its applications in its own finance and support operations. That position offers cases through which to examine how the products work. Reported internal savings have a different unit from the revenue customers pay. To understand their value, it helps to follow an expense line and a support request through to resolution.

{{ include_html("snippets/analisis-de-empresas/sp500/oracle/recorrido.html", anim_shell="on") }}

A missing receipt and a misclassified support ticket share an easily overlooked cost. Someone else has to recover the information before closing the case.

## The process had already changed

Oracle describes earlier work on expense categories, requested fields and the classification of card charges. Its operational excellence framework brings together people, processes, data and systems. Shared data and process owners shape what a later feature can do. If each team uses different categories, automating entry may move reconciliation to another stage.

An expense policy defines the information needed to accept a charge. A company can simplify the policy by removing fields nobody uses. It can also match a receipt to an existing transaction using rules for amount and date. Both decisions reduce work and can precede a generative feature.

The sequence matters when measuring the effect. A comparison between the old manual process and the current workflow captures several changes at once. To isolate the contribution of an AI feature, the team would need to compare it with a version using the same data, rules and policy. The remaining difference would show what the feature adds to an already automated process.

Simplification can have an effect easily confused with the effect of technology. If a policy stops requesting a detail nobody uses, the person finishes sooner even if entry remains manual. If the same detail comes from a card charge, some of the improvement comes from having a structured source. An assessment should record these changes separately and retain a description of the earlier workflow.

The unit of work also changes with expense type. A simple line may match one charge and one receipt. Another may include several items and require allocation across cost centres. The average depends on their proportions in the sample. If the company expands the feature to other countries, that mix can change and alter the observed saving.

## From a photo to an accepted line

Oracle describes conversational features and receipt capture in its applications. An employee can photograph a receipt or send it through the channels the process supports. Fusion Cloud ERP can extract information and associate it with card charges. Policy checks and approval remain part of the journey.

{{ include_html("snippets/analisis-de-empresas/sp500/oracle/avisos.html", anim_shell="on") }}

In its operational excellence playbook, Oracle reports a 70% reduction in the time to complete an expense-line submission and more than 200,000 employee hours saved annually. The result covers a combination of automation and embedded AI features. [Oracle, operational excellence playbook, PDF p. 20](https://www.oracle.com/a/ocom/docs/gated/oracle-playbook-ebook.pdf?source=%3Aow%3Alp%3Acpo%3A%3A#page=20). Its financial excellence page publishes another 70%, referring to invoices entered without human intervention. That second percentage has a different denominator.

The company does not give the number of lines, baseline minutes or a breakdown of each feature’s contribution alongside those results. The reported hours establish the scale of the initiative. Reconstructing the saving would require knowing which employees enter the measurement, which steps are included and how rejected cases are treated.

Consider a meal receipt in another currency. Extraction may read the amount correctly while still requiring review of the exchange rate or applicable policy. An accepted line needs to retain the relationship between receipt and charge. If an employee corrects the same detail twice, both attempts are part of the cost of completing the line.

In a test sample, reviewers can examine a selection of accepted and rejected lines. The first group establishes whether matches are correct. The second reveals work returned to the employee. The record needs to retain versions and the reason for each return. Otherwise, a line corrected several times may appear as one quick operation.

## The cost of exceptions

A test can compare three processes on similar receipts. The first uses manual entry. The second combines data capture with fixed rules. The third adds the AI features being assessed. All three must produce an acceptable line under the same policy and retain sufficient evidence for later review.

{{ include_html("snippets/analisis-de-empresas/sp500/oracle/coste.html", anim_shell="on") }}

The comparison needs to include time spent by the employee, the approver and finance. A tool might save two minutes for the employee and add three for the reviewer. Looking only at the initial screen would overstate the improvement for the organisation. Rejections, illegible receipts, currency changes and duplicates are worth recording.

The additional cost of maintaining the feature includes integration, licences and incident review. Some costs may be shared with other finance processes. To allocate them, it helps to identify which spending would disappear if the feature were removed and which infrastructure would remain in use. Allocation by line count is simple but may hide differences between cases requiring more checks.

Suppose a hypothetical test covers 20,000 lines a year. Capture with rules takes four minutes per accepted line and the AI route takes three, including routine review. The minute saved amounts to around 333 hours. At &#36;36 an hour, released capacity is worth &#36;12,000. If the route’s additional annual cost is &#36;9,000, the balance is &#36;3,000.

If 20% of lines need a further two minutes of correction, the average saving falls to 0.6 minutes. Released capacity drops to 200 hours and &#36;7,200. After the additional cost, the balance is −&#36;1,800. The example holds volume constant and assigns a value to time. Break-even is 0.75 net minutes per line under these assumptions.

Those figures show how a small change in corrections can reverse the decision. Across 20,000 lines, each tenth of a minute represents around 33 hours a year. The variation matters because the feature still costs money when some cases receive no benefit. A team might first test categories with high volume and low return rates.

Interpreting annual hours also requires knowing who participates in the process. The employee submitting a receipt, the approver and finance may each spend different amounts of time. If the measure combines all three functions, their respective shares are worth identifying. An hour released in a team with a backlog may have more operational value than an hour dispersed across many employees.

In a local assessment, the record could link the initial line to the approved version and retain the duration of each review. The sample should include lines returned for additional information. This would help establish whether the saving comes from faster entry, fewer corrections or a policy change.

## A mismatched invoice must not bypass approval

Oracle reports that 70% of invoices are entered without intervention and that 200,000 hours a year are saved in expense reporting, within a set of more than 150 embedded AI features. Its [operational excellence playbook](https://www.oracle.com/playbook/operational-excellence/) does not attribute each figure to one feature or publish population or calculation. Invoice intake and expense-reporting time are separate outcomes. The workflow still needs to show what happens when a line does not match.

{{ include_html("snippets/analisis-de-empresas/sp500/oracle/umbral-operativo.html", anim_shell="on") }}

An invoice arrives as a document and supplier, amount, currency, order and tax are captured. The system tries to match each line to the order and receipt. A complete match can advance to the policy approval. A price, quantity or delivery difference should go to the buyer or receiving owner. Payment remains blocked until a correction is approved or the exception is documented. Automating capture does not authorize payment of a discrepancy.

The chart is hypothetical and compares minutes per invoice to an approval or hold decision. The bars add capture and matching to review and decision. An invoice aligned with order and receipt needs a short check. A quantity mismatch requires receipt review and a record correction. A duplicate requires blocking payment and confirming it is not settled twice. The result represents control workload, not an Oracle time or the actual share of touchless invoices.

A test should distinguish eligible invoices, captured without intervention, accepted lines, exceptions, corrections, detected duplicates and blocked payments. It should record what came from rules, AI, process redesign and human controls. Expense-reporting denominators cannot be mixed with invoices. Net savings must subtract licenses, implementation, support, review work and later errors. Touchless capture may still end in hours of human investigation.

The accounts-payable owner should retain the reason for routing, evidence, approval and release time. If the order does not match, ask the buyer before approval. If a duplicate is detected, stop payment. Evidence that could change the conclusion would compare equivalent invoices and show less time to a correct decision without more errors or total cost. Automation should speed the right path and protect the wrong one from payment.

## A request needs to reach the right team

Oracle describes a second process in support. My Oracle Support offers a way to describe a problem and retains manual entry options. The AI playbook says Cloud CX helps classify, prioritise and transfer requests to the appropriate team. The teams handle millions of requests a year overall. The source does not identify what share is routed using AI.

Initial classification affects the time the customer waits. A correct assignment can save a specialist from forwarding the request. An incorrect one may produce a fast response from the wrong team and prolong resolution. Time to first response and time to resolution measure different things.

A user may describe similar symptoms for different products. Classification needs enough context to distinguish them. When a product identifier is missing, requesting more information may be the best outcome. A well-managed manual referral preserves the ability to resolve a case outside the usual categories.

To assess the change, the team can follow requests from arrival to closure. It should count transfers, reopenings, waiting time and staff hours. A valid comparison separates incidents by severity, product and available information. If simple cases enter one route and complex ones another, time differences will also reflect that selection.

## Two measures can tell different stories

The observation period affects the support measure. A case may close and reopen when the customer tests the solution. If the test ends at initial closure, some subsequent work is excluded. The team can set a common follow-up window and record requests still open at its end. Routes then share the same criterion.

{{ include_html("snippets/analisis-de-empresas/sp500/oracle/resultado.html", anim_shell="on") }}

Severity distribution matters too. An urgent incident may require several specialists and impose a high waiting cost on the customer. A common usage problem may be resolved with a short answer. The overall average can improve while critical cases worsen. Times should be shown by category, with the cost of reassignment measured within each.

In a hypothetical scenario of 5,000 requests a month, one route assigns 80% correctly on the first attempt and another 90%. There are 500 additional correct assignments. If each avoided reassignment costs eight minutes of work, around 67 hours are recovered. At &#36;30 an hour, that is about &#36;2,000 before operating costs.

If the second route costs &#36;2,400 more a month, the direct balance is negative by &#36;400. Customers may benefit from less waiting, but that would need a separate measure. If each avoided reassignment consumes 15 minutes, 125 hours are recovered, worth &#36;3,750. The difference after the additional cost is &#36;1,350.

The calculation depends on a correct assignment translating into less subsequent work. Some requests need to pass through several teams even when the first assignment is right. The test should distinguish necessary transfers from classification errors. It should also record cases that reopen after an incomplete solution.

For support, a comparable measure would be cost per request resolved within the agreed deadline. That requires adding the time of those who classify and those who resolve, alongside the service consumed. A correct assignment that delays another urgent case can create an opportunity cost. The test needs to observe the whole queue and available capacity.

Resolution time can also depend on information the customer supplies after opening the request. Early assignment helps when the team receives sufficient context. If it has to ask for the same details again, some of the advantage is lost. The comparison should record the number of exchanges needed to obtain the information and how long the request spends in each queue.

An experiment can hold specialist availability constant over comparable periods. Staffing changes or product updates alter incident volume. If they coincide with a feature rollout, attributing the entire variation to that feature would overstate its effect. Separating weeks and product families helps identify those differences.

## What the December results show

Oracle published its second-quarter FY2027 results on 14 December. Revenue was &#36;22.1 billion, up 38%. Cloud contributed &#36;14.3 billion, up 80%. Cloud infrastructure recorded &#36;10.0 billion, up 146%, and cloud applications &#36;4.3 billion, up 10%.

{{ include_html("snippets/analisis-de-empresas/sp500/oracle/escala.html", anim_shell="on") }}

Cloud sales reflect customers buying different kinds of services. Infrastructure growth may include capacity for AI workloads and other applications. Cloud applications include management products whose customers may enable different features. None of those categories directly measures the time Oracle employees save on their own expenses.

Operating cash flow was &#36;6.4 billion and free cash flow was −&#36;24.4 billion in the quarter. Oracle explained that earlier delivery of capacity brought forward capital expenditure. Remaining performance obligations stood at &#36;638 billion. These are future commercial commitments whose recognition depends on the planned service.

{{ include_html("snippets/analisis-de-empresas/sp500/oracle/capital-publicado.html", anim_shell="on") }}

The size of those obligations helps establish the scale of contracted infrastructure. It says nothing about how much internal work was automated. A profitability comparison needs to separate investment, operations and revenue recognition. Assigning negative free cash flow to a particular expense or support process would have no basis in the published accounts.

The financial quarter offers a different perspective from the internal cases. IaaS growth reflects capacity contracts and infrastructure delivery. SaaS covers cloud applications. A customer may contract infrastructure for a workload that uses none of the expense or support functions described here. The comparison must preserve that distinction even where products share technology.

Oracle also reported &#36;42 billion of new cloud infrastructure contracts during the quarter. The figure describes commitments signed in that period. Revenue recognition and cash outflows follow their own timetables. To assess installed capacity, it helps to observe when it enters service and when the associated contracts are paid.

## Who receives the value of time

Released hours may allow finance to review more cases without expanding headcount. They may also disappear into small gaps the team cannot reallocate. Completed volume per hour and avoidable spending help distinguish the outcomes. Assigning a monetary value to time is an economic approximation that needs an explanation of whether it becomes cash.

In support, fewer reassignments can free capacity for urgent requests. The company should measure whether that capacity reduces the queue or improves promised deadlines. Customer benefit may appear before any cost reduction. Attributing commercial value would require renewal or satisfaction data from comparable groups.

The supplier can also learn from its own operations. A recurring receipt issue may become a product improvement. A pattern of misdirected requests may reveal unclear categories. That learning has potential value, though its contribution to future sales needs a different measurement from internal hours.

A test budget should include maintaining categories and reviewing exceptional cases. A new product version may change both accepted receipts and support categories. The cost of adapting rules and training teams appears after launch. If the feature is used for several years, the analysis needs a horizon that includes those updates.

Owners can set a review point when policy changes or return rates rise. The aim is to detect work moving elsewhere in the process. A report showing quick entries and late errors allows the whole situation to be assessed. An expansion decision should consider the cost of addressing those errors and their effect on users.

## Permissions, traceability and review

Receipts contain employee and transaction information. The process must define who may view each line, who may approve it and how supporting documents are retained. An automatic proposal may flag an anomaly and require review. The finance owner needs to know which detail triggered the alert and how to correct a mistaken match.

Support requests may contain customer commercial or technical information. The team must preserve permissions when transferring a request and avoid losing important details in the summary. A quality review can compare the original description with the one the specialist receives. Where information is insufficient, the manual option retains a route to support.

Process governance includes an owner for rules and another for the operational outcome. If an expense policy changes, tests should check that earlier cases receive treatment appropriate to their date. If support is reorganised, categories and destinations need updating. A stable model can produce wrong results when reference data no longer reflects the organisation.

Traceability matters particularly when a line is linked to a card transaction. Two purchases of the same amount on the same date can produce an ambiguous match. The system can propose a match and request confirmation. The owner needs to retain the evidence supporting the decision and who approved it.

In support, a classification that automatically changes the destination needs to be reviewable. The receiving team needs the original description and the available reasons for assignment. If a category changes name, older requests may need an explicit mapping. A product update should be checked against cases previously sent to the old destination.

## A test that could contradict the promise

The expense assessment should establish in advance what constitutes an accepted line. A common sample allows comparison of accuracy, review minutes and the share returned. Cost per line includes all attempts and maintenance of the rules. The reported 70% reduction in expense-line submission time and annual hours establish scale while leaving the underlying calculation open. The simulation above uses a different baseline and measures lines accepted after review.

For support, the unit could be a request resolved without reopening during a defined period. The test needs comparable difficulty and measures of first response and resolution time. More automatic assignments lose value if more requests return to the queue. Justified transfers should be distinguished from errors.

The choice of a reasonable reference determines the size of the improvement. Comparing a current process with manual entry from years ago may include gains from organisational and data changes. The cost of the best alternative available today matters when deciding whether to retain a feature. A staged test can separate capture, rules and generative assistance.

The measurement can assign similar cases to different routes and review a sample without knowing which produced the answer. Material errors and acceptable corrections should be defined beforehand. If the fastest route increases errors reaching accounting, the decision must include the cost of correcting them later.

The thesis would strengthen if both processes maintained quality and reduced full cost against rules-based alternatives. It would weaken if review consumed the entry time saved or complex cases accumulated more transfers. Through 2028, series by expense and request type, with operating costs and stable criteria, would be useful.

## Oracle automates expense reporting while retaining exception review

Oracle describes Expenses Agent as a workflow that extracts receipt details, matches them to card charges and checks policy before submitting a report. In travel expenses, that sequence shifts repeated data entry towards exception review. The system can still ask employees for missing information and escalate anomalies for audit. The manual alternative keeps direct control over each field, but spends time on routine tasks. [The 26B readiness note](https://docs.oracle.com/en/cloud/saas/readiness/erp/26b/fins26b/26B-fin-wn-t73588.htm) details extraction, matching and validation.

The functional documentation clarifies the operating mechanism. An employee forwards a receipt to a company email address, the agent creates or completes the expense item and checks card transactions for a match. It then applies configured rules and asks for clarification when details are missing. That can shorten a routine claim cycle, although matching alone does not determine whether an expense was necessary for work. [The Expenses Agent overview](https://docs.oracle.com/en/cloud/saas/financials/faeac/overview-of-expenses-agent.html) separates automatic capture, employee follow-up and scheduled submission.

Expense policy remains an input to automation and can be queried in natural language. Oracle says administrators can upload documents so employees can ask about limits and requirements before spending. For a hotel receipt, that answer may prevent a later claim dispute; if policy is stale, the agent can consistently repeat the wrong rule. The business decision is who maintains the document and reviews changes. [The policy inquiry update](https://docs.oracle.com/en/cloud/saas/readiness/erp/26b/fins26b/26B-fin-wn-f43236.htm) explains this dependency.

The agent also supports allocating a purchase across cost centres, projects or tasks and applying monthly or annual limits to certain expense categories. That can improve accounting codes when an employee knows which unit should bear the cost. It does not settle allocation disputes, so the company needs a record of the selection and a way to correct it. The readiness note says some functions depend on setup and release cohorts. [The allocation update](https://docs.oracle.com/en/cloud/saas/readiness/erp/26c/fins26c/26C-fin-wn-f49363.htm) states those conditions.

A boundary case arises when an employee received a cash advance before travelling. Oracle lets the agent apply a default advance and offer email choices, including rejecting it with a justification. If the employee does not respond before the auto-submission date, the report may proceed with the default; if the reply cannot be resolved, the employee returns to Oracle Expenses. [The cash advance note](https://docs.oracle.com/en/cloud/saas/readiness/erp/26c/fins26c/26C-fin-wn-f49974.htm) also says email can apply only one advance per report.

Oracle allows the agent to be enabled by business unit instead of across the whole company at once. Its guide includes a readiness check and process settings before changing the intake channel. That lets an operator measure recognised receipts, correct matches, corrections and escalations within a bounded group. Expanding without that cut would mix adoption with changes in volume and policy. [The enablement guide](https://docs.oracle.com/en/cloud/saas/financials/faeac/how-do-i-enable-expenses-agent.html) documents phased deployment for customers in production.

The company lists other optional functions such as splitting an expense, processing multiple attachments and sending card notifications. This modular approach lets an organisation fit the agent to real work rather than forcing uniform automation. Each option adds rules and states that auditors need to understand. If saved time comes from a process change or fewer incomplete receipts, measures should attribute it to the right intervention. [The additional capabilities guide](https://docs.oracle.com/en/cloud/saas/financials/faeac/configure-additional-expenses-agent-capabilities.html) separates configurable features from the agent’s base workflow.

## A decision that remains open

Oracle has a broad environment for connecting data and applications. That base can facilitate repeated changes in finance and support. Its value depends on whether improvements survive new policies, products and workloads. Cloud volume establishes the group’s commercial activity while the internal process test remains open.

Monitoring through 2028 can be organised around small, stable series. For expenses, accepted lines per hour and returns by type help identify changes in workload. For support, requests resolved without reopening and time by category help detect shifts in work. Owners can review the data when policies or products change.

An advantage observed in an initial sample may shrink as the feature expands. New teams have different needs and require training. Expansion should include that cost and check whether the improvement persists after the initial period. The most useful result is a decision that can be revisited with evidence when operating conditions change.

A business adopting a similar feature should retain its own starting point. Oracle’s experience identifies useful questions about time, corrections and assignment. Another team’s economic outcome depends on its volumes, wages, contracts and exceptions. The decisive criterion is how much accepted work it obtains from the resources actually devoted to the process.

## Sources and scope

[Oracle, operational excellence, PDF p. 20](https://www.oracle.com/a/ocom/docs/gated/oracle-playbook-ebook.pdf?source=%3Aow%3Alp%3Acpo%3A%3A#page=20) · [Oracle, financial excellence](https://www.oracle.com/playbook/financial-excellence/) · [Oracle, ASEAN version](https://www.oracle.com/asean/playbook/financial-excellence/) · [Oracle, operational excellence](https://www.oracle.com/playbook/operational-excellence/)

[Oracle, AI Excellence Playbook, pp. 11–13](https://www.oracle.com/a/ocom/docs/gated/oracle-ai-excellence-playbook-ebook.pdf#page=12) · [Oracle, My Oracle Support](https://www.oracle.com/customer-hub/utilities/my-oracle-support/)

[Oracle, Q2 FY2027 results, 14 December](https://investor.oracle.com/investor-news/news-details/2026/Oracle-announces-Strong-Q2-Results-beating-revenue-guidance-by-nearly-1-billion/default.aspx) · [Oracle, Q1 FY2027 results](https://investor.oracle.com/investor-news/news-details/2026/Oracle-Announces-Q1-Results-Driven-by-Triple-Digit-Growth-in-Cloud-Infrastructure-Revenues/default.aspx)

**Research cutoff** 21 December 2026. The economic tests are hypothetical. Expense hours are a figure reported by Oracle for the whole process.

[Explore all company analyses](../index.md)
