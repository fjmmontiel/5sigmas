---
title: "Sacyr: from sewer footage to an intervention decision"
description: "What separates camera coverage, damage coding and a usable work report."
date: 2026-12-03
date_modified: '2026-12-27'
lang: en
seo_title: "Sacyr: from sewer footage to an intervention decision"
video_date: 2026-12-21
video_takeaways:
  - "One crack may appear in several frames."
  - "The map locates each finding."
  - "The length inspected in Vitoria does not establish VIDIA coverage."
---

# Sacyr: from sewer footage to an intervention decision

{{ include_html("snippets/analisis-de-empresas/sacyr/laboratorio.html", anim_shell="on") }}

_Documentary cut-off · 21 December 2026._

A technician receives footage of a sewer and an alert for a possible crack. To decide whether intervention is needed, the technician must locate the finding, check its severity and establish whether the same damage is already on record. Video may arrive in minutes while the report remains pending. If the location is wrong, a crew could travel to the wrong section. If a serious crack is left out of the report, the cost may appear later as the damage progresses.

Sacyr Agua describes VIDIA as a platform that identifies incidents in network images, classifies them, locates them within the sewer and helps produce reports. Its head of digital transformation explains that footage can come from a drone or robot and that the system combines machine learning and generative AI. Sacyr says it integrates alerts into a geographic information system to help prioritise work. The publication does not identify how many kilometres have been processed, which contracts use the tool or how long a team takes to validate a report. [Sacyr, VIDIA][S1]

That description raises an operational question. On the same footage, does the system deliver a usable report sooner, with less work and without missing important damage? Answering it requires following the information from capture to decision and counting the reviews that remain necessary. The length inspected in another project and the Water division's EBITDA provide business context. Neither measures VIDIA's performance.

## The decision starts with the section

A usable report must allow another person to find the incident. It therefore needs a section reference, a position within the section and a link to the image supporting the classification. If the team finds two similar images, it must be able to establish whether they show the same damage from different angles. The classification is useful alongside the location and network context.

<figure>
  <img src="/assets/images/sacyr/camara.jpg" width="1440" height="1080" style="width:100%;height:auto" loading="lazy" decoding="async" alt="A drain inspection with a VIPER camera">
  <figcaption><strong>Camera inspection of a drain.</strong> The photograph illustrates how crews obtain images from inside a pipe. It does not show a Sacyr survey or VIDIA.<br><small><a href="https://commons.wikimedia.org/wiki/File:CCTV_Inspection_of_Weeping_Tile_with_the_VIPER_Drain_Camera.jpg">FiberscopeDOTnet · Wikimedia Commons</a> · 2015-08-26 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

Imagine footage showing a dark mark on the wall. It may need another review if lighting makes it hard to distinguish a crack from a shadow. A blockage may also conceal part of the surface. Recording the unobservable area helps determine whether new footage is needed. Marking it as inspected without that limitation would give a misleading impression of coverage.

The final decision may be to check the location, schedule cleaning, assess a repair or monitor the finding. Each option depends on additional information about the section and the contract procedure. A damage label alone does not determine the work. An evaluation should distinguish defect detection, classification and the decision made by the maintenance manager.

The point at which the task ends also matters. If an automated report needs a location correction or checks on several duplicate alerts, text-generation time gives an incomplete picture. I would measure time from video availability until the responsible person accepts a report with sufficient location and classification information to act. Human working time would be recorded separately from elapsed time, since a wait between teams can delay the decision without consuming review hours.

## What VIDIA does according to Sacyr

The company describes a workflow with several tasks. First, a camera carried by a robot or drone films the network. A machine-learning model identifies images associated with common damage. The platform classifies incidents using standardised categories and geolocates them. Generative AI interprets text and produces reports, according to Miguel Cebrián, head of digital transformation at Sacyr Agua. Alerts appear on a map through GIS integration. [S1]

The sequence helps specify what should be tested. For crack detection, the question is whether the system finds cases confirmed by independent review. For classification, it is whether the right category is assigned. For location, it is the difference between the recorded and checked positions. For report writing, it is whether the text preserves the evidence, location and technician's reservations. A clear report can contain a wrong classification, and a good detection can be rendered unusable by an incorrect position.

