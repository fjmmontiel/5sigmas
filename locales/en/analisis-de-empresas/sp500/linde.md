---
title: Linde · How it uses AI
seo_title: "Linde AI use cases in gas production and tank replenishment"
description: Schedule air separation unit production · Anticipate customer tank replenishment
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "Demand and constraints shape the hourly plan."
  - "Tank levels and consumption help schedule deliveries."
  - "Compare mileage and urgent deliveries per tank per week."
---

# Linde · Energy cost depends on timing

{{ include_html("snippets/analisis-de-empresas/sp500/linde/laboratorio.html", anim_shell="on") }}

## Energy cost depends on timing

A manager compares two production plans for a period. Both must meet demand and agreed operating constraints. The economic difference depends on effective energy prices and the cost of changing the plan. This hypothetical scene asks how much value a forecast adds before attributing savings to it. The decision includes continuity of supply and exception review. A cheaper plan that fails the service requirement cannot be accepted.

<figure>
  <img src="/assets/images/linde/linde.jpg" width="1280" height="850" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Linde gas tanks in Schiedam">
  <figcaption>Linde Gas tanks in Schiedam, Netherlands, in 2012.<br><small><a href="https://commons.wikimedia.org/wiki/File:%27Linde_Gas%27_Havenstraat_Schiedam_%287741199240%29.jpg">FaceMePLS from The Hague, The Netherlands · Wikimedia Commons</a> · 2012-07-25 · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · Resized and recompressed</small></figcaption>
</figure>

Linde describes PowerOptimizer for energy planning and ForeSight for demand forecasting across processes. The company links the first tool with hourly scheduling and the second with decisions such as replenishment and logistics. Their economic units differ. The first can be evaluated through energy cost at comparable output. The second needs deliveries, distance and urgent trips per tank and period. Public sources describe capabilities and selected deployment evidence, with limited unit-cost data.

{{ include_html("snippets/analisis-de-empresas/sp500/linde/recorrido.html", anim_shell="on") }}

A cheap hour to separate air can prove costly if it requires an extra truck. The production schedule depends on the space available in customers’ tanks.

## PowerOptimizer and production flexibility

Linde says energy can account for up to 80–90% of production costs at certain air separation units. The percentage concerns those units within the described scope and varies with conditions. The company describes an algorithm considering price forecasts, temperature, demand and plant constraints. Its purpose is to prepare hourly plans compatible with production targets. The share cannot be applied to all company expenses.

{{ include_html("snippets/analisis-de-empresas/sp500/linde/avisos.html", anim_shell="on") }}

