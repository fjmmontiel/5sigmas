---
title: Agricultural Bank of China · A lost card and a misdirected call
seo_title: Agricultural Bank of China · A lost card and a misdirected call
description: How Agricultural Bank of China identifies what callers need and why lost cards deserve a separate test of call routing quality.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- The bank recorded 725 billion yuan of operating income in 2025.
- The bank uses language models to help identify what customers need.
- In 2025 staff handled 81.83 million incoming calls.
---

# Agricultural Bank of China · A lost card and a misdirected call

**Research cut-off · 22 December 2026**

“I’m calling about my card.” One person wants to renew it before a trip. Another just left a wallet in a taxi. They have said exactly the same thing, but every minute the second caller spends in the renewals queue delays a potentially urgent request. What should the bank ask before transferring the call?

Agricultural Bank of China describes two changes to customer service. It uses large language models to help its assistant understand what customers want. It has also introduced a system that lets callers select a service by speaking a command instead of pressing keys. The annual report describes these functions separately and leaves open which technology decides where each call goes. [Remote channels, 2025 annual report, printed page 71](https://www.abchina.com.cn/en/investor-relations/performance-reports/annual-reports/202603/P020260423652699711023.pdf#page=73).

{{ include_html("snippets/analisis-de-empresas/apac/agricultural-bank-of-china/tarjeta.html", anim_shell="on") }}

The card conversation is a 5Sigmas example. It separates two tasks. Identifying the product is easy because the caller has named it. Working out whether they need immediate help takes another clue. When the request is ambiguous, a short question can save a transfer and spare the customer from having to start again.

## A bank with 10.9 trillion yuan in county loans

The bank lends to households and businesses, takes deposits and charges fees for services. At the end of 2025, loans in the territories it classifies as County Areas totalled 10.9 trillion yuan, up 11% from a year earlier. That accounted for 41% of domestic loans. The geographical category covers more than lending to farmers. [Chairman’s statement and geographical breakdown](https://www.abchina.com.cn/en/investor-relations/performance-reports/annual-reports/202603/P020260423652699711023.pdf#page=14).

The bank reported operating income of 725.131 billion yuan in 2025, up from 711.416 billion in 2024. The increase of 13.715 billion masks two movements in opposite directions. Net interest income fell by 11.098 billion yuan as net fee and commission income rose by 12.518 billion. Together they account for 1.420 billion of the increase. Other operating income items account for the remainder. [Five years of financial indicators](https://www.abchina.com.cn/en/investor-relations/performance-reports/annual-reports/202603/P020260423652699711023.pdf#page=11).

{{ include_html("snippets/analisis-de-empresas/apac/agricultural-bank-of-china/negocio.html", anim_shell="on") }}

Net interest margin fell from 1.42% to 1.28%. The cost-to-income ratio rose from 34.40% to 35.18%. That makes the work saved by a correctly routed call worth examining. The group ratios combine too many activities to attribute changes in them to the new phone service. [Group profitability and efficiency](https://www.abchina.com.cn/en/investor-relations/performance-reports/annual-reports/202603/P020260423652699711023.pdf#page=11).

## The contacts a quick calculation would miss

In 2025 Agricultural Bank of China recorded 383 million customer service interactions across voice, text, video and new media. The volume grew by 11.3%. Within that total, employees handled 81.83 million incoming calls, up 15.1% year on year. A single customer can appear several times. [Service channels and contact volumes](https://www.abchina.com.cn/en/investor-relations/performance-reports/annual-reports/202603/P020260423652699711023.pdf#page=73).

{{ include_html("snippets/analisis-de-empresas/apac/agricultural-bank-of-china/canales.html", anim_shell="on") }}

## When the best route bypasses the assistant

There is a decision before classifying a sentence. How can this person reach the bank? In its [2026 interim report, PDF page 54](https://www.abchina.com/eN/investor-relations/performance-reports/interim-reports/intrp/202608/W020260924673103056667.pdf#page=54), Agricultural Bank of China describes two services. Selected Huinong service stations offer direct access to staff through the 95599 hotline. The mobile app also has a dedicated video support entry point for older customers who need guidance.

Both changes can affect the difficulty of the conversations that remain on the automated route. If people who struggle most to explain a situation reach a person directly, the assistant’s accuracy could rise without any change to the assistant. The reverse could happen if customers who need only a simple pointer start getting it by video.

I would keep two counts. The first follows customers from choosing a channel to completing the task. The second begins when the assistant receives the first sentence. The manager responsible for staffing needs the first to decide where people are needed. The team evaluating language understanding needs the second to see which requests the assistant confuses. At a station introducing direct access, I would examine both measures before and after the change alongside a comparable station that retains the previous route.

Subtracting the two figures leaves 301.17 million contacts. Those could include video conversations with staff, for example. Labelling the entire balance as requests resolved by bots would give a misleading measure of automation. To calculate that rate I would ask for the number of distinct requests, how many were resolved without human help and how many resurfaced through another channel.

In some cases reaching an employee directly is exactly the service the bank intends to offer. During the year a dedicated line for older customers provided eight million instances of direct access to staff. Huinong service stations also tested a direct route to agents on the 95599 hotline. [Services for older customers](https://www.abchina.com.cn/en/investor-relations/performance-reports/annual-reports/202603/P020260423652699711023.pdf#page=96) and [rural pilot](https://www.abchina.com.cn/en/investor-relations/performance-reports/annual-reports/202603/P020260423652699711023.pdf#page=73).

Two bank pages illustrate the distinction. [The telephone banking description](https://www.abchina.com/en/personal/ebanking/telephone-banking/) includes both automated and human service on 95599. [The debit card loss page](https://www.abchina.com/en/personal/debit-card/Loss-Reporting-of-Debit-Card/) distinguishes reporting a loss verbally from the later steps of getting another card or closing the account. To reconstruct a call I would first establish which part of that journey the person wanted to complete.

A second call about replacement may follow a properly recorded loss report. Treating it as a failure of the first call would penalise the team that handled the urgent request. In a follow-up sample I would ask the bank to identify pairs of calls sharing both card and purpose and those sharing only the card. The difference estimates how sensitive the metric is to identifying the customer’s objective.

## Two errors in a thousand calls

Imagine a thousand calls, twenty of them urgent. A system routes all 980 routine calls and eighteen urgent calls correctly. Overall accuracy reaches 99.8%. Even so, it sends one urgent call in ten to the wrong place. This hypothetical case illustrates the risk of looking only at the average.

{{ include_html("snippets/analisis-de-empresas/apac/agricultural-bank-of-china/errores.html", anim_shell="on") }}

To assess the opening sentence I would have two reviewers establish the actual reason for contact from the full conversation and the final action. They would then compare that judgement with the first routing decision. I would separate ambiguous cases from those where the caller reported a lost card immediately. A follow-up question can help in the first group and introduce needless delay in the second.

## What one more question is worth

Suppose a clarification adds six seconds to each of a hundred ambiguous calls. It costs ten minutes in total. If it prevents ten two-minute detours, callers recover twenty minutes and save ten minutes overall. With just three detours avoided, the group loses four minutes. Time returned to callers should be tracked separately from staff time made available for other work.

{{ include_html("snippets/analisis-de-empresas/apac/agricultural-bank-of-china/segundos.html", anim_shell="on") }}

My first measure would be the time it takes for an urgent caller to reach someone able to help. I would also track people who hang up or call again, and review the longest waits separately. If ten callers save a few seconds and one who has just lost a wallet waits five minutes longer, what could we really conclude from the average?

## The call from someone speaking for a relative

The accessible mode documented by [China Life](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0325/2026032500933.pdf#page=25) lets people hear information read aloud. On a lost-card call it also matters who is listening. Imagine a son helping his mother find the right option and handing the phone back when identification begins. The system needs to preserve the reason for urgency. The authorised caller’s identity still needs verification.

## The shift that prevents a second call

I would evaluate operator handovers first. If the reason is lost on transfer, the customer repeats it and the second operator may send them back to the menu. The following budget compares a standby team with paying for callbacks. It values only avoidable administrative work. Any harm to the cardholder is outside this calculation.

{{ include_html("snippets/analisis-de-empresas/apac/agricultural-bank-of-china/contraste-economico.html", anim_shell="on") }}

Break-even is at 200. If implementation costs rise 20%, it moves to 240 whole units. At 360 the initial cushion available to absorb that increase is 4 800 CNY.

I would track callers choosing a person from the outset separately. Freeing a line by rerouting them to a service they already declined could improve channel economics while worsening service across the bank.

## The last minute before hanging up

The service lead and card team would examine a sample of urgent reports. I would look for confirmation from the receiving team and the time when the cardholder understood what remained to be done. If average cost improves while the slowest callers wait longer, I would retain direct access during those hours.
