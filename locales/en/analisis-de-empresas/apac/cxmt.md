---
title: CXMT · How much battery does it take to summarise a meeting on a phone?
seo_title: CXMT · Mobile memory and energy use
description: CXMT reported a 20% power reduction in LPDDR6 tests. A meeting summary illustrates how that could translate into longer phone battery life.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Revenue reached 269 billion yuan in the first nine months of 2026.
- CXMT reported 20% lower power use in internal LPDDR6 memory tests.
- The processor and screen also use energy.
---

# CXMT · How much battery does it take to summarise a meeting on a phone?

**Research cut-off · 22 December 2026**

You walk out of a meeting and ask your phone to summarise an hour of conversation without sending the transcript to the cloud. The phone needs to read the text, generate a reply and keep the data that the model needs close at hand. How much battery could you save by changing just the memory?

On 7 September 2026 CXMT announced that its new LPDDR6 memory had entered mass production and made its debut in the Xiaomi 18 Fold. In internal tests, the manufacturer reported 20% lower power consumption than the previous generation. Translating that figure to the phone requires knowing how much of the energy used to produce a summary goes to memory. [CXMT’s announcement and test conditions](https://www.cxmt.com/en/news/info_21.html).

{{ include_html("snippets/analisis-de-empresas/apac/cxmt/bateria.html", anim_shell="on") }}

Imagine a summary takes 100 units of energy. If memory accounts for 15 and draws 20% less power over the same period, it saves three units. The total falls from 100 to 97, provided everything else does the same work in the same time. This is an illustration. The share of energy that goes to memory on that phone still needs to be measured.

## What CXMT sells and why revenue grew

CXMT designs, manufactures and sells dynamic random-access memory chips, commonly called DRAM. They go into phones, tablets, computers and servers. A handset maker buying memory must allow enough room for both the applications and the model, move data quickly and stay within the temperature limits of a device people hold in their hands. [CXMT’s business and end markets](https://www.cxmt.com/en/about.html).

In the first nine months of 2026 revenue reached 269.024 billion yuan, up from 32.084 billion in the same period of 2025. The July to September quarter contributed 118.714 billion yuan, or 44% of the nine-month total. The interim financial statements are unaudited. [Quarterly results, page 1](https://www.cxmt.com/uploadfile/2026/1130/20261130055323658.pdf#page=1) and [consolidated income statement, page 9](https://www.cxmt.com/uploadfile/2026/1130/20261130055323658.pdf#page=9).

{{ include_html("snippets/analisis-de-empresas/apac/cxmt/ingresos.html", anim_shell="on") }}

Management links the jump to a shortage of DRAM, higher demand for computing power and shifts in capacity at major manufacturers. It also cites its own expansion and changes in the mix of products it sells. Both selling prices and volumes rose. Attributing a specific share of the increase to phone AI would require prices and volumes by product and customer. [Management’s explanation, page 3](https://www.cxmt.com/uploadfile/2026/1130/20261130055323658.pdf#page=3).

## Cash coming in and cash spent on long-term assets

Cash flows offer another perspective on the scale of the change. From January through September 2025, operations generated 12.968 billion yuan in cash. Payments for fixed assets, intangible assets and other long-term assets reached 36.191 billion. Over the same period in 2026, the two amounts were 254.751 billion and 36.998 billion yuan respectively. [Cash flow statement, page 12](https://www.cxmt.com/uploadfile/2026/1130/20261130055323658.pdf#page=12).

{{ include_html("snippets/analisis-de-empresas/apac/cxmt/caja.html", anim_shell="on") }}

In the first period, operating cash covered about 36% of those payments. In the second it covered them nearly seven times over. That coverage calculation applies to two specific periods. Collections can shift in time and a factory may require payments years before it ships its first chips. Assessing an expansion calls for repeating the calculation over a longer pricing cycle.

## Three numbers for one memory package

The 16 GB capacity of CXMT’s package tells us how much it holds. The manufacturer quotes a maximum data rate of 12,800 megabits per second. The same release gives a third figure of 10,667 megabits per second when the memory works with the phone’s system on a chip. [Launch specifications and commercial configuration](https://www.cxmt.com/en/news/info_21.html).

{{ include_html("snippets/analisis-de-empresas/apac/cxmt/ritmo.html", anim_shell="on") }}

Dividing the two rates gives a difference of about 20% relative to the lower one. So where does the 60% figure in CXMT’s release come from? The company compares peak bandwidth across two generations, LPDDR6 and LPDDR5X. That calculation also depends on how much data can travel in parallel. The earlier ratio compares two rates for the same generation. Neither calculation tells us how many seconds it takes for the summary to appear. [Methodology and dual-channel design](https://www.cxmt.com/en/news/info_21.html).

## When the processor waits for memory

Apple’s machine learning team explains that memory bandwidth often constrains models such as the eight-billion-parameter Llama 3.1. Its experiment uses a Mac with an M1 Max. That suggests what to measure on a phone. To establish whether the same constraint applies there, we would have to observe processor activity and memory traffic while it generates text. [Apple’s Core ML experiment](https://machinelearning.apple.com/research/core-ml-on-device-llama).

Suppose the answer takes ten seconds and the processor spends four of them just waiting for data. Halving that wait would save two seconds. If the original wait were one second, the same improvement would save just half a second. The difference between these situations would influence how much a handset maker should pay for faster memory.

{{ include_html("snippets/analisis-de-empresas/apac/cxmt/espera.html", anim_shell="on") }}

## How I would test two prototypes

I would run the same set of meetings on two comparable devices with identical models, settings, brightness and output limits. I would verify that both work offline. I would alternate the order of the tests, start at the same temperature and separate time to first word from time to completion. A second round of consecutive meetings would show whether the phone slows down as it heats up.

I would measure the energy used by the entire device and check whether each summary preserves decisions, owners and deadlines. I would include the energy from failed attempts and retries before dividing by the number of accepted summaries. If the processor also had to change, I would attribute the result to the combined system. How many more meetings could one charge cover while capturing the decisions just as faithfully?

## Where the meter stops

In the efficiency programme at [TSMC](https://esg.tsmc.com/en-US/articles/371), the measurement boundary can be one factory subsystem. In a CXMT customer’s phone, the battery powers several components at once. Translating memory power into battery life requires its active interval, work completed and application consumption once it stops requesting data.

## Qualifying another component

Imagine a manufacturer adapting a design, repeating battery tests and maintaining two software configurations. Only phones ultimately using the new memory recover the investment. Reserved supplier capacity or cancelled orders alone cannot pay for the design.

{{ include_html("snippets/analisis-de-empresas/apac/cxmt/contraste-economico.html", anim_shell="on") }}

At 240,000 units the surplus is 120,000 yuan. If an update forces another qualification costing 150,000, the project loses 30,000. Support terms matter as much as volume discounts on a handset with a short commercial life.

## What to ask the handset maker

Engineering would repeat tests at identical brightness and available storage. Product would assess summaries without knowing which memory ran each test. I would retain variation across physical units for procurement. A small average gap becomes less decisive if its sign reverses on another batch.