The publication identifies a pilot in Roethenbach, Germany, and rollout to other plants in Germany, Switzerland and the UK. It also mentions expansion in other regions under way at publication. This scope does not establish how much total production uses the system. Flexibility depends on each site’s conditions and committed supply. The case does not publish consumption per unit or comparable savings for all plants. [Linde case](https://www.linde-gas.com/en/whats-happening/how-linde-is-transforming-energy-management-with-ai)

The text distinguishes facilities with bulk storage from those directly supplying customers by pipeline. The ability to shift production depends on that configuration and consumption. Valuation needs plans meeting the same obligations. A lower average price may result from market conditions or different contracts. Comparison should identify the price actually avoidable and additional operating costs. The source does not establish that every site has the same flexibility.

## The buffer limits how much demand can move

Linde says [PowerOptimizer adjusts production by the hour](https://www.linde-gas.com/en/whats-happening/how-linde-is-transforming-energy-management-with-ai) based on prices, demand and constraints, and that flexibility requires bulk storage. If a plant cannot store enough product, a cheaper hour is not enough to move production without jeopardising supply. The decision depends on both the price spread and the volume the system can safely shift.

{{ include_html("snippets/analisis-de-empresas/sp500/linde/umbral-operativo.html", anim_shell="on") }}

An air separation plant can increase production when electricity costs less and reduce it when the price rises. Intermediate storage must cover demand during that reduction. The operator needs to check how much liquid product is available, which orders fall due during the hour and whether contracted flow allows the unit to ramp. Plants feeding customers directly through pipelines have less room to shift load because flow must match customer consumption.

The chart fixes demand at an equivalent one MWh and assumes a price of 150 euros in the current hour against 80 euros in a later hour. Only the buffer volume available changes. With no spare capacity, cost stays at 150 euros. With 0.5 MWh of headroom, only that half is produced in the cheaper hour while the other half remains in the expensive one. With a free MWh, the whole block can move. This is a teaching calculation, not a Linde result. It excludes network charges, losses, inventory costs and additional production costs.

The system’s action must not break the weekly plan or the quantity and purity the customer requires. Before shifting production, the operations lead checks inventory, minimum levels, demand forecasts, maintenance and plant constraints. If actual demand rises after production is reduced, the buffer may run out and require a more expensive ramp or urgent delivery. An apparent gain from the hourly price can be lost through the cost of restoring service levels.

A plant-level evaluation would follow eligible hours, electricity use, price actually avoided, output and withdrawals from storage. The comparator would hold useful production and continuity equivalent under the usual plan. It should also record deviations, ramps, ending inventory and emergency purchases. The denominator could be euros per MWh delivered, but only if incremental costs and the same supply perimeter are included.

The thesis would strengthen if load shifted within available buffer, marginal cost fell and shortages or urgent purchases did not rise. It would weaken if cheap power arrived when tanks were full, capacity was unavailable at expensive hours, or plant flexibility put pipeline flow at risk. The algorithm can schedule an hour. Physical inventory and the supply contract determine whether that hour can move.

## ForeSight and replenishment

Linde describes ForeSight as an AI-supported forecasting platform. Its Global Forecasting Model processes time series for applications with different horizons. The company mentions inventory, logistics and production planning. On the Q1 2025 call, management described telemetry on tank levels and models predicting distribution schedules from consumption. The call does not name that example ForeSight. [ForeSight](https://www.linde-gas.com/en/whats-happening/how-linde-uses-ai-powered-forecasting-to-improve-planning-and-operations) · [Q1 2025 call](https://assets.linde.com/-/media/global/corporate/corporate/documents/investors/quarterly-earnings/investor-call-transcript-1q25.pdf#page=12)

A consumption forecast helps identify when a tank may need replenishment. Delivery scheduling incorporates availability and service constraints. An error may lead to an early visit or a later urgent delivery. Evaluation needs to count both effects per tank and week. The ForeSight source describes applications, with tank coverage and unit outcomes unpublished. The call provides a management example of predictive scheduling, with no measured route savings.

A test can compare forecasts issued before each decision with consumption observed later. Retaining horizon and issue time is important. Average accuracy may improve while error rises for irregular-demand customers. The owner can show results by customer type and separate tanks with insufficient data. The final decision needs distance and service alongside forecast error. A lower error alone does not establish a lower distribution cost.

## The urgent delivery that eats up the power saving

A plant shifts production to a cheaper hour and reserves less capacity for the afternoon. A customer also brings consumption forward and requests an unscheduled delivery. The energy manager sees a lower bill. The distribution manager has an extra trip.

[Linde’s interview](https://assets.linde.com/-/media/global/corporate/corporate/documents/news-and-media/sanjiv-lamba-gasworld-interview-2024.pdf#page=3) and its [industrial supply agreement with Tata Steel](https://www.linde.com/news-and-media/2026/linde-expands-supply-of-industrial-gases-to-tata-steel-in-india) illustrate the scale of supply. For a particular route I would look at tank level and order time. The [SECCURA documentation](https://static.prd.echannel.linde.com/wcsstore/REN_Industrial_Gas_Store/SECCURA-automatic-gas-supply-for-tanks-EN.pdf#page=2) illustrates tank monitoring. ForeSight’s capabilities need separate evidence.

The [industrial demand response reference](https://betterbuildingssolutioncenter.energy.gov/sites/default/files/attachments/Demand%20Response%20in%20Industrial%20Manufacturing_Final.pdf#page=18) suggests evaluating the whole shift. In this example twenty megawatt-hours move to a period costing thirty euros less per megawatt-hour. The saving is €600. Two extra trips at €350 each increase the combined cost by €100.

When comparing weeks I would hold deliveries and ending stock constant. Drawing down the tank on Friday can move a cost arising from Friday’s decision into Monday.

{{ include_html("snippets/analisis-de-empresas/sp500/linde/decision.html", anim_shell="on") }}

## What the accounts show

Linde recorded sales of &#36;33,986 million in 2025 versus &#36;33,005 million in 2024. The proxy rounds 2025 to &#36;34 billion. The account includes industrial gases and engineering. Sales changes reflect prices, volumes and other effects. It cannot isolate PowerOptimizer energy savings or ForeSight returns. [2026 proxy](https://assets.linde.com/-/media/global/corporate/corporate/documents/investors/full-year-financial-reports/2026-proxy-statement.pdf#page=8) · [Q3 results](https://assets.linde.com/-/media/global/corporate/corporate/documents/press-releases/2026/linde-3q26-earnings-release-tables.pdf)

Q3 2026 sales were &#36;9,404 million versus &#36;8,615 million a year earlier. Reported growth was 9%, including a favourable 1% currency effect. Underlying sales increased 5%, with price and volume contributions. Reported and adjusted operating profit have different reconciliations. None of those measures identifies energy cost per unit at a plant. [Q3 tables](https://assets.linde.com/-/media/global/corporate/corporate/documents/press-releases/2026/linde-3q26-earnings-release-tables.pdf)

On the Q1 2025 call, management mentioned about 105 AI-model use cases being deployed and approximately 30–32% of productivity efforts coming from digital and AI. These are aggregate remarks in the discussion. They do not represent returns from PowerOptimizer or ForeSight. They also do not indicate the share of sales attributable to AI. Allocating benefits needs costs and volumes for each workflow. [Call](https://assets.linde.com/-/media/global/corporate/corporate/documents/investors/quarterly-earnings/investor-call-transcript-1q25.pdf#page=12)

## An economic test of energy cost

Suppose a comparable block of 1,000 MWh costs &#36;100 per MWh on the baseline route. A proposal shifts that block to another effective price and adds &#36;28,000 in system operation and &#36;5,000 in oversight. The example assumes equal useful output and service, and that shifting is feasible. These figures are hypothetical and unrelated to Linde’s costs. They do not describe actual facility parameters. The comparison covers only the affected energy block.

{{ include_html("snippets/analisis-de-empresas/sp500/linde/coste.html", anim_shell="on") }}

The baseline costs 1,000 × 100 = &#36;100,000. At &#36;70, &#36;60 or &#36;50 per MWh, the proposal costs &#36;103,000, &#36;93,000 or &#36;83,000, including &#36;33,000 of additional costs. Savings are −&#36;3,000, &#36;7,000 or &#36;17,000. Break-even occurs at &#36;67 per MWh, a difference of &#36;33 from baseline. The account assumes equal energy quantity in the block. The price spread needs to exceed additional costs for a positive balance.

The test should compare periods with equivalent demand, useful output and supply conditions. Relevant price depends on contracts and marginal costs. If energy was already committed at a fixed price, realisable savings can differ from market prices. Oversight and adjustment costs need recording. If equivalent service cannot be maintained, the comparison fails even with a positive balance. Follow the actual settlement and distinguish forecast from realised prices.

## Measure distribution per tank and week

ForeSight evaluation can compare groups of tanks similar in distance, volume and consumption variability. Total distance needs context on delivered volume. A per-tank-week measure can be accompanied by distance per unit delivered. Record urgent trips and product shortages. A distance reduction with more service incidents needs review. The public source does not provide those outcomes. The denominator should include all assigned tanks, including those without a delivery.

{{ include_html("snippets/analisis-de-empresas/sp500/linde/escala.html", anim_shell="on") }}

Shared routes complicate allocating cost to a tank. A visit may be part of a trip serving several customers. The team can compare complete routes and then allocate cost under a documented rule. Attributing the entire distance to every delivery multiplies cost. The decision needs both customer service and network cost. An expansion can change route density, making a pilot’s average cost a poor estimate for another region.

Energy comparison can separate physical consumption from price. A cost reduction may come from using less energy for the same product or buying it at another price. The two routes need different indicators. Recording MWh and useful production gives intensity. Recording weighted effective price helps analyse the purchasing component. Combining effects needs a common baseline to avoid double attribution. A price effect can occur with unchanged physical efficiency.

The example uses a fully shiftable energy block to isolate the price effect. An actual plant may have a smaller fraction available. The owner needs to identify eligible volume and the period in which it can change. If the available block shrinks, fixed costs weigh more per MWh. Scenario accounts can show how the threshold changes with volume. Feasibility needs independent confirmation before the estimate is used.

A price forecast can differ from the settled price. A decision is made with information available at the time. Evaluation should retain the issued forecast, approved plan and observed cost. A retrospective comparison using prices known later can overstate the available benefit. Contracts and hedges can modify the company’s effective exposure. The evaluation needs the relevant commercial terms under appropriate access controls.

A period with highly variable prices may offer more opportunities than a stable one. A trial confined to volatile weeks need not represent the year. The owner can group periods by market conditions and demand. An annual estimate needs weights reflecting expected frequency and volume. If the mix changes, the business case should be updated. Report the observed range alongside the central estimate.

Cost per unit requires a definition of useful output and energy scope. If product mix changes, an aggregate unit can hide differences. Comparison can be limited to equivalent products or report separate results. Fixed system costs are assigned to the volume actually covered. Plants outside scope should not enter the savings calculation. A consistent boundary is essential when comparing sites.

To compare plans, the team can record human interventions and their reasons. An exception may reflect service conditions absent from the forecast. Reviewing and adapting a plan is part of operating cost. A high intervention rate may indicate coverage limits. It can also represent a necessary control. Evaluation needs to classify causes before deciding on expansion. A lower intervention count is useful only with stable service and quality.

In distribution, a level observation may be delayed or missing. A forecast needs to distinguish available observations from estimates. Evaluation can separate tanks with good coverage from those requiring additional checks. Excluding the latter without reporting their volume would artificially improve accuracy. Service continuity requires a defined route for uncertain cases. The owner should track how long such cases remain unresolved.

Distance per unit delivered depends on network density. A region with nearby customers can show a lower figure without better forecasting. Comparison needs route groups with similar distances and volumes. A change in customer mix can move the average. The account should include urgent visits and additional work to restore service. Both cost per delivery and service per assigned tank can be useful.

Forecast accuracy can be measured by horizon. An error for next week has different consequences from one in an annual projection. Distribution decisions need the period when the schedule can still change. The team can retain successive predictions and compare each with observed demand. Results should identify new tanks with little history. A simple existing forecast provides a useful benchmark for each horizon.

A distribution account can add route cost, staff time and urgent deliveries. Shared costs need an explicit allocation rule. If an avoided visit changes neither distance nor hours, its marginal value may be small. If it removes a complete trip, the effect can be greater. Network evaluation should check which spending actually changes when planning changes. Avoid counting the same avoided trip for every tank.

Deployment can be analysed by region and installation type. A test at a favourable site provides local evidence. Transferring the result requires comparable characteristics and an integration account. The owner can identify eligible sites and record the share of production covered. A list of installations cannot replace that denominator. Sites without the required conditions should remain outside the projected benefit.

Financial review distinguishes initial investment, maintenance and variable spending. If the platform already serves other services, allocated shared cost may differ from incremental spending. The owner can show both for an expansion decision. Testing changes and responding to incidents also belong in the account. The horizon determines the time available to recover investment. A monthly operating saving alone cannot establish payback.

Operational responsibility needs to define when a recommendation is accepted and when review is required. Service constraints should remain visible when a model version changes. A stable sample can detect regressions and a recent one show demand changes. If outcomes cease meeting agreed limits, there should be a route back to the previous process. Maintaining that route has a cost worth recording. The owner should document the evidence needed to restore use.

Evaluation can begin in observation mode with comparable plans. Simulated results help estimate sensitivity and detect data limits. A later authorised stage can measure actual costs and continuity of service. The two kinds of evidence should remain separate. A favourable retrospective result alone does not demonstrate realised operating savings. The test should record changes made by operators before the plan is used.

A test can compare two operating periods under similar prices. Comparison needs to control useful volume and demand that had to be served. If one period has more available capacity, part of the saving may arise from that difference. Grouping by conditions shows where the method works best. The estimate should retain periods when the plan could not be changed. Excluding them would overstate the share of operations benefiting from flexibility.

The hypothetical account considers one block and a price difference. A full-period calculation would sum eligible blocks and additional costs without duplicating shared resources. One licence may serve several sites. The marginal cost of adding one can be lower than an average allocation. The decision should document the rule used and check cost when capacity limits are reached. Separate the investment decision from a subsequent operating decision.

The reference price deserves an explicit definition. A published market price may differ from the contractual amount paid. To compare plans, finance needs to identify which component changes with consumption timing. Hedging may limit the cash effect. Evaluation can show the market value of flexibility separately from spending actually avoided. These measures answer different questions and should not be added together.

A change in energy intensity needs investigation. Volume, product mix and external conditions can alter the relationship between energy and output. A comparison can present intensity by comparable category. If a plant produces less, fixed costs may weigh more per unit. Price and intensity changes need a decomposition that keeps both effects visible. Any residual should be reported rather than automatically assigned to the model.

The baseline plan can improve too. A team with better visualisation can review opportunities previously missed. If that improvement arrives alongside the model, comparison needs to record both changes. A staged design can separate their contributions where feasible. Conventional planning has staffing and maintenance costs that belong in the comparison. The relevant alternative is the process the company could actually sustain.

In distribution, an urgent delivery may add distance, overtime and coordination. An early delivery may occupy capacity needed on another route. Comparing alternatives calls for events and their incremental costs. An urgency rate needs a stable denominator of eligible tank-weeks. Delivery count may change because of the planning method itself. Reporting only cost per delivery could conceal a change in the number of deliveries.

A tank forecast can be uncertain when history is short or consumption has recently changed. The owner can distinguish these cases from tanks with stable series. An evaluation sample needs both populations. If scenarios are produced, their usefulness can be checked against observed outcomes. The public source describes demand scenarios without publishing calibration by tank. The cost of handling uncertainty should remain in the comparison.

Service outcomes can be rare and costly. A week without shortages gives limited evidence about risk during high demand. A trial can identify events and exposure by customer category. Significant incidents need review independently of average savings. A limited sample should retain its uncertainty when the expansion decision is presented. Longer observation may be needed before drawing a conclusion about rare events.

To check forecasts, a simple benchmark based on comparable historical demand can be used. Comparison must respect information available when each prediction was issued. If a contract change alters consumption, identify when it became known. Mean error may hide persistent over- or underprediction. The team can review both by horizon and customer type. A method’s advantage may differ at each decision horizon.

Energy and distribution decisions share a need for traceability. A recommendation should link to data, version and subsequent decision. Owners can review exceptions without automatically attributing every outcome to the model. If a person changes a plan, retain the reason. Analysis of human work helps identify which outcomes came from the tool and which from operational adaptation. The distinction informs both training and investment.

A site review can present observed cost, estimated counterfactual cost and uncertainty in that estimate. The counterfactual needs an explanation of how operations would have run without the change. If later data are used to construct it, that limitation should be stated. Comparison is stronger with an equivalent group or an authorised test under comparable conditions. Local results need their context before aggregation. An aggregate should identify which sites contributed evidence.

A distribution test can assign comparable groups of tanks to usual and assisted planning. Selection needs to consider route density and demand variability. If one group has more new customers, results may reflect limited history. Recording assignment and missing-data cases allows review of the effect across the eligible population. The follow-up period should be common to both groups.

The energy example uses 1,000 MWh and &#36;33,000 of additional costs. The minimum price difference is &#36;33 per MWh. If the eligible block were half as large and additional costs remained fixed, the required difference would double. This sensitivity shows why actual coverage matters. The fixed-cost assumption needs verification before the result is used for another site.

An alternative plan can change the consumption profile while leaving total consumption unchanged. The account should compare the cost of each profile at equivalent effective prices. If consumption also changes, calculate volume and price effects separately. An aggregate result may hide savings arising from lower output. Useful production should remain visible. The test should also identify any change in service performance.

Forecast accuracy may improve on average while worsening for customers with costly urgent needs. Evaluation can weight errors by observed consequences while retaining an unweighted physical measure. Weights should be defined before results are reviewed. When a serious incident is rare, a favourable economic average needs an additional service assessment. The decision should identify which customer categories remain uncertain.

For expansion, the owner can present a site account with eligible volume, cost difference and onboarding cost. A global sum needs to exclude duplicate benefits and consider start dates. Sites with insufficient data can remain outside the central estimate and appear in a separate scenario. This distinguishes measured results from projections for the next decision. The owner can specify when each estimate will be reviewed.

## Prediction matters when it stabilises the plant

Linde ties its AI case to a physical process constraint. Valves can drift, stick or leak, creating unstable control, extra energy use and downtime. [Its 2025 sustainability report](https://assets.linde.com/-/media/global/corporate/corporate/documents/sustainable-development/2025-sustainable-development-report.pdf#page=41) describes ValveWatch as a machine-learning system that analyses real-time signals, classifies deviations and points to likely causes. The company reports deployment at more than 40 air separation and hydrogen facilities. That shows operational reach, although the report does not quantify kWh saved, failures avoided or cost per site.

The alternative to continuous detection is periodic inspection or action after an alarm. Value depends on whether a warning arrives before purity, pressure or availability is affected, and whether a technician can confirm an actionable cause. A valve flagged as faulty may need instrument tuning or may reflect changing process conditions rather than wear. That makes classification as important as detection.

Linde’s capital commitments illustrate another part of the model. [The Phoenix investment](https://www.linde.com/news-and-media/2026/linde-to-invest-%241-billion-to-support-major-u%2C-d-%2Cs%2C-d-%2C-semiconductor-facility-expansion) commits $1 billion to two new units that will complement three existing units and supply ultra-high-purity gases to semiconductor fabs. [The 2025 annual report](https://assets.linde.com/-/media/global/corporate/corporate/documents/investors/full-year-financial-reports/2025-annual-report-to-shareholders.pdf#page=20) reports $33.986 billion in sales, $8.923 billion in operating profit and $5.261 billion in capital expenditure. These are group-wide figures, not a line item attributable to predictive maintenance. [The Rourkela project](https://www.linde.com/news-and-media/2024/linde-expands-agreement-with-steel-authority-of-india-limited) added a 1,000-tonne-per-day air separation unit alongside two units already at full capacity. [The Blue Point project](https://www.linde.com/news-and-media/2025/linde-signs-long-term-agreement-to-supply-industrial-gases-to-world-scale-low-carbon-ammonia-facility-in-louisiana) involves more than $400 million and a planned 2029 start-up. [Linde’s climate plan](https://assets.linde.com/-/media/global/corporate/corporate/documents/sustainable-development/linde-climate-transition-plan.pdf#page=17) sets intensity-reduction milestones for 2028 and absolute-emissions targets for 2035. These figures describe investment, targets and continuous service, not revenue attributable to ValveWatch.

{{ include_html("snippets/analisis-de-empresas/sp500/linde/capital-publicado.html", anim_shell="on") }}

An economic test should compare availability, energy per tonne of product, confirmed alarms, intervention hours and maintenance cost by site. If detection reduces instability without increasing false inspections, it may protect performance at capital-intensive plants. Public evidence establishes use and mechanism, but not AI’s incremental savings or the counterfactual against conventional maintenance.

## Governance and signals through 2028

Through 2028, a useful series would show energy per unit and effective price by eligible plant, with comparable service. Distribution needs distance per unit, urgent trips and shortages per tank-week. Trends should identify coverage and version changes. An average may hide deterioration at higher-risk sites or customers. Results need a clear period and workload denominator.

{{ include_html("snippets/analisis-de-empresas/sp500/linde/resultado.html", anim_shell="on") }}

An alternative to PowerOptimizer is conventional planning using price forecasts and human review. For ForeSight, the existing forecast with exception review can serve as a baseline. Incremental value depends on what those processes already achieve. Comparing options under the same constraints helps determine where to expand. The costs of maintaining the baseline belong in the comparison too.

The next decision needs evidence of avoidable costs and maintained service. The documented pilot and planning sources establish specific applications. The hypothetical example shows how an insufficient price difference can consume savings. Confirming a return requires operating outcomes, eligible volumes and full costs by site. The same discipline applies to distribution, where service and distance must be assessed together.

## Sources and scope

[Linde, PowerOptimizer and Roethenbach pilot](https://www.linde-gas.com/en/whats-happening/how-linde-is-transforming-energy-management-with-ai)

[Linde, ForeSight and planning](https://www.linde-gas.com/en/whats-happening/how-linde-uses-ai-powered-forecasting-to-improve-planning-and-operations)

[Linde, Q1 2025 call transcript, p. 12](https://assets.linde.com/-/media/global/corporate/corporate/documents/investors/quarterly-earnings/investor-call-transcript-1q25.pdf#page=12)

[Linde, Q3 2026 results](https://assets.linde.com/-/media/global/corporate/corporate/documents/press-releases/2026/linde-3q26-earnings-release-tables.pdf)

[Linde, 2026 proxy, FY2025](https://assets.linde.com/-/media/global/corporate/corporate/documents/investors/full-year-financial-reports/2026-proxy-statement.pdf#page=8)

**Research cutoff** 21 December 2026. Scenes and simulations are hypothetical.

[Explore all company analyses](../index.md)
