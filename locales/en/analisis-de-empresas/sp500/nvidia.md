---
title: "NVIDIA · Selling capacity the customer can put to work"
seo_title: "NVIDIA · Selling capacity the customer can put to work"
description: "What changes when NVIDIA systems are deployed, how they are measured and what remains to establish workload return."
lang: en
date: 2026-12-03
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
  - navigation
video_takeaways:
  - "A workload relies on both accelerators and networking."
  - "Cognition reported up to 4.8 times the aggregate token throughput of its baseline."
  - "Cost per accepted task also accounts for queues and failures."
---

# NVIDIA · Selling capacity the customer can put to work

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/laboratorio.html", anim_shell="on") }}

**Research cutoff:** December 21, 2026.

**Our interpretation.** NVIDIA can sell a larger share of an installation by integrating compute and networking. Customer value depends on cost per accepted job under comparable service conditions.

## What the customer buys

An installation turns components into available capacity. The buyer needs to know when it can start running a workload, how reliably it will operate and what the work will cost. An accelerator order cannot answer those questions. Between the order and the first accepted task, the buyer needs space, electricity, cooling, networking, storage and compatible software. Each dependency has an owner and a schedule that can constrain the whole installation.

<figure>
  <img src="/assets/images/nvidia/nvidia.jpg" width="1440" height="1081" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Four NVIDIA H100 GPUs in a TSUBAME 4.0 computing node">
  <figcaption>NVIDIA H100 GPUs in a TSUBAME 4.0 node, photographed in 2026. The image illustrates installed computing capacity at a third-party facility.<br><small><a href="https://commons.wikimedia.org/wiki/File:TSUBAME4.0_P5160984.jpg">Fukumoto · Wikimedia Commons</a> · 2026-05-16 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

