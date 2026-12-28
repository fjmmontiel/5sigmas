---
title: Mitsubishi Corporation · Tyres before the first snowfall
seo_title: Mitsubishi Corporation · Tyres before the first snowfall
description: MCD3 forecasts winter tyre demand for Bridgestone. When does moving stock between two shops pay for the trip?
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Total demand can match the forecast while one shop runs short of tyres.
- Mitsubishi reports at least 80% accuracy for key products.
- The margin on sales that would have been lost determines whether a transfer pays off.
---

# Mitsubishi Corporation · Tyres before the first snowfall

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/laboratorio.html", anim_shell="on") }}

A distributor has a hundred sets of winter tyres when a hundred orders arrive. By closing time it still has twenty sets in stock and has lost twenty sales. All it takes is an even split of inventory between two shops and customers asking for seventy sets at one and thirty at the other.

This 5Sigmas example assumes a single tyre size, customers unwilling to wait and shops that can no longer exchange stock. It separates two jobs for the Mitsubishi Corporation subsidiary working with Bridgestone. One is forecasting how many tyres customers will want. The other is deciding where to put them while there is still time to move them.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/tiendas.html", anim_shell="on") }}

## What does 80% cover?

[Mitsubishi’s English account](https://www.mitsubishicorp.com/jp/en/about/project/mcd3/) says MCD3, its wholly owned AI and data science subsidiary, built and delivered a model to Bridgestone using weather and shipment histories among other inputs. The [Japanese account](https://www.mitsubishicorp.com/jp/ja/about/project/mcd3/) qualifies the reported accuracy of at least 80% as applying to key products. The project concerns winter tyres. Extending it to other tyre types and a wider territory is part of the work described.

The account gives no accuracy formula, forecast horizon or error for the previous method. A buyer might read “80%” as eight out of ten shops receiving the right quantity. Another possible reading is an average relative error of 20%. These are different measures and the disclosure does not identify either one. It describes lower operating costs and fewer missed sales as expected benefits, without reporting realised savings.

In the opening example, aggregate error is zero. Adding absolute errors across shops gives forty sets. Fixing both requires moving just twenty because each set leaving one shop arrives at the other. Using the error as the truck load would double a per-unit freight budget.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/error.html", anim_shell="on") }}

### A sale needs four tires and an appointment

The unit of measure changes on the walk from the warehouse to the counter. A shipment of twenty tires of one size can cover five cars if each customer needs four. If the truck carries nineteen, the shop can finish only four cars with that load. The physical shortfall is one unit in twenty. Capacity to complete appointments drops by one in five.

Before rewarding an allocation for accuracy I would ask the distributor for loose stock by size. A store with one unit left from yesterday can finish the fifth appointment. Another with three spare tires of a different size will still leave a car waiting. The last unit in a small shipment can be worth the margin on an entire set if it reaches the right store.

[Bridgestone warns Japanese drivers](https://tire.bridgestone.co.jp/blizzak/winter-tires/column/when-did-studless-tires-start/) that peak season can make appointments hard to secure and lengthen the wait for fitting. To test the model I would add a second inventory that expires every evening, the workshop minutes available. Yesterday’s empty appointment is worth nothing today even if the tire expected for it has just arrived.

## What Bridgestone measured after rollout

[MCD3’s joint account from November 2026](https://www.mcd3.co.jp/news/mcd3-261105) goes further. Work began in 2022. From September through December 2024 the number of tyres going on backorder was roughly half the 2021 figure. The cost of moving stock between warehouses also fell by about half against 2021. The subsidiary estimates that planning now takes around 200 fewer hours a year.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/contraste-economico.html", anim_shell="on") }}

The two measures falling together matters. A ban on sharing inventory between warehouses could easily cut trips at the expense of unfilled orders. A network could also protect service by overstocking every location. Ruling out that second explanation requires weekly inventory by tyre size, including stock sold at a discount in spring.

The same release places retail sales forecast accuracy in the 90s for the top segment it identifies as the upper 50% of the October–December sales Pareto by district and product. That filter rules out reading the figure as a ten-point improvement over the corporate profile. A slow-moving tyre could be missing just when a garage first asks for it.

The two comparisons with 2021 leave room for an explanation worth testing. If a season requires half as many warehouse transfers and each one costs twice as much, total expenditure stays flat. Conversely, negotiating lower rates can improve the bill even if tires travel the same distances. I would ask for trip counts, mileage and vehicle utilization in both winters.

I would also reconstruct the first allocation from the factories. Savings on subsequent transfers may have required heavier initial loads or opening warehouses earlier than usual. I would add the cost of initial shipments that come back at season end and temporary storage rent. Good planning should still earn its keep after the last surplus tire comes back.

The two hundred hours released equal twenty-five eight-hour days. Where they fall in the calendar matters. Freeing two people on a snowy morning can help them locate trucks and recover sales before the dock closes. Spreading the same time over short intervals in spring would give the team less room to maneuver. I would review the dates of the manual interventions avoided.

## Orders a forecast can release

Mitsubishi describes MCD3’s work with Bridgestone as forecasting winter tyre demand from weather signals and shipment history. [The project case](https://www.mitsubishicorp.com/jp/en/about/project/mcd3/) does not define the horizon or denominator for the accuracy figure mentioned for key products. Deployment also depends on whether inputs are still current when a replenishment decision is released.

<figure>
  <img src="/assets/images/mitsubishi-corporation/contexto.jpg" width="1280" height="1280" loading="lazy" decoding="async" alt="Tyres stacked at a retail shop">
  <figcaption>Context photograph. Tyres stacked at a retail shop. Physical stock is what a demand forecast must turn into timely orders.<br><small><a href="https://commons.wikimedia.org/wiki/File:Car%20tires.jpg">Angie from Sawara, Chiba-ken, Japan</a> · <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a></small></figcaption>
</figure>

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/umbral-operativo.html", anim_shell="on") }}

A forecast calculated with valid data at the start of the week can become stale when the weather report changes or a distributor records sales late. If the system releases replenishment based on that old snapshot, it may tie up stock in a region where demand has shifted. The proposed control separates orders that meet freshness and consistency rules from those that need human review. It does not assume MCD3 used this policy.

The chart uses one hundred hypothetical replenishment orders in the same season, catalogue and delivery window. If the only check is that a forecast exists, 86 orders are released and 14 held. If both weather observations and shipment history must carry timestamps from the last 24 hours, 73 pass and 27 wait. Adding distributor inventory updated that same day results in 68 released and 32 held. These are counts of evaluated orders, not forecast accuracy or Bridgestone results.

Assume the team can manually review at most twenty orders each day. The weak rule creates fourteen holds and fits capacity, but may release orders using stale information. The 24-hour rule exceeds capacity by seven and requires extra reviewer time or delaying part of the replenishment. The fuller check exceeds the limit by twelve. The owner must choose between delayed delivery and the risk of allocating stock from incomplete signals; the difference in counts cannot be presented as a sales improvement.

A real test would record each source timestamp, the available forecast, the reason for a hold and the final decision by order. I would measure observed demand by product and region over a fixed horizon, alongside stockouts, excess inventory and transfer cost. A comparison cohort should retain the current rule, with no simultaneous change to the forecast threshold and stock policy. An accuracy claim becomes useful only when its definition is published and decisions based on it reduce shortages or excess without raising total cost. If held orders do not improve that decision, the new control adds friction without value.

## MCD3 inside the group

In its [consolidated results to March 2026](https://www.mitsubishicorp.com/jp/en/ir/library/earnings/pdf/202605e.pdf#page=5), Mitsubishi Corporation reported revenue of 18,916 billion yen, up from 18,617.6 billion a year earlier. Profit attributable to owners of the parent fell from 950.7 billion to 800.5 billion yen. The group cites market prices and a change in the accounting treatment of Lawson among the factors moving revenue.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/grupo.html", anim_shell="on") }}

Valuing MCD3’s work would require knowing its fees for deployment, local adaptation and winter support. Bridgestone could reduce transfers without changing its supplier’s fee. Conversely, a profitable implementation for the subsidiary could leave little for the customer if urgent replenishment remains necessary. The group figures do not break out AI spending on this contract.

### Who developed the system and who sells it today

One timing detail matters here. The project began in 2022 and the winter comparison runs through 2024. [The MCD3 formation announcement](https://www.mcd3.co.jp/news/250513) set July 1, 2025 for the merger of MC Data Plus, Industry One and MC Digital. The business presenting the results in 2026 brings together capabilities from teams that already existed during the first trials.

The [company profile](https://www.mcd3.co.jp/company) reports capital of ¥560,056,000 and around 280 employees. Share capital covers a company developing and providing multiple digital services. Using it as the cost of the winter system would charge one contract for activities that share offices, staff and infrastructure. The share of engineers who worked for Bridgestone also remains unknown.

Mitsubishi does identify a specific AI investment. In December 2024 it [announced its investment in Preferred Networks](https://www.mitsubishicorp.com/jp/en/news/release/2024/20241223001.html) and the establishment of Preferred Computing Infrastructure with that company and Internet Initiative Japan to provide computing capacity. The announcement also discusses making the PLaMo model available to MC Digital. Charging the project for any of that capacity would require usage records.

In its [December 2026 organizational plans](https://www.mitsubishicorp.com/jp/en/news/release/2026/files/mcpr261218e.pdf#page=20), Mitsubishi proposes moving MCD3 into the new AI and Digital Acceleration Group. The move provides a way to test the parent’s strategy. If other businesses can purchase the same service, it should become possible in the next year to separate the cost of maintaining a shared platform from the cost of adapting inventory planning to another sector.

## What a second customer could buy

Two decisions sit behind the contract. A weekly forecast incorporates weather, new car and tyre sales and price increases. The planner then allocates roughly a hundred products from seven Japanese manufacturing sites to regional warehouses. It considers receiving and storage capacity, freight and the cost of a missed sale. MCD3 identifies its Tachyon data platform as the infrastructure behind the project.

Mitsubishi could reuse the connection between those stages. It would have to renegotiate what a lost sale means. A retailer with its own fitting bays could lose the service margin and a sale of four tyres for lack of one. A wholesaler might keep the order by delivering on Monday. Training on the same backorders and assigning them the same cost could prioritise the wrong route.

On a second rollout I would separate engineering days spent connecting the catalogue from days spent agreeing penalties with purchasing and logistics. If the latter rise with each warehouse, much of what the division sells is consulting even when it runs the same software.

### What a tire distributor can learn from a convenience store

MCD3’s [account of work with Mitsubishi Shokuhin](https://www.mcd3.co.jp/casestudies/interview_msk) provides a test in food distribution. The team used past shipments and product attributes to forecast dispatches from warehouses serving convenience stores. For new products it estimated potential inventory reductions averaging 30% and reaching 40% at an unchanged stockout rate. The Japanese account describes a calculation of potential savings.

For a newly launched tire I would start with its predecessor, compatible vehicles and workshops equipped to fit it. In food distribution, substitution may depend on flavor, pack size and shelf space. Finding an existing reference product is the shared task. Understanding the commercial cost of a bad match requires the person managing the catalog.

A competitive precedent comes from the customer itself. In 2018 [Bridgestone and Goodyear announced TireHub](https://news.goodyear.com/goodyear-bridgestone-join-forces-to-form-us-national-tire-distributor), an equal joint venture set to bring together more than eighty distribution centers and warehouse locations in the United States at launch. One rationale was the difficulty of keeping an expanding range of sizes at every sales outlet. A shared network offers another response to an initial allocation error.

A distributor with two deliveries a day from a nearby warehouse can wait for a firm appointment. Another six hours away by road must decide before the driver calls. To sell its software MCD3 would need to explain the cost of anticipating demand compared with shortening the trip. More frequent deliveries may be the strongest rival to a better forecast.

## Past shipments can hide lost orders

If seventy buyers visited shop A but only fifty sets were available, the warehouse recorded at most fifty dispatched. Treating that number as total demand during training could perpetuate the shortage in the next snowfall. I would look for rejected orders, out-of-stock enquiries and brand substitutions. One customer may ask several times, so counting every enquiry as a lost sale would overcorrect.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/registro.html", anim_shell="on") }}

Weather introduces another trap. Replaying a past winter requires the forecast available when the load was finalised. Feeding in snowfall observed two days later would give the model information the dispatcher never had. I would store the forecast issue time, truck departure and final opportunity to change the route with each prediction.

I would link orders to fitting inquiries with a request identifier. A driver calling in the morning and trying again that afternoon generates two inquiries for the same size. If the driver eventually finds an appointment at another branch, charging the first store with two lost sales and crediting the second with one win distorts the value of moving inventory within the network.

For inquiries with unknown outcomes I would report a range. The lower bound would include only confirmed stock cancellations with no subsequent network sale. The upper bound would add unique unanswered requests that met the conditions to buy. If a truck move works only at the high end, I would first try to recover a sample of those requests by phone.

## Which forecast can reserve capacity

The [Japan Meteorological Agency](https://www.jma.go.jp/jma/kishou/know/kisetsu_riyou/faq/index.html) explains why seasonal forecasts cover broad regions. Uncertainty around individual events grows with the horizon. A regional outlook could justify reserving trucks with a cancellation option. Allocating the final batch of a scarce size to one city takes a more local signal and verifiable orders.

I would give the dock supervisor authority to reject a load if receiving slots had run out. I would record capacity, the alternative chosen and the time the dock reopened. If Friday plans are routinely rejected because the calendar misses Saturday closures, I would fix the calendar before paying for a better forecast.

I would split the decision across two dates. At the start of the week the distributor can negotiate vehicle availability with the carrier. The day before dispatch it chooses a destination based on fitting appointments. The first agreement has value if it avoids a rush charge. The second keeps open the option of serving the warehouse whose stockout risk rose during the wait.

To price flexibility I would request two additional quotes from the carrier. One for releasing the vehicle without loading it and another for changing the route after booking a dock. Those prices would let the team replay last winter’s calendar and see how many destination changes would have prevented a loss larger than the penalty. That evidence could inform negotiations for the next season.

## The price of acting too soon

Suppose reserving a truck for twenty sets costs 400 euros and each recovered sale contributes 50 euros before freight. Eight incremental sales cover the truck. If the origin shop loses three sales because it snows there too, the destination needs eleven to break even.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/viaje.html", anim_shell="on") }}

Now assume the move recovers twelve sales if it snows and none otherwise. With ample supply at the origin, the gain in snow is 200 euros and the loss without snow is 400. The probability of that event must exceed two thirds for a positive expected gain. An overall accuracy figure of 80% lacks the information required for this decision.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/clima.html", anim_shell="on") }}

That calculation covers a single trip. Across a network I would reserve some inventory for later orders and compare preventive transfers with waiting for a more reliable forecast and paying for express delivery. Waiting has value while vehicles and time remain to reach the workshop before the fitting appointment.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/decision.html", anim_shell="on") }}

The last option describes snow reaching both stores. The truck goes to the right destination and leaves the sending area short. With eight sales lost at origin the network gains only four and loses €200. To guard against that outcome I would ask for a joint forecast for both areas and the time needed to replace the stock shipped out.

A cautious policy might cover confirmed appointments first and make only the excess available for transfer. If the sending store has fifty sets and thirty-eight appointments, twelve sets remain free. A truck that costs as much half empty calls for another compatible load. The charge allocated to each customer depends on whose goods would have justified dispatching the truck alone.

## The store still makes the final call

Demand forecasting at a convenience store does not end with estimating how many rice balls to order. The person in charge must also decide what assortment to display and when to discount what may remain unsold, within space, delivery and shelf-life constraints. Mitsubishi Corporation has a stake in Lawson and describes AI.CO as a tool recommending assortment, quantities and discounts from sales, inventory and weather. [The account from the team that developed AI.CO](https://www.mitsubishicorp.com/jp/en/shared-value-creation/250314/) explains that the store keeps the final decision and can enter its preferences. Local authority matters because a rain alert or nearby event can make an average recommendation unsuitable.

The economic measure should not be gross sales alone. [Mitsubishi Corporation’s November 2026 interim presentation](https://www.mitsubishicorp.com/jp/en/ir/library/meetings/pdf/261104/20261104e.pdf#page=19) attributes part of Lawson’s record first-half profit to demand forecasting and promotional collaboration with KDDI, while citing other initiatives too. It does not attribute the full result to AI.CO. [The 2026 integrated report](https://www.mitsubishicorp.com/jp/en/ir/library/ar/assets_r24/pdf/areport/2026/all.pdf#page=22) reports Lawson FY2025 average daily sales at 104.5% of the prior-year level in the context of data and promotion actions. That is a combined outcome, not a single-feature experiment.

The mechanism helps decide before closing. The system proposes units and a discount for surplus stock, the store lead checks actual inventory and decides whether to apply the suggestion. [Mitsubishi’s waste-management page](https://www.mitsubishicorp.com/jp/en/sustainability/environmental/prevention-of-pollution/004.html) says Lawson rolled AI.CO out nationwide from May 2024 using store-specific sales and weather data, and that it also recommends discounts. If leftover stock cannot sell before expiry, discounting may recover margin that would otherwise be lost. If the recommendation increases orders without reducing waste or stockouts, the fallback is manual adjustment by product family.

The next-generation store initiative shows why operations involve more than an algorithm. [The Mitsubishi, KDDI and Lawson agreement](https://www.mitsubishicorp.com/jp/en/news/release/2024/0000054507.html) describes test stores for retail technology, membership data and AI cameras in signage. Those systems add signals, but also increase the need to check which data justifies each change. The decision changes when inventory is unavailable, refrigeration fails, a local event starts or traffic shifts. At that moment, the store employee must be able to override the recommendation.

To measure value I would request sales per unit, waste, discount, stockouts, ordering hours and differences between suggestions and final decisions by store and product. I would compare normal weeks with rain, holidays and supplier closures. If margin and waste improve together without higher stockouts, I would expand use. If sales rise but excess discounting cuts margin, I would adjust thresholds or keep fresh products under manual control. The mechanism justifies support for a repetitive routine. It does not justify an unreviewed order when shelf life, availability and local context can change during the day.

## Deciding on a second season

I would compare areas served by independent warehouses in the same winter, matched by weather and tyre size mix. Some would keep their usual method and others would receive the MCD3 forecast. Routes drawing from a common stock pool belong in one unit so one cannot improve by emptying the other.

At season end I would add up margin on orders filled on time, deduct exceptional freight and clearance discounts, and review heavy snowfall days separately. If average savings arise in quiet weeks but more fittings are missed in the first storm, I would restrict the forecast to routine replenishment. Its value depends on the day it can still change a load.

Before the season I would agree on a renewal test. The margin gain would have to pay for the license, the team reviewing exceptions and integration of next season’s catalog. I would also ask for separate results on low-volume sizes. A distributor known for filling difficult orders could lose regular customers by concentrating too heavily on its best sellers.

The most interesting outcome for Mitsubishi would be a second distributor meeting that threshold with fewer integration days. If every customer requires fresh warehouse connections and manual catalog reconstruction, the business will continue to depend on specialist hours. The next snowfall can reveal the benefit to the customer. The second installation will say much more about the margin MCD3 can retain.
