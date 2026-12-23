---
title: GSK · Who belongs on the other side of the comparison?
seo_title: GSK · How AI helps researchers choose whom to compare
description: GSK used machine learning in Zoster 122. What 25 million years of observation mean and how the choice of a comparison group shapes the result.
lang: en
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- GSK recorded £32.667 billion in turnover in 2025.
- Researchers used models to match health records.
- The observed association has several possible explanations.
---

# GSK · Who belongs on the other side of the comparison?

**Research cut-off · 22 December 2026**

Two people turn 70 in the same month. One sees a doctor regularly, gets vaccinated and has years of documented visits. The other has just two appointments on file. Three years later only one record contains a dementia diagnosis. That leaves two distinct questions. Who developed the condition? Who had more opportunities to receive a diagnosis and have it recorded?

For a pharmaceutical company investigating a possible link between shingles and dementia, the choice of whom to compare with whom can change how millions of health records are interpreted. In GSK’s Zoster 122 study, one job for machine learning was to estimate how likely someone was to belong to one group or the other given their prior characteristics. That calculation helped researchers form pairs. They studied the outcome afterwards. [Matching methods in the published paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC12705433/).

{{ include_html("snippets/analisis-de-empresas/europa/gsk/pareja.html", anim_shell="on") }}

The two birthdays are fictional. They illustrate why a mundane detail such as the number of visits before entering the study can matter as much as having an algorithm that can process an enormous volume of records.

## A significant product within a larger business

