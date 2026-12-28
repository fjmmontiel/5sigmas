---
title: Johnson & Johnson · How it uses AI
seo_title: "Johnson & Johnson AI use cases in clinical trial sites and inventory"
description: Prioritize clinical trial sites · Inform inventory and distribution decisions
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "Clinical teams assess whether candidate sites are viable."
  - "Agent Alpha brings planning and distribution data together."
  - "Site activation time and stock levels answer different questions."
---

# Johnson & Johnson · A candidate site still needs assessment

{{ include_html("snippets/analisis-de-empresas/sp500/johnson-johnson/laboratorio.html", anim_shell="on") }}

## A candidate site still needs assessment

A clinical operations team prepares to select study sites. It has a list of institutions and aggregated data suggesting where eligible participants might be found. The next decision is which sites merit feasibility assessment. A long list may broaden the search and increase review hours. A short one may omit institutions able to contribute a more diverse population. This scene is hypothetical. Utility is measured in consistently assessed sites and decisions the team can justify.

<figure>
  <img src="/assets/images/johnson-johnson/johnson-johnson.jpg" width="1280" height="720" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Johnson &amp; Johnson building from George Street in New Brunswick">
  <figcaption>A Johnson &amp; Johnson building in New Brunswick in 2019. Corporate context for the AI analysis.<br><small><a href="https://commons.wikimedia.org/wiki/File:Johnson_%26_Johnson_George_St_from_NJT_jeh.jpg">Jim.henderson · Wikimedia Commons</a> · 2019-10-12 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

Johnson & Johnson describes applying machine learning to large de-identified datasets to identify potential clinical research sites. Its clinical operations team then assesses feasibility. A separate supply-chain initiative, Agent Alpha, combines planning, inventory and distribution information to identify improvement opportunities. The first helps allocate assessment resources. The second helps supply planners investigate operational choices. Their outputs have different owners, time horizons and quality requirements. Neither disclosure establishes a treatment’s clinical effectiveness.

{{ include_html("snippets/analisis-de-empresas/sp500/johnson-johnson/recorrido.html", anim_shell="on") }}

The business decision is whether to expand these systems when they improve the complete workflow. For sites, time to accepted assessment and coverage of relevant institutions matter. For supply, availability, inventory and the cost of executed decisions matter. A fast recommendation may transfer work to specialists who must verify it. Lower stock may increase supply risk. Quality and continuity limits belong in the decision from the outset.

## Identifying sites and checking feasibility

