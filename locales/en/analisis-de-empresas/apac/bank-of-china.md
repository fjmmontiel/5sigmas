---
title: Bank of China · The code still in use a month later
seo_title: Bank of China · The code still in use a month later
description: Bank of China measures how much suggested code developers accept. Review and subsequent fixes change how much time the team actually saves.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Operating income reached 659.87 billion yuan in 2025.
- The bank built over 400 AI assistants for different tasks.
- The bank reported a code adoption rate above 30%.
---

# Bank of China · The code still in use a month later

**Research cut-off · 22 December 2026**

A developer accepts an AI suggestion for displaying a transfer amount. The screen works in yuan. When the team tests another currency, it finds that the app rounds a figure it should have kept. The suggestion already counts as accepted. Who records the minutes spent finding and fixing the mistake?

This fictional example helps interpret a figure from Bank of China. In its 2025 annual report the bank said its research and development assistant had nearly 10,000 users, over 6,900 monthly active users and a code adoption rate above 30%. The bank presents all three figures in its feature on technology. [Bank of China annual report, printed page 93](https://pic.bankofchina.com/bocappd/report/202603/P020260330594078083473.pdf#page=94).

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/uso.html", anim_shell="on") }}

## One person can use several assistants

In its [first-half 2026 results announcement](https://www.boc.cn/english/whatsnew/news/202608/t20260828_25696378.html), Bank of China said it had built more than 2,200 intelligent assistants across areas including credit, operations, customer service and technology. The earlier figure counted people using a development tool. This one counts tools across very different activities. Dividing the users of the first by the bank’s total number of assistants would tell us nothing about how many developers use each one.

That distinction changes the budget I would request. If several applications share one model service, charging each project the full cost of the service would multiply the expense. Splitting the total evenly across assistants would obscure which ones consume more resources or need more review. Here I would separate the software team’s requests, the cost of evaluating each release and the time people spend maintaining application tests.

The calculation also allows for an awkward result. The assistant could pay for itself on a team that changes the same screen frequently and prove expensive on one making only two changes a year. Before extrapolating savings, I would check how many comparable changes actually reach customers and how long the review work remains reusable.

The first figure approximates the size of the population that has used the assistant. The second narrows the period of activity. Interpreting the third requires knowing the unit of measurement. Accepting a fifty-line suggestion and accepting a two-line suggestion count equally when measuring suggestions but carry very different weights when counting lines.

## The business the software supports

Bank of China serves individuals and companies, runs treasury operations and provides investment banking and insurance services. Commercial banking contributed 593.031 billion yuan in 2025, or 89.87% of operating income. Of that amount, personal banking generated 260.084 billion, corporate banking 244.156 billion and treasury operations 88.791 billion. [Operating income by business line](https://pic.bankofchina.com/bocappd/report/202603/P020260330594078083473.pdf#page=39).

Group operating income reached 659.866 billion yuan in 2025, up from 632.771 billion in 2024. Net interest income fell by 8.229 billion while non-interest income rose by 35.324 billion. The difference between the two movements accounts for the increase of 27.095 billion, or 4.28%. Profit attributable to the bank’s equity holders was 243.021 billion. [Group income statement](https://pic.bankofchina.com/bocappd/report/202603/P020260330594078083473.pdf#page=24).

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/ingresos.html", anim_shell="on") }}

Financial technology investment reached 25.001 billion yuan under the definitions used by regulators in mainland China. The report also lists 19,987 employees working in technology and digital operations management. Those numbers span projects, teams and functions well beyond the coding assistant. Dividing the entire investment by the assistant’s users would overstate the cost attributable to the product. [Technology investment and staffing scope](https://pic.bankofchina.com/bocappd/report/202603/P020260330594078083473.pdf#page=94).

## Four hundred assistants and one adoption measure

The bank developed the BOCAI platform, deployed models including DeepSeek and Qwen3 and built over 400 assistants for activities including credit, customer service, marketing and technology. The report places the development tool within that wider programme. Which model handled each task and how the bank chose it remain open questions. [AI infrastructure and applications](https://pic.bankofchina.com/bocappd/report/202603/P020260330594078083473.pdf#page=94).

Take four suggestions of two, three, five and ninety lines. If the team accepts the three short ones, it adopts 75% of suggestions and 10% of lines. If it accepts only the long one, the rates become 25% and 90%. Even the answer to which team used the tool more changes. The example uses fictional data to show why the definition matters.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/lineas.html", anim_shell="on") }}

The report also records a 13.4% year-on-year fall in average project delivery time. That figure appears in the discussion of changes to technology project management. The bank also describes cloud migrations and infrastructure improvements. To attribute part of the decline to the assistant I would look for projects of similar complexity and initial duration and establish when each team started using it. [Project delivery and infrastructure changes](https://pic.bankofchina.com/bocappd/report/202603/P020260330594078083473.pdf#page=94).

## What Google measured between builds

In an [internal completion study](https://research.google/blog/ml-enhanced-code-completion-improves-developer-productivity/), Google reported a 6% reduction in iteration time between builds and tests for single-line completion. It used a control group and reported 90% confidence. The same account separately describes code generation measured in characters. These measures can be observed together without expecting them to match.

For Bank of China I would ask for suggestions displayed and those staff actually had time to read. If an interface change cuts suggestions from a hundred to fifty while preserving thirty acceptances, the rate rises from 30 to 60% with no more work incorporated. If those thirty were the useful ones, avoiding fifty interruptions may still help. I would check task duration.

The Google figure informs measurement design. Applying it to bank users would assume the same tools, tasks and build cycles. I would keep each team’s result tied to its own application for budgeting.

Even teams counting acceptances can differ on the unit. [GitHub defines its code completion acceptance rate](https://docs.github.com/en/copilot/reference/copilot-usage-metrics/interpret-copilot-metrics) over suggestions offered. That definition suggests a test for the bank without assuming which provider it uses. Two teams each accept ten suggestions. The first saw twenty and the second a hundred. One rate is 50% and the other 10%.

If nine changes from the second team survive into the next month and only four from the first remain in use, ranking by retained changes reverses the order. I would also check whether the first team was working on a temporary migration. A retention metric without context can discount the project’s best temporary code.

## Review takes time too

In the transfer example, suppose writing the change takes twenty minutes less and the team needs fifteen extra minutes to review the result. That leaves five minutes saved. If fixing the rounding issue later takes half an hour, the change will have required twenty-five more minutes of work than the previous method.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/tiempo.html", anim_shell="on") }}

I would compare similarly difficult tasks within the same teams, randomly assigning access to the assistant where feasible. I would specify acceptance tests in advance and measure combined coding, review and correction time per change passing those tests. I would then follow changes for thirty days and distinguish a fix from a new requirement requested by the business.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/mes.html", anim_shell="on") }}

A suggestion may survive unchanged because it solves the problem well or because nobody has touched that screen since. That is why I would check that tests also cover unusual amounts and currencies. If month-end came tomorrow, how many transfers could the code we approve today process correctly?

## A small change reaching a hundred branches

The work on meeting records at [Mizuho](https://library.mizuhogroup.com/asset/7610ffdf-9f7c-4eef-b7a7-ee6d53478648/fg-investors-financial-information-annual_data2603_all.pdf#page=53) offers a useful distinction for engineering. Correcting a sentence before distribution costs little. In software, a rounding rule copied to a hundred branches may require reconciling balances even if one line fixes it. I would prioritise review by the operation affected.

## The price of reserving review capacity

A bank can fund a licence per developer or buy specialist review slots for the teams producing the most changes. Suppose both groups already have the assistant. One also receives protected review time. The question becomes whether the second investment prevents changes missing the weekly release window.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-china/contraste-economico.html", anim_shell="on") }}

At 150 cases my spending ceiling would be 60 000 CNY in total. If each case is worth half as much as expected, recovering 48 000 CNY takes 240 cases. That difference matters when negotiating a fixed fee.

I would exclude artificial splits and group fixes to the same defect. I would also check whether specialists stopped serving other teams. Moving a task to another queue frees no budget.

## The month-end test

The business owner would set expected amounts for transactions spanning month-end. Someone other than the author would review the examples before seeing generated code. I would compare the first real close with the previous version on identical inputs. An unexplained difference would keep the new rule out of other branches even if it passed every test written by the assistant.
