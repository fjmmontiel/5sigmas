---
title: 'ArcelorMittal: measuring steel in time for plant decisions'
description: Billet traceability and geometry in Gijón, and the economics of extending industrial optimisation.
date: 2026-12-03
date_modified: '2026-12-27'
lang: en
seo_title: "ArcelorMittal: measuring steel in time for plant decisions"
video_date: 2026-12-21
---

# ArcelorMittal: measuring steel in time for plant decisions

{{ include_html("snippets/analisis-de-empresas/arcelormittal/laboratorio.html", anim_shell="on") }}

**07 · IBEX 35 and artificial intelligence · Evidence cutoff 21 December 2026**

A billet leaves the casting process and is prepared for rolling. The team needs to know which piece it is and whether its cross-section has the expected geometry. If the measurement arrives late, a deviation may be discovered after time and resources have already been spent on the line. If the identity is wrong, even an accurate measurement can lead to a decision about the wrong block. The production lead needs to connect the reading to the piece before deciding how to proceed.

This is an illustrative situation. In Gijón, ArcelorMittal has described how ATRACKSYST feeds geometric measurements into process control and how a portable device recovers the identity of pieces in the storage yard. These are different functions. According to the company, the first has been in production for several months. The second achieved 96% correct identification in a sample of 144 billets during industrial validation. [A5][A5], [A6][A6]

**Our interpretation.** The economic opportunity lies in intervening on the right piece while there is still time to act. Public evidence lets us follow the data to rolling control and examine an identification validation. We still need to measure how many decisions changed, who made them and what cost was avoided. A faster reading can help the operator, while the return depends on the intervention actually made and the errors introduced by the new process.

The favourable thesis is that linking identity, geometry and decisions reduces reviews and rework without increasing incorrect matches. Another explanation is that much of the benefit comes from improving existing capture and traceability, with the additional contribution of the model still open. The comparison needs to preserve plant conditions and measure the complete journey. [A4][A4], [A5][A5], [A6][A6]

## The physical fingerprint predates the model

**Company statement.** The global R&D centre in Asturias opened in 2008. The Spanish 2017 report describes work on digitalisation through advanced sensors, predictive maintenance, quality and process optimisation. CDTI funding included loans and non-repayable grants, the latter partly from the European Regional Development Fund. The report establishes research capacity and a funding framework. Each project needs its own evidence of installation and use. [A1]

<figure>
  <img src="/assets/images/arcelormittal/gijon.jpg" width="1440" height="720" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Panoramic view of the Gijón blast furnaces in 2014">
  <figcaption><strong>Gijón works.</strong> The blast furnaces in this 2014 view belong to an earlier stage of production. Neither the portable device nor the 2026 electric furnace is pictured.<br><small><a href="https://commons.wikimedia.org/wiki/File:Altos_hornos_Gij%C3%B3n_panorama.jpg">Borvan53 · Wikimedia Commons</a> · 2014-12-18 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

The 2012 report describes Billetrack, developed at the Avilés R&D centre to improve tracking between the steel shop and the Gijón wire rod mill. Oxy-fuel cutting leaves a mark on the surface. The design photographed the mark, assigned an identifier and searched for a matching image when the billet reached the mill. The report described initial tests with conventional cameras and a work plan to install the solution at Acindar plants in Argentina. [A2]

**Our interpretation.** A physical mark can link two separate records. For the link to be useful, the image must be clear enough and the system must distinguish similar pieces. If the surface changes on the journey, the original identifier may still exist in the database even though the photograph can no longer recover it. The operational consequence is a piece whose history needs review before it continues.

The 2012 report gives no accuracy rate and does not confirm that the Argentine plan was implemented. The connection to ATRACKSYST is the physical identification problem. Continuity of code, models or infrastructure between the projects remains to be demonstrated. [A2][A2], [A4][A4]

