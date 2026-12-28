---
title: "Acerinox · Surface inspection and predictive quality"
description: "How to distinguish inspection volume from predictive quality and rework in the plant."
date: 2026-12-03
date_modified: '2026-12-27'
lang: en
seo_title: "Acerinox · Surface inspection and predictive quality"
video_date: 2026-12-21
video_takeaways:
  - "ISR reports about 6,000 sheets inspected."
  - "A mark in an image needs review."
  - "Predicting hardness and detecting defects require different tests."
---

# Acerinox · Surface inspection and predictive quality

{{ include_html("snippets/analisis-de-empresas/acerinox/laboratorio.html", anim_shell="on") }}

**30 · IBEX 35 and artificial intelligence · Evidence cut-off 21 December 2026.**

A strip of stainless steel passes a camera. A mark appears in the image. If the team interprets it as a defect and stops the line, it may prevent more out-of-specification material from being produced. If it was a reflection inherent in the finish, the stop may cost more than letting the strip pass. The decision requires knowing what was seen, where it is and what happens after the signal.

Acerinox offers a concrete way to examine that decision. In 2021 the company began producing the sheets intended for the façade and roof of the Santiago Bernabéu stadium. Its annual report explained that it measured gloss and different types of reflectance to adapt the finish to each sheet's position on the stadium. In 2024, supplier ISR said a vision station installed at Acerinox Europa had inspected about 6,000 sheets for that order. The figure describes material inspected. The sources reviewed do not say how many sheets had defects, how many were recovered or how much the inspections cost. [Acerinox, 2021 annual report][A1] · [ISR, OIT Steel case][A2]

Another claim deserves separate attention. Acerinox said it launched a predictive-quality project in 2023 to reduce surface defects in cold rolling at all plants in its stainless steel division. It also described a statistical-control pilot in hot rolling. The documentation does not identify either project with the stadium inspection station. An investment decision first needs to establish what each system observes and which decision it changes on the line. [Acerinox, 2023 integrated report][A7]

## What does the team decide when a mark appears?

A surface signal becomes useful when someone can connect it to a specific area of material and an action permitted by the process. The quality team can request a check, accept a mark within tolerance or set aside a section for review. Production can investigate whether a line condition is creating repeated marks. The response depends on the steel grade, the required finish and the operation under way.

<figure>
  <img src="/assets/images/acerinox/bahia.jpg" width="1440" height="1180" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Aerial view of the Acerinox site beside the Bay of Algeciras">
  <figcaption><strong>Bay of Algeciras.</strong> The aerial view shows the plant. The inspection station cannot be identified. Date taken unknown.<br><small><a href="https://commons.wikimedia.org/wiki/File:Algeciras_inoxidable.jpg">Santiago.m.marti · Wikimedia Commons</a> · Commons, 2011 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

Imagine a strip on which a mark recurs at a certain distance. If the defect is confirmed and its cause remains active, investigating before the coil is finished could limit the affected length. If the mark is visible only under certain lighting and the material meets the finish specification, an intervention could create an unnecessary loss. In both cases, the team needs to retain the signal's position and be able to return to the material. Counting alerts at the end of the shift leaves open what could have been done when they appeared.

The Bernabéu order adds a complication. The requested appearance depended on where the cladding would be installed. A surface can meet mechanical requirements and still fall outside a customer's visual specification. Acerinox described gloss and reflectance measurements and control adapted to those conditions. The report publishes no universal rule under which every change in gloss constitutes a defect. The comparison needs the order specification and the corresponding measurement method. [A1]

## Continuous inspection and prediction are different tasks

ISR describes OIT Steel as a station integrated into coil inspection, looking for surface defects as the material passes. Its stadium article puts the number of inspected sheets at about 6,000. A camera can locate a mark that is already present. To say a model anticipates a defect, one must establish what information was available before it appeared, what time horizon was predicted and how the outcome was subsequently checked. The public documentation for the order establishes none of these three elements. [A2] · [ISR, steel inspection][A6]