Sacyr presents the system as a tool for prioritising work in strategic or sensitive areas. The publication gives no precision measure by class, count of active contracts or volume of processed footage. It also does not specify who accepts the final code in each contract. Map integration makes alerts visible, while an intervention decision requires knowledge of the rules and responsible people for the service.

A comparison should preserve the history of each change. If a technician corrects a suggested class, the proposal, evidence and accepted code should be retained. If the system generates text summarising several findings, each should be traceable to its position in the video. These are proposed conditions for evaluating the workflow. The public source does not establish that every Sacyr contract records these data in the same way.

## Vitoria shows the value of reaching the sewer

In 2022 Sacyr reported inspecting 4,895 metres of the main sewer outfall in Vitoria-Gasteiz with an autonomous Hovering Solutions drone. The work was requested by AMVISA within the network maintenance service. Sacyr explained that the cable robots previously used had a reach of up to 200 metres, leaving areas outside the inspection zone. The drone captured georeferenced images and data for representing the conduit shape as a point cloud. [Sacyr, Vitoria-Gasteiz inspection][S2]

The result documents a specific campaign. The 4,895 metres refer to the inspected outfall, while 200 metres describes the cable equipment's reach as cited by Sacyr. Dividing the two figures would yield no measure of productivity or savings. The equipment may require different access points, preparation times and operating conditions. The source also gives no equivalent comparison of costs per kilometre.

{{ include_html("snippets/analisis-de-empresas/sacyr/campanas.html", anim_shell="on") }}

The distinction matters for understanding where value arises. If images of a section were previously unavailable, capturing them makes it possible to investigate an unknown area. That benefit can exist even if a person reviews all the footage. If a tool later proposes damage codes, its contribution is measured on the available images. Improved coverage and reduced review time require different comparisons.

The VIDIA publication does not link the system to the Vitoria campaign. We do not know whether those 4,895 metres were later processed with the platform. The campaign source also gives no counts of confirmed damage, completed repairs or avoided costs. Presenting the metres as AI coverage would combine two jobs with different objectives and dates. Establishing a link would require processing records identifying the videos and results.

## The distance between the alert and the damage on the road

