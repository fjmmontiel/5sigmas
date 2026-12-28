---
title: Netflix · How it uses AI
seo_title: "Netflix AI use cases in TV recommendations and promotional clips"
description: Discover what to watch on TV · Find clips suitable for promoting a title
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-26'
hide:
- navigation
video_takeaways:
  - "AI Discover lets viewers pick and refine a topic on supported TVs."
  - "MediaFM combines video, sound and text to retrieve clips."
  - "Time to playback and cost per approved clip measure different processes."
---

# Netflix · How it uses AI

{{ include_html("snippets/analisis-de-empresas/sp500/netflix/laboratorio.html", anim_shell="on") }}

**Research cutoff:** December 21, 2026.

## A session and a clip

Someone turns on a television and wants something light without having a title in mind. AI Discover lets the viewer choose and refine a theme to explore recommendations. Netflix combines a generative layer with its existing recommender. The announced rollout began with a small US group, in English, on supported televisions. [Netflix · AI Discover](https://about.netflix.com/en/news/introducing-ai-discover)

<figure>
  <img src="/assets/images/netflix/netflix.jpg" width="1280" height="961" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Former Netflix headquarters in Los Gatos">
  <figcaption>Netflix headquarters in Los Gatos, California, photographed in 2008.<br><small><a href="https://commons.wikimedia.org/wiki/File:Netflix_headquarters.jpg">Coolcaesar at English Wikipedia · Wikimedia Commons</a> · 2008-07-06 · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · Resized and recompressed</small></figcaption>
</figure>

In another workflow, a team seeks clips to promote a film or episode. MediaFM combines synchronized video, audio and text representations to retrieve candidates. Netflix evaluated retrieval against clips rated by annotators. The technical test reports improvements over study baselines. Teams retain the editorial decision. [Netflix · MediaFM](https://netflixtechblog.com/mediafm-the-multimodal-ai-foundation-for-media-understanding-at-netflix-e8c28df82e2d)

{{ include_html("snippets/analisis-de-empresas/sp500/netflix/recorrido.html", anim_shell="on") }}

Choosing a programme to watch and choosing a clip to promote it pose different questions. The viewer decides whether to keep watching and the editor whether the clip represents the work fairly.

The cases work on the catalog for different audiences. On television, the member decides what to play. In promotion, the editor decides which clip serves an asset. A selected recommendation and a retrieved clip are intermediate outcomes. Value requires observing member satisfaction or editorial work through approval.

The discovery hypothesis is that a thematic route reduces time to satisfactory playback and improves experience. For clips, useful candidates should reduce cost per approved fragment. Each test needs its own comparators and units. Published technical results leave their contribution to revenue or margin open.

The television product decision occurs on a shared screen. A viewer may search for the family and change direction after seeing options. Theme usefulness depends on session context. Recording refinements helps show whether the member finds something suitable. Clicks can increase through satisfying exploration or difficulty choosing.

The editorial decision has another horizon. A candidate may look promising initially and be discarded after reviewing full context. The editor needs to establish whether it represents the title and fits the format. A ranked list can shorten initial search. Evaluation needs to follow clips through approval and record later revisions.

A member can explore a theme without playing anything in that session. The experience may have helped discover the catalog for later or left them dissatisfied. Analysis needs a follow-up window and a direct satisfaction measure. Immediate playback is partial evidence. Define a favourable outcome before observing the trial.

A retrieved clip can look appropriate and lose meaning when separated from dialogue. Editorial review checks context and campaign purpose. Evaluation can record rejection reasons and time to find an alternative. This shows whether combining modalities reduces reviews that matter to the team.

A session example helps define success. The member chooses a theme, reviews recommendations and plays a title. They may leave it quickly and search again. First play measures an action, while continuation adds partial evidence of satisfaction. Retain both and observe later ratings where possible. Include sessions without playback in the denominator.

## Discovery on television

Netflix already ranked titles and rows using preference and viewing signals. In 2024 it described Metaflow as infrastructure for bringing data and machine learning applications to production. In 2025 it presented TV experience changes and an opt-in generative search test on iOS. Those initiatives have different scopes. [Netflix · plataforma ML](https://netflixtechblog.com/supporting-diverse-ml-systems-at-netflix-2d2e6b6d205d)

AI Discover offers themes and related recommendations. Viewers can explore more specific options or request alternatives. A useful answer must fit the context and available titles. The experience integrates thematic selection and personalization. The announcement gives neither sample size nor retention outcomes.

A trial can compare the new experience with usual rows and thematic filters, keeping catalog and device comparable. Measure time to play, abandonment and satisfaction. Time can rise when exploration is enjoyable. Member satisfaction with the choice also needs observation.

Retention is observed over longer horizons than a session. Members in the initial group may differ from others. Random assignment of eligible accounts could estimate changes under similar conditions. Analysis should document actual exposure and concurrent catalog or interface changes.

The usual recommender already uses behavioral signals to rank options. AI Discover adds an explicit way to express intent through themes. Comparison should identify the additional value of that interaction over a well-ranked row. If available catalogs differ across groups, playback differences may come from titles rather than discovery method.

The November announcement describes a limited introduction. An eligible account may have access without opening the tab. Another may open it several times in a session. Analysis should distinguish experimental assignment, exposure and use. An estimate per assigned account retains the effect of some members not adopting the feature.

Shorter time to play can mean accepting a less satisfying option. Longer time can reflect useful exploration. Subsequent satisfaction and early abandonment add context. Retention needs a defined horizon and enough observations to detect small differences.

A conventional filter can narrow by genre or duration. The comparator may offer some of the same thematic utility. A trial should keep presentation and catalog as similar as possible. If the new experience gets more screen space, visibility may explain part of the outcome. Recording design changes helps separate effects.

The assignment unit can be the account to observe outcomes across devices. A viewer may start on television and continue elsewhere. Measurement should define which activity is attributed to the eligible experience. Aggregate follow-up protects individual information and permits retention evaluation over a stable window.

A catalog update can change recommendations even if the model stays fixed. Record titles available by region and date. The same theme can yield different results because of rights and preferences. A concurrent trial helps retain comparable conditions. Review outcomes when device mix changes.

## Retrieving editorial candidates

MediaFM combines visual, audio and textual scene information. Its representation can support different content-understanding tasks. Netflix says teams use outputs as information for decisions. Deployment varies by task. Retrieving a candidate alone does not complete campaign production.

In the clip-retrieval test, human annotators identified fragments suitable for showcasing a title. Netflix selected 6–10 positives per title and a positive-to-negative ratio of 1:3. The metric was average precision. Test-set composition conditions interpretation of the result. [Netflix · evaluación](https://netflixtechblog.com/mediafm-the-multimodal-ai-foundation-for-media-understanding-at-netflix-e8c28df82e2d)

Netflix compares MediaFM with SeqCLIP and external baselines. The publication reports better performance on evaluated tasks. An ablation examines the contribution of combining modalities and contextualizing representations. Technical improvement belongs to those tasks and criteria. It does not directly determine editorial hours saved.

An editorial trial can assign comparable titles to usual search and assisted retrieval. Editors would review candidates under common suitability and rights criteria. Include review time and later corrections. Quality can be assessed without knowing which route produced each candidate.

A multimodal representation brings together signals describing different aspects of a scene. Images provide visual context, audio sound information and text linguistic content. Combining them can help retrieve candidates when one signal is ambiguous. Editors still need to check that a fragment works in campaign context.

Average precision for retrieval reflects candidate ordering and positive labels. Improvement can concentrate in particular titles. Selected positives and negatives condition the value. Comparison with SeqCLIP and external baselines uses the published task. The results alone do not provide a monetary saving.

Production evaluation can sample titles by genre, language and length. A dialogue scene and an action scene can require different signals. A global mean can hide categories where the system adds little. Group-level precision helps decide which titles need more review and where usual search remains effective.

The clip benchmark uses selected positives and negatives. The 1:3 ratio helps compare models within that set. A real search may have a different ratio. Precision depends on that composition. An editorial trial should record the real share of useful candidates to estimate expected work per approval.

Compared models include internal and external baselines. Measured advantage can vary across tone, genre and retrieval tasks. Improvement on one task does not determine another's performance. Using a representation for a campaign needs a purpose-specific test. Retain category and title results.

An editorial search can start with a campaign brief defining tone, duration and audience. The editor needs a small set of relevant candidates. Comparing methods on the same brief observes search time and quality. A clip approved after several corrections must include those hours in its full cost.

For a title-level test, the editor can record the first approved candidate and how many candidates were examined. The same candidate may serve several formats after review. Count reuse separately from new approvals to avoid overstating output. A search that finds no suitable clip still consumes time and belongs in the cost calculation. Keeping unsuccessful searches makes the comparison more representative of editorial work.

## What each test measures

AI Discover's launch defines a small compatible population. The publication does not report account counts or usage rate. Tab availability and choosing to use it are different measures. Comparing volunteers with people who do not open it can confound prior preferences with effect.

MediaFM's average precision summarizes classification under particular labels and test mix. It is not a campaign success rate. The outcome depends on annotator criteria and negative selection. Comparing periods or titles requires equivalent definitions and samples.

{{ include_html("snippets/analisis-de-empresas/sp500/netflix/avisos.html", anim_shell="on") }}

A title may have many possible fragments and few suitable selections. Editorial cost depends on how many candidates a person reviews. Better retrieval can reduce that queue if useful options appear earlier. Testing should observe approved-clip rank and subsequent work.

The difference between technical measurement and deployment matters for scale. Offline evaluation retains controlled conditions. Operations introduce new titles, catalog changes and editorial criteria. A production sample can show whether improvement persists and which categories need intervention.

For rollout interpretation, separate eligible, exposed and active accounts. The initial announcement provides no such counts. Device availability can limit the population. Comparing all members would mix in people unable to use the feature. The unit of analysis should match trial assignment.

The clip test selected positives and negatives under a specific design. Production can have a very different share of useful candidates. Observed precision changes with that proportion. Evaluation on real searches can complement the benchmark and record how many candidates are reviewed before one is approved.

Ablation helps study modalities and contextualization within the test. Changing several components at once makes their effects harder to separate. Technical results can guide model development. Editorial decisions also need time and quality comparisons in the actual workflow, where criteria may vary across campaigns.

Offline results depend on label consistency. Annotators may disagree on which scene best represents a title. A reviewed sample can examine disagreements and refine criteria. Future evaluation should retain label and model versions so comparisons remain reproducible. Final editorial judgment retains its own review.

Small groups can produce retention estimates with wide uncertainty. An inconclusive difference may reflect low volume or a small effect. Intervals and horizon would help interpret results. The initial availability announcement serves a different purpose from a statistical retention evaluation.

Average precision and review time answer different questions. Better ordering can be valuable if it places suitable candidates first. The relationship depends on review budget and required quality. A trial can compare how many candidates are examined before approval. That connects technical evaluation to actual work without assuming automatic equivalence.

The reported clip evaluation uses average precision. This measure summarizes how well relevant candidates rank across the retrieval result. It cannot be interpreted as the share of all catalog clips that would be approved in a live campaign. The distinction matters when a title has few usable scenes or when an editor applies constraints beyond the annotation task.

## What the household would have watched otherwise

A family has already chosen a series and finds the episode in the first row. The system can attribute the play to that row. Had the title been in the second row, the family might have done exactly the same thing ten seconds later.

Netflix explains its [recommendation signals](https://help.netflix.com/en/node/100639/), provides a [viewing history](https://help.netflix.com/en/node/101917) and offers [profiles](https://help.netflix.com/en/node/10421). A shared profile combines several people’s choices. In a test I would keep visits from one account together and distinguish two situations. One is continuing a series. The other is discovering a title for the first time.

The [system’s evolution](https://netflixtechblog.com/netflix-recommendations-beyond-the-5-stars-part-2-d9b96aa399f5) and research on [the impact of personalisation](https://netflixtechblog.com/measuring-the-impact-of-personalized-recommendations-4c26be3a4d96) suggest looking at the whole session. Across two comparable groups of a thousand visits, a new row could gain eighty starts while other surfaces lose seventy. Total starts would rise by ten, before checking how much people subsequently watched.

{{ include_html("snippets/analisis-de-empresas/sp500/netflix/decision.html", anim_shell="on") }}

## From cases to the accounts

Netflix reported &#36;12,874 million of revenue and a 34.6% operating margin in Q3 2026. The letter attributed growth primarily to subscriptions, with advertising and currency contributions. The quarter precedes the public AI Discover announcement. The letter does not allocate revenue to the cases examined. [Netflix · Q3 2026](https://www.sec.gov/Archives/edgar/data/1065280/000106528026000290/ex991_q326.htm)

{{ include_html("snippets/analisis-de-empresas/sp500/netflix/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/sp500/netflix/escala.html", anim_shell="on") }}

Discovery experience may affect satisfaction and retention, but an additional play does not automatically equal a retained subscription. Valuation needs comparable cohorts, horizon and incremental margin. Observe whether the change shifts plays between titles without changing total use too.

For promotion, cost includes search, review, editing and approval. Earlier retrieval may save work while final production stays the same. Reviewing more candidates can increase cost. A financial bridge needs hours per approved clip and incremental platform and rights costs.

Catalog scale allows representations to be reused across tasks. Shared-cost allocation needs an explicit rule. Expansion should consider incremental task cost and the full cost of maintaining infrastructure. Consolidated margin combines many effects beyond the model.

Financial retention contribution needs an estimate of churn change attributable to the experience. Average revenue per account is not incremental margin. Variable costs and horizon matter. An account that would have remained anyway adds no incremental retention contribution. Attribution requires a defensible comparison.

Editorial work can be valued by search, review and correction time per approved clip. If the system generates many candidates, selection cost can rise. Include licenses and checks relevant to use. Savings in one stage may shift to another, so follow the process through publication.

A cost bridge can identify infrastructure shared with other catalog-understanding tasks. A marginal decision uses additional costs of introducing a task. Full evaluation includes maintenance and renewal. Showing both prevents an allocation rule from obscuring the economics of expanding a specific use.

The quarterly letter covers a period closed before the AI Discover announcement. Financial growth in that quarter cannot be attributed to the later announced rollout. Valuing a future experience needs a horizon aligned to cohorts. Advertising and currency also affect consolidated trends.

For promotion, representation reuse can lower marginal cost of another search. Catalog maintenance and review still consume resources. Title-level analysis should separate sunk from additional costs. Campaign contribution requires following approved assets and outcomes under appropriate commercial designs.

Retention valuation needs margin per account and a period. Price and cost differences across plans can affect the average. A trial can calculate contribution by segment before aggregation. It should also observe changes in consumption or service cost. Higher usage can have different economic effects across contexts.

For retention, a comparison can distinguish cancellation, reactivation and plan change within a consistent window. These events have different revenue and cost implications. A model can increase viewing without changing the probability of renewal. An economic assessment should connect measured account outcomes to contribution under the relevant plan, including any incremental service costs.

## Two economic tests

Assume 100,000 eligible accounts monthly for discovery and a hypothetical retention increase of 0.1 percentage points. That is 100 additional accounts. At &#36;40 contribution per retained account over the chosen horizon, value is &#36;4,000. With &#36;3,000 incremental cost, the balance is &#36;1,000. Break-even is 0.075 percentage points.

For clips, assume 200 approved fragments monthly. At 15 net minutes recovered per clip and &#36;60 per hour, capacity is worth &#36;3,000. With &#36;2,400 incremental cost, the balance is &#36;600. At ten minutes, value is &#36;2,000 and the balance −&#36;400. Break-even is twelve minutes.

{{ include_html("snippets/analisis-de-empresas/sp500/netflix/coste.html", anim_shell="on") }}

These scenarios are hypothetical. Retention needs measurement against a comparable cohort over a defined horizon. Editorial time deducts review and corrections. Capacity becomes financial savings only if it avoids expense or is productively used. Allocate shared costs explicitly.

{{ include_html("snippets/analisis-de-empresas/sp500/netflix/resultado.html", anim_shell="on") }}

With fewer eligible accounts or approved clips, thresholds rise if costs stay fixed. Satisfaction and quality effects can invalidate a positive balance. A real trial needs stopping criteria and adequate observation. The model does not assign assumed values to Netflix.

In the retention example, 0.075 percentage points equals 75 accounts out of 100,000. At &#36;40 per account they cover &#36;3,000. At a 0.05-point increase, 50 accounts yield a −&#36;1,000 balance. Set the horizon and contribution per account before observing results.

For clips, twelve minutes across 200 approvals equals forty hours at &#36;60. If additional review consumes five minutes of a gross fifteen recovered, ten remain and the balance turns negative. Evaluation should record rejected clips and correction work.

In retention, 0.1 percentage points means one account per thousand eligible. That conversion requires a causal increase and contribution per account on the same horizon. If improvement merely advances a renewal that would have happened anyway, incremental value changes. The test needs the full period.

For clips, break-even depends on approved count and net hours per unit. If only 100 clips qualify at the same &#36;2,400 cost, 24 minutes per clip are needed at &#36;60 per hour. Sensitivity helps value partial expansion. The scenario excludes campaign revenue without demonstrated attribution.

The retention scenario assumes additional accounts remain over the valued horizon. Shorter retention lowers contribution per account. At &#36;20 per account, the 100 hypothetical accounts would contribute &#36;2,000 and the balance would be −&#36;1,000. Sensitivity shows why measuring one immediate renewal may be insufficient.

The discovery calculation can be challenged with an actual randomized cohort estimate. If the uncertainty interval includes outcomes below break-even, the result remains uncertain even when the point estimate is positive. For clips, a paired title trial can estimate the distribution of review time. Include titles where no candidate is approved, since their search costs still occur.

## Governance and conditions for expansion

Phased evaluation allows version comparisons and detection of quality changes. A title representation may need updating when material changes. A favourable technical result needs error monitoring in new categories. Review should record versions and annotation criteria.

Through 2028, outcomes by eligible cohort and comparable title would help. Discovery needs satisfaction, time and incremental retention. Clips need quality, review minutes and cost per approval. Current public figures delimit tests and initial rollout. Financial contribution remains unattributed.

Expansion can set satisfaction and quality criteria before a trial. Review results by device and content category. Editorial teams need traceability of candidates and decisions. When model version or catalog changes, check whether results remain comparable.

Product and promotion owners have different criteria. One can observe retention and experience; the other, approval cost and quality. Joint review can share infrastructure without adding incompatible metrics. Publishing periods and definitions would allow future outcomes to be tested against the hypotheses.

An owner can review recommendation and clip samples after major changes. Review should distinguish catalog, representation and interface errors. Each has a different correction. Version traceability helps verify whether correction improves comparable outcomes and whether scope needs temporary restriction.

Expansion should retain a comparator and quality criteria. Discovery needs member experience over a sufficient period. Clips need cost per approval including full review. Public evidence identifies concrete possibilities. Confirming return requires internal outcomes with consistent units and baselines.

Deployment follow-up can retain versions and dates of annotation criteria. If the definition of a suitable clip changes, historical comparison needs label review. In product, interface changes can alter usage without changing recommendations. Owners should document those changes before interpreting a trend as model improvement.

Product owners should define discovery outcomes that justify expansion. A trial can preserve satisfaction, catalog availability and privacy criteria. Editorial teams need to review candidates, rights and context before publication. Each workflow needs owners and correction routes.

[Explore all company analyses](../index.md)
