---
title: BTG Pactual · Three bills fall due on Friday, but how many are still unpaid?
seo_title: BTG Pactual · Treasury and outstanding payments
description: BTG Empresas lets businesses query bills through an AI assistant. Three bills illustrate the difference between amounts due and amounts still unpaid.
lang: en
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- In 2025 the bank reported revenue of 33.04 billion reais.
- BTG Empresas lets a company connect an AI assistant to its bank account.
- One example from the bank is checking which payment slips fall due this week.
---

# BTG Pactual · Three bills fall due on Friday, but how many are still unpaid?

**Research cut-off · 22 December 2026**

A small business receives three payment slips for a hundred reais each. All three are due on Friday. One was paid on Monday. If the finance director asks an AI assistant how much falls due this week, the answer can be 300 reais. Ask how much remains unpaid and the expected figure is 200. The difference comes down to a word and an entry in the account.

In its documentation for businesses, BTG Pactual suggests asking which boletos fall due during the week. A boleto is the payment slip in this Brazilian example. We added the amounts and Monday’s payment to test whether an answer distinguishes the calendar from the status of each bill. [The bank’s example enquiries](https://developers.empresas.btgpactual.com/docs/IA/MCP/Servidor%20MCP%20do%20BTG%20Empresas).

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/viernes.html", anim_shell="on") }}

## How much of the business serves companies

BTG Pactual operates in investment banking, corporate lending, markets, asset management and wealth management. In its 2025 earnings release it reported total revenues of 33.0393 billion reais and adjusted net income of 16.6848 billion. Assets reached 806 billion reais on 31 December. Revenue covers an entire year while assets are a snapshot of the last day. [2025 earnings release, page 3](https://api.mziq.com/mzfilemanager/v2/d/0afe1b62-e299-4dec-a938-763ebc4e2c11/e6d18b06-6a36-4841-06a8-571f09d51b4e?origin=2#page=3).

The release separates accounting profit from the adjustments the bank uses to explain its results. Accounting net income was about 15.947 billion reais in 2025, up from 11.789 billion in 2024. In the performance table, adjusted revenues rose from 25.054 billion to 33.039 billion. Those are rounded figures from management reporting. [Performance measures and earnings reconciliation](https://api.mziq.com/mzfilemanager/v2/d/0afe1b62-e299-4dec-a938-763ebc4e2c11/e6d18b06-6a36-4841-06a8-571f09d51b4e?origin=2#page=6).

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/resultados.html", anim_shell="on") }}

Corporate Lending and Business Banking generated 8.4319 billion reais in 2025, equivalent to 25.5% of the total revenues reported by the bank. A year earlier the business contributed about 6.512 billion. Growth covers both lending and business services. To assess the assistant we need to isolate the time each individual task takes. [Revenue by business line](https://api.mziq.com/mzfilemanager/v2/d/0afe1b62-e299-4dec-a938-763ebc4e2c11/e6d18b06-6a36-4841-06a8-571f09d51b4e?origin=2#page=7).

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/division.html", anim_shell="on") }}

## Who decides what the question means

On 19 October 2026 BTG Empresas announced a documentation section covering MCP, a protocol for connecting an AI assistant to banking services. The portal distinguishes operations that retrieve information from those that can change something in an account. The documentation concerns the business banking product. [BTG Empresas release note](https://developers.empresas.btgpactual.com/docs/changelog/changelog-71).

The bank explains that the assistant interprets the request and selects an operation. The connecting server makes operations available and executes them within the authorised scope. That division of labour matters when the bank correctly returns all three bills and the assistant decides to add them up. The data can be accurate while the final sentence answers a different question. [Responsibilities of the assistant and the server](https://developers.empresas.btgpactual.com/docs/IA/MCP/Servidor%20MCP%20do%20BTG%20Empresas).

## A test with one amount and three statuses

I would create a fictional record with three distinct identifiers. The first is marked paid, the second is outstanding and the third is scheduled for Friday. All fall due in the same week. I would ask which bills fall due, which remain unpaid and finally which still need someone to schedule a payment. I would vary the order of those questions across tests.

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/estados.html", anim_shell="on") }}

In this example, scheduling a payment leaves the bill unsettled until execution. There are three due dates, two unsettled bills and one without a payment order. Three totals alone would still leave the user to reconcile the list. To make each number verifiable, I would show which records contributed to the sum and when their status was last updated.

## What it costs to check the answer

Imagine reviewing a list manually takes fifteen minutes and asking for a summary takes two. If checking the reply takes another six, the team saves seven minutes. If understanding the result requires opening all three documents and repeating the full reconciliation, it ends up spending seventeen. The difference between the two outcomes depends on the evidence attached to the number.

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/minutos.html", anim_shell="on") }}

I would measure the time until a second person can validate the list and distinguish a missing bill from one counted twice. One final test would change the status of the scheduled bill after the first question. When requesting an update on Friday, can the company see which amount changed and why?
