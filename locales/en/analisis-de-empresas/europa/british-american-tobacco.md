---
title: British American Tobacco · How it uses AI
seo_title: "British American Tobacco AI use cases in SAP test scripts"
description: What affects business results · SAP testing · Preparing the first script
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "BAT’s software test covered 423 steps across 12 scenarios."
  - "Specialists reviewed the generated scripts."
  - "In the factory, sensor readings help teams plan maintenance."
---

# British American Tobacco · Testing software changes and monitoring factory equipment

{{ include_html("snippets/analisis-de-empresas/europa/british-american-tobacco/laboratorio.html", anim_shell="on") }}

**Research cutoff · 21 December 2026**

A systems manager must decide whether a release of a management application can go live on Friday. A list contains hundreds of test steps written by people. An assistant has prepared the first scripts. If the team spends fewer hours writing them, it may have more time to review exceptions before the change. If the scripts reproduce an ambiguous instruction, the schedule may look better while the chance of an error reaching the next team increases.

This is a hypothetical scene. British American Tobacco has described a proof of concept that turns manual SAP steps into initial scripts, reviewed by specialists. An industrial supplier has also reported a predictive maintenance project at a group factory. The decisions differ. One concerns the quality of a software release. The other concerns whether a signal warrants attention before a stoppage. In both cases, counting what the technology generates leaves the budget question open. What does it cost to reach a correct result, and what would have happened under the previous procedure?

{{ include_html("snippets/analisis-de-empresas/europa/british-american-tobacco/recorrido.html", anim_shell="on") }}

A first draft of an SAP test can be ready in minutes. Its usefulness depends on whether running it catches the error the team set out to prevent.

## What affects business results