Sacyr describes VIDIA as a workflow from inspection video to classified damage, reports and georeferenced GIS alerts. That position can help locate a fault inside a sewer, but the company does not publish the deviation between the marker and the point confirmed by a field crew. [Sacyr describes VIDIA’s workflow and GIS integration](https://sacyr.com/-/inteligencia-artificial-para-transformar-la-gestion-del-saneamiento).

{{ include_html("snippets/analisis-de-empresas/sacyr/umbral-operativo.html", anim_shell="on") }}

An alert helps planning only if a crew can find the defect when it opens the section. In a sewer, a difference of a few metres can change the joint, access shaft or equipment needed. A point that is correct on the city map may still be insufficient to decide where to stop the robot or start a repair. Useful precision depends on the sewer’s reference system and on how video is converted into distance along the pipe.

The chart proposes a hypothetical measure of error between the GIS marker and the point confirmed during inspection. It compares VIDIA’s first coordinate with the position corrected by a person before work is ordered. In a clear image, the assumed error falls from five to two metres. In low light, it falls from fifteen to three. If the section has branches or the distance signal is lost, the initial marker is thirty metres away and review reduces the error to five. These are not published results or Sacyr measurements.

Human correction should not erase the first result. For each section, retain the frame, chainage or distance reference, proposed class, original position and accepted position. This helps separate a model error from irregular distance measurement or a problem joining video segments. It also reveals when a correct damage classification is attached to the wrong location.

A real test would select already inspected sections and set the tolerance with the maintenance lead in advance. It would compare absolute error in metres and the share of defects within tolerance, split by class, camera and recording condition. It would then record whether the crew finds the defect without a second search and how long it takes from opening the section to a decision. If corrections are small and the crew reaches the point in one intervention, geolocation may reduce search time. If repeated manual reconstruction is still needed, video classification has not removed the operational bottleneck.

## Coding the same video provides a baseline

Visual network inspection has a coding system. BSI's entry for BS EN 13508-2 identifies the visual inspection coding standard for drain and sewer systems outside buildings. The edition shown is 2003+A1:2011. The reference can help define comparable categories for a test. The entry does not certify VIDIA's compliance with that edition or establish which version Sacyr uses. [BSI, standard entry][S3]

To build a reference, I would retain the video and ask qualified staff to code findings under the procedure applicable to the contract. Another reviewer would adjudicate material disagreements using the images and, where appropriate, available field information. Cases that cannot be resolved from the video would be recorded. An uncertain mark should not automatically become confirmed damage simply because two tools agree on its label.

The baseline needs the same starting material as the candidate system. If the usual method receives lower-quality footage or an incomplete spatial reference, the difference mixes the effects of capture and classification. I would hold the video, section data and acceptance criteria constant. I would compare the usual and assisted workflows, including the review work each requires.

The analysis unit can be a confirmed defect associated with a position. Multiple images of the same damage would be grouped so a long sequence does not multiply the number of hits. Alongside issued alerts, I would review a sample of sections without alerts. Otherwise the team would know what share of alerts is correct while leaving damage missed by both methods unmeasured.

[Sacyr Agua’s digital strategy](https://sacyr.com/web/sacyr-agua/desarrollamos-valor-diferencial/digitalizacion) explains how analytics fits into network management. An [EPA field demonstration](https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100C8E0.TXT) offers an independent reference for comparing inspection techniques. To test VIDIA I would set aside segments of different materials and diameters. In each group I would measure missed defects and technician minutes spent correcting the report per kilometre.

## A test that can show the system is not worthwhile

Suppose a hypothetical test covers 20 km of footage from several sections. Before starting, the team sets categories, location tolerance and the definition of serious damage. Both methods receive the same recordings. An independent team reviews the material and adjudicates disagreements. The length actually visible is retained and unevaluable length is recorded separately. The following figures are calculation assumptions and are not Sacyr results.

Imagine all 20 km are evaluable and review confirms 100 distinct defects. The usual method identifies 85 and produces 15 alerts without a defect. The assisted workflow identifies 90 and produces 30 alerts without a defect. Sensitivity is 85 out of 100 against 90 out of 100. Among issued alerts, the confirmed share changes from 85 out of 100 to 90 out of 120. The second workflow finds five additional defects and generates twenty more alerts in total. The candidate still misses ten confirmed defects.

{{ include_html("snippets/analisis-de-empresas/sacyr/avisos.html", anim_shell="on") }}

Those rates describe the reviewed set. If only a sample of non-alerted sections is audited, the selection method must be documented and results weighted before estimating omissions across the network. Serious damage also needs separate analysis. An average improvement could conceal the candidate's failure to identify a type of damage requiring urgent attention. Before accepting the workflow, I would set a non-inferiority criterion for serious damage and a rule for expanding the sample if cases are scarce.

Suppose five of the 100 confirmed defects are serious. The candidate identifies four and the usual method five. Even though the candidate detects more defects overall, that observation requires review of the missed case. Five opportunities cannot support a precise estimate of a stable omission rate. I would retain human review of that category while gathering more evidence. The absence of a conclusive difference would also be insufficient to establish equivalence.

Location and code need their own denominators. Among defects detected by both methods, I would measure how many fall within the specified spatial tolerance and how many receive the correct class. I would also report results across all confirmed defects, since assessing only common cases excludes omissions. For report text, I would count corrected reports and time spent correcting them. More detections can lose their usefulness if the technician has to rewrite every report.

## From review time to cost per kilometre

Continue with the same hypothetical 20 km. Suppose the usual workflow consumes 12 hours of human review and the assisted workflow 9 hours, including checks and corrections. That is 36 and 27 minutes per kilometre respectively. The difference is 3 hours for the campaign, or 9 minutes per kilometre. Time from video availability to report acceptance would be measured separately to see whether reduced work translates into earlier delivery.

At an assumed cost of €30 per hour, those three hours are worth €90. If video processing costs €4 per kilometre, variable processing costs would be €80. That leaves €10 before integration, maintenance, storage and supervision. If an additional review of a serious defect takes an hour, the balance becomes a €20 loss. The calculation does not estimate actual VIDIA prices or savings.

{{ include_html("snippets/analisis-de-empresas/sacyr/coste.html", anim_shell="on") }}

For an implementation decision, I would allocate fixed costs over the kilometres actually expected to be processed during the system's useful life. A company's entire network is not automatically eligible volume. Some sections have insufficient footage, contracts have different requirements and capture sometimes needs to be repeated. I would estimate utilisation scenarios and check whether cost per kilometre remains competitive when volume falls.

An incorrect intervention can cost more than the review saving. I would therefore record unnecessary trips, repeat inspections and missed serious damage alongside report preparation time. Where the cost of a serious omission cannot be valued confidently, I would retain a safety criterion independent of the economic calculation. A trial favourable on working minutes may still be insufficient to reduce human review.

## Roads provide another comparison

Sacyr Conservación describes AI Road as a project with Intelygenz and financial support from CDTI. The proposed system processes conventional video to locate road assets and classify damage. The company cites damaged signs and damage to roadside delineation elements. Its manager stresses the importance of sufficient training data for the models. The article publishes no detection rate by asset type or cost comparison. [Sacyr, AI Road][S5]

For InRoad Evolution, Sacyr reports implementing and deploying 11 monitoring units across the approximately 5,500 km network maintained by Sacyr Conservación. It identifies funding from the Sustainable and Digital Transport Support Programme with NextGen funds. The length describes the reference network and the number refers to units. The entry does not establish how many kilometres they actually travelled or how road service life changed. [Sacyr, InRoad Evolution][S6]

The examples show why the project must be identified before figures are combined. AI Road concerns recognition of assets from video. InRoad describes monitoring equipment and a maintained network. Neither measures VIDIA's performance in sewer networks. The common issue is the decision after capture. An updated inventory can be useful if it locates a damaged sign and supports scheduling a check, provided the record is sufficiently reliable.

## Water's margin needs its denominator

In the first nine months of 2026, Sacyr Agua recorded revenue of €323.277 million against €211.896 million in the same period of 2025, an increase of 52.6%. Operating revenue reached €234.460 million, up 10.6%, and construction revenue totalled €88.817 million. Sacyr links the latter to the start of projects such as the Antofagasta water reuse plant. It also mentions organic growth and the progressive entry into operation of awarded contracts. [Sacyr, 9M26 results filed with the CNMV][S4]

Water EBITDA was €54.558 million against €45.563 million in 9M25, an increase of 19.7%. The published margin rose from 21.5% to 23.3%. The report's note excludes construction revenue from the margin denominator. Dividing 54.558 by 234.460 million gives approximately 23.3%. Dividing by total revenue of €323.277 million gives approximately 16.9% and uses a different base.

{{ include_html("snippets/analisis-de-empresas/sacyr/margen.html", anim_shell="on") }}

The distinction changes the reading of growth. Revenue includes construction activity absent from the published margin denominator. EBITDA covers the whole Water business, including treatment, desalination and reuse contracts, among other activities. The report does not break out VIDIA's contribution or cost. The margin improvement cannot establish a reduction in inspection hours. Linking the two would require workflow costs and volumes in comparable contracts.

Dividing Water EBITDA by the metres inspected in Vitoria would also be invalid. It would combine a nine-month divisional result with a 2022 campaign. The Vitoria figure describes capture reach and EBITDA aggregates different businesses. An estimate of VIDIA's economic effect should start with the contracts using it, the work it replaces or adds and the cost of decisions that change.

## The same crack measured from the other end

One operator films a sewer upstream and another works downstream. The first records a crack 30 metres from the starting manhole. The second places it 70 metres from the other end. If the section is 100 metres long and both counters are calibrated, the marks could describe the same defect. Two perfectly legible reports could send a crew to the same spot twice.

That is why one small detail in the [EPA inspection guide](https://www.epa.gov/sites/default/files/2020-02/documents/cmom_guide_for_collection_systems.pdf#page=50) matters. A defect’s distance should be recorded relative to the starting manhole. The guide also suggests considering cleaning before inspection. On a second pass through a clear pipe, the system might identify previously hidden damage. Crediting a model update for that improvement would confuse recording conditions with the ability to recognise defects.

An inexpensive test is to reverse direction on a second inspection. The system should attach both videos to a section and an orientation, preserve both recordings and propose a single visit when defect type and location agree. Two nearby cracks would warrant reviewing the match before merging work orders. The cost of wrongly closing the second order could exceed that of a repeat visit.

What is an earlier report worth? The [Water division’s backlog](https://sacyr.com/-/sacyr-resultados-9m-2026/prensa) reached €8,089 million in the first nine months of 2026, up 16% from December 2025. The [financial report](https://sacyr.com/documents/121856245/174261937/RESULTS%2BREPORT%2B9M-2026.pdf/2bfa2a79-961e-0a5e-9d1d-452d6b4a947c?download=true&t=1793725344909&version=1.0#page=4) attributes 90.5% of group EBITDA to concession assets. A much smaller clause matters to the contract manager. Payment per kilometre inspected could turn greater coverage into additional revenue. Under a fixed fee for maintaining the network, the incentive might lie in avoiding a second visit.

{{ include_html("snippets/analisis-de-empresas/sacyr/capital-publicado.html", anim_shell="on") }}

Sacyr’s road-prediction work offers a maintenance comparison, not direct evidence about sewers. Apromac has a half-million-euro budget and aims to predict road degradation in Spain, Chile, Colombia and Mexico to plan reinvestment [Apromac project profile](https://sacyr.com/-/apromac-1). Its innovation report describes Smart Road, combining cameras, traffic, weather and predictive algorithms to prioritise risks [Sacyr innovation report](https://sacyr.com/documents/d/sacyr-corp/memoria-innovacion-2024-es-1#page=8). InRoad Evo scaled a prototype to 11 devices with inclination and temperature sensors [InRoad Evo project profile](https://sacyr.com/-/inroad-evo-inteligencia-artificial-al-servicio-de-la-seguridad-de-las-carreteras). Sacyr’s innovation portal also lists data projects in water, buildings and roads [Sacyr innovation portfolio](https://sacyr.com/es/innovacion). These cases show sensor and prioritisation experience, but cannot validate VIDIA’s accuracy by analogy.

The contract can also set who signs off the classification and whether the client accepts an automated report as evidence for maintenance. Those conditions may differ even when footage quality looks similar. An evaluation should therefore publish a result for each participating contract instead of averaging across operators with different review rules. A failed transfer between contracts would be a reason to keep the tool local, not to assume its model has a universal operating advantage.

## The decision before expansion

Public evidence makes it possible to describe the workflow Sacyr attributes to VIDIA and distinguish it from a drone capture campaign. It also places Water activity in the accounts and identifies the share of revenue from construction. Time and cost to an accepted report remain open questions, as does the rate of serious damage missed. These data are needed to decide whether wider use is justified.

I would start with sections covering varied image conditions and damage, while retaining contract rules. I would compare the usual and assisted processes on the same footage, include independent review and record errors by severity. I would measure working minutes and time to acceptance per evaluable kilometre. If the workflow saves review time without worsening detection of serious damage and total cost holds at the expected volume, there would be a basis for a broader operational trial. If a condition fails, the evaluation would show where review remains necessary and what still needs to be resolved.

{{ include_html("snippets/analisis-de-empresas/sacyr/video-parte.html", anim_shell="on") }}

## Also in the collection

- [How to test the value of a new signal](21_acciona.md)
- [Instrumentation and maintenance decisions](29_enagas.md)
- [From inspection result to review](30_acerinox.md)

[S1]: https://sacyr.com/-/inteligencia-artificial-para-transformar-la-gestion-del-saneamiento
[S2]: https://sacyr.com/en/-/drones-autonomos-que-viajan-por-colectores-y-tuberias-para-crear-gemelos-digitales/blog
[S3]: https://landingpage.bsigroup.com/LandingPage/Undated?UPI=000000000030186128
[S4]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7Bcf484e08-6f7e-4261-a9e8-9b802ba0b06f%7D
[S5]: https://sacyr.com/-/vision-artificial-en-la-conservacion-de-carreteras
[S6]: https://sacyr.com/en/-/proyecto-innovacion_inroad-evolution/proyecto-innovacion
