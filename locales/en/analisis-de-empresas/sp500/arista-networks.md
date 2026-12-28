---
title: Arista Networks · How it uses AI
seo_title: "Arista Networks AI use cases in engineering reviews and network operations"
description: Engineering · Reviewing before release · Network operations · From a symptom to a decision
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "Engineers decide which findings to investigate before a release."
  - "FEED groups anomalies for an operator to assess."
  - "Reopened cases help show whether a fix lasted."
---

# Arista Networks · How it uses AI

{{ include_html("snippets/analisis-de-empresas/sp500/arista-networks/laboratorio.html", anim_shell="on") }}

## A release and a network in service

An engineer has a software release awaiting publication. An assisted review has flagged a finding that needs checking before approval. At another company, an operator sees an anomaly in the network and wants to know whether it shares an origin with earlier alerts. These are hypothetical scenes. The first concerns what can be delivered to a customer. The second concerns where to spend response time once the network is in service.

<figure>
  <img src="/assets/images/arista-networks/arista-networks.jpg" width="1280" height="960" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Arista switch mounted in a rack at The Gathering">
  <figcaption>An Arista switch at The Gathering in 2025. The image illustrates network equipment at a third-party event.<br><small><a href="https://commons.wikimedia.org/wiki/File:Distro_swtich_used_under_The_Gathering_2025.jpg">Premeditated · Wikimedia Commons</a> · 2025-04-14 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

Arista describes AI use in its own software development and offers observability and assistance through CloudVision. Both activities involve data about complex systems, but their owners make different decisions. Engineering cares about the quality of each release. Operations cares about time to an accepted correction and work that returns afterwards. The economic comparison needs to retain both units.

There are two points at which ownership of cost changes. Before a release, review belongs to the team building the product. Afterwards, an incident may consume time from the customer, support and engineering. An improvement in the first team may avoid some later work, although measuring it requires following the release into use. The calculation should identify who bore each cost and avoid counting the same case twice. It also needs to state whether it includes the supplier alone or the total effort across parties.

{{ include_html("snippets/analisis-de-empresas/sp500/arista-networks/recorrido.html", anim_shell="on") }}

Before release, the decision is whether the change passes testing. On a live network, the same anomaly may require deciding which version to restore and which customers are affected.

## Engineering’s starting point

