---
title: Arm · How a CPU that trails in MySQL pulls ahead across a rack
seo_title: Arm and AI · Performance per chip and per server rack
description: What the Arm AGI CPU test against AMD EPYC 9755 measures, how memory affects the comparison and how much a customer must save to recover migration costs.
lang: en
date: '2026-12-22'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-22'
video_takeaways:
- Royalties contributed $2.613 billion in fiscal 2026.
- The rack comparison depends on rated server power.
- Buyers need to know the cost of each task completed correctly and on time.
---

# Arm · How a CPU that trails in MySQL pulls ahead across a rack

{{ include_html("snippets/analisis-de-empresas/europa/arm/laboratorio.html", anim_shell="on") }}

**Research cutoff · 22 December 2026**

For every hundred MySQL transactions completed by an AMD EPYC 9755 processor, Arm’s chip completed 88 in the test published by Signal65. Moving from one processor to a rack of servers reversed the result. Arm’s model puts its system at 143 transactions for every hundred on the competing platform. Between those two numbers lies an engineering decision that matters to Arm’s earnings. How many machines can a customer plug in before the rack runs out of power? [Signal65, workload results and power model, tables 2 and 3](https://signal65.com/wp-content/uploads/2026/10/Signal65-Lab-Insight_Scaling-Agentic-AI-with-Arm-AGI-CPU.pdf#page=10).

**Our interpretation.** Arm’s first data centre CPU designed for sale as a product puts the company in competition for that space. Its strongest commercial case is a customer with a large backlog of work and a power limit that rules out installing more equipment. A service that spends much of its day waiting for third parties could incur the full cost of moving its software yet have little use for the extra capacity.

{{ include_html("snippets/analisis-de-empresas/europa/arm/mysql.html", anim_shell="on") }}

## What Arm sells when customers design their own chips

A manufacturer looking to incorporate a processor into a product can acquire rights to Arm technology. The design goes into a project that still has to pass tests, reach manufacturing and find buyers. Arm can earn licence revenue and later collect royalties as customers ship chips incorporating its technology. The interval matters. Losing a design still in development has a different financial impact from losing one already used in millions of devices. [Arm, results for the year to March](https://newsroom.arm.com/news/arm-q4-fye26-results) and [second quarter fiscal 2027 shareholder letter](https://investors.arm.com/static-files/0b5baa2e-fc47-4d05-b724-e49de7bd4356#page=2).

Arm reported $4.920 billion in revenue for the twelve months ended 31 March 2026. Royalties contributed $2.613 billion and licensing and other revenue contributed $2.307 billion. A year earlier the two streams had totalled $4.007 billion. They split the $913 million increase almost equally. Royalties grew by $445 million and the other line by $468 million. The royalty share of total revenue edged down from 54.1% to 53.1% even as royalties grew in dollar terms. [Arm’s revenue breakdown filed with the SEC, note 4](https://www.sec.gov/Archives/edgar/data/1973239/000197323926000097/R13.htm).

{{ include_html("snippets/analisis-de-empresas/europa/arm/ingresos.html", anim_shell="on") }}

### Where the extra $913 million came from

The same accounting note lets us look at growth from the other side of the contract. External customer revenue went from $3.184 billion to $3.421 billion. Related party revenue rose from $823 million to $1.499 billion. Of every hundred dollars of revenue growth, about 74 came from related parties. That is $676 million divided by $913 million. The classification describes the relationship between the contracting parties. It says little about the application running on the final device.

{{ include_html("snippets/analisis-de-empresas/europa/arm/capital-publicado.html", anim_shell="on") }}

Licensing and other revenue illustrates why that distinction matters. Within this line, external customer revenue fell by $123 million, from $1.421 billion to $1.298 billion. Related party revenue rose by $591 million, from $418 million to $1.009 billion. An analyst looking only at aggregate growth would have reached the wrong conclusion about the direction of licensing sales to external customers. Royalties grew in both groups. [Note 4, external customers and related parties](https://www.sec.gov/Archives/edgar/data/1973239/000197323926000097/R13.htm).

That distinction also shapes how to track the processor launch. An equipment maker buying a design takes on the job of integrating it into its own silicon. One buying Arm’s CPU receives a component that has to fit a board, a memory configuration and a cooling budget. Some of the work changes hands. Judging the profitability of that transfer will require knowing what it costs to deliver and support each unit alongside its selling price.

## Meta and the work between two model responses

On 24 March 2026, a week before the financial year closed, Arm introduced its AGI CPU with Meta as lead development partner. Arm’s offering already ranged from intellectual property to integrated compute subsystems. With the new product Arm is moving into the supply of its own processor designs as finished data centre chips. The announcement identifies the designer and its development partner. Physical wafer fabrication occupies a separate stage in the [chip supply chain](../../series/ai-accelerator-supply-chain/04-diseno-ip-mascaras.md). [Arm’s announcement with Meta](https://newsroom.arm.com/news/arm-agi-cpu-launch).

Consider a developer asking an agent to find the change that broke a software test. The model suggests where to look. A process opens a copy of the repository, finds the files, prepares an isolated environment and runs the test. The result goes back to the model, which suggests a fix. The application has to apply the patch, run the test again and keep enough information to explain the change. Every round adds work outside the model.

During one cycle the accelerator might finish generating text before an environment is available to test it. A second agent might be waiting for a remote service to send a file. A third already has the file and is compiling it. Adding CPU capacity affects each differently. The first needs capacity to start an environment, the second depends on the remote response and the third uses the processor while compiling. That is a reason to measure the queues separately even when all three jobs sit behind the same button in the product. [Arm on the components of agent workloads](https://newsroom.arm.com/news/arm-agi-cpu-agentic-benchmarks).

{{ include_html("snippets/analisis-de-empresas/europa/arm/esperas.html", anim_shell="on") }}

### What four seconds are worth

In a hypothetical example, a sequential job takes twenty seconds. Eight go to CPU execution and twelve to other stages. Halving CPU time brings the total to sixteen seconds. The user saves four seconds and the service can complete 25% more jobs per unit of time if each waits for the previous one to finish. Run the same calculation with only two seconds of CPU work and the saving falls to one second out of twenty.

In production, tasks often overlap. While one waits, another can use the same processor. The number I would ask operations for is the interval between a task becoming ready to run and the moment it actually gets CPU time. If that queue grows at peak demand, additional capacity may cut delays even for agents needing just milliseconds of processing. If the queue stays empty, I would start looking elsewhere.

## Who gets to use spare server time

Meta’s advertising team explains how it [uses spare inference capacity](https://engineering.fb.com/2026/10/12/ml-applications/turning-opportunistic-ai-inference-capacity-into-better-ads-recommendations/) to improve recommendations. Its experience illustrates why a buyer should ask what job would run if the main service finished earlier. The engineering article describes an application of opportunistic capacity. How much of that work an AGI CPU could handle in a particular deployment remains an open question.

<figure>
  <img src="/assets/images/arm/contexto.jpg" width="1280" height="853" loading="lazy" decoding="async" alt="Rows of server racks in a data centre">
  <figcaption>Server racks in a data centre. A per-server saving in a processor comparison depends on whether the remaining work fits on another machine or requires keeping the entire rack powered up.<br><small><a href="https://commons.wikimedia.org/wiki/File:Datacenter_Server_Racks_(22370909788).jpg">Carl Lender</a> · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a></small></figcaption>
</figure>

Imagine a service that prepares a search index for a hundred stores every night. Stores open at eight. The existing machine finishes at seven and the candidate finishes at five. If prices change once a day, customers arriving at eight will see the same catalogue. Those two extra hours only acquire commercial value if the operator can serve more stores, include a fresh price update or retire machines it would otherwise need to keep.

Now suppose the supplier sends another price list at half past six. Rebuilding the index takes an hour. There is a testable advantage. The team can measure how many customers see the correct price from opening time and how many orders require corrections. To attribute the effect to the processor, it would need to replay the update on the old machine. That machine might be able to apply just the changes in minutes.

The [product brief](https://www.arm.com/static/az/pdf/product-brief/arm-agi-cpu-product-brief.pdf#page=1) and the [announcement filed with the SEC](https://investors.arm.com/node/7946/html) describe a configuration with up to 136 cores. If twenty independent jobs arrive and each can use only one core, the queue empties before the remaining cores receive work. A buyer should ask for the service’s concurrency history alongside the chip specifications. A daily average could hide the very hour when updates coincide.

## How Arm arrived at 1.99 times the performance

Arm ran the tests at its facilities. Signal65 observed remotely, reviewed the logs and reconstructed the calculations. Arm commissioned the study. The review makes it possible to trace the path from machine output to the published figures. The step up to a full rack relied on a rated power model. The report separates these two types of evidence in its [verification appendix and limitations](https://signal65.com/wp-content/uploads/2026/10/Signal65-Lab-Insight_Scaling-Agentic-AI-with-Arm-AGI-CPU.pdf#page=10).

The calculation starts with a 24 kW rack and reserves about 8% for networking and power distribution. Each server has two processors. The model allocates 1,700 W to a complete AMD machine and 1,050 W to the Arm version used for MySQL. The figures include memory, input and output, chassis and cooling. A budget of just over 22 kW allows thirteen of the first servers or twenty-one of the second. The two processors per machine cancel out when calculating the ratio. That leaves 21 divided by 13.

Multiplying 0.88 by that ratio gives about 1.42. The lab reports 1.43 from its underlying data. Keeping the small difference visible distinguishes the precision available to a reader using rounded numbers from the precision of the published result. Overcoming a 12% disadvantage per chip takes just over 13.6% more processors. Against thirteen reference servers, fourteen fall short and fifteen clear the threshold.

{{ include_html("snippets/analisis-de-empresas/europa/arm/pruebas.html", anim_shell="on") }}

### An average of seven very different jobs

Two tests put Arm below one per chip. They are MySQL at 0.88 and Milvus vector search at 0.95. At the other end is fastText, training word representations on a CPU. It reaches 1.97 per chip and 3.19 per rack. For the operator of a document search service, the upper end of the chart may carry little weight in the workload that has to pay for the investment. [Signal65, workload descriptions and results](https://signal65.com/wp-content/uploads/2026/10/Signal65-Lab-Insight_Scaling-Agentic-AI-with-Arm-AGI-CPU.pdf#page=4).

Six ratios measure work completed over time. For Terminal-Bench the lab divides AMD’s elapsed time by Arm’s so that a value above one still indicates an advantage for Arm. The test uses 72 types of task with 128 copies running concurrently. The SWE-bench replay covers 259 tasks. Both tests used Arm’s 128-core variant. The other five used the 136-core variant. The report attributes the difference to system availability during testing.

This matters when interpreting 1.99. The arithmetic mean gives fastText training the same weight as database work. Removing fastText alone to test how sensitive the average is leaves six published ratios totalling 10.73. Dividing by six gives 1.79. This exercise illustrates how much the headline can move with the choice of tests. A buyer with service logs can do better by replaying calls in the proportions that actually occur.

In the vLLM test, the lab bypassed model computation to isolate CPU work handling requests. The resulting 1.88 per rack answers a question about that supporting work. Measuring how long the model takes to return its first token requires restoring the computation and timing the entire request. The AMD configuration also changes for this test, with simultaneous multithreading disabled. The report explains that choice in the note to the workload table.

## The power budget hidden in memory

The model allocates four gigabytes per hardware thread. With two threads per core on the AMD system, the reference machine gets roughly two terabytes of memory against one on Arm. The model assigns 336 W to memory on the first platform and 192 W on the second. The operator of a service that holds a complete index on each node should first ask how large that index is. Data size may determine each server’s minimum capacity.

The lab provides an alternative calculation. Sizing memory per physical core cuts the 136-core variant’s density factor from 1.62 to about 1.41. The seven-workload average drops from 1.99 to 1.81. Changing a sizing rule changes how much equipment fits in the same room. [Signal65, table 3 and memory sensitivity](https://signal65.com/wp-content/uploads/2026/10/Signal65-Lab-Insight_Scaling-Agentic-AI-with-Arm-AGI-CPU.pdf#page=11).

{{ include_html("snippets/analisis-de-empresas/europa/arm/memoria.html", anim_shell="on") }}

An index that fits in memory on a single machine might need several when capacity per server falls. Each query would then have to reach several nodes, wait for their responses and combine them. The slowest node could dictate response time. This is a hypothesis to test with site data. I would load the same index on both platforms, verify that searches return equivalent results and record free memory at normal concurrency.

## How many useful answers a kilowatt-hour buys

Rack throughput depends on what physically fits in the room. The Open Compute Project catalogue provides two Open Rack V3 implementations to compare, one from [Rittal](https://www.opencompute.org/marketplace/facilities-physical-infrastructure/rittal-open-rack-v3-orv3/) and one from [Eaton](https://www.opencompute.org/marketplace/facilities-physical-infrastructure/eaton-open-rack-v3-orv3/). Before putting the estimate into a budget, I would ask the operator to draw where the servers, networking equipment and power distribution would go. If available power runs out halfway up the rack, the remaining slots drop out of the calculation.

Rated power helps size the installation. To estimate the electricity bill I would request measured consumption during execution, idle periods and the time spare equipment remains powered on. The [SPECpower methodology](https://www.spec.org/power/docs/SPEC-Power_and_Performance_Methodology.pdf#page=7) offers a reference for thinking about different load levels. The Signal65 exercise has its own methodology and its figures should be interpreted within that framework.

For inference, [MLCommons](https://mlcommons.org/benchmarks/inference-datacenter/) publishes data centre benchmarks and identifies [criteria for each model](https://docs.mlcommons.org/inference/benchmarks/). One practical lesson is to specify the accuracy a buyer requires and the latest acceptable response time in advance. I would then retain all energy spent on failed requests in the consumption total and exclude their answers from useful output.

In this illustrative exercise, two systems each consume ten kilowatt-hours during the test. The first delivers 900 useful answers. The second completes 1,200, though some arrive late. With 300 late responses both deliver 90 useful results per kilowatt-hour. These figures illustrate the break-even point and come from neither Arm nor AMD measurements.

{{ include_html("snippets/analisis-de-empresas/europa/arm/decision.html", anim_shell="on") }}

One final check is to repeat the test with a server out of service. If redistributing requests introduces delays, I would record the cost of keeping a spare machine in each configuration. The buyer pays for that capacity throughout the contract even when it runs for only a few hours. In a small installation, adding a single spare server could change the winning bid.

## Orders, deliveries and the cost of switching

In its letter for the quarter ended 30 September 2026, Arm reported orders from several customers extending through 2027. It expected the first commercial deliveries in the fourth quarter of fiscal 2027 and described Oracle Cloud Infrastructure’s plans to offer instances in 2027. It also reiterated an expectation of up to $2 billion in CPU revenue across fiscal 2027 and 2028. These milestones have different meanings. An order helps plan capacity, delivery lets a customer start measuring use, and reported sales will emerge in the results for those periods. [Arm shareholder letter, pages 2 and 3](https://investors.arm.com/static-files/0b5baa2e-fc47-4d05-b724-e49de7bd4356#page=2).

For a company considering a move, the first expense can arise well before a server arrives. The team has to check whether the runtime, native libraries, container images and diagnostic tools are available on the new architecture. Even once the service works, maintaining two versions through the transition takes engineering time. The Signal65 study leaves out cloud instance prices and accelerator utilisation. Both may decide the purchase. [Signal65, study limitations](https://signal65.com/wp-content/uploads/2026/10/Signal65-Lab-Insight_Scaling-Agentic-AI-with-Arm-AGI-CPU.pdf#page=12).

### When it pays to support two versions

Suppose adapting and testing the service costs €120,000. Each month the deployment would avoid €15,000 of infrastructure expense while adding €5,000 to operations. At net savings of €10,000 a month, payback takes twelve months. If only half the infrastructure can be retired because another product still uses it, gross savings fall to €7,500. With the extra operating expense unchanged, recovering the same outlay takes 48 months. These are illustrative assumptions. Arm has supplied none of these prices.

{{ include_html("snippets/analisis-de-empresas/europa/arm/retorno.html", anim_shell="on") }}

The purchasing team can check this calculation with a specific question. Which bill disappears next month if the migration goes ahead? If a data centre contract keeps the company paying for the same space until renewal, the immediate benefit may be the ability to meet growing demand within the current agreement. I would ask for the price and date of the expansion it avoids. Also counting savings from cancelling that same space would count the benefit twice.

## A faster CPU does not remove migration work

Signal65 models 1.99 times more rack performance for Arm AGI CPU than AMD EPYC 9755 across seven workloads, with density calculated under a power limit. The [October 2026 study](https://signal65.com/wp-content/uploads/2026/10/Signal65-Lab-Insight_Scaling-Agentic-AI-with-Arm-AGI-CPU.pdf#page=10) says it was conducted “in partnership with Arm” and commissioned by Arm. The figure is modeled, not an independent test of a buyer’s service. Before deciding, a team needs to know how much software and operations work it takes to move each workload to the new architecture.

{{ include_html("snippets/analisis-de-empresas/europa/arm/umbral-operativo.html", anim_shell="on") }}

A purchase decision starts with a workload the service actually runs, not an average across seven tests. Engineering reviews dependencies, libraries, extensions and observability tools. It then adapts a container or compiles code and runs functional and performance tests. Operations validates deployment, monitoring, recovery and support. If a critical library is unavailable or the vendor does not cover a component, migration may be blocked even if the processor shows a lab advantage.

The chart is hypothetical and measures engineering hours per workload migrated and validated. Software compatibility changes; the Signal65 study’s performance does not. A workload with native dependencies may pass with basic compile and testing. A service with a specialized extension requires extra changes and validation. An unsupported dependency requires a replacement, retesting and a decision whether to postpone migration. These are not Arm-published hours or an estimate for a particular buyer.

A comparative test should run the buyer’s own workloads with the same service quality, data, concurrency and power limits. It should retain measured energy, useful throughput, errors, utilization, system price, licenses and porting hours. The rack report does not replace these measures: it models density under assumptions and a limited workload set. Migration cost also includes temporary operation across two architectures and preparation for the operations team.

The go/no-go threshold should require critical software to pass correctness tests and useful capacity or savings to justify engineering and operating cost. If a dependency fails, the workload stays on the current system or the purchase plan changes. A reproducible buyer test showing useful work per total cost, actual energy and production compatibility could change the conclusion. Until then, 1.99 times is a modeled reference, not an economic guarantee.

## How much more work fits in the same rack?

Arm AGI CPU should be assessed against the work that keeps an agent busy between a request and its next response. The processor runs Python, coordinates tools, retrieves data and sustains runtime services while a GPU generates tokens. Arm identifies the product as a data-centre SoC with up to 136 Neoverse V3 cores, twelve DDR5 channels and a 300W TDP. That combination targets servers with many concurrent tasks and memory pressure, although specifications alone do not show how many accepted jobs the system completes in practice ([the Hot Chips 2026 architecture overview](https://newsroom.arm.com/blog/hot-chips-2026-arm-cpu-agentic-ai)).

The published comparison uses the same scripts on Arm AGI CPU and AMD EPYC Turin, then models rack results from server measurements. Arm summarises Signal65-verified results as 1.99 times higher modelled rack performance than AMD EPYC 9755 across seven representative workloads. The work includes orchestration, tool use and planning, not only model computation. In a coding session, CPU and memory sustain isolated execution environments while an agent inspects, edits and tests code. The figure is not general application performance or a customer outcome, and rack extrapolation depends on density and electrical limits. Arm supplies the commercial interpretation of an industry-sponsored test ([agentic workload methodology and results](https://newsroom.arm.com/blog/key-takeaways-from-ocp-global-summit-2026)).

An operator must decide whether to replace x86 servers or reserve Arm for orchestration beside accelerators. Oracle Cloud Infrastructure announced it is joining the ecosystem and exploring uses of the processor for agentic workloads. That is exploration rather than confirmation of a commercial deployment, and it does not establish lower total cost after code ports, library validation and operation of two architectures. Arm also presents an enterprise stack with Red Hat for agents, cloud-native applications and services across on-premises data centres and cloud. That route reduces the risk of creating an isolated software distribution, but the announcement does not quantify migration cost or customer availability. A useful trial would hold memory, accelerators, workload and power constant, record sandbox creation, accepted tasks, errors, latency and power at the rack feed, then compare full cost with the existing x86 server. If agents wait on tools or human review, a CPU advantage does not become useful work ([Oracle explores agent workloads](https://newsroom.arm.com/news/arm-agi-cpu-oracle-cloud-infrastructure-agentic-ai), [Red Hat platform integration](https://newsroom.arm.com/blog/agentic-ai-infrastructure-arm-agi-cpu-red-hat)).

## The test I would run before buying

I would take a week of work spanning both quiet periods and the busiest hours. Model version, permissions, tools and acceptance criteria would stay fixed. For the programming task at the start, a run counts when it delivers the requested change, passes the tests and meets the deadline. A retry consumes resources and remains attached to the original request. A quick fix that somebody had to redo goes into the review cost.

I would first give the machines equal usable memory to measure how much work one server can finish. Then I would impose the room’s actual power limit and repeat the trial with the machines that fit. I would keep two separate measures. The first divides accepted tasks by kilowatt-hours recorded at the power feed. The second divides full monthly cost, including migration spread over the service’s expected life, by accepted tasks. The first helps explain a physical change. The second tells the buyer whether that change is worth paying for.

I would revise my favourable view of Arm in power-constrained facilities if, with the full index in memory and real agent workloads, extra capacity went unused while agents waited for tools or people reviewed answers. I would have more confidence if a buyer could retire hardware, maintain response time during peak hours and reduce the cost of delivering a valid fix. The gap between 88 and 143 transactions is where the investigation starts. The final evidence would come from the customer’s task logs and invoices.