Another 2012 study shows a different way of bringing data into a plant decision. Molleda and colleagues described a decision-support system for assessing strip welds, installed on two galvanising lines and one tin manufacturing line. It combined mechanical and electrical variables with historical data from comparable welds. Technicians retained the final decision. The published experimental results covered two years of use on one galvanising line. [A3]

This is a flat-products process with its own constraints and errors. It helps distinguish measurement from decision and shows a history of plant work predating the current models. Its results do not quantify billet identification in Gijón.

## What reaches rolling control

**Company statement.** The initial ATRACKSYST announcement, supported by Spain's industrial decarbonisation PERTE programme, described four work areas. Mobile identification was intended to overcome the limitations of fixed points with controlled lighting. Another area addressed material from other plants. Automatic measurement of rhombicity would replace a manual check, and end-to-end tracking sought to preserve traceability from origin. These were development objectives at the time. [A4]

In April 2026 the company described validation of geometric analysis for billets. Rhombicity characterises how far the cross-section departs from its intended square shape. The system also detects a barrel shape associated with ferrostatic pressure during solidification. The component was integrated into production and automatically linked measurements to unique identifiers in the traceability database. The data were incorporated into messages sent to process control at later stages, including rolling. [A5]

{{ include_html("snippets/analisis-de-empresas/arcelormittal/avisos.html", anim_shell="on") }}

During validation campaigns, the company said plant staff could identify deviations associated with unstable conditions and make corrective decisions. In June it reported several months of geometric measurement in production. Production, IT and R&D teams participated. The sources identify plant staff as users of the information. They do not specify which threshold triggers a stop or establish an automatic order to reject or release each piece. [A5][A5], [A6][A6]

**Our interpretation.** For the shift lead, the data may change what is checked and when. If several deviations appear under a particular process condition, the lead might request a check before more material advances. This is an illustrative intervention. The corporate note confirms corrective decisions during validation without publishing the complete sequence for each case or the number of tonnes affected.

A useful evaluation would retain the identifier, measurement, applicable limit, time the operator received the information and recorded action. It would also check what happened next. If the previous procedure would have detected the same material in time, the new reading may make work easier without necessarily avoiding a rejection. If it allows a condition to be corrected before more defective pieces are produced, the benefit could be greater. The two situations require different records.

## Recovering an identity in the yard

**Company statement.** The 9 June announcement describes a portable device validated at the Gijón facilities. It allows identity to be sought directly in the storage yard. In a random sample of 144 billets, the company reported 96% correct identification. The campaigns included descaling, surface oxidation, absent or defective marks, and cases where the information associated with the stamp was wrong. [A6]

{{ include_html("snippets/analisis-de-empresas/arcelormittal/huellas.html", anim_shell="on") }}

The percentage refers to the validation sample. The note does not publish the exact number of correct results, rounding rule, error matrix or results by surface condition. It also gives no daily volume processed with the device or coverage of the entire yard. Validation in real conditions supports feasibility. Estimating everyday reliability would require the distribution of pieces and the circumstances in which the system cannot find an identity.

In April ArcelorMittal described EfficientNet for predicting billet orientation before image processing. Segmentation filters irrelevant areas and the team expanded the training dataset with recent images from Gijón. These functions belong to the computer-vision work on traceability. The description does not identify EfficientNet as the method calculating geometry or establish that it alone accounts for the 96% validation result. [A5][A5], [A6][A6]

**Our interpretation.** An operational record should distinguish three outcomes. A correctly identified piece can proceed with its history. An unidentified piece may require manual review. An incorrect match can carry the wrong history into later stages. Consequences depend on the steel grade, subsequent checks and whether the error is found before rolling. The cost of each outcome can differ substantially.

The June note mentions reductions in incidents, rework and waste, as well as a positive assessment by users at the wire rod mill. It does not publish the survey size or a before-and-after comparison of tonnes lost. Nor does it distinguish how many failures in the sample were abstentions and how many were incorrect matches. A decision to expand the device would need those distinctions alongside the time spent on manual review.

