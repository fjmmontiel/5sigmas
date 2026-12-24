---
title: Cerro Verde · More ore and a hundred kilos less copper
seo_title: Cerro Verde · More ore and a hundred kilos less copper
description: Cerro Verde modelled the trade-off between ore throughput and copper recovery. How should we read the team's reported gain of up to 6.5%?
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- What if the plant speeds up but recovers a smaller fraction?
- In 2022, Cerro Verde explained how it used AI to study that balance.
- The authors describe recovery estimates every three hours.
---

# Cerro Verde · More ore and a hundred kilos less copper

**Research cut-off · 22 December 2026**

A concentrator processes a thousand tonnes of ore in one hour. Copper accounts for 0.5% of its weight, so five tonnes of the metal enter the plant. At 90% recovery, 4,500 kilos of copper end up in the concentrate.

Now we speed up the plant. It takes in 1,100 tonnes of the same grade, but recovery drops to 80%. Out come 4,400 kilos. In this hypothetical example, moving 10% more ore has cost the crew a hundred kilos of copper in an hour.

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/cobre.html", anim_shell="on") }}

## How much concentrate contributes

Peruvian miner Cerro Verde reported revenue of $4,728.3 million in 2025 and gross profit of $2,166 million. Revenue in 2024 had been $4,238.3 million. [Financial statements, PDF page 10](https://www.cerroverde.pe/pdf/Estados-Financieros-2025.pdf#page=10).

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/cuentas.html", anim_shell="on") }}

Copper concentrate contributed $3,885.3 million, about 82% of revenue. [Note 14, page 53](https://www.cerroverde.pe/pdf/Estados-Financieros-2025.pdf#page=53) reveals something that sales figures alone would miss. Pounds sold on that line fell from 874 million to 805 million while revenue rose. To assess the plant it helps to return to physical units.

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/ventas.html", anim_shell="on") }}

## Four opportunities per shift

In a [paper published in October 2022](https://revistamineria.com.pe/mineria/541/), Cerro Verde’s Hugo Escobar and Aldo Aliaga explained how they used machine learning to model the relationship between throughput and recovery. The team estimated recovery every three hours, four times per shift. It also found that the first concentrator was more sensitive to throughput changes than the second. [The authors’ technical account](https://revistamineria.com.pe/tecnico-cientifico/uso-de-inteligencia-artificial-en-la-optimizacion-de-la-produccion-de-concentrados-de-cobre-%E2%80%93-sociedad-minera-cerro-verde).

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/turno.html", anim_shell="on") }}

The authors describe output rising from roughly 32,000 pounds of copper an hour to about 34,000. They report gains of up to 6.5% during a project that also involved physical and operational changes. The two rounded averages imply 6.25%. The reported peak and the change between averages answer different questions. [Team results and conclusions](https://revistamineria.com.pe/tecnico-cientifico/uso-de-inteligencia-artificial-en-la-optimizacion-de-la-produccion-de-concentrados-de-cobre-%E2%80%93-sociedad-minera-cerro-verde).

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/planta.html", anim_shell="on") }}

To find out whether speeding up pays today, I would measure each concentrator separately. I would compare shifts working ore of similar grade and hardness and record which recommendations the operator accepted. How many extra pounds per hour did the plant recover after allowing for downtime?

## What comparison with Escondida reveals

In the Escondida collaboration documented by [BHP](https://www.bhp.com/es/news/media-centre/releases/2023/05/bhp-and-microsoft-use-ai-to-lift-escondida-copper-recovery), plant signals support recommendations to operators. At Cerro Verde the three-hour interval changes what I would ask of a model. If feed changes before the next estimate, even a good prediction for the previous block can lose its value. I would compare the actual interval between decision and feed change.

## The value of payable copper

A tonne of concentrate contains only some copper. I would price the change from settlement records with payable content, deductions and extra processing costs. The calculation uses additional payable copper tonnes against normal scheduling and holds sales terms fixed.

{{ include_html("snippets/analisis-de-empresas/latam/cerro-verde/contraste-economico.html", anim_shell="on") }}

At 160 tonnes margin after support reaches $18,000. A cost increase of $112.50 per tonne consumes it. I would check energy and reagents in accelerated intervals, including material treated again.

## When the sample arrives after shift change

The metallurgist would date sampling and laboratory results separately. I would preserve the reading actually available to the operator. A historical evaluation feeding in final assays can make recovery look predictable when nobody knew it at decision time.

## The tonne still in the circuit

When comparing shifts I would reconcile opening and closing intermediate inventory. Drawing down the circuit can raise concentrate output for hours without improving recovery from new feed. The next shift then has to rebuild inventory.

## A different ore campaign

I would reserve a campaign of different hardness to check recommendation stability. I would report known-ore results separately from time until useful advice resumes after transition.

## The limit of annual extrapolation

I would multiply observed gains by annual hours meeting comparable conditions. Scheduled downtime and periods with no production flexibility because of water constraints would be excluded even if estimates continue.

[Freeport’s technical report](https://www.fcx.com/sites/fcx/files/documents/operations/TRS-CerroVerde.pdf#page=53) gives a reason to question a site average. C1 has one comminution line, where rock is broken into smaller pieces. C2 has two and entered service in late 2015 with a design capacity of 240,000 tonnes a day. If a single line is unavailable for part of a shift, the mix of material processed across the site can change substantially. Before assessing a recommendation I would reconstruct which lines were available in each of the four intervals.

Suppose C1 recovers 80 of every hundred kilograms of copper it receives and C2 recovers 90. Equal copper inputs yield 85% overall. If C2 receives three quarters of the metal, recovery rises to 87.5% with each plant performing exactly as before. Reallocating feed can be an economic achievement in its own right. For an assessment of the team tuning each concentrator I would produce a second calculation holding the feed split constant.

One more boundary matters. [The site profile](https://www.fcx.com/operations/south-america) also lists leaching facilities with capacity of about 200 million pounds a year. I would keep that circuit on a separate line when reconciling project output with mine production. A capacity figure also tells us little about pounds actually produced during the trial hours.
