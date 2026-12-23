---
title: Bank of Communications · The drive that changed its name
seo_title: Bank of Communications · The drive that changed its name
description: How Bank of Communications uses AI in storage operations and why a follow-up question can change a diagnosis.
lang: en
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Bank of Communications and Huawei combine rules with AI models.
- A technical enquiry needs to identify the drive and the diagnostic period.
- Can the diagnosis be reconstructed from the original logs?
---

# Bank of Communications · The drive that changed its name

“What was wrong with it yesterday?” Answering that question in a bank operations centre requires remembering which drive was under investigation, when the incident started and whether the same device still occupies that slot. If a replacement went in overnight, today’s query might return a flawless history for the wrong component.

This is a test case for DataMaster, the storage operations assistant [Huawei describes in its work with Bank of Communications](https://e.huawei.com/au/case-studies/solutions/storage/bank-of-communications). The supplier reports over 90% accuracy for single-turn questions and over 85% for understanding and integrating multi-turn dialogue. The wording of the two measures matters as much as the percentages.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-communications/dialogo.html", anim_shell="on") }}

## What is at stake inside the bank

Bank of Communications [ended 2025](https://www.bankcomm.com/BankCommSite/shtml/jyjr/cn/7158/7162/7053553.shtml?channelId=7158) with assets above 15.5 trillion yuan. It reported operating income of 265.071 billion yuan and net profit attributable to shareholders of the parent of 95.622 billion. In the [first half of 2026](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0929/2026092900348.pdf#page=7), attributable profit reached 47.874 billion, against 46.016 billion in the same half of 2025.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-communications/cuentas.html", anim_shell="on") }}

The annual results also describe cumulative lending above 40 billion yuan across integrated circuits, biomedicine and artificial intelligence. Those are loans to customers in three industries. They reveal neither the bank’s spending on DataMaster nor the portion lent specifically to AI companies.

To connect storage with the business I would track customer requests completed late or requiring another attempt. A vast volume of logs might describe an internal anomaly the service absorbed without affecting a single customer. An event with few alerts might coincide with a particularly busy hour.

## Two paths to an explanation

According to [Huawei’s technical account](https://e.huawei.com/au/case-studies/solutions/storage/bank-of-communications), DataMaster combines rules for familiar issues with language model analysis. It translates natural language requests into software interface calls and retrieves material from a knowledge base. It can break tasks down and produce reports with recommendations. Each source serves a purpose. Documentation explains what an alert means while telemetry can establish whether it occurred on that device.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-communications/disco.html", anim_shell="on") }}

In our example, the label “slot B” survives a change of hardware. Reconstructing the incident requires a record of slot, device identifier and the period for which the mapping was valid. If the previous shift made the replacement at two in the morning, I would examine the two intervals separately and retain the time zone in the report.

Timing is the next check. A write queue spike that begins after an application slowdown could be a consequence of retries. I would compare the sequence with traffic from another application using the same storage. A simultaneous effect on both applications and an earlier delay in the shared layer would strengthen the case for investigating that dependency.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-communications/tiempo.html", anim_shell="on") }}

## Why subtracting two thresholds fails

“Over 90%” and “over 85%” could mean 91 and 90 or even 91 and 93. The publication provides no counts, question mix or paired test from which to estimate a five-point decline. The task also changes from answering one question to integrating the context of a conversation.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-communications/limites.html", anim_shell="on") }}

I would prepare pairs of queries about closed incidents. The first would specify the device and period in one sentence. The second would spread them across two turns and introduce a drive replacement. I would withhold the final diagnosis and count an answer as correct only if the operator can reconstruct the interval and verify the evidence behind the conclusion.

## A quick answer that slows recovery

Consider twenty investigations. The usual method takes fifteen minutes to locate and verify evidence for each. With assistance, each takes six minutes, but every false lead adds half an hour. Two false leads leave a total saving of two hours. At six, the team uses the same 300 minutes as before.

{{ include_html("snippets/analisis-de-empresas/apac/bank-of-communications/pistas.html", anim_shell="on") }}

These are 5Sigmas assumptions. Faster investigation shortens an incident only if diagnosis was holding up recovery. When a replacement is already on its way and will take longer than either analysis, the benefit may be confined to staff time.

I would keep data retrieval separate from authorisation to make changes. A recommendation with an ambiguous identifier may still help an operator ask a better question. Acting on a device requires a verified identity, approved scope and a subsequent check of customer service. I would time the process all the way to that check.
