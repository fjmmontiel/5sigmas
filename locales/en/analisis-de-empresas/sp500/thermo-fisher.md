---
title: Thermo Fisher Scientific · How it uses AI
seo_title: "Thermo Fisher Scientific AI use cases in invoice processing and exceptions"
description: The business behind the two workflows · Invoices · Extracting data and routing exceptions to reviewers
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "Invoice exceptions go to a reviewer."
  - "An agent classifies and routes support requests."
  - "The cost of resolving a case includes oversight."
---

# Thermo Fisher Scientific · How it uses AI

{{ include_html("snippets/analisis-de-empresas/sp500/thermo-fisher/laboratorio.html", anim_shell="on") }}

## An invoice and an enquiry

A supplier invoice arrives with a purchase order number outside the usual field. Meanwhile, a customer writes an enquiry that passes through several teams before finding an owner. These are hypothetical scenes. Both illustrate work that exists even when information is already digital. The first requires an obligation to be recorded correctly. The second requires a need to reach the team able to resolve it.

<figure>
  <img src="/assets/images/thermo-fisher/thermo-fisher.jpg" width="1280" height="999" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Exterior of Thermo Fisher’s Waltham headquarters">
  <figcaption>Thermo Fisher’s Waltham headquarters in 2009. Historical corporate context for the operations analysis.<br><small><a href="https://commons.wikimedia.org/wiki/File:Thermo_Fisher_headquarters.jpg">Coolcaesar at en.wikipedia · Wikimedia Commons</a> · 2009-06-20 · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · Resized and recompressed</small></figcaption>
</figure>

Thermo Fisher Scientific has documented accounts payable automation with UiPath and an enquiry escalation agent with OutSystems. Both suppliers describe specific cases. The reported results use different bases and do not represent the whole business. The business question is how much work remains after validation, exceptions and reopenings are counted.

The two queues have different owners and closure criteria. An invoice is complete when it has been recorded correctly under Finance controls. An enquiry ends when the customer receives the agreed answer or resolution. The number of items leaving a screen may exceed the number of needs resolved. To study improvement, follow each case identifier across teams and retain the time of acceptance. This distinguishes a transfer from a closure and helps estimate how much work moved to another owner.

{{ include_html("snippets/analisis-de-empresas/sp500/thermo-fisher/recorrido.html", anim_shell="on") }}

An invoice can have every field legible and still be held up by a discrepancy with the order. The second check determines when payment can be authorised.

## The business behind the workflows

The company sells products, instruments and services to organisations needing specialised equipment and supplies. That activity produces supplier invoices and customer requests with very different characteristics. Lower administrative costs may improve a contract’s margin or release team capacity. Establishing which effect occurred requires linking measured work to expenditure that changes.

In 2025 Thermo Fisher reported &#36;44.556 billion of revenue and &#36;7.746 billion of US GAAP operating income. [In Q3 2026 it reported](https://ir.thermofisher.com/investors/news-events/news/news-details/2026/Thermo-Fisher-Scientific-Reports-Third-Quarter-2026-Results/) about &#36;12.14 billion of revenue, against &#36;11.12 billion a year earlier. GAAP operating margin was 18.6%, compared with 17.4%. These are consolidated figures. They do not identify the contribution of invoice automation or enquiry classification.

{{ include_html("snippets/analisis-de-empresas/sp500/thermo-fisher/capital-publicado.html", anim_shell="on") }}

Group size provides context for the opportunity, while the published invoice volume belongs to the team described by UiPath. The geographical spread of the business can introduce different formats and purchasing conditions. A cost evaluation should keep documents with different characteristics separate. If the share of simple invoices rises, average cost may fall even when extraction performs the same within each category. The comparison needs the old and current mix to explain the overall change.

## Invoices and exceptions

