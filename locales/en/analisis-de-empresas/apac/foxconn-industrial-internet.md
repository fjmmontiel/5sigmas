---
title: Foxconn Industrial Internet · Defect or reflection?
seo_title: Foxconn Industrial Internet · Defect or reflection?
description: FII describes optical inspection with AION. We calculate how false alarms and missed defects affect the cost of checking a circuit board.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Foxconn Industrial Internet describes its AION AI platform.
- Its applications include automated optical inspection.
- In the example, only one in six parts referred for review has a defect.
---

# Foxconn Industrial Internet · Defect or reflection?

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/laboratorio.html", anim_shell="on") }}

A photograph of a circuit board shows a bright spot on a solder joint. Move the light and the spot moves too. The board is unchanged. If every rejected board in a training set was photographed under one lamp and the good boards under another, a detector could learn which lamp was used.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/luz.html", anim_shell="on") }}

That hypothetical failure explains my interest in how Foxconn Industrial Internet (FII) organises inspection data. A camera can capture thousands of images per shift. Getting a reliable verdict for each image and making the examples representative of the next production line is a separate job.

## What AION offers and what the factory has measured

In its [AION announcement](https://panel.fii-foxconn.com/m/xwzx/226.html), FII describes an AI services platform with low-code development tools, monitoring and deployment options across servers and cloud services. Automated optical inspection is one of the applications it identifies. Its [2025 sustainability report, page 74](https://panel.fii-foxconn.com/static/upload/2026/06/30/202606302260.pdf#page=74), lists this form of inspection as a way to reduce missed defects and make visual checks more consistent.

A factory could use the platform to prepare image sets, train versions and distribute an approved model. Evidence for one line would include the deployed version, date, products covered and defects found later at other stations. The two publications do not provide that chain of evidence for the solder joint in our example.

### A number from a different Foxconn line

In January 2021 [Hon Hai described the first use of NxVAE](https://www.honhai.com/en-us/press-center/events/csr-events/533) on selected handheld device lines in mainland China. After eight months of development, the group reported that staffing needs for defect inspection on those lines had halved. The method learnt from unlabelled examples of good products. For a manufacturer starting to assemble a new item with few broken samples available, that has practical appeal.

The figure belongs to a specific technology, set of lines and reporting company. The release does not establish that the lines used AION, belonged to FII or halved group spending on inspection. An employee who stops reviewing every part to investigate exceptions remains on the payroll and may be doing more valuable work.

In [its 2025 annual report](https://mirror.fii-foxconn.com/static/upload/2026/03/12/202603129732.pdf#page=56) FII includes optical inspection in its automation offering. To trace a commercial tool through to a factory outcome I would request the first order naming the camera model, item under inspection, contracted volume and acceptance rule. Then I would look for the handover record. An application running alongside an inspector for six months could still be waiting for authority to make decisions independently.

## Two ways to misread a perfect photograph

A connector can be intact and occupy another part’s position. A camera looking for scratches and bad solder joints could accept both. Checking that board requires comparing the layout with the work order’s bill of materials. If the customer switches revision mid-shift, the same connector can go from correct to incorrect without a single pixel changing.

<figure>
  <img src="/assets/images/foxconn-industrial-internet/contexto.jpg" width="1280" height="960" loading="lazy" decoding="async" alt="inspection camera used to measure solder joints">
  <figcaption>Inspection camera from a solder-paste inspection machine: its system measures joint colour, area and volume. It is a documented example of automated visual inspection, not a Foxconn production line.<br><small><a href="https://commons.wikimedia.org/wiki/File:Inspection_camera.jpg">Nelatan</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></small></figcaption>
</figure>

[MVTec LOCO AD](https://www.mvtec.com/research-teaching/datasets/mvtec-loco-ad) offers 3,644 images in five categories to study problems including permissible objects in the wrong place and missing components. [MVTec AD 2](https://www.mvtec.com/research-teaching/datasets/mvtec-ad-2) poses a different challenge with over 8,000 images and lighting conditions that may be absent from training. Both are external references for designing tests. Neither reports an AION score on FII’s line.

### A ten-minute test with the board held still

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/decision.html", anim_shell="on") }}

The overlay shows something anyone can try with a sample and two lamps. The highlight changes with the angle and the line stays in the third position. That is enough to organise the next inspection step. The line still has several possible explanations. It might be a crack, a fibre on the part or a mark on the camera’s protective window.

I would move the board a few millimetres and take a third photograph. If the line stays at the same image coordinate while pad C moves, I would examine the camera first. If it moves with the pad, the inspector can magnify the surface and decide whether an electrical test is warranted. It is an inexpensive way to keep photographs of a dirty window out of a training set labelled as defective solder.

[Basler describes how to place polarising filters](https://www.baslerweb.com/en-in/learning/illumination/) on both the light source and the camera to reduce reflections, particularly on non-metallic surfaces. On the board I would distinguish the plastic connector housing from the solder holding it down. A setting that makes the code on the housing legible may erase a detail revealing a deformation in the metal. Before accepting the lighting I would ask the lab to show both faults in the same trial.

## Manufacturing revenue and inspection costs

[FII reported](https://panel.fii-foxconn.com/static/upload/2026/06/30/202606302260.pdf#page=6) 2025 revenue of 902.887 billion yuan and total assets of 456.224 billion. The first figure covers sales over a year and the second measures resources at a point in time. Neither gives the contribution of an inspection camera or the investment in AION. The boundary of the listed FII business matters when reading figures from other Foxconn companies.

[Page 72 of the report](https://panel.fii-foxconn.com/static/upload/2026/06/30/202606302260.pdf#page=72) gives R&D investment of 11.151 billion yuan for the year and a cumulative 21.78 billion under the programme beginning in 2024. The commitment exceeds 50 billion over five years. FII discusses these figures in the context of clean technology and sustainable products. Booking the amounts as dedicated AI spending or adding the annual figure to the cumulative amount would overstate the case.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/presupuesto.html", anim_shell="on") }}

### The servers it sells and the camera it buys

In [the first nine months of 2026](https://big5.sse.com.cn/site/cht/www.sse.com.cn/disclosure/listedinfo/announcement/c/new/2026-10-30/601138_20261030_AC7M.pdf#page=1) FII recorded 941.414 billion yuan in revenue, up 55.88% on the same period in 2025. Profit attributable to shareholders of the listed company was 40.375 billion and operating cash flow came to 3.216 billion. These are rounded amounts from an unaudited quarterly filing. Sales growth coincided with a small cash inflow relative to profit. Understanding why would require reconciling inventory, collection periods and supplier payments.

[Management linked growth](https://big5.sse.com.cn/site/cht/www.sse.com.cn/disclosure/listedinfo/announcement/c/new/2026-10-30/601138_20261030_AC7M.pdf#page=4) to demand for AI computing, share gains with leading customers and business with cloud providers. A company assembling more systems for those buyers may need many more test stations even if productivity per station is unchanged. To identify an AION improvement I would compare minutes per thousand boards of the same revision and the value of material rejected at the same assembly stage.

The [expense statement](https://big5.sse.com.cn/site/cht/www.sse.com.cn/disclosure/listedinfo/announcement/c/new/2026-10-30/601138_20261030_AC7M.pdf#page=10) records 8.173 billion yuan of research and development through September against 7.606 billion a year earlier. In the [cash flow statement](https://big5.sse.com.cn/site/cht/www.sse.com.cn/disclosure/listedinfo/announcement/c/new/2026-10-30/601138_20261030_AC7M.pdf#page=13), payments for fixed assets, intangibles and other long-lived assets rose from 10.034 billion to 14.088 billion. The first line records research and development charged to earnings. The second covers assets with many uses. Estimating investment in AI inspection requires purchase orders for cameras and servers and the cost of the team maintaining the models.

## Who pays to adapt inspection

FII can keep the savings from reviewing fewer boards if it charges a fixed fee per accepted unit and holds the price. At renewal a customer with access to the cost breakdown may ask for a discount. If the customer also supplies defect labels and requires an isolated environment, less work will transfer to the next contract.

To estimate the margin retained by the factory I would collect engineering hours billed at changeover, the cost of maintaining a control sample and returns charged to the supplier. On a short run, preparing the first board can consume more resources than all the inspections saved over the order.

### An alternative from Amberg

At its [Amberg electronics factory](https://references.siemens.com/en/reference/siemens-ag?id=RMW659284bf-7eb0-4686-8a01-1e40a2866b14_1696503065533), Siemens documents inspection of pins inserted in solder paste for equipment in the SIMATIC S7 family. It describes training in the cloud, packaging the model and delivering it to industrial computers that run inspection alongside the line. The installation includes third-party cameras. It illustrates how a manufacturer with an engineering team can split its purchases among several specialists.

I would ask FII to quote for supplying that whole capability and separately for integration with the customer’s existing cameras. Integration may take more engineering up front. In return, the buyer avoids retiring working equipment and retains the option to replace its model supplier. The complete package makes more sense if a single company bears the cost of resolving a loss of accuracy even when the lens is responsible.

The price of changing a product becomes clearer per unit. With a 60,000 yuan adaptation bill, an order for a million boards bears 0.06 yuan per board. A twenty-thousand-unit run bears three yuan. If the detector needs another adaptation when plastic colour changes, the cost can recur several times despite identical electrical drawings. These illustrative figures help decide which variants belong in the initial quote.

## The test I would hold back

If a board passes under the camera four times, a random split of photographs might leave three shots in training and the fourth in evaluation. The detector will already have seen the geometry, scratches and colour of the same object. I would start by keeping all shots from each serial number together.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/linea.html", anim_shell="on") }}

I would then reserve an entire line with its own lighting and a batch from a different supplier. Two inspectors would classify a sample separately and retain disagreements. An area neither can resolve from a photograph needs another check, such as an electrical test where appropriate. Forcing a label would turn an instrument limitation into a training error.

On a high-volume line I would devote part of the budget to looking for defects among approved parts. Suppose an inspector checks three hundred boards at random and all are good. If the true escape rate were one per thousand accepted boards, the probability of seeing exactly zero faults in that sample would be about 74%. Raise 0.999 to the power of 300 under the assumption of independent observations.

At three thousand boards the probability falls to about 5%. Even so, three thousand consecutive units might share one component reel and the same oven temperature. I would spread the work across days, ovens and supply lots. I would keep deliberately faulty lab parts separate. They help check whether the system recognises a known crack and distort the natural frequency of cracks if included in the line estimate.

## A reviewed reference beats a pile of photos

Foxconn Industrial Internet’s annual report lists automated optical inspection among its automation solutions and names fewer missed defects and more stable inspection as aims. [The 2024 report’s product table describes this function](https://static.cninfo.com.cn/finalpage/2025-04-30/1223421561.PDF#page=59), but publishes no detection or false-alert rates and no line-level results. Evaluating visual inspection first requires confidence in the reference used to score it.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/umbral-operativo.html", anim_shell="on") }}

A camera can generate thousands of images and still fail to demonstrate that the system recognises the right defect. If the test set is mislabeled, the model score measures agreement with a wrong reference. On an electronic board, an acceptable solder mark could be mistaken for a bridge; glare may hide a small damage. Before testing thresholds, the team needs a sample whose labels have been independently reviewed.

The chart is a hypothetical batch of one hundred board photographs from a line. The first bar counts captured images. The second counts images blindly reviewed by two specialists, with disagreements resolved using the physical unit or a reference inspection. One hundred captures and eighty-eight approved references leave twelve out of the evaluation set. In the next batch, ninety-six are approved and four remain pending. These are teaching figures, not FII results.

The decision changes before model tuning. If reliable labels are missing, the team should complete the reference and keep manual inspection. If a diverse sample is validated, it can freeze a test set and compare the model with the existing process. Data review does not prove that automated inspection detects defects, but makes the experiment that will determine it verifiable.

The sample should include good and defective boards, defect classes, lighting and camera variations, positions and design revisions. Splitting by photograph is insufficient if near-identical images from the same board appear in both groups. The split unit should be a board, lot or line, depending on the intended generalisation. Two reviewers who disagree should not count as agreement until an adjudication rule resolves the case.

The plan should record captured images, accepted references, independent boards, covered classes and examples excluded for ambiguity. Only then should the team calculate sensitivity, false alerts per thousand boards and missed defects, with an interval and product mix. Pair these with review time and reinspection outcomes because fewer alerts can reduce workload while leaving more defects undetected.

FII’s public report confirms an AOI offering with a quality objective, not quantified performance. A weak test does not justify replacing human inspection. If the reference and sample pass the gate, the factory can trial the system in parallel and decide by line. Otherwise, the next spend should go to data and quality criteria, not to expanding an unverifiable score.

## Using serial numbers to split the trial

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/contraste-economico.html", anim_shell="on") }}

I would keep images taken before and after rotating a board together, including repeats when the belt jams. I would then reserve a complete week with a different batch of components. The first split removes clues about familiar units. The second exposes supplier changes that could affect a whole run.

A return months later usually describes a symptom in the assembled device. Matching it to an image requires maintaining the link between the final serial number and the installed board, including workshop replacements. Without that link, an escaped defect can be charged to another product revision.

Another possible investment changes what the line measures. [MVTec 3D-AD](https://www.mvtec.com/research-teaching/datasets/mvtec-3d-ad) provides over four thousand scans across ten object categories from an industrial 3D sensor. It offers a starting point for comparing a flat image with a depth measurement. The material here does not establish that AION uses this equipment.

I would separate dents and colour changes when buying a camera. For dents I would request a reference depth from the lab. For colour changes I would request a sample under controlled light. If most expensive reviews concern colour, another dimension may offer little while requiring further calibration per line. That breakdown would allow a comparison between lighting investment and a second camera.

Training with images from several buyers raises a contractual issue. A photo detailed enough to identify a missing component may reveal the layout of a board its owner has yet to announce. Before admitting it into a shared collection I would check authorisation, the permitted crop and the retention period. For restricted material I would keep testing inside the customer environment and return counts by defect class to the supplier.

Removing a photograph raises a further question. Which detector version trained on it and which cameras still run that version? I would require production records linking the image collection ID to stations where the model was eventually installed. The same trail helps if a part labelled as good turns out to have come from a newly recalled lot.

## The paradox of a low defect rate

Suppose a shift produces a thousand parts and ten have defects. The system catches nine and misses one. Among the 990 good parts, it flags 45 by mistake. It catches 90% of defective parts, yet only one in six parts sent for review has a defect. Both rates describe the same shift.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/cola.html", anim_shell="on") }}

At two minutes per check, the queue takes 108 minutes to clear. A stricter rule that catches eight defects and flags twelve good parts would require forty minutes of review. It saves 68 minutes at the cost of one additional missed defect. These figures illustrate how to choose the threshold between acceptance and review.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/umbral.html", anim_shell="on") }}

Value one minute of inspection at one yuan. If the extra defect surfaces at the next station and costs twenty yuan to fix, the balance improves by 48. If it reaches the customer and costs 500 yuan, the balance deteriorates by 432. The difference is where the bad part comes to light.

{{ include_html("snippets/analisis-de-empresas/apac/foxconn-industrial-internet/coste.html", anim_shell="on") }}

I would separate critical defects from cosmetic marks before running that calculation. A rule that saves minutes by accepting risks incompatible with the product specification belongs outside the economic comparison. I would also follow a sample of accepted parts to final testing to find failures the detector never sent to review.

I would extend AION to another line only after repeating the result with a different camera, batch and shift. If moving one lamp floods the review queue, I would spend the first budget on stabilising lighting and labelling another sample. More computing capacity would leave the original ambiguity in place.

### A queue caused by a supplier change

The 108 minutes in the example may fit comfortably into an eight-hour shift and overwhelm the review desk in the first quarter of an hour. If twenty alerts arrive together because a supplier changed a connector’s shade, one inspector will need forty minutes to clear them at the assumed rate. Meanwhile each held board needs a physical space and a tag to prevent it returning to the outbound conveyor by mistake.

Suppose the desk holds only twelve boards. The other eight force a line stop or require a second station. If the demonstration site has that station and the purchasing plant lacks it, deploying exactly the same detector could worsen delivery time. I would include peak simultaneous holds and the wait for the last decision in acceptance testing.

Purchasing can solve part of the problem without touching the model. Asking the connector supplier for notice of a resin change gives the plant time to approve a sample before the truck arrives. To measure that saving I would compare hold hours for changes announced in advance and changes discovered by the camera within the same component family.

## A reviewed sample beats a pile of photos

On an assembly line, a camera can capture hundreds of good images and still miss a missing component. An inspection reference must define the defect, the lighting, and the action that follows an alert. Foxconn has described smart-manufacturing projects that combine digital planning, robots, and computer vision to monitor operations and quality. That explains a possible mechanism, but does not establish accuracy on any particular line. [computer vision and factory simulation](https://www.honhai.com/en-us/press-center/events/csr-events/1867)

A factory can use digital twins to test robot paths and layout changes before touching the line. In 2025, Foxconn presented work with Omniverse and operational simulation for server factories. A virtual model reduces the need to try every option physically, but still needs comparison with real flow, cycle pauses, and available space. [factory simulation at GTC 2025](https://www.honhai.com/en-us/press-center/events/foxconn-events/1557)

A serial number should define the trial boundary. The same product reference can span design revisions, suppliers, shifts, and calibration states. Recording lot, serial, recipe version, and camera lets the team separate a legitimate change from a deviation. Foxconn also described AI initiatives in its manufacturing platform, including generative AI for production parameters, equipment management, and quality inspection. [generative AI for parameters and inspection](https://image.honhai.com/law_talk/Hon_Hai_3Q24_Results_Transcript_English_1731600296.pdf#page=8)

Lighting can change what looks like a defect. Basler explains that backlighting, diffuse lighting, and grazing light reveal different shapes and surfaces. In a model comparison, using different lighting between training and production images can create false positives. [lighting techniques for machine vision](https://www.baslerweb.com/en-us/learning/illumination/)

To separate an unusual image from a real defect, evaluation sets should include defect-free images and unseen anomaly types. MVTec AD provides normal and anomalous images with pixel-level labels. The benchmark can compare methods, but it is non-commercially licensed and does not demonstrate Foxconn’s production performance. [MVTec AD industrial anomaly benchmark](https://www.mvtec.com/research-teaching/datasets/mvtec-ad?trk=article-ssr-frontend-pulse-little-text-block)

MVTec AD 2 adds more challenging industrial-inspection conditions, including lighting changes and normal variation. That supports a trial with shift, reflections, and lot changes, tracking localization accuracy separately from false rejects. [advanced inspection scenarios in MVTec AD 2](https://www.mvtec.com/knowledge-base/news/article/advancing-anomaly-detection-vand-2025-challenge-at-cvpr-2025)

The first unit of a new run should receive a manual check and an automated inspection in parallel. If they agree, sampling can expand. If they differ, the operator keeps the part and image to determine whether the product, camera, or recipe changed. The useful outcomes are escaped defects and good units rejected, not the raw number of photos processed.

## The first unit of a new run

At changeover, production would confirm the product code and quality would approve a physical sample for that revision. The vision team would retain the reference image, optical settings and model version. If the coating colour changes, I would first compare the two configurations on those same parts. Relabelling every alert from the first shift as good would erase precisely the evidence needed to uncover a manufacturing problem.

At the end of the first week I would make three separate decisions. I would leave repetitive faults that pass the agreed acceptance test to the system. I would retain a human second reading where inspectors disagree about finish. If disagreement clusters around one camera, I would pause expansion until the test could be repeated with different optics. A reference board travelling between stations can establish in a morning whether another month of model training is worth the effort.