The distinction changes the metrics. Inspection can be evaluated by comparing detected marks with confirmed defects in the same section. Prediction also requires checking that the warning preceded the defect and arrived in time to act. If a camera identifies a discontinuity after it has formed, detection can still help classify the material. Its value then depends on inspection time and the decision about the product already made.

In the 2023 report, predictive quality appears as a global launch in the stainless division. In the same list, statistical control of hot rolling appears as a pilot deployed in Google Cloud. Belonging to the same analytics programme does not establish that the systems use the same inputs or model. The report also gives no count of active lines, share of tonnage covered or comparison with existing controls. Those questions require records from each installation. [A7]

A useful comparison would start with the inspection already in place. The new system would need to contribute a verifiable decision on comparable material. If it improves position logging and helps staff find marks without increasing predictive capability, that outcome can also have value. It can be measured through shorter review time while checking that precision is maintained. This helps establish what merits expansion and what depends on better instrumentation or procedures.

## Industrial vision has a history

A 2015 University of Málaga thesis by Juan Miguel Cañero Nieto studied the detection of residual oxide on stainless steel surfaces using computer vision. It documented systems on the AP2 and P4 lines at Acerinox Europa and AP1 at Columbus Stainless. The work describes how to acquire images of a moving strip and process them to identify stains. Different finishes and industrial conditions were part of the design problem. [Cañero Nieto, doctoral thesis][A5]

This evidence helps explain why a camera alone does not settle the control problem. Lighting, geometry and finish influence the available image. A change in reflectance can alter the surface's appearance even when its material condition has not changed. If the setup or strip speed changes, the team should check again which marks are detected and which require human review. The thesis concerns a specific type of defect. It does not establish that its systems are the station ISR described for the Bernabéu.

The history also helps select a baseline. Before attributing an improvement to a recent model, the team needs to describe how material was inspected and what changes the process underwent. A better-positioned camera can provide clearer images. A different sampling procedure can reveal more defects without any increase in their actual frequency. Recording those changes helps separate the effects of image capture, classification criteria and subsequent action.

## What the cold-rolling study shows

A study by Contreras-Fortes and colleagues, with authors from Acerinox Europa and the University of Cádiz, compared neural networks with multiple linear regression to model mechanical properties of stainless steel. The researchers selected 17 grades from the austenitic, ferritic and duplex families. They rolled samples at laboratory scale with different thickness reductions and measured properties through tests. The models related composition and reduction to tensile strength, yield strength, elongation and hardness. [Contreras-Fortes et al., Materials][A8]

The study's databases contained 130 austenitic, 64 ferritic and 32 duplex samples. It used 70% of the data for training, 15% for internal validation and 15% for testing. The results table summarises 20 random repetitions. These are denominators for the modelling experiment, which includes different thickness reductions. They do not represent 226 coils inspected on a line or 226 defects identified. The study also does not measure how much earlier a surface alert enables intervention.

{{ include_html("snippets/analisis-de-empresas/acerinox/muestras.html", anim_shell="on") }}

The result offers an instructive comparison. For duplex steel, regression achieved a mean squared error of 6,543.80 for yield strength and 295.96 for hardness. Both values were lower than those of the four network configurations in the table. For tensile strength, a network achieved a lower error than regression. Units and scales vary across properties, so comparing 6,543.80 directly with 295.96 cannot establish which property is better predicted. The valid comparison holds the property and steel family fixed. [A8, table 3]

The duplex sample is smaller than the other two. The authors point to this difference and the microstructure as possible explanations for the results. The study supports discussion of a simple baseline and error by property. Random testing on these data alone does not establish performance on a new production batch. Studying surface defects would require defect labels, traceability by section and line observations that this experiment does not provide.

## From an alert to rework

In a plant, the relevant outcome may be the amount of material that reaches the intended grade and finish. A correct alert can help if it allows a cause to be corrected or a section to be separated before the rest is processed. It may also simply confirm something the team had already detected. If it changes no decision, its usefulness may lie in other effects, such as time spent documenting or locating the defect.

