---
title: TotalEnergies · How it uses AI
seo_title: "TotalEnergies AI use cases in predictive maintenance and work orders"
description: The cost of keeping an asset available · Predictive maintenance · From a signal to a work order
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "An early warning helps teams schedule maintenance."
  - "MethaneLive combines readings and alerts operators."
  - "Detection and verified repair mark the start and end of the response interval."
---

# TotalEnergies · How it uses AI

{{ include_html("snippets/analisis-de-empresas/europa/totalenergies/laboratorio.html", anim_shell="on") }}

On Monday, a maintenance manager receives a signal about a piece of equipment that is still running. The next scheduled shutdown is several weeks away. Waiting might allow the team to use that window and avoid an additional interruption. Bringing the review forward would require a justification for the expense and staff availability. The signal arrives before any failure has been confirmed. This is a hypothetical scene, but the decision captures the business problem posed by TotalEnergies’ predictive maintenance programme.

At another desk, a methane emission appears in the data from an asset. The monitoring team must establish what happened, alert the operator and check whether the correction has been completed. Here, hours matter in a different way. Early detection can reduce the amount emitted, provided the signal leads to effective action. Counting alerts and measuring the outcome of a repair require different records.

The company has reported numbers of monitored items of equipment, installed sensors and detected emissions. None alone establishes the return on its models. As at 21 December 2026, the business question is how much the outcome changes when a signal brings forward a decision previously made with different information. [VivaTech, June 2026][viva] · [MethaneLive][methane]

{{ include_html("snippets/analisis-de-empresas/europa/totalenergies/recorrido.html", anim_shell="on") }}

Time to receive a warning and time to fix its cause reflect different decisions. The latter also depends on who can intervene at the site.

## The cost of keeping an asset available

In 2025 TotalEnergies recorded $27.343 billion in cash flow from operating activities and $22.200 billion in gross investment. CFFO, its measure of cash flow from operations excluding working capital, reached $27.839 billion. The registration document explains the adjustments between the two cash flow measures. These are group figures covering many activities. They identify neither spending on predictive maintenance nor the revenue a particular alert might have protected. [2025 registration document, pp. 62 and 66 PDF][urd]

{{ include_html("snippets/analisis-de-empresas/europa/totalenergies/capital-publicado.html", anim_shell="on") }}

<figure>
  <img src="/assets/images/totalenergies/feyzin.jpg" width="1440" height="1080" style="width:100%;height:auto" loading="lazy" decoding="async" alt="View of the Feyzin refinery in France">
  <figcaption>Feyzin, France, in 2019. The photograph shows the industrial setting. The sensor count in this article covers upstream operations.<br><small><a href="https://commons.wikimedia.org/wiki/File:Vue_de_la_raffinerie_de_Feyzin_depuis_les_hauteurs_de_la_commune_(avril_2019).jpg">Sebleouf · Wikimedia Commons</a> · 2019-04-05 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

Availability matters because an investment remains exposed to the time during which the asset cannot deliver its intended service. An hour of downtime can have very different values depending on demand, available inventories and the possibility of recovering production later. The relevant figure for a review decision is the margin actually lost after considering those alternatives. Multiplying hours by the product’s selling price would overstate the benefit where variable costs are avoided or production can be recovered.

The third quarter of 2026 offers another reason to distinguish the measures. The group published $15.390 billion of cash flow from operating activities in the quarter and around $12.300 billion of CFFO. Working capital movements help explain why they differ. Neither the increase in cash flow nor the change in investment establishes a contribution from maintenance models. [Third-quarter results][q3] · [Cash flow statement, p. 8 PDF][q3cash]

An aggregate income statement can improve while a monitoring programme loses money. The reverse can happen if prices or margins in other businesses fall. Assessing the programme means choosing a unit that can be compared, such as a family of equipment over one year. The budget owner needs to know the incremental cost and the difference between what happened and what would reasonably have happened under the previous monitoring arrangements.

