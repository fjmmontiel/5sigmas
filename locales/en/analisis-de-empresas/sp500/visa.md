---
title: Visa · How it uses AI
seo_title: "Visa AI use cases in risk scoring and B2B payments"
description: Assess risk before authorization · Execute previously approved B2B invoice payments
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "Visa supplies the risk signal and the issuer decides whether to authorize."
  - "The buyer approves the invoice before the agent pays it."
  - "The effect on collection time remains unmeasured."
---

# Visa · How it uses AI

{{ include_html("snippets/analisis-de-empresas/sp500/visa/laboratorio.html", anim_shell="on") }}

**Research cutoff:** December 21, 2026.

## An authorisation and an invoice

A purchase reaches the issuer with a decision pending. The merchant has requested authorisation and the issuer must assess risk before responding. Visa Advanced Authorization provides a transaction risk signal. The issuer retains the decision. Visa estimates that the tool helped prevent about &#36;27 billion in fraud in 2022. This historical figure is the company's estimate. It does not identify the net benefit received by each participant. [Visa · historia de IA](https://corporate.visa.com/en/sites/visa-perspectives/innovation/thirty-years-of-ai-and-counting.html)

<figure>
  <img src="/assets/images/visa/visa.jpg" width="1280" height="917" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Former Visa headquarters at 900 Metro Center Boulevard, Foster City">
  <figcaption>Visa’s former Foster City headquarters in 2023. Historical context for the payments analysis.<br><small><a href="https://commons.wikimedia.org/wiki/File:900_Metro_Center_Boulevard.jpg">Coolcaesar · Wikimedia Commons</a> · 2023-07-04 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

