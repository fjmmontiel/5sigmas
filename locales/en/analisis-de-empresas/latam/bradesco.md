---
title: Bradesco · Fifteen reais, sorry, fifty
seo_title: Bradesco · Fifteen reais, sorry, fifty
description: Bradesco uses generative AI on its BIA platform. How to test whether a spoken payment correction preserves the payee and the final amount.
lang: en
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- At Brazil’s Bradesco bank, BIA understands voice and text requests.
- Bradesco created its assistant in 2016 to handle customer enquiries.
- In 2025 it introduced generative models on its own platform.
---

# Bradesco · Fifteen reais, sorry, fifty

**Research cut-off · 22 December 2026**

You ask the bank’s assistant to prepare a payment of fifteen reais. Before the sentence ends you correct the amount to fifty. The payee stays the same. What should the screen show just before asking you to confirm?

The dialogue is a test proposed by 5Sigmas. Its setting comes from Bradesco. The Brazilian bank says its assistant BIA interprets text and voice requests and supports Pix transfers, account statement queries and bill payments. [2025 Form 20-F, digital channels](https://www.sec.gov/Archives/edgar/data/1160330/000129281426001753/bbdform20f_2025.htm).

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/importe.html", anim_shell="on") }}

## The business behind the conversation

Bradesco offers accounts, loans, payments and insurance. One way to understand its scale is to separate what it earns on loans and investments from what it pays for funding. In 2025 it reported R&#36;267.113 billion of interest and similar income. Corresponding expenses reached R&#36;193.844 billion. [Consolidated statements, note 27](https://www.sec.gov/Archives/edgar/data/1160330/000129281426001753/bbdform20f_2025.htm).

Net interest income rose from roughly R&#36;67.455 billion in 2024 to R&#36;73.270 billion in 2025, up 8.6%. Fee and commission income reached R&#36;31.074 billion, up 9.7%. Each line is rounded independently. [Annual comparison and note 28](https://www.sec.gov/Archives/edgar/data/1160330/000129281426001753/bbdform20f_2025.htm).

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/banco.html", anim_shell="on") }}

The cost of repeating an instruction arises elsewhere. When someone leaves the screen and calls, the bank uses two channels for a single transaction. Catching an error before confirmation might take a question lasting seconds. Comparing those experiences requires following the instruction and the customer’s time across both channels.

## From questions to instructions

BIA started in 2016 to support customer service. According to the bank, in 2025 its architecture began using generative models on an in-house platform. The report lists the mobile app, WhatsApp, corporate portal, automated telephone response and internal tools. [BIA history and architecture](https://www.sec.gov/Archives/edgar/data/1160330/000129281426001753/bbdform20f_2025.htm).

[Bradesco’s customer guide](https://banco.bradesco/bia/index.shtm) describes services in the app and on WhatsApp. Checking a balance and preparing a transfer are different tasks for an assistant. One returns information. The other requires it to retain at least the amount and payee while the user speaks, hesitates or changes their mind.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/canal.html", anim_shell="on") }}

## What should change after a correction?

Return to the example. We start with a fictional payee and a small amount. Then we change just the number. The check has two parts. The original amount should disappear as the current selection. The chosen name should stay. A reply acknowledging the correction can sound flawless while the screen still shows fifteen.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/cambio.html", anim_shell="on") }}

I would start in a mock-up unable to send funds. Repeat the same phrases in text and aloud. For each case record the last explicit amount, expected payee and what the final screen displays. When a sentence breaks off before giving a new amount, check whether the assistant asks for clarification.

## When another question is worthwhile

Take a hundred complete instructions and ten more missing the new amount. An assistant that asks for extra confirmation in exactly those ten cases produces longer conversations than one that takes everything as understood. To see which helps more, separate necessary from unnecessary questions and count discrepancies that reach the final screen.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/duda.html", anim_shell="on") }}

The next time a bank announces a shorter payment conversation, ask which turn it removed. Was it repetition of a clear detail or the opportunity to correct a number?
