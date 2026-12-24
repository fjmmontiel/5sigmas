---
title: Ambev · Two beers, one average and two energy bills
seo_title: Ambev · Two beers, one average and two energy bills
description: Ambev’s supplier reports a 4% fall in energy use. A comparison per litre shows what else a brewery needs to know to assess the saving.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Supplier iSystems says its AI adjusts 77 machines in Ambev’s brewing process.
- It reports a 76% fall in the standard deviation of process temperature.
- What changes when the brewery makes the same volume with the same recipe?
---

# Ambev · Two beers, one average and two energy bills

**Research cut-off · 22 December 2026**

Across four readings, one thermometer shows 19, 21, 19 and 21 degrees. Another shows 16, 24, 16 and 24. Both average 20 degrees. If the shift manager sees only the average, the tanks look identical.

This is an arithmetic example. Real temperatures depend on the brewing stage and recipe. At Ambev, a desire to reduce energy use led the group to work with automation company iSystems. The supplier chose to tell the story through the stability of process temperature. [iSystems industrial case study](https://isystems.ai/case/ambev/).

{{ include_html("snippets/analisis-de-empresas/latam/ambev/media.html", anim_shell="on") }}

## How much Ambev sells

The Brazilian company produces and sells beer and non-alcoholic drinks. It sold about 175.83 million hectolitres across its markets in 2025, down from 181.92 million in 2024. A hectolitre is a hundred litres. That puts group sales at around 17.58 billion litres for the year. [2025 Form 20-F, sales volumes](https://www.sec.gov/Archives/edgar/data/1565025/000129281426000640/abevform20f_2025.htm).

Net sales fell 1.4%, from R&#36;89,452.7 million to R&#36;88,242.5 million. Volume shrank 3.3% while net revenue per hectolitre rose 2.1% to R&#36;501.9. The difference between the two rates helps explain why revenue held up better than litres sold. [Annual results](https://www.sec.gov/Archives/edgar/data/1565025/000129281426000640/abevform20f_2025.htm) and [Ambev historical figures](https://ri.ambev.com.br/visao-geral/destaques-financeiros/).

{{ include_html("snippets/analisis-de-empresas/latam/ambev/volumen.html", anim_shell="on") }}

Beer sold in Brazil accounted for R&#36;40,230.6 million. Even this figure, closer to the plants in the case study, covers the entire Brazilian beer business. To assess one compressor, we would have to identify the precise lines it cools. [Brazil sales breakdown](https://www.sec.gov/Archives/edgar/data/1565025/000129281426000640/abevform20f_2025.htm).

## From the thermometer to the equipment

According to iSystems, its Leaf software uses AI to control process variables across 77 machines including boilers, evaporators and refrigeration compressors. It analyses hundreds of data points every second and sends commands to the equipment in real time under predefined rules. [Supplier description](https://isystems.ai/case/ambev/).

Consider a line that suddenly receives more hot liquid. A controller that reacts late may overcool it just as the flow drops again. To check whether the system anticipates the change, we would want three traces on a shared clock. One for the incoming flow, one for the command sent to the equipment and one for the resulting temperature.

{{ include_html("snippets/analisis-de-empresas/latam/ambev/control.html", anim_shell="on") }}

## What fell by 76%?

The supplier reports a 76% reduction in the standard deviation of process temperature and a 4% drop in energy use. A starting standard deviation of two degrees would fall to 0.48 degrees at that rate. The average could stay exactly where it was. [Results reported by iSystems](https://isystems.ai/case/ambev/).

{{ include_html("snippets/analisis-de-empresas/latam/ambev/dispersion.html", anim_shell="on") }}

The public case study leaves questions about which plants and dates were compared, the mix of recipes and the litres produced. Applying 4% to Ambev’s entire annual energy bill would be risky. Output from the equipment studied and group sales cover different populations.

Ambev already reports another resource per unit of output. [Its account of water use](https://www.ambev.com.br/sites/g/files/wnfebl10941/files/2024-06/Relato%CC%81rio-Anual.pdf#page=68) puts the 2023 average at 2.37 litres per litre of beverage. The measure spans more production than the batches studied by the control supplier. I would use it as an example of how to publish a comparable series without using the average to estimate consumption on one line.

For a plant decision I would ask maintenance to reconcile cleaning cycles and quality staff to identify released batches. A schedule grouping similar recipes may require fewer washes. I would repeat the comparison holding production sequence fixed. If the saving disappears, plant scheduling deserves some of the budget earmarked for the controller.

## The finished-litre test

Start with a line using a hundred units of energy to make a hundred litres. If energy falls to 96 and production holds steady, each litre takes 4% less energy. If output also falls to 96 litres, energy intensity is unchanged. At just 90 litres, it rises by about 6.7%.

{{ include_html("snippets/analisis-de-empresas/latam/ambev/litros.html", anim_shell="on") }}

I would compare batches of the same recipe and size at a similar inlet temperature. Count litres that pass quality control and include the cost of reprocessing a batch. Once the temperature settles, how many more litres make it into bottles on the same energy budget?

## When brewing coincides with cleaning

The chilled-water circuit documented by [TSMC](https://esg.tsmc.com/en-US/articles/371) isolates a particular use. At a brewery the main meter may also cover cleaning between recipes. If batching production reduces cleaning cycles, part of the saving comes from order sequence. I would compare production, changeover and standby energy before crediting the controller.

## The part of the bill driven by use

The supplier can observe steadier temperatures without seeing the plant’s contract. I would distinguish minimum-purchase agreements from contracts billing every MWh. This example assumes the entire reduction translates into purchases avoided.

{{ include_html("snippets/analisis-de-empresas/latam/ambev/contraste-economico.html", anim_shell="on") }}

At 150 MWh the surplus is 15,000 reais. If forty fall within a minimum the plant still pays, the remaining 110 recover just 55,000. Contract renewal timing could decide which brewery goes first.

## Tasting after the change

Quality would retain batches from both settings with matching recipe and age. I would compare rejections, rework and filling yield. If foam reduces usable litres, the relevant measure is energy per litre shipped. A tank finishing earlier may transfer volume recovery costs to packaging.

## The first month without the supplier

I would repeat measurement once local staff take over adjustments. Intervention logs would show whether ongoing support is needed to preserve stability reached at commissioning.
