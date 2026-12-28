---
title: "How ASML uses machine learning to measure wafers"
seo_title: "How ASML uses machine learning to measure wafers"
description: "How computational lithography and YieldStar work together, what machine learning measures and what ASML has disclosed about its Mistral investment."
lang: en
date: 2026-12-03
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
  - navigation
video_takeaways:
  - "The printed outline can differ from the design."
  - "ASML adjusts the mask to compensate for that difference."
  - "The manufacturing impact of ASML’s investment in Mistral still needs to be measured."
---

# How ASML uses machine learning to measure wafers

{{ include_html("snippets/analisis-de-empresas/europa/asml/laboratorio.html", anim_shell="on") }}

**Research cutoff:** December 21, 2026.

**Our interpretation.** A small decision helps explain where machine learning could create value at ASML. After measuring etched structures on a wafer, a manufacturing team must decide whether to let a lot advance or send it for review. A faster measurement can free capacity. A more reliable estimate can prevent a deviation from reaching the next stage. These improvements have costs and require different kinds of evidence. YieldStar 1390 combines changes in illumination, signal processing and machine learning. ASML explains what capabilities the changes add, but it publishes no comparison that assigns the entire result to the algorithm. [YieldStar 1390 product page](https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1390)

The same discipline applies to the Mistral partnership. ASML invested €1.3 billion and described potential uses in products, research and operations. In 2026 it reported results from a pilot diagnosing certain subsystem errors. The evidence identifies a concrete engineering task worth evaluating. Full cost, scale and production performance remain open questions. [ASML–Mistral agreement](https://www.investor.asml.com/news-releases/news-release-details/asml-mistral-ai-enter-strategic-partnership) · [ASML on its pilots](https://www.asml.com/en/company/stories/2026/machines-behind-machines)

## From the mask to the lot that must advance

Chip manufacturing builds up layers of tiny structures. Lithography projects a pattern onto photosensitive material deposited on the wafer. Light diffracts and physical and chemical steps alter the result. A shape drawn with straight edges may end up with rounded corners or dimensions different from those intended. The team needs to know how far the result departs from its target and whether that difference matters for the steps ahead.

The mask is one tool for anticipating the distortion. Computational lithography uses process models to predict how the pattern will print and adjust the mask. ASML describes calibrating these models with machine and test-wafer data. The compensated pattern aims to bring the physical result closer to the design after it passes through the process. Real measurements allow engineers to check predictions and adjust the model when conditions change. [ASML, computational lithography](https://www.asml.com/en/products/computational-lithography)

<figure>
  <img src="/assets/images/asml/veldhoven.jpg" width="1280" height="960" style="width:100%;height:auto" loading="lazy" decoding="async" alt="ASML office tower in Veldhoven in 2008">
  <figcaption>Veldhoven, Netherlands. This 2008 photograph documents ASML headquarters before the measurement tool examined here.<br><small><a href="https://commons.wikimedia.org/wiki/File:ASML_headquarters_Veldhoven.jpg">A ansems · Wikimedia Commons</a> · 2008-05-22 · <a href="https://commons.wikimedia.org/wiki/File:ASML_headquarters_Veldhoven.jpg#Licensing">Dominio público / Public domain</a> · Resized and recompressed</small></figcaption>
</figure>

There are several decisions within that loop. Before manufacturing, the team can choose a mask correction. During manufacturing it can investigate an observed deviation. After etching it can decide whether the lot meets the relevant tolerances. An image prediction, a dimension estimate and a lot-release decision have different objectives. The value of improving one depends on how it changes the work that follows.

Suppose a post-etch measurement indicates a tilted structure. An engineer must interpret the signal in the context of the recipe, layer and tolerances. The engineer might request another measurement, review a sample or hold the lot. When the signal is ambiguous, the cost includes team time and the delay to the lot. When a real deviation goes unnoticed, the cost can emerge later, after more manufacturing steps have been added. This is an illustrative sequence and does not describe a release rule published by ASML.

## How the measurement capability developed

ASML dates its acquisition of Brion to 2007. The deal expanded its capability to simulate and correct patterns. The addition of Hermes Microvision in 2016 brought electron-beam inspection. The portfolio also includes YieldStar metrology systems. These instruments and methods intervene at different points in process control. [ASML history](https://www.asml.com/en/company/about-asml/history) · [Brion announcement](https://www.asml.com/en/news/press-releases/2006/asml-reinforces-potential-for-value-generation-in-advanced-semiconductor-lithography)

The distinction matters when evaluating machine learning. A model can learn useful relationships between signals and properties of the structure. The instrument determines what signal reaches the model and how much noise it contains. The measurement reference determines how error is judged. The recipe and process state determine how far the learned relationship remains valid. The result depends on the whole system, including calibration and staff ability to identify cases outside known conditions.

In its 2025 report, ASML describes increasing use of machine learning in computational lithography to improve accuracy and reduce computation time and cost. It also discusses developing higher-order corrections. This is a documented direction for product and engineering work. The report gives no single saving per wafer and does not separate the algorithm's effect from other improvements to the model and workflow. [2025 IFRS annual report, p. 18](https://ourbrand.asml.com/m/6ea363f69344ebd4/original/asml-2025-annual-report-based-on-ifrs.pdf#page=18)

For a manufacturer, computation time can matter when a correction requires evaluating many conditions. To value the benefit, a comparison would need corrections of equivalent quality, preparation time and a check that results hold when the pattern changes. A faster run becomes less attractive if it requires repeated simulations or the team must review more candidates. The useful economic unit may be a correction accepted by engineering, with its complete cost and elapsed time.

Apply the correction to bring the two outlines into alignment.

{{ include_html("snippets/analisis-de-empresas/europa/asml/medicion-y-correccion.html", anim_shell="on") }}

## YieldStar 1390 and two sources of improvement

The 2024 report records an early-access YieldStar 1390 unit. The 2025 report records the first product shipment. The sequence places development before the partnership with Mistral announced in September 2025. It provides no basis for attributing creation of the system to Mistral. [2024 IFRS annual report, p. 24](https://ourbrand.asml.com/m/3035813cf1b8ea4f/original/2024-Annual-Report-based-on-IFRS-FINAL.pdf#page=24) · [2025 IFRS annual report](https://ourbrand.asml.com/m/6ea363f69344ebd4/original/asml-2025-annual-report-based-on-ifrs.pdf#page=18)

The 1390 product page distinguishes a higher-intensity light source from changes in machine learning and signal processing. Illumination contributes to measurement throughput and accuracy. Processing extends post-etch measurement, including in-device tilt and critical dimension. Critical dimension expresses a relevant measure of a structure's size. Its interpretation depends on the structure and layer being measured. [ASML, YieldStar 1390](https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1390)

{{ include_html("snippets/analisis-de-empresas/europa/asml/avisos.html", anim_shell="on") }}

These improvements can interact. A higher-quality signal may make properties easier to distinguish. A processing method can exploit information present in the signal. If illumination and the algorithm change together, a better result permits an assessment of the complete configuration. To estimate the algorithm's contribution, methods would need to be compared on equivalent signals, with the same reference and acceptance criteria.

The meaning of accuracy also matters. A repeatable estimate can retain a bias against an independent reference. A low average error can conceal significant errors in one family of structures. Evaluation should separate repeatability, bias and the frequency of errors that change a decision. An aggregate measure is insufficient when the cost depends on a few deviating lots advancing by mistake.

In the illustrative case, an engineer might review five wafers from a flagged lot. If the signal identifies problematic lots better, more reviews will be useful. If the number of false alarms rises, review work also grows. The economic question is how many costly errors the system avoids and what it costs to achieve that under the conditions of the actual line.

There is also a difference between the speed of a measurement and the speed of a decision. A tool can collect signals faster while a downstream review queue remains unchanged. Conversely, a more informative measurement can make the review queue shorter even when acquisition takes the same time. To understand which constraint changed, record the timestamps for acquisition, any repeated measurement, the engineer's review and the final disposition. A capacity claim needs a denominator such as completed measurements per operating hour under a stated workload.

A production team should also distinguish a correct estimate from a useful intervention. An estimate can be closer to a reference while remaining on the same side of the acceptance threshold. In that case the release decision may be unchanged. An estimate close to the threshold can have the opposite effect: a small shift can trigger an additional review. The relevant comparison therefore includes both the continuous measurement error and the number of decisions that change. Thresholds should be set with the process owner, who can assess the consequences of allowing a deviation to proceed.

A further question is whether the effect persists after a process change. A model calibrated on one recipe may encounter different signal characteristics on another. An evaluation can record performance separately for familiar and newly introduced conditions and define when the system should refer a case for review. The cost of such referrals belongs in the operating calculation. A model that performs well on familiar patterns can still be useful within a narrower scope, provided the scope is visible to the people operating it.

## An economic test by lot

Consider a hypothetical test of 100 lots of 25 wafers each. That is 2,500 wafers in total. An independent reference determines that five lots have a relevant deviation. The baseline method flags eight lots. Three have a deviation and five are false alarms. Two deviating lots go unflagged. The assisted method flags twelve lots. Four have a deviation, eight are false alarms and one goes unflagged.

{{ include_html("snippets/analisis-de-empresas/europa/asml/lotes.html", anim_shell="on") }}

The example assumes each flagged lot requires reviewing five wafers at €40 per wafer. Review costs €200 per flagged lot. A false alarm adds a delay valued at €300 per lot. A deviation that reaches the next stage costs €4,000 per lot. These amounts are calculation assumptions. They are hypothetical values with no connection to ASML pricing, customer data or average chip manufacturing costs.

| Item | Baseline method | Assisted method |
|---|---:|---:|
| Flagged lots | 8 | 12 |
| Deviations detected | 3 | 4 |
| False alarms | 5 | 8 |
| Unflagged deviations | 2 | 1 |
| Wafer review | €1,600 | €2,400 |
| False-alarm delay | €1,500 | €2,400 |
| Cost of deviations advancing | €8,000 | €4,000 |
| Incremental system cost | €0 | €700 |
| **Total cost** | **€11,100** | **€9,500** |

The assisted method prevents one additional deviating lot from advancing. That difference is worth €4,000 in the example. Reviewing four additional lots costs €800. Three additional false alarms generate €900 in delays. Incremental system cost is €700. The favorable balance is €1,600 per set of 100 lots under these assumptions.

Before incremental cost, the assisted method costs €8,800. The break-even threshold is €2,300, the difference from the baseline's €11,100. If the complete incremental cost exceeds that threshold, the intervention stops saving money in this set. The threshold changes with deviation frequency, review costs and the consequences of allowing a lot to advance. A case in which subsequent damage is smaller can justify a different review policy.

{{ include_html("snippets/analisis-de-empresas/europa/asml/coste.html", anim_shell="on") }}

Incremental cost must include computation, integration, maintenance and additional engineering time applicable to the period assessed. The calculation assumes review correctly identifies and resolves flagged deviations and that delay and escape costs do not overlap with review costs. If review can also make mistakes, those errors and their consequences must be included. If delays consume critical capacity, their effect on the actual production schedule should be valued.

The comparison offers a falsifiable hypothesis. In these hundred lots, sensitivity rises from three of five to four of five, while false alarms rise from five of 95 lots without deviations to eight of 95. Those denominators make the change interpretable. A sensitivity improvement based on only five positive cases has considerable uncertainty. It is insufficient to recommend deployment. More lots and different layers would be needed to estimate variation in results.

## What to measure in a fab

A useful test starts by fixing the decision and reference method. The team must define which deviation counts as relevant, how it is determined and when a lot is considered to have advanced. The reference may require additional measurements and expert review. Its cost belongs in the experiment. Using the system's own output as truth risks confirming its errors.

Both methods should be compared on equivalent lots with records of layer, recipe, equipment and period. A parallel assessment can record what each method would flag while the authorized procedure controls the operational decision. Disagreements require independent review. A sample of cases flagged by neither method also needs review, because deviations missed by both can hide there.

The results should show counts of true positives, false alarms and missed deviations alongside the total evaluated. A sample drawn only from flagged lots cannot estimate system escapes. If the reference is applied through sampling, the analysis should explain how cases were selected and how the total is estimated. Uncertainty matters especially when relevant defects are rare.

Technical evaluation should measure error against the reference and time to a decision. Inference time alone excludes signal acquisition, repetitions and human review. The economic analysis also needs to account for metrology capacity consumed by alerts. A small increase in false alarms can saturate a shared resource during a period of high load.

A comparison intended to isolate the algorithm must preserve illumination conditions. When evaluating the complete new equipment, comparison with the previous system can include the light-source change and its effects. Both questions are legitimate and need different designs. A purchasing decision may require the latter, while extending a model to another platform requires understanding how much of the improvement depends on the signal.

A result that disappears when layers are separated or review time is included weakens the economic hypothesis. An improvement concentrated in conditions unrepresentative of production weakens it too. The test should establish acceptable tolerances and costs in advance, with a way to return ambiguous cases to the usual procedure.

Lot-level analysis also requires distinguishing volume from exposure. A hundred lots of one recipe may contain many wafers and still have few independent deviation cases. A change in equipment or a common condition can affect several lots together. The analysis should preserve that grouping when estimating uncertainty and extend the test across different periods. A rate calculated over all wafers can look very stable while the costly decision still depends on a few lots.

To value freed capacity, examine the work queue. An additional review may finish during a quiet shift and delay other decisions during a peak. The delay cost in the example is constant for simplicity. In a plant it would be estimated from waiting times and effects on later steps. The comparison should show how the balance changes as delays rise and the cost of an escape falls.

## The Mistral partnership and engineering work

ASML and Mistral announced a strategic partnership in September 2025. ASML led the Series C with a €1.3 billion investment. The announcement put the stake at approximately 11% on a fully diluted basis. The 2025 report recorded 11.1% at year-end. The partnership includes exploring model applications in the product portfolio, research and internal operations. [Strategic agreement](https://www.investor.asml.com/news-releases/news-release-details/asml-mistral-ai-enter-strategic-partnership) · [2025 IFRS annual report](https://ourbrand.asml.com/m/6ea363f69344ebd4/original/asml-2025-annual-report-based-on-ifrs.pdf)

{{ include_html("snippets/analisis-de-empresas/europa/asml/inversion.html", anim_shell="on") }}

The investment and operational results belong to different accounts. The investment amount does not equal an annual tool budget or savings generated. The financial stake can have value even if an internal project never reaches deployment. To justify a specific workflow, an evaluator would need its scope, adaptation cost, restrictions on data and the human work that remains after introducing the model.

In June 2026 ASML described a pilot in which Mistral diagnosed certain subsystem errors more than 70% faster, with accuracy comparable to engineers. The company also reported more than 12,000 designs explored and an early customer validation of a generative capability in January 2026. These are results from different activities. Exploring a design does not mean approving it, and early validation does not demonstrate general adoption. [ASML, Machines behind the machines](https://www.asml.com/en/company/stories/2026/machines-behind-machines)

The diagnostic figure merits follow-up because it points to a bounded task. The number of cases, their selection, the distribution of times and the accuracy criterion remain unknown. The published percentage also does not identify the full cost per resolved incident. To measure that cost, the team would need to track time from opening to validated resolution, include checks and record whether the incident recurs.

A comparison with historical cases can help select a promising method. A later test with new incidents allows the team to observe context changes and review workload. Engineers could receive a recommendation and retain responsibility for verifying it. The economic effect depends on how many recommendations prove useful, how many need correction and how much time checking consumes. ASML's article does not publish all the data needed to calculate that balance.

## What installed-base accounts show

In the second quarter of 2026 ASML reported €9,326 million in net sales and €2,762 million in installed base management sales. In the third quarter it reported €11,662 million and €3,289 million respectively. ASML defines the second category as net service and field option sales. Its share moved from 29.6% to 28.2% by our calculation. The amount grew while its share declined because total sales grew faster. [Q2 2026 results](https://investor.asml.com/news-releases/news-release-details/q2-2026-financial-results) · [Q3 2026 results](https://www.investor.asml.com/news-releases/news-release-details/asml-reports-eu11.7-billion-total-net-sales-and-eu5.0-billion-net-income-q3-2026)

Management attributed the installed-base business exceeding its third-quarter expectations to stronger-than-expected demand for productivity upgrades. The observation indicates that customers pay for services and options for existing equipment. The category includes varied activities and identifies no machine-learning revenue. Evaluating a particular capability would require its price, penetration among compatible systems and support costs.

Group gross margin moved from 54.0% to 57.5% between the quarters. New systems sold were 86 and 113 units, while used systems were five and eight. Product mix, timing and other factors can affect margin. The figures cannot attribute the margin change to machine learning. They also cannot establish how many customers used YieldStar 1390 or a capability developed with Mistral. [Q2 results](https://investor.asml.com/news-releases/news-release-details/q2-2026-financial-results) · [Q3 results](https://www.investor.asml.com/news-releases/news-release-details/asml-reports-eu11.7-billion-total-net-sales-and-eu5.0-billion-net-income-q3-2026)

{{ include_html("snippets/analisis-de-empresas/europa/asml/parque.html", anim_shell="on") }}

In October, ASML placed its 2026 annual sales outlook at €44 billion to €45 billion. This is management guidance, subject to the year-end outcome. Demand for capacity to manufacture chips used in AI can drive equipment sales even if an internal algorithm contributes little to performance. This commercial route should be tracked separately from metrology improvements and engineering savings.

The reporting boundaries matter when comparing quarters. Installed base management covers net service and field option sales across the installed fleet. It is not a count of customers or a measure of how frequently a model is used. Even an increase in that revenue can reflect the timing of upgrades to existing machines. A more specific disclosure would identify eligible systems, activated capabilities, the period of use and the portion of revenue tied to the capability. Until then, the financial series supplies context for the business model and cannot validate the economics of the hypothetical lot test.

## Which hypothesis deserves an engineering test?

ASML and Mistral AI announced a partnership to explore models in products, research and operations, alongside a €1.3 billion investment. The [partnership announcement](https://www.investor.asml.com/news-releases/news-release-details/asml-mistral-ai-enter-strategic-partnership) documents the commitment and areas under exploration, not a production improvement attributable to a model. For an engineering team, the useful decision is which task can move from a bounded trial to repeated use.

{{ include_html("snippets/analisis-de-empresas/europa/asml/umbral-operativo.html", anim_shell="on") }}

An assistant might summarize logs, suggest hypotheses or help locate a fault. These tasks do not carry the same error cost. One prioritization signal is how many eligible investigations produce a hypothesis accepted by an engineer, using the same acceptance rule and an unassisted baseline. The denominator should count closed investigations, not model queries: several queries can belong to one incident.

The chart shows a hypothetical acceptance rate across 100 eligible investigations. At 20%, 20 hypotheses are accepted. At 40%, 40. At 60%, 60. It does not describe an ASML pilot. It separates system availability from technical usefulness and gives a decision rule: continue a trial if it helps close more investigations without increasing review, rework or total time.

The comparison needs tasks of similar difficulty and records of time from opening to closure, engineering hours, rejected suggestions and errors that passed review. If the assisted group receives easier cases, the raw rate misleads. Stratify by fault type and compare with the usual process over equivalent windows. The engineer retains authority to accept a hypothesis and order an intervention.

A false positive can send diagnosis toward a healthy subsystem. An omission can extend downtime or trigger a repeated repair. Acceptance therefore does not mean a confirmed root cause. Confirmation requires a machine test, service history or reproducible resolution. A scale decision also needs compute, integration, data-security and support costs. ASML’s announcement gives no denominators or pilot productivity results. An evaluation reporting closure rate, time and cost per investigation could change the thesis. The investment amount and announced scope cannot.

## Process correction is the useful signal

ASML’s product disclosures help locate where machine learning could add value. Embedded software steers and calibrates lithography machines, and machine-learning tools can speed up simulation and manufacturing. [ASML’s software overview](https://www.asml.com/en/technology/software) also describes using high-volume data to improve process control. That is an engineering capability, not a profitability measure attributable to the Mistral agreement.

The metrology chain offers an observable measure. [ASML’s accuracy explanation](https://www.asml.com/en/technology/lithography-principles/measuring-accuracy) says YieldStar measures overlay, feeds data back to the lithography system and enables real-time process corrections. ASML reports that a single lithography system can generate up to 31 terabytes of sensor data each week. That volume makes data quality and selection part of the challenge, since spurious correlations could prompt a correction to the wrong parameter. Off-line metrology remains an alternative, although it can take longer and provide less frequent adjustment.

The product context adds an attribution limit. [EUV](https://www.asml.com/en/products/euv-lithography-systems) prints advanced layers while [DUV](https://www.asml.com/en/products/duv-lithography-systems) continues to cover many other layers and nodes. [The broader portfolio](https://www.asml.com/en/products) combines computational modelling, optical metrology and e-beam inspection. An improvement observed in one recipe cannot be assumed across every technology, customer or production step. [ASML’s software engineering description](https://www.asml.com/en/careers/technical-fields/computer-science-jobs-software-engineering) confirms work across calibration, monitoring and machine learning, but it does not publish a rate of failures avoided for the pilot discussed in the article.

The sensible decision is to test one defined task against its current baseline. For YieldStar, useful measures include wafers measured, time to recipe, accepted corrections, false alarms, escaped defects and cost per wafer. For service assistance, measure diagnostic time and confirmed resolution, including engineer review. Faster technical output does not necessarily lower cost if it requires more compute, integration and validation. The thesis would strengthen with repeatable gains across comparable recipes and quality safeguards. It would weaken if the effect disappears after human review or conventional controls perform just as well. The material reviewed describes product capabilities and mechanisms, not the Mistral pilot’s itemised economics.

## What to check through 2028

Our hypothesis is that some value will emerge when ASML and its customers can connect a capability to a repeated decision. In metrology, the signal would be a lower cost per evaluated lot with comparable tolerances and an acceptable escape rate. In engineering, it would be lower time and cost per validated incident while maintaining quality. In both cases the question is how much human work and infrastructure are needed to sustain the result.

A documented accuracy improvement across recipes would strengthen the technical case. A service with identifiable pricing and adoption would help assess commercial value capture. Attributing a share to Mistral would require evidence of its specific intervention. If the result disappears when review is included, depends on laboratory conditions or a later instrument generation achieves the same performance with another method, the hypothesis would weaken.

The next useful data are modest and specific. They include lots evaluated, confirmed deviations, false alarms, escapes, total resolution time and operating cost. For the financial side, service sales broken down where possible and deployment costs by workflow would help. Until those measures are available, the evidence supports recognizing product capabilities and promising pilots. The size of the economic benefit attributable to machine learning remains open.

[Explore all company analyses](../index.md)