{{ include_html("snippets/analisis-de-empresas/arcelormittal/palanquillas.html", anim_shell="on") }}

## The furnace changes the comparison

**Documented fact.** In results published on 5 November, the Europe segment reported EBITDA of $548 million in the third quarter of 2026, compared with $697 million in the second and $513 million in the third quarter of 2025. Long-product shipments were 1.716 million tonnes, compared with 2.002 million in the previous quarter. The company attributed the quarterly EBITDA decline mainly to lower long-product shipments and a temporary mismatch between input costs and selling prices. [A9]

The segment covers European flat and long operations. Its EBITDA does not measure Gijón's result or ATRACKSYST savings. Group EBITDA of $2,023 million in the third quarter has a different perimeter. Changes in prices, volumes and energy can dominate the result even when a local process improves.

{{ include_html("snippets/analisis-de-empresas/arcelormittal/horno.html", anim_shell="on") }}

The November information expected commissioning of the Gijón electric arc furnace in the fourth quarter, followed by ramp-up. On 10 December the company announced that it had produced the first heat. On 18 December it said the first heat occurred on the 9th and that the wire rod mill first rolled steel from the new route on the 11th. Shipments began on the 16th. The first three heats yielded 307 tonnes of wire rod in 123 coils destined for six Spanish customers. [A10][A10], [A11][A11]

The announced capacity is 1.1 million tonnes per year to supply the rail and wire rod mills. The first deliveries establish a reported commercial start, with quality checks passed according to the company. Production ramp-up and product qualification were to continue over the following months. Nameplate capacity does not represent December output or stable utilisation. [A10][A10], [A11][A11]

The 2024 financial report put the furnace investment at €213 million and expected the first heat in the first quarter of 2026. The actual date reported in December shows why an investment forecast and an operating milestone need separate tracking. The €213 million relates to the physical industrial project. It is not an AI budget or the cost of ATRACKSYST. [A12]

{{ include_html("snippets/analisis-de-empresas/arcelormittal/capital-publicado.html", anim_shell="on") }}

**Our interpretation.** The new route may change material mix, energy use and operating conditions. Measuring the effect of traceability requires separating ramp-up from stable operations and comparing pieces under equivalent conditions. The announced emissions reductions depend on the route and its planned development. The company indicates a reduction of more than 80% for products versus the previous process after ramp-up and more than 35% for the overall Asturias footprint. Renewable electricity availability conditions the operation described. These figures do not measure the algorithm's environmental impact. [A10][A10], [A11][A11]

## Scheduling a steel shop means choosing between plans

**Company statement.** ESMERALDA addresses another decision. Planners need to sequence steel shop production around equipment, materials, dates and casting constraints. The solution combines simulation and evolutionary search to generate options that weight cost, service and product mix differently. The planner selects the alternative best suited to plant priorities. [A8]

The corporate case of 26 November places the pilot at Fos-sur-Mer, deployments in Asturias and Poland, and final testing at Pecém. The source does not identify the specific Asturias steel shop. The company reports benefits of millions across deployments, fewer unallocated slabs and fewer delays. It does not publish currency, period, comparison base, complete cost or allocation by plant. It also mentions an international patent application. A published application requires checking the register before stating the scope of any grant. [A8]

**Our interpretation.** Choosing a plan creates a practical tension. Grouping compatible materials may reduce changes in operation, while serving an urgent order may require altering the sequence. The best option depends on constraints the plant can satisfy and the priority the lead assigns. If equipment availability changes, the plan may no longer be feasible and may need to be evaluated again.

A planning proposal needs to be evaluated alongside execution. A proposed plan can look better because it assumes availability that does not materialise. It can also yield a favourable result because the planner introduces a correction. Distinguishing the effects requires preserving the options offered, the human choice, current constraints and the sequence actually executed.

