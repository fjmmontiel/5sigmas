---
title: "AI in semiconductors, from wafers to inference costs"
seo_title: "AI in semiconductors at ASML, Applied Materials and Broadcom"
description: "Compare wafer inspection, equipment diagnostics and AI accelerators from Broadcom and NVIDIA. Calculate the cost of each usable response."
keywords: "AI in semiconductors, ASML, Applied Materials, Broadcom, NVIDIA"
date: 2026-12-24
date_modified: 2026-12-30
---

# AI in semiconductors, from wafers to inference costs

Chipmakers use models to improve production and sell systems that run models. A fab cares about usable dies per wafer. A data centre cares about how many acceptable answers arrive on time.

{{ include_html("snippets/temas/decisiones/ia-en-semiconductores.html") }}

## What each company uses AI to decide

### ASML

YieldStar metrology captures signals from the wafer. Machine learning can relate signals to structural properties. Before releasing a batch, check the estimate against a reference measurement.

[Report on ASML](/en/analisis-de-empresas/europa/asml/) · [Video on ASML](/en/videos/analisis-de-empresas/europa/asml-video/)

### Applied Materials

AIx diagnostics focus on equipment behaviour. Finding the cause earlier can reduce the tests required to return a machine to service.

[Report on Applied Materials](/en/analisis-de-empresas/sp500/applied-materials/) · [Video on Applied Materials](/en/videos/analisis-de-empresas/sp500/applied-materials-video/)

### Broadcom

Custom accelerators raise two questions. How much of the workload fits the design, and how often can the operator keep the system busy?

[Report on Broadcom](/en/analisis-de-empresas/sp500/broadcom/) · [Video on Broadcom](/en/videos/analisis-de-empresas/sp500/broadcom-video/)

### NVIDIA

The system combines compute, networking and software. A performance test needs to include the traffic between devices that the model requires.

[Report on NVIDIA](/en/analisis-de-empresas/sp500/nvidia/) · [Video on NVIDIA](/en/videos/analisis-de-empresas/sp500/nvidia-video/)

## What changes when only valid answers count?

{{ include_html("snippets/temas/decisiones/ia-en-semiconductores-sim.html") }}

To estimate the [data center footprint](/en/series/datacenters-espacio/04-huella-real-datacenter/), measure energy use across the whole system. When comparing two accelerators, use the same number of accepted responses and include cooling in both measurements.

In a hypothetical test, a system costs €12 an hour and produces 1,200 answers. Each costs one cent. If only 800 meet both the latency limit and the quality test, the cost per usable answer rises to 1.5 cents.

Repeat the test with the same inputs during quiet hours. Fixed costs weigh more heavily when there are fewer users and may change which configuration makes sense to buy.

## Primary sources

- [ASML · YieldStar](https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1390)
- [ASML · computational lithography](https://www.asml.com/en/products/computational-lithography)
- [NVIDIA](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm)
- [Applied Materials](https://investors.appliedmaterials.com/news-releases/news-release-details/applied-materials-expands-singapore-manufacturing-support-ai)
- [OpenAI · Broadcom](https://openai.com/index/jalapeno-first-results/)

## Related reading

- [Broadcom vs NVIDIA](/en/temas/broadcom-vs-nvidia/)
- [AI in manufacturing](/en/temas/ia-en-fabricacion/)
