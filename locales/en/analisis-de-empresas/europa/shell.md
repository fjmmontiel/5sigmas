---
title: "Shell · Which decision can an alert bring forward"
seo_title: "Shell · Which decision can an alert bring forward"
description: "How Shell uses equipment data to plan maintenance and seismic interpretation to guide subsurface decisions."
lang: en
date: 2026-12-03
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
  - navigation
video_takeaways:
  - "Shell started the Pernis case with 15 valves."
  - "A specialist decides whether an alert warrants an inspection."
  - "Comparing downtime per operating hour helps assess the value of the alert."
---

# Shell · Which decision can an alert bring forward

{{ include_html("snippets/analisis-de-empresas/europa/shell/laboratorio.html", anim_shell="on") }}

**Research cutoff:** December 21, 2026.

**Editorial interpretation.** A specialist receives an alert about equipment that is still operating. The specialist must decide whether to inspect it before the next scheduled intervention. The signal can create time to prepare the work, while also consuming hours if the equipment is healthy. Value depends on what would have happened without the alert, the cost of intervention and whether lost production can be recovered later. A useful comparison starts with that specific decision.

Shell describes an initial experience with fifteen valves at Pernis. In March 2022, C3 AI and Shell reported more than 10,000 pieces of equipment under monitoring. The vendor updated the figure to more than 13,000 in June 2026 and announced an expansion of the collaboration. Separately, SLB announced an agreement in 2025 to extend Petrel to Shell assets worldwide. Seismic interpretation and equipment monitoring have different economic units. Both require separating the model’s contribution from improvements in data and the work of specialists.

{{ include_html("snippets/analisis-de-empresas/europa/shell/recorrido.html", anim_shell="on") }}

## The economics of keeping an asset running