The earlier work on optimisation inspired by ant colonies points to more than two decades of research. The case describes a move towards in-house methods reflecting each plant's rules and equipment. Continuity of knowledge may be valuable when adapting the system to another environment. The reported millions lack a definition sufficient to calculate investment return or compare them with Europe segment EBITDA. [A8]

## What external infrastructure adds

**Announced objective.** On 22 June ArcelorMittal announced a collaboration with AWS to bring cloud, AI and near-plant processing capabilities to parts of its operational and information systems. Intended uses include predictive maintenance, vision for quality, process optimisation and digital twins. AWS would participate in staff training. Amazon also signed a multi-year framework agreement to source structural steel in Europe and the UK. [A7]

The announcement presents a technological and commercial agenda. It does not identify how many plants have active services, which workloads have migrated or how much they cost to operate. Nor does it link AWS to the ATRACKSYST results published in April and June. The steel supply agreement with Amazon has its own commercial purpose. Selling steel to a customer and deploying technology in a steel shop need separate accounts.

**Our interpretation.** A common platform may help teams share tools and procedures. Each plant retains differences in sensors, timing, materials and rules. Moving a model to another facility requires checking that its data represent the local process and that a recommendation arrives on time. If connectivity fails, the team needs to know what information remains available and how to continue with a valid procedure.

The cost of extending the technology includes integration with plant systems, capture equipment, calibration and maintenance. It may also include computing, training and human review. Choosing between local execution and external services requires comparing latency, operational continuity and total cost at the expected volume. The sources reviewed do not publish the agreement's economic terms. [A7]

## How to test value on the shift

**Proposed test.** I would select a set of eligible billets before rolling. I would compare the previous procedure, improved fixed capture and portable reidentification under comparable conditions. I would record steel grade, surface condition, origin, shift and time of reading. If methods could not be assigned randomly, I would document how pieces were selected and limit causal conclusions.

The primary unit would be each eligible piece, including those that could not be identified. The record would distinguish correct identification, incorrect matching and abstention. An independent identity check would allow the outputs to be evaluated. For each error I would record whether it was detected before rolling, review time and tonnes affected. A high accuracy rate can conceal a small number of costly matches.

For geometry, I would follow deviations from measurement through the lead's decision to the material outcome. I would compare detection time and tonnes reworked or discarded per eligible tonne. I would separate human interventions, alerts and confirmed automatic actions. If the measurement detects a deviation but arrives after the decision has been made, its operational value will be different.

**Hypothetical example.** For 1,000 comparable pieces, suppose the fixed method requires 60 manual reviews and produces two incorrect matches. The portable method requires 30 reviews and produces three incorrect matches. If each review costs €20 and each incorrect match costs €500, the observed cost would be €2,200 for fixed capture and €2,100 for portable capture. The €100 gross saving would disappear if the portable equipment added €150 in operating costs over the same period. These figures are invented to illustrate the calculation and do not come from ArcelorMittal.

{{ include_html("snippets/analisis-de-empresas/arcelormittal/coste.html", anim_shell="on") }}

The example assumes that error costs are complete and pieces comparable. In a real plant, an incorrect match may be detected before affecting the product or may lead to extensive rework. I would therefore estimate costs by incident type and test sensitivity to rare events. I would include purchase and integration over an explicit useful life, alongside support and calibration. The result would be complete cost per correctly identified piece and per tonne recovered, with their respective denominators.

For ESMERALDA I would run a separate test. I would compare periods with similar demand and capacity, recording proposed and executed plans. I would measure delivery performance per order, unallocated tonnes and actual cost per tonne produced. I would add integration and operating costs. If improvement disappeared after adjusting for product mix or required more planning work, the hypothesis of incremental value would lose support.

## The last check before rolling a billet

