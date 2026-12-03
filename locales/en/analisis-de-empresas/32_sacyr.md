---
title: "Sacyr: turning sewer inspection footage into a decision"
description: "What separates camera coverage, defect coding and a work report that teams can use."
lang: en
seo_title: "Sacyr: turning sewer inspection footage into a decision"
---

# Sacyr: turning sewer inspection footage into a decision

_Evidence cut-off · 3 December 2026._

## A defect has to reach the report and the map

**Company statement.** When a technician opens a sewer inspection recording, they need to identify the defect, locate it and leave a record another team can use. Sacyr Agua introduced VIDIA, a system that processes inspection camera footage, detects and classifies defects using machine learning, and uses generative AI to help prepare reports. Sacyr says alerts feed into a geographic information system to help teams prioritise interventions. That brings a finding in the footage closer to a work order. The disclosure leaves open who accepts the final code, which contracts use the system, the distance processed with it and how long each report takes to validate. [Sacyr, description and interview with its digital transformation lead][S1]

{{ include_html("snippets/analisis-de-empresas/sacyr/video-parte.html", anim_shell="on") }}

## Better cameras had already extended inspections

**Documented fact.** In 2022 Sacyr Agua reported inspecting 4,895 metres of the main Vitoria-Gasteiz outfall with a Hovering Solutions drone as part of its service for AMVISA. Tethered robots had left part of the sewer beyond reach. The imagery and point cloud helped identify places that warranted follow-up. Those metres came from an earlier inspection campaign, when the operational change was the ability to film more of the sewer. Sacyr's later VIDIA disclosure does not link that campaign to the system. [Sacyr, inspection work for AMVISA][S2] · [Sacyr, VIDIA][S1]

## Compare two teams working from the same footage

**Our interpretation.** The alternative keeps the digital recording and has a person code the defects, link them to the relevant section and review the result before ordering work. EN 13508-2 provides a coding system for visual sewer inspection that can structure this comparison. Sacyr describes standardised VIDIA categories without naming the standard edition or publishing a conformity assessment. The economics of assisted detection depend on the time left after review, which defects the review confirms and what happens to cases omitted from the report. [BSI, EN 13508-2 listing][S3] · [Sacyr, VIDIA][S1]

## From sewers to roads

**Company statement.** In AI Road, Sacyr Conservación worked with Intelygenz with CDTI support to identify road assets and damage from video. Its team said it needed enough training data to recognise deteriorating signs or markers and improve the inventory. In a separate project, InRoad Evolution, Sacyr reports deploying 11 survey units on the roughly 5,500 km network it maintains. The public funding refers to that second project and the length describes the reference network. The project gives no distance actually surveyed, change in asset life or spending attributable to the models. The common point with VIDIA comes after recording: someone needs to decide whether the record adds information maintenance teams can use. [Sacyr, computer vision on roads][S5] · [Sacyr, InRoad Evolution][S6]

## The segment's growth has other drivers

**Company statement.** Sacyr Agua recorded €323.3 million in revenue and €54.6 million in EBITDA in the first nine months of 2026, up from €211.9 million and €45.6 million a year earlier. Construction revenue was €88.8 million, associated with the start of the Antofagasta water reuse project. The earnings report also points to organic growth and awarded contracts progressively entering operation. These are drivers of a segment that includes projects, contracts and construction. Sacyr does not break out VIDIA's contribution to EBITDA, including the cost of checking errors and running the system. [Sacyr, 9M26 results, pp. 4 and 22][S4]

## The test ends when someone can act

**Proposed test.** I would test both workflows on identical recordings from different sections and have disagreements adjudicated independently. The relevant clock runs from available footage to the report the team can use. I would measure validation time per kilometre, missed severe defects, agreement on class and location, and how often a report needs correction. Additional footage coverage would be tracked separately. If a report arrives sooner, I would still check whether it leads to appropriate inspection or repair. Human review would only be reduced after establishing comparable detection of the most severe defects. [Sacyr, VIDIA][S1] · [BSI, coding reference][S3]

## Also in the collection

- [How to test the value of a new signal](21_acciona.md)
- [Instruments and maintenance decisions](29_enagas.md)
- [From an inspection result to a review](30_acerinox.md)

[S1]: https://sacyr.com/-/inteligencia-artificial-para-transformar-la-gestion-del-saneamiento
[S2]: https://sacyr.com/-/drones-autonomos-que-viajan-por-colectores-y-tuberias-para-crear-gemelos-digitales
[S3]: https://landingpage.bsigroup.com/LandingPage/Undated?UPI=000000000030186128
[S4]: https://sacyr.com/documents/121856245/174261937/RESULTS%2BREPORT%2B9M-2026.pdf/2bfa2a79-961e-0a5e-9d1d-452d6b4a947c?download=true&t=1793725344909&version=1.0#page=22
[S5]: https://sacyr.com/-/vision-artificial-en-la-conservacion-de-carreteras
[S6]: https://sacyr.com/-/proyecto-innovacion_inroad-evolution/proyecto-innovacion
