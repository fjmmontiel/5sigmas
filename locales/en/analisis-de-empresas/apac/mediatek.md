---
title: MediaTek · The chip still waiting for review
seo_title: MediaTek · The chip still waiting for review
description: MediaTek reported a 30% productivity gain on two-nanometre designs. Which parts of the work change when GPUs speed up simulation?
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- MediaTek published two figures for its two-nanometre designs.
- It reported up to six times the simulation performance on NVIDIA GPUs.
- The productivity gain it reported was 30%.
---

# MediaTek · The chip still waiting for review

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/laboratorio.html", anim_shell="on") }}

**Research cut-off · 22 December 2026**

It is six in the evening. A designer launches a simulation before heading home. Yesterday it finished at midnight. Today it finishes at seven. If nobody reviews the output until nine the following morning, how much earlier does the next decision happen?

That imaginary scene helps explain two figures MediaTek published in February 2025. On its two-nanometre designs it reported up to six times the simulation performance and a 30% productivity gain. Much of the work of designing a circuit lies between those figures. [MediaTek’s 6 February announcement](https://www.mediatek.com/tek-talk-blogs/mediatek-adopts-ai-driven-cadence-solutions-2nm-designs).

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/turno.html", anim_shell="on") }}

## Why an engineering hour matters

The Taiwanese company designs chips for phones and other connected devices. One example is the Dimensity 9500, whose production ramp contributed to sequential revenue growth in the fourth quarter of 2025. Full-year revenue reached NT&#36;595.966 billion, up 12.3% on 2024. [Consolidated results](https://www.mediatek.com/hubfs/MediaTek%20Assets/Pdfs/Quarterly%20Earnings%20Release/2025/Quarterly%20Earnings%20Release-2025Q4/Press%20Release.pdf#page=1).

Research and development expenses reached NT&#36;148.306 billion. That represented 24.9% of sales, the same rounded share as a year earlier. Operating profit rose from NT&#36;102.412 billion to NT&#36;103.470 billion. At that scale, gaining design capacity can matter even if engineering payroll stays flat. [Annual comparison, page 6](https://www.mediatek.com/hubfs/MediaTek%20Assets/Pdfs/Quarterly%20Earnings%20Release/2025/Quarterly%20Earnings%20Release-2025Q4/Press%20Release.pdf#page=6).

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/cuentas.html", anim_shell="on") }}

### A purchase hidden in the income statement

The [accounts through September 2026](https://www.mediatek.com/hubfs/MediaTek-Assets/Pdfs/Financial%20Reports/2026/Q3%20Consolidated%20Report.pdf#page=6) let us follow spending after MediaTek announced the design improvements. In the first nine months of the year the company spent NT&#36;119.943 billion on research and development, up from NT&#36;109.058 billion in the corresponding period of 2025. For July to September alone, spending rose from NT&#36;36.353 billion to NT&#36;42.237 billion. Growth was close to 10% over nine months and about 16% in the latest quarter. The company continued to devote around a quarter of revenue to research and development.

A department capable of finishing more designs may end up spending more. Imagine a phone manufacturer asking for a variant with a different interface and offering a single date for samples. With no room to repeat the checks the supplier would have declined. With faster simulation it takes the order and hires two specialists for the extra design. The accounts show two additions to payroll. The business case depends on the contribution from units of the variant actually sold and the likelihood that the manufacturer returns for the next generation.

The [cash flow statement](https://www.mediatek.com/hubfs/MediaTek-Assets/Pdfs/Financial%20Reports/2026/Q3%20Consolidated%20Report.pdf#page=8) supplies two different amounts. Over the nine months through September 2026, MediaTek paid NT&#36;21.846 billion for property, plant and equipment and NT&#36;12.189 billion for intangible assets. A year earlier the figures were NT&#36;10.417 billion and NT&#36;9.431 billion respectively. That is a substantial increase in asset purchases, but both lines cover the entire group. A simulator licence may be sold by time, capacity or as part of a broader deal. To identify the project outlay I would seek the Cadence contract and the allocation of computing capacity.

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/capital-publicado.html", anim_shell="on") }}

I would also ask how much of the investment teams can share. A server may run simulations overnight and prepare data for another project by day. Charging the purchase entirely to the first circuit to use it inflates that circuit’s cost. A team reserving the server for three months to guarantee a deadline, meanwhile, consumes more than its actual compute hours. The reservation keeps others from using it.

## What actually ran faster

An analogue circuit can behave differently as temperature or supply voltage changes. Before the chip reaches the foundry, engineers simulate combinations of conditions to see whether it still behaves as expected. If a version fails, they adjust the design and test again. A result returned in time can allow a second attempt on the same shift.

<figure>
  <img src="/assets/images/mediatek/contexto.jpg" width="1280" height="1280" loading="lazy" decoding="async" alt="A MediaTek MT6582V chip on the main board of a Wiko Rainbow 4G phone">
  <figcaption>A MediaTek MT6582V on the main board of a Wiko Rainbow 4G. The decision in the case study comes before fabrication. A faster simulation shortens the schedule only when it leaves time to review the result and change the design.<br><small><a href="https://commons.wikimedia.org/wiki/File:Wiko_Rainbow_4G_-_main_printed_circuit_board_-_Mediatek_MT6582V-8620.jpg">Raimond Spekking / Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></small></figcaption>
</figure>

MediaTek says its analogue design and layout teams adopted Cadence Virtuoso Studio and the Spectre X simulator. They combined AI-assisted automation, a customised workflow and simulation on NVIDIA H100 GPUs. Ching San Wu, corporate vice president at MediaTek, highlighted tight turnaround times and the need for accuracy. [Deployment account](https://www.mediatek.com/tek-talk-blogs/mediatek-adopts-ai-driven-cadence-solutions-2nm-designs).

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/medidas.html", anim_shell="on") }}

The sixfold maximum refers to simulation performance on that hardware. The 30% productivity figure covers the combined adoption. Isolating each contribution would require repeating the same design with and without automation on fixed hardware, then changing the hardware alone.

There are two ways to finish a test batch earlier. [The Spectre X product sheet](https://www.cadence.com/en_US/home/tools/custom-ic-analog-rf-design/circuit-simulation/spectre-x-simulator.html) focuses on simulating large circuits to the required accuracy. Another vendor, [Synopsys, describes identifying redundant tests](https://www.synopsys.com/ai/ai-powered-eda/vso-ai.html) in digital verification. The first approach changes the resources or time needed to run a test. The second changes which tests run. These are distinct design stages. The Synopsys example raises a coverage question without implying MediaTek uses that product.

I would budget separately for rerunning a simulation and expanding the conditions explored. If a run falls from six hours to one and an engineer spends the window testing six combinations of temperature and voltage, the launch date may stay put. Value could emerge if an extra combination surfaces a case that requires a design change while there is still time. I would request the history of those decisions alongside compute usage.

### What the supplier measures on two machines

[Cadence’s announcement on 22 January 2025](https://newsroom.cadence.com/press-releases/press-release-details/2025/MediaTek-Adopts-AI-Driven-Cadence-Virtuoso-Studio-and-Spectre-Simulation-on-NVIDIA-Accelerated-Computing-Platform-for-2nm-Designs-01-22-2025/default.aspx) narrows the test. It concerns large advanced-node simulations after the elements of the circuit have been physically laid out. It compares Spectre X on CPUs with the same simulator running on H100 GPUs. The supplier reports that accuracy is maintained. For MediaTek it also discusses routing individual devices in custom digital blocks. When both releases quote the same peak performance, we are hearing both parties to a collaboration describe the same development.

Testing after layout matters. Two components next to one another on a schematic might need a long path around another block. That connection has electrical properties that affect the signal. Once the path is in the model the team wants to know whether each transition still arrives on time. An hour saved before layout may be spent exploring alternatives. An hour saved afterwards may let someone return to a specific connection and change it just before the deadline.

I would ask engineers to choose awkward cases for comparison. One finishes so quickly there is barely time to move the data to the GPU. Another uses nearly all available memory. A third comes close to failing a specification. For that last case I would record both the numerical difference between runs and how often the block’s approval decision changes.

## The ten-hour calculation

Imagine ten consecutive hours of work. Three go to simulation and seven to preparing cases, reviewing results and correcting the circuit. Cutting simulation from three hours to half an hour brings the whole job down to seven and a half hours. Duration falls 25%. With identical jobs waiting and no idle time, hourly capacity would rise by a third.

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/horas.html", anim_shell="on") }}

The resemblance between that third and MediaTek’s reported 30% is a coincidence of the example. The announcement leaves open how much of the original schedule went to simulation and how completed work was counted.

### When two teams sign off in parallel

The preceding example assumes each task waits for the previous one. With several design teams, work can proceed in parallel. While one engineer reviews the last simulation, another checks that planned connections fit the package that will house the chip. The person releasing the design waits for the later of two sign-offs.

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/decision.html", anim_shell="on") }}

The decision about where to hire the next specialist changes with the second sign-off. With packaging ready in eight hours, faster verification could still advance release by two hours. With packaging ready in sixteen, verification already has six hours of slack. If that team uses four of them to investigate an unusual result, the product may leave at the same time with one fewer unresolved question.

One case breaks the independence shown in the chart. The packaging team finds a connection must move and sends the design back. Verification has to repeat some work. To price that loop I would record the reason for the change and which results can be retained. That evidence would help choose between reserving more simulators at the end of the schedule and reviewing the interface together a week earlier.

## Review becomes the constraint

Suppose twelve results arrive in one shift and the team can review eight. Four remain pending. If acceleration increases deliveries to twenty with review capacity unchanged, twelve remain. A design lead might prefer to use the extra capacity to test extreme conditions previously left out.

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/cola.html", anim_shell="on") }}

The next metric I would ask for is elapsed time from a design change to an engineer accepting or rejecting it at the same test coverage. How many more decisions fit before the foundry deadline?

The order in which jobs arrive matters almost as much as the total. If twenty results arrive first thing, a reviewer can start with the blocks holding up other teams. If all twenty arrive at the end of the shift, even a simple report may have to wait overnight. In a vendor comparison I would request the distribution of delivery times alongside average runtime on each server.

Another measure comes from the engineer’s notebook. How long does it take to recall why a particular test was requested? When the result arrives during work on the same block, the engineer remembers which alternative they wanted to rule out. Once work has moved to another design it may take a return to the schematic, a reconstruction of the hypothesis and a comparison across files. A faster system may save staff time even if the reviewer still completes eight sign-offs a day.

## When simulation finishes while the reviewer sleeps

At [SK hynix](https://news.skhynix.com/en/sk-hynix-vp-seungyong-doh-awarded-bronze-tower-order-of-industrial-service-merit/) material movement must line up with receiving tools. At MediaTek a result travels from simulation to an engineer. If both runs finish overnight and review starts at nine, the faster version can free GPU capacity without bringing forward a decision.

### Renting a night of compute or reserving a quarter

An offer from another foundry helps frame an alternative. In 2020 [Samsung introduced its cloud design environment with Rescale](https://news.samsung.com/global/samsung-provides-one-stop-foundry-design-environment-with-the-launch-of-safe-cloud-design-platform). It cited Gaonchips, which had tested the system with Cadence Innovus on a 14 nm automotive project. Samsung reported a 30% runtime reduction against that customer’s own local environment. The resemblance to the MediaTek percentage ends with the number. The node, tool, buyer and unit being compared all differ.

For a team concentrating work into the week before release, a higher hourly rate can prove cheaper. Suppose a month’s reservation costs 12,000 dollars and on-demand capacity costs 40 dollars an hour. At three hundred hours the costs match. If temporary capacity requires forty billable hours for setup and file transfer, that leaves two hundred and sixty hours of productive work before reaching the same cost. My price request would include how many licences can run simultaneously.

At a critical deadline the buyer also needs hours to be available together. If three hundred hours are available over the quarter but only twenty before manufacturing release, a volume discount offers little value. I would request availability guarantees in the contract and record sessions when the team had to fall back to its usual infrastructure.

## The cost of launching another check

A faster simulation opens more combinations. I would compare one project holding coverage constant with another spending all available time on edge cases. The former can cancel rented capacity. The latter buys information on defects otherwise reaching later review.

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/contraste-economico.html", anim_shell="on") }}

At 260 blocks the surplus is $36,000. Reinvesting a hundred in coverage leaves direct savings $24,000 short of paying for the environment. The project report would need to explain which additional defects those hundred blocks caught.

### What test 261 would have to find

That 24,000 dollar gap frames a decision the team can make before it knows the outcome. Suppose a fix at the next review costs 200,000 dollars more than fixing the same issue today. Across comparable designs, the extra work would need to prevent just over twelve late fixes per hundred projects to cover the average shortfall. This assumes one possible fix per project and excludes the value of lessons for the next generation.

To estimate the frequency, I would review issues from the last family of chips and find the earliest file capable of reproducing each fault. If an issue appeared only when someone hooked a prototype up to a particular antenna and the antenna model arrived later, the extra simulation was unlikely to catch it. If the test was ready and missed the cut for lack of capacity, it would go into the first experimental batch.

A fault that appears in ten configurations should count once if the same change resolves it. A change that forces three different blocks back through validation really does increase repair cost. I would ask the team to log the cost of those repeats against the fix ID. The accounts would then preserve both the number of independent problems and the extent of the damage each caused.

## The version design receives

I would log design version at launch and review. A valid result for the previous revision can become obsolete before anyone reads it. Verification leads would distinguish timely cancellations, useful results and reruns caused by changed dependencies.

[MediaTek’s 2025 annual report](https://www.mediatek.com/hubfs/MediaTek%20Assets/Pdfs/Annual%20Reports/2025-English-Annual-Report.pdf#page=77) describes an intellectual property information management committee with representatives from several departments. Its work on trade secret protection gives context to a purchasing issue. An engineer requesting simulator support may need to share an example that reproduces a fault while also revealing part of an unannounced product.

I would seek a support commitment covering a reduced example prepared by the design team and cleared for that use. If the problem can only be reproduced on the full block, I would record who authorises a review inside the customer environment and how long approval takes. That time is part of the cost of resolving difficult cases. Public information about the committee leaves the specific Cadence support procedure open.

## When the team actually saves time

MediaTek attributes 30% higher productivity in its 2 nm analog flow to Cadence tools. [The joint announcement](https://www.mediatek.com/tek-talk-blogs/mediatek-adopts-ai-driven-cadence-solutions-2nm-designs) does not say whether the denominator includes review, rework and validation. That distinction matters when a team schedules engineers to finish a deliverable, rather than merely run a simulation.

{{ include_html("snippets/analisis-de-empresas/apac/mediatek/umbral-operativo.html", anim_shell="on") }}

Assume a team must close a design block before freezing the manufacturing version. A simulation finishes sooner, but that signal matters only if a reviewer can check the result and the designer can fix failures within the agreed window. The chart uses hypothetical hours per block, with a 40-hour baseline through accepted review. It does not reproduce an observed MediaTek result or turn the reported 30% into proven savings.

The variable is simulation time. The fast case cuts that stage to 20 hours but leaves 16 hours of review and four of rework: 40 hours total, equal to baseline. The result supports keeping the workflow while measuring the full cycle. If the team counted only compute time as productivity, it could schedule a delivery that is not actually ready.

In the middle case, 30 simulation hours plus 16 review hours and four rework hours total 50. A partial speed gain does not clear the review queue, so the decision would be to add review capacity or prioritize critical blocks before buying more compute. In the adverse case, 36 plus 20 plus eight totals 64 hours. That would justify pausing expansion and investigating convergence, false positives and rework.

To evaluate the live workflow, the team should log the design revision, configuration, simulation start and finish, review time, iteration count and acceptance criterion. Compare equivalent blocks and define productivity as accepted blocks per engineering hour, with identical scope and period. Also separate circuits accepted first pass from those needing changes.

The cost of being wrong includes reserving staff too early, delaying tape-out or carrying a defect into the next stage. A faster simulation output alone proves nothing about silicon quality, power or yield. The corporate announcement reports productivity but supplies neither baseline rates nor a reproducible protocol.

Tool expansion should depend on the complete measure. If total hours and rework fall without reducing verification coverage, expand block by block. If compute time falls while review piles up, keep the tool but cap workload. The decisive measure is time to an accepted revision, not time to the first result.

## From simulation to the first approved device

MediaTek can win a design slot in one chip generation and lose the value if product integration slips or power draw forces a device maker to limit features. The concrete case is the sequence from design through characterization to a commercial device. The company describes the [Dimensity 9500 and its NPU 990](https://www.mediatek.com/press-room/mediatek-dimensity-9500-unleashes-best-in-class-performance-ai-experiences-and-power-efficiency-for-the-next-generation-of-mobile-devices) with performance and efficiency gains that remain vendor claims. Before treating them as a phone advantage, the manufacturer needs to measure temperature, battery life and sustained speed in its own chassis.

The [Dimensity 9500 product page](https://www.mediatek.com/products/smartphones/mediatek-dimensity-9500) identifies TSMC N3P, the cache and the All Big Core design. The announcement of [9500s and 8500 for more price segments](https://www.mediatek.com/press-room/mediatek-unveils-dimensity-9500s-and-dimensity-8500-to-propel-performance-gaming-and-efficiency-in-flagship-and-premium-smartphones) illustrates another manufacturing choice. A premium variant can carry higher margins and features, while a lower-cost platform may broaden unit volume and lower entry barriers. The choice depends on performance-per-watt testing and what partners will pay at each tier.

The difference between a silicon plan and real use appears when a partner launches a device. The [Galaxy Tab S12 with Dimensity 9500](https://www.mediatek.com/press-room/mediatek-dimensity-9500-powers-samsung-galaxy-tab-s12-series-advancing-ai-driven-tablets) demonstrates tablet integration and on-device AI features, but does not publish sales attributable to the chip or an independent thermal comparison. The [second-quarter 2026 results presentation](https://www.mediatek.com/hubfs/MediaTek-Assets/Pdfs/Quarterly%20Earnings%20Release/2026/Quarterly%20Earnings%20Release-2026Q2/Presentation.pdf) helps check how the business mix shifts among phones, connectivity and smart platforms. It cannot assign all sales to a single product launch.

For a 2 nm design, paying more for accelerated compute makes sense only if it shortens useful iteration. If the same block needs fewer runs and samples pass sooner, the team could repeat the workflow on another design. If saved days turn into waiting for approval, the cheaper alternative is to fund verification and coordination with the foundry before buying more capacity. The operational measure would be elapsed time from first simulation to the customer’s first accepted lot, alongside later defects and sustained power use.

Validation time is not measured by simulation hours alone. It depends on how often an architecture team receives a result it can use without correcting model constraints. If one more iteration catches an incompatibility before the design goes to the foundry, the avoided cost may include a mask set and several weeks. If the incompatibility appears in the first device, the claimed acceleration only moved cost into the integration lab. I would separate compute hours, engineering hours, firmware rework and days to partner approval. A shorter schedule with more regressions is not a net improvement.

## The delivery that sets the schedule

For the next design I would reserve a week with the same test suite and guaranteed reviewer access. If that reveals a schedule gain missing before, I would compare reorganising shifts with hiring more compute.

In September 2025 [MediaTek announced tape-out of a chip using TSMC’s N2P process](https://www.mediatek.com/press-room/mediatek-develops-chip-utilizing-tsmcs-2nm-process-achieving-milestones-in-performance-andpower-efficiency). It then expected volume production late the following year. In September 2026 [it unveiled the two-nanometre Dimensity 9600 Pro](https://www.mediatek.com/press-room/mediatek-dimensity-9600-pro-sets-new-standard-for-flagship-smartphone-chips). The sequence helps distinguish releasing a design to manufacturing from announcing a commercial product. Public announcements do not reconstruct how that chip’s schedule would have looked without the Cadence tools.

On the [October 2026 earnings call](https://www.mediatek.com/hubfs/MediaTek-Assets/Pdfs/Quarterly%20Earnings%20Release/2026/Quarterly%20Earnings%20Release-2026Q3/Transcript.pdf#page=2), management also discussed initial September shipments of a data centre AI accelerator and expected fourth-quarter revenue of US&#36;2.5 billion from that programme. Selling products to run AI and using it at the designer’s desk are activities worth tracking separately. Crediting forecast accelerator sales to a simulation programme would require knowing which orders the earlier workflow would have lost.

If the next project reaches a customer earlier, I would look for a commercial deadline met as a result. If it arrives on the same day but needs fewer corrections after the first samples are tested, I would value the rework avoided. If timing and corrections stay unchanged, I would examine the periods when a completed result waited for someone. In that third scenario another GPU may be the most expensive way to lengthen a queue.
