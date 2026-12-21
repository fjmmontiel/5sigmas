---
title: Texas Instruments · How it uses AI
seo_title: "Texas Instruments AI use cases in chip testing and yield forecasts"
description: Identify possible test escapes · Forecast yield during manufacturing transfer
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-03'
hide:
- navigation
---

# Texas Instruments · How it uses AI

**Research cutoff:** December 3, 2026.

**Which internal AI cases can be verified at Texas Instruments?** Work coauthored by TI engineers tested models on company industrial data to detect devices at risk of failure and forecast yield when transferring production between fabs. These are two experiments applied to TI workflows. Current production adoption remains open. [TI and UT Dallas, analog/RF testing experiment](https://personal.utdallas.edu/~gxm112130/papers/techcon22.pdf#page=1) · [Ahmadi and TI coauthors, IEEE, Dec 2017](https://personal.utdallas.edu/~yiorgos.makris/papers/tcad17.pdf#page=1)


{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/recorrido.html", anim_shell="on") }}

## What the company had before generative AI

TI operates assembly and test sites and documents electrical tests during wafer processing and after packaging. Its engineers also investigate returned failures through physical and electrical analysis. These processes generate data that allow a statistical method to be compared with real outcomes. [TI, assembly and test](https://www.ti.com/en-us/about-ti/worldwide-manufacturing/assembly-test) · [TI, failure analysis, 17 Mar 2026](https://www.ti.com/en-us/quality-reliability/faqs/failure-analysis)

## What changed in two processes

**Process 1 · Identify possible test escapes.** Conventional test limits can pass devices that later fail. Work by TI and UT Dallas compared measurements under two test conditions and used unsupervised learning to find unusual patterns. The industrial dataset contained more than 24,000 devices, 19 wafers and 19 customer returns. The analysis focused on three fault categories and used synthetic examples to offset their scarcity. The retrospective evaluation does not establish a production decline in returns. [TI and UT Dallas, analog/RF testing experiment](https://personal.utdallas.edu/~gxm112130/papers/techcon22.pdf#page=1) · [TI, failure analysis, 17 Mar 2026](https://www.ti.com/en-us/quality-reliability/faqs/failure-analysis)

**Process 2 · Forecast yield during manufacturing transfer.** As an alternative to simulation-based estimation, a study with TI coauthors combined production measurements from two fabs and two generations of a 65 nm transceiver. In Table I, feature selection reduced wafer yield prediction error by 12% and 17% relative in the respective fabs versus the model with all measurements. These are validation results from the study. They do not measure increased production yield. [Ahmadi and TI coauthors, IEEE, Dec 2017](https://personal.utdallas.edu/~yiorgos.makris/papers/tcad17.pdf#page=1)

## Who captures value and what can be measured

Texas Instruments reported $6.06 billion in revenue and about $2.43 billion of net income for the third quarter of 2026. For the workflows studied, relevant measures would include escapes and cost per tested chip, along with time and error of yield estimation during a transfer. The sources do not link the experiments to financial improvements or current deployment. [TI, Q3 2026 results, 21 Oct](https://investor.ti.com/node/38631/pdf#page=1) · [TI and UT Dallas, analog/RF testing experiment](https://personal.utdallas.edu/~gxm112130/papers/techcon22.pdf#page=1) · [Ahmadi and TI coauthors, IEEE, Dec 2017](https://personal.utdallas.edu/~yiorgos.makris/papers/tcad17.pdf#page=1)

## What could change through 2028

Through 2028, detection could be tested on later lots held out of training, comparing it with electrical limits and statistical rules on both false rejects and escapes. For the second case, comparing simulation and models over several transfers could measure error per lot, time to qualification and the cost of incorrect decisions. [TI and UT Dallas, analog/RF testing experiment](https://personal.utdallas.edu/~gxm112130/papers/techcon22.pdf#page=1) · [Ahmadi and TI coauthors, IEEE, Dec 2017](https://personal.utdallas.edu/~yiorgos.makris/papers/tcad17.pdf#page=1) · [TI, assembly and test](https://www.ti.com/en-us/about-ti/worldwide-manufacturing/assembly-test)

[Explore all company analyses](../index.md)