In its [ATRACKSYST update](https://spain.arcelormittal.com/noticias/avances-proyecto-atracksyst/), ArcelorMittal describes how billet geometry measurements are linked to unique identifiers and reach process control before rolling. The announcement places the reading within industrial traceability, but does not publish how many deviations changed production plans or how much rework was avoided. The next useful record would connect measurement, decision and outcome for each billet.

{{ include_html("snippets/analisis-de-empresas/arcelormittal/umbral-operativo.html", anim_shell="on") }}

On the shift, the identifier can link the rhombicity reading to the correct billet and to the casting conditions that preceded it. A deviation may prompt a repeat measurement, a review of a process condition or a change to the handling of downstream material. Each step needs a timestamp and an owner. Without that sequence, a signal available before rolling can be confused with a correction already planned or a check that changed no output.

The economic comparison does not start with the average rhombicity value. It needs to count eligible billets, confirmed deviations, changed decisions and tonnes that eventually required rework or were discarded. If savings are attributed to recovered material, the reference must be the actual cost of reworking or replacing those tonnes, less the additional cost of inspection, intervention and delay. Overall steelworks productivity cannot by itself prove the system’s contribution, because order mix, casting stability and furnace load also change.

The figure is a hypothetical calculation for every thousand billets. Across all three states it holds intervention cost at 300 euros and varies the rework cost that the shift estimates could be avoided after an early correction. The balance reveals an economic threshold, but does not predict performance at Gijón or another plant. Real costs and rates would need to come from work orders, quality reports and weights reconciled against each billet identifier.

An evaluation should include false positives and deviations the system missed. A false alert can trigger duplicate measurements or disrupt production sequencing. A missed deviation can let material advance with a condition that later requires sorting or rework. The denominator must include all eligible billets, not only those that generated alerts. A primary metric could be tonnes of rework per thousand billets, compared across equivalent shifts or lines with and without the new signal.

The thesis would strengthen if intervention repeatedly reduced rework per thousand pieces without increasing total cost or shifting it downstream. It would weaken if alerted pieces would have been corrected by ordinary inspection anyway, or if improvement depended on an exceptional campaign. The identifier makes that chain traceable. The company announcement does not yet provide the series needed to calculate it.

## From a cut mark to a rejected coil

ATRACKSYST identifies pieces through marks left by oxygen cutting, but the next industrial value step is connecting identity, condition and production decisions. ArcelorMittal describes a collaboration with AWS to bring sensors, computer vision and machine learning to the point of production across operations in 14 countries. The [AWS industrial automation announcement](https://corporate.arcelormittal.com/media/news/regulatory-news/arcelormittal-announces-strategic-collaboration-with-aws-to-drive-industrial-automation-and-lower-carbon-construction-globally) presents a portfolio of capabilities, not a result already achieved at every plant. That distinction matters when comparing it with the Gijón traceability system.

There is evidence for two related mechanisms. ArcelorMittal says its global R&D team includes around 100 AI specialists and that its Sentinel platform predicts machinery failures with a stated 100% accuracy. The [innovation and AI cases page](https://corporate.arcelormittal.com/innovation) also describes algorithms used to optimise production lines. These are corporate claims about specific capabilities, but the page does not publish Sentinel’s evaluation population, period or false-alarm rate. That gap prevents translating the promotional figure into verified plant availability or savings.

At Resende, Standard Coil provides a more concrete measurement. After inspecting more than 43,000 coils, the company attributes 89% accuracy, a 99.70% quality index, 30% less rework and 70% fewer stock breaks to the system. The [AI coil inspection case](https://brasil.arcelormittal.com/sala-imprensa/noticias/brasil/arcelormittal-usa-inteligencia-artificial-para-aprimorar-inspecao-de-qualidade-de-bobinas-de-aco-na-unidade-de-resende-rj) is an operational reference, although it concerns another site and product. For Gijón, the decisive test would link each identification to a correction, rework event or released piece and compare it with the earlier control process. More sensors or more models do not by themselves guarantee fewer defects, and Resende’s figures should not be transferred as if they were ATRACKSYST results.

## What observation would change the conclusion

**Our scenario — transferable improvement.** Over the next twelve months, another line might reproduce a reduction in reviews and rework after adapting capture and local rules. Supporting that interpretation would require results by shift, error conditions and complete cost. An isolated improvement in the Gijón pilot would provide local evidence, while transfer would need its own comparison.

**Our scenario — value concentrated in instrumentation.** Improved fixed capture could deliver similar results at lower cost. That observation would weaken the economic case for expanding portable identification, while integrated geometry could remain useful. Difficult pieces might also concentrate incorrect matches and require human review. The distribution of errors would help determine where to use each method.

**Our scenario — planning with a verifiable effect.** ESMERALDA would gain economic support if the chosen plans reduced costs or delays under comparable conditions after accounting for adaptation work. The explanation would weaken if benefits mainly reflected changes in demand or capacity. European financial results would provide context and require a perimeter analysis before being linked to the system.

**Conclusion · our interpretation.** ArcelorMittal has a concrete chain of evidence in Gijón. Geometry reaches process control and the portable device has passed validation on an identified sample. Steel shop planning provides another application with its own decisions and costs. The next valuable test would connect measurement, intervention and outcome by piece and by tonne. Only then could the additional value of software be estimated alongside capture, infrastructure and plant work.

## Also in the collection

- [Acerinox and quality decisions on the plant floor](30_acerinox.md)
- [Sacyr and operational monitoring](32_sacyr.md)
- [Inditex and business coordination](01_inditex.md)

## Sources

- [A1] ArcelorMittal Spain, 2017 sustainability report, p. 107.
- [A2] ArcelorMittal Spain, 2012 corporate responsibility report, Billetrack.
- [A3] Molleda et al., Computers in Industry, 2012, weld assessment system.
- [A4] ArcelorMittal Spain, initial ATRACKSYST announcement.
- [A5] ArcelorMittal Spain, ATRACKSYST progress, 22 April 2026.
- [A6] ArcelorMittal Spain, industrial validation, 9 June 2026.
- [A7] ArcelorMittal, AWS announcement filed with the SEC, 22 June 2026.
- [A8] ArcelorMittal, ESMERALDA case study, 26 November 2026.
- [A9] ArcelorMittal, 3Q26 results, 5 November 2026, pp. 4 and 7.
- [A10] ArcelorMittal, first heat at the Gijón furnace, 10 December 2026.
- [A11] ArcelorMittal Spain, first deliveries, 18 December 2026.
- [A12] ArcelorMittal, 2024 20-F financial report, Gijón furnace project.

[A1]: https://spain.arcelormittal.com/wp-content/uploads/publicaciones-informes-sostenibilidad-2017.pdf#page=115
[A2]: https://spain.arcelormittal.com/wp-content/uploads/publicaciones-informes-memoria-rc-espana-2012.pdf#page=13
[A3]: https://doi.org/10.1016/j.compind.2012.01.003
[A4]: https://spain.arcelormittal.com/noticias/global-rd-spain-sistema-trazabilidad-producto/
[A5]: https://spain.arcelormittal.com/noticias/avances-proyecto-atracksyst/
[A6]: https://spain.arcelormittal.com/noticias/atracksyst-consolidacion-trazabilidad-control-calidad/
[A7]: https://www.sec.gov/Archives/edgar/data/1243429/000124342926000052/exhibit99162226.htm
[A8]: https://corporate.arcelormittal.com/media/case-studies/from-ants-to-ai-20-years-of-optimisation-excellence-at-arcelormittal
[A9]: https://cdn.arcelormittal.com/media/c4hccsdt/3q26-earnings-release-final.pdf#page=7
[A10]: https://corporate.arcelormittal.com/media/news/non-regulatory-news/arcelormittal-commissions-new-electric-arc-furnace-in-gijon
[A11]: https://spain.arcelormittal.com/comunicados/inicio-entregas-primer-acero-con-bajas-emisiones-nuevo-horno-arco-electrico-gijon/
[A12]: https://corporate.arcelormittal.com/media/psvef14v/mt-31-12-2024-20-f-document.pdf#page=13
