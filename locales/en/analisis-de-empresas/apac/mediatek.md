---
title: MediaTek · The chip still waiting for review
seo_title: MediaTek · The chip still waiting for review
description: MediaTek reported a 30% productivity gain on two-nanometre designs. Which parts of the work change when GPUs speed up simulation?
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- MediaTek published two figures for its two-nanometre designs.
- It reported up to six times the simulation performance on NVIDIA GPUs.
- The productivity gain it reported was 30%.
---

# MediaTek · The chip still waiting for review

**Research cut-off · 22 December 2026**

It is six in the evening. A designer launches a simulation before heading home. Yesterday it finished at midnight. Today it finishes at seven. If nobody reviews the output until nine the following morning, how much earlier does the next decision happen?

That imaginary scene helps explain two figures MediaTek published in February 2025. On its two-nanometre designs it reported up to six times the simulation performance and a 30% productivity gain. Much of the work of designing a circuit lies between those figures. [MediaTek’s 6 February announcement](https://www.mediatek.com/tek-talk-blogs/mediatek-adopts-ai-driven-cadence-solutions-2nm-designs).

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/turno.html", anim_shell="on") }}

## Why an engineering hour matters

The Taiwanese company designs chips for phones and other connected devices. One example is the Dimensity 9500, whose production ramp contributed to sequential revenue growth in the fourth quarter of 2025. Full-year revenue reached NT&#36;595.966 billion, up 12.3% on 2024. [Consolidated results](https://www.mediatek.com/hubfs/MediaTek%20Assets/Pdfs/Quarterly%20Earnings%20Release/2025/Quarterly%20Earnings%20Release-2025Q4/Press%20Release.pdf#page=1).

Research and development expenses reached NT&#36;148.306 billion. That represented 24.9% of sales, the same rounded share as a year earlier. Operating profit rose from NT&#36;102.412 billion to NT&#36;103.470 billion. At that scale, gaining design capacity can matter even if engineering payroll stays flat. [Annual comparison, page 6](https://www.mediatek.com/hubfs/MediaTek%20Assets/Pdfs/Quarterly%20Earnings%20Release/2025/Quarterly%20Earnings%20Release-2025Q4/Press%20Release.pdf#page=6).

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/cuentas.html", anim_shell="on") }}

## What actually ran faster

An analogue circuit can behave differently as temperature or supply voltage changes. Before the chip reaches the foundry, engineers simulate combinations of conditions to see whether it still behaves as expected. If a version fails, they adjust the design and test again. A result returned in time can allow a second attempt on the same shift.

MediaTek says its analogue design and layout teams adopted Cadence Virtuoso Studio and the Spectre X simulator. They combined AI-assisted automation, a customised workflow and simulation on NVIDIA H100 GPUs. Ching San Wu, corporate vice president at MediaTek, highlighted tight turnaround times and the need for accuracy. [Deployment account](https://www.mediatek.com/tek-talk-blogs/mediatek-adopts-ai-driven-cadence-solutions-2nm-designs).

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/medidas.html", anim_shell="on") }}

The sixfold maximum refers to simulation performance on that hardware. The 30% productivity figure covers the combined adoption. Isolating each contribution would require repeating the same design with and without automation on fixed hardware, then changing the hardware alone.

There are two ways to finish a test batch earlier. [The Spectre X product sheet](https://www.cadence.com/en_US/home/tools/custom-ic-analog-rf-design/circuit-simulation/spectre-x-simulator.html) focuses on simulating large circuits to the required accuracy. Another vendor, [Synopsys, describes identifying redundant tests](https://www.synopsys.com/ai/ai-powered-eda/vso-ai.html) in digital verification. The first approach changes the resources or time needed to run a test. The second changes which tests run. These are distinct design stages. The Synopsys example raises a coverage question without implying MediaTek uses that product.

I would budget separately for rerunning a simulation and expanding the conditions explored. If a run falls from six hours to one and an engineer spends the window testing six combinations of temperature and voltage, the launch date may stay put. Value could emerge if an extra combination surfaces a case that requires a design change while there is still time. I would request the history of those decisions alongside compute usage.

## The ten-hour calculation

Imagine ten consecutive hours of work. Three go to simulation and seven to preparing cases, reviewing results and correcting the circuit. Cutting simulation from three hours to half an hour brings the whole job down to seven and a half hours. Duration falls 25%. With identical jobs waiting and no idle time, hourly capacity would rise by a third.

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/horas.html", anim_shell="on") }}

The resemblance between that third and MediaTek’s reported 30% is a coincidence of the example. The announcement leaves open how much of the original schedule went to simulation and how completed work was counted.

## Review becomes the constraint

Suppose twelve results arrive in one shift and the team can review eight. Four remain pending. If acceleration increases deliveries to twenty with review capacity unchanged, twelve remain. A design lead might prefer to use the extra capacity to test extreme conditions previously left out.

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/cola.html", anim_shell="on") }}

The next metric I would ask for is elapsed time from a design change to an engineer accepting or rejecting it at the same test coverage. How many more decisions fit before the foundry deadline?

## When simulation finishes while the reviewer sleeps

At [SK hynix](https://news.skhynix.com/en/sk-hynix-vp-seungyong-doh-awarded-bronze-tower-order-of-industrial-service-merit/) material movement must line up with receiving tools. At MediaTek a result travels from simulation to an engineer. If both runs finish overnight and review starts at nine, the faster version can free GPU capacity without bringing forward a decision.

## The cost of launching another check

A faster simulation opens more combinations. I would compare one project holding coverage constant with another spending all available time on edge cases. The former can cancel rented capacity. The latter buys information on defects otherwise reaching later review.

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/contraste-economico.html", anim_shell="on") }}

At 260 blocks the surplus is $36,000. Reinvesting a hundred in coverage leaves direct savings $24,000 short of paying for the environment. The project report would need to explain which additional defects those hundred blocks caught.

## The version design receives

I would log design version at launch and review. A valid result for the previous revision can become obsolete before anyone reads it. Verification leads would distinguish timely cancellations, useful results and reruns caused by changed dependencies.

## The delivery that sets the schedule

For the next design I would reserve a week with the same test suite and guaranteed reviewer access. If that reveals a schedule gain missing before, I would compare reorganising shifts with hiring more compute.
