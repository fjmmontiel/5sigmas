---
title: "Broadcom vs NVIDIA: AI accelerators and cost per task"
seo_title: "Broadcom vs NVIDIA: AI accelerators and cost per task"
description: "Compare Broadcom Jalapeño and NVIDIA Vera Rubin across networking, inference, efficiency and infrastructure cost."
keywords: "Broadcom, NVIDIA, Jalapeño, Vera Rubin, GPU, AI accelerators, inference, semiconductors"
date: 2026-12-24
date_modified: 2026-12-24
---

# Broadcom vs NVIDIA: AI accelerators and cost per task

Inference economics depends on the complete system that serves a request. Broadcom addresses parts of that system through accelerators co-designed with customers and networking, alongside infrastructure software. NVIDIA sells integrated accelerated computing, interconnect and software platforms for developing and running models. For a buyer, the question is which platform completes workloads with acceptable quality, latency and cost.

## What is actually being compared

| Axis | Broadcom | NVIDIA |
| --- | --- | --- |
| Compute | Jalapeño, developed with OpenAI for inference | Systems including Rubin GPUs and Vera CPUs |
| Networking | Ethernet, including Tomahawk 6 | NVLink and additional networking |
| Operations | VMware Cloud Foundation and VMware AI Factory | GPU software platforms |
| Purchase risk | Dependence on intended workloads and rollout | Utilization, sizing and commissioning |

OpenAI and Broadcom introduced Jalapeño in June 2026. In August, OpenAI published 85,448 versus 44,960 mixed tokens per second per kW for Jalapeño and GB200 on GPT-OSS 120B, at a maximum-throughput point with nominal 8,000 and 1,000 token input and output lengths. Normalization uses chip power ratings. The roughly 1.9 ratio measures neither total facility consumption nor latency at equivalent service levels. [OpenAI configuration and results](https://openai.com/index/jalapeno-first-results/).

CoreWeave announced a Vera Rubin NVL72 cluster for Cognition in September 2026. On SWE-2 inference workloads, Cognition reported up to 4.8 times aggregate token throughput relative to GB200 NVL72. Workloads, configurations and metrics differ; these ratios cannot directly rank Jalapeño and Rubin. [CoreWeave and Cognition](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Delivers-NVIDIA-Vera-Rubin-NVL72-Performance-at-Production-Scale-Starting-With-Cognition/default.aspx).

## From power efficiency to task cost

A specialized platform may optimize for an anticipated family of workloads. A platform supporting different models may spread its costs across services if they can be scheduled with isolation and latency requirements intact. Demand profiles and software preparation costs matter in both cases.

Imagine two hypothetical installations with all-in monthly costs of €120,000 and €180,000. The first completes 900,000 tasks on time, with 90% meeting the quality requirement. The second completes 1.6 million, with 95% accepted. Costs per accepted task are roughly €0.148 and €0.118. If effective volume falls to one million on the second system at the same quality, its cost rises to €0.189. Utilization can reverse the procurement decision.

## Revenue and commitments

In FY2026 Broadcom reported $106.531 billion in revenue, with $74.897 billion from semiconductors and $31.634 billion from software. NVIDIA's FY2026 ended January 25, 2026 with $215.938 billion of revenue, of which $193.737 billion came from Data Center. Their fiscal years and reporting categories differ. These figures do not identify revenue from Jalapeño, Rubin or a specific workload. [Broadcom FY2026 results](https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-fourth-quarter-and-fiscal-year-2026) · [NVIDIA FY26 10-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm).

Capital investment and capacity agreements require tracking delivery, acceptance, commissioning and subsequent usage. Realized revenues, contractual commitments, financing and guarantees carry different financial meanings.

## A procurement test that can fail

- Run the same workload and model, with representative sequence lengths and concurrency.
- Measure queuing and generation latency, quality, retries and abandoned requests.
- Record facility-wide power, availability, utilization, maintenance and licensing.
- Assess migration, operations and adaptation if the model or demand changes.

Our interpretation is that the useful comparison is cost per accepted task under a specific buyer's service objective. Public benchmarks guide the conditions worth testing. Economic advantage depends on their performance in production.

## Related analyses and videos

- [Broadcom — company analysis](/en/analisis-de-empresas/sp500/broadcom/) · [Watch video](/en/videos/analisis-de-empresas/sp500/broadcom-video/)
- [NVIDIA — company analysis](/en/analisis-de-empresas/sp500/nvidia/) · [Watch video](/en/videos/analisis-de-empresas/sp500/nvidia-video/)
- [Related sector analysis](/en/temas/ia-en-semiconductores/)
