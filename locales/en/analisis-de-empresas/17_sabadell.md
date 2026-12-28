---
title: "Banco Sabadell and the AI that helps decide which transfers to review"
description: "How the model selects transfers for review and what the two public counts measure."
lang: en
seo_title: "Banco Sabadell and the AI that helps decide which transfers to review"
date: 2026-12-03
date_modified: '2026-12-27'
video_date: 2026-12-21
video_takeaways:
  - "Risk scores help prioritise transfers for review."
  - "The 160 reviewed transfers and the 365 detections are separate counts."
  - "Measuring the model’s contribution requires checking what the rules already caught."
---

# Banco Sabadell and the AI that helps decide which transfers to review

{{ include_html("snippets/analisis-de-empresas/sabadell/laboratorio.html", anim_shell="on") }}

Evidence cut-off · 21 December 2026.

An analyst has time to review one more transfer before her shift ends. A bank rule has flagged the first payment in the queue. A model suggests moving another one to the front. If she changes the order and uncovers a scam, the bank can count the discovery. The harder question is what happened to the payment she left waiting.

That scene is hypothetical. Two figures Sabadell published bring the economic dilemma into focus. Its team reviewed 160 transfers and the bank credited the model with 55 detections in the same quarter. Did those figures refer to the same payments? The answer changes how we assess the AI and how the bank should organise the work.

**Our interpretation.** When a model flags an international transfer, it surfaces a suspicion for the fraud team. Banco Sabadell's published case shows how the bank uses that signal and how many cases it attributed to the model. How many its usual rules would have caught, and what it cost to review the alerts, remain open. That difference determines the value the model adds. [Banco Sabadell Hub Empresa, fraud case, pp. 12–13](https://hubempresa.bancsabadell.com/app/uploads/2024/06/HubEmpresa_IA_Empresa_Regulacion_y_Etica_Julio2024.pdf#page=12)

## From financing local businesses to monitoring remote payments

**Documented fact.** Banco de Sabadell, S.A. began in 1881 to finance local industry. Its historical report dates the computerisation of accounts and administration to 1968 and the introduction of telephone and computer banking to 1986. It created its technology subsidiary, Sabadell Digital, in 2023. The 2024 report records more than 184,000 customers acquired through digital onboarding, 54% of the bank's total acquisition according to that document. Its business banking combines lending, payments and treasury services, and the bank remains active in Mexico. Digital onboarding measures how a customer joins. Fraud review measures what the bank does with a transaction once it moves through those channels. [Sabadell, history, PDF p. 3](https://www.grupbancsabadell.com/es/RSC2007/doc/Perfil_del_Grupo.pdf#page=3) · [Sabadell, 2024 annual report, “SabadellDigital”, PDF p. 52](https://www.grupbancsabadell.com/memoria2024/es/pdf/informe-anual.pdf#page=52) · [Sabadell, financial services and Mexico](https://www.grupbancsabadell.com/corp/es/sobre-el-grupo/servicios-financieros.html)

<figure>
  <img src="/assets/images/sabadell/bank.jpg" width="1440" height="1080" loading="lazy" decoding="async" alt="Glass facade of the Banc Sabadell building on Plaça de Catalunya in Sabadell">
  <figcaption><strong>Sabadell, 2016.</strong> The bank’s name is on the building. When a customer sends money remotely, a question once asked at a branch may now reach a specialist reviewing the payment.<br><small><a href="https://commons.wikimedia.org/wiki/File:Banc_Sabadell_HQs.jpg">Kippelboy</a> · 2016-10-23 · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a> · Resized</small></figcaption>
</figure>

## A score prompts a review

