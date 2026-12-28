---
title: Procter & Gamble · How it uses AI
seo_title: "Procter & Gamble AI use cases in quality control and campaign design"
description: Detect quality anomalies during production · Prepare campaign concepts and prototypes
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-26'
hide:
- navigation
video_takeaways:
  - "Factory staff can investigate a deviation in equipment data."
  - "Pantene Europe used AI to explore concepts, packaging and ads."
  - "The cost of comparable prototypes helps assess creative effort."
---

# Procter & Gamble · How it uses AI

{{ include_html("snippets/analisis-de-empresas/sp500/procter-gamble/laboratorio.html", anim_shell="on") }}

**Research cutoff:** December 21, 2026.

## A line and a campaign

A manufacturing line produces units continuously. P&G models analyze equipment data and flag deviations for staff investigation. Microsoft documented up to a 90% reduction in time to deploy a new model version. This is the upper end of a deployment measure. It leaves open how much waste was avoided during a shift. [Microsoft · P&G](https://www.microsoft.com/en/customers/story/25077-procter-and-gamble-iot-operations)

<figure>
  <img src="/assets/images/procter-gamble/procter-gamble.jpg" width="1280" height="960" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Towers of Procter &amp; Gamble’s headquarters in Cincinnati">
  <figcaption>Procter &amp; Gamble headquarters in Cincinnati in 2019.<br><small><a href="https://commons.wikimedia.org/wiki/File:Procter_and_Gamble_World_Headquarters%2C_Cincinnati%2C_OH_%2847221090971%29.jpg">Warren LeMay from Cincinnati, OH, United States · Wikimedia Commons</a> · 2019-02-24 · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a> · Resized and recompressed</small></figcaption>
</figure>

For a Pantene Europe campaign, the team started with consumer observations and developed concepts, a packaging mock-up and prototype advertisements. P&G reported five times as many assets, five times faster work and one fifth of the cost. The figures concern Sunkiss Glow Spray. The publication provides neither counts nor a comparable cost base. [P&G · Pantene Europe](https://origprod-cus-us.pg.com/blogs/cannes-lions-international-festival-of-creativity/)

{{ include_html("snippets/analisis-de-empresas/sp500/procter-gamble/recorrido.html", anim_shell="on") }}

Dropping a campaign variant early can save creative production work. On the factory floor the cost of rejecting a unit depends on whether it was actually defective.

The cases require different human decisions. Factory staff decide how to investigate a deviation and what action is appropriate under quality rules. The brand team decides which concept represents the product and merits further testing. A fast update and an inexpensive mock-up are intermediate results. Value depends on what happens afterwards.

The economic hypotheses are testable. In manufacturing, model update and review costs should be offset by lower loss or maintenance work. In brand work, cost per approved asset should fall at comparable quality and usefulness. Public data allow the tests to be formulated while leaving unit-level results open.

The factory decision starts when a signal suggests equipment behavior has departed from expectations. The operator has batch context and can examine the situation under the applicable procedure. Subsequent action depends on inspection and quality limits. A signal may shorten time to investigation, although its value also depends on the frequency of real deviations and the cost of each investigation.

In a campaign, the team decides which consumer hypothesis merits a visual representation. A mock-up lets people discuss form, message and use before committing to production. Generating alternatives can broaden exploration. The team remains responsible for selecting brand-consistent material and checking claims. Initial speed matters less if later revisions consume the time recovered.

The industrial case focuses on models near equipment. Intervention still depends on factory procedures. A model may identify behavioral changes before visible loss appears. The alert's relevance is tested against inspections and later outcomes. A period without confirmed incidents calls for examining whether deviations were rare or detection coverage was limited.

The Pantene case connects research and creative production. A concept can change after brand review or consumer testing. Retaining versions shows what learning prompted a decision. If first generation is fast and revisions multiply, time to approval may stay unchanged. Measuring both stages avoids overvaluing the first output.

An alert may advance inspection and reduce affected material if staff can act in time. Testing needs the interval between deviation, alert and action. An alert after the batch may help root-cause analysis and have little effect on its waste. Deployment time does not describe that interval.

## Models near the line

P&G uses infrastructure that collects equipment data, supports cloud analysis and deploys models near the line. Microsoft describes Azure IoT Operations and Azure Arc as part of this architecture. Deployment helps deliver versions to distributed equipment. Platform availability and individual model performance are distinct measures. [Microsoft · IoT Operations](https://www.microsoft.com/en/customers/story/25077-procter-and-gamble-iot-operations)

A deviation can have different causes. Staff need to examine production context and apply quality procedures. A useful alert identifies a case worth review. An unnecessary alert consumes time and may interrupt work. An undetected deviation can generate later losses. Evaluation needs to measure both kinds of outcome.

The up-to-90% reduction concerns the time to deploy a new version. The percentage depends on the comparison described by the vendor. It does not report inspection hours or defects avoided. Valuation needs update frequency, hours per update and infrastructure and validation costs.

Statistical process control and usual inspection provide useful comparators. A trial can observe equivalent batches under common quality criteria. It should record reviewed alerts, confirmed deviations, losses and line availability. Simultaneous changes to sensors or procedures make model attribution difficult.

Infrastructure allows development and deployment to be separated. A team can prepare a version and distribute it to industrial environments requiring their own validation. Elapsed time to availability contains waiting and active work. Reducing waiting can accelerate an update without releasing an equal number of staff hours. Capacity estimation needs both clocks and approval tasks.

Plants can have different equipment and production patterns. A version working well on one line needs validation before broader use. Confirmed deviations allow alerts to be compared with inspection outcomes. Reviewing alerts alone leaves unflagged deviations unmeasured. An independent sample can provide information about them.

The equipment effectiveness measure described by Microsoft combines availability, performance and quality. An intervention can improve one dimension and affect another. Stopping a line for inspection can reduce availability and avoid waste. Valuation must include both effects and staff time. The aggregate indicator provides plant context and needs a breakdown for attribution.

A batch-level trial can compare the usual and assisted routes under similar products and shifts. Retain total production, alerts and confirmed inspections. Batch quality can also be observed after leaving the line. Downtime and discarded material need common units when comparing plants with different speeds.

If a version reduces deployment time, separate engineer hours, waiting and validation time. A change in any can explain the calendar reduction. Infrastructure improvement can benefit other models beyond the observed case. To value investment, assign avoidable hours to teams that actually used them.

Results can vary with failure frequency and equipment stability. A model producing many alerts for a new product needs review before transfer. Comparison can hold production volume constant and observe cost per conforming unit. This establishes whether additional inspection work offsets avoided loss.

Consider two updates that each reach the line one day earlier. One eliminates several hours of engineering work, while the other merely removes a queue between approvals. Both improve elapsed time, but their capacity effects differ. The evaluation should record the work of validation and the production window in which a version can safely be introduced. A faster distribution platform can create scheduling flexibility even when staff hours remain unchanged.

## The pack that slips through

Suppose a camera checks seals on a packaging line. Every time it diverts a pack, an operator checks the seal. By the end of the shift the factory has a detailed count of false alarms. Defects the camera missed went out with the product.

[P&G’s manufacturing priorities](https://us.pg.com/blogs/product-supply-four-priorities/) and its [agreement with Microsoft](https://news.microsoft.com/source/2022/06/08/pg-and-microsoft-co-innovate-to-build-the-future-of-digital-manufacturing/) explain the interest in bringing analytics to the line. To test the kinds of benefits P&G seeks through its [technology strategy](https://origprod-cus-us.pg.com/blogs/executive-talks-innovation-vittorio-cretella/), I would also draw a random sample from the accepted stream and keep the camera’s decision from the inspector.

NIST distinguishes [process capability](https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm) from [acceptance sampling](https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc21.htm). The first question is whether the line keeps seals within tolerance. The second is what decision to make about a lot based on a sample. Changing a camera threshold can affect the latter without improving the seal.

In a test lot with twenty known defects, increasing sensitivity catches three more faulty packs at the cost of checking forty more good ones. The value depends on the harm avoided and how long each check takes.

{{ include_html("snippets/analisis-de-empresas/sp500/procter-gamble/decision.html", anim_shell="on") }}

## From observation to prototype

The Pantene Europe team used consumer observations to guide campaign concepts. Generative assistance enabled alternative visual material and prototypes. The case describes a creative stage before final approval. Launch decisions still depend on brand, claims review and suitability for the market. [P&G · campaña](https://origprod-cus-us.pg.com/blogs/cannes-lions-international-festival-of-creativity/)

Asset count can rise through variants of a single idea. Productivity comparisons need a definition of an asset and a distinction between concepts, mock-ups and advertisements. An additional variant may add little learning. An alternative that helps reject a direction early can be valuable even if never published.

The one-fifth cost claim needs a boundary. Depending on the calculation, it may include prototype production, creative work or external services. The publication provides no breakdown to reconstruct it. An internal comparison should include review, rights, adaptation and tool costs for equivalent assets.

A blind assessment under agreed criteria can compare clarity, brand fit and decision usefulness. Distinguish accepted assets from all generated assets. If rejected alternatives rise, selection cost can absorb some savings. Commercial impact requires later tests with campaign outcomes.

A prototype can have value without becoming an advertisement. It can help choose between messages and reduce the cost of discarding a direction. Measuring that learning calls for recording the decision and supporting research. Variant count does not show how many distinct hypotheses were tested. Grouping by concept helps interpret creative productivity.

The comparator can use templates and a creative team familiar with the brand. Both methods need the same research and approval criteria. A trial can select equivalent briefs and record preparation, review and adaptation hours. Results should include rejected assets to calculate cost per approved piece.

Prototype quality can be assessed before publication against clarity and suitability criteria. Sales evaluation needs a later design observing exposure and commercial behavior. First-stage results help select assets for testing. Directly assigning sales to them would mix content production and market performance.

A creative brief specifies audience, message, format and brand constraints. If it changes during testing, cost comparison becomes unclear. An approved asset should meet the same criteria in both routes. Retain selection and review effort, which can rise when variants become inexpensive.

A packaging mock-up helps discuss an idea. Physical production requires additional material and manufacturing checks. The economic test should state where the prototype stage ends and what work remains. Lower exploration cost can be valuable even if final production cost remains unchanged.

For a global brand, adapting an asset across markets requires review of language, claims and local rules. Fast generation may shift effort into that review. Cost per useful prototype includes adaptation hours needed before a decision. Evaluation should distinguish exploratory prototypes from publication-ready materials.

For a packaging mock-up, the team can record which design questions the prototype resolves. One may clarify how consumers understand the product benefit, while another may reveal that a visual treatment is difficult to distinguish from an existing line. The decision record links the evidence to the next design revision. Counting generated images alone cannot show whether either question was answered. A comparable conventional prototype should be assessed against the same questions and with the same reviewers.

## What the percentages measure

Model deployment, production quality and creative preparation have different denominators. A shorter deployment time may recur several times monthly. Waste is measured by batch or unit. Creative cost can be measured per approved prototype. Keeping these units separate avoids converting extreme percentages into group savings.

Microsoft publishes a maximum deployment reduction, while P&G describes a campaign case. Scope and dates differ. Neither provides a distribution across all plants or brands. Portfolio evaluation needs coverage and variation, including cases where the tool changes little work.

{{ include_html("snippets/analisis-de-empresas/sp500/procter-gamble/avisos.html", anim_shell="on") }}

The comparison base can change when infrastructure is renewed. If earlier updates required manual coordination, some improvement may come from deployment automation. Model maintenance and performance verification remain costs. Attributing savings to AI requires separating these contributions.

Creative speed can also depend on a different organization of work. A team with early access to research and templates may advance faster. A fair trial should give the comparator the same materials and review time. This observes the additional benefit of the generative method under similar conditions.

Faster deployment can allow more frequent version trials. That possibility also increases the need for validation and records. Period comparisons should identify how many versions were deployed and their coverage. More updates can reflect experimentation, maintenance or correction of failures. Time per deployment does not describe those reasons.

In the creative case, five times as many assets and one fifth of the cost need a consistent unit. If the new route produces simple variants and the prior one delivered finished advertisements, unit-cost comparison would mislead. Evaluation must distinguish stages and specifications. The case publication lacks detail to normalize those differences.

The phrase “up to” describes a reported upper endpoint. Estimating an expectation needs a distribution and volume weights. Small and large plants can show the same percentage reduction with different economic effects. Comparisons should retain each plant's prior baseline and specify the observation period.

In a campaign, speed, quantity and cost may use different bases. Dividing the published multipliers cannot establish cost per asset without knowing whether scope and denominators match. A test per approved deliverable would resolve that ambiguity. It should preserve format mix and post-generation work.

Speed comparison needs an explicit start and end. Preparing a version and deploying it to a line are different activities. Likewise, creating a first image and approving an asset set take different times. Stage records show whether an initial saving persists through closure.

## From cases to the accounts

P&G reported &#36;23,276 million of net sales for the quarter ended September 30, 2026, its first quarter of fiscal 2027. The report describes organic growth driven primarily by volume and mix. Sales aggregate many brands and markets. They do not measure the effect of the two AI cases. [P&G · Q1 FY2027](https://us.pg.com/newsroom/news-releases/PG-Announces-Fiscal-Year-2027-First-Quarter-Results/)

{{ include_html("snippets/analisis-de-empresas/sp500/procter-gamble/escala.html", anim_shell="on") }}

Cost of sales includes manufacturing and other items. Avoided waste may affect a portion of that cost, while deployment and review create their own expense. An internal reconciliation would need losses per batch, eligible production and incremental costs. Public figures do not provide that bridge to consolidated margin.

In brand work, prototyping is one part of marketing expenditure. Production savings may be reassigned to research or distribution. If more assets are generated at the same spend, improvement appears as capacity. Valuation needs evidence of use and quality. Sales impact requires a separate market comparison.

Expansion should separate shared and incremental costs. An industrial platform can serve several plants, while each needs integration and validation. Creative services can reuse tools and need local adaptation. Marginal cost for a new plant or brand may differ from the average for early adopters.

For a plant estimate, avoided waste can be valued at incremental material and process cost. Recovered production may contribute margin when demand and downstream capacity exist. Avoid counting the same material as avoided waste and additional sales without reconciliation. Impact depends on when a deviation is found and what action follows.

Brand accounting can include external fees and internal time. A lower invoice can move work to the internal team. Net savings require adding both and distinguishing fixed contracts from variable cost. If the agency retains the same contract, fewer production hours may release capacity without changing expense. Document how that capacity is used.

A factory reconciliation can start with units produced, discarded and recovered. Material and process costs estimate avoidable losses. Additional availability generates margin only if it becomes saleable production. If another stage is the bottleneck, the effect may remain available capacity. Horizon and demand condition valuation.

For brand work, immediate contribution can be measured in avoided external spend or usable internal hours. Campaign results also depend on distribution, price and product. A separate commercial test can compare equivalent campaigns. Consolidated sales cannot isolate the effect of one mock-up.

To explain financial impact, track external spend per campaign and internal hours per approved asset. If budget does not fall, more useful assets can increase creative capacity. Valuation requires those assets to inform real decisions. Unused variants do not equal additional sales.

## Two economic tests

Assume 20 model updates monthly. Each releases 5 net hours at &#36;60 per hour. Capacity is worth &#36;6,000. With &#36;4,800 incremental cost, the balance is &#36;1,200. At 3 hours per update, value is &#36;3,600 and the balance −&#36;1,200. Break-even is 4 hours.

{{ include_html("snippets/analisis-de-empresas/sp500/procter-gamble/capital-publicado.html", anim_shell="on") }}

For brand work, assume 100 approved prototypes monthly. At 90 net minutes recovered and &#36;40 per hour, capacity is worth &#36;6,000. With &#36;5,000 incremental cost the balance is &#36;1,000. At 60 minutes, value is &#36;4,000 and the balance −&#36;1,000. Break-even is 75 minutes.

{{ include_html("snippets/analisis-de-empresas/sp500/procter-gamble/coste.html", anim_shell="on") }}

These are hypothetical scenarios. Net time deducts validation, selection and corrections. Incremental cost includes support and tools. If released capacity is unused and avoids no expense, hourly valuation can exceed financial savings. Test assumptions against actual records before deciding.

{{ include_html("snippets/analisis-de-empresas/sp500/procter-gamble/resultado.html", anim_shell="on") }}

With fixed costs unchanged and half the volume, time thresholds double. Update and prototype mix also changes the average. Category sensitivity helps identify where to expand and where to retain the usual procedure. Both economic models exclude unproven commercial revenue.

In the factory example, four hours per update equal eighty monthly hours. At &#36;60/hour that is &#36;4,800, equal to assumed cost. If the vendor's reported time were mainly deployment waiting, it could not be used directly as labor hours. Testing needs active work and cost per version before calculating the balance.

In brand work, 75 minutes per prototype equals 1.25 hours at &#36;40, or &#36;50 per unit. One hundred units cover the assumed &#36;5,000. If only fifty prototypes qualify, break-even rises to 150 minutes at unchanged cost. Asset mix and approval quality determine whether the scenario can persist.

If factory work recovers four gross hours and consumes one in additional validation, the balance uses three net hours and becomes −&#36;1,200. The decision changes even with faster deployment. The example requires human activity and platform costs to be measured. It does not turn the 90% maximum into a savings forecast.

For brand work, if variant selection adds twenty minutes to ninety gross minutes recovered, seventy net minutes remain. At one hundred pieces and &#36;40/hour, capacity is worth about &#36;4,667 and the balance is about −&#36;333. Cost per approved asset captures that additional work.

Factory sensitivity shows the effect of frequency. With ten updates and the same &#36;4,800 cost, each would need eight net hours at &#36;60 per hour. Test that figure against engineering records. If some cost varies per update, recalculate the threshold using that structure.

## Governance and conditions for expansion

A phased expansion can set quality and cost limits before testing. Manufacturing should measure loss per batch and update time. Brand work calls for cost per approved prototype and assessed quality. If a favourable result disappears after including review or waste, the economic hypothesis should be revisited.

Through 2028, distributions by plant and asset type with comparable baselines and periods would help. Repeated results across conditions would establish reach. Current figures identify concrete cases. Investment decisions require verification of capacity use, incremental costs and sustained quality.

Periodic review can compare plants by equipment and product type while retaining volume differences. Quality teams need records of alerts, inspections and observed losses. Technology can verify deployment time and stability. Finance can test use of recovered hours. This separation helps establish whether infrastructure improvement reached a manufacturing outcome.

For campaigns, the owner should record approval criteria before testing and retain outcomes for accepted and rejected assets. Rights and claims reviews are part of the process. Tool or instruction changes can alter quality. Repeating evaluations with identified versions helps decide whether to retain the route for a specific asset type.

Factory review should be able to stop a version if quality deteriorates. The team retains change records, inspection outcomes and validation decisions. Equipment and product differences require applicability review before transferring a version. Monitoring should include late losses and changing operating conditions.

Brand approval needs owners for claims, rights and local adaptation. Teams can retain links between research, concept and approved asset. Periodic evaluation should compare cost per asset and quality with the usual method. If review absorbs the improvement, limit use to formats where value persists.

Owners can expand first to a line or prototype type with sufficient data. The decision should retain comparators, periods and costs. Product, demand or tool changes require assumptions to be revisited. Public evidence identifies concrete possibilities. Persistence of benefit requires unit-level operating outcomes.

Quality owners need inspection criteria and version traceability. Brand teams need to review claims, rights and material suitability. The tools have different owners and risks. Evaluation should record changes in sources, data and procedures to investigate unexpected results.

[Explore all company analyses](../index.md)
