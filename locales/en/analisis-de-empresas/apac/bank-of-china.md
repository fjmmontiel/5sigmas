---
title: Bank of China · The code still in use a month later
seo_title: Bank of China · The code still in use a month later
description: Bank of China measures how much suggested code developers accept. Review and subsequent fixes change how much time the team actually saves.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Operating income reached 659.87 billion yuan in 2025.
- The bank built over 400 AI assistants for different tasks.
- The bank reported a code adoption rate above 30%.
---

# Bank of China · The code still in use a month later

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/laboratorio.html", anim_shell="on") }}

**Research cut-off · 22 December 2026**

A developer accepts an AI suggestion for displaying a transfer amount. The screen works in yuan. When the team tests another currency, it finds that the app rounds a figure it should have kept. The suggestion already counts as accepted. Who records the minutes spent finding and fixing the mistake?

This fictional example helps interpret a figure from Bank of China. In its 2025 annual report the bank said its research and development assistant had nearly 10,000 users, over 6,900 monthly active users and a code adoption rate above 30%. The bank presents all three figures in its feature on technology. [Bank of China annual report, printed page 93](https://pic.bankofchina.com/bocappd/report/202603/P020260330594078083473.pdf#page=94).

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/uso.html", anim_shell="on") }}

## One person can use several assistants

In its [first-half 2026 results announcement](https://www.boc.cn/english/whatsnew/news/202608/t20260828_25696378.html), Bank of China said it had built more than 2,200 intelligent assistants across areas including credit, operations, customer service and technology. The earlier figure counted people using a development tool. This one counts tools across very different activities. Dividing the users of the first by the bank’s total number of assistants would tell us nothing about how many developers use each one.

That distinction changes the budget I would request. If several applications share one model service, charging each project the full cost of the service would multiply the expense. Splitting the total evenly across assistants would obscure which ones consume more resources or need more review. Here I would separate the software team’s requests, the cost of evaluating each release and the time people spend maintaining application tests.

The calculation also allows for an awkward result. The assistant could pay for itself on a team that changes the same screen frequently and prove expensive on one making only two changes a year. Before extrapolating savings, I would check how many comparable changes actually reach customers and how long the review work remains reusable.

The first figure approximates the size of the population that has used the assistant. The second narrows the period of activity. Interpreting the third requires knowing the unit of measurement. Accepting a fifty-line suggestion and accepting a two-line suggestion count equally when measuring suggestions but carry very different weights when counting lines.

### Ten thousand people and one shared tool

Using ten thousand as a rounded reference, 6,900 monthly users imply a share near 69%. An important distinction remains. The same people might return each month or different teams may use the assistant during just one project phase. Stable licences could make sense in the first case. Seasonal capacity could avoid paying for idle seats in the second.

I would request a table following people who made their first query in January, split by what they were working on. Returning to write tests, look up documentation or change a screen requires different amounts of banking knowledge. I would also measure how many leave after the first attempt and whether departures cluster around a particular application.

A further check would compare monthly use with on-call rosters. An engineer answering questions about a legacy system may need context once every two months and save a morning each time. Renewing licences only for daily users could remove that benefit while leaving average usage among those who stay untouched.

## The business the software supports

Bank of China serves individuals and companies, runs treasury operations and provides investment banking and insurance services. Commercial banking contributed 593.031 billion yuan in 2025, or 89.87% of operating income. Of that amount, personal banking generated 260.084 billion, corporate banking 244.156 billion and treasury operations 88.791 billion. [Operating income by business line](https://pic.bankofchina.com/bocappd/report/202603/P020260330594078083473.pdf#page=39).

Group operating income reached 659.866 billion yuan in 2025, up from 632.771 billion in 2024. Net interest income fell by 8.229 billion while non-interest income rose by 35.324 billion. The difference between the two movements accounts for the increase of 27.095 billion, or 4.28%. Profit attributable to the bank’s equity holders was 243.021 billion. [Group income statement](https://pic.bankofchina.com/bocappd/report/202603/P020260330594078083473.pdf#page=24).

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/ingresos.html", anim_shell="on") }}

Financial technology investment reached 25.001 billion yuan under the definitions used by regulators in mainland China. The report also lists 19,987 employees working in technology and digital operations management. Those numbers span projects, teams and functions well beyond the coding assistant. Dividing the entire investment by the assistant’s users would overstate the cost attributable to the product. [Technology investment and staffing scope](https://pic.bankofchina.com/bocappd/report/202603/P020260330594078083473.pdf#page=94).

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/capital-publicado.html", anim_shell="on") }}

### What changed in the budget since 2024

In the [previous annual report](https://pic.bankofchina.com/bocappd/report/202504/P020250428606533404882.pdf#page=102), Bank of China recorded 23.809 billion yuan of investment in information technology, equivalent to 3.76% of operating income. Using the published technology amounts for 2024 and 2025 gives an increase of 1.192 billion, roughly 5%. The bank [reports a 2025 ratio of 3.80%](https://pic.bankofchina.com/bocappd/report/202603/P020260330594078083473.pdf#page=94). Dividing 25.001 billion yuan by the group’s operating income of 659.866 billion yuan gives 3.79%.

Both reports refer to mainland Chinese statistical standards and use different English labels for the line. Before interpreting that one-basis-point difference I would check the denominator used by the bank and the projects included in each period. The comparison establishes scale. Valuing the assistant still requires isolating model charges, integration with the bank’s tools and output review.

In 2024 the bank already described over three thousand robotic process automation scenarios and a monthly average exceeding two hundred thousand tasks executed. It also reported the first phase of its Horinger technology park entering operation. A model can reuse that infrastructure or replace a step that was already automated. Each has a different cost baseline.

Distribution magnifies the value of a fix. In its [June 2026 review](https://www.boc.cn/aboutboc/bi1/202608/t20260829_25688331.html), the bank reported more than 104 million monthly mobile banking users and 24.46% year-on-year growth in cross-border e-commerce transaction value. The currency example calls for separating that scale from the people who actually use the particular screen the team changes.

For each change I would ask how many transactions pass through that screen, how many app versions remain active and which currencies appear least often. A mistake affecting an unusual combination could go unnoticed for weeks. The thirty-day follow-up in the title makes sense for a daily operation. For quarterly settlement I would wait for the next due date.

## Four hundred assistants and one adoption measure

The bank developed the BOCAI platform, deployed models including DeepSeek and Qwen3 and built over 400 assistants for activities including credit, customer service, marketing and technology. The report places the development tool within that wider programme. Which model handled each task and how the bank chose it remain open questions. [AI infrastructure and applications](https://pic.bankofchina.com/bocappd/report/202603/P020260330594078083473.pdf#page=94).

Take four suggestions of two, three, five and ninety lines. If the team accepts the three short ones, it adopts 75% of suggestions and 10% of lines. If it accepts only the long one, the rates become 25% and 90%. Even the answer to which team used the tool more changes. The example uses fictional data to show why the definition matters.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/lineas.html", anim_shell="on") }}

The report also records a 13.4% year-on-year fall in average project delivery time. That figure appears in the discussion of changes to technology project management. The bank also describes cloud migrations and infrastructure improvements. To attribute part of the decline to the assistant I would look for projects of similar complexity and initial duration and establish when each team started using it. [Project delivery and infrastructure changes](https://pic.bankofchina.com/bocappd/report/202603/P020260330594078083473.pdf#page=94).

### The queue inherited by reviewers

Suppose a team finishes forty changes a week and reviewers can examine forty-four at their usual depth. If the assistant brings output to fifty with review capacity unchanged, six wait each week. In four weeks the queue grows by twenty-four. The people writing code can go faster while the branch requesting the change receives it later.

I would try devoting some freed time to preparing the calculation example the reviewer needs. For the opening transfer, a table of currencies, input amounts and expected rounding lets someone check behaviour without reconstructing the decision during review. Questions avoided and days to approval can measure the table’s value.

I would also measure how many changes land with one person at once. If the only transfer specialist gets all fifty proposals on Thursday afternoon, the weekly average hides a predictable delay. Staggering submissions may return more time to customers than another increase in writing speed. I would test that schedule change with a team already using the assistant.

## What Google measured between builds

In an [internal completion study](https://research.google/blog/ml-enhanced-code-completion-improves-developer-productivity/), Google reported a 6% reduction in iteration time between builds and tests for single-line completion. It used a control group and reported 90% confidence. The same account separately describes code generation measured in characters. These measures can be observed together without expecting them to match.

For Bank of China I would ask for suggestions displayed and those staff actually had time to read. If an interface change cuts suggestions from a hundred to fifty while preserving thirty acceptances, the rate rises from 30 to 60% with no more work incorporated. If those thirty were the useful ones, avoiding fifty interruptions may still help. I would check task duration.

The Google figure informs measurement design. Applying it to bank users would assume the same tools, tasks and build cycles. I would keep each team’s result tied to its own application for budgeting.

Even teams counting acceptances can differ on the unit. [GitHub defines its code completion acceptance rate](https://docs.github.com/en/copilot/reference/copilot-usage-metrics/interpret-copilot-metrics) over suggestions offered. That definition suggests a test for the bank without assuming which provider it uses. Two teams each accept ten suggestions. The first saw twenty and the second a hundred. One rate is 50% and the other 10%.

If nine changes from the second team survive into the next month and only four from the first remain in use, ranking by retained changes reverses the order. I would also check whether the first team was working on a temporary migration. A retention metric without context can discount the project’s best temporary code.

Google also measured [the work of responding to review comments](https://research.google/blog/resolving-code-review-comments-with-ml/). Authors spent about an hour of active effort on average between sending a change for review and submitting it. Work grew almost in proportion to the number of comments. An hour of activity can span several calendar days if an author must wait for another response after every correction.

In its [review of AI-assisted engineering](https://research.google/blog/ai-in-software-engineering-at-google-progress-and-the-path-ahead/), Google reported AI helping address more than 8% of review comments. For the transfer screen I would separate formatting requests from questions such as which rule applies when an operation changes accounting dates. Both generate comments. The second may require a business decision before writing another line makes sense.

Among banks, [DBS reported in 2025](https://www.dbs.com/annualreports/2025/letter-from-chairman-ceo.html) that data scientists reduced coding time by up to 20% on selected tasks using generative AI. That upper figure describes one part of the work of a defined group. If coding took up a quarter of the day, even achieving that maximum throughout the period would free 5% of the day before review.

## Review takes time too

In the transfer example, suppose writing the change takes twenty minutes less and the team needs fifteen extra minutes to review the result. That leaves five minutes saved. If fixing the rounding issue later takes half an hour, the change will have required twenty-five more minutes of work than the previous method.

<figure>
  <img src="/assets/images/bank-of-china/contexto.jpg" width="1280" height="960" loading="lazy" decoding="async" alt="HTML and JavaScript code displayed on a screen">
  <figcaption>Source code on screen. A reviewer can accept a suggestion in seconds and spend the rest of the morning checking its effect on tests. Measuring time saved requires following the change through integration.<br><small><a href="https://commons.wikimedia.org/wiki/File:Programming_code.jpg">Martin Vorel</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></small></figcaption>
</figure>

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/tiempo.html", anim_shell="on") }}

I would compare similarly difficult tasks within the same teams, randomly assigning access to the assistant where feasible. I would specify acceptance tests in advance and measure combined coding, review and correction time per change passing those tests. I would then follow changes for thirty days and distinguish a fix from a new requirement requested by the business.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/mes.html", anim_shell="on") }}

A suggestion may survive unchanged because it solves the problem well or because nobody has touched that screen since. That is why I would check that tests also cover unusual amounts and currencies. If month-end came tomorrow, how many transfers could the code we approve today process correctly?

Extend that calculation to sixty similar changes. This lets us calculate how often mistakes can return before the project consumes more work than it saves. We will keep review time constant and vary the number of cases needing a second intervention.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/decision.html", anim_shell="on") }}

Ten fixes consume the five hours left after first review. If fixes require higher-priced specialists, the calculation in yuan turns sooner. At 200 yuan per coding hour the initial twenty hours are worth 4,000. Fifteen review hours at 250 already absorb 3,750. At that rate just two half-hour interventions use the remaining 250.

That estimate can guide the allocation of team capacity even when payroll stays flat. For a cash claim I would ask procurement for a smaller contractor bill or the branch manager which extra requests staff completed without extending shifts. If the sole effect was an earlier screen release, I would assess what it delivered to the business during those days.

## A small change reaching a hundred branches

The work on meeting records at [Mizuho](https://library.mizuhogroup.com/asset/7610ffdf-9f7c-4eef-b7a7-ee6d53478648/fg-investors-financial-information-annual_data2603_all.pdf#page=53) offers a useful distinction for engineering. Correcting a sentence before distribution costs little. In software, a rounding rule copied to a hundred branches may require reconciling balances even if one line fixes it. I would prioritise review by the operation affected.

### What survives an update

There are at least three ways to follow a change a month later. One compares program text, one checks whether the feature is still active and one recalculates the amount customers see. A variable rename with the correct amount intact can make the first measure signal a loss where the business retains the result.

The opposite can happen too. An untouched function depends on a currency table that now rounds differently. I would keep a test with the release covering both the amount shown before confirmation and the amount printed on the receipt afterwards. At monthly review I would check that both still follow the convention approved by the product owner.

Across a hundred branches, repeated explanations may be the first cost signal. If each branch calls the central team for five minutes about a discrepancy, that consumes over eight hours at each end of the conversation. Fixing one shared function avoids multiplying programming time, but the effort of explaining what happened has already spread.

## The price of reserving review capacity

A bank can fund a licence per developer or buy specialist review slots for the teams producing the most changes. Suppose both groups already have the assistant. One also receives protected review time. The question becomes whether the second investment prevents changes missing the weekly release window.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/contraste-economico.html", anim_shell="on") }}

At 150 cases my spending ceiling would be 60 000 CNY in total. If each case is worth half as much as expected, recovering 48 000 CNY takes 240 cases. That difference matters when negotiating a fixed fee.

I would exclude artificial splits and group fixes to the same defect. I would also check whether specialists stopped serving other teams. Moving a task to another queue frees no budget.

I would compare two contracts with the same budget. One gives every developer access and leaves each team to arrange reviews. The other buys fewer licences and reserves currency specialists around close. The first favours frequent small improvements. The second may cost less when much of the waiting time concentrates at the final check.

I would measure time to correct delivery of the full set of changes a branch needs. If a quick screen update depends on a receipt change, value arrives when both are available. Paying for partial releases can reward splitting a feature across teams while leaving the customer waiting just as long.

## Coverage does not prove a task was resolved

In its 2025 work report, Bank of China described a BOCAI platform, large language models, and more than 400 assistants for credit, marketing, operations, customer service, and technology. The bank says the assistants rely on computing, data, and technology platforms alongside governance mechanisms. For a branch, that turns a broad claim into a concrete task: find the current rule, gather customer information, and prepare the next step. An available assistant is not yet a resolved case. [AI+ plan and more than 400 intelligent assistants](https://pic.bankofchina.com/bocappd/report/202606/P020260605618726057386.pdf#page=13)

At its March 2026 annual results conference, the bank said remote customer-service assistants covered 90% of scenarios, AI supported recognition of more than 270 document types, and daily calls exceeded 1.5 million. It also reported automation in more than 3,600 scenarios and nearly 300,000 monthly executions. Those are reach and activity measures. They do not say how many documents were corrected, cases had to be re-entered, or customers received an adequate answer. [1.5 million daily document calls](https://www.bankofchina.com/aboutboc/bi1/202603/t20260331_25657771.html)

The sustainability report gives a more specific form of customer-service oversight: quality inspection, coaching, and ticket summaries, with accuracy above 90% in typical scenarios. The phrase “typical scenarios” limits what the result means. An unusual case, blurred document, or cross-border transaction may need different checks. Evaluation should be split by service type and compare false positives, rejected documents, and escalations. [more than 100 million active mobile users](https://www.bankofchina.com/aboutboc/bi1/202603/t20260330_25657386.html)

For the first half of 2026, Bank of China announced more than 2,200 assistants and an expanded AI Plus Finance plan. The rise from more than 400 in 2025 reflects the bank’s reported rollout, but does not prove equal use or control in every branch. Before expansion, each workflow should name an owner, allowed inputs, model version, and rule for returning a case to a specialist. [2,200 AI financial assistants](https://www.bankofchina.com/english/whatsnew/news/202608/t20260828_25696378.html)

The board’s 2025 work report recorded more than 105 million monthly active mobile-banking users. That base helps explain why an automated suggestion could reach many people. It also makes it more important to identify the product, currency, and country before answering. The bank also describes a real-time anti-fraud control system for transactions. The bank’s mobile-banking page lists queries, transfers, payments, and self-service, and says availability varies by region. A response in an app does not replace checking a cross-border transfer or the account holder’s identity. [mobile balance queries and transfers](https://wap.bankofchina.com/mbs/201009/t20100921_1151946.html)

A month-end trial should compare similar branches and transactions. For each case, the team would record whether AI prepared a correct detail, whether a person checked it, and whether the operation finished without a later correction. Efficiency can be measured in net minutes per accepted file, including review time. If only generation time is counted, a quick but incomplete answer shifts work to the next shift and looks productive without reducing total cost. [AI support for customer needs](https://www.bankofchina.com/aboutboc/bi1/202604/t20260428_25663623.html)

## The month-end test

The business owner would set expected amounts for transactions spanning month-end. Someone other than the author would review the examples before seeing generated code. I would compare the first real close with the previous version on identical inputs. An unexplained difference would keep the new rule out of other branches even if it passed every test written by the assistant.

The [sustainability report](https://pic.bankofchina.com/bocappd/report/202603/P020260330630381413316.pdf#page=106) says Bank of China revised its technology ethics rules in 2025 and prepared guidance for AI planning and system development. In daily work I would ask for a concrete decision on the context the assistant may use. Example amounts and dates can be fictional. The approval procedure and expected result must match the version that will go into use.

I would expand first in teams where someone else can reproduce the result without the author and review work is keeping up. For operations with month-end exceptions I would start by preparing examples and documentation. If delivery becomes faster by the next close and receipts remain correct in every tested currency, there will be a reason to take the assistant to the next branch.
