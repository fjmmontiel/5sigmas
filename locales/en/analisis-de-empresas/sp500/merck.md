---
title: Merck (MRK) · How it uses AI
seo_title: "Merck (MRK) AI use cases in regulatory assessments with CAKE"
description: What Merck sells and where efficiency matters · CAKE · Preparing a regulatory assessment
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "CAKE suggests markets and obligations with references."
  - "MANTIS brings together data from manufacturing sources."
  - "Time to approval includes human review."
---

# Merck & Co. · A change needs regulatory assessment

{{ include_html("snippets/analisis-de-empresas/sp500/merck/laboratorio.html", anim_shell="on") }}

## A change needs regulatory assessment

An owner receives an internal change proposal. Before deciding how to handle it, she needs to identify affected markets and notification obligations requiring review. Information is distributed across documents and systems. She can search manually or consult a tool suggesting references. She retains the decision and needs to justify it. This scene is hypothetical. It separates time to find information from time to complete an approved assessment, with consequences for schedules and costs.

<figure>
  <img src="/assets/images/merck/merck.jpg" width="960" height="670" style="width:100%;max-width:960px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Exterior of Merck Research Laboratories in South San Francisco">
  <figcaption>Merck Research Laboratories in South San Francisco in 2021. Corporate context for the research analysis.<br><small><a href="https://commons.wikimedia.org/wiki/File:Merck_Research_Laboratories.jpg">Coolcaesar · Wikimedia Commons</a> · 2021-10-10 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

Merck & Co., known as MSD outside the United States and Canada, describes two business initiatives. CAKE helps prepare change assessments. MANTIS integrates manufacturing data for teams to consult indicators. The first concerns files and obligations. The second facilitates access to plant information. The data platform has its own costs and outcomes. Better infrastructure performance alone does not demonstrate improved regulatory decisions or output.

{{ include_html("snippets/analisis-de-empresas/sp500/merck/recorrido.html", anim_shell="on") }}

The business decision is how much work is avoided without losing coverage of obligations or data quality. A faster file may need later corrections. An indicator available in seconds may use incomplete data. Follow each result to the decision it supports. Figures published by the technology partner provide signals of reach and performance of particular stages. The economic test uses its own assumptions and keeps quality, cost and regulatory status separate.

## CAKE suggests references for review

