---
title: Advantest · Is it the chip or the tester?
seo_title: Advantest · Is it the chip or the tester?
description: Advantest sells chip testers and uses AI to spot unusual retest patterns. How much machine time can an early warning save?
lang: en
date: '2026-12-23'
date_modified: '2026-12-23'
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

## What the operator can see as the batch moves along

AI also works on the other side of the probe. According to [Advantest’s ACS product description](https://www.advantest.com/en/products/software-solutions/acs/ad/), the platform collects readings at the station, adds context and streams them to models running close to the equipment. Unusual retest patterns are among the signals it looks for. Operators can receive an alert with an explanation and a suggested action.

Consider the eight extra tests again. If a single station accounts for all eight, I would run a reference part there and compare the reading with a second station. If they span several machines but follow a single batch, I would trace what the parts have in common. In either case it pays to keep the first reading even when the second test passes.

{{ include_html("snippets/analisis-de-empresas/apac/advantest/origen.html", anim_shell="on") }}

## The cost of stopping a line

Suppose each repeat test takes 30 seconds. Eight extra tests add up to four minutes of machine time if they run sequentially. A six-minute stop to investigate a false alarm would cost more time than that excess on one batch. If the same issue persisted across five batches, the cost would rise to twenty minutes.

{{ include_html("snippets/analisis-de-empresas/apac/advantest/tiempo.html", anim_shell="on") }}

To assess ACS, I would ask for a time-stamped log of alerts and interventions. I would compare machine minutes per thousand good parts for the same product mix and check how many defects escaped inspection. The [ACS description](https://www.advantest.com/en/products/software-solutions/acs/ad/) explains what the system can detect. The open question is whether the crew gets there soon enough to save tests while still catching defective chips.