## Predictive maintenance · From a signal to a work order

In June 2026 TotalEnergies said it was monitoring nearly 3,000 pieces of equipment across its assets. According to the company, AI systems analyse data for early signs of potential failures so teams can plan maintenance. Its stated objective was to extend the system to tens of thousands of additional pieces of equipment. The initial figure measures monitoring coverage. The release gives no figures for alerts issued, alerts confirmed or hours of downtime avoided. [VivaTech, section on data and AI][viva]

A signal gains value when it reaches someone able to decide. In a maintenance programme, the alert would need to be considered alongside the equipment’s history, the next available window and the cost of bringing work forward. A review might result in a work order, further observation or closure without action. These are different outcomes. To understand performance, it is useful to record each transition and the time spent by the people reviewing the cases.

Closing an alert without action does not automatically make it a false alarm. Information may be insufficient, the deviation may have resolved itself or there may be an economic reason to wait. Classifying all such cases as model errors mixes detection quality with business judgement. Excluding them all removes the cost of review from the calculation. A useful evaluation retains the reason for closure and allows a sample to be reviewed later.

The comparison must include failures that produced no alert. Looking only at confirmed alerts helps assess their usefulness but leaves out the cost of missed events. The amount of advance notice also matters. A signal arriving after an intervention has already been decided may be technically correct and add little to the schedule. Dates in the records can distinguish the two cases without assuming that every subsequent repair was prompted by the model.

## The platform and the work that remains on site

In September 2025 TotalEnergies announced a three-year expansion of its collaboration with Cognite. The agreement aimed to extend an industrial data and AI platform to the company’s operated Upstream assets worldwide. The company presented the organisation and accessibility of data as a prerequisite for scaling applications. The announcement describes a planned rollout. The figure of nearly 3,000 monitored items published the following June does not establish that every asset covered by the agreement had been reached. [Agreement with Cognite][cognite]

The platform may reduce the time an analyst spends finding scattered information. That benefit has a different owner and cost from the benefit of avoiding downtime. Where the same data supports several applications, allocating the bill requires an explicit rule. Charging the full cost to one model could lead to its unfair rejection. Leaving out the shared infrastructure could make an application appear profitable on paper despite its dependence on substantial investment.

There is also a difference between having data and having data ready for comparison. Similar pieces of equipment may operate under different loads, have different ages or have undergone recent reviews. A change in operating conditions may look like a significant deviation if contextual information arrives late. Inventory quality and continuity of the data series affect the analyst’s work. Maintaining those data is part of the recurring cost even when the model produces no new alerts.

The final decision requires capacity to carry out the work. If the team receives a useful alert but has no reasonable window, the advance notice may lose its value. Bringing too many reviews forward increases demand for staff and can displace work with a higher benefit. Success needs to be measured through both time gained and resources used. The corporate release places teams in the planning role, although it does not describe internal approval rules or the division of responsibilities at each asset.

## Methane · From periodic surveys to continuous monitoring

TotalEnergies describes periodic leak detection and repair campaigns and the deployment of its AUSEA technology at Upstream assets since 2022. The company says its Upstream sites are surveyed with the technology at least once a year. This is a different layer of observation from continuous monitoring. A campaign gives a picture of the moment when it takes place. Between visits, an emission may appear and end before the next observation, or it may continue for weeks. [AUSEA, deployment and objectives][ausea]

In 2025 the company installed 13,000 sensors for permanent, real-time monitoring at its operated onshore and offshore Upstream sites. In June 2026 it presented MethaneLive as its global monitoring centre. The company explained that it combines digital tools with team expertise to analyse data, alert operators and recommend corrective action. Sensors count installed observation points. They do not count emissions, repairs or deployed models. [MethaneLive, June 2026][methane]

{{ include_html("snippets/analisis-de-empresas/europa/totalenergies/avisos.html", anim_shell="on") }}

