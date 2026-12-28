---
title: Texas Instruments · How it uses AI
seo_title: "Texas Instruments AI use cases in chip testing and yield forecasts"
description: Identify possible test escapes · Forecast yield during manufacturing transfer
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "TI and UT Dallas studied unusual patterns across more than 24,000 devices."
  - "In a second study, feature selection reduced forecast error by 12% and 17% relative to the baseline at two factories."
  - "The baseline used all measurements."
---

# Texas Instruments · How it uses AI

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/laboratorio.html", anim_shell="on") }}

## Two decisions about industrial data

A quality manager receives a report on devices that passed tests and were later returned. Another team is preparing a manufacturing transfer and needs to estimate the yield of the first wafers. These scenes are hypothetical. Both decisions involve available data and different economic consequences. Unnecessary rejection raises production cost. An inaccurate forecast can disrupt the qualification schedule.

<figure>
  <img src="/assets/images/texas-instruments/texas-instruments.jpg" width="1280" height="960" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Texas Instruments sign at its Dallas headquarters">
  <figcaption>Texas Instruments sign in Dallas in 2018. Corporate context for the manufacturing analysis.<br><small><a href="https://commons.wikimedia.org/wiki/File:Texas_Instruments_Dallas_Headquarters_June_2018.jpg">Crazyblocks · Wikimedia Commons</a> · 2018-06-24 · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a> · Resized and recompressed</small></figcaption>
</figure>

Texas Instruments participated in studies of both questions with university researchers. One examined patterns in measurements associated with returns. The other compared methods of forecasting yield across fabs. The papers provide evaluation results on specific datasets. Their age and limits matter when assessing what can be claimed about current production use.

The company operates assembly and test facilities and has failure-analysis teams. That activity produces records with which to investigate the relationship between test results and subsequent behaviour. The business question is how much a model improves a decision and what it costs to be wrong in either direction.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/recorrido.html", anim_shell="on") }}

Returns reveal defects that passed inspection. Moving production raises the reverse question. Which signals from the original factory remain reliable on the new line?

Test records and return records refer to different moments. Linking them requires compatible identifiers and a history of changes. A return without a verifiable match leaves the cause open. Including only easily matched returns may favour certain products. The team should count excluded records and explain their absence before extending results to the whole production run.

## An existing basis for comparison

Industrial tests allow devices to be accepted or rejected under established criteria. TI describes electrical tests during wafer processing and after packaging. Failure analysis investigates returned parts and helps establish what happened. These processes supply reference information for assessing a statistical proposal.

A test limit can allow a device through that later fails. Tightening every limit can reject parts that would work correctly. The economic decision combines the cost of testing, unnecessary rejection and a failure reaching the customer. The proportions matter alongside the absolute number of cases.

To assess a model, the starting acceptance policy needs to be retained. If the policy changes at the same time as the model, a decline in returns may come from stricter criteria. A useful comparison separates the effect of the policy change and observes how many additional parts are rejected.

In practice, the cost of a failure depends on when it is discovered. A return may require replacing a component, investigating the cause and reviewing other units from the same lot. The cost of discarding a good part arises earlier and may affect line yield. Each product has a different mix of these costs. A financial assessment needs estimates from quality and operations owners over a defined period.

The study addresses a quality question with few observed events. A category with two returns may look well covered if both are identified, yet uncertainty about the next lot can remain considerable. Historical frequency also cannot establish future frequency when the product mix changes. A commercial decision needs the plausible range of outcomes and the cost of reviewing flagged cases. A later pilot should retain results for all examined parts, including those still in service without a known return.

## Before shipment or after return

