---
title: PDD Holdings · What is a second strawberry harvest worth?
seo_title: PDD Holdings · What is a second strawberry harvest worth?
description: Pinduoduo organised a growing trial with AI. We compare strawberry weight, fruit sold and the cost of repeating the harvest.
lang: en
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Pinduoduo reported an average of 6.86 kg of strawberries for the four technology teams.
- Its models linked water, fertiliser and climate.
- After the sale, how much is left per kilo after paying for energy?
---

# PDD Holdings · What is a second strawberry harvest worth?

When Pinduoduo’s competition ended, the four technology teams had harvested an average of **6.86 kilograms** of strawberries. The three teams of growers averaged **2.32 kilograms**. The next morning a grower faced a harder decision. Was it worth paying for the system to try to repeat that performance in another greenhouse?

[Pinduoduo’s December 2020 release](https://www.globenewswire.com/de/news-release/2020/12/16/2145844/0/en/technology-beats-humans-at-growing-strawberries-in-pinduoduo-smart-agriculture-competition.html) put the technology teams’ advantage at 196% by weight and 75.5% on return on investment. [FAO, the technical adviser](https://www.fao.org/china/news/detail/Smart-Agriculture-Competition-2021-calls-for-international-participants/en), also reports the weight comparison. During that four-month trial the teams differed in how they observed the plants, made decisions and acted on them. A grower could buy those capabilities separately.

{{ include_html("snippets/analisis-de-empresas/apac/pdd-holdings/cosecha.html", anim_shell="on") }}

## Why would a platform sponsor a growing trial?

PDD Holdings operates Pinduoduo and Temu. In [Item 5 of its 2025 annual report](https://www.sec.gov/Archives/edgar/data/1737806/000110465926050727/pdd-20251231x20f.htm), the group reported revenue of 431.846 billion yuan, up from 393.836 billion a year earlier. Online marketing services and other revenue accounted for 217.783 billion. Transaction services contributed another 214.063 billion. Those figures measure group revenue from services. A merchant records the full selling price of a box of strawberries in a different set of accounts.

{{ include_html("snippets/analisis-de-empresas/apac/pdd-holdings/cuentas.html", anim_shell="on") }}

A grower can harvest more fruit and earn less if neighbouring farms all pick in the same week. A platform might benefit from a steadier supply that helps merchants fulfil orders. Testing that proposition would mean matching expected output by area and cultivar to orders delivered on time, returns and incentives. The consolidated accounts leave that link open.

Consider two farms with identical monthly output. One ships every Monday. The other ships everything in the final week. With standing weekly orders, the latter could run short before the peak and then pay to dispose of fruit. Picking dates become a commercial variable.

## Between the camera and the valve

The winning team, CyberFarmer.HortiGraph, organised grower expertise, historical cultivation records and image recognition in a knowledge graph. [The organisers](https://www.globenewswire.com/de/news-release/2020/12/16/2145844/0/en/technology-beats-humans-at-growing-strawberries-in-pinduoduo-smart-agriculture-competition.html) describe how the team combined that information with water, fertiliser and climate models. The technology teams also had automatic temperature and humidity controls. The growers made adjustments manually.

Suppose a sensor detects dry growing medium. A timer opens the valve on schedule. A threshold rule can bring watering forward. A model might advise waiting if it anticipates lower water demand. Both of the latter approaches depend on sensor placement and water reaching the plant.

{{ include_html("snippets/analisis-de-empresas/apac/pdd-holdings/riego.html", anim_shell="on") }}

A blocked emitter changes the diagnosis. A longer watering cycle could soak neighbouring plants while leaving the one that triggered the alert dry. A flow meter on the irrigation zone and an inspection of the emitter help distinguish a fault from changing demand. This matters for training too. Recording the incident as a water shortage could teach the model to prescribe longer cycles for mechanical problems.

To isolate the algorithm’s contribution I would compare beds with the same equipment, cultivar and planting date. Some would use rules agreed with the grower and others would follow the model. Each arm needs a separate irrigation circuit. A shared valve would carry a treatment decision into the control beds.

## How much can disappear between weighing and payment?

The reported 75.5% advantage is relative. Converting it to money would require the investment in each setup, the definition of return and the useful life assumed for sensors, lights and controls. A 75.5% improvement on a hypothetical 10% return would bring it to 17.55%. The release supplies no such 10% baseline.

**A 5Sigmas example.** A farm is considering equipment costing 12,000 yuan installed. It expects to pick an extra 500 kg per cycle. Each kilo sold contributes 12 yuan after packaging, transport and fees. Power, maintenance and alarm checks add 1,800 yuan per cycle. The example holds prices and sales of the existing crop constant.

{{ include_html("snippets/analisis-de-empresas/apac/pdd-holdings/venta.html", anim_shell="on") }}

Selling 80% of the extra crop brings in 4,800 yuan in contribution and leaves 3,000 after running costs. Four identical cycles repay the equipment. Selling half leaves 1,200 per cycle and stretches payback to ten cycles. At 30% the farm covers running costs but will never recoup installation if conditions persist.

{{ include_html("snippets/analisis-de-empresas/apac/pdd-holdings/plazo.html", anim_shell="on") }}

Useful life can decide the purchase. Six cycles with no residual value imply a further 2,000 yuan per cycle. Covering 3,800 yuan at 12 yuan contribution per kilo takes at least 317 extra kilos sold in each cycle. If a price decline leaves only eight yuan per kilo, the threshold rises to 475 kg. This simple calculation uses whole kilos and leaves out financing and taxes.

{{ include_html("snippets/analisis-de-empresas/apac/pdd-holdings/precio.html", anim_shell="on") }}

## Repeating the test in another season

The [2025 call published by FAO](https://www.fao.org/china/news/detail/Call-for-Applications-2025-DuoDuo-Smart-Agriculture-Competition/en) specified six months of trials with domestic strawberry varieties in a three-dimensional growing system. Teams were to build standardised facilities, use domestic hardware and software and consider profitability. These are specifications for a fresh test. Applying the 2020 result would mix different growing environments and time horizons.

On a commercial farm I would meter electricity at each level. An extra shelf can yield more per square metre of floor while using enough additional light to reduce margin per box. I would grade full-price fruit, discounted fruit and rejects separately, then wait for the final settlements and returns before closing the trial.

I would also log each manual override and the reason for it. If the farm needs the winning team’s agronomist to interpret images every morning, that time belongs in the cost of replication. A second cycle on another farm would help expose that dependency.

**My purchasing decision.** If simple rules match the model’s margin with fewer hours of supervision, I would keep the sensors and valves. I would pay for prediction once the advantage survives a different operator, a change of season and a deduction for every box that went unsold.
