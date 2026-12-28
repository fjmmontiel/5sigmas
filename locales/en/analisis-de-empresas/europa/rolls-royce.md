---
title: Rolls-Royce · How it uses AI
seo_title: "Rolls-Royce AI use cases in engine monitoring and maintenance"
description: Detecting signals while an engine is in service · Scheduling a visit a workshop can carry out
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "A specialist decides whether an engine trend needs follow-up."
  - "Optimiser brings together planned work, capacity and spare parts."
  - "Comparing engines from the same family helps explain time out of service."
---

# Rolls-Royce · How it uses AI

{{ include_html("snippets/analisis-de-empresas/europa/rolls-royce/laboratorio.html", anim_shell="on") }}

**Research cutoff:** December 21, 2026.

**The decision.** An airline reports a signal for follow-up on a civil engine. A specialist must assess whether it warrants attention and, if a visit is appropriate, the aftermarket team must find a shop able to accommodate it. The first decision concerns engine condition. The second brings together customer commitments, capacity, material availability and execution constraints. Rolls-Royce provides monitoring and is working on planning across its network. The economic opportunity arises when both decisions leave enough time to act and the plan can withstand changes that arrive later. [Rolls-Royce, EHM](https://www.rolls-royce.com/products-and-services/civil-aerospace/services/ehm.aspx) · [Microsoft, Optimiser case](https://ukstories.microsoft.com/features/rolls-royce-explores-how-ai-can-help-keep-more-aircraft-flying-for-longer/).

The case allows us to separate three layers of evidence. The company describes an established monitoring service. An account with its supplier explains an optimisation tool and the exploration of AI agents on that foundation. Financial results show the scale of the civil business, although they provide no public calculation of the benefit attributable to the tool. The question for an operations leader is what it costs to improve a particular decision and what result would establish that improvement.

{{ include_html("snippets/analisis-de-empresas/europa/rolls-royce/recorrido.html", anim_shell="on") }}

## Detecting signals while an engine is in service

### From signal to review

A useful signal must reach someone who can interpret it. Engine Health Monitoring, EHM, brings together information from engines in service and specialist analysis to support follow-up. A trend may warrant reviewing the case, requesting further information or continuing observation. The decision depends on operating context and applicable procedures. An alert alone cannot establish engine condition or authorise a return to service. To evaluate the system, the relevant questions are which decisions change and how much notice the team receives.

<figure>
  <img src="/assets/images/rolls-royce/motor.jpg" width="1440" height="961" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Trent XWB engine installed on an Airbus A350 in Berlin">
  <figcaption>An A350’s Trent XWB in Berlin, June 2016. An alert on an engine in service can require a shop slot, parts and staff at the same time.<br><small><a href="https://commons.wikimedia.org/wiki/File:Rolls-Royce_Trent_XWB_on_Airbus_A350-941_F-WWCF_MSN002_ILA_Berlin_2016_10.jpg">Julian Herzog · Wikimedia Commons</a> · 2016-06-02 · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

In 2020 Rolls-Royce reported that more than 11,000 engines were connected to its AI-enabled predictive maintenance systems and that it monitored about 3,000 engines in flight at a time. These figures describe that period. The first is a connected population and the second approximate concurrency. Adding them would double count overlapping engines, while treating concurrency as the annual number of distinct engines would change the unit. Neither figure measures failures avoided. The EHM description explains the service without automatically updating the 2020 figures to 2026. [Rolls-Royce, 2020 account](https://www.rolls-royce.com/media/our-stories/insights/2020/ethical-ai-in-op-practice.aspx).

## Measuring follow-up

It helps to distinguish the signal, its review and the action. An early but nonspecific alert may consume specialist time without changing the schedule. A late alert may provide correct information and leave little room to reorganise resources. Counting alerts alone rewards both outcomes equally. A business review should count alerts examined, documented decisions and hours consumed, alongside the distribution of time between the first useful signal and the decision. Each denominator should remain available by engine family and period.

Consider two engines in the same family with different service histories because of their routes and utilisation patterns. Comparing their signals without that context could attribute pre-existing differences to the tool. A retrospective assessment should reconstruct the information available at each date and avoid using facts learned later. The comparison can begin with similar cases and independent review of decisions. An association with fewer subsequent incidents would require sufficient follow-up and a stable definition of an incident.

It also matters to record cases where no action was taken. A list containing only alerts that led to a visit removes the work spent reviewing signals that were dismissed. That review has a cost even when the final decision is to keep monitoring. Conversely, a case with no prior alert requires separate investigation before it can be classified as a detection failure. Causes may lie outside the available data or in an operational decision unrelated to the system. Public evidence does not establish false-positive or false-negative rates for EHM.

## Lead time and context

The distinction between observation and decision becomes particularly important when a customer must confirm an availability window. A commercial lead may need to communicate a forecast before enough information exists to commit to a visit. At that point, an interval and a review date can convey uncertainty. A single date presented as firm too early may require commitments to be renegotiated later. The value of advance notice depends on information arriving while meaningful options remain open.

For a monitoring evaluation, I would create a record for each episode. It would include the date of the first available signal, the review date, the specialist's decision and the time it reaches the planning team. It would also record whether another channel had already identified the information. This separates time gained by the system from time spent relaying an observation someone already knew. Related episodes should be grouped so that successive notices about one engine do not artificially inflate activity.

One lead-time measure could be the median days between a signal that prompted a decision and the date when a planning window would have needed to close. It should be accompanied by the distribution and the number of eligible episodes. The reference date can depend on the shop and change with the season. Keeping the version of the calendar used in each decision therefore matters. Without that reference, an apparent improvement might simply mean the calendar began closing earlier.

A quality review should include notices that led to no change and cases arriving through other channels. A panel consisting only of successful decisions would give an incomplete picture of the effort. The sources reviewed do not publish an outcome matrix from which sensitivity, precision or average review cost can be calculated for a defined population. That absence limits public evaluation. It does not establish that the service lacks value for customers.

## Scheduling a visit a workshop can carry out

### Capacity and commitments

When a visit is expected, the network must coordinate dates and resources. A free slot has value if the shop has the required capabilities and approvals and can access the expected materials. Changes in demand or availability can invalidate an assignment that previously looked reasonable. The decision affects other customers with existing commitments. The work involves assessing alternatives and communicating the consequences of moving a visit across the rest of the programme.

Microsoft's October 2026 account places MRO Optimiser within a wider sales, inventory and operations planning transformation, SIOP, undertaken by Rolls-Royce with Boston Consulting Group. It describes a tool that considers inputs and constraints to identify planning outcomes. It also explains that Rolls-Royce is exploring with Microsoft how agents can bring information from different areas together and support more frequent reviews. Accountability remains with people. The article identifies more than 40 business systems moved to Azure, a digital foundation extending beyond Optimiser. [Microsoft, case and statements from Rolls-Royce leads](https://ukstories.microsoft.com/features/rolls-royce-explores-how-ai-can-help-keep-more-aircraft-flying-for-longer/).

{{ include_html("snippets/analisis-de-empresas/europa/rolls-royce/avisos.html", anim_shell="on") }}

## What the evidence establishes

That sequence matters. The planning programme already included optimisation and organisational changes. Agents appear as an exploration intended to extend coordination capability. The article describes exercises that previously involved four or five people for about a week and could be materially reduced. It gives no comparable subsequent duration or series of hours actually saved. It also does not identify what share of visits used each component. Reporting a specific reduction as an observed result would go beyond the published account.

Microsoft says Rolls-Royce managed close to 1,500 engine shop visits in 2025. That scale explains why revisions to the plan deserve attention. One visit can require several assignment decisions, while one review can affect multiple visits. Counting visits therefore does not directly give the number of planning exercises. Nor do all visits consume equal capacity. An estimate multiplying a week of work by 1,500 visits would assume a unit of work the account does not establish.

Common information can create value before agents are introduced. A shared calendar with consistent records of capacity and commitments reduces disputes over versions of the plan. A conventional optimisation tool can compare alternatives under explicit constraints. Agents would justify their additional cost if they improve a further part of the process, such as preparing a review when several inputs change. To establish that effect, the appropriate comparison is with the existing shared procedure and optimiser. Comparison with an older manual process would combine several interventions.

A useful review preserves the decision history. The team should be able to reconstruct which alternatives were available, which constraints ruled out a slot and who approved a change. When a recommendation is modified, recording the reason helps distinguish data errors, commercial changes and limitations of the method. The record matters equally when the decision is to retain the plan. A tool that proposes many changes can appear active while increasing coordination work and uncertainty for airlines.

## A scheduling decision

Imagine two candidate slots in a civil network. The first allows an early start with a tight material availability window. The second starts later and has a firmer supply commitment. The planner must assess what happens if the first date moves and which other visits depend on it. This example does not describe an actual Rolls-Royce case. It shows why ranking slots solely by start date can produce a fragile schedule. The decision needs to identify the conditions under which each option would be preferable.

The same change can create different costs for each participant. One airline may have a spare engine and absorb part of the wait, while another faces a commercial commitment that is harder to change. The manufacturer may have different obligations under its service contracts. An objective that reduces total days can distribute benefits unevenly. The negotiation needs to clarify which constraints are mandatory, which commitments can move and who bears the cost when two visits compete.

The Microsoft account presents Optimiser as part of a planning transformation. An independent evaluation should distinguish four activities. First, data are collected under a common definition. Capacity constraints and commitments are then identified. The optimiser proposes a schedule. Finally, the team reviews changes and communicates decisions. If additional support is introduced to retrieve information or prepare scenarios, its effect may appear in one activity. Measuring only the time between opening and closing a screen would hide work performed before or afterwards.

### Recording planning work

A planning test should retain the starting plan and every accepted change. The record would show how many visits moved, how often they moved and how many customers received a revised forecast. It would also allow comparison of hours spent verifying information with hours spent deliberating over alternatives. If preparation becomes faster but review grows by the same amount, the time benefit can disappear. Traceability also protects the person responsible for explaining why a particular slot was chosen.

The planning exercises described as potentially reducible involved four or five people for roughly a week. That statement specifies neither full-time dedication nor annual frequency. Calculating hours requires both. A calendar week may include waiting and part-time work. The sound approach is to measure actual hours per comparable exercise and record the number of exercises. Only then can released annual capacity be estimated, with uncertainty around adoption and frequency.

The company and its partners also need to distinguish the usefulness of a recommendation from the ability to execute it. A mathematically attractive schedule may depend on a pending confirmation. The team can retain a conditional option and record the deadline for confirming it. When new information arrives, the change must be reviewed against the whole set of commitments. Update frequency has its own coordination cost. A policy that reopens every decision after every update can create more work than a grouped review of changes with similar importance.

The contract changes how a schedule should be read. [TotalCare](https://www.rolls-royce.com/products-and-services/civil-aerospace/services/totalcare) includes predictive maintenance planning and work scope definition. Rolls-Royce discusses [shop visit costs](https://www.rolls-royce.com/~/media/Files/R/Rolls-Royce/documents/investors/capital-markets-day/shop-visit-cost.pdf#page=2) separately. Moving a visit forward can free up a critical slot for the airline while using up parts with remaining service life. An evaluation of the scheduler should track both consequences by engine serial number.

## A useful date depends on the whole workshop

Rolls-Royce and Microsoft describe an exploration of AI agents to support aftermarket planning alongside the SIOP optimizer. The [Microsoft account with Rolls-Royce leaders](https://ukstories.microsoft.com/features/rolls-royce-explores-how-ai-can-help-keep-more-aircraft-flying-for-longer/) keeps human responsibility explicit. It does not show that the system is deployed or has reduced waiting days. The practical decision is whether a shop visit can move earlier without displacing another critical repair or compromising parts and staff.

{{ include_html("snippets/analisis-de-empresas/europa/rolls-royce/umbral-operativo.html", anim_shell="on") }}

The planner starts with the expected engine removal date, technical work scope and shop capacity. A proposal must combine an actual slot, available specialists, required parts and commitments already made to other customers. A date change can restore availability for one airline and lengthen another customer’s queue. The system can rank alternatives, but a person must check constraints, explain the trade-off and approve the schedule.

The chart is hypothetical and compares days needed to reschedule a visit after a forecast change. An open slot and available parts allow an early adjustment. If shop capacity is committed, coordination adds time. If a critical part is unconfirmed, moving the engine earlier may create idle waiting and displace a repair that is ready. The figures represent two additive phases: finding a slot and checking capacity and supply. They are not Rolls-Royce results and do not prove a SIOP improvement.

A real evaluation needs the notice date, proposed date, accepted date, constraints found, manual changes and return to service. It should compare equivalent visits by engine type, scope and shop. The benefit is not fewer calendar days alone, but recovered availability the airline could use. It should also record cancellations, later changes, planner hours, urgent-part cost and effects on other customers. A fuller schedule can hide displaced work.

Scaling should require feasible plans to be accepted faster without increasing late rescheduling or missed commitments. If a proposal breaches a capacity constraint, the planner rejects it and records why. Evidence that could change the conclusion is a before-and-after test reporting time from notice to confirmed date, executable-plan share and days to return to service, alongside cost shifted to other work. Until then, this is a planning-support exploration, not a demonstrated operational improvement.

## Economics and a test

### Results and scope

The 2025 results put Civil Aerospace underlying revenue at £10,382 million and underlying operating profit at £2,130 million, a margin of 20.5%. The civil margin was 16.6% in 2024. For the first half of 2026, the company reported £6,186 million of underlying civil revenue and £1,567 million of underlying operating profit, equivalent to a 25.3% margin. The whole group recorded £11,279 million of underlying revenue and £2,534 million of underlying operating profit. The denominator for the civil margin is the division's revenue. [2025 results](https://www.rolls-royce.com/investors/results-reports-and-presentations/financial-results/rr-holdings-plc-2025-full-year-results.aspx) · [H1 2026 results](https://www.rolls-royce.com/investors/results-reports-and-presentations/financial-results/rr-holdings-plc-2026-half-year-results.aspx).

{{ include_html("snippets/analisis-de-empresas/europa/rolls-royce/capital-publicado.html", anim_shell="on") }}

The first half of 2026 included 712 shop visits under long-term service agreements (LTSAs), compared with 696 a year earlier. Within that total, large-engine major shop visits were 294 versus 217. Total visits and large-engine major visits cover different populations. More visits alone say nothing about the duration of each one. The company explains civil performance through several commercial and operational aftermarket factors, including contractual improvements. Its November update reported 4% year-on-year growth in large-engine flying hours over the first ten months, reaching 114% of the 2019 level. Flying hours are a separate measure from visits. [H1 2026 results](https://www.rolls-royce.com/investors/results-reports-and-presentations/financial-results/rr-holdings-plc-2026-half-year-results.aspx) · [November update](https://www.rolls-royce.com/media/press-releases/2026/12-11-2026-rr-holdings-plc-trading-update.aspx).

{{ include_html("snippets/analisis-de-empresas/europa/rolls-royce/escala.html", anim_shell="on") }}

### What the margin can explain

These figures describe a large operation and changing profitability, but cannot allocate margin among planning, prices, contract mix, volume and other factors. Accounting margin can vary with revenue recognition and changes in estimates for long-term service contracts. A scheduling improvement may benefit the airline, the manufacturer or both, depending on the contract. Converting days into money requires identifying who pays the cost and which expenditure or revenue actually changes. The divisional margin does not provide that unit price.

## A hypothetical calculation

I propose a hypothetical test focused on a planning decision. Select 20 comparable visits during an evaluation period. Under the usual procedure, average unavailability attributable to the process under consideration would be 25 days per visit. Assisted planning is hypothesised to reduce it to 24 days. The difference would be 20 engine-days in total. Assume each day avoided demonstrably reduces a contractual cost of £1,000 for the party being evaluated. Gross benefit would be £20,000. These are calculation assumptions and are not figures published by Rolls-Royce.

{{ include_html("snippets/analisis-de-empresas/europa/rolls-royce/resultado.html", anim_shell="on") }}

For the same period, assign £15,000 of incremental system cost and £3,000 of additional review cost. The balance would be £2,000. Break-even is 18 engine-days avoided, or 0.9 days per visit across twenty visits. If only ten days are avoided, the balance falls to minus £8,000. The threshold rises if some freed days have no avoidable cost. If only half have an economic effect, 36 engine-days of gross reduction would be needed to cover the same cost. The example requires evidence of both the physical reduction and its contractual effect.

{{ include_html("snippets/analisis-de-empresas/europa/rolls-royce/coste.html", anim_shell="on") }}

### Costs and allocation

Incremental cost should include integration, data maintenance, oversight and service consumption where they apply to the period. If part of the investment serves other uses, the allocation rule should be documented and the result tested with and without that shared cost. Released planning hours may have capacity value, although they become cash savings only if expenditure falls or a hire is avoided. Record those hours separately to avoid counting them again within the daily cost avoided. The cost of rescheduling and exceptions should also remain visible.

## Test design

The test is falsifiable if the eligible population and measure of unavailability are fixed before it begins. The clock might start when the engine becomes unavailable to the customer and end when it becomes available again under an agreed definition. Time inside the workshop is a different measure and can be recorded separately. External waits, customer-requested changes and visits still open at the cutoff must be documented. Excluding long visits that remain unfinished would bias the average towards favourable outcomes.

Where feasible, compare contemporary groups with similar families, seasons, expected complexity and capacity. If random assignment of eligible cases is impractical, a staged rollout and a check of prior differences can help interpret the result. A simultaneous change in capacity or supply may explain part of the shift. Recording visit counts, total days, dispersion and review hours helps reveal whether the average improves at the expense of a few problematic cases. The twenty cases illustrate the calculation and do not by themselves guarantee statistical precision.

### Effects across the network

The assessment must preserve safety requirements and applicable approvals. A reduction achieved by omitting mandatory controls falls outside a valid comparison. The effect on other visits and customers also matters. If one engine's slot is advanced by displacing another, the network balance may be zero or negative. A favourable result in the treated group needs to be checked against total volume served, reassignments and missed commitments. A decision to expand should consider exceptional-case costs and the team's capacity to review proposals.

### From contract to reported profit

The relationship between service activity and the income statement requires care. Rolls-Royce uses long-term service agreements in part of its civil business. Utilisation patterns, expected obligations and estimates of future costs influence the economics of those contracts. More flying hours can affect the business even when the visit schedule remains stable. A revision of contractual estimates can also change profit recognised in a period. Attributing improvement to planning would require connecting operational changes to specific costs and understanding how those costs are recognised.

The 712 LTSA visits in the half year include different work categories. Comparing 294 large-engine major visits with 217 a year earlier provides information about mix. It is not a utilisation rate for all shops. Calculating utilisation would require available and consumed hours for the relevant capacity. A shop may have nominally free slots and lack availability of a particular resource. An aggregate occupancy measure would conceal that constraint. The evaluation should retain the effective capacity available when each decision was made.

## What changes at the next engine service?

The Trent 1000 XE case shows how Rolls-Royce turns telemetry into a maintenance decision. The company says its teams analyse five million data points a day across the Trent fleet and replace fixed inspection intervals with interventions driven by observed condition. Under TotalCare, the manufacturer takes on maintenance risk and charges a predictable cost per engine flying hour. The mechanism makes sense when an early signal lets the operator schedule work before a fault disrupts its timetable, although the commercial page does not separate availability gains from the effects of the spare-engine pool and repair network ([the Trent 1000 XE and TotalCare case](https://www.rolls-royce.com/media/our-stories/discover/2026/the-trent-1000-xe-with-totalcare-engineered-for-more.aspx)).

The choice is not between algorithms and physical inspection. The Intelligent Borescope Method standardises turbine-blade images and uses AI to help classify observations. Rolls-Royce says inconsistent manual inspections can lead to repeat inspections or conservative engine removals, so the application aims to reduce uncertainty before deciding whether an engine can remain on wing. In business aviation, its Global 5500 and 6500 health service tracks up to 10,000 parameters and transmits real-time data to anticipate maintenance needs. These are separate cases and neither proves a rate of failures avoided. A sound decision compares false alerts, repeat inspections, time on wing and cost per hour with the previous schedule, while keeping human review for ambiguous signals ([the Intelligent Borescope Method](https://www.rolls-royce.com/media/our-stories/discover/2025/intelligent-borescope-method.aspx), [monitoring on Global 5500 and 6500 aircraft](https://www.mylearning.rolls-royce.com/media/press-releases/2026/25-06-2026-business-aviation-enhanced-aircraft-and-engine-health-monitoring-debuts-on-bombardiers-global-5500-and-6500-business-aircraft.aspx)).

Industrial evidence also requires separating workshop savings from general productivity gains. Rolls-Royce attributes a 30 percent increase in factory machine utilisation to optimised scheduling and digital inventory management, and describes monitoring more than 10,000 engine parameters. A drone inspection can scan an engine interior in minutes, but the company presents deployment as an early stage. Manual inspection remains necessary to validate what a sensor cannot classify. In a trial, the customer should require records that connect each alert to a work order, an avoided intervention or a scheduled visit, then compare the results with a similar fleet. Without that counterfactual, data volume and inspection speed are capabilities rather than demonstrated returns ([digital design, factory and operations](https://www.rolls-royce.com/innovation/future-of-digital-and-ai.aspx), [drone engine inspections](https://www.rolls-royce.com/media/our-stories/discover/2026/we-are-transforming-how-we-inspect-our-engines.aspx), [the digital maintenance thread](https://www.rolls-royce.com/media/our-stories/discover/2025/investing-in-our-digital-services-capability)).

The annual-results transcript also describes an agent planning maintenance work during operations, but does not quantify savings attributable to that function ([2025 annual-results transcript](https://www.rolls-royce.com/~/media/Files/R/Rolls-Royce/documents/investors/results/2025-full-year-results/rr-plc-holdings-fy-results-transcript-2025.pdf#page=24)).

## From avoided days to money

In the economic example, the currency is sterling and the assumption concerns the cost actually avoided per engine-day. If a contract pays a fixed fee independent of duration, marginal cost could be very different from the average cost of a visit. Contractual thresholds may also apply. In that case, calculate the amount for each case under its applicable rule and sum the results. Multiplying days by a rate is valid only under the stated linear assumption.

To turn the test into an investment decision, finance should validate the period for both costs and benefits. An initial outlay may serve several years, while review recurs with each exercise. A short evaluation period can charge the entire initial cost to a few cases. A multi-year assessment should document useful life, expected volume and the chosen discount rate. The first-period result should also be shown to make the financing need visible. Public information is insufficient to assign actual values to these items.

The hypothetical sample of twenty visits makes the units clear. If each reduces unavailability by one day, the result is twenty engine-days even when visits overlap in the calendar. The sum expresses accumulated exposure and does not mean the whole network finishes twenty calendar days earlier. If two visits belong to the same customer or share a scarce resource, their outcomes may be related. Statistical evaluation should account for that dependence and uncertainty in unit cost. An estimated balance of £2,000 leaves little room for measurement error.

### Expansion criteria

An expansion decision could require the net result to remain positive under a conservative avoidable-cost assumption and require that other customers' commitments do not deteriorate. Operations and finance should agree the threshold before inspecting results. If the range includes material losses, the next stage may extend observation under the same scope and criteria. If the cost does not accrue to the project owner, the commercial case or sharing terms need review. Gross savings alone would leave that decision unresolved.

The available evidence supports a bounded conclusion. Rolls-Royce has civil monitoring and describes a programme to improve visit planning. The scale of the aftermarket makes capacity decisions important. The size of the incremental benefit from agents and its economic distribution remain open. A comparison with the already optimised process, supported by avoidable days and verifiable costs, would allow a decision on expansion. Until then, the example frames a testable investment while keeping published financial results separate from value still to be measured.

## References

- [Rolls-Royce, Engine Health Monitoring](https://www.rolls-royce.com/products-and-services/civil-aerospace/services/ehm.aspx), civil service description.
- [Rolls-Royce, AI and maintenance in operation](https://www.rolls-royce.com/media/our-stories/insights/2020/ethical-ai-in-op-practice.aspx), historical 2020 counts.
- [Microsoft, Rolls-Royce explores how AI can help keep more aircraft flying for longer](https://ukstories.microsoft.com/features/rolls-royce-explores-how-ai-can-help-keep-more-aircraft-flying-for-longer/), October 21, 2026, supplier account with company leads.
- [Rolls-Royce, 2025 full-year results](https://www.rolls-royce.com/investors/results-reports-and-presentations/financial-results/rr-holdings-plc-2025-full-year-results.aspx), financial and operating information.
- [Rolls-Royce, first-half 2026 results](https://www.rolls-royce.com/investors/results-reports-and-presentations/financial-results/rr-holdings-plc-2026-half-year-results.aspx), civil division and group.
- [Rolls-Royce, November 12, 2026 update](https://www.rolls-royce.com/media/press-releases/2026/12-11-2026-rr-holdings-plc-trading-update.aspx), flying hours and commercial context.

[Explore all company analyses](../index.md)
