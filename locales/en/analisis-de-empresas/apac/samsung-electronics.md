---
title: Samsung Electronics · The train leaving the fastest cell
seo_title: Samsung Electronics · The train leaving the fastest cell
description: Samsung and KDDI used AI to tune 5G cells in Japan. A train journey helps explain the reported 31% gain in average peak-hour download speed.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- In 2025 it recorded KRW 333.6 trillion in revenue.
- Samsung and KDDI tested RSO across hundreds of 5G cells in Japan.
- Samsung reported 31% higher average downlink throughput at peak times.
---

# Samsung Electronics · The train leaving the fastest cell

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

## From clusters of antennas to individual cells

A cell is a service area in a mobile network. Two adjacent cells may serve very different usage patterns. One covers a platform that fills up for a few minutes every hour. Another serves a building where people spend the entire morning. A common configuration makes the operator’s job easier, though it may leave room to fine-tune each case.

Samsung calls the system tested with KDDI the RAN Speed Optimizer, or RSO. According to the company, the model analyses information about the surroundings of each site and recommends settings specific to each cell. The practice it describes as the baseline applies the same parameters to a cluster of cells. The public description goes as far as the recommendation. Reconstructing implementation would require knowing which settings the operator accepted and which it changed or rejected. [Samsung’s description of RSO](https://www.samsung.com/global/business/networks/insights/press-release/0629-samsung-and-kddi-successfully-complete-ai-powered-network-optimization-trial-on-commercial-5g-standalone-network-in-japan/).

{{ include_html("snippets/analisis-de-empresas/apac/samsung-electronics/celdas.html", anim_shell="on") }}

The trial began in late 2025 and ran for several months. The teams used 100 MHz of spectrum in the 3.7 GHz band with transmissions in the two directions separated in time. June Moon, head of R&D for Samsung’s Networks Business, traced field testing and training of the technology back to 2024. Kazuhiro Furuhata, KDDI’s Chief Network Officer, highlighted the ability to tune cells individually. [Timeline, radio conditions and participants](https://www.samsung.com/global/business/networks/insights/press-release/0629-samsung-and-kddi-successfully-complete-ai-powered-network-optimization-trial-on-commercial-5g-standalone-network-in-japan/).

The operator has an advantage when evaluating that recommendation. It can see what happens to neighbouring cells when one changes. For a mobility test I would record the settings before and after the change, the number of active users and the load each cell receives. I would also check whether the point along the route at which the phone moves from one cell to another changes.

## Why 31% more speed saves less than 31% of the wait

**A 5Sigmas example.** Suppose a file contains 1,310 megabits and throughput holds steady at 100 megabits per second. The download takes 13.1 seconds. If throughput increases by 31% and stays at 131 megabits per second, the file takes ten seconds. The 3.1 seconds saved represent about 23.7% of the initial time.

{{ include_html("snippets/analisis-de-empresas/apac/samsung-electronics/tiempo.html", anim_shell="on") }}

The calculation holds the amount of data constant and ignores start-up time and interruptions. In a real application the server delivering the file also matters, as does any wait before the first data arrives. The example explains why the percentage improvement in network throughput and the change on the clock can differ even under ideal conditions.

Applying the 52% maximum to that file would be another possible simulation. Presenting it as the average experience across Tokyo would be wrong. The source places the maximum in dense urban areas and the average across the trial area during peak hours. To understand differences between neighbourhoods I would ask for the full distribution of results, with an explanation of how each cell was weighted.

## Which stretch would you improve?

Back on the train, imagine two successive downloads of 600 megabits each. The first runs at 120 megabits per second and takes five seconds. The second runs at 20 and takes thirty. Total time is 35 seconds. Doubling throughput on the first stretch saves 2.5 seconds. Doubling it on the second saves fifteen. Both changes double one speed and the difference for the passenger is six to one.

{{ include_html("snippets/analisis-de-empresas/apac/samsung-electronics/tramo.html", anim_shell="on") }}

The comparison helps define the commercial objective. If the operator wants more customers to complete a download before reaching the tunnel, improving a slow stretch may be more useful than raising the maximum at the station. To find out, I would track the proportion of downloads completed before a fixed point and the time taken by the slowest 10%. I would count each journey once however many cells it crosses.

## What the next contract would have to prove

I would identify groups of neighbouring cells with comparable traffic patterns. I would alternate periods using the usual configuration with periods using recommendations the operator approved. I would log capacity changes, unusual events and incidents in the systems serving the files. I would also retain sessions where people abandon the download. Excluding them could artificially improve the average by removing journeys that went badly.

Finally I would request the engineering hours needed to maintain the settings, the cost of the software and the capacity upgrades the operator was able to defer. An optimisation contract becomes attractive if it lets the network handle more traffic with available resources while preserving the experience of customers on the move. For our passenger the decisive test is straightforward. When the train reaches the tunnel, is the file already on the phone?

## Who buys the speed gain

The case at [Jio Platforms](https://myjiostatic.cdn.jio.com/cms/assets/iv3/Jio%20Platforms%20Limited%20-%20DRHP.pdf#page=192) gives the carrier’s perspective. A supplier can demonstrate higher average speeds in one network and find little budget in another with spare capacity. I would segment Samsung’s prospects by cells requiring frequent intervention and those constrained by the link connecting the antenna to the rest of the network.

## A field trip genuinely avoided

I would separate visits replaced by remote adjustments from those postponed to a scheduled inspection. If technicians already have to travel for another replacement, tuning saves only work time at the site.

{{ include_html("snippets/analisis-de-empresas/apac/samsung-electronics/contraste-economico.html", anim_shell="on") }}

At 145 visits the cushion is 1.5 million yen. If thirty were shared with other jobs and save only 5,000 each, the adjustment removes 1.65 million. Contractor bills can reverse the verdict at unchanged speed.

## Another network’s boundary

The carrier would choose routes crossing cells from different vendors and review sessions interrupted at handover. Samsung would supply configurations and adaptation hours. If cost clusters at those boundaries, I would offer deployment along entire corridors and keep comparable unchanged routes.
