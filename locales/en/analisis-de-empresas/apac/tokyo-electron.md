---
title: Tokyo Electron · When to stop a chamber for cleaning
seo_title: Tokyo Electron · When to stop a chamber for cleaning
description: Tokyo Electron uses AI to study the gap between wet cleans. When does running a chamber for two extra hours pay off?
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Tokyo Electron studies the interval between chamber cleans with AI.
- It also works with NVIDIA to simulate robotic maintenance.
- Wafers that pass inspection show whether deferring cleaning pays off.
---

# Tokyo Electron · When to stop a chamber for cleaning

An extra hour of production can destroy value if wafers coming out of the chamber fail inspection. A semiconductor line manager considering when to clean has to estimate two losses. A scheduled stop consumes machine time. Delaying it exposes subsequent batches to possible process deterioration.

[Tokyo Electron describes three related uses in Epsira](https://www.tel.com/news/topics/2026/20260716_001.html). It applies AI to studying how far it can extend the mean time between wet cleans, develops robotic maintenance and uses AI in troubleshooting. Each affects availability through a different route. A tool that stops less frequently might take longer to recover each time.

{{ include_html("snippets/analisis-de-empresas/apac/tokyo-electron/paradas.html", anim_shell="on") }}

## The size of the budget and where it goes

Tokyo Electron sells semiconductor production equipment. Its [consolidated accounts to March 2026](https://www.tel.com/ir/stocks/asm/si16i000000000f7-att/63_01e.pdf#page=63) show sales of 2,443,533 million yen and research and development expenses of 277,866 million. The previous figures were 2,431,568 million and 250,017 million. For every hundred yen in sales, group R&D spending rose from about 10.3 to 11.4 yen.

{{ include_html("snippets/analisis-de-empresas/apac/tokyo-electron/escala.html", anim_shell="on") }}

The [30 April presentation, page 19](https://www.tel.com/ir/library/report/pjuomj00000000tf-att/fy26q4presentations-e.pdf#page=19), puts capital expenditure for the year at 216 billion yen. For the year ending March 2027 the company then estimated 190 billion yen in capital expenditure and 330 billion in R&D expenses. The same slide shows development, production and logistics facilities. The budget spans very different technologies and assets.

{{ include_html("snippets/analisis-de-empresas/apac/tokyo-electron/plan.html", anim_shell="on") }}

**How much goes to AI?** Those lines disclose no amount for Epsira or the NVIDIA collaboration. Adding research spending to asset purchases and labelling the result AI investment would turn two group accounting categories into an invented project budget. I would ask for allocated development costs, dedicated equipment and the basis used to apportion shared resources.

## The business that follows a tool sale

[Tokyo Electron’s investor guide](https://www.tel.com/ir/library/investors-guide/hq95qj0000000734-att/InvestorsGuide_E20261109_rev02.pdf#page=122) puts FY2026 Field Solutions sales at ¥626 billion. The division combines parts and services with used equipment and modifications. Together they represent roughly a quarter of consolidated sales. That gives the company a customer base for remote diagnostics even when a client postpones building another fab.

{{ include_html("snippets/analisis-de-empresas/apac/tokyo-electron/contraste-economico.html", anim_shell="on") }}

Between 2025 and 2026 parts and services grew by ¥46.8 billion and the second category by ¥40.9 billion. An explanation based solely on software would overlook nearly half the increase and credit AI with conventional repairs. To value the service I would ask how many chambers signed up for additional monitoring, the fee per chamber and which parts stopped selling as interventions became less frequent.

## What the field engineer already bills for

[TEL’s engineering offering](https://www.tel.com/product/service/engineering-services/) already includes periodic work by field engineers and remote analysis of sensor data. If a buyer changes plans when installing Epsira, it matters which services it already paid for. Incremental revenue is the difference between contracts. The cost of responding to new alerts then comes out of that difference.

## The first clock measures the interval

Imagine a 500-hour machine window, four two-hour cleans and four more hours of breakdowns. That leaves 488 hours to process wafers. If analysis removes one clean with everything else unchanged, it recovers two hours. One extra three-hour incident would be enough to finish below the baseline.

{{ include_html("snippets/analisis-de-empresas/apac/tokyo-electron/tiempo.html", anim_shell="on") }}

These are 5Sigmas assumptions. For an actual decision I would match chambers by recipe, load and age. A switch to a less demanding recipe could itself explain a longer interval. I would use the current cleaning schedule as the baseline and record cases where an operator intervened ahead of the recommended time.

The last batch before a clean deserves special attention. If rework rises near the end of the interval, a monthly average can hide the cost. I would order batches by hours since the last clean and follow each through the inspection that determines acceptance. The chamber identifier needs to travel with them even after another tool takes over.

## The wafer still waiting in line

An hour recovered in a chamber can be worth very little if wafers then queue at a saturated metrology station. I would examine queues upstream and downstream at fifteen-minute intervals. When an hour opens up, does the line ship more accepted output or does more stock await inspection?

Assume there is room for 40 additional wafers and each contributes $100 if shipped. The immediate ceiling is $4,000. If the fab can measure and ship just twelve by the commercial deadline, the contribution brought forward is $1,200. For the other 28 I would separate the financing value of earlier payment from the margin on a sale that would otherwise have been lost altogether.

## The second clock starts when the tool opens

[Tokyo Electron’s July 2026 announcement](https://www.tel.com/news/topics/2026/20260716_001.html) describes using NVIDIA Isaac and Omniverse libraries to bring designs into digital twins. Robots have to work on different configurations. Rehearsing a path on an up-to-date design makes it possible to look for obstructions before booking time on a production tool.

{{ include_html("snippets/analisis-de-empresas/apac/tokyo-electron/trayecto.html", anim_shell="on") }}

In the diagram a relocated bracket puts a component in the path. A technician’s first question would be whether the revision number on the model matches the tool about to be opened. A perfect simulation of the previous revision could approve an impossible move on the current one. I would retain separate records of the revision, simulated result and physical validation.

Elapsed time includes preparation, intervention, checks and a return to processing an acceptable batch. If a robot takes twenty fewer minutes to replace a part but recalibration adds half an hour, the tool has lost ten minutes. This is another hypothetical calculation. The announcement supplies no comparison covering that entire cycle.

## Sharing the risk of a deferred clean

For an availability-based fee I would agree in advance which clock stops when a part is missing, an engineer is busy on another line or quality holds a lot. A contract that stops counting when the chamber door closes rewards a quicker intervention even if acceptance testing is still pending.

I would leave approval of interval changes with the fab’s process owner. TEL would provide signal history, diagnostic version and the recommendation issued at the time. Quality would retain measurements from subsequent wafers even across night shifts. If the apparent gain vanishes once held lots enter the calculation, I would renegotiate how the service is paid for.

## Inspection gets the final word

At fifty wafers per hour with ample demand, recovering two hours would allow a hundred more wafers through. Assume the entire window produces sixty more rejects than before. The improvement falls to forty accepted wafers. With a hundred and twenty extra rejects, the line loses twenty. This example counts whole wafers and simplifies the yield of chips on each one.

{{ include_html("snippets/analisis-de-empresas/apac/tokyo-electron/obleas.html", anim_shell="on") }}

A fab would also check whether the next step can absorb that volume. If inspection is already backed up, greater chamber availability can add work in progress without advancing a delivery. Where wafers carry products of different values, the financial result depends on which batches were lost.

I would approve longer intervals by configuration and recipe after observing several comparable full cycles. I would shorten them again if rework, manual intervention and held lots erased the gain. A supplier can demonstrate a faster robot operation. The customer needs to measure how much earlier it can ship conforming product.