Shell reported operating cash flow of $42,863 million in 2025. In 2024 it was $54,687 million. Its cash capital expenditure measure was $20,915 million in 2025, compared with $21,085 million the previous year. The company presented the rounded amounts as $42.9 billion of operating cash flow and $20.9 billion of cash capital expenditure. Integrated Gas and Upstream together accounted for $14.0 billion of the latter figure. Operating cash flow and investment have different definitions. Investment includes projects of many kinds and does not measure the cost of predictive maintenance. [Shell, 2025 annual report](https://www.sec.gov/Archives/edgar/data/1306965/000162828026017027/shellannualreportandacco.htm) · [Financial statements, cash flows](https://www.sec.gov/Archives/edgar/data/1306965/000162828026017024/shel-20251231.htm).

{{ include_html("snippets/analisis-de-empresas/europa/shell/capital-publicado.html", anim_shell="on") }}

<figure>
  <img src="/assets/images/shell/pernis.jpg" width="1440" height="954" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Storage tanks at Shell’s Pernis refinery">
  <figcaption>Pernis, Netherlands, 2019. These industrial assets require maintenance. The supplier’s totals do not identify these individual tanks.<br><small><a href="https://commons.wikimedia.org/wiki/File:Shell_Pernis_refinery_2019_2.jpg">Steven Lek · Wikimedia Commons</a> · 2019-09-28 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

Asset availability affects the ability to produce or process during planned operating hours. Production that does not take place may be lost, deferred or recovered at another facility. The value of an hour depends on which situation applies. The selling price alone is insufficient to value an hour of downtime. The relevant estimate is the lost contribution after avoidable costs, considering capacity constraints, inventory and demand. At a facility with spare capacity, some production may be recovered later.

Shell published unaudited third-quarter results in October 2026. Operating cash flow was $21,043 million, compared with $12,207 million in the third quarter of 2025. For nine months it was $48,538 million, compared with $33,425 million. Nine-month cash capital expenditure was $16,361 million, compared with $14,899 million. Shell explained that quarterly cash flow reflected, among other factors, derivative-related inflows, taxes and the timing of payments for emission certificates and biofuel programmes. The quarter also included an acquisition in cash capital expenditure. These aggregate financial figures provide no breakdown that isolates the effect of alerts. [Shell, Q3 and nine-month 2026 results](https://www.shell.com/investors/results-and-reporting/quarterly-results.html).

The annual report also presents refinery and chemical plant availability of 94 percent in 2025, compared with 92 percent in 2024. This is an operating measure for the population Shell specifies. It can change with shutdown scheduling, maintenance work, operating conditions and asset composition. A two-percentage-point change cannot establish how many shutdowns a model prevented. Connecting availability and alerts requires defining the facilities included, the hours available for operation and the causes of unavailability. [Shell, 2025 annual report, operating indicators](https://www.sec.gov/Archives/edgar/data/1306965/000162828026017027/shellannualreportandacco.htm).

## Maintenance · From historical data to intervention

Shell says it began with fifteen valves and years of historical data. It describes using signals such as temperature, flow and pressure to estimate normal behaviour. A sufficiently large deviation generates an alert. The page presents the Pernis case and explains that the initial work raised the need for models suited to individual pieces of equipment. Historical data provided a starting point. The quality and continuity of measurements constrain how much can be learned about usual behaviour. [Shell, digitalisation and the Pernis case](https://www.shell.com/what-we-do/digitalisation.html).

An alert represents a deviation from an expectation. The specialist must assess whether the change reflects a relevant condition, a change in load, a measurement problem or transient behaviour. The decision may be to inspect, keep monitoring or retain the existing plan. Recording that decision matters for evaluating the system. If only alerts that led to intervention are retained, the cost of discarded alerts disappears. If the analysis covers only alerted equipment, it excludes failures that occurred without warning.

In March 2022, C3 AI reported that Shell was monitoring more than 10,000 pieces of equipment across production, manufacturing and integrated gas assets. It cited control valves, pumps and compressors among the equipment. The announcement described infrastructure ingesting large volumes of sensor data. The count describes reported coverage at that date. It gives no count of useful alerts, inspections brought forward or shutdowns prevented. It also provides no operating-hour denominator on its own. [C3 AI, March 2022 announcement](https://www.c3.ai/news/shell-achieves-major-milestone-scales-artificial-intelligence-predictive-maintenance-to-10000-pieces-of-equipment-using-c3-ai).

{{ include_html("snippets/analisis-de-empresas/europa/shell/avisos.html", anim_shell="on") }}

On June 4, 2026, C3 AI reported more than 13,000 pieces of equipment monitored in Shell’s predictive maintenance programme. It announced a multi-year agreement to expand deployment and an intention to introduce agent-based root cause analysis and remediation capabilities. The count describes coverage of the existing programme. The capabilities announced for expansion require evidence of implementation before they can be treated as operating results. The vendor’s claim of hundreds of millions of dollars in economic value has no detailed reconciliation in that release with periods, costs and calculation methods. It remains an attributed commercial claim. [C3 AI, June 2026 expansion](https://www.c3.ai/news/c3-ai-and-shell-expand-collaboration-scaling-reliability-ai-deployment-across-global-asset-operations).

Comparing the two coverage thresholds gives no exact growth rate. Both are stated as amounts above a limit. Equipment may have been added, retired or replaced between dates. Calculating the change would require an inventory with consistent definitions and dates of entry and removal. Measuring performance requires observed hours, incidents, decisions and consequences. The equipment count describes deployment scale and leaves the economics of each facility open.

A useful comparison separates alert frequency from usefulness. A system can generate more alerts because it detects more anomalies or because it becomes more sensitive to harmless variation. The share of alerts that change a decision helps explain the work generated. The share of relevant failures preceded by an alert provides another perspective. Both require stable classification criteria and independent review when there is disagreement. A useful intervention in the decision process can also confirm that the original plan was appropriate and avoid unnecessary work.

Economic priority depends on the consequences of failure and the time available to respond. A very early alert may have little value if it cannot support a different decision. One close to shutdown can be useful if it allows resources to be prepared that would otherwise arrive late. The same alert can produce different results at facilities with spare parts and staff available or with access constraints. Analysis should record these conditions to avoid attributing differences in maintenance organization to the model.

[Shell Marine’s onboard monitoring service](https://www.shell.com/business-customers/marine/news-and-media-releases/news-and-media-2025/shell-marine-lauches-24-7-onboard-monitoring-service-to-improve-vessel-uptime-in-shipping.html) offers a useful comparison. It tracks oil and equipment condition at sea. On a ship the question is whether the warning arrives before the last port where a spare is available. At a plant the equivalent deadline may be the cutoff for the next scheduled shutdown. Combining the two deadlines would obscure which decision the warning could change.

## A confirmed alert versus a false one

C3 AI reported in March 2022 that Shell had scaled predictive maintenance to more than 10,000 pieces of equipment. [The supplier release includes a statement from a Shell executive](https://ir.c3.ai/news-releases/news-release-details/shell-achieves-major-milestone-scales-artificial-intelligence) and describes scale, not precision or outages avoided. To decide whether an alert warrants a work order, operators need to know how many predict a real failure.

{{ include_html("snippets/analisis-de-empresas/europa/shell/umbral-operativo.html", anim_shell="on") }}

The 10,000-equipment milestone shows the programme had broad reach in 2021. It does not say every device received an alert or that every alert was confirmed. The maintenance unit that matters is a reviewed alert later linked to an inspection or failure within a defined window. Without an evaluation date, an alert cannot be classified correctly.

The example assigns one hundred hypothetical alerts to two outcomes: confirmed by inspection and not confirmed. In state A, 70 lead to evidence of degradation and 30 do not. In B, half are confirmed. In C, only 30 are confirmed and 70 end without a finding. The cost of inspecting each warning competes with the risk of missing a fault.

A work order alone does not equal a failure avoided. The team should record inspection, diagnosis, action, cost and condition observed at the later date. Precision would be counted by asset type and time horizon, using a technical confirmation criterion defined before reviewing outcomes. Missing sensor data or equipment out of service need separate categories.

Operators can set different thresholds by criticality. A valve with severe safety consequences warrants investigating weaker signals than a redundant component. The same model could therefore show more false alerts on a high-risk asset and still be useful. The operational measure should connect alerts with decisions and consequences rather than reward only an aggregate rate.

The economic comparison would include false-positive cost, preventive work, missed failures and downtime hours. It would compare with a similar portfolio without the intervention and retain equipment condition in both groups. The supplier release publishes no such breakdown and does not confirm current coverage. The chart values are a classification exercise, not Shell results.

If few alerts are confirmed, the team may raise the threshold or improve inputs before expanding to more assets. If a confirmed alert prevents a severe outage at reasonable cost, precision alone may undervalue it. The decision depends on criticality and expected cost. Historical reach is not enough to decide which maintenance policy is profitable today.

## An economic test per avoided shutdown

Suppose a hypothetical group of equipment is observed for a year. The system generates 100 additional alerts compared with the usual procedure. Each alert requires a $500 review. Twenty lead to an additional inspection costing $3,000 each. Ten lead to a planned intervention costing $8,000 each. These costs are assumed incremental to the baseline and counted only once. Annual platform, integration and support cost attributable to the group is $180,000. The figures are editorial assumptions and have no connection to observed Shell costs.

To value the benefit, suppose six interventions each prevent an unplanned shutdown that would have lasted four hours. Lost contribution would be $15,000 per hour, after avoidable costs and assuming production is not recovered. Each avoided shutdown would be worth $60,000. The other four interventions prevent no shutdown within the evaluation period. The test retains their cost. Attribution of an avoided shutdown is a hypothesis that needs to be tested against the behaviour of comparable equipment.

{{ include_html("snippets/analisis-de-empresas/europa/shell/gastos.html", anim_shell="on") }}

| Item | Calculation | USD |
|---|---|---:|
| Alert reviews | 100 × 500 | 50,000 |
| Additional inspections | 20 × 3,000 | 60,000 |
| Planned interventions | 10 × 8,000 | 80,000 |
| Platform and integration | Attributable annual cost | 180,000 |
| **Total incremental cost** | | **370,000** |
| Avoided shutdowns | 6 × 4 h × 15,000 | 360,000 |
| **Incremental balance** | 360,000 − 370,000 | **−10,000** |

{{ include_html("snippets/analisis-de-empresas/europa/shell/coste.html", anim_shell="on") }}

With six avoided shutdowns, the balance is negative $10,000. If seven are avoided at the same duration and hourly value, the benefit reaches $420,000 and the balance is positive $50,000. Continuous break-even is about 6.17 equivalent shutdowns. In whole units seven are needed. This sensitivity holds the number of reviews, inspections and interventions and their costs constant. If avoiding a seventh shutdown requires more work, that work must be added to the calculation.

The test is particularly sensitive to shutdown duration and value. If the six shutdowns would have lasted only two hours, the benefit would be $180,000 and the balance negative $190,000. If some production is recovered later, the economic loss per hour can fall. Under high demand and limited capacity, a lost hour may be hard to recover. An estimate by asset and period is needed to reflect those constraints. Applying the product price to all nominal capacity would overstate the benefit where costs are avoidable or production recoverable.

## Testing the value of a warning

An enterprise evaluation can compare groups of equipment with similar age, load, failure history and observed hours. A staged deployment can provide a comparison if differences between locations are documented and simultaneous maintenance changes are considered. Safety controls should remain in place and necessary interventions should proceed on schedule. The evaluation can use historical records and deployment periods under the supervision of operations owners. Information about prevented failures always requires care because the outcome without intervention is directly unobserved.

Before measuring, it is useful to define a useful alert and the evidence required to classify a shutdown as avoided. A technical review can examine each case’s plausibility without knowing the aggregate economic result. Doubtful cases can be kept separate to construct a range of outcomes. If the conclusion changes when two disputed incidents are excluded, the project needs more evidence before economic grounds support expansion.

The comparison should also distinguish expenditure from capacity. Released hours can go to pending work, reduce overtime or avoid external contracting. Each route has different financial effects. Valuing internal hours at a rate does not establish a cash reduction. The evaluation can first present hours and capacity cost, then identify expenditure actually avoidable. Initial investment, support, sensor renewal and model review require an explicit horizon so an apparent annual saving does not omit future costs.

One way to test value is to reconstruct the decision using information available when the alert was issued. The record should show what work was planned, what changed and why. A subsequent review can know the inspection outcome, but that information was unavailable to the person making the decision. Evaluating the decision solely through what became known later favors hindsight explanations. An alert can have been reasonable even when inspection confirms that the equipment was in good condition.

## How the observation period affects the result

A test result can be presented as a range. The conservative end would include only shutdowns whose prevention has sufficient technical support. Another scenario could include plausible cases with explicit uncertainty. For each, the analysis can show what platform cost the estimated benefit would support. This comparison helps determine whether gathering more data is worthwhile or whether the project is attractive only under optimistic assumptions.

Rates help compare different exposures. Suppose one group accumulates twice as many operating hours as another. Even with the same shutdown rate per thousand hours, it can record twice as many incidents. Total shutdown hours per thousand operating hours add information about severity. A reduction in small incidents can coexist with one long shutdown that dominates annual cost. Counts, hours and the distribution of durations should be presented before they are summarized in a single indicator.

The horizon also changes interpretation. An intervention can bring forward work that would have happened the following month. Incremental cost is the difference between the two schedules, together with any additional shutdown needed to perform it. Charging all the anticipated work as new cost understates the program’s value. Omitting it because it was planned can overstate value. Reconciliation by work order can identify spending shifted between periods and genuinely additional costs.

In a portfolio of very different assets, aggregate results can hide important differences. A program may be profitable for equipment with high consequences and little redundancy, and lose money on equipment whose production is easily redistributed. Asset selection should be documented before calculating the average. Extending the system to less critical equipment can change the balance even as technology cost per item falls.

## Subsurface · From local models to a shared workflow

In April 2025, SLB announced a collaboration to deploy Petrel across Shell assets worldwide. The release identifies seismic interpretation as an area for using AI capabilities. The platform aims to standardize infrastructure and workflows and integrate geoscience information. SLB states that Petrel complies with the OSDU technical standard. The announcement expresses a platform decision and efficiency objectives. The source gives no published share of projects onboarded, review times or investment outcomes attributable to the software. [SLB, April 2025 agreement with Shell](https://www.slb.com/newsroom/press-release/2025/slb-announces-new-partnership-to-expand-deployment-of-subsurface-digital-technology).

A team interpreting seismic information combines observations and proposes explanations of the subsurface. Different interpretations can be consistent with part of the available data. Review identifies uncertainties that matter to a later decision. A shared foundation can help specialists work on consistent versions and understand other teams’ assumptions. An assisted feature can accelerate parts of the analysis. Distinguishing the two contributions requires comparing methods on the same data with equivalent review criteria.

Time to a first proposal can fall while the time needed to check it rises. A rapid interpretation that requires rework later can lengthen the full cycle. The evaluation unit can be a project with defined scope and review. Preparation, interpretation and review hours should be recorded alongside subsequent changes. Quality should be assessed against technical criteria agreed by those responsible for the work. Time saved has value when it allows more useful work to be completed or avoids identifiable cost.

The economic case for a common platform includes migration, training, integration and support. It may also include the cost of maintaining access to data and results when tools change. Compatibility with a standard facilitates some exchange tasks, while metadata quality and permissions still require work. A before-and-after migration comparison can mix benefits of data cleanup, collaboration and assistance. When valuing the whole program, that combination is part of the intervention. To estimate the model’s contribution, the comparison needs to hold the shared foundation stable.

{{ include_html("snippets/analisis-de-empresas/europa/shell/petrel.html", anim_shell="on") }}

## How to evaluate a subsurface decision

A hypothetical test could assign comparable projects to two interpretation procedures on the same foundation. Suppose each procedure requires twenty projects to be reviewed. The usual method takes 100 hours per project and the assisted method 80, including ordinary reviews. If assistance adds 100 hours of extraordinary review for the group, net savings are 300 hours. At $100 per capacity hour, that is $30,000. With $24,000 of attributable incremental usage and integration cost, the valued balance would be $6,000. If additional review rises to 180 hours, savings fall to 220 hours and the balance becomes negative $2,000. This is a capacity valuation exercise under equivalent quality.

The subsurface test needs to control for complexity and the state of the data. A project with well-organized information can progress faster with any tool. A change in the composition of projects can explain a reduction in average hours. The team should retain scope, versions and acceptance criteria to review differences. If assistance changes which alternatives are considered, effects on later decisions require separate follow-up. An investment decision may depend on prices, capital constraints and other conditions outside interpretation.

For interpretation work, defining what it means to accept a project is important. Two teams can close the same task with different levels of review. If one finishes sooner because it leaves questions pending that the other resolves during analysis, initial hours do not represent an equivalent result. Independent review of scope and documented uncertainties can help identify these differences. Projects requiring a second review should remain in the evaluated group.

It is also useful to separate migration cost from the cost of operating an assisted feature. Migration can benefit several teams for years. To value the whole program, its cost is distributed over a horizon consistent with the platform’s expected life. To decide whether to activate an additional feature on an existing foundation, the relevant costs are those changed by the decision. Both accounts can be presented together if the investment included in each is explained.

## The shutdowns that left a chemical clue at Perdido

Shell describes a maintenance case with a clear unit of analysis. At the Perdido platform, a team combined pump data such as temperature, pressure and chemical signatures to investigate recurring disruptions. Shell reports finding a chemical signature before 70% of the pump disruptions studied ([AI at Perdido](https://www.shell.com/what-we-do/digitalisation/artificial-intelligence.html)). That does not mean every failure can be predicted or that the system prevents them. The mechanism was iterative. Analysts refined the code with an operator who understood the equipment’s behavior.

At Pearl GTL, Shell says computer vision identifies unsafe behavior and hazardous conditions in near real time, while AI gives teams insight into critical equipment health and reduces manual inspections ([Pearl safety story](https://www.shell.com/news-and-insights/our-stories/putting-safety-first.html)). Its 2025 integrated report describes a systematic technology-maturation process to reduce technical and commercial risk before scaling ([integrated report, page 72](https://www.shell.com/investors/results-and-reporting/annual-report/_jcr_content/root/main/section/promo.multi.stream/1779352356739/36306d968747b6079d3f800b2b1552a033856b5d/shell-integrated-annual-and-sustainability-report.pdf#page=72)). Shell’s digital strategy also emphasizes common data and global deployment so pilots do not remain isolated ([catalyst and digital technologies](https://www.shell.com/business-customers/catalysts-technologies/whats-next.html)).

The alternative to including operator knowledge is to train only on historical records and issue automatic alerts. That can be repeated across many assets, but data may not distinguish normal variation from a hazardous condition. Shell says its digital and AI work spans research, operations and safety, and reports USD 1.17 billion invested in R&D in 2025 ([technology and innovation](https://www.shell.com/what-we-do/technology-and-innovation.html)). It also recognizes that digital dependence increases disruption, privacy and cybersecurity risks ([2026 integrated annual and sustainability report](https://www.shell.com/investors/results-and-reporting/annual-report/_jcr_content/root/main/section/promo.multi.stream/1779352356739/36306d968747b6079d3f800b2b1552a033856b5d/shell-integrated-annual-and-sustainability-report.pdf#page=72)). Shell’s public discussion also places AI within a wider conversation about energy demand and resilience ([corporate podcast](https://www.shell.com/news-and-insights/the-energy-podcast.html?linkId=886410718&postid=18982279947)). The publication does not give full precision, false-positive rates or failures avoided. The 70% is a signal found in one specific problem, not a universal predictive-maintenance rate.

## What to watch through 2028

For maintenance, the most useful evidence would be a series of operating hours and unplanned shutdowns for comparable groups, accompanied by the number of alerts reviewed and resulting interventions. The rate of shutdowns per thousand hours adjusts for different exposure. Duration and consequences should be retained because two shutdowns can have very different costs. Failures without warning and work on discarded signals also matter. Safety and compliance metrics retain their own review and cannot be reduced to a monetary balance.

For subsurface work, the relevant measures include hours to a reviewed interpretation, repeated work and review quality. A comparison using the same data foundation would help separate assistance from the effect of sharing information for the first time. Evaluating deployment also requires the share of projects using the platform and the cost of maintaining it. The expansion announcement provides strategic direction and leaves the magnitude of future results open.

An alternative reading is that much of the improvement comes from instrumenting equipment, organizing data and coordinating specialists. Those activities can create value themselves. A program evaluation can recognize that value by including all costs. The specific AI hypothesis would gain support if the difference persists when both groups have the same information and follow comparable review criteria. If it disappears, the evidence would support the usefulness of shared infrastructure while leaving the model’s additional benefit unproven.

For Shell, the business decision is where to expand when evidence shows a favorable balance and acceptable operation. Equipment counts and the platform agreement document scope and intent. Group financial results provide context on business scale. Linking an alert, a decision and incremental cash flow requires evidence closer to the facility. That connection makes it possible to review the investment as conditions change.

## Sources and scope

- [Shell’s 2025 annual report](https://www.sec.gov/Archives/edgar/data/1306965/000162828026017027/shellannualreportandacco.htm) and [financial statements](https://www.sec.gov/Archives/edgar/data/1306965/000162828026017024/shel-20251231.htm) provide financial and availability figures. Group measures lack attribution to AI projects.
- [Shell quarterly results](https://www.shell.com/investors/results-and-reporting/quarterly-results.html) include unaudited information for September 2026. Quarterly and year-to-date figures cover different periods.
- [Shell digitalisation](https://www.shell.com/what-we-do/digitalisation.html), [C3 AI, March 2022](https://www.c3.ai/news/shell-achieves-major-milestone-scales-artificial-intelligence-predictive-maintenance-to-10000-pieces-of-equipment-using-c3-ai) and [C3 AI, June 2026](https://www.c3.ai/news/c3-ai-and-shell-expand-collaboration-scaling-reliability-ai-deployment-across-global-asset-operations) document the starting point and reported coverage.
- [SLB, April 2025](https://www.slb.com/newsroom/press-release/2025/slb-announces-new-partnership-to-expand-deployment-of-subsurface-digital-technology) describes the Petrel agreement. Both economic tests are editorial hypotheses with invented figures and explicit calculations.

[Explore all company analyses](../index.md)
