---
title: Mitsubishi Corporation · Tyres before the first snowfall
seo_title: Mitsubishi Corporation · Tyres before the first snowfall
description: MCD3 forecasts winter tyre demand for Bridgestone. When does moving stock between two shops pay for the trip?
lang: en
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Total demand can match the forecast while one shop runs short of tyres.
- Mitsubishi reports at least 80% accuracy for key products.
- The margin on sales that would have been lost determines whether a transfer pays off.
---

# Mitsubishi Corporation · Tyres before the first snowfall

A distributor has a hundred sets of winter tyres when a hundred orders arrive. By closing time it still has twenty sets in stock and has lost twenty sales. All it takes is an even split of inventory between two shops and customers asking for seventy sets at one and thirty at the other.

This 5Sigmas example assumes a single tyre size, customers unwilling to wait and shops that can no longer exchange stock. It separates two jobs for the Mitsubishi Corporation subsidiary working with Bridgestone. One is forecasting how many tyres customers will want. The other is deciding where to put them while there is still time to move them.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/tiendas.html", anim_shell="on") }}

## What does 80% cover?

[Mitsubishi’s English account](https://www.mitsubishicorp.com/jp/en/about/project/mcd3/) says MCD3, its wholly owned AI and data science subsidiary, built and delivered a model to Bridgestone using weather and shipment histories among other inputs. The [Japanese account](https://www.mitsubishicorp.com/jp/ja/about/project/mcd3/) qualifies the reported accuracy of at least 80% as applying to key products. The project concerns winter tyres. Extending it to other tyre types and a wider territory is part of the work described.

The account gives no accuracy formula, forecast horizon or error for the previous method. A buyer might read “80%” as eight out of ten shops receiving the right quantity. Another possible reading is an average relative error of 20%. These are different measures and the disclosure does not identify either one. It describes lower operating costs and fewer missed sales as expected benefits, without reporting realised savings.

In the opening example, aggregate error is zero. Adding absolute errors across shops gives forty sets. Fixing both requires moving just twenty because each set leaving one shop arrives at the other. Using the error as the truck load would double a per-unit freight budget.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/error.html", anim_shell="on") }}

## MCD3 inside the group

In its [consolidated results to March 2026](https://www.mitsubishicorp.com/jp/en/ir/library/earnings/pdf/202605e.pdf#page=5), Mitsubishi Corporation reported revenue of 18,916 billion yen, up from 18,617.6 billion a year earlier. Profit attributable to owners of the parent fell from 950.7 billion to 800.5 billion yen. The group cites market prices and a change in the accounting treatment of Lawson among the factors moving revenue.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/grupo.html", anim_shell="on") }}

Valuing MCD3’s work would require knowing its fees for deployment, local adaptation and winter support. Bridgestone could reduce transfers without changing its supplier’s fee. Conversely, a profitable implementation for the subsidiary could leave little for the customer if urgent replenishment remains necessary. The group figures do not break out AI spending on this contract.

## Past shipments can hide lost orders

If seventy buyers visited shop A but only fifty sets were available, the warehouse recorded at most fifty dispatched. Treating that number as total demand during training could perpetuate the shortage in the next snowfall. I would look for rejected orders, out-of-stock enquiries and brand substitutions. One customer may ask several times, so counting every enquiry as a lost sale would overcorrect.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/registro.html", anim_shell="on") }}

Weather introduces another trap. Replaying a past winter requires the forecast available when the load was finalised. Feeding in snowfall observed two days later would give the model information the dispatcher never had. I would store the forecast issue time, truck departure and final opportunity to change the route with each prediction.

## The price of acting too soon

Suppose reserving a truck for twenty sets costs 400 euros and each recovered sale contributes 50 euros before freight. Eight incremental sales cover the truck. If the origin shop loses three sales because it snows there too, the destination needs eleven to break even.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/viaje.html", anim_shell="on") }}

Now assume the move recovers twelve sales if it snows and none otherwise. With ample supply at the origin, the gain in snow is 200 euros and the loss without snow is 400. The probability of that event must exceed two thirds for a positive expected gain. An overall accuracy figure of 80% lacks the information required for this decision.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/clima.html", anim_shell="on") }}

That calculation covers a single trip. Across a network I would reserve some inventory for later orders and compare preventive transfers with waiting for a more reliable forecast and paying for express delivery. Waiting has value while vehicles and time remain to reach the workshop before the fitting appointment.

## Deciding on a second season

I would compare areas served by independent warehouses in the same winter, matched by weather and tyre size mix. Some would keep their usual method and others would receive the MCD3 forecast. Routes drawing from a common stock pool belong in one unit so one cannot improve by emptying the other.

At season end I would add up margin on orders filled on time, deduct exceptional freight and clearance discounts, and review heavy snowfall days separately. If average savings arise in quiet weeks but more fittings are missed in the first storm, I would restrict the forecast to routine replenishment. Its value depends on the day it can still change a load.
