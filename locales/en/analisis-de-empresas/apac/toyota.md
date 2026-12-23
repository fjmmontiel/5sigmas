---
title: Toyota · What does it cost to put AI on the fourth line?
seo_title: Toyota · What does it cost to put AI on the fourth line?
description: Two quality colleagues installed three AI models in Miyoshi. What Toyota’s outside quote reveals and how much work another plant would need to repeat.
lang: en
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- An outside quote for three installations exceeded a hundred million yen.
- Toyota says the team completed all three installations within six months.
- Toyota generated 50.68 trillion yen in the year to March 2026.
---

# Toyota · What does it cost to put AI on the fourth line?

**Research cut-off · 22 December 2026**

A quote of more than a hundred million yen to put three AI models on a factory floor. Two colleagues in quality control who decide to try it themselves. And a question for the next Toyota plant. How much of the work can another team reuse?

The story began in 2018 at Miyoshi in Japan. Masaya Furutani and Manabu Okuyama were asked to explore what AI could contribute. According to Toyota’s account published on 3 April 2026, the team reached its goal of three factory deployments within six months. The outside quote exceeded one hundred million yen. The story leaves the cost of the internal work undisclosed. [Toyota Times interview with the project team](https://toyotatimes.jp/en/spotlights/1091.html).

{{ include_html("snippets/analisis-de-empresas/apac/toyota/presupuesto.html", anim_shell="on") }}

That quote invites a quick calculation. Dividing by three gives more than 33 million yen per deployment. If a substantial part of the cost went into setting up a common environment, a fourth installation might be much cheaper than the average. If each station needs different cameras, connections and checks, the advantage narrows.

## The scale of a year at Toyota

Toyota makes and sells vehicles and provides financial services. In the year ended 31 March 2026, consolidated vehicle sales reached 9,595,000 units, up 232,000 from the previous year. Japan accounted for 2,082,000 units and sales outside Japan for 7,513,000. These are the units the group reports in its consolidated results. [Toyota financial summary, units sold and scope](https://global.toyota/pages/global_toyota/ir/financial-results/2026_4q_summary_en.pdf#page=6).

Sales revenue rose 5.5%, from 48.04 trillion to 50.68 trillion yen. Operating income moved in the opposite direction. It fell 21.5%, from 4.80 trillion to 3.77 trillion yen. Dividing operating income by unrounded revenue gives an operating margin of about 10% in the earlier year and 7.4% in the later one. [Consolidated figures for both years](https://global.toyota/pages/global_toyota/ir/financial-results/2026_4q_summary_en.pdf#page=2).

{{ include_html("snippets/analisis-de-empresas/apac/toyota/cuentas.html", anim_shell="on") }}

Automotive operations earned 2.78 trillion yen in operating income, down 29.5% from the previous year. Financial services posted a 24.6% increase to 851.7 billion yen. To assess a change in plant quality control, I would start with the cost of inspection and the parts that need a second check. Movements in financial services are far removed from that decision. [Segment results](https://global.toyota/pages/global_toyota/ir/financial-results/2026_4q_summary_en.pdf#page=7).

{{ include_html("snippets/analisis-de-empresas/apac/toyota/segmentos.html", anim_shell="on") }}

## The gap between the computer and the machine

Furutani had more than ten years of production engineering experience before moving to quality control. Okuyama explains why that knowledge mattered. Once they had a visual inspection model, they still had to connect it to equipment already in operation. Between them they could work on wiring, the software connecting the components and the quality criteria. [Furutani and Okuyama’s account in Toyota Times](https://toyotatimes.jp/en/spotlights/1091.html).

Imagine a camera checking a mark on metal parts. At the test bench someone can turn each part until the mark is easy to see. On the line, parts arrive at slightly different angles. A reflection from a lamp may obscure the engraving. Before deploying another model I would move the light source and repeat the inspection on the same parts.

{{ include_html("snippets/analisis-de-empresas/apac/toyota/camara.html", anim_shell="on") }}

In this 5Sigmas example a thousand parts pass the camera, twenty of them faulty. The system catches eighteen and sends twelve sound parts for review. An inspector receives thirty parts. If changing the lighting cuts false alarms to four while preserving all eighteen detections, the inspector receives twenty-two. The two faulty parts that slip through remain the most important problem.

## What travels from one plant to another

The Miyoshi team created a space for experiments. D-ROOM, the community that grew out of that effort, had 18 physical hubs by the time Toyota published the story. Members share equipment, experience and connection problems. In one example in the article, a technical question drew 79 responses. One useful answer could save another team days of diagnostic work. [D-ROOM’s origins and community activity](https://toyotatimes.jp/en/spotlights/1091.html).

{{ include_html("snippets/analisis-de-empresas/apac/toyota/cuarta.html", anim_shell="on") }}

To find out what transfers to the fourth line I would separate shared development hours from time spent installing and maintaining each station. I would compare missed defects, false alarms and minutes lost during adjustments. The outcome I would look for is a new installation requiring less integration work while meeting the same inspection standard.
