---
title: Foxconn Industrial Internet · Defect or reflection?
seo_title: Foxconn Industrial Internet · Defect or reflection?
description: FII describes optical inspection with AION. We calculate how false alarms and missed defects affect the cost of checking a circuit board.
lang: en
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Foxconn Industrial Internet describes its AION AI platform.
- Its applications include automated optical inspection.
- In the example, only one in six parts referred for review has a defect.
---

# Foxconn Industrial Internet · Defect or reflection?

A photograph of a circuit board shows a bright spot on a solder joint. Move the light and the spot moves too. The board is unchanged. If every rejected board in a training set was photographed under one lamp and the good boards under another, a detector could learn which lamp was used.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/luz.html", anim_shell="on") }}

That hypothetical failure explains my interest in how Foxconn Industrial Internet (FII) organises inspection data. A camera can capture thousands of images per shift. Getting a reliable verdict for each image and making the examples representative of the next production line is a separate job.

## What AION offers and what the factory has measured

In its [AION announcement](https://panel.fii-foxconn.com/m/xwzx/226.html), FII describes an AI services platform with low-code development tools, monitoring and deployment options across servers and cloud services. Automated optical inspection is one of the applications it identifies. Its [2025 sustainability report, page 74](https://panel.fii-foxconn.com/static/upload/2026/06/30/202606302260.pdf#page=74), lists this form of inspection as a way to reduce missed defects and make visual checks more consistent.

A factory could use the platform to prepare image sets, train versions and distribute an approved model. Evidence for one line would include the deployed version, date, products covered and defects found later at other stations. The two publications do not provide that chain of evidence for the solder joint in our example.

## Manufacturing revenue and inspection costs

[FII reported](https://panel.fii-foxconn.com/static/upload/2026/06/30/202606302260.pdf#page=6) 2025 revenue of 902.887 billion yuan and total assets of 456.224 billion. The first figure covers sales over a year and the second measures resources at a point in time. Neither gives the contribution of an inspection camera or the investment in AION. The boundary of the listed FII business matters when reading figures from other Foxconn companies.

[Page 72 of the report](https://panel.fii-foxconn.com/static/upload/2026/06/30/202606302260.pdf#page=72) gives R&D investment of 11.151 billion yuan for the year and a cumulative 21.78 billion under the programme beginning in 2024. The commitment exceeds 50 billion over five years. FII discusses these figures in the context of clean technology and sustainable products. Booking the amounts as dedicated AI spending or adding the annual figure to the cumulative amount would overstate the case.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/presupuesto.html", anim_shell="on") }}

## The test I would hold back

If a board passes under the camera four times, a random split of photographs might leave three shots in training and the fourth in evaluation. The detector will already have seen the geometry, scratches and colour of the same object. I would start by keeping all shots from each serial number together.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/linea.html", anim_shell="on") }}

I would then reserve an entire line with its own lighting and a batch from a different supplier. Two inspectors would classify a sample separately and retain disagreements. An area neither can resolve from a photograph needs another check, such as an electrical test where appropriate. Forcing a label would turn an instrument limitation into a training error.

## The paradox of a low defect rate

Suppose a shift produces a thousand parts and ten have defects. The system catches nine and misses one. Among the 990 good parts, it flags 45 by mistake. It catches 90% of defective parts, yet only one in six parts sent for review has a defect. Both rates describe the same shift.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/cola.html", anim_shell="on") }}

At two minutes per check, the queue takes 108 minutes to clear. A stricter rule that catches eight defects and flags twelve good parts would require forty minutes of review. It saves 68 minutes at the cost of one additional missed defect. These figures illustrate how to choose the threshold between acceptance and review.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/umbral.html", anim_shell="on") }}

Value one minute of inspection at one yuan. If the extra defect surfaces at the next station and costs twenty yuan to fix, the balance improves by 48. If it reaches the customer and costs 500 yuan, the balance deteriorates by 432. The difference is where the bad part comes to light.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/coste.html", anim_shell="on") }}

I would separate critical defects from cosmetic marks before running that calculation. A rule that saves minutes by accepting risks incompatible with the product specification belongs outside the economic comparison. I would also follow a sample of accepted parts to final testing to find failures the detector never sent to review.

I would extend AION to another line only after repeating the result with a different camera, batch and shift. If moving one lamp floods the review queue, I would spend the first budget on stabilising lighting and labelling another sample. More computing capacity would leave the original ambiguity in place.
