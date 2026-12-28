---
title: Costco · How it uses AI
seo_title: "Costco AI use cases in bakery planning and product search"
description: "How Costco uses demand signals to plan daily bakery production and rank products in catalog search."
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-26'
hide:
- navigation
video_takeaways:
  - "An SAP trial used sales history to produce daily forecasts."
  - "Vertex AI ranks results in the search engine."
  - "Bakery waste and search relevance are measured separately."
---

# Costco · How it uses AI

{{ include_html("snippets/analisis-de-empresas/sp500/costco/laboratorio.html", anim_shell="on") }}

## Two decisions about demand

A bakery manager needs to estimate how many units will be needed tomorrow. In another channel, a member searches the digital catalogue for a product. These are hypothetical scenes. The first decision commits capacity and may generate waste. The second determines which options the shopper finds and how much work is needed to complete the basket.

<figure>
  <img src="/assets/images/costco/costco.jpg" width="1280" height="853" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Costco headquarters in Issaquah beside a pond">
  <figcaption>Costco headquarters in Issaquah, Washington, in 2016.<br><small><a href="https://commons.wikimedia.org/wiki/File:Costcoheadquarters.jpg">Coolcaesar · Wikimedia Commons</a> · 2016-05-30 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

Costco appears in an SAP case on bakery forecasting and an Improving case study on online search. The suppliers describe different projects. The bakery comparison lacks a published definition of its metric. The search case describes integration and its intended benefits without quantifying a conversion increase. [SAP bakery case](https://assets.dm.ux.sap.com/webinars/sap-user-groups-k4u/pdfs/210421_sap_proven_innovation_methodology.pdf#page=32) · [Improving search case](https://assets.ctfassets.net/0vvalmm98slw/1yoAOF2pWXZ4M4xZItJcP0/91cea985ba90324be598c554f882eaec/Costco-Vertex_AI_Search_for_Retail_Integration_Case_Study.pdf#page=1)

{{ include_html("snippets/analisis-de-empresas/sp500/costco/escala.html", anim_shell="on") }}

Both uses depend on the retailer’s data discipline. Management assessing the investment needs to distinguish forecasts, ordering decisions and observed outcomes. An improved algorithm can coexist with a replenishment policy that prevents the gain being realised. In search, better ranking can lose value when the relevant item is out of stock.

Costco’s structure adds a particular consideration. Members pay a fee and expect suitable products at competitive prices. Better search may improve that experience, although linking it to renewal requires long observation periods and separation from other reasons for staying. A budget proposal can start with indicators close to the change while leaving the retention hypothesis open.

A store may experiment with range and planning at the same time. If the period also includes changes in opening hours or promotions, a before-and-after comparison combines their effects. A trial across comparable groups can keep a record of these interventions. Where they cannot be separated, the economic conclusion should refer to the combined changes and acknowledge uncertainty.

{{ include_html("snippets/analisis-de-empresas/sp500/costco/recorrido.html", anim_shell="on") }}

A search without a purchase may reflect the ranking of results or a sold-out batch. Hourly inventory helps distinguish the two explanations.

## The bakery baseline

SAP describes a daily planning process based on paper and manual calculations. Its April 2021 presentation recounts a technical proof of concept and a go-live. The aim was to automate error-prone calculations and reduce waste while increasing sales. The document presents these objectives without supplying a series of economic outcomes.

A local manager can incorporate demand changes known through experience. Comparing methods requires that information to be available under the same conditions. An automated forecast can use historical patterns and still need adjustment when a promotion arrives. The cost of adjustment forms part of the process being improved.

{{ include_html("snippets/analisis-de-empresas/sp500/costco/avisos.html", anim_shell="on") }}

SAP’s presentation describes observing managers’ work before designing the solution. That matters because daily calculations may incorporate tacit rules rarely seen in the data. A local promotion or holiday can change demand. To compare forecasts, evaluators need to record when that information became known and whether both methods could use it.

A production order can face batch, time and capacity constraints. The best unit forecast does not always lead to the best decision. If a store can prepare only whole batches, a small forecast difference may leave the plan unchanged. The economic calculation needs to follow the step from forecast to the quantity actually prepared.

Forecasting occurs before final demand is known. A manager can adjust quantities during the day if footfall changes. The value of anticipating demand depends on how much room remains to respond. Recording subsequent adjustments helps establish whether the forecast reduces work or moves decisions to other points in the shift.

Sales data quality needs attention when stock runs out. A day with a sold-out product may show few sales despite high demand. If history records only units sold, a forecast can learn an incomplete signal. The team can retain out-of-stock intervals and analyse products with frequent shortages separately.

There are also differences between lines sharing ingredients or space. A product-level forecast can be accurate yet produce a combined plan that is difficult to execute. The manager must consider available capacity and the cost of changing batches. Evaluating the final plan brings those constraints into the comparison of methods.

## What the five per cent means

SAP reported that the machine-learning forecast outperformed a top-performing bakery manager by 5%. The slide does not define the percentage measure, period or number of participating stores. The figure does not establish an equivalent reduction in waste or an increase in sales of the same size.

Comparison with a high performer provides an interesting reference. An expansion decision also needs the distribution across managers and stores. An average improvement may conceal categories where local judgement remains better. A trial can retain the original forecast and human adjustment to establish where the outcome changes. [SAP bakery case](https://assets.dm.ux.sap.com/webinars/sap-user-groups-k4u/pdfs/210421_sap_proven_innovation_methodology.pdf#page=32)

Forecast errors have asymmetric costs. Preparing too much may generate unsold product. Preparing too little can cause a lost sale whose margin does not appear directly at the till. Evaluation needs to estimate both items and recognise that unobserved demand is difficult to measure when the product sells out.

SAP’s figure allows several possible interpretations. It could refer to an error measure or another score used in the trial. Without a definition, it cannot be converted into avoided units. Comparing later results would require the formula, period and product population. How the reference manager was selected also matters.

An assessment covering only ordinary days may look different from one including holidays. Fast-moving items carry more weight in a unit-weighted aggregate. An average by product gives small and large lines equal weight. The choice should reflect the commercial decision and be set before results are observed.

Forecast accuracy can be measured in units or in money. Each definition gives different weights to expensive, slow-moving lines. SAP’s presentation leaves that choice open. Readers can recognise the reported comparison while keeping its translation into economic results pending the criterion used and the evaluation data.

The published comparison refers to a high-performing manager. The presentation places the figure alongside feedback on simplifying bakery work. A subsequent evaluation would need to distinguish forecast accuracy, calculation time and the value of the executed plan. Each measure answers a different question and may move in a different direction.

## Where the last tray goes

A bakery that donates every unsold item could keep food out of landfill while still baking more than it sells. Costco explains the link between [waste reduction](https://www.costco.com/f/-/waste-diversion) and [community programmes](https://www.costco.com/f/-/communities-giving) in its [sustainability report](https://gdx-assets.costco.com/adobe/assets/urn%3Aaaid%3Aaem%3A5c1ef75c-bc32-48ab-9696-a0f4993793b0/original/as/costco-sustainability-report-2025.pdf#page=19). To assess forecasting I would separate items never produced from those that found another destination.

The EPA covers [source reduction](https://www.epa.gov/sustainable-management-food/prevent-wasted-food-through-source-reduction) and [options for grocery stores](https://www.epa.gov/sites/default/files/2016-08/documents/food_loss_prevention_tips_grocerystores_august_2016.pdf#page=1) separately. In a hypothetical shift, staff bake a hundred loaves and sell 84. Donating twelve leaves four to discard. Baking 88 and selling the same 84 also leaves four. Only the second intervention saves the flour and oven capacity used for those twelve loaves.

{{ include_html("snippets/analisis-de-empresas/sp500/costco/decision.html", anim_shell="on") }}

The tricky assumption is holding sales constant. I would compare the last sale with the first empty-shelf observation and unfilled orders. Online I would also check which item was visible in the [search catalogue](https://docs.cloud.google.com/gemini-enterprise-cx/ai-commerce-search/catalog). A day without orders for a hidden item tells us little about demand.

## Searching the catalogue

Improving documents the integration of Google Vertex AI Search for Retail into Costco’s e-commerce operation. The previous system came from Lucidworks. According to the integrator, it had high costs and limitations in personalisation and performance. The new architecture included an application layer connecting search with existing infrastructure.

The case study describes relevance, personalisation and cost as benefit areas. It provides no public cost per query or incremental conversion figures. Measuring commercial impact requires distinguishing a query that finds an item from a session ending in a delivered purchase. The outcome also depends on price, availability and delivery. [Improving search case](https://assets.ctfassets.net/0vvalmm98slw/1yoAOF2pWXZ4M4xZItJcP0/91cea985ba90324be598c554f882eaec/Costco-Vertex_AI_Search_for_Retail_Integration_Case_Study.pdf#page=1)

{{ include_html("snippets/analisis-de-empresas/sp500/costco/coste.html", anim_shell="on") }}

The integration layer may make a future provider change easier. Its value depends on maintenance cost and how much work it would avoid in a migration. The budget should include data infrastructure and catalogue oversight. A search service can retrieve a relevant product and still offer a poor experience if its listing is incomplete.

The integration described by Improving covers technical discovery, design, implementation and testing. Its case study identifies Google and Costco as participants. The provider attributes benefits to personalisation and the ability to change components. For a financial reader, a claim of lower cost needs a comparison of contracts, traffic and maintenance work.

A search engine may rank relevant items better and increase clicks without changing delivered orders. It may also reduce repeated searches and save members time. These two routes to value require different measures. The owner can record queries per session, completed orders and support contacts, retaining sessions without purchases in the analysis.

The previous search service offers a contractual and functional baseline. To compare costs, the service owner needs to identify licences, infrastructure and support staff for each alternative. Some expenses remain during transition. Others disappear when the previous contract ends. The migration timetable determines when an accounting improvement becomes an avoidable payment.

A query may contain a broad description and return options across categories. Personalisation adds another dimension to evaluation. It is worth examining whether selection helps find relevant products and retains useful options for new members with little history. Average performance can conceal differences between those groups.

Improving’s study describes an architecture allowing future provider changes. To value that flexibility, the owner can estimate the time and cost of a comparable migration. The abstraction may require additional maintenance while it operates. A complete assessment includes that cost and benefits conditional on a change actually occurring.

The previous search may remain live during transition. A comparison needs to observe response times under similar loads and the share of queries requiring reformulation. Average times can hide long waits during commercial campaigns. The budget should include support needed to resolve those incidents.

## A bakery calculation

Suppose ten stores are assessed for a month. Each avoids 20 wasted units a day for 30 days. That is 6,000 units. At &#36;1 of avoidable cost per unit, gross value is &#36;6,000. If service and review cost &#36;4,500, &#36;1,500 remains before lost sales. This simulation has no connection to SAP’s reported 5%.

If lower production caused &#36;50 of lost margin per store per day, the monthly cost would be &#36;15,000 and dominate the calculation. At &#36;5 per store per day, it would consume the remaining &#36;1,500. The sensitivity shows why reducing waste requires observing availability and sales as well.

The 6,000 units avoided in the example represent a hypothetical reduction in physical waste. Avoidable cost per unit can include ingredients and variable work when these are genuinely saved. Fixed store costs remain. If production is reduced at times of high demand, lost margin can quickly exceed the value of products no longer discarded.

To estimate lost sales, teams can compare periods with different availability and control for price and promotion changes. Demand for a sold-out product is not directly observed. An estimate should show a range and check whether the decision changes at its extremes. Where the balance hinges on a small difference, longer observation may be worthwhile before committing recurring expenditure.

The ten-store scenario assumes savings can continue for 30 days. If the service works for only part of the month, fixed cost may remain and gross value fall. The owner can calculate the minimum days needed to cover the service. At &#36;200 of combined daily savings, 22.5 days are required before lost sales.

A trial observing fewer discards can also review closing-time discounts. If previously discarded units sell at a reduced price, the nature of the benefit changes. The comparison needs net revenue and preparation costs. Each unit should appear only once in the period calculation.

## A search calculation

Consider 100,000 eligible sessions a month. A hypothetical improvement of 0.1 percentage points in delivered orders produces 100 additional orders. At &#36;6 contribution per order, that is &#36;600. If search costs an additional &#36;500 a month, &#36;100 remains before returns. Ten returns at a net cost of &#36;10 would consume the balance.

Lower maintenance costs for the previous search engine may improve the balance even if conversion stays stable. Including them requires checking which contracts end and when. A period with two active systems may require payments for both. The migration calculation should reflect that timetable and integration costs that survive the change.

{{ include_html("snippets/analisis-de-empresas/sp500/costco/resultado.html", anim_shell="on") }}

The hypothetical improvement of 0.1 percentage points applies to all eligible sessions. Counting only those using a new feature can change the shopper mix through selection. Assignment before the choice allows groups to be compared. Cost per query should include repeated searches and sessions without purchases.

The &#36;100 remaining in the example is sensitive to unit margin. If additional purchases contain products with lower contribution, value can fall even as orders rise. The calculation can use observed basket margins and picking and delivery costs. Membership fees belong in a separate calculation and require evidence of incremental renewal.

The &#36;100 difference leaves little room for volume changes. If eligible sessions fall while contractual cost remains fixed, the balance may turn negative. The owner can present a break-even curve by additional order count. It helps compare a fixed contract with one charging per query.

## Costco’s accounts

For the 52 weeks ended 30 August 2026, Costco recorded &#36;297,247 million of net sales and &#36;5,907 million in membership fees. Total revenue was &#36;303,154 million. In its September release, it reported 939 warehouses. Group scale does not identify the reach of the bakery trial.

{{ include_html("snippets/analisis-de-empresas/sp500/costco/capital-publicado.html", anim_shell="on") }}

Membership fees reflect the membership model and cannot estimate search impact. The results release also does not separate savings from the two projects. A budget analysis can use store and channel accounts to link attributable costs to specific outcomes. Digital growth includes many other commercial factors. [FY2026 results](https://investor.costco.com/news/news-details/2026/Costco-Wholesale-Corporation-Reports-Fourth-Quarter-and-Fiscal-Year-2026-Operating-Results/)

Total annual revenue includes membership fees alongside net sales. The arithmetic reconciliation places both items in context. Assessing a search function requires deducting variable costs from order contribution. An annual fee should not be assigned in full to every purchase using the search engine.

The count of 939 warehouses comes from the September 2026 release. The company also operates e-commerce sites in several countries. A specific tool may have narrower geographic coverage. An expansion budget needs to identify eligible markets, languages and local integration costs before applying an improvement rate.

Seasonality affects the reading of sales and waste. A trial during high-demand weeks may benefit from patterns that do not recur in other periods. Management can request results by season and retain a separate estimate for weeks with exceptional events. Recurring expenditure continues after the commercial peak.

The results release says digitally enabled comparable sales grew 20.9% in the year, or 20.7% adjusted to exclude petrol and currency effects. This indicator covers the digital channel as a whole. Linking it to search would require a specific comparison of sessions, orders and costs under the two methods.

The owner can record changes in range and price during the trial. If these affect groups differently, the observed difference needs further explanation before being assigned to search.

## Control and responsibility

The bakery manager retains knowledge of local conditions. An evaluation can record when they change a forecast and why. Changes may reflect information not yet present in historical sales. Keeping the record allows the team to study whether exceptions improve outcomes and how much time they consume.

In search, catalogue and technology teams share responsibility for listing quality and availability. A query without results may indicate a gap in range or a retrieval problem. Classifying causes helps decide whether to invest in data, the search engine or an alternative navigation route.

A product owner can retain forecast versions and record managers’ changes. A sound correction adds value to the complete process. Evaluating only the automatic output removes that value from measurement. The calculation also needs the time required to review and document exceptions.

Catalogue teams need a route to correct incomplete listings and outdated availability. An unsuitable result may come from those data or from ranking. Recording the cause directs the budget towards the responsible component. Reviewing permissions and member preferences forms part of maintaining reliable search.

Local teams need a route to report changes affecting forecasts. The central owner can classify these adjustments and decide which warrant system improvement. Retaining the human decision allows evaluation of the combined process. It also shows when review work grows as stores with different data join.

## A test that can fail

For bakery, comparable stores can alternate the usual and assisted forecasts over defined periods. The unit of analysis can be product, store and day. The team should record units prepared, sold and discarded, alongside periods out of stock. The economic measure combines avoidable cost and estimated lost margin.

For search, access to the new ranking can be assigned across comparable sessions. The primary measure would be contribution per assigned session after delivery and returns. Searches without results and latency provide additional diagnostics. A conversion difference can disappear when service costs or changes in product mix are included.

The bakery comparison needs a common definition of waste. If one store records discarded products at closing and another the following day, timing differences alter the result. A sample of reviewed records can detect the discrepancy before savings are calculated. Discounted products also need consistent treatment.

A search trial can compare the new service with a baseline ranking by text, availability and popularity. Reviewers can assess a sample of queries without knowing which method was used. Alongside commercial results, the team can measure the cost of resolving difficult queries and response time during peak demand.

Before the trial, management can set a limit on lost availability and a maximum cost per unit of waste avoided. An average improvement that breaches the limit in an important category requires a review of scope. An extended trial should retain the original criterion and explain approved exceptions.

A small trial can reserve entire stores to check results outside the initial sample. In search, assignment by member can prevent repeat sessions receiving different methods. Analysis should retain people who do not buy and respect their privacy choices. Both trials need an end date defined before results are examined.

## The next decision

Management can fund a limited expansion while gathering data on under-represented cases. A comparison favouring the model in mature stores needs a check on its behaviour in new stores. Review should include onboarding cost and training time. A positive trial result can change as complexity increases.

SAP’s published figure and Improving’s case study identify testable questions. The budget owner can request results with explicit denominators, complete costs and a date for review. This keeps visible which part of the value has been measured and which still depends on assumptions.

The budget meeting can separate three horizons. The first covers the trial and onboarding costs. The second considers steady operation at a known volume. The third estimates expansion to different markets. A favourable decision in the first horizon can depend on checking costs and outcomes in the next.

The committee can distinguish projects replacing existing costs from those adding new capability. In the first group, the contract cancellation date matters for cash. In the second, the decision depends on the value of additional work. Keeping both calculations separate makes the budget easier to revisit as volumes change.

The owner can present a range of outcomes alongside the central estimate. If the downside exhausts the budget before sufficient data arrive, reducing trial scope may be sensible. A scheduled review allows a decision on whether accumulated evidence justifies continuation and which transition costs remain outstanding.

[Explore all company analyses](../index.md)