[The UiPath case](https://www.uipath.com/resources/automation-case-studies/document-understanding-reduces-thermo-fisher-scientific-invoice-process) places the team’s volume at about 824,000 invoices a year. It describes extracting document fields and subsequent validation. The shared services automation manager reported a 70% reduction in invoice processing time and about 53% handled without human involvement. The statement concerns the workflow described. The case does not provide all baseline times or a reconciliation of final cost.

{{ include_html("snippets/analisis-de-empresas/sp500/thermo-fisher/avisos.html", anim_shell="on") }}

The share handled without intervention has invoices as its denominator. The time reduction compares durations. One invoice may pass untouched while another requires several checks. The 53% therefore cannot directly establish hours saved. Active time for each group and work performed after initial validation are needed.

An invoice may remain pending because order information is missing, amounts differ or a commercial condition needs clarification. Each exception may have a different owner. Relevant cost includes finding the owner and waiting for a response. If extraction is faster but exceptions take longer to resolve, time to recording may not improve.

The expression “without intervention” needs a defined observation boundary. It may describe the automated journey to an initial record. A subsequent correction changes the cost of that journey even if the first status remains in the system. The team can follow a sample of invoices for an agreed period and count those needing adjustment. It should also record cases returned to the supplier. The automated processing rate and cost per correct record answer different questions, so both are worth reporting.

The reported 70% compares processing time. Interpreting the reduction requires knowing whether the clock measures active work or duration from arrival. An invoice may wait for hours while consuming only minutes of work. If the baseline and new process use different clocks, the comparison loses meaning. Records of arrival, validation and posting would separate waiting from work. The distinction matters for budgeting because reducing a wait does not necessarily release the same number of staff hours.

Invoice formats can change when a supplier updates its system. A successful workflow may then begin sending more documents to review. The owner needs a series by supplier and format to detect the change. More exceptions may signal new data rather than general deterioration. Maintenance budgets should include onboarding formats and reviewing existing mappings. To calculate unit cost, allocate that work over the volume it serves, keeping initial expenditure separate.

A test on historical documents can check whether extracted fields match the source. Evaluating the complete record also needs the order information available at the time. Using a later version may credit the tool with validation that was not yet possible. Retain both dates and record the differences. Errors found in the sample can guide data or review improvements, each with its own cost.

## A doubtful amount must stop posting

UiPath says its Document Understanding tool supports Thermo Fisher Scientific invoice processing. The [vendor case study](https://www.uipath.com/resources/automation-case-studies/document-understanding-reduces-thermo-fisher-scientific-invoice-process) describes extraction and validation but publishes no audited series of time, errors or total cost. An invoice extracted without intervention is not necessarily correct. The decisive step is whether amount, quantity and purchase order match, or whether a person resolves an exception before posting.

{{ include_html("snippets/analisis-de-empresas/sp500/thermo-fisher/umbral-operativo.html", anim_shell="on") }}

An invoice contains supplier, number, line, quantity, price and order reference. The system reads these fields and compares them with purchase order and receipt. If the total differs, the exception should identify the exact field, retain the image and route the missing evidence to its owner. A price difference may need procurement; a wrong quantity may need receiving; an invoice without an order may go back to the supplier. The person decides to correct, reject or authorize under policy. Payment remains held until the discrepancy has an owner and recorded resolution.

The chart is hypothetical and measures minutes per invoice to posting or a documented hold. The bars add extraction and matching to exception review. An invoice aligned with the order may advance after a short check. A doubtful amount needs an additional check and approval. If the supplier invoices two deliveries on separate lines, a person must separate quantities before authorization. These are not Thermo Fisher results or UiPath study percentages.

Validating efficiency requires invoices received, eligible, touchless-extracted, corrected, rejected and posted, plus time by phase and errors found later. UiPath does not disclose the full population or integration and review cost. The right measure keeps the touchless-capture share separate from the share of invoices posted correctly. A process can automate fields and still leave substantial work in an exception queue.

A test should compare equivalent periods and invoice types, with independent sample review and traceability for corrected fields. If amount or quantity does not match, do not post until the source is confirmed. If later errors rise, a high touchless-extraction rate does not prove a better process. Evidence that could change the conclusion is baseline and assisted time, discrepancy rate, total cost and an accuracy audit. Automation should close correct invoices and route doubtful ones to the right owner.

## One invoice for two deliveries

A supplier invoices ten instruments at a thousand euros each. The warehouse has recorded six. Four are in transit. Price and quantity match the order, though four receipt records are still missing if each instrument is recorded separately.

Thermo Fisher publishes [purchasing](https://corporate.thermofisher.com/us/en/index/about/supplier-hub/purchasing.html) and [invoicing](https://corporate.thermofisher.com/us/en/index/about/supplier-hub/invoicing.html) instructions. [Microsoft’s example](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching) and its [tolerance settings](https://learn.microsoft.com/dynamics365/finance/accounts-payable/tasks/set-up-accounts-payable-invoice-matching-validation) illustrate the difference between comparing two documents and including the receipt. This is an external technical reference. The applicable Thermo Fisher rule would need checking against the actual purchase order.

Until the second shipment arrives, I would separate the value backed by receipts from the amount still in transit. If the same document arrives again by email, the tool should recognise the open case. Counting another invoice processed would inflate productivity.

{{ include_html("snippets/analisis-de-empresas/sp500/thermo-fisher/decision.html", anim_shell="on") }}

## A calculation for accounts payable

Suppose there are 10,000 comparable invoices a month. The usual process requires eight minutes of work per invoice and the assisted process five, including initial review. That releases 30,000 minutes, or 500 hours. At &#36;32 an hour, gross value is &#36;16,000. If the additional system cost is &#36;9,000 and corrections cost &#36;4,000, &#36;3,000 remains. These illustrative assumptions are unrelated to the UiPath figures.

{{ include_html("snippets/analisis-de-empresas/sp500/thermo-fisher/coste.html", anim_shell="on") }}

With &#36;8,000 of corrections, the balance falls to minus &#36;1,000. Break-even occurs at &#36;7,000 of additional corrections. The calculation assumes that work was not already included in the five minutes. Testing it would require identifying corrections incremental to the previous process. Review expenditure that existed before must also be in the baseline.

The example uses a &#36;32 rate to value recovered time. If staffing remains unchanged, value may appear as capacity to process more documents. Lower expenditure requires identifying overtime, contracts or hires no longer needed. The owner should separate initial integration costs from recurring licences and maintenance. A short period may show favourable operation while the initial investment remains unrecovered.

Volume sensitivity matters when system costs are fixed. With half as many invoices and the same three-minute saving, gross value would fall to &#36;8,000. If the additional cost remained &#36;9,000, the calculation would already be negative before corrections. In practice, some costs may vary with document count. A budget test needs to separate fixed and variable components and observe actual volume before establishing break-even.

A test with ten thousand invoices may show a favourable average while leaving a queue of pending documents. Record their age and the value of associated obligations under company controls. Priority may depend on contractual deadlines. If a tool increases pending cases, minutes saved per processed document need to be read alongside the unclosed volume. Evaluation should observe work remaining at period end and follow it to resolution.

## Support and routing

[In September 2025 OutSystems described](https://www.outsystems.com/news/agent-workbench-general-availability) a Thermo Fisher escalation agent interpreting unstructured data from customer interactions. It presented the case again in November. [A May 2026 video](https://www.youtube.com/watch?v=kArTGc1ASnE) put resolution time for tickets handled in the workflow at around one minute, against one to two hours. The description comes from the supplier. It does not provide a complete sample, observation period or reopening rate.

The figure needs careful interpretation. A reduction in reported time for a workflow may reflect less waiting between teams, less active work or both. To distinguish them, records should retain arrival, first assignment, start of work and accepted resolution. A customer may value an early response even when closure takes longer. Each milestone answers a different question.

Classification depends on a clear directory of owners. When the organisation changes, a previously correct assignment may send a case to a team that no longer handles it. Maintaining the directory is operational work. To evaluate the agent, record the directory version and changes in ownership during the test. Better assignment may come from maintaining that information more effectively. The analysis should retain that effect alongside the contribution of interpreting text.

An enquiry may require a commercial response, order information or specialist support. The initial text does not always contain enough information for assignment. When context is missing, a clarification may be the best response. Records should distinguish time to first assignment from time to accepted resolution. Fast classification followed by several reassignments can consume more work than a slightly longer initial review.

Classification may produce a correct category and an unhelpful assignment if the receiving team lacks context. A handover record should retain the original question, proposed category and subsequent decision. Evaluation can compare the share of cases reaching the right owner on the first attempt. The number of clarifications requested from the customer also matters. Better first assignment may reduce friction even when closure time depends on an external response.

A customer response may depend on a team outside the first queue. To distinguish better assignment from better resolution, the owner needs to observe time between the two milestones. A team may receive more complete requests and resolve them sooner without a change in capacity. It may also accumulate work as volume rises. Measuring arrivals and closures by category helps explain the movement and decide whether the next investment belongs in information, staffing or technology.

On the customer side, [tracking an order](https://www.thermofisher.com/us/en/home/support/how-to-manage-orders.html) and [requesting service](https://assets.thermofisher.com/TFS-Assets/MSD/Flyers/service-request-process-fl0179.pdf#page=1) also produce separate records. I would link them by instrument to identify repeat enquiries about one delivery.

## A calculation for support

In a separate simulation, 2,000 enquiries a month require ten minutes of active work each. With assistance, the average falls to seven. That is 6,000 minutes recovered, or one hundred hours. At &#36;40 an hour, gross value is &#36;4,000. If maintaining the workflow costs &#36;2,500 and additional reopenings consume &#36;1,000, &#36;500 remains. These assumptions do not describe Thermo Fisher’s actual costs.

{{ include_html("snippets/analisis-de-empresas/sp500/thermo-fisher/resultado.html", anim_shell="on") }}

If reopenings cost &#36;2,000, the balance would be negative by &#36;500. The threshold is &#36;1,500 of additional work. The comparison needs to follow the same type of enquiry to final resolution. A request transferred between teams may appear closed in the first queue while remaining open for the customer. Linking both records avoids counting two closures as two solutions.

The &#36;1,500 reopening threshold in the example depends on operating costs of &#36;2,500 remaining constant. If enquiry volume falls, the value of recovered time also falls. If released capacity allows faster responses during a peak in demand, the benefit can be measured in deadline compliance. Monetising it requires a verifiable relationship with expenditure avoided or revenue retained. A service evaluation can present both measures without assigning a monetary value that has yet to be demonstrated.

The minute reported by the supplier needs a start and end definition. One system may measure time to referral and another time to customer acceptance. If the two figures concern different milestones, the apparent reduction lacks comparability. Available documentation attributes the improvement to the handled workflow and leaves the sample unspecified. To turn it into a budget hypothesis, request the time distribution and volume by category. An average may depend on a few unusually long cases.

## The cost of difficult cases

An accurately read invoice may still lack information needed for posting. A correctly classified ticket may need an answer only a specialist knows. Assistance can reduce initial search without eliminating subsequent work. To estimate value, the owner needs to identify which stage changed and where exceptions remained. Total case time should include handovers and necessary checks.

Case mix can vary with season and customer. If a new tool receives only simple requests, comparing it with the entire previous queue artificially favours its result. A test can classify cases by characteristics available on arrival and compare equivalent groups. Unanswered cases should remain in the denominator so that the result also reflects limits to coverage.

Averages can conceal a small set of cases consuming a large part of the budget. For each workflow, show the distribution of time and cost by exception type. An unfamiliar invoice format may require review absent from routine documents. An unusual enquiry may need several teams. If the tool is used for both, the owner needs to observe how work changes across the whole queue. Savings on simple cases may fund attention to difficult ones even if total cost stays stable.

A comparison by exception type helps decide where human review remains necessary. If an infrequent group requires substantial work, automating common cases may still have value. The decision needs to retain difficult-group costs within the total budget. Detecting errors that never become complaints also costs money. Sample review can find them, although it adds recurring work. The owner needs to budget for it so that a short-term improvement does not depend on suspending subsequent control.

## What organisation contributes

Purchase forms, invoice templates and assignment rules can reduce work before models are added. Supplier data quality affects every alternative. To attribute an improvement to assisted extraction, compare it with existing templates and validation on similar documents. In support, the baseline can be a queue with assignment rules and manual exception review.

An improvement in available information can change the result even when the tool stays the same. If the team updates its ownership directory while introducing the agent, part of the time reduction may come from that update. Record when each change took effect and which groups it affected. The economic decision may favour the combination of improvements, with cautious attribution to its components.

A useful comparison keeps controllable conditions consistent. For invoices, it can select similar suppliers and document types across two periods. For support, it can compare requests of the same category and initial complexity. When volume changes, report both unit and total cost. Case selection should be defined before results are observed. This avoids making a test look favourable because exceptions were moved outside the measured population.

## Process governance

Thermo Fisher’s technology leader describes a responsible AI framework and a technology council addressing security, privacy and regulatory concerns. That corporate governance provides context for adoption. Each workflow also needs owners for data, validation and exceptions. A corrected invoice needs to retain its link to the source document. A reassigned enquiry needs enough explanation for the next team.

{{ include_html("snippets/analisis-de-empresas/sp500/thermo-fisher/escala.html", anim_shell="on") }}

A control sample can include records processed without intervention and cases sent for review. If only exceptions are examined, errors that passed through unnoticed remain outside the evaluation. The owner can compare the result with the source under criteria defined in advance. The frequency and cost of review belong in the service calculation.

Sample review can reveal errors that generated no complaint. In accounts payable, an incorrect record may be discovered during a later reconciliation. In support, a customer may abandon an enquiry without contacting the company again. These situations require different follow-up sources. An initial acceptance rate needs subsequent checks defined by the owners. Control costs are part of operating the workflow, even when review covers only a sample of cases.

Invoice information and enquiry text may contain commercial data requiring limited access. Teams should retain the traceability needed to check decisions and apply appropriate access rules. Productivity reports can use aggregates that do not identify individual suppliers or customers. The technology council described by the company provides a general framework. Responsibility for each review needs to be assigned within the operational workflow so that an exception has an identifiable owner.

## What the accounts show

Quarterly revenue growth reflects the business as a whole. The company also distinguishes organic growth and adjusted measures, with their own definitions. To study an automation initiative, start with the costs of affected teams and the volume of documents or enquiries. Consolidated margin movement cannot separate those initiatives from pricing, business mix or other decisions.

Released time may absorb more volume without expanding the team. If it avoids external spending or overtime, it may also produce cash savings. Finance should identify which route is observed and over what period. An estimate of the value of hours does not by itself establish a recognised reduction in expenditure.

Revenue and margin provide context, but reconciling an initiative requires a narrower scope. Finance can identify the cost centre, integration expenditure and time spent maintaining the tool. It can then compare unit cost with a baseline adjusted for current volume. Pricing, business mix and acquisitions need separate treatment. Without that reconciliation, an improvement in consolidated margin cannot establish an amount attributable to the automation described.

Adjusted measures may exclude certain costs under the company’s definition. To link an initiative to results, Finance should maintain a reconciliation identifying the accounting basis and adjustments applied. Lower spending in one centre may coexist with higher technology or shared-services expenditure. The net effect requires combining both changes over the same horizon. If the company expands service scope, show the cost of expansion alongside the cost of existing tasks.

## Thermo Fisher automates the invoice and keeps the exception

Thermo Fisher’s invoice workflow shows why document extraction and payment approval should be measured separately. Its SupplyConnect guide describes a supplier portal where an invoice can be created from a purchase order or contract. [The official portal introduction](https://corporate.thermofisher.com/content/dam/tfcorpsite/documents/supplier-resources/TFS-Supplier-Portal-Introduction.pdf#page=1) makes the purchase order the structured starting point. This creates a useful extraction control because vendor, amount and references can be compared with the ordered transaction. It does not establish that every invoice is payable. The system should flag mismatches and route them to accounts payable instead of inferring approval from a readable document.

The company’s user guide defines Coupa as a shared interface for purchase orders and invoices, increasing visibility through ordering and invoicing. [The Supplier Portal guide](https://corporate.thermofisher.com/content/dam/tfcorpsite/documents/procurement/2024-files/Thermo%20Fisher%20CSP%20Supplier%20User%20Guide%20-%20English.pdf#page=6) implies a structured exchange across the supplier boundary, not just optical character recognition. A manual email inbox is the alternative, but it can split orders, invoices and follow-up across channels. A comparison should count duplicate submissions, missing references and time to resolve rejected invoices, not only time to read a PDF.

Regional operating rules make exceptions part of the denominator. [The EMEA accounts-payable contact card](https://corporate.thermofisher.com/content/dam/tfcorpsite/documents/supplier-resources/Thermo%20Fisher_SupplyConnectCSP_Supplier%20Contact%20Card%20%282%29.pdf#page=1) identifies shared-service centers in Budapest and Paisley and warns that missing purchase-order references can delay payment. [Supplier onboarding guidance](https://corporate.thermofisher.com/us/en/index/about/supplier-hub/onboarding.html) says the process varies by legal entity and lists Coupa, SAP Ariba and Trust Your Supplier. One global model can fail on a local workflow or supplier identity check. Rollout should compare regions and entities separately, count exceptions and retain a contact route when portal access or bank validation fails.

Thermo Fisher’s published lab analytics material illustrates a separate data discipline. [The SampleManager analytics brief](https://documents.thermofisher.com/TFS-Assets/DSD/brochures/Enhanced-Lab-Data-Analytics-Solution_EN.pdf#page=2) describes forecasting test outcomes, sample volumes and resources from LIMS data. That is not evidence invoice automation produces the same prediction. It shows why each workflow needs a defined source and outcome. For invoices, the decision is whether validated fields reduce end-to-end handling cost without raising duplicate or mispayment risk. For support requests, resolution without reopening is a better unit than ticket-classification speed.

A sound counterfactual keeps the current supplier portal and human exception queue. Measure full cost per invoice paid correctly, including portal support, review, corrections and late-payment resolution. Separate invoices matched automatically from those routed for judgment. If automation removes repeated data entry but leaves supplier disputes unchanged, the gain is a narrower capacity improvement. Public portal materials document process design and controls but do not disclose current volume, error rate or internal cost for the later workflow. Those missing denominators prevent treating a plausible mechanism as a verified company-wide saving.

## A test through 2028

For invoices, a useful test would follow comparable documents from receipt to correct recording. It would count active time, exceptions, subsequent corrections and system maintenance cost. For support, it would follow enquiries from arrival to accepted resolution, including transfers and reopenings. Owners should agree criteria before comparing and retain cases the tool could not handle.

A favourable result should hold as case mix changes and full costs are included. If touchless invoices rise while costly corrections also increase, the initial rate needs review. If routing is faster but the specialist queue grows, the customer may wait just as long. Expansion depends on both measures and on who receives the additional work.

Follow-up should establish a review date and an owner responsible for deciding whether to expand scope. A favourable test with familiar suppliers may need repeating when new formats are introduced. In support, expansion to another category may increase requests requiring specialists. Recording those transitions shows where benefit persists and where costs change. The final decision can retain automation in groups where it works and maintain additional review elsewhere until sufficient evidence is available.

A pilot needs a comparison that remains viable. If templates improve during the period, the baseline should reflect that improvement or explain why the old one remains. For support, manual assignment review may serve as an alternative while volume is manageable. Expansion should consider expected volume and the cost of maintaining each option. Recording the decision and assumptions allows evaluation to be repeated when suppliers, customers or available tools change.

Expansion to another team should retain a pre-adoption baseline and a follow-up window long enough to observe corrections. When document or enquiry mix changes, comparison by group helps establish which results persist. The owner can define cost and error limits for each group in advance. A favourable decision for one set allows expansion there while others remain under investigation. This sequence turns an initial estimate into a decision that can be revisited with operational evidence.

[Explore all company analyses](../index.md)