In October 2026 another payment followed a different route. An approved business invoice could be paid through a BILL agent in the portal of a supplier using Billtrust. Visa provided trust and control capabilities. The partners reported end-to-end transactions during the pilot. The buyer had approved the invoice before execution and the supplier retained its acceptance conditions. [Visa, BILL y Billtrust · piloto](https://investor.visa.com/news/news-details/2026/Visa-BILL-and-Billtrust-Launch-First-Live-Pilot-for-Trusted-AI-Agent-Payments-Between-Buyer-and-Supplier-Platforms/default.aspx)

{{ include_html("snippets/analisis-de-empresas/sp500/visa/recorrido.html", anim_shell="on") }}

Both cases draw on the network, but the economic work differs. The first requires a timely, correct decision. The second requires completing an instruction already approved and recording the outcome. A pilot announcement does not yet measure payment frequency or cost per invoice. The analysis needs to follow the payer, the recipient and the service provider through the process.

The testable hypothesis is that a signal improves expected loss at an acceptable acceptance rate. For the pilot, the hypothesis is that less work on repeated payments offsets integration and exceptions. Each needs a different counterfactual. The first requires a comparison of risk decisions. The second can be tested against the manual process or conventional automation.

The unit of analysis changes with the decision. In authorisation, each attempt can receive a response and later a dispute. One purchase may generate several attempts, so authorisation counts and purchase counts differ. Comparisons should link related attempts and preserve decision time. For invoices, the unit can be the invoice through accounting closure. Partial payments or returns prevent a simple equivalence between an instruction and a resolved invoice. This distinction determines which work belongs in the later calculation.

A network service customer may be a financial institution while a consumer experiences the outcome at the merchant. Network speed covers only part of the wait. The issuer response and merchant interface also affect the experience. The business pilot involves accounts payable and receivable teams. Each may use a different clock. Define start and finish before adding minutes or attributing an improvement to a participant.

Consider the allocation in a concrete case. A merchant receives a purchase and requests authorisation. The issuer can use the signal in its decision. If the purchase is approved and later disputed, final cost depends on resolution. To establish value, compare losses and legitimate sales with an equivalent prior policy. The nominal purchase amount alone cannot resolve the calculation. The party paying for the service may differ from the party bearing the loss.

When customers retry after a decline, the first attempt need not equal a lost sale. Margin evaluation should observe whether the sale is recovered and through which channel. The same caution applies to recovered disputes. Economic assumptions depend on the observation horizon and the extent to which subsequent outcomes can be linked.

## What a risk signal measures

Visa describes predictive AI use since 1993. A risk signal arrives within the authorisation flow and helps the issuer assess a transaction. Latency matters because the response must arrive while the customer waits. The score alone does not determine final loss. Issuer policies, available information and subsequent merchant decisions also matter. [Visa · VAA](https://corporate.visa.com/en/solutions/visa-protect/insights/ai-fraud-detection.html)

Evaluation needs to count approved fraudulent purchases and rejected legitimate ones. The former generate losses and investigation costs. The latter can lose sales and damage the customer relationship. The mix of costs depends on the business and who bears them. A threshold change can alter the balance even if the model remains unchanged.

The 2022 estimate has limited scope. Visa says VAA helped prevent about &#36;27 billion in fraud. The wording indicates a contribution within a decision system. The publication supplies neither a comparable group without the signal nor a reconciliation to booked losses. It also does not give the value of legitimate purchases that may have been declined.

A useful comparison would hold merchant categories, channel and period consistent. It would measure realised losses after disputes mature, legitimate approvals and review costs. Independent sampling can help estimate errors where subsequent outcomes are uncertain. The design must respect existing controls and document simultaneous policy changes.

Retrospective analysis faces selection. Approved purchases can generate observable disputes, while many declines lack a later outcome. Comparing only recorded losses on approvals can favour restrictive policies even when they lose legitimate sales. Reviewed samples and explicit uncertainty help assess that effect. Results depend on dispute maturation and changes in buyer and merchant behaviour.

The &#36;27 billion figure concerns fraud Visa estimates it helped prevent. A suspicious transaction may encounter multiple controls along its route. Adding estimates for each control could count the same amount several times. Marginal attribution requires defining what would have happened with other controls present and the additional signal absent. Nominal value also need not equal the final loss borne by an institution after recoveries.

Authorisation infrastructure has a bounded purpose. A signal can arrive on time and add little if another condition already determined the decision. Service availability and signal quality need separate measurements. A trial should record the share of decisions where information changes the outcome as well as latency. Marginal value depends on that difference and the costs of the changes. Public figures do not establish this contribution for each issuer.

Net loss can differ across issuers with different portfolios. An aggregate comparison needs stable weights and a category breakdown. If the mix changes, the mean can improve even when each category stays unchanged. Retain group results and explain which population the average represents.

Visa describes [fraud scoring](https://www.visa.com/en-us/thought-leadership/risk-fraud/what-is-fraud-scoring) separately from its [authorisation solutions](https://www.visa.com/en-us/solutions/fraud-management/payment-authorization). An issuer can use the same score to request an extra check or decline a payment. To estimate the cost of that choice I would follow retries by the same shopper at the same merchant. Recovering the sale minutes later changes both the commercial loss and the support workload.

## A signal does not approve the payment

Visa estimates that Visa Advanced Authorization helped prevent $27 billion in fraud in 2022. The page also describes issuers’ role in authorising payments, but does not provide the decision-level detail connecting a risk signal to confirmed fraud. [Visa summarises its use of AI in payments](https://corporate.visa.com/en/sites/visa-perspectives/innovation/thirty-years-of-ai-and-counting.html); the amount is an aggregate corporate estimate, not demonstrated net savings for each participant.

{{ include_html("snippets/analisis-de-empresas/sp500/visa/umbral-operativo.html", anim_shell="on") }}

For an individual purchase, the network may provide a signal while the issuer retains the decision to approve or decline based on its customer relationship and controls. The outcome must then be established. A decline can stop a fraudulent attempt, but it can also prevent a legitimate purchase. An approval does not by itself prove a transaction is legitimate. Risk-tool performance therefore needs later observation and an adjudication reference.

The chart presents one hundred hypothetical issuer decisions. Each scenario counts declined transactions and, within the same cohort, declines that a later review confirmed as fraud. The unconfirmed difference should not automatically be labelled a false decline: some cases may not have been investigated. The unit is transactions in a sample with follow-up and consistent classification rules. None of these counts is a Visa-published rate.

If ten payments are declined and seven are confirmed as fraud, the team has three decisions to review before assigning them an experience cost. In another scenario, five of six declines are confirmed. A smaller difference may look better, but only if follow-up coverage and transaction mix are comparable. The scenarios do not prove causation and exclude fraud that may have passed among approved transactions.

The analyst should trace the signal, issuer decision, cardholder claim and final investigation outcome separately. Measuring false declines requires linking declines to a valid resolution source, such as verified retries or classified claims, without assuming that a complaint equals fraud. Measuring prevented fraud also requires an explicit counterfactual rule: what would have happened to the same transaction without the intervention.

The economic comparison should add confirmed fraud avoided and subtract review, shifted losses, legitimate purchase abandonment and intervention cost. Segment by channel, merchant, amount and customer type, and compare with a population or period using equivalent rules. If confirmed fraud falls while legitimate declines and retries rise, the policy may destroy value. If detection holds and false declines fall against a comparable control, the issuer can consider broader use. Visa’s aggregate estimate does not answer that local decision.

## Paying an approved invoice

In the B2B pilot, an approved invoice is the entry condition. The buyer decides to pay and the BILL agent can execute an eligible payment in the supplier portal. Billtrust provides the portal context and Visa the trust capabilities described by the partners. Execution should match the approved instruction and produce a reconcilable confirmation.

The previous process required manual work in the portal. Automating execution can reduce switching between applications and repeated entry. It can also create work when an invoice has discrepancies or the portal rejects an instruction. Relevant time includes resolving exceptions and confirming reconciliation. A successful demonstration establishes a complete path and leaves its frequency open.

The supplier retains acceptance rules. Participants’ interests can differ. The buyer wants less work and control over payments. The supplier wants identifiable, timely collection. Visa may earn revenue on applicable transactions or services. Moving a payment from another Visa route may add little incremental volume. The distribution of benefits depends on agreements and the previous route.

The economic test should record eligible invoices, completed payments, exceptions and duplicate payments avoided or corrected. Distinguish invoices already paid by card from those changing channel. Earlier payment may improve supplier working capital and increase the buyer’s funding need. That effect requires actual dates and commercial terms.

An invoice can carry previously agreed payment terms. Correct execution respects amount, supplier and authorised date. Faster payment has no automatic value if it advances a cash outflow the buyer needed to defer. Reconciliation adds another dimension. The supplier must match receipt to invoice and handle differences. Recording both sides’ time helps detect whether reduced accounts-payable work becomes additional accounts-receivable work.

Conventional automation is a relevant comparator when invoices have stable formats and known rules. An evaluation can separate that group from cases with variable portals and exceptions. The agent would need to justify additional cost where rules require more maintenance or intervention. Trials must also count exceptions returning to the manual process. A fast route with many returns can cost more per invoice ultimately closed.

Consider an invoice already approved in the buyer’s system. Payment must follow the approved instruction, reach the right supplier and connect to the accounting record. A discrepancy needs a resolution path. Time on that path belongs in cost. The pilot announcement reports completed transactions and leaves open the share of invoices requiring later intervention. That share is essential when estimating a stable operating cost per closed invoice.

An invoice identifier allows resolution to be followed across interactions. Partial payments, returns and corrections require explicit accounting rules. The operational indicator may count payments while the economic indicator counts closed invoices. Maintaining both series helps explain differences between activity and resolved work.

## What the test demonstrates

Visa presented a shopping study involving 22 models from 12 labs and 15 scenarios. Some 42.8% of test runs failed. The result concerns shopping selection in controlled scenarios. The population of models and scenarios limits interpretation. A laboratory shopping failure rate does not describe the rate of fraudulent or failed payments on the network. [Visa · benchmark](https://investor.visa.com/news/news-details/2026/Visa-Releases-First-of-Its-Kind-Industry-Benchmark-for-AI-Shopping-Almost-Half-of-Test-Runs-Fail/default.aspx)

Shopping selection and the invoice pilot measure different tasks. Choosing a product from an open request requires interpreting preferences. Paying an approved invoice starts with a more specific instruction. Both tasks may require confirmation and exception handling. Transferring the percentage from one to the other would produce an estimate without comparable evidence.

{{ include_html("snippets/analisis-de-empresas/sp500/visa/avisos.html", anim_shell="on") }}

In November Agentic Ready reported more than 140 initial acceptance participants and over 175 issuers in 45 markets. These are participants in a readiness and testing programme. An institution can participate without yet processing material commercial volume. The corrected release is the reference for these figures. Volumes and stable cohorts would help assess actual adoption. [Visa · Agentic Ready](https://investor.visa.com/news/news-details/2026/CORRECTING-and-REPLACING-Visa-Expands-Agentic-Ready-to-Help-Scale-Trusted-AI-Commerce-Globally/default.aspx)

Network activity provides scale context. Visa processed 281 billion transactions in fiscal 2026. The year ended on September 30. The figure covers the network and precedes the October pilot announcement. It is not a denominator for agent-payment penetration. The filing does not provide a separate revenue series for that channel.

The shopping benchmark uses prepared scenarios to observe model responses to purchase requests. Scenario differences matter when interpreting the aggregate percentage. A task with explicit constraints may behave differently from one with incomplete preferences. Test composition influences the mean. Applying the result to a specific service would require the real task distribution and criteria used to declare a run correct.

Agentic Ready includes acceptance participants and issuers with different roles. One participant may validate readiness to receive instructions while another studies payment authorisation. Markets are not units of transaction volume either. Progress would be clearer with eligible and completed operations under a stable definition. Adding institutions can broaden coverage without yet changing average usage per participating institution.

A sample of shopping tests has success criteria set by its design. A business invoice has contractual terms and an accounting state verifiable after payment. The benchmark task mix does not automatically represent the commercial pilot mix. An applicable estimate would require real requests grouped by type and outcomes measured over a comparable period. Agentic Ready participation figures cannot substitute for those outcomes either.

A demonstration provides evidence of technical feasibility under its conditions. A representative sample provides information about frequency and dispersion. Both are useful at different stages. Budgeting a recurring operation also requires workload during peak demand and incident resolution times.

## From activity to revenue

Visa’s 10-K records &#36;45,903 million of net revenue in FY2026. The filing attributes growth primarily to cross-border volume, processed transactions and nominal payments volume, partly offset by higher client incentives. These drivers affect the whole network. The filing does not allocate revenue to the two cases examined. [Visa · 10-K FY2026](https://www.sec.gov/Archives/edgar/data/1403161/000140316126000134/v-20260930.htm)

{{ include_html("snippets/analisis-de-empresas/sp500/visa/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/sp500/visa/escala.html", anim_shell="on") }}

Fraud avoided is also different from Visa revenue. Losses are distributed among participants according to transaction type and agreements. A risk service may be separately priced or part of a broader commercial relationship. Estimating Visa’s contribution requires incremental revenue, service costs and associated incentives. Public figures do not provide that bridge.

For the B2B buyer, time savings can release capacity without reducing headcount. For the supplier, identifying a payment can reduce reconciliation work. Joint measurement should avoid counting a financing transfer as new benefit. Each company can measure its own cost and document effects falling on the other. Expansion also depends on integration cost.

Network revenue can grow even if a pilot adds no new transactions. Channel attribution requires genuinely incremental volume and net revenue per transaction after incentives. Support and risk costs may increase too. Comparison with previous routes distinguishes migration from additional activity. Consolidated accounts alone cannot answer that question.

Network revenue reflects services and activity much broader than the pilot. A transaction can generate different revenue components depending on route and characteristics. Client incentives reduce reported net revenue. Multiplying invoice value by a generic merchant rate would therefore be a weak estimate. Incremental analysis needs net revenue applicable to the specific route and volume that would not otherwise have passed through Visa.

Payments volume and processed transactions are not interchangeable. The former sums monetary values and the latter counts operations under Visa’s definitions. A mix with larger invoices may raise value without a proportional increase in transaction count. Margin analysis needs both measures and service costs. Currency and geography can influence comparisons between periods.

In the annual filing, client incentives reduce reported net revenue. A new relationship can increase volume and require additional incentives. Channel valuation depends on margin after those terms and service operating cost. If the same payment previously used Visa through another route, counting its full amount as new activity would overstate the effect. Comparing previous routes helps estimate the incremental portion. The filing does not publish that split for the pilot.

A contribution estimate can bridge incremental volume to net revenue and cost. First identify operations that would have used another network or channel. Then apply the relevant economic terms. Finally subtract additional support, processing and other costs. The result depends on the specific contract and transaction mix.

## Two economic tests

For a hypothetical risk test, assume one million purchases per month. An improvement avoids 80 additional losses of &#36;60 each. Gross benefit is &#36;4,800. If it also causes 100 additional legitimate declines costing &#36;25 and the service costs &#36;2,000 monthly, the balance is &#36;300. These figures are editorial assumptions and are not Visa results.

With 120 additional legitimate declines the balance falls to −&#36;200. Break-even is 112 declines with the other assumptions fixed. Cost per decline represents margin and friction valued by the participant, not the full purchase amount. If loss allocation changes, repeat the calculation for each company. Decisions require mature losses and an equivalent comparison.

{{ include_html("snippets/analisis-de-empresas/sp500/visa/coste.html", anim_shell="on") }}

## The cost of processing an invoice

For the pilot, assume 5,000 monthly invoices, four net minutes recovered per invoice and &#36;30 per hour. Capacity is worth &#36;10,000. With &#36;8,000 incremental cost, the balance is &#36;2,000. If only three minutes are recovered, value is &#36;7,500 and the balance −&#36;500. Break-even is 3.2 minutes per invoice under these assumptions.

{{ include_html("snippets/analisis-de-empresas/sp500/visa/resultado.html", anim_shell="on") }}

Net time must deduct reviews, incidents and reconciliation. If released hours go unused, capacity value can exceed realisable financial savings. Cost should include integration, support and incremental payment expense. A rules-based alternative may achieve some of the same result. The trial should compare cost per closed invoice under equivalent conditions.

The risk example changes sign as legitimate-decline cost rises. If lost margin differs across merchants, the same count of declines has a different value. Net fraud loss after recoveries may vary too. A useful sensitivity changes these assumptions separately. The threshold belongs to the selected participant and period. Decisions require mature outcomes and comparable categories.

Invoice capacity savings depend on how many requests finish without later work. Suppose gross minutes are recovered in the portal and some return as review. The balance must use minutes after that review. Fixed integration costs weigh more heavily at low volume. If volume changes, break-even must be recalculated. Compare invoices of the same type and complexity.

For the risk test, value avoided fraud, legitimate purchase margin and service cost separately. An avoided loss might otherwise have been partly recovered. Incremental value depends on what would have happened without the change. For invoices, measure time to closure and exception cost separately. Both examples change sign when an assumption crosses its threshold, making them testable against internal data. These are illustrative calculations and cannot be treated as Visa’s realised savings.

The risk scenario assumes all 80 cases represent additional losses avoided. If some would have been stopped by another control, incremental value falls. With 70 cases at &#36;60, holding 100 declines and &#36;2,000 cost constant, the balance becomes −&#36;300. The test needs to identify this overlap before attributing the result.

## Visa measures the signal before the payment

Visa’s fraud tools and agentic-commerce pilots operate at different points in a payment. A card authorization system scores transactions in milliseconds, while an agentic invoice pilot initiates an already approved business payment through a supplier portal. [Visa’s fraud-detection description](https://www.visa.com/en-us/solutions/fraud-management/fraud-detection) explains real-time scoring. [The 2026 CEO letter](https://annualreport.visa.com/chairman-and-ceo-message/default.aspx) says nearly 50 AI partners are live with Visa Intelligent Commerce but also notes agent transactions remain small relative to Visa’s business. The decision is to separate established fraud scoring from early agent payment volume instead of blending them into one adoption claim.

At token provisioning, [Visa Provisioning Intelligence](https://www.visa.com/en-us/products/visa-provisioning-intelligence) returns a two-digit risk score to an issuer, and Visa says it detects fourteen times more fraud than requestor scores. That is a company-reported comparison, not a universal loss-reduction result. The mechanism can help an issuer distinguish legitimate wallet setup from compromised credentials before a token is usable. The alternative is existing issuer rules or a more restrictive challenge. Test value by measuring confirmed fraud, false positives and customer abandonment by issuer and channel, with consistent definitions and observation windows.

[Visa’s card risk-model page](https://www.visa.com/en-us/products/visa-risk-models-cards) describes a layered path through tokenization, authentication and authorization. [Visa Token Service](https://usa.visa.com/dam/VCOM/global/products/documents/visa-token-service-fact-sheet.pdf#page=2) replaces a primary account number with a digital credential that can be constrained by device or merchant. These controls explain why one risk score does not own the whole decision. If a score blocks a valid customer, downstream calls and disputes matter. If tokenization limits credential exposure, measure that risk reduction without treating an issued token as a prevented fraud event.

Agent payments add identity and permission questions. [Visa’s third-party-agent registration program](https://partner.visa.com/site/programs/third-party-agent-registration.html) asks payment-service providers to clarify processing flows and register through a Visa client sponsor. [The Trusted Agent Protocol](https://corporate.visa.com/en/sites/visa-perspectives/newsroom/visa-unveils-trusted-agent-protocol-for-ai-commerce.html) describes signals that help identify an authorized agent. These mechanisms support an auditable boundary but do not prove the purchase is in the buyer’s interest. Buyer approval, spending limit, merchant, amount and final receipt should remain visible. Manual portal payment is slower but already has a human confirmation point.

The business decision is to let agents execute narrow, pre-approved payment tasks while retaining issuer authorization and exception handling. Compare cost per correctly completed invoice with a matched manual process. Include failed authentication, duplicate payment, supplier rejection, support and fraud review. Keep invoice initiation separate from network risk signals because they use different denominators. Visa’s public statements describe controls and partnerships but disclose no pilot transaction count or net savings. A wider claim should wait for a cohort with conversion, loss and error rates, not only partner count.

A fair test should cover ordinary and adversarial behavior. Use a fixed period and include altered payee details, changed invoice amounts, replayed requests and legitimate corrections. Track whether the agent can be stopped, whether the issuer sees its identity and whether the business can reconstruct authorization. Risk scores are inputs, not proof a control worked in every segment. If false declines rise or suppliers repeat work, the manual route may remain cheaper and safer for that category. Expansion should follow results by payment type rather than extrapolate from token provisioning to all agentic commerce.

## Governance and conditions for expansion

Future evaluation needs to separate participation, volume and outcome. Programme participants indicate interest or readiness. Completed transactions show usage. Resolution cost and losses show economics. Expansion can advance in one dimension while others remain unmeasured. Stable definitions would allow period comparisons and reveal shifts in transaction mix.

Through 2028, convincing evidence would be a series of recurring agent payments with correct execution, exceptions and cost comparable to the prior process. For risk, it would be an evaluation showing losses and acceptance in equivalent populations. Pilot figures and the historical estimate serve different purposes. Neither currently allows an isolated contribution to Visa profit to be calculated.

An expansion decision should be reversible if quality deteriorates. Teams need to observe late exceptions and complaints and attribute them to the version that originated the payment. Monitoring costs belong in the economic case. The hypothesis is refuted if total work or losses exceed the expected improvement. Public information makes the test definable while leaving its outcome open.

Periodic review needs owners for each data item. The issuer can observe decisions and disputes; the merchant knows some lost margin and completed purchases. The network can aggregate measures within its scope and maintain consistent definitions. In the pilot, buyer and supplier need to reconcile identifiers and amounts. Shared information requires appropriate access limits. An unowned discrepancy can remain open and consume expected savings.

An expansion decision should set criteria before observing results. The team can require losses to remain within an agreed limit and cost per resolution to fall. For the pilot it can require reconciled payments and a tolerable exception ceiling. Each criterion needs an observation window and a response to failure. Without those conditions, a favourable demonstration can be repeated without resolving the economics of the whole process.

A careful expansion retains the ability to stop a route when reconciliation errors or deteriorating quality emerge. Review should include payments that look correct at execution and return later. Owners need to distinguish model changes, commercial terms and customer mix. Recording version and period supports investigation. Sustained improvement requires results to remain favourable when those late incidents are included.

Finance should distinguish realised savings, available capacity and future cost avoidance. Each requires different evidence. Fewer hours may absorb growth without reducing current expense. Recording the capacity decision makes it possible to review whether the expected benefit materialised.

Expansion requires clear owners. The issuer governs its authorisation decision and should monitor risk and acceptance outcomes. Visa can assess service quality and availability within its scope. The buyer approves the invoice and remains responsible for its instructions. The supplier defines acceptance conditions. Execution and reconciliation records support discrepancy investigation without assigning all responsibility to one actor.

[Explore all company analyses](../index.md)
