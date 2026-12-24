---
title: SMBC · The footnote that can change a bank’s answer
seo_title: SMBC · The footnote that can change a bank’s answer
description: SMBC shows the original page beside its AI answers. What can branch staff verify when searching 1.3 million internal files?
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Japanese bank SMBC shows the original page alongside the answer.
- The team designed a system with 2,000 virtual machines running in parallel.
- The team found hallucinations in roughly 10% of its test cases.
---

# SMBC · The footnote that can change a bank’s answer

**Research cut-off · 22 December 2026**

A table says ten days. A line at the bottom excludes requests received after a certain time. An AI assistant returns the deadline and omits the exception. The branch employee has two ways to check. Open a link to a two-hundred-page manual or look at an image of the table beside the answer.

The deadline is fictional. The second way of checking it is a design choice at Sumitomo Mitsui Banking Corporation. In [March 2026](https://www.smfg.co.jp/english/dx_link/article/0226.html) Yuki Seto explained that some users overlooked reference links. The team chose to show images of the original pages inside SMBC-GAI.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/nota.html", anim_shell="on") }}

## The business behind the query

Sumitomo Mitsui Financial Group combines banking with other financial services. Its [ten-year summary](https://www.smfg.co.jp/english/investor/library/annual/fy2025e_f01_pdf/fy2025e_f01_00.pdf#page=93) puts consolidated gross profit at ¥4.84 trillion for the year ended March 2026, up from ¥4.13 trillion. Within that measure, net interest income rose from ¥2.34 trillion to ¥2.72 trillion.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/margen.html", anim_shell="on") }}

The group’s [financial review](https://www.smfg.co.jp/english/investor/library/annual/fy2025e_f01_pdf/fy2025e_f01_00.pdf#page=95) discusses the effects of balances and rising interest rates. To assess the assistant I would start with a figure directly tied to branch work. How many questions can a branch resolve without sending a query to head office?

## What launched in October 2025

[SMBC’s October 6 release](https://www2.smbc.co.jp/news/pdf/j20251006_01.pdf#page=1) dates the original SMBC-GAI launch to July 2023. The later change adds retrieval across roughly 1.3 million files including manuals, circulars and internal rules. The initial audience announced was bank staff. Expansion to other group companies was under consideration. I would measure adoption against staff with access during each period.

That timeline separates two investments. One funds general drafting. The other organises documents and retrieves passages before answering. To attribute gains to retrieval I would hold drafting constant and vary only how pages are found. A third group would get ranked pages without a summary to measure what better search already delivers.

I would ask for two service commitments. One runs from issuing a circular until it becomes searchable. The other starts at withdrawal and ends when the document ceases to appear as current. A system can meet the first while still presenting an old version beside its replacement.

## Preparing the archive before anyone asks

According to the [engineering team interview](https://www.smfg.co.jp/english/dx_link/article/0226.html), the bank limited the common collection to documents available to all employees. Even with that restriction it gathered some 1.3 million files including regulations, manuals and internal notices. Departmental material had separate access controls.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/archivo.html", anim_shell="on") }}

The team converted presentations, text documents and other formats to PDFs and images. It designed the processing job to run on 2,000 virtual machines in parallel and finish within 48 hours. That window covers preparation of the collection. When querying the system an employee needs an answer based on just a few relevant passages.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/ritmo.html", anim_shell="on") }}

Project history provides a more demanding comparison. In April 2023 [the group announced a trial of SMBC-GPT](https://www.smbc.co.jp/news/pdf/j20230411_01.pdf#page=1) in a dedicated Microsoft Azure environment. Later retrieval of internal information raises a further economic question. What is it worth to display the reference alongside the answer when the employee already has drafting help?

I would run a trial with training manuals and two groups of employees. Both would get the same draft. One would look up the page in an index and the other open the suggested reference directly. One answer would cite the correct document while missing an exception. If the second group works faster but detects fewer exceptions, I would change the preview to show the entire note before extending it.

## What the 10% meant

In the [tests described in March](https://www.smfg.co.jp/english/dx_link/article/0226.html) the team found hallucinations in roughly 10% of cases and saw the rate rise with complexity. That figure belongs to those internal tests at the time. Extrapolating it to more than a million files would be misleading because a query can draw on several pages and one document can inform many answers.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/ensayo.html", anim_shell="on") }}

To test Seto’s design choice I would divide questions with known exceptions between two groups. One would see the link to the manual and the other the page next to the text. I would measure time to a correct answer and the number of missed exceptions. The image earns its screen space if it helps people notice the very line that changes the outcome.

## The clause in force on signing day

Monitoring environmental obligations at [AXIA Energia](https://axia.com.br/w/axia-energia-investe-r-1-8-milh%C3%A3o-em-ia-generativa-para-gerenciar-mais-de-4-mil-condicionantes-ambientais-1) illustrates why lookup date can be insufficient. A branch explaining an old charge needs the terms at that time. A search tool always preferring the latest version could display an authentic page, quote it accurately and still answer incorrectly.

## The value of dating every document

I would compare two improvements on one archive. The first increases capacity to read pages simultaneously. The second keeps effective dates and applicable products for each version. I would measure enquiries avoiding archive investigation after each change.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/contraste-economico.html", anim_shell="on") }}

One thousand avoided investigations leave 700,000 yen. If dating new circulars takes 250 hours at 3,000 yen, administration exceeds the surplus by 50,000. I would ask the team issuing each circular to supply these fields once at source.

## The footnote on the next page

I would prepare questions on exceptions beginning at the bottom of one page and ending on the next. The product owner would mark the minimum pages needed to justify a decision. A complete answer would let another employee reconstruct the exception from the supplied pages.

## The cost of seeking clarification

When a date is missing I would test one brief question before opening the archive. I would count correct answers rescued and enquiries abandoned. For the latter I would check whether customers returned by phone and had to start again.