NVIDIA sells chips and systems for that environment. Its annual report describes a data center offering that combines accelerated computing and networking with software for developing and running applications. [NVIDIA · 10-K FY26](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm) NVIDIA’s Vera Rubin NVL72 reference architecture brings together 72 Rubin GPUs and 36 Vera CPUs, connected through NVLink 6 and additional networking. That configuration describes a reference system. The facilities operator must check the actual configuration and requirements before budgeting an installation. [NVIDIA · Vera Rubin NVL72 architecture](https://docs.nvidia.com/reference-architectures/vera-rubin-nvl72-ai-factory/system-hardware)

NVIDIA’s commercial decision is to take on more of the system integration and sell components that could previously have been purchased separately. For the customer, an integrated architecture can reduce the work of connecting components and tuning software. Changing suppliers may then require application changes and further staff training. The balance depends on the work avoided during installation and the cost of retaining an alternative.

An operator serving models faces variable demand. Buying for peak concurrency can leave capacity idle during the rest of the day. Buying for average demand can create queues at peaks. Renting capacity reduces the initial outlay but introduces usage prices, availability conditions and contractual commitments. The comparison needs the same amount of work and the same service level.

Direct buyers include system manufacturers, distributors and cloud providers. Some end users buy through those intermediaries. NVIDIA can therefore recognise revenue before an installation starts serving applications. An order received by a manufacturer is a different event from an application running at an enterprise.

The distinction matters when interpreting a quarter of strong growth. Revenue records NVIDIA’s sales under its accounting policies. Utilisation and cost per job belong to the operator. Rapid growth can reflect more systems, more components per installation, a different mix or purchases brought forward. To separate these possibilities, look at platform sales, shipments and evidence of use by identifiable customers.

The unit of purchase also changes the negotiation. A cloud provider may contract a block of capacity for several customers and offer different reservation periods. A company buying directly needs to forecast use after paying for the equipment. The decision requires separating installed, available and actually occupied capacity. An installation can be available and still be underused because applications are not ready for it.

To compare the options, a manager can record reserved capacity by period and completed work by type. Hours without work still generate costs under a fixed reservation. Hours occupied by tests also consume capacity, although their usefulness differs from that of a production task. Keeping them separate makes it possible to check whether a lower bill reflects greater efficiency or work that was postponed.

## From accelerator to system

The commercial history helps explain the starting point. NVIDIA introduced DGX-1 as a deep learning system in 2016. The 2020 acquisition of Mellanox brought in a networking business that connected high-performance servers. NVIDIA gradually combined processors, interconnects and software in larger offerings. That continuity makes it possible to ask what each element contributes to the customer’s work. [NVIDIA · timeline](https://www.nvidia.com/en-us/about-nvidia/corporate-timeline/)

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/avisos.html", anim_shell="on") }}

Inference takes a request and produces a response from a model. When several users work at once, the system allocates resources and schedules requests. Available memory limits the number of sessions and the amount of context it can hold. Networking matters when execution requires data to move between devices. Storage and application services can also constrain throughput. A faster GPU may spend some of its time waiting for another component.

A team migrating an application needs to check library compatibility, numerical precision, model availability and behaviour when errors occur. It then needs to observe latency and volume under representative loads. If the new generation produces answers faster but fails more often, the number of acceptable results can fall. Tests should include short and long requests, peaks and normal periods.

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/comparacion.html", anim_shell="on") }}

## CoreWeave and Cognition’s inference test

CoreWeave announced availability of Vera Rubin NVL72 and work with Cognition on September 30, 2026. The teams deployed a cluster for SWE-2 inference workloads. Cognition compared aggregate token throughput with a GB200 NVL72 baseline and reported up to 4.8 times the throughput. The release describes a comparison run by the customer on CoreWeave Cloud. It does not publish a complete price per task or a measured cost per accepted task. [CoreWeave · Cognition](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Delivers-NVIDIA-Vera-Rubin-NVL72-Performance-at-Production-Scale-Starting-With-Cognition/default.aspx)

Aggregate throughput measures how many tokens are processed together over an interval. Output throughput is a separate measure, and the release mentions 3.8 times for reinforcement learning workloads. The figures refer to different workloads and metrics. They cannot be added or treated as the same result. Neither establishes that every user receives a response 4.8 times faster.

For the operator, the next step would be to record how many coding tasks pass user review, how many require retries and how long they wait in a queue. The model, context length, concurrency and latency target would need to be fixed. If a provider changes one of those factors, the effect of new infrastructure should be separated from the effect of configuration.

The published comparison shows a concrete application of new infrastructure. It is useful evidence because it identifies the customer, baseline and workload. It remains a result reported by commercial participants. Independent evaluation would require reproducible conditions and sufficient cost data to build an economic comparison.

An inference comparison can vary with input and output length. Requests with extensive context occupy memory for longer. Concurrency increases aggregate throughput until another resource becomes a constraint. Total token volume and the speed of each session can therefore move differently. An average can hide sessions that miss their response target.

To reproduce the result, it would help to know the distribution of request sizes, the number of systems and the policy for grouping requests. Keeping precision and quality criteria constant also matters. CoreWeave’s release identifies the workload and baseline, but does not provide all these details or an operating budget. That limits the economic conclusions that can be drawn from the multiplier.

The [DGX Vera Rubin NVL72 hardware guide](https://docs.nvidia.com/dgx/dgxvr-user-guide/hardware.html) lets us work up from a single tray. Each of the 18 compute trays holds four Rubin GPUs and two Vera CPUs. Multiplying gives the rack’s 72 GPUs and 36 CPUs. If every GPU is available for an hour, the accounting ceiling is 72 GPU hours.

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/contraste.html", anim_shell="on") }}

The bars illustrate utilisation. A busy GPU could be generating a response the user will discard or running a second attempt. To turn utilisation into a purchasing decision, I would match each interval to requests accepted on time and their context lengths. If peak demand requires reserving the entire rack, the customer still bears the cost of idle hours.

## Two deployment decisions

Cognition serves inference for Devin, a tool that works on programming tasks. In that workflow, one response can generate a later action and the user waits for the overall job to finish. Aggregate server speed makes it possible to serve concurrent sessions. Individual experience also depends on sequential steps, external tools and review. If much of the time is spent outside the model, faster serving will have a smaller effect on total duration.

A capacity manager could reserve part of the cluster to compare similar workloads before expanding the service. They would record the latency distribution, completed sessions and accepted tasks. Cost would include contracted hours, operation and maintenance. A trial with enough idle capacity can perform well while leaving uncertainty about behaviour at a demand peak.

Roche announced an AI infrastructure expansion in March 2026 with 2,176 Blackwell GPUs on premises in the United States and Europe and more than 3,500 including cloud capacity. It describes a hybrid architecture for several teams. Industrial applications include simulation environments and virtual replicas of manufacturing processes. The announcement describes infrastructure and intended uses. It supplies no economic comparison by production line. [Roche · infrastructure](https://www.roche.com/media/releases/med-cor-2026-03-16)

At a plant, engineers may evaluate a design change with a virtual model before requesting a physical trial. The model needs line data and assumptions that represent its constraints. A simulation that finishes quickly may be unsuitable for a decision if inputs are incomplete. A useful outcome would be a reviewed model accepted for a defined decision. GPU hours consumed cannot measure that outcome on their own.

Shared infrastructure can increase utilisation if teams have demand peaks at different times. It also requires priorities and data separation according to permissions. A team facing a deadline can displace other jobs. If the scheduler favours short tasks, longer ones may wait too long. The allocation policy should make those waits and their costs visible to each project.

The alternative is to rent cloud capacity for variable work or keep dedicated infrastructure for a team with stable demand. Renting can make adjustment quicker. Dedicated capacity can give more control over scheduling and the data environment. Comparing them requires data transfer, operating staff and setup time alongside compute prices.

In both cases the workload owner makes the decision. A hardware provider can document architecture and an operator can measure availability. The process owner must define an acceptable result and tolerable errors. Without that definition, an increase in physical capacity can be mistaken for an increase in productivity.

In an industrial project, the cost of a failed simulation includes the time engineers spend reviewing data and assumptions. Reserving more compute may shorten the wait between versions, but it cannot by itself correct an incomplete model. The team can compare the number of useful versions accepted for a decision with total engineering time. It matters whether the decision was made sooner and whether the model could be reused.

A company with several plants may have different access rules for each data set. A shared platform needs clear permissions and costs allocated to each project. If capacity is accounted for only in GPU hours, a project with extensive data preparation can look inexpensive even though it consumes many hours of staff time. That difference can change which projects deserve priority.

## Accounts and commitments

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/escala.html", anim_shell="on") }}

NVIDIA’s fiscal year ended January 25, 2026, with revenue of $215,938 million. Data Center contributed $193,737 million, compared with $115,186 million in the prior year. Within Data Center, compute accounted for $162,361 million and networking for $31,376 million. These are end-market categories presented in the notes. The two components sum to Data Center revenue and should not be added again to group revenue. [NVIDIA · 10-K FY26](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm)

The quarter ended October 25, 2026, the third of fiscal 2027, recorded $115,844 million of revenue against $57,006 million a year earlier. Data Center reached $107,610 million against $51,215 million. GAAP gross margin was 74.8%, compared with 73.4% in the prior-year quarter. The company reported that production shipments of Rubin systems began during the quarter. Its fiscal calendar differs from the calendar year. [NVIDIA · Q3 FY27](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27pr.htm)

Gross margin reflects revenue less cost of revenue. It excludes operating expenses such as research and development. Quarterly R&D was $7,454 million. A greater share of integrated systems can change both revenue per installation and the cost of components sold. Margin should be read alongside product mix, provisions and manufacturing costs.

The company depends on external manufacturers and component suppliers. Its quarterly filing describes $390 billion of supply and capacity commitments and $8 billion of prepaid assets with certain suppliers. Commitments cover future periods and are not expenses recognised in the quarter. Nor do they represent secured customer revenue. If demand or installation schedules change, inventory or contracted capacity can create costs. [NVIDIA · 10-Q Q3 FY27](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm)

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/inversion.html", anim_shell="on") }}

NVIDIA also describes agreements with specialised cloud providers. Some service purchase commitments take effect when a provider secures financing and capacity is deployed and accepted. Infrastructure guarantees depend on construction conditions and the parties’ performance. Maximum exposure is different from a realised loss. Assessing the risk requires separating contractual amounts, outstanding conditions and actual payments. [NVIDIA · commitments](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm)

NVIDIA’s revenue and an installation’s performance answer different questions. A manufacturer can deliver a rack before the operator has enough power. When startup is delayed, the customer bears financing costs and may need temporary rented capacity. If the delay extends, further purchases can also be postponed. The filing identifies land, power, construction and capital availability as deployment constraints.

Customer concentration and export controls add risks to the outlook. The annual report says two direct customers represented 22% and 14% of FY2026 revenue. A direct customer may supply equipment to several end users. Concentration alone therefore does not identify demand for each application. Geographic restrictions can also affect the schedule and the set of products that may be sold.

The quarterly comparison shows reported growth without providing a series of prices per rack. In the filing’s end-market table, Data Center represents about 92.9% of group revenue. The proportion is 107,610 divided by 115,844. The denominator includes other markets, such as gaming and professional visualisation. The share can change even as Data Center revenue grows, if the growth rate of other activities changes.

The filing also explains that certain financing and acceptance conditions can delay the effective date of commitments. Assessing exposure requires reviewing the schedule and contractual conditions. A contractual maximum does not necessarily describe an immediate cash outflow. A liquidity assessment should include receipts, payments, prepayments and obligations over time.

## Cost per accepted task

An economic test needs the same workload and service level. Suppose a month of operation yields 10,000 accepted tasks on an existing installation. Total allocated cost is $100,000, including capacity, energy, networking, staff and maintenance. Cost per accepted task is $10. A new installation costs $120,000 and delivers 15,000 accepted tasks at equal quality and latency. Unit cost falls to $8.

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/coste.html", anim_shell="on") }}

This example is hypothetical. Total spending rises even as unit cost falls. The decision depends on demand for the additional 5,000 tasks and their value. If only 11,000 tasks were accepted at the same expenditure, unit cost would rise to about $10.91. The conclusion about unit cost would reverse. The threshold for matching the previous $10 is 12,000 accepted tasks.

Incremental migration costs can include software adaptation, testing, training and parallel operation. One-off expenses should be spread over an explicit horizon or shown as an initial outlay. A monthly comparison that excludes them can favour the new installation during transition. Avoidable expenses should also be distinguished from fixed costs that continue even when capacity is released.

For purchased systems, the calculation can include depreciation or a capital annuity, depending on the analysis. Both should not be counted as independent costs. For rented systems, include unused reserved capacity, transfers and additional service fees. In either case, measure energy across the whole system where possible. Rated power helps planning but cannot replace observed consumption.

## Which work counts as accepted

To evaluate accepted work, the team must fix a review rule. In programming, this could require a functional test to pass and an owner to accept the change. Failed attempts and abandoned sessions consume resources and belong in the numerator. A higher acceptance rate can matter as much as increased token throughput.

A trial budget can set a time window and latency tolerance in advance. Record usage by time of day and compare periods with similar demand. If the new installation is tested only during low-load hours, the difference can disappear at the peak. Comparable groups and a sufficient observation window make it possible to see both average cost and slow cases.

The calculation can extend to a capacity decision. If an installation produces results the business does not need, the technical denominator can rise without creating value. If it reduces a queue that prevented necessary work from being delivered, released capacity can have value even without lower spending. The owner should document which effect is intended and how it will be tested.

Cost per task can be broken down to locate the cause of a change. First separate the cost of reserved capacity from costs that vary with usage. Then examine how much capacity was occupied and how many results passed review. If usage increases without better acceptance, unit cost can remain high. If acceptance improves at the same usage, the difference can emerge without adding systems.

A trial should also record rejected jobs and the reasons for rejection. If the team changes the acceptance criterion after migration, comparability is lost. A sample reviewed under the same rule on both systems can help, alongside examination of cases where their results disagree. An economic improvement should survive the inclusion of integration costs and work that did not finish successfully.

## How much useful work can one megawatt support?

NVIDIA’s AI capacity pitch has a concrete economic mechanism. An AI factory turns electricity, accelerators, networking, memory, storage and software into inference tokens. NVIDIA argues that operators should track cost per token, utilisation, uptime and output per watt because an idle GPU does not produce the service that justifies the investment. In a May 2026 post, the company attributes up to 50 times more tokens per megawatt and 35 times lower cost per token to GB300 NVL72 systems than Hopper. These are vendor comparisons that depend on workload, software and latency target, not a universal price ([AI factory economics](https://blogs.nvidia.com/blog/ai-factories-the-new-infrastructure-of-intelligence/)).

The strongest Vera Rubin claim needs its test condition. In August, NVIDIA reported SemiAnalysis AgentX results on real coding trajectories, with up to 30 times more throughput per megawatt and up to 45 times lower cost per million tokens than GB300. The post adds that the data did not yet include Vera CPU performance for tool calls. A separate full-stack codesign post compares throughput per dollar at fixed tokens-per-second-per-user targets, connecting memory and concurrency with service cost. These figures do not prove a customer will bill more or recover the cost of a new data centre. They need validation against the buyer’s model mix, context length, latency target and utilisation ([Vera Rubin AgentX results](https://blogs.nvidia.com/blog/vera-rubin-nvl72-efficiency-ai-agents/), [memory, throughput and cost per dollar](https://blogs.nvidia.com/blog/memory-full-stack-codesign/)).

The deployment decision is not limited to buying the announced rack. NVIDIA says Vera Rubin systems are ramping across cloud providers and its supply chain spans more than 350 factory sites in 30 countries. That offers rental alternatives to building owned capacity. A post on capital partners describes a multi-tenant infrastructure and revenue-sharing model that can finance AI factories, while shifting some economics into contract terms and committed utilisation. For sensitive workloads, NVIDIA’s confidential computing proposal aims to protect models and data on third-party infrastructure, but security does not replace evaluation of availability or energy cost ([Vera Rubin deployments and ecosystem](https://blogs.nvidia.com/blog/vera-rubin/), [factory financing with capital partners](https://blogs.nvidia.com/blog/nvidia-unlocks-ai-compute-at-scale-capital-partners-to-power-ai-infrastructure-buildout/), [confidential computing for AI infrastructure](https://blogs.nvidia.com/blog/confidential-computing-model-builders-infrastructure/)).

The relevant counterfactual is renting existing capacity or staging purchases until demand is sustained. Before committing capital, an operator should measure useful tokens per megawatt at a fixed response target, total cost including power, cooling and networking, utilisation outside peaks, and the penalty if demand arrives late. Published figures describe vendor configurations and tests, but do not disclose each customer’s price terms or realised returns. If actual demand does not fill the capacity, even a dramatic per-watt improvement can leave a fixed-cost asset idle.

## Governance and limits of the thesis

Deployment requires agreement between engineering, procurement, operations and security. Engineering defines the workload and acceptance criteria. Procurement checks prices, schedules and support terms. Operations measures availability, energy and recovery times. Security controls access and data handling. Each owner needs evidence they can review without relying on a single commercial indicator.

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/resultado.html", anim_shell="on") }}

NVIDIA’s reference architecture can guide integration, but the operator must validate the actual installation. Changes in cooling, power or networking can alter the schedule. Teams need a way to restore the previous service if the new system misses its target. Keeping backup capacity costs money and belongs in the evaluation, especially during transition.

Comparison with other platforms requires the same workload, precision, quality and latency. A vendor’s published performance figure may use a different configuration from the one available to the buyer. AMD and HPE reported progress on Helios deployment in December 2026. That announcement shows a commercial alternative. It does not establish a comparable cost for Cognition’s SWE-2 workload. [AMD / HPE](https://newsroom.amd.com/news/amd-hpe-accelerate-ai-deployment-enterprise-modernization/)

Customers can also continue using existing infrastructure for longer. That avoids an immediate migration but may preserve a capacity constraint. When old hardware already satisfies demand, the benefit of a new generation depends on prices and avoidable costs. When the queue is growing, additional capacity can justify higher spending if work demonstrably finishes and is accepted.

Our interpretation through 2028 is that NVIDIA can expand its share of each installation’s cost by offering integrated systems and networking. The thesis gains strength if customers in different industries deploy, use and renew installations after measuring economic outcomes. It weakens if capacity sits idle, power restrictions delay startup or comparable alternatives reduce total cost.

Published results show the supplier’s revenue and margin. The Cognition case identifies a workload and performance baseline. Roche’s announcement shows a shared infrastructure decision. None of these sources publishes a complete series of cost per accepted task across customers. The economic test remains open and requires operating data held by each buyer.

The signal to follow is a renewal or expansion after a cost comparison with equivalent quality and latency. If the customer lowers cost per useful job and demand persists, there is an operational reason to expand. If utilisation falls short of the threshold or backup capacity must be paid for longer, the result can change sign. That possibility makes the thesis testable.

An early risk signal appears when capacity contracts are signed before there is a reliable service-start date. The owner can compare the cost of reserving early with the cost of waiting and paying later. They should consider the possibility that expected demand arrives late. The decision depends on cancellation terms and the ability to reassign resources.

Reviewing the thesis means separating three levels of evidence. Accounts show the supplier’s sales and obligations. Customer announcements show identifiable installations or tests. Each operator’s economic results require prices, utilisation and accepted work. An improvement at one level does not automatically establish an improvement at the others. Periodic review can preserve that distinction and identify the missing information needed for a decision.
