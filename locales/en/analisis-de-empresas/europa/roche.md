---
title: "Roche · From digitizing a slide to changing how it is read"
seo_title: "Roche · From digitizing a slide to changing how it is read"
description: "How Roche uses data and AI in pharmaceutical research and digital pathology, with evidence and limits for each process."
lang: en
date: 2026-12-03
video_date: 2026-12-04
date_modified: 2026-12-03
hide:
  - navigation
---

# Roche · From digitizing a slide to changing how it is read

**Research cutoff:** December 3, 2026.

**Our interpretation.** Roche can apply AI at two points with different economics. In pharmaceutical research, it can help teams choose what to test before committing more money. In pathology, a lab first has to turn a glass slide into an image a specialist can review. From there, value can come from spreading work across sites, adding automated analysis, or selling a service that combines both. The evidence is more concrete for the shift from glass to digital images than for the financial return on AI. [Roche, NVIDIA research collaboration](https://www.roche.com/investors/updates/inv-update-2023-11-21) · [FDA, Roche Digital Pathology Dx](https://www.accessdata.fda.gov/cdrh_docs/reviews/K232879.pdf).

## Two businesses within one group

**Documented fact.** In 2025, Roche recorded CHF 61.516 billion in sales, with CHF 47.669 billion from Pharmaceuticals and CHF 13.847 billion from Diagnostics. The group reported CHF 12.2 billion in core R&D investment across research and development. Pathology Lab generated CHF 1.723 billion, or 12.4% of Diagnostics sales. The report attributes its growth mainly to advanced staining, companion diagnostics and primary staining. [Roche, 2025 results](https://www.roche.com/investors/updates/inv-update-2026-01-29) · [2025 annual report, performance figures](https://www.roche.com/investors/annualreport25) · [Finance report, Diagnostics sales](https://assets.roche.com/f/176343/x/fca190f63e/fb25e.pdf#page=30).

**Our interpretation.** In Pharmaceuticals, a research decision creates value if it avoids unproductive work or advances a project that passes the next review. In Diagnostics, Roche can sell instruments, software or services, and labs benefit when the new workflow lets them handle cases with less effort. R&D spending and pathology sales provide context. The cited sources give no breakdown of recurring costs, compute utilisation or net gains for these applications.

## Pharmaceutical research · What is worth testing

**Company statement.** In 2023 Roche's Genentech announced a multi-year research collaboration with NVIDIA. Genentech teams already worked with their own models and data. The agreement added DGX Cloud and NVIDIA engineering support. Roche described a cycle in which models make predictions, scientists assess them, and subsequent observations feed back to the team that maintains the model. Genentech retains control of access to its proprietary data. In March 2026 Roche announced 2,176 additional Blackwell GPUs on premises in the United States and Europe, and more than 3,500 across on-premises and cloud infrastructure. [Roche, 2023 collaboration](https://www.roche.com/investors/updates/inv-update-2023-11-21) · [Roche, March 2026 infrastructure announcement](https://www.roche.com/media/releases/med-cor-2026-03-16).

**Our interpretation.** The baseline is the decision scientists would have made with their existing data and tools. A useful comparison would count every project that reaches that decision, including those dropped, and track time to independent validation and cost per validated decision. More compute lets teams try more options. If human review or validation still constrains the work, compute spending can rise with little effect on timelines. The announcements describe which teams are involved and the scale of the infrastructure. They provide no denominator of comparable projects or cost series from which to estimate a return.

## Pathology · From slide to signed report

Ventana began by automating staining. Roche dates its first prototype to 1989. That automation changed how a slide was prepared. Digital review came later. In 2024, the US FDA issued two substantial equivalence decisions for Roche Digital Pathology Dx. The June decision covered the DP 200, software and display. The December decision added the DP 600, which can load 240 slides compared with six for the DP 200. Loading capacity counts the slides an instrument can take, while time to report includes scanning, possible rescans, review and sign-out by a pathologist. [Roche's history of Ventana](https://diagnostics.roche.com/us/en/article-listing/ventana-medical-systems-and-roche-tissue-diagnostics-change-the-pathology-landscape-over-the-last-40-years.html) · [FDA, K232879](https://www.accessdata.fda.gov/cdrh_docs/reviews/K232879.pdf) · [FDA, K242783](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K242783.pdf).

**Documented fact.** The observed analysis in the DP 200 evaluation included 7,562 adjudicated pairs of readings. Overall agreement was 92.00% for digital images and 92.61% for light microscopy. The DP 600 submission builds on the prior system and the technical assessment of the change. The DP 200 figures compare modes of reading slides within the study's design. [FDA, K232879, clinical evaluation and Table 6](https://www.accessdata.fda.gov/cdrh_docs/reviews/K232879.pdf) · [FDA, K242783, conclusion](https://www.accessdata.fda.gov/cdrh_docs/pdf24/K242783.pdf#page=15).

In May 2026 Roche announced an agreement to acquire PathAI. The companies started working together in 2021 and expanded the relationship in 2024 to cover companion diagnostic algorithms. The announced terms included $750 million upfront and up to $300 million in milestone payments. In November Roche described a joint offering built around the AISight image management system, with unified contracting and support. The announced price covers the company and its capabilities, with no breakdown by model or product. [Roche, deal terms](https://www.roche.com/media/releases/med-cor-2026-05-07) · [Roche Diagnostics, joint offering](https://diagnostics.roche.com/global/en/diagnostics-insights/pathai-roche-digital-pathology.html).

**Alternative interpretation and our scenario through 2028.** A lab could save time by sending images to another site and distributing work more evenly even if specialists still review slides manually. The incremental value of AI would become visible in comparisons across already-digitised labs, grouping cases by specimen type and measuring time to sign-out, rescans and agreement with and without assistance. In R&D, the signal would be lower cost per validated decision across comparable cohorts. If the gains appear only in the move from glass to images or only in the number of computational analyses run, better infrastructure and workflows would be the more plausible explanation.
{{ include_html("snippets/analisis-de-empresas/europa/roche/comparacion.html", anim_shell="on") }}

[Explore all company analyses](../index.md)
