---
title: "Indra. How does a vehicle get from the road to the bill?"
description: "Tolling on I-485 follows a passage from detection to charge and shows which part of the outcome can be attributed to Indra."
date: 2026-12-03
date_modified: '2026-12-27'
lang: en
seo_title: "Indra. How does a vehicle get from the road to the bill?"
video_date: 2026-12-21
video_takeaways:
  - "The system must match sensor readings to the same vehicle."
  - "The initial rate depended on the route and time."
  - "Trip volume alone cannot tell us how many charges were correct."
---

# Indra. How does a vehicle get from the road to the bill?

{{ include_html("snippets/analisis-de-empresas/indra/laboratorio.html", anim_shell="on") }}

**20 · IBEX 35 and artificial intelligence · Evidence cutoff: 21 December 2026**

A driver enters a barrier-free toll lane on I-485 in North Carolina. She sees the posted price and continues. Her car passes through the detection zone. Days later she checks the charge and finds that the extended-vehicle rate was applied. If she believes it is wrong, she can dispute the transaction with NC Quick Pass. Resolving it requires linking the passage, vehicle class, applicable rate and issued charge.

The error in this example is hypothetical. In 2024 the North Carolina Turnpike Authority, NCTA, described an Indra design using 3D LiDAR detection to classify vehicles and correlate the passage with images and payment-device reads. Indra announced that the system entered operation in February 2026. The authority manages accounts, billing and customer service, according to its [FY2026 budget](https://www.ncdot.gov/divisions/turnpike/investor/Documents/fy-2026-budget-report.pdf#page=6). The roadway record is one part of a transaction that finishes in the operator's system. [I1][I1], [I2][I2], [I3][I3]

**Our interpretation.** The value of assisted classification depends on whether the final charge is correct and how much work is required to resolve difficult cases. A sensor can produce more records without reducing disputes. Additional review can prevent errors at the cost of delaying billing. Public sources establish the corridor's opening and describe the technology, while leaving class-level accuracy and review cost unmeasured.

The favorable hypothesis is that assisted classification reduces errors and total work per correct charge compared with the usual process, while maintaining collection of valid passages. The test must include missed passages, duplicates, disputes and reversals. Trip volume alone cannot establish that effect.

## The physical passage and the commercial record

I-485 Express Lanes adds one toll lane in each direction along approximately 17 miles between I-77 and U.S. 74. The NC Quick Pass page divides the corridor into ten toll segments and says a charge applies on entering each segment. One trip can generate several charges. The unit to verify depends on the question. A trip matters for mobility analysis; each segment transaction matters for billing accuracy. [I3]

In NCTA's design, sensors sit above the roadway and LiDAR measures the vehicle's shape. The information is used to classify it and correlate other transaction elements, such as images or tag reads. An interface transmits transactions from the roadway to the back office. The design anticipates near-real-time transmission. The source describes the architecture before opening. [I1]

{{ include_html("snippets/analisis-de-empresas/indra/tramos.html", anim_shell="on") }}

The vehicle reading alone does not determine the amount. Under the published I-485 rules, two-axle vehicles shorter than 22 feet and motorcycles pay the posted rate with an NC Quick Pass account. Extended vehicles and certain trailers have another rate. Without an account, a higher invoice rate applies. Specific exemptions also exist. The system needs to apply the rule for the relevant segment and time of passage. [I3]

At opening, NCDOT explained that the initial price would be set by vehicle length, time of day and day of week. The NC Quick Pass FAQ retains that description and places traffic-dependent dynamic pricing in the future. In June the authority adjusted some rates in five segments at certain times. A change to the rate table can respond to demand without establishing that a dynamic-pricing algorithm is active. [I3][I3], [I4][I4]

## From detection to charge

Following a transaction requires separating five decisions. First, the system identifies that a vehicle passed through the segment. Then it estimates the class. It links the passage evidence to an account or a future invoice. The system applies the rate and generates a record for collection. Finally, the operator handles discrepancies and corrects the charge when appropriate.

These functions can have different rules, systems and owners. Classification can be correct while the account link is wrong. The correct account can also be identified while an incorrect class rate is applied. A measure of tag reading or classification alone would omit other errors affecting the driver.

NCTA attributes LiDAR and correlation of transaction elements to Indra's design. The authority retains accounts, billing and support. February's preparation material mentions interface testing, training and support resources, including image review. NCDOT announced that transactions would be manually reviewed during the first weeks and that this would temporarily delay their appearance in accounts. [I1][I1], [I3][I3], [I5][I5]

That announcement establishes an initial control. The source does not state the share reviewed afterward, what triggers review or which specific AI function is active in each case. Nor does it publish a comparison between automatic and assisted classification. Assessing the system in normal operation would require recording the state of each transaction and its human intervention.

{{ include_html("snippets/analisis-de-empresas/indra/registro-peaje.html", anim_shell="on") }}

## What happens when a charge is disputed

Return to the vehicle in the example. The authority would need to check whether the passage belongs to the vehicle, whether the applied class matches the rules and whether the price matches the segment and time. If the evidence supports the dispute, the process should correct the amount and record the result. If it rejects the dispute, it should explain the decision using available evidence. The public FAQ allows transactions to be disputed but does not detail the entire internal review process. [I3][I3], [I4][I4]

A dispute is a case distinct from a charge. One person can dispute multiple charges and a charge can require several contacts. To measure workload I would record cases per thousand charges and minutes per case, as well as corrected charges per thousand charges. A low dispute rate can coexist with errors drivers never notice or choose not to challenge. An independent sample is needed to estimate overall quality.

{{ include_html("snippets/analisis-de-empresas/indra/avisos.html", anim_shell="on") }}

The authority reported more than 750,000 cumulative trips from opening through June 2026. This establishes corridor use. A trip can include several segments and is not equivalent to a correct charge. It also does not identify unique users, resolved cases or net collections. The publication provides no denominator for calculating accuracy or cost per transaction. [I4]

The delay announced during initial review gives another reason to observe the full process. A roadway record can reach the back office quickly and take longer to appear in the account. For the driver, it matters when a reliable charge can be consulted. For the operator, it matters how much work each exception consumes. Measuring detection time alone could miss both costs.

## When to phase out manual toll checks

NCDOT said it would manually review I-485 roadway transactions during the first few weeks to ensure accuracy, delaying their appearance in accounts by several days. The notice confirms an initial control, but does not say how many transactions were reviewed or what errors were found. [The opening announcement describes the temporary manual review](https://www.ncdot.gov/news/press-releases/Pages/2026/2026-02-03-I-485-express-lanes-turnpike-authority-opening.aspx).

{{ include_html("snippets/analisis-de-empresas/indra/umbral-operativo.html", anim_shell="on") }}

Manual review can contain errors during launch, but it can also hide whether the automated flow is ready to operate without that support. NCDOT owns the accounts, charges and driver service. Indra provides the roadway detection and correlation architecture described for the system. Keeping those roles separate avoids turning an operator decision into an accuracy metric for the technology supplier.

The chart sets out a hypothetical control across one hundred transactions in three classes. It counts charges with the correct final vehicle class before and after reviewing uncertain cases. For a clear passage, the assumed result does not change: 99 correct charges. Near the 22-foot threshold, the example moves from 91 to 96. With a partly readable payment tag, it moves from 82 to 94. These values do not describe I-485 or Indra performance. They represent a question the authority could answer from its own records.

A real audit should separate detection errors from billing errors. A plate can be read correctly and linked to the wrong account. The correct account can also receive the wrong vehicle-class rate. Each case needs its available images and reads, proposed class, applied toll, human intervention, final charge and any dispute outcome. The denominator must include every eligible transaction, not just those someone chose to review.

Costs include review minutes, invoice delays, disputes and refunds. Extensive review can raise accuracy while making customers wait longer to see a charge. The test should compare the initial manual stage with an audited sample after it is removed, stratified by class, read quality and segment. If errors cluster in one condition, a targeted control may cost less than reviewing everything. If correct charges fall after review is withdrawn, there is not yet enough evidence to expand automation without that safeguard.

## Two corridors, two sets of responsibilities

Indra describes a different offering for I-66 Outside the Beltway in Virginia. Its 2019 announcement presented Mova Collect for dynamic tolling, with deep-learning capabilities and automatic occupancy detection. The price of paid lanes relates to traffic density. The concession contract assigns operation, review and collection obligations to the developer. The division of tasks between the developer and its suppliers depends on their contracts. [I6]

The IBTTA association recognized Indra's technology on that project in 2024. The award documents industry recognition. Measuring operational effectiveness would still require classification and review results by class, together with the cost of corrections. The cited documentation publishes no independent error or dispute-resolution rate. [I6][I6], [I11][I11]

In North Carolina, the initial I-485 rule uses length, time and day. In Virginia, Indra's offering includes dynamic pricing and occupancy detection. The difference changes which data must be verified and who bears the consequences of an error. An occupancy rule should not be carried over to I-485, where NCDOT says the general high-occupancy discount available on other regional lanes does not apply. [I3][I3], [I6][I6]

There are also complementary systems. Indra describes delivery of a vehicle-to-infrastructure communications subsystem, C-V2X, in December 2025. STV and NCTA reported a connected-tolling pilot in April 2026. Separately, NCTA identifies Valerann's Lanternn in an incident-detection pilot. These functions and deployment stages differ. The presence of several solutions in one corridor does not support attributing their results collectively to Indra. [I2][I2], [I7][I7]

## The business of integration and maintenance

Indra has worked in traffic and tolling for years. Its 2005 report records control and management projects in Santiago, Chile, and a tolling system on a section of the Circuito Exterior Mexiquense. The 2011 report describes barrier-free tolling on Texas concessions. The history shows a business integrating road and commercial systems. These precedents do not establish the use of machine learning in the historical projects. [I10]

<figure>
  <img src="/assets/images/indra/alcobendas.jpg" width="1280" height="573" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Indra headquarters in Alcobendas">
  <figcaption>Indra headquarters in Alcobendas. Its Mobility division integrates toll systems such as the one examined in North Carolina.<br><small><a href="https://commons.wikimedia.org/wiki/File:Indra_headquarters_%28Alcobendas%2C_Spain%29_01.jpg">Luis García (Zaqarbal) · Wikimedia Commons</a> · 2016-04-18 · <a href="https://creativecommons.org/licenses/by-sa/3.0/es/">CC BY-SA 3.0 ES</a> · Resized and recompressed</small></figcaption>
</figure>

For I-485, Indra announced its award alongside Parsons and a base maintenance period of five years with possible extensions. The contract covers implementation and technology operations. For the supplier, return depends on contract revenue, installation, maintenance, support and assumed responsibilities. For the operator, the outcome also depends on billing accuracy, availability, service and actual collection. These are different economic accounts.

The contract can generate revenue from installing equipment, integrating interfaces and providing later services. The public sources reviewed do not break down the price or margin of the I-485 classification function. Nor do they publish what the authority pays per dispute. A more efficient system can benefit the operator without transferring all the benefit to Indra's margin. Understanding the distribution requires payment terms, service levels and compliance costs. [I2]

Opening a corridor also differs from signing a contract. Installation, testing, acceptance and entry into operation fall between those events. NCTA's preparation information includes interface tests and staff training. A support team may remain necessary after opening. Evaluating the contract requires including these stages and the cost of maintaining equipment and software throughout its term. [I5]

## Orders, backlog and revenue

Indra reported €264m in Mobility revenue in the first nine months of 2026, compared with €258m in the same period of 2025. EBIT margin went from 3.7% to 2.2%. Reported EBIT was €9m and €6m respectively. Amounts are rounded. The margin reflects the segment's result, including businesses and projects other than the North Carolina tolling system. [I8]

Over the same period net order intake went from €292m to €942m. Closing backlog rose from €976m to €1,699m. Indra identifies €605m from Transport for London, TfL, within order intake. Order intake captures new commitments during the period. Backlog represents contracted work remaining. Revenue corresponds to work recognized during the period under the applicable accounting conditions. A multi-year signature can increase orders and backlog before generating revenue throughout delivery. [I8]

{{ include_html("snippets/analisis-de-empresas/indra/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/indra/negocio.html", anim_shell="on") }}

TfL confirms a seven-year contract to operate, maintain and develop its transport revenue collection system, including Oyster and contactless payment. In November its audit committee was still discussing transition. This public transport system differs from I-485 tolling. The amount recorded in Indra's order intake is neither passenger payments nor revenue already recognized by the company. [I9]

This distinction matters when interpreting growth. A large contract can raise backlog without immediately improving margin. Delivering a project can generate revenue while consuming integration and support resources. Segment EBIT combines these effects. The publication gives no AI margin or individual I-485 result.

Assessing classification also requires separating the authority's toll collections from the price of technology. If a driver pays ten monetary units for a journey, that amount is not automatically supplier revenue. The contract may remunerate installation, maintenance or other services under specific conditions. Without the commercial contract, no percentage of each toll can be inferred for Indra.

## A test per correct charge

**Proposed design.** I would take an authorized sample of passages for evaluation and build a reviewed reference for class, segment, time, account and applicable rate. Review should include vehicles of different lengths, trailers, lighting conditions and traffic density. Rare classes should be separated because a high overall average can hide concentrated errors.

I would link each passage to the issued record, charge and any later correction. A passage without a charge would remain in the sample. A duplicate charge would count as an additional error. For each class I would measure correct classifications over reference passages and correct charges over billable passages. I would also record erroneous charges per thousand issued charges and monetary differences by error type.

Disputes would have their own denominators. I would measure cases per thousand charges, share resolved, reversals over disputed charges and time to resolution. One complaint can cover several charges, so each case would need linking to its transactions. Auditing a sample of undisputed charges could detect silent errors.

To isolate assisted classification, I would compare two equivalent processes on a permitted sample. One would follow the usual flow and the other would use the assistance being evaluated. Where feasible I would assign cases randomly and retain the same final review criterion. A retrospective test could measure classification on identical passages, while actual workload would require observing time and exceptions in operation.

Evaluation would include human review of difficult cases. If the system routes more cases to staff, detection time can fall while total resolution time rises. If it allows errors previously corrected to pass, an initial saving may reappear as a dispute. The outcome needs a window long enough to include late charges and reversals.

## What it costs to resolve correctly

I would add capture, processing, integration, maintenance, review and support costs. I would separate fixed and variable costs and record time spent by the authority and supplier. Cost per correct charge would divide total cohort cost by valid charges correctly issued. The costs of failed passages, duplicates and pending cases would remain in the numerator.

**Hypothetical example.** Two processes receive 10,000 comparable billable passages. Both finish with 9,800 correct charges after corrections. The usual process costs €19,600 in total. The assisted process costs €15,680 before integration and maintenance, which add €5,000 allocated to the period. Cost per correct charge would be €2 in the usual flow and approximately €2.11 in the assisted flow. The €3,920 operating saving does not cover the added cost.

{{ include_html("snippets/analisis-de-empresas/indra/coste.html", anim_shell="on") }}

If the allocated tool cost were €2,000, the assisted total would be €17,680 and cost per correct charge about €1.80. The improvement depends on maintaining quality and the number of passages billed. These figures are illustrative and unrelated to published I-485 costs. A difference in pending collections or lost valid passages would change the conclusion.

The operator should also measure recovered and corrected amounts because errors have different monetary consequences. An excessive charge can generate a reversal and support work. An unbilled valid passage can reduce collections. The comparison should use equivalent rates and avoid treating improper charges as sustainable revenue.

Assessing Indra's return would require knowing what share of revenue depends on implementation, operations or service levels. The operator's saving may remain with the authority or be shared under the contract. A technical improvement can require additional supplier investment. Segment reporting lacks the data needed to calculate that distribution.

## Connected tolling still has to settle the charge

Indra’s C-V2X pilot proposes that a vehicle receive toll notices on its screen and participate in payment through a shared standard [C-V2X pilot announcement](https://www.indracompany.com/sites/default/files/250602_np_indra_tecnologia_c-v2x_coche_conectado_.pdf#page=1). The mechanism aims to remove steps across different apps and devices, as well as reduce stops or lane changes at toll gantries. A better interface has economic value only if it also leaves a correct charge that can be tied to the trip and reconciled with the driver’s account.

The trial should follow each crossing from detection to final charge. Recording vehicle identity, class, displayed rate, authorisation, billed amount, corrections and complaints separates reading speed from billing accuracy. A system can read sooner and still assign the wrong class or create a later dispute. Cost per correct charge is therefore more informative than the number of transactions processed.

A valid comparison would match similar road sections and traffic periods between the current and new flows. It would keep pricing policy constant, count failed operations and follow later adjustments. If the new route reduces time and contacts per charge without increasing omissions or reversals, Indra and the operator could extend it to more lanes. If the same outcome comes from improving the current identifier, that simpler option would cost less to integrate and support.

The announcement describes a method based on SAE J3217 and a potentially less fragmented experience, but it publishes no reading, error, cost or congestion-reduction rate. It does not establish staffing savings or revenue either. Investment needs trip-level results and clarity about who bears billing errors. Until then, the pilot demonstrates a possible architecture, not measured production-service performance. Date and direction should be joined to each system record so that cases can be compared and audited.

## What to watch in 2027–2028

**Our scenario — less review per correct charge.** If classification improves without losing valid passages, the operator could reduce manual work and corrections. Evidence would be a decline in full cost per correct charge with errors and reversals controlled by class.

**Our scenario — speed with displaced work.** Fast reading could shift discrepancies to billing or support. Contacts per charge or time per case would rise. A shorter roadside processing time would have limited value if subsequent cost absorbed the saving.

**Our scenario — contract expansion.** New contracts could increase future Mobility revenue. Backlog and order intake would signal commercial activity, while margins would show aggregate delivery results. Evidence of a specific AI improvement would still require operational results and attributable costs.

**Conclusion · our interpretation.** I-485 provides a documented case of detection technology integrated with an operator that retains billing and disputes. I-66 illustrates another configuration with dynamic pricing and different concession responsibilities. Assessing Indra's contribution requires following the passage through to the correct charge and any correction. Trip totals and Mobility orders cannot establish the quality or cost of that journey.

## Also in the collection

- [Ferrovial and express-lane operator decisions](09_ferrovial.md)
- [Aena and operations coordination](08_aena.md)
- [Amadeus and booking execution](13_amadeus.md)

## Sources

- [I1] NCTA, operations committee, April 2024, p. 20.
- [I2] Indra, I-485 award and [February 2026 opening](https://www.indragroup-usa.com/en/news/indra-group-marks-u-s-milestone-with-official-opening-of-i-485-express-lanes-in-north-carolina).
- [I3] NCDOT, opening, and [NC Quick Pass, I-485 rules](https://www.ncquickpass.com/i-485-faq/).
- [I4] NCDOT, June 2026 rate adjustment, and [NC Quick Pass, disputes](https://www.ncquickpass.com/dispute-a-toll/).
- [I5] NCTA, operations preparation, February 2026, p. 37.
- [I6] Indra, I-66, and [VDOT, Transform 66 contract](https://p3.virginia.gov/media/p3/documents/p3-agreements/transform-66-otb/CA-Exhibit-C-c.pdf#page=162).
- [I7] STV, C-V2X pilot, and [NCTA, incident detection](https://www.ncdot.gov/divisions/turnpike/Pages/roadway-incident-detection-program.aspx).
- [I8] Indra, 9M26 results, p. 7, and [presentation](https://www.indragroup.com/cms-content/2026/10/Equity-Story-Octubre-1.pdf#page=68).
- [I9] TfL, 2025/26 accounts and [November 2026 committee](https://content.tfl.gov.uk/aac-20261111-agenda-papers-public.pdf#page=163).
- [I10] Indra, 2005 and [2011 reports](https://www.indragroup.com/cms-content/2025/08/indra-informe-anual-eng.pdf#page=100).
- [I11] Indra, IBTTA recognition, September 2024.

[I1]: https://www.ncdot.gov/about-us/board-offices/boards/turnpike-authority/Documents/2024-04-18-operations-committee-meeting-presentation.pdf#page=20
[I2]: https://www.indragroup.com/en/news/indra-awarded-contract-north-carolina-us-implement-advanced-tolling-system-3d-lidar
[I3]: https://www.ncdot.gov/news/press-releases/Pages/2026/2026-02-27-i-485-express-lanes.aspx
[I4]: https://www.ncdot.gov/news/press-releases/Pages/2026/2026-06-23-I485-toll-rates-adjusted.aspx
[I5]: https://www.ncdot.gov/about-us/board-offices/boards/turnpike-authority/Documents/2026-02-19-turnpike-operations-committee-presentation.pdf#page=37
[I6]: https://www.indragroup.com/cms-content/importacion/191030_np_indra_awarded_a_eu75_million_contract_in_the_us_to_implement_a_state-of-the-art_ai_toll_system.pdf#page=1
[I7]: https://stvinc.com/news/stv-and-north-carolina-turnpike-authority-complete-nations-first-connected-vehicle-tolling-pilot/
[I8]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7B1d2abf3d-c5b9-4a00-8e3c-fb24fdcab91c%7D#page=7
[I9]: https://tfl.gov.uk/api/document/annualreport2026.pdf?id=06e92c97-6e88-4a16-b29d-bde6ca626875&type=document#page=48
[I10]: https://www.indragroup.com/cms-content/importacion/Activities%20Report%202005.pdf#page=51
[I11]: https://www.indragroup.com/en/news/indra-awarded-ibtta-toll-excellence-award-private-sector-innovation-category-tolling