AWS describes the Change Assessment Knowledge Engine as using language processing and a graph of relationships between products, markets and obligations. For a proposed change, it suggests information relevant to the specialist. The owner checks references and decides which assessment is required. The case published in 2021 describes support for that task. It does not establish automatic change authorisation or publish a regulatory error rate. [AWS case, CAKE](https://aws.amazon.com/solutions/case-studies/merck/)

{{ include_html("snippets/analisis-de-empresas/sp500/merck/avisos.html", anim_shell="on") }}

AWS reports reductions of up to 90% in assessment duration and 30–70% in manual effort per assessment. Elapsed duration and work hours are different measures. The maximum need not represent a typical case. The source does not provide a time distribution, comparable sample or omission rates. A sustained improvement would require files with comparable complexity, markets and acceptance criteria. The case results cannot establish annual savings across the portfolio.

A proposal may affect several markets with different requirements. Suggestion quality depends on current relationships. An old reference may have been correct for an earlier change and cease to apply to the current request. The reviewer needs jurisdiction, version and effective date. If scope data is missing, the system should support clarification. A traceable record helps reconstruct the decision when an obligation changes or an omission is discovered.

Comparison with conventional search should include the work of maintaining the obligations register. An expert can find references through search and filters when the register is well organised. CAKE may reduce work linking dispersed documents. The test needs to observe both methods using the same available information. If a new register improves both, separate that effect from model suggestions. The relevant outcome is a correct, reviewed assessment with references needed to defend it.

A CAKE test could start with the same change and two files. The US reviewer would consult [FDA guidance on post-approval changes](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/changes-approved-nda-or-anda) and the European reviewer the [EMA procedure](https://www.ema.europa.eu/en/documents/regulatory-procedural-guideline/european-medicines-agency-post-authorisation-procedural-advice-users-centralised-procedure-document-tracked-changes_en.pdf#page=15). Retaining the market, version and section retrieved would distinguish an obsolete reference from a misreading of the current rule.

## The suggestion before approval

Merck and AWS describe CAKE as a tool that identifies markets and regulatory requirements affected by a change proposal. [The 2021 case study](https://aws.amazon.com/solutions/case-studies/merck/) says recommendations link to regulations and an internal repository, while a scientist performs the assessment. A change affecting two markets can trigger different rules.

{{ include_html("snippets/analisis-de-empresas/sp500/merck/umbral-operativo.html", anim_shell="on") }}

A change to a raw material or process is not assessed in the abstract. The owner needs to know which product, site and market are affected, and which rule requires notification or approval. CAKE may help locate references; it does not authorise implementation. Scientific and regulatory review retains the decision and its trace.

The chart uses two hypothetical markets with requirements detected by the engine and references confirmed through review. In the first state, 8 of 10 references are validated and two remain to search. In the second, six are validated and four remain pending. In the third, only three are validated: the assessment should not close or the product change proceed until the other seven are resolved.

Confirmation requires checking each link against current rules, jurisdiction, product and effective date. The analyst must distinguish a reporting obligation from prior approval. If the graph returns a rule from another market or an obsolete version, the cost may be a delayed lot or an unauthorised change. Link accuracy alone does not measure regulatory safety.

A file-level test would retain the proposal, markets, suggested references, rule version, corrections and final decision. It would measure assessment hours, omitted references, false matches and returned changes. Time should only be compared across files of similar complexity. AWS’s maximum reduction was from its pilot and cannot be transferred to a full portfolio.

The next step depends on the share verified. At 8/10, the team can continue with bounded review. At 6/10, it should expand manual search and correct market data. At 3/10, reject the automated recommendation and rebuild the regulatory map. Waiting costs extra work; proceeding on a wrong rule can cause a deviation and regulator notification.

The corporate case supports an assistance function and pilot outcomes reported by AWS. It does not establish uniform accuracy or current deployment across markets. Regulatory decisions remain human-owned. The hypothetical visual shows where to stop when a suggested reference fails jurisdiction and validity checks.

## MANTIS brings indicators to teams

AWS described MANTIS as Merck’s manufacturing data platform. Material presented by Merck in 2025 puts integration at more than 120 systems and external sources, with over 3,000 users. Visual Factory uses data to display indicators and standardise shop-floor tracking. The figures describe platform sources and users within the presentation’s scope. They do not count improved decisions or daily active users. An integrated platform can also serve conventional dashboards. [Merck, Visual Factory, 2025](https://pages.awscloud.com/rs/112-TZM-766/images/Merck_Visual%20Factory%20%2B%20Mantis.pdf?sc_channel=el&trk=c54c8a78-0ce2-4eb5-871a-b66412a6df94&version=1#page=9) · [AWS, manufacturing session](https://aws.amazon.com/blogs/industries/manufacturing-track-highlights-from-the-aws-life-sciences-symposium-2025/)

AWS reported 50% lower operating costs and triple performance relative to the previous on-premises platform. The comparison concerns platform migration. The source does not attribute the reduction to an AI model or to unit manufacturing cost. Interpretation requires knowing which workloads and costs each environment included. A volume or scope change alters the result. Migration cost and subsequent operating cost belong to different periods. [AWS, platform comparison, p. 16](https://d1.awsstatic.com/psc-digital/2024/gc-a4hcls/ls-data-innovation-ebook/The-life-sciences-guide-to-AI-driven-innovations.pdf#page=16)

A plant team can consult an equipment effectiveness indicator and decide which deviation to investigate. Value depends on consistent definitions of operating time, downtime and quality. If two plants classify a pause differently, comparison can flag a non-existent problem. Owners need to return to the source and know when it was updated. A timely indicator may reduce manual collection even when the final decision needs more investigation. Measure time to a validated indicator and work correcting data.

## From data to an authorised decision

Source integration has initial and recurring costs. A new system may use different codes or change update frequency. The owner needs to check that mappings remain correct. Record load failures, late data and resolution time. A view working in a demonstration may require continuing support to remain reliable. Economic comparison should include these costs alongside infrastructure, licences and user work. Dashboard availability is a necessary condition for use.

Data quality requires distinguishing absence of activity from absence of observation. A line with no records may be stopped or disconnected. If the dashboard treats both as zero, the indicator may be distorted. An explicit incomplete-data state allows a check. Decision owners need the time scope and sources of each measure. An audit can reconstruct an indicator from sampled records and compare it with the source system. Query count does not establish that these checks occurred.

For CAKE, regulatory references need update owners. A policy change can alter the relationship between product, market and obligation. The tool should retain which version was used for each assessment. If a suggestion lacks sufficient support, the specialist can broaden search or request information. The workflow needs corrections and reasons recorded. A historical decision does not automatically become a valid reference in a new context. Governance should define exception review and tracking of source changes.

## What accounts and clinical status show

Merck recorded &#36;18,085 million in sales in Q3 2026 versus &#36;17,276 million a year earlier. Reported growth was 5%. The figure covers different businesses and markets. Keytruda and Keytruda Qlex sales were reported together at &#36;8,601 million. The commercial grouping does not identify CAKE or MANTIS effects. Estimating operational contribution requires eligible volume, costs and decision outcomes. Consolidated accounts establish scale while leaving technology attribution open. [Q3 results](https://www.merck.com/news/merck-co-inc-rahway-n-j-usa-announces-third-quarter-2026-financial-results-highlights-multiple-milestones-advancing-broad-diverse-pipeline/)

The US Keytruda label dated 2026 describes specific indications, including unresectable or metastatic melanoma. That authorisation concerns the presentation and conditions in the label. Other products or formulations require their own references. Assessing an industrial change does not establish a new clinical use. Better plant indicators do not demonstrate clinical efficacy. The cited technology cases identify no clinical study outcome attributable to those systems. The analysis is limited to business processes. [FDA, Keytruda label](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/125514s187lbl.pdf#page=1)

Change assessment costs include specialists, collection, review and corrections. Shorter duration may release capacity without lowering spending if staffing remains stable. The data platform has a different structure, with infrastructure, integration and support. Lower operating cost may appear in technology. The manufacturing account needs to demonstrate changes in work or loss per unit. Adding benefits requires avoiding duplication of shared costs and setting a common horizon. Each owner should validate the lines that would actually change with the decision.

## An economic test per reviewed file

Suppose there are 40 change files per quarter. Usual review takes 16 hours per file at €75 an hour. Four files subsequently need corrections at €1,200 each. Assistance takes ten initial hours per file and adds €16,000 in quarterly operating cost. In the central scenario six files need correction. These are hypothetical administrative-work assumptions, unrelated to Merck costs or outcomes. Both routes must meet the same review and obligation-coverage criterion.

{{ include_html("snippets/analisis-de-empresas/sp500/merck/coste.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/sp500/merck/escala.html", anim_shell="on") }}

Baseline cost is 40 × 16 × 75 + 4 × 1,200 = €52,800. The proposal costs 40 × 10 × 75 + 16,000 + 6 × 1,200 = €53,200. The loss is €400. With four corrections, proposed cost falls to €50,800 and saving is €2,000. With eight, cost rises to €55,600 and loss is €2,800. Mathematical break-even is around 5.67 corrections. The proposal needs five or fewer to save money under these assumptions.

The test should compare files equivalent in complexity, markets and reference availability. Record preparation, review and correction hours alongside elapsed time. Independent sampling can detect omitted obligations and obsolete references. A significant error may invalidate the route even with a positive balance. Follow corrections after approval. If savings disappear when that work is counted, reject the economic hypothesis. If they persist with stable quality, assess expansion by change type.

## A file retains decision context

The work unit can be a change proposal with defined scope. One proposal may affect several markets and require different reviews. Record markets assessed, complexity and documents consulted to measure work. Comparing simple assisted files with complex manual ones biases results. Assignment can be stratified by agreed categories. If a proposal changes during review, the record should identify the version assessed. Time spent on a discarded version belongs to the actual process cost.

The reference needs to distinguish current obligations from historical documents. An answer can find related text while missing a condition limiting its application. Reviewers need sufficient context to interpret the relationship. Record accepted and rejected references and reasons. A specialist-reviewed sample can estimate omissions among apparently complete proposals. Uncertain cases should follow a defined exception process. Maintaining the register and resolving exceptions belong in the comparison of methods.

A shorter duration may come from less waiting between teams. If active work stays constant, the effect may improve scheduling without releasing specialist hours. Measure both clocks. A file can await external authorisation outside the tool’s control. Record reasons for waiting to identify what changed. If a shorter deadline allows more proposals with the same staffing, capacity benefit depends on review demand. Lower expenditure requires an additional resource decision.

A specialist may use an obligations list without accepting every suggestion. Evaluation should observe changed judgements and added work. If the list contains many irrelevant references, review may take longer than conventional search. If it contains too few and omits obligations, speed is misleading. An independent sample can assess coverage and relevance against defined criteria. Retain differences by market and change type. Expansion needs quality limits alongside average cost.

## An indicator needs a shared definition

Overall equipment effectiveness combines availability, performance and quality dimensions. Calculation conventions may vary across plants. A planned stop may enter the denominator one way or be excluded another. Before comparing indicators, teams need agreed definitions and checks on calculation from source data. Visual Factory provides access to indicators, while validity depends on data traceability. A useful comparison can reconstruct a sample of results and record classification differences.

The platform allows access to integrated data, although each source may have different latency. An indicator updated from incomplete records can appear available yet be unsuitable for a decision. Show the cut-off time and flag missing sources. If teams must confirm each value manually, that work belongs to service cost. A test can compare time from request to validated indicator with the same sources available. Include failed loads and recovery episodes. Dashboard uptime differs from availability of correct information.

Migration valuation should separate transition cost from steady operation. The change may require running two environments for a period. It may also change support agreements and resources consumed. Operating-cost comparison needs equivalent workloads and service levels. Adding sources can increase total spend while cost per load falls. Owners can report total cost, processed volume and unit cost. AWS’s reported 50% does not establish an equivalent reduction in the entire manufacturing budget.

An indicator can prompt investigation without determining its outcome. Plant teams must check whether a deviation is real and which constraints affect action. A common view may shorten collection meetings while a decision still needs local work. Record time to validated indicator, time to decision and action executed. The three stages answer different questions. If the decision does not change, benefit may be less preparation effort. That benefit needs measurement through observed work rather than query counts.

## Comparing an expansion with the current system

A regulatory pilot can begin with reviewed historical files, retaining sources available at the original date. A later evaluation with new requests can observe policy changes and exceptions. Historical data helps detect known errors but may represent new cases poorly. Include infrequent files and review omissions with specialists. Agree the acceptance criterion before comparing times. High agreement with past decisions may conceal legitimate changes in interpretation. Human review can document those cases.

The economic test assumes correction cost covers additional work outside initial hours. A real application would link corrections to files to avoid duplication. If several people review the same exception, include their time. Sensitivity shows that one additional correction can change the balance when the initial difference is small. Greater volume may spread fixed costs while raising support needs. Before extrapolating, estimate which costs change with request count and complexity.

An infrastructure decision also needs an alternative. Keeping the existing system may require investment to cover more sources or users. Migration may add integration and training costs. Fair comparison uses the same horizon and availability requirements. Finance can separate technology expenditure from user capacity released. If users spend time on further analysis, identify work completed. Lower platform expense can be valuable without an immediate change in plant performance.

A market-level review may reveal errors concentrated in infrequent obligations. If the average improves while a relevant category worsens, expansion needs a specific decision. The owner can retain conventional review for that category and evaluate improvements on new samples. Coverage should include unprocessed requests and exception reasons. A tool can appear precise when it avoids difficult cases. Recording exclusions helps interpret results and retain authorised scope. Repeat comparison when sources or criteria change.

The platform may support more teams while governance workload grows. Adding a source requires agreement on ownership, updates and controls. A new definition can affect reports already used for planning. Maintain dependency records and communicate changes to owners. The cost of correcting a definition spans all affected views. Sustainable expansion needs capacity to resolve incidents and maintain consistent definitions. The number of connected sources describes reach and also a maintenance obligation.

The evaluation can separate suggestions accepted, rejected and added by the responsible person. The third group matters because it exposes obligations the system did not suggest. A high acceptance rate can coexist with omissions when specialists spend time finding them outside the tool. Recording that time and having a second reviewer examine a sample would make the comparison more informative.

The date of the source matters too. For each historical file, the team can retain the documentation available at the time and record which version each route consulted. Using information published later can give the tool an advantage it would not have had when the decision was made. Files with incomplete sources should appear as a separate category.

On the manufacturing platform, a similar comparison needs a definition of a useful query. Dashboard openings can rise when data arrives slowly and users refresh the page. A measure closer to the work would be the time between detecting a deviation and having enough information for the team to decide whether to investigate. That interval requires comparable timestamps.

A financial review can allocate shared costs using measured consumption and show fixed spending separately. A new plant may initially use spare capacity at low marginal cost. Once the capacity limit is reached, expansion may require additional investment. The decision changes with the time horizon and expected volume, so both belong alongside the result.

The 40-file example tests sensitivity to corrections. With four corrections on the assisted route, cost would be €50,800 and savings €2,000. With eight, cost would rise to €55,600 and savings would be negative by €2,800. Mathematical break-even occurs at about 5.67 corrections. With equal cost per correction, five still leave €800 in savings.

A decision rule can require savings and an omission limit set by the process owner before testing starts. If cost improves and omissions exceed that limit, the pilot needs review. When a rare obligation has significant consequences, a small sample may be insufficient to establish that risk is controlled. Expansion should retain a human review path and a way to stop the use of outdated references.

To select test files, the team can stratify by the number of affected markets and the type of change. A portfolio with many simple cases may yield a favourable average while complex cases account for most review hours. Reporting the volume and result for each group allows an estimate based on the expected workload mix. If that mix changes, the estimate needs updating.

The sample can also distinguish completed files from those still open. Measuring only files completed by quarter-end may exclude the slowest cases. A record of arrival date, status and approval date lets the team show pending volume alongside observed times. Comparing routes calls for the same cutoff date and a documented treatment of pending cases.

In a MANTIS expansion, finance can request one account per source added and another per indicator used. The first helps assess integration cost. The second shows whether maintaining data translates into useful queries. Both measures leave decision quality to be assessed separately. If several plants use an indicator, shared cost can be allocated under a documented rule and reviewed when consumption changes.

A stopping rule for the test can combine three observations. First, cost per approved file includes review and correction. Second, omissions are counted per file and classified by their importance to the process. Third, the team observes how much work remains pending at period end. If savings come from moving work to a later queue, the full cost will appear when those files close.

The pilot owner can define a correction before starting. A formatting change and an omitted obligation have different consequences. If both count as a €1,200 correction, the model loses sensitivity to severity. An expanded test should separate categories, use observed costs and apply an independent limit to significant errors. This can identify an economically favourable result that still requires deployment to stop.

## Merck links AI to change control

In April 2026, Merck announced a multiyear collaboration with Google Cloud that could be worth up to $1 billion. Its stated scope spans research, manufacturing, commercial work and corporate functions. That scale explains the decision to invest in a shared platform, but it does not show that an agent can approve a manufacturing change. [The Google Cloud partnership](https://www.merck.com/news/merck-and-google-cloud-partner-to-accelerate-agentic-ai-enterprise-transformation/) extends digitization across 75,000 employees. The specific case remains narrower: assemble evidence and prepare a change assessment so the accountable person can decide.

{{ include_html("snippets/analisis-de-empresas/sp500/merck/capital-publicado.html", anim_shell="on") }}

Merck says more than 80 percent of its workforce uses its proprietary AI platform. It also reports that supply-risk assessments after disruptions can be produced in under 30 minutes and that computer vision helps inspect vaccine vials and syringes. [Merck’s account of AI applications](https://www.merck.com/stories/5-ways-were-transforming-artificial-intelligence-into-impact/) describes a portfolio with distinct jobs. High adoption does not validate every regulatory output. A useful operating measure would be time to an approved assessment, alongside omissions, corrections and outdated references by change type.

Merck’s process-data enablement role identifies the sources a change assessment must connect. Historians, manufacturing execution, laboratory and ERP systems carry different signals about a batch and plant. [The Process Data Enablement role](https://jobs.merck.com/us/en/job/R417031) links these data with time-series analysis, batch investigations and predictive digital twins. The alternative is to gather documents and spreadsheets manually across systems. That can work for a small number of cases, but its cost rises across plants, products and markets. Integration helps only if it preserves context, units and each record’s version.

In its [tour of new US facilities](https://www.merck.com/stories/the-new-manufacturing-facilities-powering-our-us-growth/), Merck describes a combination of advanced robotics, automation and real-time data management. A sensor alert and a decision about a process run on different clocks. The latter requires the right records and somebody authorised to assess them. A pilot should measure how long the team takes to retrieve the evidence separately from the time the reviewer spends checking the file. If the minutes saved in retrieval are spent checking references, the time to approval will barely change.

Quality and traceability set the automation boundary. [Merck’s QMS governance role](https://jobs.merck.com/us/en/job/R425541) includes change control, deviation investigations, CAPA and computerized-system validation. [FDA process-validation guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/process-validation-general-principles-and-practices) calls for evidence that a process consistently produces quality from design through continued verification. [FDA data-integrity guidance](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/data-integrity-and-compliance-drug-cgmp-questions-and-answers) reminds teams that electronic records need cGMP controls. The sound decision is to automate retrieval and drafts while human owners retain approval, exceptions and document currency.

## Governance and signals through 2028

Regulatory decisions require access to authorised sources and traceable review. Specialists need to see the reference and its validity. An unsupported suggestion needs an exception route. Records should retain version, owner and reason under applicable retention rules. When a source is updated, review potentially affected open files. Tests should include uncommon markets and change types. Retrieval speed does not replace responsibility for approved review.

{{ include_html("snippets/analisis-de-empresas/sp500/merck/resultado.html", anim_shell="on") }}

In MANTIS, data owners should define indicators, permissions and quality controls. A source change may alter a historical series. Retain definition versions and document discontinuities. Users need to know data freshness and coverage. Service availability assessment should include load failures and recovery time. If a plant retains parallel spreadsheets because of low trust, reconciliation cost belongs in the full account. Useful adoption is observed in decisions supported by validated data.

Through 2028, strong evidence would combine time to approved assessment, omissions per file and full review cost. For the platform, cost per validated load, time to indicator and use in decisions matter. Comparisons should retain equivalent workloads and periods. Infrastructure change can improve performance without changing plant work. A new policy can alter assessment time without a model change. Recording these changes helps revisit attribution. Expansion can be limited to areas with sustained quality, coverage and economic balance.

## Sources and scope

[AWS and Merck, CAKE case study](https://aws.amazon.com/solutions/case-studies/merck/)

[Merck, Visual Factory and MANTIS (2025)](https://pages.awscloud.com/rs/112-TZM-766/images/Merck_Visual%20Factory%20%2B%20Mantis.pdf?sc_channel=el&trk=c54c8a78-0ce2-4eb5-871a-b66412a6df94&version=1#page=9)

[AWS, life sciences symposium (2025)](https://aws.amazon.com/blogs/industries/manufacturing-track-highlights-from-the-aws-life-sciences-symposium-2025/)

[AWS, AI innovation guide, p. 16](https://d1.awsstatic.com/psc-digital/2024/gc-a4hcls/ls-data-innovation-ebook/The-life-sciences-guide-to-AI-driven-innovations.pdf#page=16)

[Merck, third-quarter 2026 results](https://www.merck.com/news/merck-co-inc-rahway-n-j-usa-announces-third-quarter-2026-financial-results-highlights-multiple-milestones-advancing-broad-diverse-pipeline/)

[FDA, 2026 Keytruda label](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/125514s187lbl.pdf#page=1)

**Research cutoff** 21 December 2026. Scenes and simulations are hypothetical.

[Explore all company analyses](../index.md)
