---
title: Hitachi · How a rolling mill learns to iron out a ripple
seo_title: Hitachi · How a rolling mill learns to iron out a ripple
description: Hitachi learns from rolling mill operators’ adjustments. JFE Steel put the system on its lines and joined Hitachi to offer it to other mills.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- AI links each correction to the shape of the sheet.
- JFE Steel introduced the system on its production lines in 2021.
- By 2024 the two companies offered the system with advice from JFE.
---

# Hitachi · How a rolling mill learns to iron out a ripple

**Research cut-off · 22 December 2026**

A strip of steel emerges between two rolls. Its centre looks flat, but one edge ripples. By the time the operator sees the defect, the first few metres have already passed. The value of a correction depends as much on timing as on getting the adjustment right.

In 2017 Hitachi [introduced a real-time control system](https://www.hitachi.com/en/press/articles/2017/10/1031c/) that learned from adjustments made by skilled operators. In 2021 JFE Steel brought it onto its production lines. In March 2024 [the two companies announced](https://www.hitachi.com/en/press/articles/2024/03/0326/) that they were offering the system to other steelmakers along with consulting services from JFE.

{{ include_html("snippets/analisis-de-empresas/apac/hitachi/tiempo.html", anim_shell="on") }}

## From industrial equipment to digital services

Hitachi works in power grids, rail and industrial systems. Its [consolidated revenue](https://www.hitachi.com/content/dam/hitachi/global/en/ir/media/smeet/157/invite/260527-3.pdf#page=7) rose from ¥9.78 trillion to ¥10.59 trillion in the year ended 31 March 2026. The company highlighted grid and railway performance in explaining that growth.

{{ include_html("snippets/analisis-de-empresas/apac/hitachi/escala.html", anim_shell="on") }}

Under the Lumada brand the company groups products and services that draw on equipment data and industrial expertise. According to the [business report](https://www.hitachi.com/content/dam/hitachi/global/en/ir/media/smeet/157/invite/260527-3.pdf#page=1), Lumada accounted for 40% of revenue and posted a 16% adjusted EBITA margin. Hitachi’s overall margin was 12.4%. Lumada covers much more than AI for rolling mills.

{{ include_html("snippets/analisis-de-empresas/apac/hitachi/lumada.html", anim_shell="on") }}

## Who picks the actions worth imitating

[JFE describes DL-ASC](https://www.jfe-steel.co.jp/en/products/solution/data-science/04-deep-learning.html) as selecting operator actions that meet the required shape and quality. That selection is a product decision with business consequences. If two specialists achieve the same finish and one slows the mill down, choosing solely on final shape may teach an expensive response.

To audit examples I would group coils by grade, width and initial roll condition. Within each group I would look for similar finish with different times or rejected material. A mill engineer would explain local constraints behind those differences. The operator with the best average might have handled the easiest lots all week.

Buyers should be able to distinguish runs resembling hundreds of prior cases from runs with little precedent. For the latter I would value explicit uncertainty and referral to local staff. I would count these cases when estimating how many specialist hours will still be needed.

## What the operator knows

In cold rolling, rolls compress steel sheet at room temperature. Waves can appear in the middle or at the edges. An indication that a wave exists leaves the operator’s key question open. What should change on the machine to make the next section come out flat?

[Hitachi’s technical explanation](https://www.hitachi.com/en/press/articles/2017/10/1031c/) describes two records that can be paired. One captures the shape of the sheet. The other records what skilled operators did when they saw it. The model learns that relationship and the system incorporates the correction into mill control. The outcome feeds back into learning and control rules constrain abnormal outputs.

{{ include_html("snippets/analisis-de-empresas/apac/hitachi/control.html", anim_shell="on") }}

JFE and Hitachi [reported better material yield and equipment utilisation](https://www.hitachi.com/en/press/articles/2024/03/0326/) along with a lighter operator workload. Their announcement leaves the size of each improvement open. JFE’s experience matters because installation requires adapting the controls to each customer’s configuration.

## What is one second worth?

Imagine a line moving at ten metres per second. If correcting a deviation takes three seconds, thirty metres of material pass through. If the same adjustment takes one second, ten metres are exposed. The twenty-metre difference is the most we could recover in this example.

{{ include_html("snippets/analisis-de-empresas/apac/hitachi/metros.html", anim_shell="on") }}

To measure actual recovery I would compare coils of the same grade and width at the same speed. I would measure the length outside tolerance at each coil change and track how much becomes saleable product, how much is reworked and how much is scrapped. That is where the mill’s reaction time acquires a price.

## What Hitachi can sell twice

The in-house rollout at [Toyota](https://toyotatimes.jp/en/spotlights/1091.html) illustrates the appeal of training people who know a line. Hitachi and JFE can also sell steelmaking expertise together. To assess repeatability I would separate software days from days spent interpreting each rolling mill. Tuning an old line may take longer than installing its computers.

## Keeping prime grade

Off-spec sheet can still sell at a discount. Restoring grade earns the spread between destinations less extra work. Consider a mill with buyers for both grades and constant tonnage.

{{ include_html("snippets/analisis-de-empresas/apac/hitachi/contraste-economico.html", anim_shell="on") }}

Three hundred tonnes pay for support. At 375 the surplus is 900,000 yen. If the second-grade discount narrows to 8,000 per tonne, the same 375 leave a 600,000 deficit. The physical gain persists while its market value changes.

## The coil the customer buys

Quality would mark affected length before cutting and keep the commercial destination of each section. A short wave in the centre can prevent delivery of one continuous coil of the contracted length. I would therefore check whole orders filled alongside metres recovered. At renewal I would pay for both only where they correspond to distinct sales.

## The specialist’s contribution

I would repeat the comparison after the JFE team leaves. If performance falls on a grade change, I would budget ongoing help for production transitions and check what knowledge remains at the mill.