To distinguish these cases, I would record the time and position of each alert, the independent check and the action taken. The unit of tracking would be a strip section linked to its coil and order. This avoids counting several images of one mark as several defects. I would also record a random sample of sections without alerts. Without that sample, the team would know which alerts were confirmed and leave missed defects unmeasured.

The comparison would retain current safety and acceptance rules. In a first phase, the new system could generate signals in parallel without changing production decisions. A quality team would review a sample of alerted and non-alerted sections without knowing which method flagged them. Both methods would then be compared on the same sections. If the candidate outperforms the baseline under representative conditions, an authorised operational trial could measure which decisions and costs actually change.

To identify a contribution from predictive quality within Beyond Excellence, I would follow batches of the same grade and thickness. Plant records would show when the process changed and how many tonnes needed another pass. Comparing those savings with the programme total would only make sense after deducting stoppages caused by false warnings.

{{ include_html("snippets/analisis-de-empresas/acerinox/contraste.html", anim_shell="on") }}

Imagine two coils with the same mark. On the first, the team adjusts the process in time to keep the specified finish. On the second, the customer accepts another finish at a lower price. Comparing those choices requires sales staff to link the order and final invoice to the flagged length of strip. If the discount is smaller than the reprocessing cost, accepting a different finish could preserve more margin even as the first-quality rate deteriorates.

## A test that could disprove the improvement

Suppose, purely as an example, a run of 100 coils of the same grade and finish. The team records 10,000 metres of strip and defines in advance what counts as a confirmed defect. The usual control and the candidate analyse the same sections. Adjacent alerts belonging to the same mark are grouped, and a sample of sections without alerts is reviewed. These are design assumptions with no connection to the stadium's 6,000 sheets.

Imagine the review confirms 40 defects in the evaluated set. The usual method detects 30 and generates 12 alerts without a defect. The candidate detects 34 and generates 25 alerts without a defect. In this set, sensitivity rises from 75% to 85%. The share of confirmed alerts changes from 30 out of 42 to 34 out of 59. The second method finds four additional defects and requires more alerts to be reviewed. If the 40 defects come from a partial sample, these rates describe the sample and require weighting before extrapolation to the full run.

{{ include_html("snippets/analisis-de-empresas/acerinox/avisos.html", anim_shell="on") }}

Now suppose the four additional findings were made after the relevant section had finished passing. The system would have improved detection in the evaluated set, while the effect on rework would remain unproven. To test that effect, I would measure affected metres from the first actionable signal until correction, tonnes reprocessed and tonnes reclassified. I would compare equivalent runs and examine speed, finish and adjustment changes separately. If rework does not fall, the hypothesis of savings through earlier intervention would remain unsupported in that trial.

The number of real opportunities to intervene matters too. A test with very few defects can produce large differences by chance. Reporting counts and uncertainty, extending the period when necessary and checking the result on later batches would help establish its reliability. An improvement observed on one finish does not automatically justify extending it to another line. Expansion depends on the cost of error and the production range covered by evidence.

## Putting a price on the decision

Continue the hypothetical example. If each additional alert takes three minutes to review, the 17 additional alerts consume 51 minutes of work. The calculation uses 59 alerts against 42. At an assumed cost of €30 per hour, additional review costs €25.50. Any stops, station maintenance and software costs would also need to be included. If part of the review is automated or takes place during an existing task, the incremental cost could be lower.

Suppose a confirmed intervention avoids reprocessing 0.5 tonnes and incremental reprocessing costs €120 per tonne. The hypothetical gross saving would be €60. Subtracting €25.50 for review leaves €34.50 before other costs. If the material would have been recovered anyway, the €60 would provide no incremental benefit. If the alert causes a stop or a classification error, the balance could turn negative. These amounts illustrate the calculation and are not estimates for Acerinox.

{{ include_html("snippets/analisis-de-empresas/acerinox/coste.html", anim_shell="on") }}