GSK develops and sells medicines and vaccines. In 2025 turnover reached £32.667 billion, up 4% at actual exchange rates and 7% at constant rates. Specialty medicines contributed about £13.5 billion, general medicines £10 billion and vaccines £9.2 billion. The figures for the three product areas are rounded. [GSK’s 2025 results](https://www.gsk.com/en-gb/media/press-releases/gsk-delivers-strong-2025-performance-and-re-affirms-long-term-outlooks/).

Within vaccines, Shingrix, its product against shingles, generated about £3.6 billion. That works out at roughly 39% of vaccine sales and 11% of the group total. The same brand accounts for almost four pounds in every ten within its division and about one in nine across GSK. The distance between those two percentages is a good reason to ask which business a commercial expectation refers to. [GSK’s sales breakdown](https://www.gsk.com/en-gb/media/press-releases/gsk-delivers-strong-2025-performance-and-re-affirms-long-term-outlooks/).

{{ include_html("snippets/analisis-de-empresas/europa/gsk/ventas.html", anim_shell="on") }}

At constant exchange rates, specialty medicines sales grew 17%, vaccines 2% and Shingrix 8%. A brand can grow considerably faster than its division. The 2025 sales figures reflect actual commercial activity. Attributing a portion of them to a hypothesis about dementia would require separate evidence of which decisions the research changed. [GSK on growth by product and business](https://www.gsk.com/en-gb/media/press-releases/gsk-delivers-strong-2025-performance-and-re-affirms-long-term-outlooks/).

The company’s role also matters when reading the study. GSK supported the work, took part in its conduct and analysis and covered the cost of publication. Several authors disclosed equity holdings in the company. The full declaration appears at the end of the [Nature Medicine paper](https://www.nature.com/articles/s41591-025-03972-5). In assessing how well the result holds up, I would give particular weight to a replication using independent data.

## What 25 million years measure

GSK’s annual report describes more than 25 million patient-years of observation in Zoster 122. The unit adds up the time during which people are observed. Ten people followed for one year contribute as many patient-years as one person followed for ten. The first set offers ten different starting points. Only the second can tell us what was recorded nine years after that starting point. [GSK’s 2025 annual report, printed page 31](https://www.gsk.com/media/0t2lqb2w/2025-annual-report-on-form-20-f.pdf#page=37).

{{ include_html("snippets/analisis-de-empresas/europa/gsk/tiempo.html", anim_shell="on") }}

The scientific paper describes a different measure of scale. The US Optum database the researchers started with holds de-identified histories of more than 100 million people between 2007 and 2023. For the comparisons, they selected groups of adults aged 50 and over with specific exposures. The size of the original database, the sum of observation time and the number of people who make it into a particular comparison answer three different questions. [Study population and design](https://pmc.ncbi.nlm.nih.gov/articles/PMC12705433/).

When reading a result at three or five years, I would ask how many people remain under observation at each point. A database can contain many short histories and relatively few with sufficient continuity. If the people who disappear from a health system’s records differ across groups, the comparison at the end of the period deserves scrutiny of its own.

## What the model learnt to estimate

The researchers assembled nearly 400 prior characteristics, including recorded illnesses, use of healthcare services and demographic information. The methods describe the use of XGBoost and LightGBM to estimate the probability of belonging to one of the groups. Someone with a score of 0.60 has a profile the model associates with that probability of group membership in this particular comparison. Reading 0.60 as the chance of developing dementia would change the meaning of the calculation entirely. [Study methods on variable selection and matching](https://pmc.ncbi.nlm.nih.gov/articles/PMC12705433/).

For each person in one group, researchers looked for a near neighbour in the other by score, allowing a tolerance of 0.005 in either direction. If the first score is 0.600, a candidate at 0.603 falls inside the window. Another at 0.609 falls outside. The illustration lets you change the second score while holding the first constant.

{{ include_html("snippets/analisis-de-empresas/europa/gsk/margen.html", anim_shell="on") }}

A narrow window keeps distant pairs out, although it can also leave people with unusual profiles without a match. To judge the comparison I would request two tables. The first would show how many people were left out and what characteristics they had. The second would show the differences between groups before and after matching. The authors publish balance charts and also check what happens when they give records different weights as an alternative to matching. [Sensitivity analyses and extended data](https://pmc.ncbi.nlm.nih.gov/articles/PMC12705433/).

## Why choose another vaccine as a reference?

Someone who goes for a vaccination may share habits with other vaccine recipients that are difficult to reconstruct from a health record. One comparison used recipients of PPSV23, a pneumococcal vaccine, as the reference group. People in both groups had made a decision to get vaccinated. They could still differ in their reasons, prior illnesses or access to care.

At three years, the paper reports a 27% lower risk of a dementia diagnosis among people who received at least two doses of the recombinant shingles vaccine compared with the PPSV23 group. The 95% confidence interval for that relative reduction was 20% to 34%. The estimate applies to that observational comparison and time horizon. It does not establish that the vaccine prevents dementia. [Figure 2 and discussion](https://www.nature.com/articles/s41591-025-03972-5).

{{ include_html("snippets/analisis-de-empresas/europa/gsk/riesgo.html", anim_shell="on") }}

The chart uses fictional baselines to explain the percentage. If a reference group recorded 100 diagnoses per 10,000 people, a relative difference of 27% would amount to 27 diagnoses per 10,000. At a starting value of 200 it would amount to 54. Translating a relative difference into an absolute quantity requires the reference risk and the period it covers. Neither of the two baselines in this example represents the incidence observed in the paper.

## Putting an impossible date to work

One particularly useful check in the study involved moving the exposure date back by a year and looking for differences before the actual intervention could have had an effect. If a substantial gap were already visible between the groups, there would be grounds to suspect that some of the subsequent difference had earlier origins. In most active comparisons with other vaccines, the researchers found little evidence of this problem. A test like this can only pick up differences that leave a trace during that interval. [Negative control using a time shift](https://pmc.ncbi.nlm.nih.gov/articles/PMC12705433/).

{{ include_html("snippets/analisis-de-empresas/europa/gsk/fecha.html", anim_shell="on") }}

For an independent replication, I would specify the inclusion criteria, starting point, definition of a diagnosis and follow-up period in advance. Then I would check how similar the groups were in frequency of visits and length of time on record. I would repeat the analysis across centres with different levels of continuity of care and publish how many records go unmatched at each one.

The business value of machine learning here comes before any sales forecast. It can help a team explore a hypothesis using existing records, find where a comparison breaks down and decide which question merits further research. The next piece of evidence I would look for is what happened when someone repeated the work in a health system where people leave a different trail of records. If the association changed with the frequency of visits, we would be back to the question of the two birthdays. How much are we learning about the condition and how much about the way it is recorded?