From its launch in early 2026 to the 18 June announcement, MethaneLive had detected 35 fugitive emissions, according to TotalEnergies. The company said this enabled their correction through targeted maintenance. The release gave no figures for the mass avoided, the hours to correction for each event or the cost per event. Nor did it compare the outcome with the same sensors reviewed by people without the new algorithms. The 35 events cannot establish a detection rate or an AI success rate.

In October the company released a video about the centre. Its transcript describes the aggregation of data from different sources and the role of site teams. It says AI supports some technologies. It also mentions more than 13,000 trackers and more than 220 predictive emissions systems, alongside cameras being deployed. These systems are not interchangeable units. New sources expand what can be observed and may change the number of cases identified even if algorithm quality remains the same. [Corporate video, October][octvideo]

## What a reduction in total emissions means

The company reported a 65% reduction in methane emissions from operated assets in 2025 compared with 2020. Its published series falls from 64 kilotonnes of methane in 2020 to 29 in 2024 and 22.5 in 2025. The announced target for 2026 was a 70% reduction from 2020, rising to 80% by 2030. The percentages share a common baseline. The figures in the series are rounded and the targets are not results already achieved. [Corporate methane monitoring, May 2026][serie]

{{ include_html("snippets/analisis-de-empresas/europa/totalenergies/metano.html", anim_shell="on") }}

The cumulative reduction began well before MethaneLive reported its first 35 events. Emissions monitoring covers different sources and the company describes several measures to reduce them. Changes in the total combine changes in how assets operate, reduction measures and monitoring methods. The aggregate figure cannot assign a share of the improvement to a particular AI tool. Doing so would require identifying the emissions that would have occurred without it and for how long.

The picture also changes when measured in terms of intensity. The company reported methane intensity of 0.07% for its operated oil and gas production in 2025. Intensity relates emissions to a defined measure of activity. It can fall as production rises even if absolute emissions change little. Both measures and their scope are worth retaining, particularly when the mix of assets included changes.

The same caution applies to the number of events. If a new network reveals cases previously missed by surveys, the count can rise while the average duration of emissions falls. Fewer alerts could indicate genuine improvement or a loss of coverage. Distinguishing the two requires data on monitoring availability, confirmed events and time to correction. The direction of change in the count alone tells us little.

## An economic example using hours of downtime

Consider a hypothetical equipment family monitored for one year. Under existing monitoring and the usual review process, unplanned downtime is estimated at 1,000 hours. A policy adding the model might reduce this to 800. Assume a lost contribution margin of $600 per hour and an incremental annual cost of $90,000. The cost includes integration spread over the period, system use, alert review and additional work attributable to bringing interventions forward.

The difference of 200 hours is worth $120,000 if each hour carries that margin and production cannot be recovered later. After the $90,000 cost, the balance is $30,000. These invented figures illustrate the calculation. They represent neither a TotalEnergies forecast nor an estimate of its savings. The number of monitored items does not enter the calculation because the distribution of risks and costs across them is unknown.

{{ include_html("snippets/analisis-de-empresas/europa/totalenergies/coste.html", anim_shell="on") }}

If the model avoids only 100 hours, gross value falls to $60,000 and the balance becomes minus $30,000. Break-even is 150 hours avoided, with the other assumptions unchanged. The threshold gives the programme owner a specific question. Is there sufficient evidence that the new policy recovers at least that time compared with usual practice? If the answer depends on one or two exceptional failures, the annual result will be highly uncertain.

The value per hour may be lower if some production can be recovered. Suppose half the hours avoided would not have caused a margin loss because production could have been made up later. With 200 gross hours avoided and 100 hours of effective loss avoided, the value is again $60,000. The balance is negative by $30,000. At an asset with demand constraints or substitute capacity, the commercial schedule may matter as much as technical advance notice.

