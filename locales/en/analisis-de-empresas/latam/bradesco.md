---
title: Bradesco · Fifteen reais, sorry, fifty
seo_title: Bradesco · Fifteen reais, sorry, fifty
description: Bradesco uses generative AI on its BIA platform. How to test whether a spoken payment correction preserves the payee and the final amount.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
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

[Bradesco advertises delivery of the receipt](https://banco.bradesco/facilita/) in the WhatsApp conversation after a Pix transfer initiated by voice or text. That gives the trial another checkpoint. In simulated transactions I would compare four amounts independently. What the person intended to send, what appeared on the final confirmation screen, what was recorded and what the receipt showed. Agreement between the last two can conceal a mistake in the first two.

A second group would type the same correction. If typing reproduces the failure, I would examine how the order persists between turns before funding another speech recognition upgrade. If the problem is confined to audio, reading the transcripts closely could distinguish a misheard number from a pause mistaken for the end of the instruction.

The [Banco Central do Brasil document on Pix user experience](https://bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/IV_RequisitosMinimosparaExperienciadoUsuario.pdf#page=16) lists the amount and transaction identifier among receipt fields. I would use that identifier to test two payments for the same amount. A delay in delivering proof could cause a second enquiry to surface the first payment and make it appear duplicated. Comparing identifiers settles that question without reinterpreting audio.

## When another question is worthwhile

Take a hundred complete instructions and ten more missing the new amount. An assistant that asks for extra confirmation in exactly those ten cases produces longer conversations than one that takes everything as understood. To see which helps more, separate necessary from unnecessary questions and count discrepancies that reach the final screen.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/duda.html", anim_shell="on") }}

The next time a bank announces a shorter payment conversation, ask which turn it removed. Was it repetition of a clear detail or the opportunity to correct a number?

## What survives a correction

Top-ups at [ICICI Bank](https://www.icici.bank.in/personal-banking/payments/bill-payments-and-recharges/online-recharge/faqs) illustrate the cost of getting the amount right and the number wrong. I would test the reverse correction in BIA. The user changes the amount but retains the recipient. A second version adds a long pause before “sorry”. A third corrects twice. The benchmark is the last complete instruction the person confirms.

## Resolving uncertainty by voice

The bank can return an ambiguous payment to its usual form or ask for just the amount again. I would compare the share needing human assistance on both paths. I would include later contacts from people asking whether two payments went through.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/contraste-economico.html", anim_shell="on") }}

At 640 enquiries the surplus is 4,200 reais. Another 140 checks at the same cost exhaust it. Before celebrating shorter dialogue I would count customers reopening their history several times after finishing.

## What a second reviewer hears

Payments would prepare authorised examples and two reviewers would label final intent separately. Disagreement would require asking the user for confirmation in the trial. Forcing one answer when even people disagree rewards guessing.

## The next BIA release

I would replay the same examples after changing speech recognition or text interpretation. Retaining the intermediate transcript distinguishes a misheard amount from a correct transcript applied to the previous field.
