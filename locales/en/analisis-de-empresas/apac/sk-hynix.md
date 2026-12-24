---
title: SK hynix · The memory waiting at the next machine
seo_title: SK hynix · The memory waiting at the next machine
description: How SK hynix changed its factories to meet demand for HBM and how to measure the number of finished units passing tests at the end of the line.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Its 2025 revenue reached KRW 97.15 trillion.
- The factory combined scheduling, AI automation and transport controls.
- Speeding up one stage can move the queue to the next.
---

# SK hynix · The memory waiting at the next machine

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

## The decision to reuse a line

Doh explained that demand for HBM and other stacked memory products rose faster than urgent equipment investments could accommodate. The manufacturing and digital transformation teams adapted machines that already existed on packaging lines. That gave them a hybrid system with more flexibility. [SK hynix on the hybrid system](https://news.skhynix.com/en/sk-hynix-vp-seungyong-doh-awarded-bronze-tower-order-of-industrial-service-merit/).

The change means coordinating work that happens before and after the wafer is complete. The company mentions integrated scheduling across both stages and transport controls to reduce vibration. It also describes AI task automation and virtual measurement to monitor quality. Together these initiatives span equipment, logistics, software and organisation. The 31% figure applies to specific processes within that effort. The interview leaves open how much each individual measure contributed. [Manufacturing initiatives described by SK hynix](https://news.skhynix.com/en/sk-hynix-vp-seungyong-doh-awarded-bronze-tower-order-of-industrial-service-merit/).

{{ include_html("snippets/analisis-de-empresas/apac/sk-hynix/flujo.html", anim_shell="on") }}

**A 5Sigmas example.** Imagine a line that prepares 100 units an hour, tests 105 and can ship 140. In steady operation at most 100 units leave each hour. After the first station’s capacity rises to 131, testing limits output to 105. If the first station continues working at full capacity and there is room for storage, 26 units accumulate ahead of testing in one hour.

There are two possible responses. The factory could send more batches to another compatible test station. It could also devote some of the freed time on the first machine to a different product. The second option might leave HBM shipments at 105 per hour and still improve the financial outcome. Measuring that effect means identifying which other orders used the available time and which orders were displaced.

## A yield percentage needs a starting point

When Doh describes a 21% improvement in yield, the interview gives neither the initial and final rates of good parts nor the exact calculation method. The distinction matters to anyone trying to translate the figure into units available for sale.

{{ include_html("snippets/analisis-de-empresas/apac/sk-hynix/calidad.html", anim_shell="on") }}

Suppose that of every thousand units tested, 700 pass the first time. A relative improvement of 21% would take that number to 847. An increase of 21 percentage points would take the rate from 70% to 91%, or 910 units. The difference is 63 units per thousand attempts. Both scenarios are illustrative. Neither represents a starting rate disclosed by SK hynix.

Even with both actual rates, I would check whether the measurements were taken at the output of the same stage. Multiplying the productivity improvement directly by the yield improvement can count some parts twice if productivity is already defined as good units per hour. A record of batches started, passed first time, reprocessed and finally shipped would resolve that question.

## AI infrastructure for building AI components

On 30 October 2025 NVIDIA announced a project with SK Group to build infrastructure featuring more than 50,000 GPUs. It put planned completion of the first phase in late 2027. Within the announcement it described an initial deployment of more than 2,000 RTX PRO 6000 Blackwell GPUs for work including factory simulations, SK hynix semiconductor manufacturing and internal assistants. [NVIDIA on the scope and timing of the partnership](https://nvidianews.nvidia.com/news/sk-group-ai-factory).

{{ include_html("snippets/analisis-de-empresas/apac/sk-hynix/gpu.html", anim_shell="on") }}

The group project includes other activities. Assigning all 50,000 GPUs to one memory fab would overstate its scope. Timing matters too. The interview about the advances in the hybrid system appeared almost six months before the NVIDIA announcement. Presenting the infrastructure announced in October as the proven cause of the improvements described in May would get the sequence wrong.

To examine a digital twin of a plant I would start with a specific decision. Before a shift starts, the team needs to allocate three batches across machines that also handle other products. I would save the plan the team would have chosen and the alternatives proposed by the simulator using the same information. At the end of the shift I would compare predicted times with what happened, including the wait ahead of testing.

## Where I would look for a return

I would follow several weeks of comparable orders and record good parts delivered on time, equipment hours, work in progress and reprocessing costs. I would separate days when the product changed from those when only the schedule changed. Where the simulator recommended reallocating a machine, I would include the cost of delaying the orders that had occupied that shift.

The question I would leave with the factory manager is how many additional orders left on time with the same equipment and what had to be sacrificed to achieve that. In a plant where every machine has work, finding a spare hour is useful. Knowing which machine can use that hour to change a delivery can be worth a great deal more.

## The lot waiting for a retest

Diagnostics at [Advantest](https://www.advantest.com/en/products/software-solutions/acs/ad/) offer a way to locate abnormal retesting at a test station. Suppose scheduling feeds that station earlier and retesting suddenly increases. Product mix may have changed, long-held lots may have arrived or a contact may have deteriorated. Attributing the entire queue to the new schedule would hide those alternatives.

## The order with a shipping deadline

For an order shipping anyway, earlier departure saves rush fees or penalties. Full memory pricing matters only for a lost sale and even then manufacturing costs come out. The simulation covers expedited shipping alone.

{{ include_html("snippets/analisis-de-empresas/apac/sk-hynix/contraste-economico.html", anim_shell="on") }}

At 3,400 units the surplus is eight million won. If the carrier bills full pallets and removed charges cover only 2,800 units, the shortfall is four million. I would reconcile shipping notes with freight invoices before claiming savings.

## When to reserve the next machine

The scheduler would log decisions to wait for full batches and which orders took priority. Quality would follow lots through final acceptance. If advancing HBM delays other memory with larger penalties, I would reschedule by the cost of missing each order.