A TI and UT Dallas study analysed measurements from more than 24,000 devices, 19 wafers and two test insertions to separate parts later known as customer returns. [The original technical paper, pages 4 and 5](https://personal.utdallas.edu/~gxm112130/papers/techcon22.pdf#page=4) uses already identified returns and synthetic samples to evaluate clusters. A signal learned after a return cannot be treated as if it were available beforehand.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/umbral-operativo.html", anim_shell="on") }}

The manufacturing decision happens before each device ships. If a measurement collected during production testing anticipates a failure mode, the team can add inspection or change an acceptance rule. A signal that appears only in return analysis can explain the cause, but cannot prevent that part from leaving the factory.

The chart does not reproduce TI’s dataset. It illustrates 100 hypothetical records with signals available before shipment and evidence added after a return. In the first state, eight early signals justify reviewing the part. In the second, there are five. In the third, only two remain, so the model would need to identify an additional measurement available within the existing test.

The paper analysed only three fault IDs with 6, 6 and 4 known returns. ADASYN adds synthetic points to test the method, not newly observed customers. Leave-one-out holds out each return once during evaluation, but it does not replace a future independent lot. These limits matter because a false reject loses yield while an escaped failure brings warranty cost and reputational risk.

A prospective test would freeze the acceptance policy and separate training and evaluation lots by date. Each unit would record test result, alert, decision, reject, later return, failure mode and cost. It would measure false rejects and escaped failures across all eligible parts, with intervals by product and fault ID.

The useful measure is not how many patterns the algorithm finds, but how many future returns it detects in time without raising total cost. If pre-shipment signals do not retain precision in another lot, the tool supports root-cause analysis rather than acceptance changes. If it detects real failures in later data and reduces escapes without harming yield, controlled adoption may be justified. The study publishes retrospective exploration, not that operating result.

## What the testing study found

A study by TI and the University of Texas at Dallas examined measurements from over 24,000 devices under two test conditions. The dataset included 19 wafers and 19 customer returns. The researchers analysed unusual patterns using unsupervised learning. The small number of returns limited the analysis to three categories with sufficient information.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/avisos.html", anim_shell="on") }}

The study used synthetic examples to compensate for scarce observations in some categories. These help construct the evaluation, while actual returns remain a limited reference. The available dataset may not represent the mix of products, periods and fabs that TI operates today.

The study was retrospective. It allows a question about whether the data contain signals associated with returned devices. It does not establish a reduction in returns after deployment on a production line. That would require observing later lots and counting both failures that escape and good devices rejected.

The study contains many measurements and few returns. That imbalance calls for care when interpreting accuracy percentages. A method accepting every part could be correct for most observations while missing precisely the costly cases. Evaluation needs to show separately how many known returns it identifies and how many healthy parts it flags for review. Uncertainty around the rates should accompany the result, particularly when a category contains few real examples.

The cost of a return may vary with the customer’s application and commercial obligations. An overall average can conceal a small group of expensive cases. To compare policies, the team can present a central scenario and others with different costs, keeping observed frequencies separate from assumptions. If a small change in unit cost reverses the decision, more evidence is worth obtaining before expansion. The policy should be revisited when contracts or the customer mix change.

The review threshold can change with team capacity. If each signal requires a human check, a large queue may delay lot release. The calculation should include that time and the cost of maintaining review capacity at peaks. The team can compare a policy referring fewer cases with one referring more and observe what happens to decisions ultimately confirmed. Model usefulness depends on the process that turns its signal into a quality decision.

## The cost of two errors

Suppose a hypothetical evaluation covers 100,000 devices. One policy allows ten failures through and rejects twenty good parts. Another allows six failures through and rejects forty. If each failure reaching the customer costs &#36;500 and each false rejection costs &#36;10, the second policy avoids &#36;2,000 of failures and adds &#36;200 of rejections.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/coste.html", anim_shell="on") }}

The second policy also requires &#36;900 of work and testing capacity. The balance is positive by &#36;900. If each failure cost &#36;200, the saving on four failures would be &#36;800 and the balance would turn to −&#36;300. These figures are assumptions and do not estimate TI’s costs.

The example shows why an isolated detection rate is insufficient. A policy can find more cases while consuming too much useful yield. Another may reduce returns at reasonable additional cost when each failure has a high impact. The comparison needs costs and frequencies consistent with the product and period.

A historical sample cannot directly establish a rate for a future fab. Product mix, test criteria and manufacturing conditions can change. An independent test should separate the data used to fit the method from those used to assess the outcome. It should also report the number of lots and dates covered by each set. That information helps establish whether the improvement persists beyond the original sample.

Transfer creates a comparability problem. A measurement with the same name may have a different distribution in the destination fab. The team needs to check each variable’s definition and availability at the decision point. If a variable becomes known only after qualification, using it in a retrospective assessment can artificially improve the forecast. A prospective test should use only information available when the owner needs to decide.

A fab comparison can have several reference points. Simulation provides an estimate under its own assumptions. A measurement-based model uses information already obtained in production. Feature selection introduces another difference within the latter family. Comparing the extremes directly may attribute to the method gains that come from new data. The team should record what information each method receives and when it becomes available. That distinction helps estimate whether an advantage can recur when a transfer begins with less data.

## An independent check on the lot

A team skips a lengthy test on devices judged to be low risk. If it only investigates customer returns, recent lots will look better simply because they have spent less time in service. Returns can also have other causes.

Texas Instruments distinguishes [reliability testing](https://www.ti.com/en-us/quality-reliability/reliability/testing) from [failure analysis](https://edgeworker.ti.com/en-us/quality-reliability/faqs/failure-analysis) within its [quality programme](https://www.ti.com/en-us/quality-reliability/quality). To test the earlier decision I would retain a random sample of exempt devices and run the full test on them. I would then compare results by family, plant and age.

The NIST chapters on [sampling](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc21.htm) and [process monitoring](https://www.itl.nist.gov/div898/handbook/toolaids/pff/pmc.pdf#page=31) distinguish deciding on one lot from continuous monitoring. Suppose each sampled device has a 1% failure probability and failures are independent. The probability of seeing zero failures among a hundred units is 0.99 raised to the hundredth power, about 36.6%.

If several units come from a single wafer and share the same defect, independence becomes less plausible. I would ask how the sample spans wafers before interpreting a run with no failures.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/decision.html", anim_shell="on") }}

## A forecast across fabs

The second study, published in IEEE in 2017 with TI co-authors, examined yield forecasting during manufacturing transfers and across design generations. The researchers combined production measurements from two fabs and two generations of a 65 nm transceiver. The question was how well available data help estimate a wafer’s outcome.

In Table I, feature selection reduced wafer-yield prediction error by 12% in fab A and 17% in B in relative terms. The reference was a model trained with all measurements. Equation 39 defines the reduction against that reference error. The percentages describe forecast error and do not imply an equivalent increase in manufacturing yield.

A better forecast can help decide when a transfer is sufficiently characterised. The outcome depends on the cost of waiting and the cost of deciding with incomplete information. If a new fab produces different data, historical accuracy may fall. The owner needs an estimate of uncertainty alongside the central value.

In the 100,000-part example, the amounts are incremental costs for the test period. If returns arrive months later, the team must allow the follow-up to mature before comparing policies. An early return rate may understate final cost. A provisional decision can include several cost scenarios and identify what later observation would change the conclusion. The value of reducing uncertainty depends on the volume due to be manufactured.

An inaccurate forecast can have costs in two directions. An overly optimistic estimate may bring forward a decision that later needs review. An overly cautious estimate may delay work that could have proceeded. Owners should record both situations and the cost of the response taken. The days saved in the example assume that the team can use the time and that quality is maintained throughout the period.

## A calculation for the transfer

Consider a hypothetical transfer with ten validation lots. The reference method requires two additional engineering days per lot to clarify discrepancies. An alternative reduces this to one day and adds &#36;12,000 of preparation and monitoring cost. At &#36;1,500 a day, ten released days are worth &#36;15,000. The balance is &#36;3,000.

If the alternative saves only half a day per lot, it releases five days worth &#36;7,500. After the additional cost, the balance is −&#36;4,500. Break-even is eight days, or 0.8 per lot. These illustrative figures do not come from the 2017 study’s validation.

The calculation needs to distinguish recovered hours from cash savings. If engineers remain on the payroll, the benefit may appear as capacity for other transfers. If external services or additional shifts are avoided, some of the effect may become avoided spending. Value depends on what the team can do with the available time.

A transfer may require weeks of work across engineering, quality and operations. The cost of waiting depends on whether alternative supply exists during that period. A more accurate forecast may reduce reviews even when the final decision still requires further evidence. To measure that effect, record when information became available and when the decision was made. A forecast issued after the decision may be accurate and have little value to the schedule.

The quarterly report provides context for industrial spending, though its figures combine many products and facilities. An initiative may reduce review needs in one fab and require additional investment in another. Reconciling it to the accounts would require identifying avoided spending, new licences and inventory changes. Consolidated revenue cannot reconstruct that calculation from the figures in the research papers.

## What TI’s accounts show

In the third quarter of 2026 TI reported revenue of &#36;6,060 million and net income of &#36;2,430 million. The company noted growth in industrial, automotive and data centre markets. These figures cover the whole business. The historical studies provide neither a reconciliation with margin nor a measure of savings attributable to their methods.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/escala.html", anim_shell="on") }}

Industrial spending includes investments lasting several years. A reduction in forecast error can improve a decision without generating identifiable quarterly revenue. A quality improvement can likewise avoid future costs that do not appear as a separate line. Assessing the effect requires process records and a comparable reference.

Commercial performance may reflect demand, product mix and capacity utilisation. These variables also affect unit manufacturing cost. Attributing sales growth to the two studies would require further evidence of deployment and results at current facilities.

The forecasting study’s figures refer to a relative reduction in error. If a hypothetical error were 10%, a 12% relative reduction would take it to 8.8%. The difference would be 1.2 percentage points. This arithmetic example helps interpret the measure and does not reproduce the study’s observed errors. A comparison should always specify the original measure and the reference used.

Human review needs clear criteria and owners. A signal may justify an additional check without determining a part’s disposition on its own. The team should record the final decision and the reason for any exception. If reviewers know the model’s output, it may influence their judgement. An independently reviewed sample helps estimate that effect and enables comparison under a common criterion.

A further check concerns the date at which a prediction would have been available. The analyst can easily see which devices eventually came back when examining a historical file. The tester making the original decision could not. An evaluation should therefore freeze the information available at that point and reserve later returns for scoring. If the record includes a measurement collected only during a subsequent investigation, it cannot support the original decision. The same applies to the manufacturing transfer. A forecast made before the first lot arrives cannot use measurements from that lot. Keeping these dates visible makes the difference between an informative retrospective analysis and a result that a working team could reproduce.

For finance, the useful unit is the decision that changes. A model may improve a statistical score across thousands of ordinary devices while leaving the handful of costly cases untouched. Equally, a small improvement in an average forecast may be valuable if it prevents a delay on a transfer with a tight schedule. Ask the owner to identify the decision, the date and the alternative before attaching a monetary value. The resulting calculation should retain the cost of checking cases where the model and the existing process disagree.

## Governance of the evidence

Industrial data may include sensitive information about products, customers and processes. Owners need to establish who can consult records, how lots are linked and which measurement versions are retained. A correction made after analysis can change the interpretation of a forecast.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/resultado.html", anim_shell="on") }}

Separating training and validation matters when estimating future behaviour. Testing on later lots can reveal changes that a retrospective comparison misses. Acceptance criteria should be set before results are examined. The rate of cases referred to human review is also worth retaining.

The quality owner needs to understand the consequences of both errors. A signal worth reviewing for a high-cost product may have a different economic threshold in a high-volume product. Any change in criteria should be tied to its period and affected products.

Monitoring a new product needs a cost reference reflecting expected volume. A small increase in rejects can be material on a high-volume line. For a lower-volume family, the cost of implementing and maintaining an evaluation may dominate. The decision should consider both scenarios without automatically transferring the result from one category to another.

Monitoring can begin with a report by period and product family. For quality, it would relate tested units to confirmed rejects and known returns. For transfers, it would bring together forecast error and review days. Each report needs to indicate how many cases remain open and which lack follow-up. An apparent reduction may arise because the most recent observations have not had time to generate a return.

## How to check both outcomes

For detection, a later evaluation can compare existing limits with a policy incorporating the model’s score. It should count devices examined, confirmed rejects, false rejects and subsequent returns. Follow-up must be long enough to observe delayed returns. The historical sample of 19 returns makes uncertainty especially important.

For forecasting, the team can compare error per lot, time to qualification and review resources across several transfers. The model using all measurements is a different reference from traditional simulation. Keeping the comparisons separate avoids attributing the entire difference between approaches to feature selection.

Evidence of an advantage for one product has limited reach across the fleet. Expansion requires observing other families and demand conditions. If the improvement disappears on later lots or exception review becomes more expensive, the team has grounds to retain the earlier method.

For transfer forecasts, it helps to retain the distribution of errors alongside the average. A large error on a critical lot can delay qualification even if the annual average improves. The team can set acceptance limits by category and record how many lots require review. Comparison with the earlier method should apply the same qualification rules so that faster progress is not explained by a change in criterion.

An investment comparison needs to distinguish a one-off test from a service that must be maintained. The team can budget for data review, updated criteria and training owners. If each new family requires substantial work, expansion may cost more than the first sample suggests. Recording that effort helps assess repeatability before committing to a larger rollout.

An investment decision needs different owners for the two cases. Quality tracks returns and review cost. Engineering tracks qualification schedules and hours spent investigating discrepancies. Finance can reconcile avoidable spending with the relevant budgets. A joint presentation should preserve those differences and avoid adding hours and returns without assigning an explicit value. The most useful result would be a series that allows each assumption to be revisited when the product or demand changes.

## TI places failure analysis within its factory expansion

TI’s work on semiconductor-test underkill matters as the company brings new 300 mm wafer capacity online. Sherman’s SM1 fab began production and is expected to ramp with demand to tens of millions of chips per day. In that context, a late inspection alert can turn a local defect into a more costly lot loss. [The SM1 announcement](https://www.ti.com/en-us/about-ti/newsroom/news-releases/2025/texas-instruments-begins-production-at-its-newest-300mm-semiconductor-manufacturing-facility-in-sherman-texas) documents the planned scale, but reports no results for the failure-analysis method itself.

TI’s capital-management presentation shows capacity work across several sites, including RFAB2 in Richardson, LFAB in Lehi and SM1 in Sherman. It also discusses estimated 2026 capital spending of $2 billion to $3 billion and production phases ramping with demand. That mix means a quality-analysis test must be compared with capacity investment while keeping yield improvement separate from equipment additions. [The capital presentation](https://investor.ti.com/static-files/4e8d323e-83e6-4b70-88fd-b3e2b65969bd#page=6) lists fabs, phases and reported units for context.

Sherman represents a scale investment. TI describes plans for up to four connected fabs, 1.3 million square feet of cleanroom space and a potential $40 billion investment. The company also reports that SM1 is in production. For a failure-analysis team, the counterfactual is inspecting samples at the end of the process or finding patterns before hundreds of lots move forward. The page measures infrastructure and planned capacity, not AI-attributed savings. [The Sherman fact sheet](https://www.ti.com/en-us/about-ti/worldwide-manufacturing/sherman) gives the physical and financial figures.

{{ include_html("snippets/analisis-de-empresas/sp500/texas-instruments/capital-publicado.html", anim_shell="on") }}

TI’s network includes 15 global sites, and the company says it aims to manufacture more than 95 percent of its production internally by 2030. That supply strategy increases the value of learning from failures in its own processes, but it also requires a method to reproduce across plants and product families. A historical result in one family does not prove the same capture rate in another technology. [The worldwide manufacturing overview](https://www.ti.com/en-us/about-ti/worldwide-manufacturing) puts the case in the current footprint.

TI’s quality guidelines apply to materials, manufacturing processes, tests, controls, storage and delivery. The company assigns quality representatives to coordinate containment, corrective action and improvement with manufacturing and customers. A model estimating defect likelihood therefore needs to lead to a containment and confirmation decision, not replace it. Standards clarify responsibilities, but do not report the classifier’s performance in the cited research. [The general quality guidelines](https://www.ti.com/en-us/quality-reliability/quality/guidelines) show the correction path for cases.

## What to watch through 2028

The studies show questions that can be asked of industrial data. Establishing a current advantage would require subsequent results by product, fab and period, accompanied by the cost of decisions. The comparison should retain each measure’s denominator and distinguish validation outcomes from operating outcomes.

Return monitoring has a different horizon from a laboratory test. A yield forecast can be evaluated sooner, when wafer results are known. Keeping both timetables visible shows which evidence arrives first and which uncertainty remains.

A decision to expand use would be better supported if the improvement persisted on new lots at comparable full cost. Current revenue establishes TI’s scale. The economic test remains the cost of obtaining an accepted device and making a transfer decision with sufficient information.

Owners can document a decision to retain the earlier method for certain families. That decision provides information about the limits of application. A full assessment would include the cost of implementing the model, retaining records and reviewing its results. The benefit observed in a historical sample helps frame a working hypothesis. Expansion requires checking it in the environment and period where it will be used.

## Sources and scope

[TI and UT Dallas, Reducing Underkill](https://personal.utdallas.edu/~gxm112130/papers/techcon22.pdf#page=1) · [Ahmadi and colleagues, IEEE, Table I](https://personal.utdallas.edu/~yiorgos.makris/papers/tcad17.pdf#page=10)

[TI, assembly and test](https://www.ti.com/en-us/about-ti/worldwide-manufacturing/assembly-test) · [TI, failure analysis](https://www.ti.com/en-us/quality-reliability/faqs/failure-analysis) · [TI, Q3 2026 results](https://investor.ti.com/node/38631/pdf#page=1)

**Research cutoff** 21 December 2026. The economic examples are hypothetical. The cited studies present historical evaluations and do not establish current deployment.

[Explore all company analyses](../index.md)
