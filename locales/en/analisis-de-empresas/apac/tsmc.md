---
title: TSMC · The AI at work away from the chips
seo_title: TSMC · The AI at work away from the chips
description: How TSMC applied a neural network to chilled water at its fabs and how to test the estimate of 180 GWh in annual electricity savings.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- In 2025 it recorded US$122.42 billion in revenue.
- In 2019 TSMC added a neural network to its cooling controls.
- TSMC estimated combined electricity savings of 180 GWh a year.
---

# TSMC · The AI at work away from the chips

**Research cut-off · 22 December 2026**

Imagine a chip factory powering down a machine while it waits for the next batch of wafers. Its electricity meter drops straight away. In another room the system that removes heat from the factory also has less work to do. If the managers of both rooms report their savings separately, how do we work out which change deserves credit for what?

That question matters at Taiwan Semiconductor Manufacturing Company. While customers design processors to run AI models, TSMC itself has spent years using neural networks for a job few people outside the factory ever see. In February 2020 it reported deploying a chilled water control system at twelve 12-inch wafer fabs. It credited the system with annual electricity savings of 180 gigawatt-hours. [TSMC on the system and its rollout](https://esg.tsmc.com/en-US/articles/136).

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/frio.html", anim_shell="on") }}

The number twelve appears twice. One counts the fabs using the system in January 2020. The other gives the diameter of the wafers they handled. To compare that experience with a new plant we still need to know how much heat each installation removed and under what conditions.

## The scale of a business that builds to order

TSMC manufactures semiconductors from designs supplied by its customers. In 2025 the annual capacity of facilities managed by the company and its subsidiaries exceeded 17 million 12-inch equivalent wafers. The conversion expresses the capacity of facilities working with different diameters in a common unit. Actual output depends on how much of that capacity the company uses. [TSMC’s 2025 annual report](https://investor.tsmc.com/static/annualReports/2025/english/index.html).

The group recorded consolidated revenue of NT&#36;3,809.05 billion in 2025, up 31.6% from NT&#36;2,894.31 billion in 2024. In US dollars the company reported &#36;122.42 billion compared with &#36;90.08 billion, an increase of 35.9%. These are the same sales expressed in different currencies. Net income in 2025 was equivalent to US&#36;55.21 billion. [TSMC’s annual financial performance](https://investor.tsmc.com/static/annualReports/2025/english/index.html).

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/ventas.html", anim_shell="on") }}

Operating margin increased from 45.7% to 50.8% over that period. If we tried to explain the change in margin using electricity savings reported five years earlier, we would at least need the actual price of energy, evidence that the project continued, the set of fabs involved and the product mix. Even with those details, we would have to separate the other changes in costs and prices.

The mix moves quickly. In the third quarter of 2026 TSMC reported revenue of NT&#36;1,494.24 billion and net income of NT&#36;763.06 billion. Within wafer revenue, 2-nanometre processes contributed 8%, 3-nanometre 33%, 5-nanometre 28% and 7-nanometre 10%. Together they accounted for 79% of wafer revenue. The company uses that specific denominator for its technology breakdown. [Third-quarter results, 15 October 2026](https://pr.tsmc.com/english/news/3346).

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/nodos.html", anim_shell="on") }}

A wafer that requires more processing steps may spend longer in equipment. Comparing electricity per wafer without knowing the manufacturing route could penalise a plant for the type of order it receives. To evaluate the chilled water system I would start with a unit closer to the work it performs.

## What a neural network does in the water circuit

In a cooling loop, water picks up heat and is cooled again to repeat the journey. Knowing how much electricity the system uses solves only half the problem. The other half involves measuring how much heat it removes. In our example we would record water flow and the temperature difference between supply and return, alongside the electricity used by chillers and pumps.

TSMC’s account has two stages. In 2017 the company developed a control programme to improve how the chilled water system worked. In 2019 it introduced AI. The company says it used a neural network to model consumption and select operating parameters. It credited the system with an average efficiency improvement of 10% to 19%. [TSMC on the timing and operation of the controls](https://esg.tsmc.com/en-US/articles/136).

Aga Chuang, who TSMC identifies as the inventor of the algorithm, highlighted the challenge of introducing changes that could affect cleanroom stability and manufacturing yield. That is an important economic constraint. Saving electricity for an hour can be expensive if the number of chips that pass testing falls during the same hour. [Account published by TSMC](https://esg.tsmc.com/en-US/articles/136).

The first comparison I would request is with the control programme that already existed in 2017. Comparing the new configuration with a facility without any controls would give the neural network credit for some of the improvements the earlier engineering work already made possible.

## When a 10% efficiency gain saves less than 10%

**A 5Sigmas example.** Suppose a plant room removes 1,000 kWh of heat using 200 kWh of electricity. Each unit of electricity removes five units of heat. If that ratio improves by 10%, it reaches 5.5. Removing the same 1,000 thermal kWh now takes about 181.8 electrical kWh. At a constant price, the energy bill falls roughly 9.1%.

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/rendimiento.html", anim_shell="on") }}

There is a second way to express an improvement. If the chosen metric is electricity required per unit of heat removed, reducing that metric by 10% would bring consumption to 180 kWh. The difference between 180 and 181.8 comes from inverting the fraction. Before putting the 10% to 19% range into a spending forecast, I would ask TSMC for the precise definition of efficiency, the equipment covered and the distribution of test hours.

The estimate of 180 GWh a year also offers a useful sense of scale. Dividing by the twelve fabs in the announcement gives an arithmetic mean of 15 GWh per fab per year. That helps size the original project. To budget for a new plant I would look for a comparator with a similar thermal load, climate and equipment age.

## A comparison with lithography

In September 2025 TSMC described another programme, this time aimed at reducing energy use in extreme ultraviolet lithography equipment. The company reported a 44% cut in instantaneous power and, based on a pilot in a fab, estimated annual savings equivalent to 8% of the tool’s energy use. It also projected that the programme would accumulate 190 million kWh in electricity savings by 2030. [TSMC’s dynamic energy saving programme for lithography](https://esg.tsmc.com/en-US/articles/371).

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/horizonte.html", anim_shell="on") }}

Those 190 million kWh equal 190 GWh. The proximity to the 180 GWh figure for chilled water is deceptive. One figure accumulates projected savings through 2030 and the other was reported as a single year’s saving. We also lack information on whether demand on the cooling system changed during the hours when the tools drew less power. That brings us back to the two meters at the start.

## The test I would run in a fab

I would compare hours with similar outdoor temperature and humidity, equivalent thermal loads and a comparable production mix. I would separate the periods when the operating mode of the lithography machines changed. For each block I would compare electricity use across the whole circuit, cleanroom stability and the proportion of output that passed inspection. Where the plant uses a main meter and separate equipment meters, I would check that each saving is counted only once.

I would then assess the financial effect using the tariffs for those hours, including the cost of maintaining sensors and reviewing the model. The result I would look for fits into one question. How much does it cost to remove the same amount of heat without reducing usable output? That figure would help decide whether to extend the controls to the next fab.

## Two plants with the same meter

The operations centre described by [Midea](https://mbt.midea.com/global/news/six-major-products-of-midea-building-technologies-ranked-on-the-) connects energy, production and equipment status. In a chip fab I would also request tool heat-load changes. If a room slows during an upgrade, its water loop may need less cooling even with the previous controller. I would reserve weeks with matching production schedules.

## Pricing one additional gigawatt-hour

For a new plant budget I would take only incremental savings against the best conventional control available there. This exercise assumes a variable tariff of three Taiwan dollars per kWh with fixed charges unchanged. One GWh equals one million kWh.

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/contraste-economico.html", anim_shell="on") }}

Eight GWh leave a six-million surplus. If the contract saves only two dollars per kWh, eight GWh are worth sixteen million and the shortfall is two million. Applying the average bill rate would include charges the plant still pays.

## The peak demand week

Facilities would check service stability and the process team would review lots affected by any deviation. I would keep annual energy savings separate from contracted peak demand. Lower overnight use can improve the first without changing the capacity needed on the busiest afternoon.
