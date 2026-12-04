---
title: "NVIDIA · Selling capacity the customer can put to work"
seo_title: "NVIDIA · Selling capacity the customer can put to work"
description: "What changes when NVIDIA systems are deployed, how they are measured and what remains to establish workload return."
lang: en
date: 2026-12-03
video_date: 2026-12-04
date_modified: 2026-12-03
hide:
  - navigation
---

# NVIDIA · Selling capacity the customer can put to work

**Research cutoff:** December 3, 2026.

**Our interpretation.** NVIDIA can expand its business when the customer buys
an entire system it can put to work. Beyond the accelerator, that system needs
networking, software, power and cooling. NVIDIA can take on some of the
integration work and sell more components per installation. The operator needs
to know whether that capacity completes jobs at the quality, reliability and
cost it requires. [NVIDIA FY2026 10-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm)

## What the earlier business made possible

**Documented fact.** NVIDIA started in graphics. Its corporate timeline dates
CUDA as a parallel computing platform to 2006. In 2016 it introduced DGX-1 as
an integrated server with accelerators, software and development tools. In
April 2020 it completed the Mellanox acquisition and made the networking
business its own unit. **Our interpretation.** These steps gave it reusable
work in programming, system design and communication between nodes. A customer
can keep some of its tools when it replaces a system, as the CoreWeave case
illustrates. [NVIDIA timeline](https://www.nvidia.com/en-us/about-nvidia/corporate-timeline/) ·
[DGX-1](https://nvidianews.nvidia.com/news/nvidia-launches-world-s-first-deep-learning-supercomputer) ·
[Letter on the Mellanox closing](https://blogs.nvidia.com/blog/building-the-new-NVIDIA-together/)

## Process 1 · Moving an inference workload to a new generation

**Company statements.** Cognition was already training and serving inference
for Devin on CoreWeave. Teams from both companies set up a Vera Rubin NVL72
cluster in early September 2026. CoreWeave describes using its existing
operating model and tools for the GB200 and GB300 fleets. Cognition engineers
benchmarked SWE-2 inference against a GB200 NVL72 cluster. Cognition reported
**up to 4.8 times** the aggregate token throughput on that workload. CoreWeave
announced availability and production use by that customer on September 30.
The test measured token throughput for a defined workload and baseline. A
budget comparison needs price, utilization, latency under load and coding
tasks accepted by users. [CoreWeave release with the result attributed to Cognition](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Delivers-NVIDIA-Vera-Rubin-NVL72-Performance-at-Production-Scale-Starting-With-Cognition/default.aspx)

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/comparacion.html", anim_shell="on") }}

## Process 2 · Giving industrial teams access to shared capacity

**Company statement.** In March 2026 Roche reported adding 2,176 Blackwell
GPUs at its own sites in the US and Europe and more than 3,500 GPUs including
cloud capacity. Among the described uses, manufacturing engineers can test
designs and process changes with virtual replicas of production lines using
Omniverse libraries. The observed change is an increase in shared capacity
under a hybrid setup. Roche's announcement leaves open which lines already used
simulation, how teams share GPUs and how a change is approved on the factory
floor. A comparison with the previous process needs completed and validated
simulations, engineering hours, queue time and cost per useful model across
the same production lines. [Roche announcement on infrastructure and applications](https://www.roche.com/media/releases/med-cor-2026-03-16)

## Who bears the cost and risk

**Documented fact.** In the quarter ended October 25, 2026, NVIDIA recorded
$115.844 billion in revenue. It reported $107.6 billion for its Data Center
platform, about 92.9% of the total using the published rounded figure. Research
and development expense was $7.454 billion and cash purchases related to
property, equipment and intangible assets were $4.422 billion. These are
NVIDIA's consolidated figures. Customers' utilization and costs are measured at
the installation, with their own financing, energy prices and operating hours.
**Company statement.** In November NVIDIA reported the start of Vera Rubin NVL72
shipments and cited racks running at several partners. An installation's
timeline also depends on the operator and its suppliers. [NVIDIA Q3 FY2027 results](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27pr.htm) ·
[NVIDIA supplemental financial information](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/supplementalfinancialinfor.htm)

**Alternative interpretation.** Higher revenue can come from a purchase wave
and more components per installation. To distinguish these drivers from
repeatable economic gains, look for renewal after customers have measured their
workloads. In December AMD and HPE announced that HPE was shipping Helios,
another route to rack-scale integration. A valid comparison requires the same
workload, quality and service level. NVIDIA excluded Data Center compute
revenue from China from its outlook for the following quarter, an explicit
geographic boundary for the forecast. [AMD and HPE, December 2 announcement](https://newsroom.amd.com/news/amd-hpe-accelerate-ai-deployment-enterprise-modernization/) ·
[NVIDIA Q4 FY2027 outlook](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27pr.htm)

**Our scenario through 2028.** The case strengthens if operators in different
industries report renewals after lowering their cost per accepted job while
meeting comparable quality and latency goals and sustaining utilization. It
weakens if power shortages lead to long queues, capacity remains idle, or
customers migrate to other platforms that match the service for less. The
observable milestone is a comparable operating result followed by a purchase
or renewal, with workload and pricing disclosed.

[Explore all company analyses](../index.md)