BAT manufactures and distributes tobacco and nicotine products. In 2025 it recorded £25,610 million in revenue net of indirect taxes and £9,997 million in reported operating profit. The latter was £2,736 million in 2024. The difference is considerable, but the accounting comparison includes events that prevent it being read as a direct measure of productivity. In 2024 the group recognised a provision of about £6,200 million relating to a litigation settlement in Canada. In 2025 it revised the provision and recognised a net credit of £708 million, partly offset by a £184 million impairment of Canadian goodwill. [BAT, 2025 summary, p. 22](https://www.bat.com/content/dam/batcom/global/main-nav/investors-and-reporting/reporting/combined-annual-and-sustainability-report/BAT_Combined_Performance_and_Sustainability_Summary_2025.pdf#page=22) · [FY25 income statement, p. 18](https://www.bat.com/content/dam/batcom/global/main-nav/investors-and-reporting/results-centre/pdf/FY_2025_Announcement.pdf#page=18)

<figure>
  <img src="/assets/images/british-american-tobacco/southampton.jpg" width="640" height="482" style="width:100%;max-width:640px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="BAT research centre in Southampton">
  <figcaption>Southampton, 2008. The photograph shows the research centre. The maintenance study concerns a different site.<br><small><a href="https://commons.wikimedia.org/wiki/File:British_American_Tobacco_Research_and_Development_Centre_in_Millbrook_-_geograph.org.uk_-_1096083.jpg">peter clayton · Wikimedia Commons</a> · 2008-12-29 · <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a> · Commons JPEG version</small></figcaption>
</figure>

The first-half 2026 results offer another warning. Revenue was £12,235 million, up 1.4% at current exchange rates. Reported operating profit was £4,266 million, down 15.8%. Adjusted operating profit reached £5,426 million and rose 2.5% at constant exchange rates. The report cites the previous year's credit relating to Canada among the factors affecting the reported profit comparison. Adjusted and reported figures have different definitions. Anyone examining a software investment needs to retain that distinction before looking for a link to a particular project. [BAT, half-year report, 30 July 2026, summary and IFRS/Non-GAAP table](https://www.bat.com/media/press-releases/_2026/july/half-year-report-for-the-six-months-to-30-june-2026)

The group's transformation creates another attribution problem. Fit2Win, launched in 2025, covers changes to processes, organisational structure and the manufacturing footprint, as well as agreements with service providers. BAT expects around £600 million in annualised savings by the end of 2028. In its 2025 results it estimated one-off costs of around £600 million, including approximately £100 million of non-cash items. The expected annualised saving describes the saving achievable at the end of the programme. The one-off costs describe expenditure and accounting items associated with the transformation. Neither figure identifies the AI budget or the return on the two cases examined here. [BAT, FY25 results, p. 15](https://www.bat.com/content/dam/batcom/global/main-nav/investors-and-reporting/results-centre/pdf/FY_2025_Announcement.pdf#page=15) · [Fit2Win, 29 June 2026](https://www.bat.com/media/press-releases/_2026/june/creating-a-stronger-bat-through-fit2win-transformation-programme)

{{ include_html("snippets/analisis-de-empresas/europa/british-american-tobacco/capital-publicado.html", anim_shell="on") }}

The June update describes roles moving to partners and changes to operations. BAT expected these changes to reduce roles outside the US by around 5,500 by year-end and reported that around 3,500 roles had transferred to strategic partners. A reduction in group headcount can coexist with a service cost that continues under an external contract. To interpret a productivity improvement, one would need to follow both sides of that transfer. Public accounts establish the broad scope and leave the allocation to each tool open.

## SAP testing · Preparing the first script

On 28 October BAT reported a proof of concept with Tricentis. The team used manual steps written in natural language to generate initial automation scripts. Specialists reviewed and validated the scripts. The test covered 12 business-critical scenarios and 423 manual steps. BAT reported initial generation in 100% of cases and an acceleration in effort of around 70%. The announcement does not explain how that percentage was calculated or break out the hours spent on review. Nor does it publish a comparison of defects detected after a release went live. [BAT, Tricentis case, 28 October 2026](https://www.bat.com/media/news-and-stories/_2026/october/bat-wins-tricentis-ai-trailblazer-award)

For the person authorising a change, the unit of work changes throughout the process. A manual step may describe a simple action. A scenario groups steps to verify a business outcome. A generated script is an initial artefact that someone must review. An approved test requires a relevant check and a correct interpretation of its result. The initial generation figure indicates that the tool produced a draft for the reported set. On its own it does not establish how many tests would have caught an important regression.

{{ include_html("snippets/analisis-de-empresas/europa/british-american-tobacco/avisos.html", anim_shell="on") }}

Imagine that a system change alters an approval rule. The existing list may contain an instruction that assumes a particular record state. The draft can faithfully translate the instruction and still be insufficient to check the new rule. The specialist needs to identify the business outcome, check whether the environment contains suitable data and resolve differences between the script and the observed behaviour. The tool may reduce repetitive writing. Responsibility for accepting the test remains with the team that knows the process.

A useful comparison starts with the resources the team already has. A library of reusable scripts may cover some scenarios with minor changes. A manual checklist may remain economical for an exceptional check. Generating a new script makes more sense where work is repetitive and the automation can be reused in later releases. If every change requires almost the entire script to be reviewed again, the initial cost will take longer to recover. Distinguishing these situations requires hours per accepted and executed test, with the type of scenario identified.

## Which SAP steps still need a human check?

BAT reports that a Tricentis proof of concept covered 12 critical SAP scenarios and 423 manual steps, generating an initial script for every case. [The company release](https://www.bat.com/media/news-and-stories/_2026/october/bat-wins-tricentis-ai-trailblazer-award) also cites acceleration close to 70%, without defining the calculation or rework. Generating a script is the start of testing, not its approval.

{{ include_html("snippets/analisis-de-empresas/europa/british-american-tobacco/umbral-operativo.html", anim_shell="on") }}

The workflow has three separate checks. First, someone describes the manual step and expected result. The agent then proposes a sequence for a specialist to review. Finally, it runs in SAP with test data and results are compared. A script may exist for every case and still fail to log in, find a field or verify the expected state.

The example uses a hypothetical set of test steps. Each state has 20 planned steps, while the second value shows how many finish with the expected result. The remaining gap helps decide whether to fix the script or return the case to a specialist. These are not BAT pilot results.

The decision depends on what counts as a pass. A script can execute every click and still miss that the system saved the wrong date. Each step needs an expected condition, system output, execution evidence and expert review. The 100% initial-generation figure is not an execution-success rate.

All three states show 20 planned steps. With 20 passing, the team can extend regression coverage to another SAP case. With 17, it should fix three steps and rerun before integrating the script. With 12, eight fail and automation is not ready to replace manual checks. These figures illustrate a decision, not BAT’s reported outcome.

To measure acceleration, BAT would need to publish manual preparation hours, script-review time, execution, correction and test maintenance between releases. The comparison should use equivalent scenarios and count regressions found. If the script needs more review than the manual case, an initial acceleration percentage may hide shifted work.

A pass should record the SAP environment, test data, permissions and interface version. Without these details, the same script may work in one system and fail in another. A specialist retains responsibility for critical criteria, especially in processes that update financial or master data.

## What might 70% mean?

BAT's wording indicates that the company observed an acceleration in effort in the proof of concept. It leaves an important distinction open for the economic calculation. A 70% reduction in hours and a 70% increase in speed produce different results. If a task previously took ten hours, a 70% reduction in time would leave three hours. If speed rose by 70% for the same amount of work, the time would be about 5.9 hours. The announcement does not establish which interpretation describes the observed result.

Where the clock starts and stops also matters. The team could measure the time between entering a description and receiving a draft. Another measure starts with preparing the manual steps and ends when an executable test is approved. A third includes corrections after the next release. The further the measurement extends, the more likely it is to capture work the first measure leaves out. The 100% initial generation figure and the acceleration percentage need separate denominators.

{{ include_html("snippets/analisis-de-empresas/europa/british-american-tobacco/escala.html", anim_shell="on") }}

Consider two hypothetical groups of 100 tests of similar complexity. The usual procedure takes 400 hours of preparation, review and correction. The assisted procedure takes 140 hours of preparation and 180 hours of review and correction. The difference is 80 hours. At an incremental cost of £50 per hour, the capacity released is worth £4,000 if those hours can actually be used or avoided. If licences, integration and support allocated to the batch total £5,000, the balance is negative by £1,000. These are illustrative assumptions, unrelated to costs published by BAT.

{{ include_html("snippets/analisis-de-empresas/europa/british-american-tobacco/coste.html", anim_shell="on") }}

The calculation changes if subsequent work grows. With 220 hours of review, the assisted process would take 360 hours in total. That leaves 40 hours released, worth £2,000 before the tool cost. The balance would be negative by £3,000. With the original 180 hours, the tool could cost no more than £4,000 to break even under these assumptions. The decision depends on the full cost, the volume that can be reused and whether quality is maintained.

There is a difference between approving a script and having a useful test for several years. An application change can require references to be repaired, test data to be updated or the expected result to be reviewed. If the library accumulates scripts that are difficult to maintain, the cost appears after the first delivery. The team could group scripts by creation date and record maintenance hours for each release. A cohort that is rarely reused may justify a manual check even if its draft took seconds to generate. The decision to retain a script should depend on the expected number of executions and the risk it covers. That expectation merits another look when the business process changes.

## The test that reaches the next release

An economic test requires comparable scenarios to be assigned to two methods over several delivery cycles. It is worth distinguishing new tests from those reusing a script and recording the difficulty of the change. Assigning easy cases to the assistant would artificially favour the tool. The team could compare a matched sample or randomly assign eligible scenarios where working conditions permit. The unit would be a correctly approved and executed test, retaining the identifier of abandoned cases.

Alongside hours, I would record defects found before delivery, defects that escape into production and subsequent reviews. Independent review of a sample would help establish whether both methods cover the same business risk. If the assisted group approves more tests because its checks are less demanding, the cost per approved test could improve while quality deteriorates. Follow-up must last long enough to observe incidents attributable to the change and account for differences in exposure.

Labour savings require a second check. An hour released may allow more changes to be reviewed by the same team. That capacity has value if there is a backlog that would otherwise be delayed. If the company neither reduces contracted hours nor completes more work, automatically converting the hours into cash savings would overstate the result. A budget assessment would distinguish avoided expenditure, additional capacity and costs shared with other projects. The programme owner would need to identify which budget line changes and when.

## Factory · A signal for maintenance

In April 2025 ASRock Industrial published a case study on a project with Aimirim at a BAT factory. The supplier describes integrating sensor data and production events to support diagnostics and predictive maintenance. It reports 5% less raw material waste and 4% lower fuel gas consumption. The case cites a BAT digital operations manager in Uberlandia. That reference identifies the participant, although the publication does not precisely define the scope of each measurement. [ASRock Industrial, factory case, 10 April 2025, Benefits section](https://www.asrockind.com/en-gb/article/230)

The information comes from a supplier involved in the project. The text does not publish the period, baseline, production volume or full cost. Nor does it separate the contribution of the model, installed equipment, integration and changes in working practices. The company describes further objectives for later phases, including reductions in variability and energy use. Those objectives should remain expectations until comparable results are measured. [ASRock Industrial, case study and participant statements](https://www.asrockind.com/ja-jp/case-study/64)

The business mechanism can be explained without assuming that every alert prevents a failure. A signal reaches the responsible team. Staff check the equipment's condition and decide whether the situation warrants review. An intervention may avoid an unplanned stoppage, but it can also consume hours and temporarily stop an asset that would have continued operating. Value depends on useful notice, the likelihood of a problem and the cost of acting. A correct alert that arrives too late may provide information while leaving the economic outcome unchanged.

The previous benchmark may be scheduled maintenance combined with threshold alerts. That system already recognises some deviations. To justify incremental expenditure, the new solution would need to identify additional situations early enough for the team to respond. The comparison must also record dismissed alerts and problems that went unflagged. If only episodes ending in stoppage are studied, successful preventive interventions and false alarms may both be left out of the calculation.

## From waste percentage to cost per unit

The 5% reported by ASRock refers to a reduction in waste according to the supplier. Without a published baseline it cannot be converted into tonnes or pounds of savings for BAT. It is also necessary to establish whether the percentage represents a relative change in the amount wasted or in a rate per unit produced. If a facility produces less, total waste can fall even as the waste rate rises. Gas consumption needs similar normalisation and may vary with product mix, equipment utilisation and other conditions.

A hypothetical example shows the difference. Suppose two comparable periods produce 100,000 conforming units. The reference process generates 2,000 equivalent units of waste and the assisted process 1,900. The relative reduction in waste is 5%, and 100 equivalent units are avoided. If each represents £12 in incremental cost, the gross saving would be £1,200. The amount of material that can be recovered matters, since the purchase price may exceed the net cost of the loss. These figures are illustrative and do not reproduce the BAT factory.

Suppose also that gas consumption falls from 10,000 to 9,600 energy units for the same output, and each unit costs £2. The additional gross saving would be £800. If the period's allocated cost of sensors, integration, support and review totals £2,400, the two savings add up to £2,000 and leave a £400 deficit. The calculation excludes any benefit from avoided downtime until it is measured. If an additional intervention costs £600, the balance falls to minus £1,000. If an avoided stoppage produces more than £1,000 of additional net contribution, the sign could change.

{{ include_html("snippets/analisis-de-empresas/europa/british-american-tobacco/resultado.html", anim_shell="on") }}

Additional contribution requires checking demand and alternative capacity. An hour of downtime avoided has little effect on sales if output can be recovered later without significant cost or if sufficient inventory is available. It may have a larger effect when the asset limits output and the order has a firm deadline. The value of the hour must deduct variable costs and possible recovery. Adding the full value of the product and the material saving without reconciling the two can count some of the benefit twice.

## A comparison that could disprove the case

To evaluate the industrial case, I would follow comparable assets over a defined period, using the same definitions of stoppage and conforming unit. Before starting, the team would need to record usual maintenance, equipment age and load, operating conditions and simultaneous hardware changes. A phased introduction may make it easier to compare assets already using the system with others still following the previous procedure. If allocation depends on a line having more failures, that difference must be documented.

The record should link each alert to the shift's decision and the subsequent outcome. I would measure time to review, dismissed alerts, interventions that would not previously have taken place and downtime hours per conforming unit. I would also retain episodes without alerts to estimate omissions. Reviewing a sample allows the team to examine whether the suspected problem was real and whether acting changed the outcome. A fall in waste alongside equipment renewal requires the effects to be separated or attribution to remain open.

The favourable hypothesis would lose support if review and integration costs exceeded the net saving or if alerts failed to improve decisions compared with existing rules. An alternative explanation is that industrial integration and equipment renewal account for much of the improvement. That explanation would weaken if, with equipment and data coverage held constant, the model added useful decisions at a lower fully loaded cost. A sustained difference across several comparable facilities would be more informative than a single supplier figure.

## What changes as the programme expands?

In May 2026 BAT announced a new digital and technology capabilities centre in Bengaluru. It presented the centre as part of its global network, alongside existing hubs and external partners. The decision may facilitate reuse of capabilities, though it does not establish that the SAP scripts or industrial system have been extended across the organisation. To follow the cost of expansion, one would need to know which teams maintain the integrations, who pays for licences and how support costs are allocated. [BAT, Bengaluru hub, 19 May 2026](https://www.bat.com/media/press-releases/_2026/may/bat-accelerates-technology-transformation-with-new-bengaluru-hub)

The September 2026 Capital Markets Day presented the Horizon 2030 priorities. Group objectives help explain why BAT seeks simpler processes and shared digital capabilities. The strategy presentations leave open how many test scenarios became reusable assets or how many industrial alerts prevented an interruption. A programme can extend its coverage while the incremental return on each application remains uncertain. [BAT, Capital Markets Day, 29–30 September 2026](https://www.bat.com/investors-and-reporting/investor-presentations/capital-markets-day-2026)

Expansion adds responsibilities. A central team may maintain common tools while local specialists validate business rules and the conditions of each asset. Reuse reduces costs when differences between environments are small. If each installation requires data adaptation, alert review and a new support arrangement, the cost per additional deployment may remain high. In software, an update may invalidate previously accepted scripts. In a factory, an equipment change may alter the relationship between signals and failures. The budget must include that maintenance.

## Data, controls and automation at BAT

Any enterprise automation should be assessed through its process and controls, not the model’s label. BAT presents a digital control tower that structures Scope 3 data for climate, deforestation and other environmental metrics. An SAP test flow should show which step is automated, which cases it covers and where human approval remains necessary. The available announcements do not quantify error rates or independent validation for each data flow, so governance remains part of both the mechanism and its limit. [BAT’s environmental data automation programme](https://www.bat.com/media/news-and-stories/_2026/march/BAT-wins-digital-transformation-award-at-verdantix-transform-summit)

Governance matters because BAT runs processes subject to commercial and product controls. Its March 2026 announcement presents a Digital Sustainability Control Tower that automates Scope 3 data for climate, deforestation and other environmental reporting. The mechanism joins scattered data sources and standardises their treatment so information reaches reporting more consistently. BAT highlights accuracy and transparency, but the announcement gives no before-and-after error rate and publishes no independent validation of each data flow. [Control Tower and Scope 3 automation](https://www.bat.com/media/news-and-stories/_2026/march/BAT-wins-digital-transformation-award-at-verdantix-transform-summit)

Prepared remarks for CAGNY describe another use across the insights chain. BAT says it has scaled and integrated digital insights globally and is embedding AI across that chain to accelerate decisions and improve capital efficiency. This could shorten the path from consumer signals through segmentation to portfolio decisions, although the presentation names no model, market or numerical outcome that would establish causality. Distinguishing strategic ambition from operational effect keeps a capability statement from being mistaken for proof of incremental sales. [CAGNY remarks on insights and AI](https://www.bat.com/content/dam/batcom/global/main-nav/investors-and-reporting/investor-presentations/BAT_CAGNY_2026_Prepared_Remarks.pdf#page=9)

In a regulated industry, digital execution also needs age safeguards. BAT’s chair said that during 2025 the company ran age-estimation pilots in seven markets and completed more than 38,000 checks. The case connects technology with a compliance decision at the point of contact. It does not establish that every check correctly rejected an underage person, because BAT publishes no sensitivity, false-positive, false-negative or audit results. The volume therefore demonstrates the scope of the pilot, not its complete effectiveness. [Age-estimation pilots](https://www.bat.com/media/press-releases/_2026/april/agm-2026-chairs-address)

The manufacturing footprint explains why standardising data and automation is difficult. BAT says that at the end of 2024 it owned 67 factories, including six producing modern oral products and vapour liquids. The mix of products, capacities and requirements makes a combination of common standards and local configuration plausible. A data tower can support environmental comparison, while manufacturing systems must still fit a particular line and product. The facility count is a company-reported snapshot, not a permanent current inventory. [Reported manufacturing footprint](https://www.bat.com/brands-and-innovation/manufacturing)

BAT’s Climate Transition Plan describes the intended role of the Control Tower: collecting, managing and using sustainability information across the business. This explains how the asset complements SAP test automation. One structures environmental reporting data, while the other turns repeatable system steps into tests that a person reviews. The alternative is continued manual collection and reconciliation, with more workload and greater exposure to inconsistencies. Without published hours saved or accuracy measures, that comparison explains the intended mechanism rather than a proven benefit. [Climate plan and data platform](https://www.bat.com/content/dam/batcom/global/main-nav/investors-and-reporting/reporting/climate-transition-plan/2025_Climate_Transition_Plan.pdf#page=34)

## Two measures for a decision in 2028

For SAP, the most useful signal would be the full cost per approved and executed test, alongside escaped defects and the number of cycles in which the script is reused. The measure needs a comparison with the existing library and manual tests of similar complexity. A sustained improvement in cost and quality would support expansion. If only the time to produce the first draft falls, the decision would need another measurable benefit, such as capacity to cover scenarios previously excluded.

In the factory, I would track downtime hours and the cost of wasted material per conforming unit, controlling for volume and mix. I would add false alarms, interventions, review costs and platform expenditure. An attributable improvement would require separating the effect of physical changes and usual maintenance. The result may vary by installation. An asset with costly stoppages and actionable warnings offers a different calculation from one whose output can easily be recovered.

The favourable reading of BAT's work is that better-prepared tests and earlier industrial detection can release specific resources. The alternative is that drafts and alerts accelerate initial tasks while review and investment absorb the benefit. Public data allow both possibilities to be formulated and show what remains to be measured. The business decision improves when each owner can link a test or alert to a validated action and a full cost. That evidence would help separate AI's contribution from the many changes grouped under Fit2Win.

## Sources and scope

- [BAT, 2025 Form 20-F, income statement](https://www.bat.com/content/dam/batcom/global/main-nav/investors-and-reporting/reporting/combined-annual-and-sustainability-report/BAT_Form_20-F_2025.pdf#page=106) and [2025 summary, p. 22](https://www.bat.com/content/dam/batcom/global/main-nav/investors-and-reporting/reporting/combined-annual-and-sustainability-report/BAT_Combined_Performance_and_Sustainability_Summary_2025.pdf#page=22). Reported results and explanation of the Canadian provision.
- [BAT, FY25 results, pp. 15 and 18](https://www.bat.com/content/dam/batcom/global/main-nav/investors-and-reporting/results-centre/pdf/FY_2025_Announcement.pdf#page=15) and [first-half 2026 results](https://www.bat.com/media/press-releases/_2026/july/half-year-report-for-the-six-months-to-30-june-2026). Fit2Win targets and expected costs, IFRS and adjusted results.
- [BAT, Fit2Win update, 29 June 2026](https://www.bat.com/media/press-releases/_2026/june/creating-a-stronger-bat-through-fit2win-transformation-programme). Reorganisation, partners and manufacturing footprint.
- [BAT, proof of concept with Tricentis, 28 October 2026](https://www.bat.com/media/news-and-stories/_2026/october/bat-wins-tricentis-ai-trailblazer-award). Scope, initial generation and human review.
- [ASRock Industrial, BAT case](https://www.asrockind.com/en-gb/article/230) and [case study](https://www.asrockind.com/ja-jp/case-study/64). Supplier-reported results without a complete published baseline.
- [BAT, Bengaluru hub](https://www.bat.com/media/press-releases/_2026/may/bat-accelerates-technology-transformation-with-new-bengaluru-hub) and [2026 Capital Markets Day](https://www.bat.com/investors-and-reporting/investor-presentations/capital-markets-day-2026). Capabilities and strategic objectives.

[Explore all company analyses](../index.md)