**Company statement.** In July 2024 the bank presented a model to detect fraudulent international transfers made by retail customers. In the 2019–2020 reference period, it had identified 0.2% of international transfers as fraudulent. The model generates a risk score and supplies the fraud department with information to interpret individual cases. The presentation describes explanations for why a particular transfer looks suspicious and a gradual replacement of simple rules. It does not disclose which transactions went through both mechanisms, when an analyst had to act or who authorised a block. [Banco Sabadell Hub Empresa, case and conclusions, pp. 12–13](https://hubempresa.bancsabadell.com/app/uploads/2024/06/HubEmpresa_IA_Empresa_Regulacion_y_Etica_Julio2024.pdf#page=12)

**Company statement.** In the fourth quarter of 2022, 34% of 160 transfers sent to and reviewed by the fraud team were fraudulent, according to the presentation. For the same quarter the bank reported detecting 365 fraudulent transfers, attributed 55 to the model, and listed €124,000 in theft prevented on that result line. It gives no monetary breakdown for the 55 and does not identify which transfers the rules would also have flagged. A separate April 2023 case lists €73,000 in theft prevented. The historical 0.2% covers all transfers in another period. The 34% covers selected transfers that were reviewed. Comparing the percentages as an improvement in detection accuracy would conceal how the bank picked cases for review. [Banco Sabadell Hub Empresa, p. 12](https://hubempresa.bancsabadell.com/app/uploads/2024/06/HubEmpresa_IA_Empresa_Regulacion_y_Etica_Julio2024.pdf#page=12)

{{ include_html("snippets/analisis-de-empresas/sabadell/dos-recuentos-fraude.html", anim_shell="on") }}

**Company statement.** In its 2025 sustainability statement, the bank says its Transactional Fraud unit prevents 87% of attempted fraud through alerts covering transfers, payments and Bizum. The figure covers a broader area than retail international transfers. The statement gives no definition of included attempts, transaction count or breakdown by model. [Sabadell, 2025 sustainability statement, PDF p. 53](https://www.grupbancsabadell.com/memoria2025/es/pdf/03/einf-is.pdf#page=53)

## The review that finished too late

Return to the end of the shift. Suppose each transfer takes ten minutes to review. The team can still intervene on the first payment for half an hour. On the second it has five minutes left. Moving the second to the front improves response time, yet a ten-minute review will still finish too late. A score needs to be assessed alongside the team’s ability to act.

{{ include_html("snippets/analisis-de-empresas/sabadell/review-clock.html", anim_shell="on") }}

That distinction affects technology spending. If scoring takes a tiny fraction of the available time and the queue consumes almost all of it, faster scoring barely changes the outcome. If an alert arrives late because its input data refresh in batches, adding a reviewer to the shift will not solve the problem either. Recording when the payment arrived, the score appeared, the file opened, the decision was made and the action took effect would locate the bottleneck before investing.

The illustration assumes a deadline for intervention. The bank does not disclose such a window. A real audit would separate payments where preventive action was still possible from cases that already required an attempt to recover funds. Discovering a completed fraud earlier can be valuable, but it is a different result from preventing the money leaving.

## Why 55 seems to fit 34%

Consider two imaginary review logs. One team confirms 54 cases of fraud among 160 transfers. The other confirms 55. That gives 33.75% in the first log and 34.375% in the second. Rounded to the nearest whole percentage point, both would appear as 34%. We changed just one transfer. Even an exact count would leave us guessing which system raised each alert.

It is tempting to divide the 55 detections attributed to the model by the 160 reviews. To read that fraction as precision, we would need to establish that the 160 comprised the full set of model alerts under evaluation and that the 55 belonged to that set, confirmed under a common standard. The slide does not make that link. A shared identifier that follows each transfer from first alert through case closure would settle the question.

{{ include_html("snippets/analisis-de-empresas/sabadell/coincidencias.html", anim_shell="on") }}

**Two outcomes fit the headline.** At one extreme, the rules would also have flagged all 55 transfers. The value of the model would depend on earlier intervention or fewer reviews. At the other, the rules would have flagged none of them. Even then, we would need to know which alerts lost their place in the queue so that staff could investigate those 55. With limited review capacity, every change of priority affects another customer.

Sabadell’s 55 detections leave open how many would have reached an analyst anyway. I would replay the rules in force on each transfer date using the thresholds in place then. An overlap can still be useful if the new signal arrived in time to stop payment and the previous one would have arrived too late.

{{ include_html("snippets/analisis-de-empresas/sabadell/contraste.html", anim_shell="on") }}

## One phone, two different kinds of evidence

A customer is taking a call as she sends money from the banking app. Later she phones customer service to ask about the transfer. Both events involve a call. They leave different information for different decisions.

| Moment | What Sabadell describes | What remains to be tested |
|---|---|---|
| Sending money from the app | With permission, the bank can tell whether a call is in progress. Its notice excludes the content of that conversation | How often this signal changes an intervention and how many warnings are unnecessary |
| Customer service | More than 95% of calls analysed and a reduction of more than 10% in resolution time | Volume, period, like-for-like comparison, repeat contacts and eventual outcome for the customer |

The June 2026 privacy notice allows customers to withdraw consent on the device. Knowing that someone is on the phone neither identifies the caller nor establishes deception. A signal described in 2026 cannot tell us what data went into the 2022 exercise. [Sabadell privacy notice, §4.6][SBP] · [Q2 2026 results, appendix 10][SBR]

## Infrastructure and model controls

**Vendor and bank statement.** In April 2026 IBM reported that Sabadell had completed its IBM z17 deployment. The bank's technology services director described the infrastructure as a step toward new uses of inference in the banking core. The announcement establishes that the platform was deployed across two data centres and describes its capacity to run models close to the data. It does not connect the model presented in 2024 to the new platform or publish volumes, detection speed or losses prevented after the change. [IBM and Banco Sabadell, z17 deployment, 23 April 2026](https://es.newsroom.ibm.com/announcements?item=122909)

**Company statement.** In July 2026 Sabadell announced a bank-wide Corporate Transformation and AI unit within Strategy, with the new structure scheduled to take effect on 1 September. Its results appendix describes validation, checks for stability and data drift, human oversight and fallback plans. The governance framework gives criteria for auditing the service. The figures do not show how the bank applied them to individual transactions. [Sabadell, reorganisation, 27 July 2026](https://comunicacion.grupbancsabadell.com/sala-de-prensa/banco-sabadell-reorganiza-su-estructura-para-acelerar-la-transformacion-simplificar-la-gestion-y-reforzar-la-ejecucion-de-su-plan-de-negocio/) · [Sabadell filing with CNMV, Q2 2026, Appendix 10, pp. 41–42](https://www.cnmv.es/webservices/verdocumento/ver?t=%7B10d9fb4a-8ae0-4544-aaab-e461b46ba3c9%7D#page=41)

### What we would ask the service owner

Start by reconstructing an alert that a person corrected. Keep the model and rule versions, the time at which each input became known and the reasons visible to the analyst. Then compare the explanation with the grounds eventually recorded in the case file. A persuasive reason can help someone review a payment without faithfully explaining what produced the score.

A second test would remove one data source in a test environment. Can the team distinguish a missing signal from a low level of risk? The test ends when staff have reconciled outstanding payments, including those received during recovery. This is a proposed control. The server announcement tells us little about how Sabadell responds to such a failure.

## Other decisions changed the bank's perimeter

**Documented fact.** On 16 October 2025 the CNMV announced that BBVA's tender offer had failed. Acceptances represented 25.33% of the share capital and 25.47% of voting rights after excluding treasury shares. On 30 April 2026 Sabadell transferred all of TSB's share capital to Santander UK for £2.863 billion. The sale excluded the Sabadell Digital platform used by TSB. The half-year accounts expected the technology subsidiary to continue providing that service until TSB migrated. In October 2026 BPCE and Sabadell announced a stake equivalent to approximately 7% of share capital, acquired through purchases and financial instruments, and an intention to explore cooperation. These are distinct changes in control, the portfolio and service provision. [CNMV, outcome of the tender offer](https://www.cnmv.es/webservices/verdocumento/ver?t=%7Bcdbb4756-47cb-4b72-b808-4ed9411037e1%7D#page=1) · [Sabadell filing with CNMV, H1 2026 accounts, p. 28](https://www.cnmv.es/webservices/verdocumento/ver?e=Muv9M9FmQrdtfbFirHdGawelbg%2FFuXyP5lbuHqrsJXv1xVx9TYwe6nqlQTLZolJy#page=28) · [BPCE and Sabadell filing with CNMV, 6 October](https://www.cnmv.es/webservices/verdocumento/ver?t=%7Ba0bcce20-30fb-4081-93bb-dfdbba584752%7D#page=2)

{{ include_html("snippets/analisis-de-empresas/sabadell/capital-publicado.html", anim_shell="on") }}

**Documented fact and our interpretation.** The FCA and PRA jointly fined TSB £48.65 million in 2022 for governance and operational-resilience failings related to its 2018 IT migration. The incident concerns TSB and that migration. It illustrates the cost that can persist after a platform change when banking services suffer interruptions. In the first nine months of 2026, Sabadell reported €2.694 billion in net interest income, down 0.6% year-on-year, and €1.297 billion in net profit before TSB's net operating contribution. Including the €79 million TSB contributed in four months, the total was €1.376 billion. The result before the TSB contribution still includes the gain on the sale. These financial figures have different scopes and drivers from those of the fraud model. [FCA and PRA, 20 December 2022](https://www.fca.org.uk/news/press-releases/tsb-fined-48m-operational-resilience-failings) · [Sabadell filing with CNMV, 9M26, p. 8](https://www.cnmv.es/webservices/verdocumento/ver?t=%7Bc8700906-0265-4809-b902-0b178e3f931e%7D#page=8) · [Sabadell, Q3 2026 presentation, income statement and adjustments, p. 14](https://comunicacion.grupbancsabadell.com/wp-content/uploads/Presentacion-resultados-prensa-3T26_Banco-Sabadell.pdf#page=14)

## How to measure what the model adds to the rules

**Our scenario, 2027–2028.** We would first record in parallel what the model would flag and what the rules would flag on the same eligible transfers, keeping the usual safeguards in place. Reviewing a sample of each system's alerts and a sample of transactions with neither alert would help estimate additional cases and cases both systems missed. We would log overlapping alerts, the fraud team's findings, delays for legitimate payments and losses net of recoveries. To assess whether the model should scale, we would compare avoided losses against the cost of review, integration and maintenance under the same analyst staffing budget. If the rules already catch most of the model's cases, or if the additional cases impose greater review and delay costs than the avoided losses, the case for the model weakens. [Banco Sabadell Hub Empresa, fraud case](https://hubempresa.bancsabadell.com/app/uploads/2024/06/HubEmpresa_IA_Empresa_Regulacion_y_Etica_Julio2024.pdf#page=12) · [Sabadell filing with CNMV, governance framework, p. 42](https://www.cnmv.es/webservices/verdocumento/ver?t=%7B10d9fb4a-8ae0-4544-aaab-e461b46ba3c9%7D#page=42)

## The cost of getting more cases right

Imagine a sample where the team can review only a hundred payments per shift. With the rules it confirms twelve frauds. After the model changes the order it confirms fifteen. Even with three more correct calls per hundred reviews, the new system could prevent less money being lost if it displaces one high-value case. The answer depends on the money at risk and how much the bank subsequently recovers.

{{ include_html("snippets/analisis-de-empresas/sabadell/shift.html", anim_shell="on") }}

Follow the same hypothetical shift one step further. Suppose eleven confirmed cases are common to both lists. The rules alone would have put a €6,000 loss within reach of the team. The model instead brings forward four cases worth €1,000 each. Assume for the moment that timely review prevents the entire loss in every case and that no money is subsequently recovered. The team has found three more frauds and prevented €2,000 less in losses. All eleven shared cases cancel out only if the timing and outcome of each stay the same.

Now change just one assumption. If the bank could recover €5,000 of the €6,000 even after the transfer, preventing it would protect €1,000 in otherwise unrecoverable funds. With no recovery on the four smaller payments, the model would now protect €3,000 more. That reversal is why we would ask for recovery dates and amounts before pricing a detection.

The published €124,000 cannot fill in those blanks. Dividing it by 55 would assign the entire amount to the model. Adding the €73,000 case from April would also mix reporting periods. We would reconcile the money at case level before aggregating by quarter.

The cost ledger would have two sides. For the bank, record net losses avoided, review time, subsequent investigations and system upkeep. For the customer, measure delays to legitimate payments and requests for documents or repeat contacts. An hour can matter to someone paying a deposit even if the correct amount eventually arrives.

**The bias in investigated payments.** Files the unit chooses to open tend to generate more information than payments that pass without review. Training and evaluating solely on closed cases risks rewarding a system that reproduces the previous selection. We would reserve an independent sample from each cell in the chart. Estimates for the whole portfolio should weight each group by its actual size and allow the same period for late complaints. Unresolved cases should retain that label.

## The cost of holding a legitimate payment

Banco Sabadell’s [presentation on explainability](https://hubempresa.bancsabadell.com/app/uploads/2024/06/HubEmpresa_IA_Empresa_Regulacion_y_Etica_Julio2024.pdf#page=12) attributes 55 of 365 fraudulent transfers detected in the fourth quarter of 2022 to the model and reports €124,000 in theft prevented in that line of results. It does not allocate the amount to those 55 or report legitimate payments delayed by alerts. The next test needs to assess both effects in the same population.

{{ include_html("snippets/analisis-de-empresas/sabadell/umbral-operativo.html", anim_shell="on") }}

A prioritisation can bring a fraudulent transfer forward while also placing a legitimate payment behind a review. The first outcome depends on the analyst acting before the window to stop or amend the transaction closes. The second affects a customer even if the payment eventually goes through without a loss. Counting detections without recording delay and outcome leaves part of the cost of changing the queue out of view.

The chart uses one thousand eligible transfers and three hypothetical review thresholds. Each pair shows confirmed fraud stopped before payment execution and legitimate payments delayed by review, both per thousand transactions. Higher sensitivity may surface more fraud cases along with more legitimate payments waiting. The figures do not come from Sabadell and do not predict its model’s performance. The relationship shows why an isolated hit rate cannot determine the right threshold.

The final label should come from an independent review and remain open long enough to capture complaints, reversals and recoveries. A stopped payment later released is not prevented fraud. A flagged transaction later confirmed as fraud does not mean the loss was prevented if the alert arrived after funds left. The record needs signal time, decision, execution or hold, amount, confirmed outcome and any later recovery.

The denominator would be every transfer eligible for the comparison during the period, not just those selected by the model. The bank and fraud team would compare the model and rules on the same population, including overlapping alerts and transactions neither flagged. Alongside cases per thousand, they would report net amounts prevented and delay minutes for legitimate payments. The case rate cannot replace the financial measure because a small fraud and a large one have different consequences.

The model would gain support if it adds fraud stopped in time without disproportionate delays to legitimate payments and if net outcomes improve after review costs and recoveries. The thesis would weaken if the rules already find the same cases or if more holds shift harm to customers without reducing losses. The published 55 cases provide a starting point for investigation, not the incremental comparison needed to settle the decision.

## An authorised purchase can still look suspicious

Fraud detection and agentic payments should be evaluated as separate controls. The first tries to identify suspicious transactions in a payment population and decide what to review. The second tests whether an agent can initiate and execute a purchase within authorised limits. In October 2026, Sabadell reported a real transaction using tokenisation, passkeys and biometric authentication. The [Sabadell agentic payment test](https://comunicacion.grupbancsabadell.com/sala-de-prensa/banco-sabadell-completa-su-primer-pago-real-con-agent-pay-de-mastercard/) provides evidence about authorisation and secure execution, not about how many fraud cases a model detects or how many legitimate payments it blocks.

To decide whether to expand detection, the bank needs to compare the model and rules over the same transactions. The denominator should include transactions with no alert, overlapping signals, confirmed fraud, false positives and losses eventually recovered. Alongside cases per thousand payments, the bank should track net loss avoided, delay to legitimate customers and review minutes. A system can increase detections and still worsen outcomes if it routes too many harmless payments for review or acts after money has left.

The alternative to replacing rules is to retain deterministic controls for known patterns and use the model to prioritise new combinations, with explanations and human review for high-impact decisions. The payment announcement shows an architecture with limits and authentication that can inform the separation of identity, authorisation and detection. It does not prove that these safeguards are connected to the detector described in the article. Expansion needs cohort-level outcomes and a record of harm prevented and friction added, not an extrapolation between two distinct AI capabilities.

The published agentic-payment test offers a useful design cue: customers set limits in advance and the transaction uses tokenisation, passkeys and biometric authentication. In fraud controls, each layer should leave an auditable record of which signal triggered review, who authorised release and whether the decision was later corrected. That makes it possible to distinguish a legitimate authenticated transaction from one the model misclassified. A new channel can also change the transaction mix and require recalibration. A successful secure-purchase pilot shows that a transaction could be completed under that design. It does not estimate how the system would behave across thousands of adverse cases.

## Three decisions for the next review

**Expand coverage.** The case would strengthen if the model adds confirmed cases among payments the rules missed and increases net losses prevented for the same hours of review. Check that the gain survives a change of quarter and does not depend on one exceptional file.

**Keep it as an aid to staff.** If the two systems identify the same payments but a useful explanation lets an analyst decide sooner, measure minutes to intervention and how often the team corrects the recommendation. The gain would lie in how the team works. A useful comparison would be a well-designed review screen with the same signals available.

**Retain a rule.** If a rule continues to catch cases the model overlooks, the gradual retirement of rules the bank describes calls for a test specific to that rule. A unit’s averages can improve even as a small group of payments loses protection.

At the end of the shift, the strongest evidence would be the two case files from our opening scene. One would tell us whether the analyst prevented a loss. The other would tell us the cost of waiting. Sabadell has reported detection figures. The second half of that story would let us judge the change in priorities.

[SBP]: https://www.bancsabadell.com/bsnacional/es/anexo-informacion-detallada-proteccion-datos-caracter-particular/
[SBR]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7B10d9fb4a-8ae0-4544-aaab-e461b46ba3c9%7D#page=41