The example holds another calculation fixed. Bringing a review forward can replace work already planned or add an entire visit. Only the difference in cost belongs to the decision. If an alert moves a task from a scheduled shutdown into a separate window, the additional hours and resources must be included. If it avoids a more expensive intervention, that saving can be recognised where a defensible comparison exists. Recording rejected decisions helps explain why the programme’s economics differ between assets.

## What it costs to close a methane event

For emissions, the economic unit may be a confirmed event. Detection provides an initial reference point. The verified repair date indicates when the observed exposure ended. The actual release may have started before the alert. Estimating avoided mass requires comparing emissions over time with a scenario in which the intervention was not brought forward. The alert count alone provides neither dimension.

In a purely illustrative example, a confirmed emission is estimated at 4 kilograms per hour. Continuous monitoring would allow the correction to be completed 30 hours before the next periodic campaign. If the rate were constant over those 30 hours, the difference would be 120 kilograms of methane. The constant-rate assumption may fail. An earlier campaign might also have found the event through another route, or work might have been delayed by a lack of resources. The figure is valid only under the stated scenario.

Suppose the earlier review and correction cost an additional $1,800 and the economic value recognised for the case is $900. The direct balance is minus $900. A programme decision would need to consider its purpose, emissions commitments, applicable obligations and shared observation costs. An avoided tonne does not automatically generate revenue. An internal carbon price is not cash received either. Any valuation must specify what it represents and the unit in which it is expressed.

{{ include_html("snippets/analisis-de-empresas/europa/totalenergies/episodio.html", anim_shell="on") }}

If the measure is cost per kilogram avoided, the denominator must combine masses estimated using comparable methods and exclude events without a defensible duration. The number of excluded cases also needs to be shown. A small sample of quantifiable events may be unrepresentative of the whole. Cost per confirmed event answers a different question and may help with staffing, although it says nothing about environmental impact.

## A test that separates sensors, models and people

A simple comparison between the year before and the year after mixes several changes. In 2025 the company installed sensors for permanent monitoring and in early 2026 it introduced the MethaneLive centre. Observation frequency, organisation of work and digital analysis changed close together. Subsequent differences may result from any of them. A recent installation can also reveal older events that previously went unobserved.

For maintenance, a more informative test would compare equipment families with equivalent instrumentation, similar loads and complete failure records. One group would retain the usual review policy and another would incorporate the model under documented decision criteria. Changes in age, demand, previous maintenance and shutdown windows would need to be accounted for. The comparison must respect safety obligations and the rules applicable to each asset. Where random assignment is impractical, monitoring can be organised in phases.

The central measure would be the difference in unplanned downtime hours per thousand operating hours. Planned maintenance hours, review costs and recovered production would also need to be published. A reduction in unplanned stops accompanied by a sharp increase in reviews could leave a negative economic balance. Operating hours must be calculated identically for both groups and the observation period must cover enough events to avoid conclusions based on very few cases.

For methane, the comparison would hold sensor coverage constant and track the time each confirmed event takes to reach verified correction. Records would include detection, review, decision and verification dates, as well as estimated mass where a sufficient basis exists. A fall in average duration may reflect a different mix of detected events. Separating events by size and asset type, while showing distributions and open cases, would help interpret the change.

Reviewing samples of discarded alerts would help estimate some of the unproductive work. Periodic campaigns or other observations independent of the alert stream would help identify missed events. No single source provides a complete account of all emissions. Measurement uncertainty should accompany detection rates and mass estimates. An apparent improvement that disappears once coverage is matched would weaken the argument that the model explains the result.

## An alert ends when the repair is verified