[In September 2026 Arista said](https://blogs.arista.com/blog/racing-against-machine-speed-threats) it was already using AI during software development and testing. It places assisted review within a process that also includes tests and human work. The company highlights a common codebase across its platforms, which concentrates some of the review effort. The statement describes its architecture and practices. It does not publish a comparison between equivalent releases with and without assistance.

A common codebase allows some checks to be reused. It can also extend the reach of a correction when a change affects several products. To value the process, the team needs to know which releases share components and which contain particular changes. Counting every platform as an independent review could duplicate work. Counting one review for all of them could conceal specific exceptions. The unit of analysis should follow the actual scope of the change.

The corporate account links quality to an architecture that shares code across platforms. That decision predates the recent use of models and makes it easier to concentrate testing. If the company expands assisted review, the observed benefit may depend on that common foundation. An organisation with very different products would face different adaptation costs. Interpreting a productivity figure requires the number of components affected and the degree of reuse. Comparing only the number of releases may favour the team whose deliveries are smaller or share more work.

## From finding to release

A finding enters the engineering queue with information allowing its relevance to be assessed. The team decides whether it requires further checking, is already recorded or can be closed with an explanation. The decision stays linked to the relevant release. Assistance may help prepare the review while the owner remains responsible for accepting the correction. Publication also requires the usual product checks.

{{ include_html("snippets/analisis-de-empresas/sp500/arista-networks/avisos.html", anim_shell="on") }}

Arista discusses human involvement and controlling the cost of its tools. The source describes the company’s approach and the scope for integrating assistance into development. It does not state how many releases went through each review or how many findings proved valid. Nor does it give a figure for days saved. For a business reader, those omissions limit the calculation of return.

A comparison could follow a cohort of similarly sized releases. It would count unique confirmed findings, review hours and corrections accepted before publication. It would also retain issues discovered after delivery over a common window. If initial findings rise and more urgent corrections follow, the first figure alone would give an incomplete picture. If review work falls while quality holds, there would be a favourable signal for that class of change.

A finding needs a stable identifier. Several observations may concern the same issue and one correction may resolve them. If each observation is counted as a separate outcome, volume rises without an increase in useful work. A sample review can establish how many unique findings were confirmed and how many lacked sufficient information. The team should retain the reason for closure and link it to the release. These distinctions help decide where review time should go and support comparison between periods with different levels of activity.

A confirmed finding may require a priority decision. Some corrections enter the immediate release while others are documented for a later delivery. The measure should distinguish those states and retain the reasons. The number of closed items can rise when acceptance policy changes, even with the same technical work. To evaluate the result, apply stable criteria to a sample and record approved exceptions. The product owner needs to know what remains open when authorising delivery.

Version history helps establish what information was available when a decision was made. A later review may know about a problem that had not been observed at publication. To assess the original decision, first reconstruct what the team knew at the time. Then examine whether an additional check would have changed the outcome. Keeping those questions separate avoids judging the process as though it had information it lacked. It also helps identify where investment in testing or documentation might benefit future releases.

A release owner needs a view of pending decisions. A long list may include duplicates, approved exceptions and findings requiring work. A useful comparison shows how long each category remained open and what capacity was spent reviewing it. A team that quickly closes many repeated observations may improve its closure rate without necessarily changing release quality. Retaining the relationship between observation, decision and release makes it possible to establish whether effort reached the relevant issues.

## A reproducible defect stops publication

Arista says it uses AI in development and security and has published fixes found with the new capability. Its [post on machine-speed threats](https://blogs.arista.com/blog/racing-against-machine-speed-threats) describes the practice but provides no finding rate, missed defects or comparator. The relevant workflow starts when a tool flags a code change. The decision is not to accept the finding automatically, but to verify it, hold the candidate where needed and rerun tests after correction.

{{ include_html("snippets/analisis-de-empresas/sp500/arista-networks/umbral-operativo.html", anim_shell="on") }}

A software review combines code, dependencies, configuration and tests. When a possible vulnerability appears, security reproduces the case and determines scope and severity. The change owner fixes the defect. The pipeline reruns functional and security checks before release is allowed. A false alert can delay a version and consume hours. A missed defect can reach a live network and require an urgent fix. Both costs belong in the measure.

The chart is hypothetical and compares triage and repair hours to a release decision. A reproducible, low-impact finding may fit the normal cycle. A vulnerability affecting several versions requires more components to be reviewed. An ambiguous signal needs investigation before it is blocked or dismissed; deadline pressure should not turn uncertainty into approval. The bars add initial analysis and human review/correction. They do not represent Arista timings or show that AI is faster than the previous process.

To assess impact, Arista would need changes reviewed, confirmed findings, false positives, escaped defects, time to correction, regressions and delayed releases, all with comparable denominators. The company should compare versions of the same scope and record whether a finding came from AI, a deterministic rule or human review. A published fix confirms a finding had a consequence, but does not show how many defects would have escaped without AI.

The release gate should follow severity and reproducible evidence. If a test finds a defect, hold the candidate until it is fixed and the suite passes again. If the alert cannot be reproduced, document it and release only with owner approval. A series showing fewer escaped critical defects without more false blocks could support an improvement claim. Without those data, Arista documents a security practice, not a quantified gain.

## CloudVision and the timeline

In operations, the problem starts with a symptom observed on a particular network. [The CloudVision CUE guide](https://www.arista.com/en/support/advisories-notices/end-of-support/209-support/quick-start-guide/ug-cv-cue?start=30) describes FEED as a beta feature presenting a timeline of detected anomalies. An administrator can consult information and assess recommendations. The guide says the feature must be enabled through an Arista representative. Its presence in the documentation does not establish how many customers have activated it.

Ask AVA allows natural-language questions within the CloudVision offering. [An October 2026 workshop](https://events.arista.com/2026-10-01-02-arista-cloudvision-operations-workshop-vineyard-ut) provided each participant with a dedicated test environment in which to explore the tool. This is evidence of training and availability in that setting. It does not demonstrate a measured improvement on a production network. Studying that improvement would require records of actual incidents, including environmental conditions and operator decisions.

An organised timeline can save search time even without additional recommendations. Centralised information reduces the need to gather scattered records. To value assistance, the reference process should have the same telemetry and a comparable presentation. Otherwise, the observed benefit would include better access to data. That benefit may justify investment in its own right, but its attribution needs to be clear.

An incident can generate several alerts over the same period. Seeing them together helps establish the order of events, although timing alone does not demonstrate a common cause. The operator needs to assess the recommendation against available information and retain the rationale for the decision. To evaluate assistance, compare the same timeline with and without a recommendation, observing active and elapsed time. The difference between the measures reveals whether the main constraint was finding information or waiting for another team’s response.

The October workshop provides a controlled environment for becoming familiar with the tool. That setting makes it easier to learn, while leaving open how it behaves with incomplete data and networks of different sizes. A customer pilot should record the scope of telemetry and periods when it was unavailable. If the strongest results come from a network with complete coverage, the conclusion should be limited to that population. Training may be valuable in its own right and should be budgeted when use expands.

A timeline’s value depends on coverage. A gap may represent a period without events or a period without available data. The distinction changes the operator’s interpretation. In an evaluation, mark those intervals and record which sources contributed to each case. A recommendation made with partial information should be compared with an alternative using the same information. Otherwise the difference may arise from coverage rather than assistance. Feature documentation describes product capabilities, while actual coverage belongs to each installation.

## From recommendation to decision

The operator remains responsible for assessing whether a recommendation fits the incident context. A suggestion may be useful and still require an additional check before acceptance. To measure that work, the record should distinguish recommendations shown, reviewed and accepted. It should also retain discarded suggestions and the reason. A high acceptance rate may reflect confidence or simply a selection of straightforward cases.

The guide notes limits to recommendation availability for certain causes. A test’s denominator should therefore include eligible incidents and record those receiving no suggestion. Counting only available recommendations may exclude precisely the difficult cases. A complete measure follows each incident to an accepted correction and retains reopenings over an agreed period.

An initial incident closure may be provisional. If the customer reports the same symptom again, the team must decide whether to reopen the case or create a linked one. That decision affects resolution rates and average time. A stable rule for linking cases prevents the measure from improving merely because recording practices changed. It is also worth retaining time spent on cases still open at period end. Excluding them may artificially favour the process that leaves the hardest cases pending.

Acceptance of a recommendation may also depend on operator experience. A new team member may particularly value an explanation that helps establish context. An experienced operator may reach the same decision sooner using the available timeline. A test should capture both profiles and observe whether benefit changes with time using the tool. Initial training can reduce subsequent effort in different ways. A purchasing decision benefits from knowing how long the improvement lasts and what support the team needs when new members join.

## The network clock and the customer clock

Following a configuration change, the dashboard returns to green at 10:03. A store completes its first order at 10:09. The six-minute gap could reflect pending sessions, application behaviour or a lack of customers. The dashboard colour alone leaves all three explanations open.

Arista presents [CloudVision](https://www.arista.com/en/products/eos/eos-cloudvision) and describes the available information in its [data sheet](https://www.arista.com/assets/data/pdf/Datasheets/EOSCloudVision_DataSheet.pdf#page=2). To reconstruct the episode I would align each change timestamp with a periodic test transaction. The [change control lab](https://labguides.testdrive.arista.com/2026.3.0/cloudvision_portal/cvp_adv_cc/) provides a starting point for rehearsing the process outside the customer network.

I would also record [EOS extensions](https://www.arista.com/assets/data/pdf/EOS_Extensibility_AAG.pdf#page=2) and check [release support status](https://www.arista.com/en/support/product-documentation/eos-life-cycle-policy). If only one combination fails, averaging across the fleet can make a recommendation look reliable at a site where it still fails.

The chart assumes a test purchase every minute starting at ten. That frequency places recovery between the last failed test and the first successful one.

{{ include_html("snippets/analisis-de-empresas/sp500/arista-networks/decision.html", anim_shell="on") }}

## A calculation for engineering

Suppose there are ten comparable releases a month. Usual review takes forty hours per release and assisted review thirty-two, including initial human checking. The difference is eighty hours. At &#36;70 an hour, gross value is &#36;5,600. If tools and maintenance cost &#36;3,000 a month, &#36;2,600 remains before subsequent corrections. These are illustrative assumptions unrelated to Arista’s accounts.

{{ include_html("snippets/analisis-de-empresas/sp500/arista-networks/coste.html", anim_shell="on") }}

If additional corrections consume twenty hours, they cost &#36;1,400 and leave &#36;1,200. With forty additional hours, cost rises to &#36;2,800 and the balance becomes minus &#36;200. Break-even is around 37 hours of additional work. The test needs to observe each release’s quality and retain the same review criteria. An apparently lower cost that leaves problems until after delivery does not complete the comparison.

The &#36;70 hourly rate is an assumption for valuing capacity. Expenditure may remain unchanged if the team uses recovered time on other deliveries. To turn it into cash savings, identify external work or overtime no longer needed. If the eighty hours are spread across specialities, the available capacity may not match the next project’s needs. A budget decision should specify the alternative use and the horizon over which it can be realised. This avoids treating every released hour as an automatic expenditure reduction.

The example is sensitive to later work. With twenty additional hours the balance is positive, while forty hours make it slightly negative. The threshold of around 37 hours comes from dividing the remaining &#36;2,600 by &#36;70 an hour. The calculation assumes all those hours are incremental to the usual process. If some corrections would also have occurred without assistance, only the difference should be charged. A test needs to observe both groups to estimate the additional cost and establish whether final quality holds.

## A calculation for operations

In a separate simulation, a team handles one hundred comparable incidents a month. With the same telemetry, the usual process takes 50 working minutes per incident and the assisted process 40. That recovers 1,000 minutes, or about 16.7 hours. At &#36;60 an hour, gross value is &#36;1,000. If the additional monthly cost is &#36;700, &#36;300 remains before reopenings and escalation work.

{{ include_html("snippets/analisis-de-empresas/sp500/arista-networks/resultado.html", anim_shell="on") }}

Five one-hour reopenings would consume that balance exactly. Two would leave &#36;180. Eight would produce a negative balance of &#36;180. The arithmetic shows which observation can change the decision. If a reopening requires work from several teams, all associated hours should be counted. Elapsed time to resolution remains another useful measure, particularly when a customer awaits an answer during an interruption.

The operations scenario assumes comparable incidents and a uniform rate. In practice, cost may vary with the involvement of support and customer specialists. The owner can keep a calculation for each team and another for the whole, provided handovers are identified. If assistance reduces first-response time but increases referrals, total cost could rise. A full evaluation retains that possibility and observes the outcome until the correction is accepted. Customer waiting time may warrant an additional measure where service commitments apply.

An operational comparison should state whether working time includes training and initial preparation. One team may need several weeks to become familiar with the tool, while another already knows the interface. Showing onboarding and recurring costs separately helps assess a wider rollout. It also allows the owner to calculate how long savings would need to persist to recover the initial investment. The decision changes if the service is used only during peaks in demand. Actual frequency of use matters alongside average savings per incident.

## What revenue shows

[Arista reported &#36;3,657.6 million](https://investors.arista.com/Communications/Press-Releases-and-Events/Press-Release-Detail/2026/Arista-Networks-Inc--Reports-Third-Quarter-2026-Financial-Results/default.aspx) of revenue in the third quarter of 2026. Products contributed &#36;3,190 million and services &#36;467.6 million. The results table separates the categories and provides prior-year comparisons. These figures describe the business as a whole. They do not identify FEED sales or the economic benefit of internal review. Nor do they establish how many operators use recommendations.

{{ include_html("snippets/analisis-de-empresas/sp500/arista-networks/escala.html", anim_shell="on") }}

Service revenue may reflect contracts and activity associated with different parts of the offering. Evaluating CloudVision’s commercial effect would require purchases of specific capabilities, renewals and the cost of providing the service. An improvement in an operator’s work may matter to renewal even if the effect is not separately visible in the accounts. The connection remains a hypothesis until comparable commercial data are available.

The comparable prior quarter provides context for the scale of the business. Arista’s presentation separates products and services in both periods. That breakdown allows the commercial mix to be followed, although it does not identify features used within each contract. A company can buy a platform and activate features at different times. Without activation and renewal data by capability, service growth cannot establish the effect of FEED or Ask AVA. Linking an operational improvement to revenue would require knowing which customers experienced it and what commercial decisions they subsequently made.

The services share of the quarter can be calculated by dividing 467.6 by 3,657.6 million, approximately 12.8%. It is an accounting share of revenue. Studying a particular feature would require purchase and usage data within that category and for associated products. The split between products and services can vary with deliveries and contracts. A change in that share cannot establish how much an operator saved or how much work engineering avoided. Those questions require records different from the published accounts.

{{ include_html("snippets/analisis-de-empresas/sp500/arista-networks/capital-publicado.html", anim_shell="on") }}

## Separating assistance from process

In engineering, a smaller release may take fewer hours without any change in tool effectiveness. In operations, a queue of simpler incidents may close sooner even if recommendations contribute little. A test should group changes and incidents by observable characteristics before comparison. It should also record parallel improvements in documentation, staffing and data access. These factors may explain part of a result initially attributed to AI.

A reasonable alternative is to retain existing checks and improve their coordination. In CloudVision, the reference can be the same dashboard and timeline without using the recommendation. In engineering, it can be usual review under identical acceptance criteria. Where feasible, assign cases before observing results. This reduces the risk of reserving assistance for easier tasks and then comparing incompatible averages.

A test with different teams may reflect their members’ accumulated experience. An operator familiar with a network may resolve an incident sooner even with less information. The comparison can distribute similar cases across teams and record experience and workload. If the same operator participates in both groups, learning may carry from one condition to the other. Documenting that effect helps interpret results without attributing the entire change to the product. An expansion decision should also consider how much training each group needed.

An engineering evaluation can compare releases over several delivery cycles. An initial improvement may disappear as the product type changes or the team stops spending time tuning tools. Record maintenance hours and exceptions requiring manual review. For operations, the test should also retain incidents for which no recommendation was available. Both decisions protect the comparison against favourable selection of observed cases and help calculate how much work still needs the usual process.

The investment decision can be staged. A team may begin by measuring the cost of reviewing one class of releases and widen the comparison once it has enough information about subsequent corrections. In operations, it can start with incidents for which comparable telemetry is available. The budget should include the time needed to maintain that record. If measurement costs consume a substantial share of the expected benefit, narrowing the test may be sensible before expanding it. A useful conclusion identifies the observed volume and the conditions under which the balance remains favourable.

## Historical telemetry for investigating anomalies

In a distributed network, an isolated alert does not show whether the cause sits in a device, link or application. CloudVision aggregates network state in NetDL and lets operators compare current signals with history. The [CloudVision enterprise-network announcement](https://www.arista.com/en/company/news/press-release/20387-pr-20240924) describes event correlation, state-streaming telemetry and application context. The [CloudVision first-decade account](https://blogs.arista.com/blog/cloudvision-the-first-decade-2025) explains why that history matters for AI-for-networking models.

The [Arista AVA white paper](https://www.arista.com/assets/data/pdf/Whitepapers/Arista-AVA-Whitepaper.pdf#page=4) gives concrete examples such as unusual jitter, failing optics and low disk space. In December 2025 Arista expanded [AVA toward agentic network-operations cases](https://www.arista.com/jp/company/news/press-release/22998-20251210) alongside campus mobility improvements. The company also describes [identity and zero-trust controls on CloudVision](https://www.arista.com/company/news/press-release/18443-pr-20231109), where user and device signals can feed security responses.

An older technical account of the [CloudVision cognitive management plane](https://blogs.arista.com/blog/cloudvision-cognitive-management-plane) shows the logic of consolidating state and filtering which alerts matter. The alternative is to inspect separate campus, WAN and data-center tools, with more context switching but less dependence on a shared plane. Arista presents correlation and conversational assistance as product features, not an audited rate of incidents avoided.

The limit is telemetry coverage and quality. An anomaly may be a cause or a symptom, and a configuration suggestion should not be applied without permissions, intent review and later validation. Operational savings should be measured in diagnosis and resolution time across comparable networks, not inferred from dashboard breadth alone.

## What would justify expansion

For engineering, a favourable test would show less total work per comparable release, stable quality criteria and known full costs. For operations, it would show fewer minutes to an accepted correction without more reopenings or costly escalations. Owners should agree limits before the pilot and retain excluded cases. If the benefit disappears when exceptions are included, the scope of use would need review for that population.

The decision also needs a follow-up date. A new release may change the mix of software changes and a network may add equipment that alters the distribution of incidents. Retaining the history of versions and criteria helps distinguish sustained improvement from a change in composition. Arista’s public evidence establishes reported uses and documented features. The economic calculation still depends on measuring work in the environment where the decision is made.

A follow-up report should retain the baseline, observation period and criteria used to close each case. If the product version or review policy changes, mark the break in the series. For engineering, the test weakens if initial time improves while post-release corrections increase. For operations, it weakens if minutes per closed case fall while the open queue grows. The owner can then limit expansion to groups where the improvement holds and repeat the assessment when conditions change.

[Explore all company analyses](../index.md)