For a real investment I would separate the variable cost of each decision from the fixed cost of operating the system. The former includes review, downtime, lost material and reprocessing. The latter includes integration, calibration, maintenance and support. The value of selling a product in another grade depends on the price difference and whether there is demand for that material. The full selling price should not be counted as a saving when the steel can still be sold. The useful economic comparison is per tonne delivered under comparable production conditions.

## What the group accounts show

In 2025 Acerinox reported a €42 million contribution from Beyond Excellence during the year. The programme's accumulated contribution reached €83 million against a target of €100 million in recurring EBITDA improvement over 2024–2026. In the annual breakdown, the Customer pillar totals €17 million. The company mentions improvements in predictive quality through data analytics and the installation of stirring systems in continuous casting among its initiatives. Stirring changes the steel's internal structure through a physical mechanism distinct from detecting a mark. [Acerinox, 2025 management report][A9]

{{ include_html("snippets/analisis-de-empresas/acerinox/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/acerinox/programa.html", anim_shell="on") }}

The €17 million belongs to the whole pillar. The report provides no separate cost or benefit figure for predictive quality. Nor can that amount be divided by the stadium's 6,000 sheets to calculate a saving per sheet. The periods, products and scopes differ. The programme's €42 million is neither sales of an AI solution nor a measure of the inspection station's return.

For the nine months to September 2026, Acerinox reported consolidated EBITDA of €470 million, 46% above the €321 million in the same period of 2025. Of the total, €411 million came from stainless steel and €59 million from alloys. The company estimated the direct impact of the Middle East conflict at €24 million through higher energy and transport costs. These figures cover the group and its divisions over nine months. The communication does not break down the EBITDA change by defects avoided. [Acerinox, 9M26 results filed with the CNMV][A10]

Results also depend on prices, demand, product mix, utilisation and costs. A local improvement can be obscured by larger market movements. Conversely, EBITDA can rise alongside a quality initiative without the initiative explaining the increase. Connecting a plant decision to the financial result requires recovered volumes, incremental costs and a comparable baseline. Consolidated accounts provide context for the business funding the investment.

## A detected defect is not a recovered tonne