TotalEnergies said MethaneLive had detected and enabled the correction of 35 fugitive emissions since early 2026, with more than 13,000 sensors installed during 2025 at operated Upstream assets. Its [MethaneLive announcement](https://totalenergies.com/newsroom/vivatech-with-methanelive-totalenergies-uses-data-to-support-methane-emissions-reduction/?lang=eng) gives no hours to repair, avoided methane mass or cost per event. Detection is an input to the workflow; verified repair is a different outcome and needs its own evidence.

{{ include_html("snippets/analisis-de-empresas/europa/totalenergies/umbral-operativo.html", anim_shell="on") }}

The operating sequence starts when a continuous reading crosses a threshold. The system locates the equipment and preserves the reading and timestamp. A site employee checks the point, rules out a false alarm and decides whether to open a work order. A technician isolates or repairs the leak and records what changed. A second reading confirms whether the signal fell. Without that final check, “detected” does not mean “corrected,” and “corrected” does not quantify emissions avoided.

The chart is hypothetical and compares hours from a valid alert to a confirmed repair as access urgency changes. A leak in an accessible area may be verified in the same shift. Equipment requiring a coordinated shutdown takes longer because the work order must fit safety and operating constraints. If the reading falls before intervention, a person should determine whether it was a fluctuation or intermittent leak rather than automatically closing the case. These figures are not TotalEnergies repair times and cannot be inferred from its 35 events.

A real test needs total alerts, inspections, confirmations, false alarms, work orders, repairs and post-repair readings, with period and asset scope. Estimating avoided methane requires comparable flow and counterfactual duration estimates, not just a repair count. Cost should include sensors, connectivity, inspection, intervention and downtime hours. Without an event denominator, a detection rate cannot be calculated either.

An audit would change the conclusion if it showed shorter repair time against comparable inspections and lower estimated emissions after excluding unquantifiable cases. If alerts rise without confirmation or repairs wait for parts, the model may add workload without improving the environmental result. Operators need to retain who validated the alert, who authorized the work order and which reading closed the event.

## When an industrial alert reaches the team able to act

A methane signal does not become an emissions reduction when it crosses a threshold. Detection technology needs to be tested under conditions close to a real facility to establish whether it identifies an event and whether an operator can act safely. TotalEnergies uses TADI, an experimental platform in Lacq, to assess sensors and detection methods before wider deployment. Testing reduces technical uncertainty, but does not by itself prove how every tool performs at every site. [TADI’s methane detection validation platform](https://totalenergies.com/news/news/methane-emissions-detection-tadi) connects laboratory work with operations.

The STORM workflow solves a different problem from data capture alone. At Tempa Rossa, TotalEnergies says the platform aggregates IoT sensor, video and weather signals in real time. A person in the control room first assesses the alert. An OGI infrared camera then helps verify it before field teams locate the source and correct it. The sequence distinguishes an automated anomaly from a confirmed leak and avoids dispatching staff based on an unvalidated signal. [The STORM case at Tempa Rossa](https://totalenergies.com/news/news/energy-horizon-season-1-episode-5-closing-gap) describes those steps.

The infrastructure also combines field data with remote observation. The 2026 report describes STORM as integrating IoT sensors, infrared cameras, acoustic data and weather with drone or satellite imagery. That variety helps locate an event and guide a response, but remote detection still requires inspection and confirmation of its source. The source describes the architecture and rollout initiated in 2025, not the number of additional leaks attributable to each modality. [The STORM description in the climate report](https://totalenergies.com/sites/g/files/nytnzq121/files/documents/totalenergies_transcript-sustainability-climate-2026-progress-report_2026_en.pdf#page=14) explains how the signals converge.

At COP29, the company announced that it would install continuous, real-time detection equipment across all operated Upstream assets by the end of 2025. The plan combines IoT sensors, infrared cameras, flow meters and PEMS at combustion sources. It is a measurement architecture with different signals, so a device count does not equal leaks detected or emissions avoided. Evaluating outcomes requires a defined event, confirmed repair and a consistent measure of methane mass avoided. [The continuous deployment announcement](https://totalenergies.com/newsroom/cop29-totalenergies-deploys-continuous-real-time-methane-emissions-detection/?lang=eng) sets out the technical commitment and timeline.

The 2026 climate progress presentation details permanent methane monitoring and technologies for combustion emissions. Its figures for cameras, pyrometers and PEMS show a programme combining equipment with different variables and purposes. Measuring outcomes would require a definition of an event, a verified repair and a consistent measure of methane mass avoided. An annual reduction may reflect new sensors, operational changes, lower activity or routine maintenance. [The 2026 Climate and Sustainability Progress Report presentation](https://totalenergies.com/system/files/documents/totalenergies_sustainability-climate-2026-progress-report-presentation_2026_en.pdf#page=39) documents deployment, not the counterfactual for each asset.

Management described the industrial platform as a basis for acting on more timely and numerous data points. In the 2025 results transcript, it explained a plan to multiply asset data points tenfold and connect them in real time through AspenTech, alongside preparing and contextualising those data. The alternative to expanding models may be to improve instrumentation, alarm rules and work orders first. The threshold for scaling should be a reproducible decline in downtime hours or verified emissions, net of false positives and intervention cost. [The 2025 results and objectives transcript](https://totalenergies.com/sites/g/files/nytnzq121/files/documents/totalenergies_2025-results-2026-objectives-transcript_2026_en.pdf#page=10) supports the technology direction, not a causal saving figure.

## What to watch through 2028

The Cognite agreement envisaged a three-year expansion from September 2025. A useful milestone would be knowing how many intended assets have usable data and how many use applications in real decisions. Connected equipment describes one stage of deployment. Cases linked to work orders describe another. The final effect requires a comparison of availability and cost that keeps excluded assets visible.

For methane, the corporate target for 2030 provides a horizon for aggregate emissions, while individual events are resolved over much shorter periods. A useful dashboard would show effective coverage, confirmed events, time to verification and estimated mass with uncertainty. It would also separate the contribution of continuous monitoring from the additional contribution of analytical tools. The October video describes the role of site teams and AI support for some technologies. That division of work matters when interpreting results.

The favourable hypothesis is that signals bring useful decisions forward and reduce losses or emission duration at a reasonable incremental cost. It would weaken if alerts arrive after decisions have already been made, if reviews increase without reducing downtime, or if correction times barely change under equivalent coverage. The alternative hypothesis attributes most of the progress to instrumentation and human coordination. It would weaken if comparable teams achieve persistent improvements after adding the model and those improvements survive the cost calculation.

For a business reader, the decisive evidence would have a simple form. An asset unit, a period, an explicit alternative and a full cost would allow the path from signal to outcome to be followed. TotalEnergies has published information on deployment and detected events. The next question is how much work changed because of those signals and what net value the change produced. Until that comparison is available, the return on the models remains open.

[Explore all company analyses](../index.md)

[viva]: https://totalenergies.com/newsroom/viva-tech-la-data-lia-au-service-de-la-strategie-de-transition-de-totalenergies-478376/?lang=eng
[methane]: https://totalenergies.com/newsroom/vivatech-with-methanelive-totalenergies-uses-data-to-support-methane-emissions-reduction/?lang=eng
[urd]: https://totalenergies.com/system/files/documents/totalenergies_universal-registration-document-2025_2026_en.pdf#page=66
[q3]: https://totalenergies.com/newsroom/resultats-du-troisieme-trimestre-2026-516472/?lang=eng
[q3cash]: https://totalenergies.com/sites/g/files/nytnzq121/files/documents/totalenergies_TotalEnergies-SE-Q3-26-limited-audit-review_2026_en.pdf#page=8
[cognite]: https://totalenergies.com/newsroom/digital-transformation-totalenergies-and-cognite-expand-their-partnership-scale/?lang=eng
[ausea]: https://totalenergies.com/projects/innovation-and-rd/ausea-innovative-technology-reducing-our-methane-emissions
[octvideo]: https://totalenergies.com/media/video/methanelive-heart-global-methane-monitoring
[serie]: https://totalenergies.com/news/news/methane-emissions-innovation-serving-enhanced-monitoring