J&J explains that researchers apply machine learning to de-identified data to locate sites with potentially eligible participants. Clinical operations then evaluates the likelihood of bringing identified sites into a study. The publication mentions speed and representation as objectives. It provides no comparisons by protocol, population or site and no participant clinical outcomes. Identification is a preliminary step in study design and execution. Activating a site requires its own assessment. [AI at J&J, clinical research section](https://www.jnj.com/innovation/artificial-intelligence-in-healthcare)

{{ include_html("snippets/analisis-de-empresas/sp500/johnson-johnson/avisos.html", anim_shell="on") }}

A site may look suitable from its available population and lack operational capacity in the planned period. It may also have relevant experience absent from the source data. Assessment should check availability, resources and local conditions through authorised channels. Owners need to distinguish identified, contacted, assessed and activated sites. Rates between stages help locate delays. A high candidate acceptance rate may reflect overly restrictive selection and omit sites that would have been suitable.

To assess coverage, review a sample of unselected sites. Examining candidates alone reveals suggestion precision while leaving unknown how many relevant options were missed. A specialist-developed reference may identify discrepancies. Coverage should be examined by region and relevant study characteristics. Smaller institutions or those with less complete records may be poorly represented. Missing data does not establish an absence of eligible participants. Human assessment can retain those cases as explicit uncertainty.

J&J’s trials policy describes responsibilities and participant protection. Its AI policy includes privacy and fairness. These are published governance principles. Applying them to a protocol requires checking authorised access, approved eligibility criteria and decision review. Selecting a site does not authorise recruitment outside the protocol or establish product approval. As an independent regulatory example, the 2026 FDA Tremfya label specifies particular indications and populations. That authorisation does not arise from site selection software. [Trials policy](https://www.jnj.com/policies-reports/our-position-on-conducting-clinical-trials#page=2) · [AI policy](https://www.jnj.com/policies-reports/doing-the-right-thing-artificial-intelligence-and-ethics#page=4) · [FDA Tremfya label](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/761061s034lbl.pdf#page=1)

The [FDA describes sources of real-world data](https://www.fda.gov/science-research/science-and-research-special-topics/real-world-evidence), including electronic health records and claims. One person can generate many records. To assess a site, the trial team would need to distinguish unique people, sufficiently complete records and participants who ultimately meet the protocol. Improved documentation can move the second number without changing the third.

## A candidate is not a participant

J&J describes a specific sequence: models locate sites where relevant patients may be present, then Clinical Trial Operations assesses the likelihood of bringing each site into a study. [The company’s account of AI-enabled recruitment](https://www.jnj.com/innovation/artificial-intelligence-in-healthcare) gives no protocol-level results. A suggested site, an eligible population and a person who consents to participate are three different stages.

{{ include_html("snippets/analisis-de-empresas/sp500/johnson-johnson/umbral-operativo.html", anim_shell="on") }}

The distinction changes the team’s decision. If a broad list leads to calls to sites without the resources or relevant population during the study window, feasibility workload rises without speeding recruitment. If the threshold is too strict, valid institutions may be excluded and the sample may lose diversity. The goal should not be to maximize suggestions, but to find sites that meet defined criteria and can run the protocol.

The chart is hypothetical and starts with one hundred sites screened by the team. It compares how many appear as potential candidates with how many pass an operational assessment. A broad selection may leave twenty candidates and eight approved assessments. A more precise filter may produce twelve candidates and eight approvals. A restrictive filter may present eight and approve seven, but does not show how many suitable sites were discarded. None of these figures represents J&J-published performance.

The numbers do not measure patients. An approved assessment means a site appears able to participate, not that eligible people have been found, the site has been activated or anyone has enrolled. Participation requires protocol criteria, authorised outreach, informed consent and the ability to complete visits. The model does not replace these steps or decide individual clinical eligibility.

To determine whether prioritisation adds value, a protocol needs to retain the denominator of sites screened and record those identified, contacted, assessed, activated and open to recruitment. The team should compare time to activation and enrolled patients per active site with a comparable prior process. It should also audit sites not suggested to measure coverage and examine differences by region, institution size and population served. A high approval rate among few candidates does not rule out omissions.

The decision metric combines feasibility hours per activated site, time to the first participant and representativeness achieved against the protocol. It should include the cost of unsuccessful calls and sites that never open. If fewer assessments still mean a longer time to enrol, the filter does not improve the study. If it activates sites earlier without narrowing diversity or violating criteria, it merits a wider trial. J&J reports speed and representativeness as goals, but publishes none of these comparative measures. Any investment therefore requires traceable protocol results, human review and protection of de-identified data.

## Agent Alpha brings supply information together

J&J’s Lighthouse case describes Agent Alpha as an initiative combining generative AI, process mining and multi-echelon inventory optimisation. Its objective is to identify opportunities across supply. Project partner Deloitte describes its work diagnosing inventory opportunities. The sources describe the workflow and objectives. They leave the share of automatically executed decisions, reduction in shortages and system operating cost unquantified. [WEF case, p. 17](https://reports.weforum.org/docs/WEF_The_Lighthouse_Operating_System_2025.pdf#page=17) · [Deloitte, Agent Alpha](https://www.deloitte.com/uk/en/about/story/impact/accelerating-ai-at-deloitte.html)

A planner may investigate why one warehouse accumulates stock while another experiences shortages. The explanation can involve demand, lead times, transport constraints or replenishment rules. The system helps assemble signals. The planner must check that data refers to the same product, period and location. A recommendation reducing stock at one point may shift risk elsewhere. Evaluation should follow effects across the network and retain agreed service limits. This scene is illustrative.

Analysis should distinguish recommendations from executed decisions. A proposal may be dismissed because a constraint is not visible to the system. It may also be deferred to a planning window. Record reasons and data versions. Calculating an outcome requires stock, shortages, transport cost and availability over a comparable period. Demand changes can affect all these measures. If only average inventory is measured, a reduction accompanied by more shortages could appear favourable.

## Two accounts for valuing work

J&J reported worldwide sales of &#36;25,399 million in Q3 2026, versus &#36;23,993 million in Q3 2025. Reported growth was 5.9%. The accounts cover group businesses and do not isolate revenue from site selection or Agent Alpha. Research and development and logistics belong to different cost processes. Improved site review can release specialist capacity. Better inventory can reduce tied-up capital if service levels are maintained. [Q3 results](https://investor.jnj.com/investor-news/news-details/2026/Johnson--Johnson-reports-Q3-2026-results-raises-2026-guidance/default.aspx)

{{ include_html("snippets/analisis-de-empresas/sp500/johnson-johnson/capital-publicado.html", anim_shell="on") }}

Cost per assessed site includes data preparation, operations work, exception review and system maintenance. Identification speed has value if it reduces hours to a valid decision or permits more useful sites to be assessed. Time to activation also depends on other approvals and resources. A reduction in the initial stage may not change activation date. Attribution requires a timeline separating stages and recording external constraints.

In supply, cost includes software, integration, review and the consequences of inventory decisions. Released capital is a balance-sheet stock and holding cost is a flow per period. Adding them directly would mix economic units. A comparison can value financing and operating holding costs, alongside transport and shortages, under an agreed service level. Attribution requires identifying which decisions changed because of the tool and what usual planning would have done.

## An economic test per assessed site

Suppose there are 30 candidate sites in a quarter. Usual review takes 12 hours per site at €80 per hour and three additional reviews at €800 each. The assisted route uses eight hours per site, adds €6,000 in operating cost and requires five additional reviews at €800 each. These are hypothetical administrative-work assumptions, unrelated to J&J costs or results. Both routes apply the same acceptance criterion and retain the decision with clinical operations.

{{ include_html("snippets/analisis-de-empresas/sp500/johnson-johnson/coste.html", anim_shell="on") }}

Usual review costs 30 × 12 × 80 + 3 × 800 = €31,200. Assistance costs 30 × 8 × 80 + 6,000 + 5 × 800 = €29,200. The central saving is €2,000. With two additional reviews on the assisted route, cost is €26,800 and saving €4,400. With eight reviews cost reaches €31,600, a €400 loss. Mathematical break-even is 7.5 reviews and seven is the highest favourable whole number.

The test should assign comparable groups by complexity, region and data availability. Measure hours to a reviewed decision, relevant sites missed and subsequent corrections. Actual activation should be tracked separately with causes of delay. Hours saved would not justify an important coverage loss or privacy breach. If the assisted route fails agreed criteria, reject the hypothesis even if initial cost is lower.

## What better representation means

Representation should be defined against the population relevant to the protocol. A distribution of sites by region can differ from the distribution of eligible participants. Evaluation needs to establish which groups matter and what data may be used for that purpose. A selection improving an aggregate indicator may leave a gap in one group. Review coverage and data quality by authorised category, with sufficient samples to interpret results. The owner should document limitations when records cannot support a reliable comparison.

{{ include_html("snippets/analisis-de-empresas/sp500/johnson-johnson/escala.html", anim_shell="on") }}

Historical data may reflect where earlier studies took place. A model learning that distribution may favour familiar institutions. To examine this effect, reviewers can compare new and known candidates under equivalent feasibility criteria. Recording why an institution was excluded is important. A capacity constraint and missing information have different implications. Analysis can identify regions where further evidence should be obtained through authorised channels. Individual eligibility should not be inferred from a site score.

Timing begins when a defined request exists. If one tool receives prepared data while the usual method includes collection, the clocks start at different points. Separate preparation, preliminary selection, contact and assessment. Each stage needs inputs and outputs. Delays awaiting external responses can explain differences even when active work is similar. Faster production of an initial list has limited impact if the final team has a long queue. Activation timelines show which stage actually determines the date.

## Inventory, continuity and executed decisions

Multi-echelon planning considers relationships between locations. Reducing stock at one point may increase urgent transport elsewhere. Comparison should follow the product across the network and retain a common service-level definition. A decision can improve local availability while worsening the overall outcome. Record shortages, orders fulfilled on time, average inventory and transport expenditure. Demand and supply constraints need to be comparable across periods.

Agent Alpha can make dispersed information easier to query. The value of bringing it together depends on consistent definitions. Available inventory in one system may include units reserved in another. Treating the figures as equivalent can overstate availability. The data owner should define states and update timing. Discrepancies need resolution before changes are executed. Source records allow reconstruction of the decision and can locate an error in the source, interpretation or execution.

A recommendation may look optimal under a demand forecast that later changes. Evaluation should retain the forecast available at decision time. Retrospective measurement using future information would favour a route unable to know it. Examine high- and low-demand scenarios and observe which decisions remain useful. Shortage costs can be hard to monetise and require explicit service limits. Decisions breaching those limits fall outside a favourable economic comparison even if they reduce working capital.

An inventory test can begin with recommendations in observation mode. Planners record what usual practice would have done and compare proposals against known constraints. A later authorised phase can apply limited changes and measure consequences. Moving from observation to execution changes the evidence. Simulations help identify options, while operational results include responses from customers, suppliers and teams. Separate unexecuted decisions to avoid attributing hypothetical benefits as realised outcomes.

## Measuring costs without mixing populations

Clinical operations hours and inventory capital cannot be added directly. A combined economic effect needs a common period and consistent valuation. Released hours may be used to review more sites without reducing staffing. Lower inventory may release cash once and reduce holding expense repeatedly. Show these effects separately. A budget should include integration, support, controls and review time. Management can decide using a capacity account alongside an expenditure account.

Consolidated J&J revenue establishes company scale, while research and supply decisions have no separate sales line. Better site selection does not determine a study’s clinical outcome. That depends on the protocol and evidence collected. Similarly, inventory improvement may protect availability without generating an identifiable additional sale. Connecting outcomes to accounts would require activity costs and eligible volume. Group growth combines many simultaneous factors.

In the review example, the 30 institutions form a hypothetical proposal population. The assisted route’s eight hours include all functions’ work before the first decision. Additional reviews have a separate cost to expose exceptions. Fixed cost represents operation and integration allocated to the quarter. At higher volume, part may remain fixed and part grow. Assessment should revisit that relationship before extrapolating across the study portfolio. Protocol complexity can change the work required.

Independent review can check whether assistance omitted relevant sites and measure corrections after assessment. When omissions are found, value the work of reopening the file and resulting delay. Risk categories may require quality limits that take priority over hours saved. Economic comparison applies only to routes meeting those limits. A small cost difference calls for examining uncertainty in rework rates and the frequency of exceptional cases.

## What evidence would justify expansion

A later report could publish the number of requests assessed and active time by stage, distributed by complexity. It should explain whether the tool was used on all eligible requests. The share of rejected recommendations and reasons would also be useful. Stable criteria and a reviewed sample of omitted sites would strengthen comparison. Data can be aggregated to protect privacy and institutional agreements. Transparent denominators enable assessment without exposing participant information.

For supply, a useful series would show service level, shortages and inventory costs in comparable families. Results should separate accepted recommendations from decisions actually executed. Identify changes in network, demand and lead times during the period. Improvement after Agent Alpha may coincide with revised replenishment policies. Analysis of documented decisions can help separate contributions. The company can assess expansion where net benefit persists without impairing continuity and owners retain review capacity.

## An identified site passes through several decisions

The first search output is a list to investigate. Feasibility checks may find that an institution has other priorities or lacks resources in the planned window. Activation decisions incorporate further study requirements. Recording each transition helps explain which part of initial selection saves work. If released time is spent on sites unlikely to activate, apparent productivity may rise without improving the outcome. Comparison should follow candidates to a valid decision and distinguish exclusions for external reasons.

Teams can define an assessed site consistently. It should include review of required information and a recorded decision. An institution contacted without response remains pending. Counting it as assessed artificially raises productivity. Tracking pending work identifies bottlenecks and delay risks. Measure time spent clarifying data and repeated requests too. A tool can reduce initial search while increasing queries needed to complete information.

Data availability changes across countries and health systems. International comparison needs records of permitted sources and their coverage. In regions with incomplete data, teams may retain conventional search. Its cost belongs to the whole programme. Interpret outcome differences alongside each group’s volume and complexity. Expansion may be reasonable in one country and need more evidence in another. The review policy should remain documented for each environment.

## What reducing inventory costs

Lower average inventory reduces capital employed if unit value stays constant. Cash effects depend on when units are purchased and consumed. The income statement reflects storage, financing and losses under applicable policies. Initial capital release and annual holding savings are different quantities. An assessment can present both with dates without adding them as recurring revenue. The finance owner should validate cost assumptions and the chosen horizon.

A shortage can cost urgent transport, replanning and lost service. Some consequences resist precise monetary valuation. Service level should therefore be an independent constraint. If a policy lowers stock while increasing unfulfilled orders beyond the agreed threshold, it fails the test. Comparison can show costs of alternatives meeting the limit and reserve extreme scenarios for review. Continuity priority should reflect actual network obligations.

A recommendation may change an order date without changing volume. Another may move stock between locations. Both require transport costs and capacity constraints. Recording the actual decision supports comparison with usual planning. When recommendations interact, adding individual savings may double-count benefit. Evaluate the executed set over a window and then investigate specific contributions. Forecast and execution data should be linked to the same plan version.

Family-level comparison needs seasonality and portfolio changes. A stable-demand family may tolerate a different policy from a volatile one. Observation should cover relevant replenishment cycles. A favourable month may reflect a one-off supply arrival. Owners can review successive windows and document exceptions. The system creates sustainable value when it improves repeated decisions under conditions the organisation can recognise and control. Expansion requires that review capability in each market.

Site review may require interpreting institutional data in different formats. Retrieved results should retain source, date and limitations. If an institution’s capacity changes after extraction, historical data may cease to be useful. The reviewer needs to know what evidence must be updated. Recording update requests separates a system deficiency from an external delay. The time account includes source preparation and verification. A rapidly generated list may require substantial work before a sufficiently supported decision.

A reviewed sample can distinguish clearly feasible, infeasible and uncertain candidates. The third category matters when data or local conditions are missing. Forcing binary classification may conceal the need for further contact. Record reviewer agreement and resolve differences under the assessment protocol. A stable result requires a sufficiently reliable reference. If specialists often disagree, the accuracy figure should be accompanied by that uncertainty.

In supply, decisions can affect facilities with different service obligations differently. The same percentage inventory reduction presents different risks depending on replenishment frequency and demand variability. Calculate exposure by family and location and review exceptions before applying a common policy. Comparison should include data integration and planner support costs. An isolated improvement at one location may require extra work elsewhere. The network account should include these transfers.

An availability indicator can vary with the definition of a fulfilled order. On-time, in-full service needs an agreed window and rules for partial orders. If the definition changes during the pilot, apparent improvement may come from measurement. Retain both series where reconstruction is possible and document differences. Service owners should validate the indicator before starting. Dashboard precision cannot compensate for a definition excluding failures that matter to customers.

Financial comparison can show cost per decision and decision volume. If the system generates many small proposals, unit cost may fall while total spend rises. Management must decide whether additional proposals produce useful changes. Measure the accepted, executed and reversed shares. Reversal may reflect changed demand or an inadequate recommendation. Distinguishing reasons helps estimate operating cost and define continuation conditions for the next stage.

A continuation review can set criteria before the pilot. For sites, include relevant omissions and time to reviewed decision. For supply, require a minimum service level and total cost by family. If results breach a limit, the owner investigates before expansion. Criteria should remain stable during comparison. When a new obligation changes them, identify the new period and revisit interpretation of earlier series.

Activation criteria can vary by protocol. A site useful for one study may not meet another’s conditions. Retain the definition applied and avoid comparing activation rates without adjusting for complexity. Differences between countries may reflect approval timing and resource availability. The operational indicator should identify which delays were controllable by the selection team. That distinction helps decide whether to improve search, strengthen review or address an external constraint.

## Prioritizing sites without mistaking signal for enrollment

J&J analyzes de-identified data to suggest trial sites that may have patients meeting study criteria. The company reports [2.6 times more enrollment at AI-recommended sites](https://www.jnj.com/our-company/artificial-intelligence-advancing-healthcare-from-new-jersey-to-the-world), but this selected-site metric is not a global enrollment improvement across every study. Its corporate document on [site selection and eligible populations](https://www.jnj.com/innovativemedicine/emea/download/6-ways-johnson-johnson-is-using-ai-to-help-advance-healthcare.pdf#page=3) explains that clinical teams assess whether a site can enroll those patients.

The mechanism shifts part of the search from historical networks toward patient and location data. In its account of [data science and trials](https://www.jnj.com/innovativemedicine/data-science-digital-health/strength-in-numbers-how-data-science-is-unlocking-innovation-and-transforming-the-way-we-prevent-treat-and-cure-disease), J&J describes predictions during the pandemic that helped place trial sites in higher-exposure areas, while its [development and supply organization](https://www.jnj.com/innovativemedicine/discovery-product-development-supply) brings clinical specialists and AI tools together. Its [R&D data strategy](https://www.jnj.com/innovativemedicine/data-science-digital-health/our-vision) emphasizes dataset quality and regulatory-grade platforms.

The [Innovative Health](https://www.jnj.com/innovativemedicine/clinical-trials/innovative-health) page frames analytics as support for identifying recruitment and retention barriers. FDA guidance on [trial participation](https://www.fda.gov/media/190162/download#page=12) recommends considering geography and underrepresented communities, an important limit on optimizing for volume alone. A site with many candidates will not necessarily produce a representative cohort.

The alternative is choosing sites through existing relationships and manual review, with less dependence on incomplete data but possible delay and narrower reach. Value appears if a recommendation changes whom to contact first and the site has real capacity, diversity and staff. J&J does not publish a sample size or controlled comparison for the 2.6x figure here. The prioritization mechanism is documented, general causality and impact in each trial remain bounded.

## Governance and signals through 2028

De-identified data use needs access, purpose and retention controls. Evaluation should establish that available data is appropriate for the authorised purpose. Teams need a route to review recommendations and correct errors. A score should not become an individual clinical decision. Retaining sources and versions supports audits of site selection. Representation reviews need criteria defined before comparison and attention to groups with limited coverage.

{{ include_html("snippets/analisis-de-empresas/sp500/johnson-johnson/resultado.html", anim_shell="on") }}

For Agent Alpha, the planning owner should retain authority over inventory and service changes. Proposals need traceability to the data and assumptions used. Access controls limit commercial information exposure. Exceptions require review when recommendations conflict with supply constraints. Before expansion, compare decisions with conventional planning on equivalent data, measure shortages and full costs, and observe outcomes across several demand windows.

Through 2028, strong evidence would combine site assessment time, selection quality and supply service levels. Measures should retain their denominators. More candidates do not imply more activated sites. Lower inventory does not establish lower total cost. Management can expand by region or family where improvement persists and controls are met. Current public results describe applications and objectives. Estimating combined return needs internal decision and outcome data.

## Sources and scope

[J&J, AI in clinical research](https://www.jnj.com/innovation/artificial-intelligence-in-healthcare)

[J&J, clinical trials policy](https://www.jnj.com/policies-reports/our-position-on-conducting-clinical-trials#page=2)

[J&J, AI and ethics policy](https://www.jnj.com/policies-reports/doing-the-right-thing-artificial-intelligence-and-ethics#page=4)

[FDA, Tremfya 2026 label, section 1](https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/761061s034lbl.pdf#page=1)

[J&J, WEF Lighthouse case, p. 17](https://reports.weforum.org/docs/WEF_The_Lighthouse_Operating_System_2025.pdf#page=17)

[Deloitte, Agent Alpha](https://www.deloitte.com/uk/en/about/story/impact/accelerating-ai-at-deloitte.html)

[J&J, Q3 2026 results](https://investor.jnj.com/investor-news/news-details/2026/Johnson--Johnson-reports-Q3-2026-results-raises-2026-guidance/default.aspx)

**Research cutoff** 21 December 2026. Scenes and simulations are hypothetical.

[Explore all company analyses](../index.md)
