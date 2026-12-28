---
title: ABB · How it uses AI
seo_title: "ABB AI use cases in circuit breaker inspection and pump maintenance"
description: ABB’s revenue and the value to the customer · Inspection · Diverting a circuit breaker with a potential defect
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "The camera flags circuit breakers for inspection."
  - "ABB studied 30 pumps over 30 months."
  - "False alarms also take up maintenance time."
---

# ABB · How it uses AI

{{ include_html("snippets/analisis-de-empresas/europa/abb/laboratorio.html", anim_shell="on") }}

**Research cutoff:** December 21, 2026.

**Editorial interpretation.** A camera observes a circuit breaker moving along an ABB production line in Frosinone. If the system detects an anomaly, it sends a signal that allows the unit to be removed for review. At another factory, a sensor can warn the maintenance manager that a machine should be inspected before its next scheduled stop. The first decision affects the cost of delivering conforming units. The second affects the availability of an asset already operating for the customer. Both can benefit from machine learning and both need a reference against which to judge the intervention. [ABB, Frosinone inspection](https://www.abb.com/global/en/company/innovation/news/solving-real-world-problems-fast) · [ABB Review, pumps](https://new.abb.com/news/detail/25556/transforming-condition-monitoring-of-rotating-machines)

The public evidence operates at different levels. ABB reports a reduction in manual inspection time at one factory. A 30-month study examines pump condition indicators. A later case describes finding a worn fan. None of these alone provides the full cost per conforming unit or the hours of downtime avoided across the installed fleet. Those are the measures needed to assess industrial and commercial results.

{{ include_html("snippets/analisis-de-empresas/europa/abb/recorrido.html", anim_shell="on") }}

## ABB’s revenue and the value to the customer

ABB recorded $33.220 billion in revenue and $6.314 billion in operational EBITA in 2025. The operational EBITA margin was 19.0%. The figures cover continuing operations. Electrification, Motion and Automation were the three business areas. The company reported Robotics as discontinued operations from the fourth quarter of 2025 and integrated Machine Automation into Automation. Operational EBITA is an alternative performance measure defined and reconciled in ABB's accounts. Its margin uses operational revenues as defined by ABB. [2025 key figures](https://www.abb.com/global/en/company/annual-reporting-suite/key-figures) · [2025 financial report](https://library.e.abb.com/public/b32991481e8b4418a5c5261c5ff25440/ABB%20Financial%20Report%202025.pdf) · [Chairman’s letter](https://www.abb.com/global/en/company/annual-reporting-suite/chairmans-letter)

{{ include_html("snippets/analisis-de-empresas/europa/abb/capital-publicado.html", anim_shell="on") }}

The distinction between activities matters when interpreting news about robots. In October 2025 ABB announced an agreement to sell Robotics to SoftBank at an enterprise value of $5.375 billion. On November 5, 2026, it said SoftBank had informed it that the Chinese authority prohibited acquisition of the Robotics business in China. The parties were still in dialogue. That communication had no confirmation of closing at the research cutoff. Classification as discontinued operations and the actual transfer of ownership are separate events. [Announced agreement](https://www.abb.com/global/en/news/129685/abb-to-divest-robotics-division-to-softbank-group) · [November update](https://www.abb.com/global/en/news/140154/update-on-divestment-of-abb-robotics)

<figure>
  <img src="/assets/images/abb/blaichach.jpg" width="1280" height="823" style="width:100%;height:auto" loading="lazy" decoding="async" alt="ABB IRB 7600 robot in BBS Automation’s cleanroom">
  <figcaption>Blaichach, Germany. This robot is at a BBS Automation facility. The photo shows ABB equipment outside the Frosinone case.<br><small><a href="https://commons.wikimedia.org/wiki/File:Reinraum_BBS_Automation_Blaichach.jpg">Clemenspool · Wikimedia Commons</a> · 2023-02-10 · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a> · Resized and recompressed</small></figcaption>
</figure>

At an ABB factory, better inspection can reduce manual work, unnecessary rejection or costs associated with defects that escape. The gain first appears in ABB's industrial operations. At a customer plant, better maintenance initially benefits the asset owner. ABB can capture some of that value through equipment, integration, software or services. Calculating how much it captures would require prices, contracts, delivery costs and adoption. Consolidated revenues provide no breakdown of the value of these machine-learning applications.

Results published in October 2026 provide context. In the third quarter ABB recorded revenue of $9.701 billion against $8.491 billion a year earlier. Operational EBITA was $2.026 billion against $1.633 billion and its margin rose from 19.2% to 20.8%. Orders reached $12.055 billion against $8.606 billion. Management highlighted data-center demand and operational improvement. These group figures cover many products and markets. They cannot attribute the margin increase to Frosinone computer vision or predictive maintenance. [ABB, Q3 2026 results](https://www.abb.com/global/en/news/139696/q3-2026-results)

## Frosinone · What happens when a camera flags a unit

ABB described high-resolution cameras capturing images of circuit breakers during manufacturing in 2025. Analysis runs on industrial computers at the plant. If the system detects a defect, it sends a signal through a standardized interface that can trigger diversion of the unit. Units without detected anomalies continue. Local architecture avoids the time needed to transfer large volumes of images to a remote cloud for that decision. The process still needs quality criteria, diversion mechanisms and verification of flagged cases. [ABB, Frosinone case](https://www.abb.com/global/en/company/innovation/news/solving-real-world-problems-fast)

The company reported a 20–40% reduction in manual inspection time in the case. It also described validation and delivery of a working proof of concept within one quarter. These are two different measures. The first concerns manual work time, and the second the time needed to develop and validate a trial. The publication gives no number of units included in the saving measurement, period covered or defects that escaped. It also provides no cost per conforming unit or return on investment for the entire plant. [ABB Review 02/2025](https://library.e.abb.com/public/ab57d194c3ec42c49916fd6b0b8bbb53/ABB%20Review%2002-2025%20Through%20the%20eyes%20of%20machines.pdf#page=28)

{{ include_html("snippets/analisis-de-empresas/europa/abb/avisos.html", anim_shell="on") }}

To interpret the reduction, reconstruct the previous work. An inspector might check the appearance of each unit, set aside uncertain ones and record the result. With a vision system, some of that task can shift to alert review and system maintenance. Released manual time has value if it is reassigned to useful work or reduces an actual expense. A low-volume shift can save minutes without changing staffing costs. A line constrained by another process can maintain the same total output.

Quality requires another denominator. If the camera flags more units, it may detect more defects and also generate more false alarms. A diverted breaker that proves conforming consumes review time and can interrupt flow. A defect that moves on may cause rework, later rejection or a quality risk. Severity depends on the type of defect and the controls that remain. An aggregate rate can conceal important differences between surface and functional defects.

The vision model cannot see every relevant property of the product. Lighting, part position and resolution determine what information enters the image. An internal electrical fault may require a different test. To decide which controls to retain, the quality owner needs an inventory of detectable defects and complementary tests. Evaluation should follow a unit through to its final disposition, with traceability of human reviews.

## The signal must arrive before the next step

In its [Frosinone inspection case](https://www.abb.com/global/en/company/innovation/news/solving-real-world-problems-fast), ABB describes cameras capturing circuit breakers during manufacture and a local model that can send a diversion signal through an API. The improvement depends on inference arriving before the unit moves beyond the point where it can still be removed. The publication gives neither latency nor the distance between inspection and the next operation.

{{ include_html("snippets/analisis-de-empresas/europa/abb/umbral-operativo.html", anim_shell="on") }}

The part passes a physical point where the camera captures its condition. An industrial computer analyses the image and an interface sends a decision to the mechanism that lets the unit continue or diverts it. The test is not only the number of defects detected. It must also confirm that the instruction arrives in time, that the correct unit changes path and that the equipment can continue to the next cycle without creating a new queue.

The chart compares, in seconds per breaker, the hypothetical time from capture to signal with the time available before the next line step. If there is enough margin, the signal can trigger diversion. If the two times are equal, any variation in cycle or load may let the defect continue. If analysis finishes late, inspection only documents the unit after it has passed the useful point. The figures are illustrative and do not describe ABB’s line.

An incorrect diversion can remove a conforming breaker, interrupt the sequence and occupy a person in review. A missed defect can let a faulty unit advance and move rework to a later station. Each unit should therefore retain its identifier, image, timestamp, classification, diversion result and final check. The test would include both flagged units and a sample of those that continued, with independent review of the defect and the actual line status.

The primary measure would be confirmed defects diverted before the next process per thousand eligible units. Alongside it, the team would record false alerts, signal latency, line stops and review minutes. A comparator would use the previous quality control on equivalent units and shifts. The denominator cannot be limited to images the model accepted, because camera or lighting failures are part of the process too.

The Frosinone case describes breaker inspection improvement. ABB’s sale of Robotics to SoftBank is a separate corporate transaction. In November 2026, [ABB said it remained in dialogue](https://resources.news.e.abb.com/attachments/published/140154/en-US/0A15DBC92198/20261105_Update_on_divestment_of_ABB_Robotics_EN.pdf#page=1) after a ban was reported on acquiring the Robotics business in China. That status neither proves nor changes latency or inspection quality at Frosinone. Supporting the industrial improvement requires line measures and an omission rate, not the closing of a different transaction.

## An economic test for 10,000 breakers

The following comparison is hypothetical. It does not reproduce Frosinone results or ABB prices. Suppose a series of 10,000 breakers contains 100 defective units according to an independent reference. The initial procedure flags 200 units for review. Of these, 90 are defective and 110 are false alarms. Ten defects escape this control. The assisted method flags 300 units, finds 95 defects and generates 205 false alarms. Five defects escape.

| Item | Initial method | Assisted method |
|---|---:|---:|
| Units produced | 10,000 | 10,000 |
| Defects according to reference | 100 | 100 |
| Units reviewed | 200 | 300 |
| Defects detected | 90 | 95 |
| False alarms | 110 | 205 |
| Defects escaping | 10 | 5 |
| Review at $3 per unit | $600 | $900 |
| Additional handling at $8 per false alarm | $880 | $1,640 |
| Cost at $500 per escape | $5,000 | $2,500 |
| Incremental system cost | $0 | $1,200 |
| **Total cost** | **$6,480** | **$6,240** |

Of the 100 extra inspections in this example, five uncover defects and 95 are false alarms.

{{ include_html("snippets/analisis-de-empresas/europa/abb/defectos.html", anim_shell="on") }}

The system prevents five escapes, valued at $2,500. It requires one hundred additional reviews costing $300 and generates 95 additional false alarms costing $760. Incremental cost of $1,200 leaves a saving of $240 per 10,000 units. Before that cost, the assisted method totals $5,040. The break-even incremental cost is $1,440. Above it, the comparison ceases to be favorable under these assumptions.

Review and false-alarm handling costs have been separated to avoid counting the same work twice. The $8 represents an additional consequence of diverting a conforming unit. The $500 per escape represents expected downstream cost under the example's assumption. A factory would need to estimate that amount from repair, rejection and subsequent-control data. Safety consequences require their own acceptance criteria even when expected monetary value appears small.

{{ include_html("snippets/analisis-de-empresas/europa/abb/coste.html", anim_shell="on") }}

## When detecting more defects pays off

Sensitivity moves from 90 of 100 defects to 95 of 100. False alarms move from 110 of 9,900 conforming units to 205 of 9,900. Escapes are 1 and 0.5 per thousand units produced respectively. Both bases matter. Sensitivity describes known defects and the escape rate expresses how many pass relative to production volume. The false-alarm rate describes the work imposed on conforming units.

The balance is narrow. If cost per escape falls to $400, the five avoided escapes are worth $2,000. Additional review, false-alarm and system costs total $2,260, so the assisted method costs $260 more. If system cost rises to $1,500 with everything else unchanged, it exceeds the threshold by $60. This sensitivity shows why a percentage of time saved is insufficient for an investment decision.

A useful way to examine the assumptions is to keep the number of defects fixed and vary the cost of each decision. A line with a reliable downstream functional test may catch an escaped visual defect before shipment. Its incremental escape cost could then be limited to the work already performed and the cost of repair. A defect discovered after shipment could have very different consequences. The model must therefore specify where the escape occurs and which subsequent controls are assumed to work. A single average cost can be misleading if the mix of defect types changes between the two methods.

The example also assumes the review can correctly classify all flagged units. If inspectors miss some defects in diverted units, those mistakes have to be included in the final escape count. If a conforming unit is mistakenly rejected after review, its loss belongs in the comparison too. A more complete calculation would follow units through inspection, review and final disposition. This is especially important when the costs of a mistaken rejection and a missed defect differ substantially.

## How to demonstrate the result on a real line

The quality team must define in advance what counts as a defect, which units form the reference and at what point a defect is considered to have escaped. The reference may combine expert inspection and functional tests depending on defect type. Reviewing only units flagged by the camera would prevent measurement of how many anomalies it missed. A sample of unflagged units must also be verified, with an explanation of how the total number of escapes is estimated.

A parallel comparison can record decisions from the previous and new methods while the authorized procedure continues to govern the line. Discrepant cases require independent review. Records should separate product families, shifts, lighting changes and model versions. If results improve only for a common reference and worsen for a rare variant, the line average can conceal a relevant problem.

Incremental cost includes cameras, computers, integration with line control, maintenance, revalidation and engineering time. Capital expenses should be allocated to the period and volume assessed using an explicit method. Downtime caused by diversion and review-station capacity also matter. A fast system that sends too many units to a saturated queue can reduce total throughput.

The test should set an acceptable escape limit by defect family and observe enough units to estimate uncertainty. When serious defects are rare, the absence of escapes in a small sample provides little certainty. Historical data can help include difficult cases, while a prospective assessment can observe process changes. Results should include complete manual work, interventions and exceptions alongside inference time.

A camera with inspection rules and review of ambiguous cases offers a comparator. If rules resolve a stable geometric feature at lower cost, machine learning must justify its complexity on the remaining cases. The comparison should use the same products and acceptance criteria. Behavior after supplier changes or camera adjustments also deserves testing.

To turn the result into an investment decision, the economic horizon needs definition. A camera may serve for years while product references change more often. Adapting the model to a new variant can recur at every launch. The plant manager should estimate the volume passing through the system over its useful life and allocate fixed costs over that volume. A low-volume line can have different economics from one producing long runs.

It is also worth observing how work shifts between teams. A reduction in average manual time can coexist with a backlog of reviews at the end of a shift. Overtime and retained units belong in the assessment where relevant. If reassigned staff perform additional checks, the benefit may appear as improved quality. To value that route, measure the defects found and the downstream cost that actually changes.

A deployment decision can proceed by product family. References with visible defects and stable conditions offer a bounded first test. Variants with frequent changes require further evidence. The quality owner's authorization should retain criteria for returning to the earlier procedure when image conditions change or verified disagreements increase.

## Pumps · When to schedule an inspection

In maintenance, the asset continues providing service while signals about its condition accumulate. An alert can lead to data review, physical inspection or a scheduled intervention. Each response consumes resources. A useful alert arrives with enough time to prepare spare parts and coordinate a stop. An alert that is too early or imprecise can cause unnecessary disassembly. A late alert leaves little time to act.

A study published in ABB Review in 2019 describes a pilot installation over 30 months at a customer plant. It collected vibration data several times a day from 30 pumps. The work combined sensors, machine learning and equipment knowledge to forecast condition indicators. ABB reported that indicators in the case could be predicted up to two weeks ahead. The horizon describes the observed indicator and pilot model. A specific failure may develop differently. The publication presents response scenarios and emphasizes data consistency when a sensor is moved or replaced. [ABB Review, 2019 study](https://new.abb.com/news/detail/25556/transforming-condition-monitoring-of-rotating-machines)

Evaluating the pilot requires distinguishing indicator prediction, cause diagnosis and failure prevention. An elevated indicator can justify inspection while still requiring checks to determine the cause. An early repair can be useful even when failure is never observed. That is precisely why the number of downtime hours avoided is difficult to establish. A comparator is needed to represent what conventional alarms and calendar-based maintenance would have produced.

In March 2026 ABB described a case at a paperboard plant in Tamil Nadu. A sensor flagged abnormal temperature behavior on a motor, with surface temperature above the 85°C threshold. Remote analysis guided a local check that found a worn fan. Replacement returned temperature to normal levels. ABB considered that a potential major shutdown had been prevented. The case documents an alert and a specific intervention. The release gives no number of motors monitored, false-alarm rate or history needed to measure the probability of an avoided failure. [ABB, Tamil Nadu](https://new.abb.com/news/detail/133365/driving-reliability-through-predictive-maintenance-with-abb-ability-predictive-intelligence)

{{ include_html("snippets/analisis-de-empresas/europa/abb/motor.html", anim_shell="on") }}

The case illustrates the maintenance manager's role. The system supplies a signal. A remote specialist examines the context and local staff verify the component. Value depends on that chain working within the time available. If data are interrupted or motor load changes, the team must distinguish a process anomaly from real degradation. Recording the confirmed cause of each alert helps review thresholds and recognize repeated alerts.

The pilot's 30 pumps and 30 months describe the scope of data collection. They do not tell us how many failures occurred or how many independent examples of each failure mode were available. Repeated readings from the same pump are valuable for identifying a trend, but they do not represent independent machines. An assessment should report the number of assets, operating hours and confirmed events, together with the distribution of events across assets. A model can forecast a slowly changing indicator well while still having limited evidence for a rare failure mode.

A practical maintenance decision also depends on the lead time of the intervention. A warning can be useful when it arrives early enough to obtain a spare part and coordinate a planned stop. The same warning may prompt unnecessary work if the asset can safely operate until the next scheduled service. Record when the alert was issued, when an engineer checked it and what action followed. Those timestamps help distinguish the model's forecast horizon from the usable time available to the maintenance team.

## Measuring availability and cost per asset

A maintenance assessment can compare groups of pumps with similar age, load, environment and criticality. The observation period must include enough operating hours and events. Unplanned downtime hours per 1,000 operating hours provide an availability measure if the included times are clearly defined. Planned stops should be recorded separately because an early intervention can move work between categories.

Alerts per asset and period, confirmed diagnoses, unnecessary interventions and failures without warning are also needed. An alarm arriving two weeks early can be valuable when a part has a long delivery lead time. For a component in stock, the same horizon may contribute less. Review frequency and duration determine the cost of sustaining the service. Fleet tracking permits a comparison of these costs with the value of recovered availability.

Downtime cost depends on spare capacity and whether the process can recover production later. A redundant pump and a single pump in a critical stage have different economic consequences. A real calculation should use lost production margin, intervention costs and actual duration, avoiding valuation of every stopped hour at the product's selling price. Safety and environmental consequences have their own operating limits.

Comparison with threshold alarms and scheduled maintenance helps identify where the model adds value. If a conventional threshold already warns in time, incremental benefit can be small. If the model reduces unnecessary interventions without increasing failures, value may appear in maintenance-team hours. The hypothesis weakens when false alarms consume the saving or when improvement disappears across assets with the same load.

For a customer considering wider deployment, the comparison should include installation and ongoing service costs for each class of asset. Sensors need commissioning and their data need to remain comparable over time. A sensor replacement can change the signal even when the machine itself has not deteriorated. If that change triggers an alert, an engineer may have to investigate before deciding whether the equipment needs attention. The time spent on such investigations is part of the cost of monitoring.

A deployment can be evaluated in stages. Start with a defined group of comparable pumps and record all alerts alongside the existing maintenance decisions. Then compare confirmed findings, interventions and downtime over a sufficiently long period. Expand to another group only after checking whether the same thresholds and review process remain useful. If the second group operates under different loads, report its results separately. An average across both groups can conceal a deterioration in one operating environment.

The financial calculation should also distinguish a reduction in spending from a gain in available capacity. Avoiding a planned intervention may save parts and labor. Avoiding an unplanned stop may allow production to continue, but the value depends on whether the plant can recover the output later. Both effects can matter, and each requires an explicit estimate. Counting the full value of recovered output and the same output again as a separate availability benefit would overstate the result.

## Which clock stops when a fault is detected?

If a motor starts vibrating on Monday and a technician arrives with a replacement part on Thursday, a factory has at least three times to record. When did the first signal appear? When did someone decide to intervene? How many hours was the line actually down? An earlier warning can lengthen the first interval while shortening the last.

[ABB’s Intelleqt motor](https://resources.news.e.abb.com/attachments/published/140646/en-US/63C58FDBF6A7/241126_ABB_helps_scale_industrial_AI_with_worlds_first_motor_featuring_built-in_intelligence_EN.pdf#page=1) processes information on the equipment itself to flag faults. ABB cites a potential reduction of up to 50% in unplanned downtime. In a separate [account of predictive maintenance](https://www.abb.com/global/en/company/stories/ai-predictive-maintenance), it credits Genix APM 360 with a 70% reduction in downtime. That page leaves out the asset, observation period and baseline needed to apply the figure to this line. Adding the percentages would count twice any hour that both tools helped save.

[ABB’s description of Genix](https://www.abb.com/global/en/news/139310/from-industrial-data-to-intelligent-action-how-abb-genix-advances-automation-to-autonomous-operations) explains how it combines industrial data and recommends actions. The next step requires tools suited to the equipment. For measurement instruments, for example, [My Measurement Assistant+](https://resources.news.e.abb.com/attachments/published/135066/en-US/103A1D19D915/Press_release_-_English.pdf#page=1) lets technicians check service history, review diagnostics and request remote support. If the part is already in stock, identifying it before the trip could save a second visit.

The toughest test would start with motors that already have conventional monitoring. For each alert I would record the date of the next scheduled service and the physical evidence of a fault. If a technician finds wear during a planned stop, only the work that changed can be credited to the warning. Valuing an avoided interruption would require evidence that the component was likely to fail before that service date.

## What ABB could capture by 2028

The three cases show different routes. Frosinone offers an opportunity to reduce inspection work at an ABB factory. The pump pilot explores extending monitoring to less critical equipment at contained cost. Tamil Nadu shows an intervention supported by sensors and specialists. Available evidence does not establish that all customers obtain the same result or that deployment is profitable on every asset.

Our hypothesis is that ABB can expand value when it turns a local improvement into a repeatable service with known installation and support costs. For inspection we would look for cost per conforming unit and escapes per 1,000 products, separated by defect. For maintenance we would look for unplanned downtime hours per 1,000 operating hours, false alarms and total cost per asset. Comparisons should cover multiple installations and keep process differences visible.

Financially, the relevant questions concern revenues from associated equipment, software and services and margin after support. Group figures help track the business but lack that breakdown for these applications. Improved operational EBITA can come from volume, product mix, prices or productivity unrelated to AI. The Robotics update also reminds readers that changes in reporting perimeter can alter comparisons across periods.

The scenario would strengthen with repeated results across plants, controlled escape rates and evidence that cost per asset falls as installation expands. It would weaken if improvements depend on a specialist team that is hard to replicate, if model maintenance absorbs the saving or if existing controls achieve equivalent results at lower cost. Until those measures are available, the strongest conclusion is that ABB has documented concrete industrial decisions with promising results and meaningful measurement limits.

[Explore all company analyses](../index.md)
