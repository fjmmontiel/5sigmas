---
title: Advantest · Is it the chip or the tester?
seo_title: Advantest · Is it the chip or the tester?
description: Advantest sells chip testers and uses AI to spot unusual retest patterns. How much machine time can an early warning save?
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Has the chip changed or has the test equipment changed?
- Its ACS system uses AI to spot anomalies in real time.
- It can flag an unusual surge in repeat tests.
---

# Advantest · Is it the chip or the tester?

**Research cut-off · 22 December 2026**

Ten out of a hundred chips coming off a test station have to go back. In the previous batch only two went back. The line manager could open an investigation into how the chips were made or send someone to check the station. Where would you start?

This is a hypothetical example of a problem familiar to Japan’s Advantest. Each repeat test takes up machine time. And if the instrument itself is measuring incorrectly, feeding it fresh parts can turn a small equipment fault into a sizeable backlog.

{{ include_html("snippets/analisis-de-empresas/apac/advantest/lote.html", anim_shell="on") }}

## The business of testing chips

In the year ended 31 March 2026, Advantest generated ¥1,128,610 million in sales, up 44.7% year on year. Operating income rose from ¥228,161 million to ¥499,120 million. The company calls this period FY2025. [Consolidated results, page 1](https://www.advantest.com/document/en/investors/ir-library/result/E_FR_FY2025_FN.pdf#page=1).

{{ include_html("snippets/analisis-de-empresas/apac/advantest/cuentas.html", anim_shell="on") }}

Test systems brought in ¥1,019.4 billion, just over nine of every ten yen in sales. The company attributes some of the growth to the complexity of high-performance chips used in AI. It also sold more memory testers. Meanwhile, demand for equipment to test mature chips for cars and industrial machinery remained soft. [Segment results, page 6](https://www.advantest.com/document/en/investors/ir-library/result/E_FR_FY2025_FN.pdf#page=6).

{{ include_html("snippets/analisis-de-empresas/apac/advantest/segmento.html", anim_shell="on") }}

## When selling more testers and saving tester time coexist

A more complex chip can keep a tester busy for longer. Even with flat unit sales at the chipmaker, Advantest could receive more equipment orders. Its software offers that same customer a way to recover minutes from installed tools. The tension between the two businesses matters when the buyer decides whether to open another line.

Suppose ten testers are 95% busy and a new order needs another half a tester. On paper, filling the gaps is enough. If all ten share one adapter or only two support the package, idle capacity elsewhere has no value for that order. I would request utilisation by configuration before valuing a deferred purchase.

## What the first wafer teaches

[Adaptive Probe Cleaning](https://www.advantest.com/en/customer-services/solution/apc/) illustrates a separate decision from the initial alert. Needles contacting the wafer have traditionally been cleaned after a set number of contacts. Advantest proposes varying the interval based on test signals. Each clean takes time and also wears the probe card.

In its [2022 announcement](https://www.advantest.com/cn/news/2022/20220426.html), Advantest identified two STMicroelectronics sites. It described starting at fixed intervals on the first wafer to learn the failure pattern and switching to adaptive cleaning for the rest of the lot. A short lot leaves few wafers to benefit from that learning. I would examine results by lot size before taking the approach to a prototype line.

## What the operator can see as the batch moves along

AI also works on the other side of the probe. According to [Advantest’s ACS product description](https://www.advantest.com/en/products/software-solutions/acs/ad/), the platform collects readings at the station, adds context and streams them to models running close to the equipment. Unusual retest patterns are among the signals it looks for. Operators can receive an alert with an explanation and a suggested action.

Consider the eight extra tests again. If a single station accounts for all eight, I would run a reference part there and compare the reading with a second station. If they span several machines but follow a single batch, I would trace what the parts have in common. In either case it pays to keep the first reading even when the second test passes.

{{ include_html("snippets/analisis-de-empresas/apac/advantest/origen.html", anim_shell="on") }}

## The cost of waiting for the next measurement

[ACS RTDI](https://www.advantest.com/en/products/software-solutions/acs/rtdi/) can use information within the same test insertion in milliseconds, according to the supplier. Once the part has left the station, an equally accurate recommendation requires finding and reinserting it. I would record both the reading time and the last moment the sequence could still change.

{{ include_html("snippets/analisis-de-empresas/apac/advantest/contraste-economico.html", anim_shell="on") }}

In this example removing three cleans frees six minutes. Twelve extra retests exhaust that gain. Where the tester handles multiple components at once, I would examine actual occupancy logs. Retesting a single site can hold the others until the cycle ends.

## The wafer I would reserve for comparison

I would reserve a middle wafer for a return to the fixed rule. If errors cluster late in the run under both methods, I would examine card wear and product mix. If they occur only with variable intervals, test engineering would decide whether to revert. Quality would review a blinded sample of accepted components from both groups.

## The cost of stopping a line

Suppose each repeat test takes 30 seconds. Eight extra tests add up to four minutes of machine time if they run sequentially. A six-minute stop to investigate a false alarm would cost more time than that excess on one batch. If the same issue persisted across five batches, the cost would rise to twenty minutes.

{{ include_html("snippets/analisis-de-empresas/apac/advantest/tiempo.html", anim_shell="on") }}

To assess ACS, I would ask for a time-stamped log of alerts and interventions. I would compare machine minutes per thousand good parts for the same product mix and check how many defects escaped inspection. The [ACS description](https://www.advantest.com/en/products/software-solutions/acs/ad/) explains what the system can detect. The open question is whether the crew gets there soon enough to save tests while still catching defective chips.

## The contract I would renew

I would distinguish a shift that avoids overtime from one that just finishes early and waits for another lot. The first earns the avoided labour cost. The second earns a gain only if the card lasts longer or another order fits. Demonstrating that difference helps Advantest defend a recurring fee even when the next tester is deferred.

I would also check who bears the loss if a customer returns an accepted lot. Suppose the spare hours allow €12,000 of extra annual contribution. Subscription and annualised integration take €7,000. One additional €25,000 return every five years would consume the remaining €5,000 on average. This illustrates the size of the exposure and leaves out variation between years. A manufacturer able to absorb only small losses could reject the contract even if the average improved.

The evidence most likely to change my valuation would be a renewal extending coverage to another chip family with different probe cards. Disclosing adaptation costs and final acceptance results would distinguish a repeatable software sale from a separate engineering project for every product.
