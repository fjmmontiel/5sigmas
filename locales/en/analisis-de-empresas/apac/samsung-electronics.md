---
title: Samsung Electronics · The train leaving the fastest cell
seo_title: Samsung Electronics · The train leaving the fastest cell
description: Samsung and KDDI used AI to tune 5G cells in Japan. A train journey helps explain the reported 31% gain in average peak-hour download speed.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- In 2025 it recorded KRW 333.6 trillion in revenue.
- Samsung and KDDI tested RSO across hundreds of 5G cells in Japan.
- Samsung reported 31% higher average downlink throughput at peak times.
---

# Samsung Electronics · The train leaving the fastest cell

{{ include_html("snippets/analisis-de-empresas/apac/samsung-electronics/laboratorio.html", anim_shell="on") }}

**Research cut-off · 22 December 2026**

As the train leaves the station, a passenger starts downloading a file. On the platform the phone receives data at a terrific speed. A minute later, as it moves between coverage areas, the progress indicator barely moves. If we could improve just one of the two stretches, which would let the passenger finish the download sooner?

On 30 June 2026 Samsung Electronics reported results from a trial of its AI system for tuning mobile networks on KDDI’s commercial 5G network in Japan. Average downlink throughput during peak hours rose 31% across the trial area. In dense urban environments the maximum improvement reached 52%. Those are two different results. For the passenger, the question of what happened during the rest of the journey is still open. [Samsung announcement and comments from KDDI](https://www.samsung.com/global/business/networks/insights/press-release/0629-samsung-and-kddi-successfully-complete-ai-powered-network-optimization-trial-on-commercial-5g-standalone-network-in-japan/).

{{ include_html("snippets/analisis-de-empresas/apac/samsung-electronics/viaje.html", anim_shell="on") }}

The train journey is a 5Sigmas example. The trial took place in and around Tokyo. The company describes dense urban, suburban and rural areas and hundreds of cells on a standalone 5G network. The announcement gives no individual account of journeys by rail. That would be a further test to translate a network metric into an improvement a customer could recognise.

## Where networks fit in Samsung’s business

Samsung Electronics sells phones, televisions, home appliances, chips, displays and telecommunications equipment. The same group participates both in making the passenger’s phone and in developing the software that helps the operator configure the network. The activities have different customers and costs. [Samsung Electronics’ 2025 results and business breakdown](https://news.samsung.com/global/samsung-electronics-announces-fourth-quarter-and-fy-2025-results).

In 2025 the group generated KRW 333.61 trillion in revenue, up from KRW 300.87 trillion in 2024. Operating profit rose from KRW 32.73 trillion to KRW 43.60 trillion. In the US dollar column of the same financial statement, 2025 revenue amounts to approximately US$234.622 billion. [Consolidated income statement, page 62 of the shareholder materials](https://images.samsung.com/is/content/samsung/assets/global/ir/docs/2026_SEC_AGMReferenceMaterial_02_vF.pdf#page=62).

{{ include_html("snippets/analisis-de-empresas/apac/samsung-electronics/negocio.html", anim_shell="on") }}

Calculated from the unrounded amounts, operating margin rose from 10.9% to 13.1%. To gauge what that improvement means for the networks business, it helps to see how Samsung reports its results. The company groups mobile devices and networks into one figure and then comments separately on their performance. Smartphone launches can dominate the total even when the software an operator buys follows a different path.

In the third quarter of 2026 Mobile eXperience and Networks together recorded revenue of KRW 37.7 trillion and an operating loss of KRW 0.6 trillion. Samsung said Networks earnings declined both sequentially and from the same period in 2025. It cited lower North American sales and weaker sales of high-margin software. The combined figures cannot tell us the profitability of Networks on its own or tie the loss to the Japanese trial. [Samsung’s third-quarter 2026 results](https://news.samsung.com/global/samsung-electronics-announces-third-quarter-2026-results).

### The number the buyer knows

There is a second set of accounts worth reading, those of the Japanese buyer. For the year to March 2026, [KDDI reported capital expenditure of 683,749 million yen](https://www.kddi.com/content/dam/kddi-com/extlib/files/english/corporate/ir/ir-library/security/pdf/yuho_2026_4q_e_UQl2L4.pdf#page=67). That figure includes software, radio sites, switching equipment and work on the fixed network that carries mobile traffic. Where facilities are shared, KDDI excludes amounts paid by other operators.

{{ include_html("snippets/analisis-de-empresas/apac/samsung-electronics/capital-publicado.html", anim_shell="on") }}

[Management described a shift in the mix](https://www.kddi.com/english/corporate/ir/finance/report) that disappears in the total. Spending increased by about 4.8 billion yen while mobile investment declined, particularly in 5G. Investment in growth areas including AI rose. A radio equipment vendor and a computing services provider could come out of the same presentation with different expectations and both have good grounds.

To estimate what Samsung might earn from optimisation, we would need the number of cells under contract, the support term and whether the customer pays separately or as part of a hardware renewal. An operator could easily buy fewer machines and spend more on software per machine. The cited documents omit the optimiser price. The change in KDDI investment covers purchases from many suppliers and cannot be attributed to that product either.

## From clusters of antennas to individual cells

A cell is a service area in a mobile network. Two adjacent cells may serve very different usage patterns. One covers a platform that fills up for a few minutes every hour. Another serves a building where people spend the entire morning. A common configuration makes the operator’s job easier, though it may leave room to fine-tune each case.

<figure>
  <img src="/assets/images/samsung-electronics/contexto.jpg" width="1280" height="849" loading="lazy" decoding="async" alt="A KTX high-speed train at Seoul Station">
  <figcaption>A KTX at Seoul Station in 2008. In the mobility example, the position that provides good reception on the platform changes as the train pulls away. The useful life of a prediction depends on how quickly the network can change its antenna selection.<br><small><a href="https://commons.wikimedia.org/wiki/File:KTX_high_speed_rail.jpg">LWYang</a> · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a></small></figcaption>
</figure>

Samsung calls the system tested with KDDI the RAN Speed Optimizer, or RSO. According to the company, the model analyses information about the surroundings of each site and recommends settings specific to each cell. The practice it describes as the baseline applies the same parameters to a cluster of cells. The public description goes as far as the recommendation. Reconstructing implementation would require knowing which settings the operator accepted and which it changed or rejected. [Samsung’s description of RSO](https://www.samsung.com/global/business/networks/insights/press-release/0629-samsung-and-kddi-successfully-complete-ai-powered-network-optimization-trial-on-commercial-5g-standalone-network-in-japan/).

{{ include_html("snippets/analisis-de-empresas/apac/samsung-electronics/celdas.html", anim_shell="on") }}

The trial began in late 2025 and ran for several months. The teams used 100 MHz of spectrum in the 3.7 GHz band with transmissions in the two directions separated in time. June Moon, head of R&D for Samsung’s Networks Business, traced field testing and training of the technology back to 2024. Kazuhiro Furuhata, KDDI’s Chief Network Officer, highlighted the ability to tune cells individually. [Timeline, radio conditions and participants](https://www.samsung.com/global/business/networks/insights/press-release/0629-samsung-and-kddi-successfully-complete-ai-powered-network-optimization-trial-on-commercial-5g-standalone-network-in-japan/).

The operator has an advantage when evaluating that recommendation. It can see what happens to neighbouring cells when one changes. For a mobility test I would record the settings before and after the change, the number of active users and the load each cell receives. I would also check whether the point along the route at which the phone moves from one cell to another changes.

### What was already in place in Japan

In January 2023 [KDDI announced a commercial rollout in Osaka](https://newsroom.kddi.com/english/news/detail/kddi_pr-767.html) of virtualised sites with Samsung and Fujitsu. In that design, some base station functions run as software on servers. The separation opens up an interesting purchasing option. An operator can keep installed radios and consider replacing the software that manages a particular function. First it needs to establish which combinations have been tested in the field.

That same month [a trial in Tokyo](https://news.samsung.com/global/samsung-and-kddi-successfully-complete-sla-assurance-network-slicing-field-trial-on-a-live-5g-standalone-network) showed how to split resources on a commercial network into several logical networks. Samsung’s controller supported different service commitments on shared infrastructure. Consider a camera sending video from the platform alongside people downloading files. Even if the operator gets data to every handset sooner, it will still need to check what happened to the video going the other way.

The 2023 trial helps explain who can set those priorities. The June 2026 results speak to a separate intervention, tuning parameters to improve downloads. Before buying both functions together I would require a further test combining a live camera, a crowded train and an incident that reduced available capacity.

## Why 31% more speed saves less than 31% of the wait

**A 5Sigmas example.** Suppose a file contains 1,310 megabits and throughput holds steady at 100 megabits per second. The download takes 13.1 seconds. If throughput increases by 31% and stays at 131 megabits per second, the file takes ten seconds. The 3.1 seconds saved represent about 23.7% of the initial time.

{{ include_html("snippets/analisis-de-empresas/apac/samsung-electronics/tiempo.html", anim_shell="on") }}

The calculation holds the amount of data constant and ignores start-up time and interruptions. In a real application the server delivering the file also matters, as does any wait before the first data arrives. The example explains why the percentage improvement in network throughput and the change on the clock can differ even under ideal conditions.

Applying the 52% maximum to that file would be another possible simulation. Presenting it as the average experience across Tokyo would be wrong. The source places the maximum in dense urban areas and the average across the trial area during peak hours. To understand differences between neighbourhoods I would ask for the full distribution of results, with an explanation of how each cell was weighted.

## Which stretch would you improve?

Back on the train, imagine two successive downloads of 600 megabits each. The first runs at 120 megabits per second and takes five seconds. The second runs at 20 and takes thirty. Total time is 35 seconds. Doubling throughput on the first stretch saves 2.5 seconds. Doubling it on the second saves fifteen. Both changes double one speed and the difference for the passenger is six to one.

{{ include_html("snippets/analisis-de-empresas/apac/samsung-electronics/tramo.html", anim_shell="on") }}

The comparison helps define the commercial objective. If the operator wants more customers to complete a download before reaching the tunnel, improving a slow stretch may be more useful than raising the maximum at the station. To find out, I would track the proportion of downloads completed before a fixed point and the time taken by the slowest 10%. I would count each journey once however many cells it crosses.

### The person who starts downloading at the door

In the previous example one person travels through both sections. Change the vantage point. Ten people on the platform have already requested a file when the doors open. Another ten start as the train moves off. Assume the first group has more time to finish and the team can give either area priority.

{{ include_html("snippets/analisis-de-empresas/apac/samsung-electronics/decision.html", anim_shell="on") }}

The last setting loses one previously successful platform download and gains three on departure. Judged on the total, that looks like a good choice. If the operator has promised at least eight completions in ten in each area, all three settings miss the target. That is when to ask the supplier whether further tuning is possible or additional capacity is required.

Passenger mix changes the answer too. With ninety platform downloads and ten on departure, holding the illustrated rates constant would yield 77 on-time completions at baseline and 71 with departure priority. The setting that won by two now loses by six. For price negotiations I would use the journey mix across the whole billing period, including weekends and days with engineering works.

## What the next contract would have to prove

I would identify groups of neighbouring cells with comparable traffic patterns. I would alternate periods using the usual configuration with periods using recommendations the operator approved. I would log capacity changes, unusual events and incidents in the systems serving the files. I would also retain sessions where people abandon the download. Excluding them could artificially improve the average by removing journeys that went badly.

Finally I would request the engineering hours needed to maintain the settings, the cost of the software and the capacity upgrades the operator was able to defer. An optimisation contract becomes attractive if it lets the network handle more traffic with available resources while preserving the experience of customers on the move. For our passenger the decisive test is straightforward. When the train reaches the tunnel, is the file already on the phone?

I would put a team independent of the speed optimisation group in charge of reviewing changes. Each recommendation would carry a parameter version, activation time, the cells that might pick up displaced traffic and a rollback rule. If two trains in a row drop sessions as they leave the station, operations should be able to restore the previous setting without waiting for a weekly vendor report.

Investigating the incident might only require the time window, origin and destination areas, handset model and error type. A count table can reveal a problem concentrated in one phone version. I would reserve individual session tracing for a bounded test on engineering handsets. The contract should specify who holds those logs and when they delete them.

## Who buys the speed gain

The case at [Jio Platforms](https://myjiostatic.cdn.jio.com/cms/assets/iv3/Jio%20Platforms%20Limited%20-%20DRHP.pdf#page=192) gives the carrier’s perspective. A supplier can demonstrate higher average speeds in one network and find little budget in another with spare capacity. I would segment Samsung’s prospects by cells requiring frequent intervention and those constrained by the link connecting the antenna to the rest of the network.

### What KDDI could buy separately

Ericsson’s catalogue lists [an Innova application for coverage and capacity](https://www.ericsson.com/en/portfolio/cross-portfolio/rapp-directory/a-z-directory/innova-solutions-cco-rapp--coverage-and-capacity-optimization). It uses counters from each cell to generate policies for antenna tilt, transmit power and handovers. The listing describes a way to automate the action. The Japanese trial release highlights Samsung’s recommendations. To compare bids I would ask for a demonstration ending at the operator console with a log of the change actually executed.

The cost of installing a separate application depends on who maintains the connection to each radio version. If an upgrade requires retesting fifty combinations, a cheap licence may prove costly to keep. Conversely, if one application manages several brands and allows duplicate tools to be retired, savings emerge at next year’s renewals. I would give both bidders the same site inventory before opening the auction.

## A field trip genuinely avoided

I would separate visits replaced by remote adjustments from those postponed to a scheduled inspection. If technicians already have to travel for another replacement, tuning saves only work time at the site.

{{ include_html("snippets/analisis-de-empresas/apac/samsung-electronics/contraste-economico.html", anim_shell="on") }}

At 145 visits the cushion is 1.5 million yen. If thirty were shared with other jobs and save only 5,000 each, the adjustment removes 1.65 million. Contractor bills can reverse the verdict at unchanged speed.

Deferring an upgrade has different economics. If a ten million yen project can be paid for in a year at the same price and the operator uses a 5% annual discount rate, the future payment is worth about 9.52 million today. Deferral is worth about 476,000 yen before licences and maintenance. A 5% rise in construction costs would consume the entire advantage. This illustration assumes service stays within contract during the wait.

## When throughput pays for the change

Samsung and KDDI reported a 31% average increase in peak-hour downlink throughput in their commercial trial, reaching 52% in dense urban areas. [The joint announcement](https://www.samsung.com/global/business/networks/insights/press-release/0629-samsung-and-kddi-successfully-complete-ai-powered-network-optimization-trial-on-commercial-5g-standalone-network-in-japan/) does not publish latency or the distribution of gains. An operator’s business decision starts with identifying which cells were actually congested.

{{ include_html("snippets/analisis-de-empresas/apac/samsung-electronics/umbral-operativo.html", anim_shell="on") }}

Imagine a portfolio of ten cells sharing spectrum and operating budget. Higher throughput may defer an upgrade if it relieves peak congestion, but an average does not show how many cells still miss the target. This hypothetical example uses aggregated Mbps per cell and compares a baseline with three outcomes. It does not recreate KDDI’s trial or turn its average into a guarantee for another network.

In the favorable case, the index moves from 100 to 131 Mbps and every critical cell clears the service threshold. The operator can defer a radio upgrade while checking that p95 latency and session drops have not worsened. The evidence authorizing the decision is not throughput alone: it is the share of cells meeting the target during the contracted interval.

At 115 Mbps, the average rises but some cells remain saturated. The decision shifts to a targeted intervention, with parameter review and per-cell measurement before renewing or extending the solution. If the level stays at 92 Mbps, the aggregate misses baseline. Investigate interference, backhaul or configuration rather than claiming that automation released capacity.

A live comparison must fix the same band, channel width, time window, traffic and cell population before and after. Log each interval, per-cell throughput, latency, packet loss, utilization and active-user count. Comparing dense urban cells with a different rural mix would distort the result. A concurrent control helps separate traffic changes or outside deployments.

The cost of error runs both ways: investing where it is unnecessary or delaying capacity where service still fails. The announcement describes hundreds of cells and 100 MHz in the trial, but gives no per-cell values or user percentiles. The reported 31% is therefore aggregate trial evidence, not a direct operating-savings forecast or a promise of shorter waits.

Before a broad purchase, the operator can request parameter logs and a limited trial with an agreed pass threshold. If most congested cells meet throughput and latency targets, expand by zone. If the average improves while queues persist or stability worsens, revise the plan. Contract payments should depend on indicators that can be verified on the operator’s own network.

## Tune each cell before scaling the network

Samsung cannot decide a network improvement from one peak figure alone. The operator weighs user experience, energy and the risk of changing hundreds of cells that already work. The KDDI trial in the base article reports up to 52% in dense urban areas, but that maximum should not be projected onto every site. Samsung’s AI RAN validation with KT on a commercial network uses adjustment by connected user, a mechanism worth distinguishing from a cell speed optimizer.

The [Samsung and TELUS collaboration on a RAN Intelligent Controller](https://news.samsung.com/global/samsung-and-telus-collaborate-on-canadas-first-ai-powered-ran-intelligent-controller-to-optimize-network-performance-and-energy-efficiency) proposes energy efficiency and automation across vRAN and O-RAN networks. Its release establishes deployment scope but gives no measured savings. In Korea, [Samsung and KT describe commercial-network validation](https://news.samsung.com/global/samsung-electronics-and-kt-corporation-successfully-validate-ai-ran-on-commercial-networks-accelerating-6g-development) as a bridge from simulation to field conditions, not proof of profitable nationwide deployment.

Samsung also participates in [AI RAN projects with KT and SK Telecom for industrial settings](https://news.samsung.com/global/samsung-at-the-forefront-of-koreas-ai-ran-projects-with-kt-and-sk-telecom), from shipyards to petrochemical facilities. Those pilots extend the problem from speed to service for robots and sensors, but still need comparisons of reliability, latency and failure recovery before commercial expansion. KDDI has made the need for a prior control explicit. Its [RAN digital twin project with Samsung Research and other partners](https://newsroom.kddi.com/english/news/detail/kddi_nr-1068_4588.html) is intended to test algorithms and operations on a virtual replica before changes reach the live network. The [distributed optimization plan for time-of-day congestion](https://newsroom.kddi.com/english/news/detail/kddi_nr-1206_4773.html) says commercial rollout will begin incrementally from November 2026, with full operation during the fiscal year. These sources show that the decision depends on traffic patterns. A cell congested only at day’s end needs different treatment from one saturated all day.

A prudent step is to group sites with similar bands, traffic and topology, retain control cells and measure peak-hour throughput, latency, drops and power. If the average benefit covers licenses and change risk, expand the group. If only the urban core improves while edge performance worsens, limit optimization or restore prior settings. The alternative is adding spectrum or radios, which requires physical investment but avoids an adaptive model that is difficult to audit. Samsung needs to show KDDI cost per useful session completed, not only peak speed.

The trial also needs a rollback rule. An optimizer may relieve one busy cell and move interference to its neighbor, so I would measure cell groups rather than only the point where speed rises. Before the next step, KDDI would need a multi-week baseline, controls for software changes and a record of the parameters the model recommended. If gains appear only with one traffic pattern, the business case may be a license limited to those hours. If they persist across districts and time windows without more support calls, the operator can consider wider coverage. Engineer-set rules remain reasonable when changes are rare and each site has a unique cause. The scale gate is a sustained fall in cost per delivered gigabyte under an agreed service level, with an operational rollback when performance worsens.

## Another network’s boundary

The carrier would choose routes crossing cells from different vendors and review sessions interrupted at handover. Samsung would supply configurations and adaptation hours. If cost clusters at those boundaries, I would offer deployment along entire corridors and keep comparable unchanged routes.

### The December decision

On 16 December 2026 [KDDI announced plans to start a nationwide rollout in 2027](https://newsroom.kddi.com/english/news/detail/kddi_nr-1276_4873.html) with virtualised sites and Samsung’s XDU100 unit using an Intel Xeon 6 processor. The operator described a specific advantage of installing a weatherproof outdoor server. It can dispense with the air conditioning that earlier equipment required. To check the benefit I would look at whole-site consumption before and after the change, including hot days.

[Samsung places the agreement](https://news.samsung.com/global/samsung-and-kddi-deepen-strategic-partnership-to-advance-ai-driven-network-evolution) in a relationship where it had already been chosen as a main virtualised network supplier in 2024. December’s announcement offers more potential sites for an optimiser. How many will activate it, under what licence and how much the June trial influenced purchasing remain open questions.

If the customer renews hardware and keeps the previous software, I would credit Samsung with the equipment sale. If it activates optimisation at congested sites, I would track the cost per additional completed session there. If it extends the software to quieter sites, I would look for a separate business case in fewer visits or smaller power bills. For the passenger, success will still mean opening the file before entering the tunnel.