An inspection station can detect a mark before steel leaves the mill, but the economic decision begins afterwards. Acerinox produces stainless steel and high-performance alloys across multiple plants and process stages, from melting through rolling and finishing. Its reports explain those stages and the use of scrap as a major input [official annual-report portal](https://www.acerinox.com/en/shareholders-and-investors/economic-and-financial-information/annual-information/). For surface inspection, the useful denominator is a compliant tonne delivered, with comparable finish, thickness and product family.

The group reported 1,783,496 metric tonnes of stainless-steel production and 82,835 tonnes of high-performance alloys for 2025 [Acerinox consolidated figures](https://www.acerinox.com/en/acerinox/our-company/acerinox-in-figures/). That scale cannot attribute detections or savings to a particular camera. Adjusted EBITDA for the first quarter of 2026 reached €119 million [first-quarter 2026 results](https://www.acerinox.com/en/press-room/news-and-press-releases/acerinox-reports-an-adjusted-ebitda-for-q1-of-119-million-euros/). First-half production reached 1.03 million tonnes and net profit was 77 million euros [half-year results](https://www.acerinox.com/en/press-room/news-and-press-releases/acerinox-earns-77-million-in-the-first-half-overcoming-the-18-million-losses-in-the-same-period-of-2025/). These periods show how a line can vary with recovery, product mix and demand, factors that also change the number of defects observed.

Roldán consolidated two rolling trains into one reheating furnace and attributes lower energy use and emissions to that investment [Roldán plant profile](https://www.acerinox.com/en/acerinox/global-presence/roldan/). This is an example of a process mechanism and a result different from computer vision. Alternatives to a new classifier include adjusting the line, improving finishing parameters or increasing human sampling. A comparison should record confirmed defects, false positives, missed defects, line speed and tonnes set aside, alongside review and rework cost.

Acerinox Europa operates an integrated plant with melting-shop capacity of one million metric tonnes and supplies flat products to Europe and material to the group’s long-product plants [official annual-report archive](https://www.acerinox.com/en/acerinox/global-presence/acerinox-europa/). Acerinox has set a 2030 reduction target of 44.76% for Scope 1 and 2 emissions against 2021 and 15% for Scope 3 [Group climate policy and targets](https://www.acerinox.com/en/sustainability/environment/climate-change-and-energy/). The company says those targets follow SBTi principles and that each business unit has specific targets reflecting its operating characteristics [climate targets by business unit](https://www.acerinox.com/en/sustainability/environment/climate-change-and-energy/). These figures contextualise plant operations and material conditions, but they do not measure defects prevented.

Expansion of computer vision should depend on cost per compliant tonne and critical defects missed. If the system cuts rework while maintaining escape rates, rollout has support. If a line already produces few defects and extra review costs more than the recovered material, limiting inspection to higher-risk finishes may be rational. The public evidence reviewed does not isolate a return attributable to the quality model.

The observation window should cover shifts, coil changes and start-ups because surface and lighting conditions change with production pace. Each alert needs to link to a batch and final disposition, such as release, rework or scrap. Otherwise, the system may look accurate by counting marks that do not change commercial quality. False-negative review also requires reinspecting samples with no alert. Keeping the current method on a comparable line would provide a stronger reference than comparing with a month with a different product mix.

A paid deployment should also account for cameras, lighting, calibration and retraining after line changes. If those costs fall on a quality team while lower scrap benefits a separate plant account, the internal decision may be distorted. Report the cost and benefit in the same operating boundary and keep a sample of manual inspections to detect drift. That makes a negative result useful because it can show that a model belongs only on certain product families.

## The decision before expansion

The available evidence supports the statement that Acerinox used visual inspection on a demanding order and reported a predictive-quality launch in its stainless division. It also shows experimental research on mechanical properties with a different objective. Each source answers a different question. None publishes a rate of defects avoided attributable to the Bernabéu station or an isolated financial return for the quality model.

The next reasonable decision would be to select a line and finish family where the current control has a measurable cost. I would define a confirmed defect, a timely alert and the action the team can take. I would compare both methods in parallel, include material without alerts and document the conditions in which the candidate fails. Only then would I evaluate the change in rework and cost per tonne delivered. If the result does not cover review and maintenance, the test will have identified where the current control should remain and what evidence is missing before reconsideration.

{{ include_html("snippets/analisis-de-empresas/acerinox/inspeccion-y-calidad-predictiva.html", anim_shell="on") }}

## Also in the collection

- [How to measure quality in a steelmaking process](07_arcelormittal.md)
- [From a support instrument to an on-site check](12_acs.md)
- [What an accuracy figure shows and what remains to be measured](22_puig.md)

[A1]: https://www.acerinox.com/export/sites/acerinox/es/accionistas-e-inversores/informacion-economica-financiera/informe-anual-integrado/.galleries/Informacion-Anual/Informe-Anual-Acerinox-2021-Castellano.pdf#page=136
[A2]: https://isr.es/es/oit-steel-linear-inspection-for-steel/
[A5]: https://riuma.uma.es/xmlui/bitstream/handle/10630/11318/TD_Canero_Nieto.pdf?sequence=1
[A6]: https://isr.es/es/soluciones/inspeccion-de-acero/
[A7]: https://www.acerinox.com/export/sites/acerinox/es/accionistas-e-inversores/informacion-economica-financiera/informe-anual-integrado/.galleries/Informacion-Anual/Informe-Anual-Integrado-Grupo-Consolidado-2023.pdf#page=65
[A8]: https://doi.org/10.3390/ma17010147
[A9]: https://www.acerinox.com/wp-content/uploads/Informe-de-Gestion-Consolidado-Grupo-Acerinox-2025.pdf#page=21
[A10]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7B8bab2459-e48e-4137-b2f7-cc7b9204c4b4%7D
