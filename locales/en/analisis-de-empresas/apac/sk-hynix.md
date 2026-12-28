---
title: SK hynix · The memory waiting at the next machine
seo_title: SK hynix · The memory waiting at the next machine
description: How SK hynix changed its factories to meet demand for HBM and how to measure the number of finished units passing tests at the end of the line.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Its 2025 revenue reached KRW 97.15 trillion.
- The factory combined scheduling, AI automation and transport controls.
- Speeding up one stage can move the queue to the next.
---

# SK hynix · The memory waiting at the next machine

{{ include_html("snippets/analisis-de-empresas/apac/sk-hynix/laboratorio.html", anim_shell="on") }}

**Research cut-off · 22 December 2026**

A factory can improve productivity at its slowest operation by 31% and deliver just 5% more units to customers. All it takes is for the equipment receiving those parts to have little spare capacity. Speeding up the first operation moves the queue somewhere else.

SK hynix offers an unusual opportunity to explore that difference. In May 2025 Seungyong Doh, vice president and head of digital transformation, reported a 31% increase in productivity in processes that had suffered bottlenecks and a 21% improvement in manufacturing yield. He was discussing the system developed to produce high bandwidth memory, known as HBM. The 5% delivery figure in the opening example is fictional. It does not appear in the interview. [SK hynix interview with Seungyong Doh](https://news.skhynix.com/en/sk-hynix-vp-seungyong-doh-awarded-bronze-tower-order-of-industrial-service-merit/).

{{ include_html("snippets/analisis-de-empresas/apac/sk-hynix/cola.html", anim_shell="on") }}

What happens between a machine’s output and delivery to the customer matters because SK hynix plays two roles in AI investment. It sells a component that computing systems need and uses AI tools to develop and manufacture that component. A sales increase can reflect demand for the former even while the contribution of the latter remains difficult to quantify.

## The demand for memory in the accounts

HBM stacks several dynamic memory chips, or DRAM dies, vertically to move data at high speed. SK hynix explains that the customer receives the memory before packaging is complete and integrates it with logic chips such as a GPU. The delivery schedule also matters to the next manufacturer, which needs the components available to complete the assembly. [SK hynix on structure and packaging](https://news.skhynix.com/en/sk-hynix-vp-seungyong-doh-awarded-bronze-tower-order-of-industrial-service-merit/).

In 2025 SK hynix generated KRW 97.15 trillion in revenue and KRW 47.21 trillion in operating profit. The previous year it reported KRW 66.19 trillion and KRW 23.47 trillion respectively. The company calculates growth of 47% in revenue and 101% in operating profit. HBM sales more than doubled. The company also describes demand for conventional server memory and storage drives for data centres. [Full-year 2025 results](https://news.skhynix.com/en/sk-hynix-announces-fy25-financial-results/).

{{ include_html("snippets/analisis-de-empresas/apac/sk-hynix/ventas.html", anim_shell="on") }}

A number from the third quarter of 2026 gives some sense of how quickly the business changed. In those three months alone the company reported revenue of KRW 104.62 trillion. That is about KRW 7.47 trillion more than in the whole of 2025. It highlighted sales of server DDR5 and a rise in HBM4 shipments. Reporting on 28 October, the company expected HBM4 to overtake HBM3E in both volume and revenue in the fourth quarter. That last statement was a forecast. [SK hynix third-quarter 2026 results](https://news.skhynix.com/en/q3-2026-business-results/).

Comparing a quarter with a year illustrates scale here. To calculate year-on-year growth I would use two periods of equal length. To assess the factory I would go a step further and ask for units shipped, price and order mix by product. The price of memory and the number of parts a line can finish in an hour respond to different forces.

### What 54 trillion won buys

On 7 August 2026 [SK hynix announced approval for two investments](https://news.skhynix.com/en/fab-facility-investment-2026/). The board allocated 35.2 trillion won to Y2 in Yongin for DRAM and 19.1 trillion to M17 in Cheongju for NAND. The Yongin budget even includes the building that houses staff services. That detail matters to anyone trying to add up worldwide AI spending from manufacturers’ announcements.

{{ include_html("snippets/analisis-de-empresas/apac/sk-hynix/inversion.html", anim_shell="on") }}

I would make two adjustments to that tally. One concerns timing. The board authorised a construction project with payments to follow as work progresses. The other concerns what the money buys. The company may build a fab because it expects stronger demand for AI memory and also procure a quality prediction system for the line. The price of the entire building tells us very little about what the company paid for that system. The published figures do not isolate that bill.

In the United States, [the Indiana groundbreaking](https://news.skhynix.com/en/groundbreaking-ceremony-in-indiana/) provides an even more useful timeline. On 28 August the company put expected investment in the advanced packaging project above 4 billion dollars. It expected the cleanroom to open by October 2028 and volume production to start in the second half of 2029. In between, the installed tools will have to work together and produce parts a customer will accept.

In that interval I would judge the team on how quickly it can reproduce a result. If the first tool meets specification on a Monday and the second takes three more weeks, the latter date matters for delivery planning. A system able to spot the difference on the first shift could be valuable even if neither tool ran any faster once calibrated.

## The decision to reuse a line

Doh explained that demand for HBM and other stacked memory products rose faster than urgent equipment investments could accommodate. The manufacturing and digital transformation teams adapted machines that already existed on packaging lines. That gave them a hybrid system with more flexibility. [SK hynix on the hybrid system](https://news.skhynix.com/en/sk-hynix-vp-seungyong-doh-awarded-bronze-tower-order-of-industrial-service-merit/).

The change means coordinating work that happens before and after the wafer is complete. The company mentions integrated scheduling across both stages and transport controls to reduce vibration. It also describes AI task automation and virtual measurement to monitor quality. Together these initiatives span equipment, logistics, software and organisation. The 31% figure applies to specific processes within that effort. The interview leaves open how much each individual measure contributed. [Manufacturing initiatives described by SK hynix](https://news.skhynix.com/en/sk-hynix-vp-seungyong-doh-awarded-bronze-tower-order-of-industrial-service-merit/).

{{ include_html("snippets/analisis-de-empresas/apac/sk-hynix/flujo.html", anim_shell="on") }}

**A 5Sigmas example.** Imagine a line that prepares 100 units an hour, tests 105 and can ship 140. In steady operation at most 100 units leave each hour. After the first station’s capacity rises to 131, testing limits output to 105. If the first station continues working at full capacity and there is room for storage, 26 units accumulate ahead of testing in one hour.

There are two possible responses. The factory could send more batches to another compatible test station. It could also devote some of the freed time on the first machine to a different product. The second option might leave HBM shipments at 105 per hour and still improve the financial outcome. Measuring that effect means identifying which other orders used the available time and which orders were displaced.

### Twelve floors in the space of eight

The problem is easiest to see from the side. In 2024 [SK hynix announced volume production of twelve-layer HBM3E](https://news.skhynix.com/en/sk-hynix-begins-volume-production-of-the-world-first-12-layer-hbm3e/). Twelve 3 GB chips stored 36 GB within the thickness of the earlier eight-layer stack. As silicon gets thinner, a slight bend can make bonding the layers harder. The company credited part of the solution to its Advanced MR-MUF process, which fills the gaps between chips and limits pressure during assembly.

[Samsung had unveiled a 36 GB memory product that same year](https://news.samsung.com/global/samsung-develops-industry-first-36gb-hbm3e-12h-dram) under the same height constraint. Its account focuses on an insulating film applied with heat and pressure. A buyer choosing between suppliers could request samples of both products, assemble them into its own module and put them through the same load and cooling cycle. The buyer cares how many complete modules stay within specification after the test. The releases cover a design and a production milestone at different times. They cannot establish a reliability ranking.

The customer relationship is changing too. In [the HBM4 development agreement with TSMC](https://news.skhynix.com/en/sk-hynix-partners-with-tsmc-to-strengthen-hbm-technological-leadership/), SK hynix explained that it had used its own technology for the base die through HBM3E. The plan was to use TSMC’s logic process to pack more functions into that die. If a function serves a single buyer, I would ask for a contractual deadline for volume changes. A custom stack can command a higher price and prove much harder to redirect if the buyer postpones an order.

## A yield percentage needs a starting point

When Doh describes a 21% improvement in yield, the interview gives neither the initial and final rates of good parts nor the exact calculation method. The distinction matters to anyone trying to translate the figure into units available for sale.

{{ include_html("snippets/analisis-de-empresas/apac/sk-hynix/calidad.html", anim_shell="on") }}

Suppose that of every thousand units tested, 700 pass the first time. A relative improvement of 21% would take that number to 847. An increase of 21 percentage points would take the rate from 70% to 91%, or 910 units. The difference is 63 units per thousand attempts. Both scenarios are illustrative. Neither represents a starting rate disclosed by SK hynix.

Even with both actual rates, I would check whether the measurements were taken at the output of the same stage. Multiplying the productivity improvement directly by the yield improvement can count some parts twice if productivity is already defined as good units per hour. A record of batches started, passed first time, reprocessed and finally shipped would resolve that question.

### The other 21% at SK hynix

In January 2023 [the company described using Gauss Labs’ Panoptes VM](https://news.skhynix.com/en/gauss-labss-ai-based-virtual-metrology-solution/) to deposit thin films on wafers. From tool signals including pressure and temperature, the system estimated film properties such as thickness and refractive index. Combining these predictions with advanced process control, SK hynix reported an average 21.5% reduction in variability.

Imagine two lines where the spread of film thickness declines equally. On one, almost all films already fell within tolerance and few parts are rescued. On the other, the distribution was close to the upper limit and many more now pass. There is a third possibility. An adjustment moves mean thickness out of tolerance and the machine starts producing the wrong film with remarkable consistency.

That is why I would keep the measurement histogram alongside the limits and actual rejects. The 21.5% published in 2023 and the 21% Doh cited for manufacturing in 2025 answer different questions. We do not even know what fraction of wafers in the first case went into stacked memory.

## AI infrastructure for building AI components

On 30 October 2025 NVIDIA announced a project with SK Group to build infrastructure featuring more than 50,000 GPUs. It put planned completion of the first phase in late 2027. Within the announcement it described an initial deployment of more than 2,000 RTX PRO 6000 Blackwell GPUs for work including factory simulations, SK hynix semiconductor manufacturing and internal assistants. [NVIDIA on the scope and timing of the partnership](https://nvidianews.nvidia.com/news/sk-group-ai-factory).

<figure>
  <img src="/assets/images/sk-hynix/contexto.jpg" width="1280" height="992" loading="lazy" decoding="async" alt="staff working in a semiconductor manufacturing cleanroom">
  <figcaption>Context photograph. Semiconductor manufacturing cleanroom catalogued by NASA Glenn Research Center. Staff work in a microfabrication environment.<br><small><a href="https://commons.wikimedia.org/wiki/File:Clean_room.jpg">Uploaded by Duk 08:45, 16 Feb 2005 (UTC)</a> · <a href="https://creativecommons.org/publicdomain/mark/1.0/">Public domain</a></small></figcaption>
</figure>

{{ include_html("snippets/analisis-de-empresas/apac/sk-hynix/gpu.html", anim_shell="on") }}

The group project includes other activities. Assigning all 50,000 GPUs to one memory fab would overstate its scope. Timing matters too. The interview about the advances in the hybrid system appeared almost six months before the NVIDIA announcement. Presenting the infrastructure announced in October as the proven cause of the improvements described in May would get the sequence wrong.

To examine a digital twin of a plant I would start with a specific decision. Before a shift starts, the team needs to allocate three batches across machines that also handle other products. I would save the plan the team would have chosen and the alternatives proposed by the simulator using the same information. At the end of the shift I would compare predicted times with what happened, including the wait ahead of testing.

### The first wafer after maintenance

The Panoptes team [described two ways in which the data can change](https://news.skhynix.com/en/gauss-labss-ai-based-virtual-metrology-solution/). Tool condition evolves with use and can shift abruptly during maintenance. The system supports automatic updates, an attractive way to track gradual drift. After a component replacement, I would ask quality engineers to specify the physical measurement needed before accepting a new relationship between sensor readings and product.

{{ include_html("snippets/analisis-de-empresas/apac/sk-hynix/decision.html", anim_shell="on") }}

The example poses a choice that seldom shows up in financial results. Stopping at the warning leaves three wafers to check. Waiting until the end of the lot leaves eighteen. The extra fifteen could all be sound. If the warning repeats at every cold start and every sample passes, the cost of reacting early will show up in time lost at each restart.

In February 2026 [SK hynix and Gauss Labs outlined another use in photolithography](https://news.skhynix.com/en/sk-hynix-and-gauss-labs-present-ai-based-semiconductor-virtual-metrology-research-at-spie-al-2026/). When aligning successive circuit layers, the displacement of one relative to the preceding layer matters. With GRACE the team could estimate how much each variable contributed to a prediction of that misalignment. That can help decide what to inspect first. To trace the cause to a tool and authorise a process change, a technician still needs to reproduce the deviation or check it against reference equipment.

## Where I would look for a return

I would follow several weeks of comparable orders and record good parts delivered on time, equipment hours, work in progress and reprocessing costs. I would separate days when the product changed from those when only the schedule changed. Where the simulator recommended reallocating a machine, I would include the cost of delaying the orders that had occupied that shift.

The question I would leave with the factory manager is how many additional orders left on time with the same equipment and what had to be sacrificed to achieve that. In a plant where every machine has work, finding a spare hour is useful. Knowing which machine can use that hour to change a delivery can be worth a great deal more.

I would price the two choices using the history of similar alerts. Suppose two out of ten comparable starts involved a fault and in both cases all fifteen additional wafers would have been lost. At a loss of one million won per wafer, early stops would have saved thirty million across all ten starts. That strategy can absorb up to three million in average incremental cost per stop before using up the benefit. The figures are illustrative.

The estimate changes once the fab can recover material. If ten of the fifteen can be saved and reworking each costs one fifth of the loss, damage per incident falls to seven million. The average ceiling drops to 1.4 million per stop. That is why I would follow the lot until accounting closes the recovery record. A correct warning can be too expensive to act on immediately.

## The lot waiting for a retest

Diagnostics at [Advantest](https://www.advantest.com/en/products/software-solutions/acs/ad/) offer a way to locate abnormal retesting at a test station. Suppose scheduling feeds that station earlier and retesting suddenly increases. Product mix may have changed, long-held lots may have arrived or a contact may have deteriorated. Attributing the entire queue to the new schedule would hide those alternatives.

I would retain a small sample of lots the model cleared. If only alerts get checked, the dashboard may show steadily improving accuracy while a new fault leaves the station unnoticed. I would rotate that sample across chambers and shifts with a specific allocation for first runs after service. The monthly report would identify misses found through that review and name the person who authorised renewed use of the prediction.

## The order with a shipping deadline

For an order shipping anyway, earlier departure saves rush fees or penalties. Full memory pricing matters only for a lost sale and even then manufacturing costs come out. The simulation covers expedited shipping alone.

{{ include_html("snippets/analisis-de-empresas/apac/sk-hynix/contraste-economico.html", anim_shell="on") }}

At 3,400 units the surplus is eight million won. If the carrier bills full pallets and removed charges cover only 2,800 units, the shortfall is four million. I would reconcile shipping notes with freight invoices before claiming savings.

## Yield before adding capacity

SK hynix attributed 31% higher productivity in bottleneck processes and a 21% yield improvement to its smart-factory system. [The corporate interview](https://news.skhynix.com/en/sk-hynix-vp-seungyong-doh-awarded-bronze-tower-order-of-industrial-service-merit/) gives neither the baseline rate of good units nor output by line. To decide whether to buy another machine, a factory needs to convert yield into saleable units per shift.

{{ include_html("snippets/analisis-de-empresas/apac/sk-hynix/umbral-operativo.html", anim_shell="on") }}

Assume a line processes 1,000 units per shift and its baseline accepted yield is 80%. That produces 800 good units. The chart tests three hypothetical yields. It does not estimate SK hynix yield or interpret its reported 21% as percentage points. The distinction matters: a 21% relative gain on 80% would be 96.8%, while adding 21 points would reach an impossible 101%.

In the conservative case, yield rises from 80% to 84%. The line produces 840 accepted units, 40 more than before. If incremental demand is 30, the manager can cover it without reserving equipment, provided late failures and cycle time do not rise. The calculation turns a rate into usable capacity and can be checked against firm orders.

At 90%, 900 good units emerge, an increase of 100. If the order needs 150 extra units, 50 are still missing. The plan may justify reallocating a shared machine or moving maintenance, but not necessarily buying equipment. The decision depends on the actual bottleneck and sustained rate, not one unusually good shift.

At 76%, only 760 units pass, 40 fewer than baseline. The factory should contain the lot, locate defects and review recipe, transport and equipment condition before increasing output. Producing more gross units at lower acceptance can raise cost and overwhelm inspection without meeting the shipment.

Measurement must define yield as units passing a specific quality criterion divided by units processed at the same stage. Log line, product, shift, lot, reused equipment, scrap, rework and volume to compare equivalent cohorts. Separating yield from throughput avoids crediting the same change with both speed and quality. SK hynix’s interview links its figures to HBM sales but publishes no operational table.

Capacity reservation should require a sustained signal across several lots and committed demand. If additional good units cover the order reliably, defer the purchase and monitor. If yield falls or output misses requirements, correct the process or activate alternative capacity. A percentage alone cannot authorize investment without a shared baseline, period and definition.

## Virtual metrology before expanding HBM capacity

The memory-production queue does not end when a die leaves front-end processing. In HBM, each stack must survive electrical test, packaging, thermal validation and certification in the accelerator that will use it. In its [technical vision presented at IEDM 2026](https://news.skhynix.com/en/keynote-speech-in-iedm-2026/), SK hynix says AI must verify its own results and that SOPs and relationships among process data need definition before use on the production floor. That matters more than replacing one measurement with another if an engineer cannot reconstruct the output.

The company [shipped 12-layer HBM4E samples to customers in June 2026](https://news.skhynix.com/en/sk-hynix-ships-samples-of-12-layer-next-gen-hbm4e-2/) on schedule, with a maximum speed of 16 Gbps per pin and a stated 17% improvement in heat resistance versus HBM4. These remain samples. The scale decision depends on customer certification and behavior in a GPU system, not an isolated component spec. Application testing can take time because the product must validate multiple load and temperature conditions.

In its [second-quarter 2026 results](https://news.skhynix.com/en/q2-2026-business-results/), SK hynix reported record sales and profit and said HBM4E sample shipments were completed in the first half, while capacity would expand in phases with demand. A capital decision should not confuse one strong quarter with permanent orders. The [16-layer, 48 GB HBM3E proposal](https://news.skhynix.com/en/sk-hynix-announces-16-layer-hbm3e-at-sk-ai-summit-2024/) had to solve stacking and warpage control and remained in development when announced. Later, [CES 2026 showed 16-layer, 48 GB HBM4 also under development](https://news.skhynix.com/en/sk-hynix-showcases-next-generation-ai-memory-innovations-at-ces-2026/), keeping schedule and validation risk visible.

The alternative to building capacity before certification is reserving shared shifts and prioritizing the product that first reaches specification. Expansion makes sense if accepted orders exceed stable tool output for several cycles and samples pass system tests without rework. If certification is the queue, another tool will not speed it up. I would measure time from sample shipment to acceptance, package yield, thermal rework and conforming deliveries. Only when those measures improve together would I justify more capacity or repeat the recipe on another line.

Customer qualification can remain a long queue even when initial performance meets specification. An accelerator system may impose power, cooling and error-rate limits unlike the supplier’s bench test. I would keep reference lots to separate variation in the stack, memory and customer board. If failures cluster as temperature rises, fix the stack before assigning more capacity. That is an alternative to accelerating the next generation while the prior one still creates returns. A clear measure would be the share of samples converted to volume orders without a design change, together with failure rates under sustained load.

## When to reserve the next machine

The scheduler would log decisions to wait for full batches and which orders took priority. Quality would follow lots through final acceptance. If advancing HBM delays other memory with larger penalties, I would reschedule by the cost of missing each order.

The decision to expand capacity depends on how long the queue lasts. If it clusters in the week a buyer changes design, I would reserve shared test shifts during the transition. If it persists across products even after removing avoidable repeats, I would compare the cost of another station with the margin on orders turned away. If the queue disappears as demand softens, I would try to reuse the tool for another memory product before committing capital.

At the next earnings presentation I would look for the interval between a generation’s first HBM lot and the first regular deliveries accepted by a customer. By then the company will have had to solve the stack, factory and partner coordination problems together. Shortening that entire sequence would offer the most convincing evidence for repeating the investment at another site.
