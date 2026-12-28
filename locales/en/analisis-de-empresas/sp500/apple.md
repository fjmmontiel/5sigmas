---
title: "How Apple applies AI on devices and in the cloud"
seo_title: "How Apple applies AI on devices and in the cloud"
description: "How apps choose where Foundation Models tasks run, what Private Cloud Compute protects and how to measure the impact."
lang: en
date: 2026-12-03
video_date: 2026-12-04
date_modified: 2026-12-26
hide:
  - navigation
video_takeaways:
  - "An app can run a task on the device or request server capacity."
  - "Text length affects that choice."
  - "Compare the time and corrections needed to finish the same task on each route."
---


# How Apple applies AI on devices and in the cloud

{{ include_html("snippets/analisis-de-empresas/sp500/apple/laboratorio.html", anim_shell="on") }}

## A note needed before a meeting

A director opens a work note on her phone and asks for a summary before a meeting. The note contains two pages of observations, several decisions and a list of people responsible for following them up. Mobile reception is poor. If the app can produce a useful summary with the model on the device, she could read it there and then. If the task requires information from other documents or a comparison across an entire folder, the same request may need more context and a connection. This hypothetical scene reveals the choice behind a simple commercial promise, help at the moment it is needed.

<figure>
  <img src="/assets/images/apple/apple.jpg" width="1440" height="1080" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Aerial view of the circular Apple Park building at sunset">
  <figcaption>Apple Park, Cupertino, in 2024. The headquarters provides corporate context for the analysis of on-device and cloud AI.<br><small><a href="https://commons.wikimedia.org/wiki/File:Apple_Park_aerial_view%2C_June_2024.jpg">Nils Huenerfuerst · Wikimedia Commons</a> · 2024-06-24 · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a> · Resized and recompressed</small></figcaption>
</figure>

The difference reaches the business through several routes. A phone that handles frequent tasks may become more valuable to its owner. An app that works reliably may give its developer a reason to integrate Apple’s tools. A feature that fails while someone is travelling may fall out of use even if its first demonstration was impressive. Model size alone establishes none of these outcomes. The useful measures are whether people finish the task, how long they wait and whether they have to correct the result.

Apple sells devices and operates services that accompany them. It also offers developers a framework for incorporating models into their apps. Its approach brings those three activities together in one experience. Following the request through to the result, then returning to the accounts, helps distinguish what the company has made available from the evidence still needed to establish its economic value.

## An app chooses where the task runs

The Foundation Models framework lets developers use models built into compatible devices, access Private Cloud Compute and work with server model providers. Apple also documents ways to generate structured responses and connect tools defined by the app. These are components from which developers can build a workflow. The app still has to decide what information to supply, which responses to accept and what to do when a service is unavailable.

{{ include_html("snippets/analisis-de-empresas/sp500/apple/avisos.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/sp500/apple/donde-se-ejecuta.html", anim_shell="on") }}

Suppose the note says that Ana will send the budget on Friday. A structured output could separate the name, action and date. The app would need to check that the text actually identifies Ana and that Friday can be resolved to a date. If two Fridays are plausible or the author added a condition, confidently filling in the fields could introduce an error. A well-designed interface keeps the original passage visible and lets the user review the proposal before it becomes a commitment.

The model’s location changes the options. A local task can continue offline when the device and feature support it. A server request depends on connectivity, availability and access conditions. The app can offer a partial response, ask permission to continue or leave the task until later. Apple’s documentation does not establish that every app automatically chooses the same route. The choice affects waiting time, privacy and the work the person ultimately has to do.

## Context changes the decision

The context window determines how much information the model can receive in a session. Apple describes local Core models with 3 billion parameters and windows of 4,000 to 8,000 tokens, and Core Advanced with 20 billion parameters and an 8,000-token window. For AFM Cloud it specifies 32,000 tokens. Tokens are units of text processed by the model, and their number depends on the content and language. Apple notes that window size can vary by model, device and system version.

A short document may fit comfortably within the local window. A folder of minutes, emails and attachments may exceed the available capacity even when the requested answer is only a few lines long. The app can split the material, retrieve relevant passages or use a model with a larger window. Splitting reduces the load per request and creates another risk. A condition stated at the beginning may disappear when a later section is summarised. Combining the summaries requires a check that those conditions survive.

Consider two versions of a commercial contract. One clause changes the payment period and another changes when it begins. An app summarising each page separately might present the correct period against the wrong starting date. A model with more context can receive both clauses together, though that capability alone cannot guarantee the right interpretation. A useful comparison checks answers against the complete document. Counting words produced or fields filled in would miss the error that matters to the buyer.

## What Private Cloud Compute covers

When an app uses Apple’s server model, it enters an environment with specific rules. The Private Cloud Compute security documentation describes software attestation and a public log that enables inspection of software versions. Apple says the device encrypts a request for nodes whose measurements meet the documented conditions. The company publishes software components to support independent inspection and explains limits on access and data handling.

These properties describe the system’s design. Assessing a particular app also requires examining the data it chooses to send and what it does before and afterwards. If a developer connects a tool to an external service, that service has its own access and retention conditions. Using Apple’s framework does not automatically extend PCC’s guarantees to every provider. A clear explanation for the user should say what leaves the device, why and who receives it.

Attestation helps establish which software participates in a request under Apple’s stated trust model. It does not certify that the summary is correct or that the app selected the right documents. An answer can comply with processing restrictions and omit an important decision. It can also be accurate and arrive too late. A business assessment needs to retain both dimensions. Infrastructure guarantees reduce certain exposure risks, while application tests show whether the service delivers the promised result.

## Availability changes by market

Apple’s commercial offering changed during the year. In September 2026 the company announced the Siri AI beta in English. The 14 December update, associated with version 27.3 releases, expanded features and languages. Apple still described Siri AI as beta and said that in the European Union it was available on macOS and visionOS, with restrictions on iOS, iPadOS, watchOS and tvOS. Availability also depended on compatible devices, language and region. Published conditions can change with new releases.

That difference matters when comparing results. A demonstration on a Mac in one market does not establish the same experience on a European iPhone. A survey mixing compatible and incompatible devices can obscure both success among eligible users and lack of access among others. Tests should record the operating system, version, language and region at the time. They should also distinguish an announced feature from one a person could actually use.

Apple also said that certain features based on server models have variable daily limits. Expanded access is available in selected markets with certain iCloud+ plans. Limits can depend on the feature, request complexity and system demand. For a business incorporating AI into a recurring task, reaching a limit halfway through the working day can change the service’s usefulness. The workflow needs to account for that possibility and record how many tasks remain outstanding.

To choose a default route for a notes app, I would test a connection dropping halfway through a meeting. The user should know which passages made it into the summary and retain any pending text. A fluent result that omits the attachment containing the agreed price would fail the test even if the model returned an answer.

{{ include_html("snippets/analisis-de-empresas/sp500/apple/contraste.html", anim_shell="on") }}

A second test comes when the network returns. If the user has edited the note, the app should preserve that version when offering a new summary. I would count review minutes and edits lost on each retry. That cost can change the choice between shortening the document with permission and waiting for the cloud route to become available again.

## Where the business sits

Apple reported net sales of $478,834 million for the year ended 26 September 2026, against $416,161 million in the previous year. iPhone accounted for $254,098 million, or 53.1% of the total by our calculation. Services contributed $123,301 million, or 25.8%. In 2025 those categories recorded $209,586 million and $109,158 million respectively. These are revenues for entire commercial categories, shaped by many factors unrelated to AI.

{{ include_html("snippets/analisis-de-empresas/sp500/apple/escala.html", anim_shell="on") }}

Research and development spending reached $45,765 million, against $34,550 million in 2025. Cash generated by operations was $145,097 million, against $111,482 million. These figures show the scale of the group’s resources and cash generation. They cannot establish how much Foundation Models cost, how much PCC contributed or what share of growth came from a particular feature. A consolidated income statement cannot supply product usage evidence.

{{ include_html("snippets/analisis-de-empresas/sp500/apple/capital-publicado.html", anim_shell="on") }}

Potential value may show up in a device upgrade, continued use of an app or a subscription. These are different outcomes. Someone may use an AI feature every day and keep the upgrade date they had already planned. Someone else may buy a device for its camera and discover its AI features later. Attributing an incremental sale would require comparing similar groups with different exposure to the feature, controlling for promotions and availability and observing decisions over a defined period.

## The developer also makes an economic choice

For an independent app, the first question is how many tasks it can finish with the capabilities available on the device. If most are short summaries, a local route can avoid server requests and provide continuity offline. If the work depends on long documents, the app may need a second route. Maintaining both adds testing, product decisions and support. Each combination of version, model and language may behave differently.

Access to Private Cloud Compute requires checking availability and the relevant permissions. The developer guide describes an entitlement requirement for cloud capability. A project needs to test what happens when that entitlement is missing or a device does not qualify. It also needs to define how to handle incomplete results. An app that advertises a general feature and discovers these restrictions late can accumulate support requests and lose the trust of people who expected to finish the work.

An external provider can widen the choice of models. The business must assess that provider’s contracts, data handling and costs. A commercial comparison should use the same input and acceptance criterion on each route. If one option produces longer answers but forces people to review more text, its real cost may be higher. Model time should be separated from total user time, which includes selecting documents, waiting, reviewing and correcting.

## A cost per completed task

Consider a hypothetical app processing 10,000 requests a month. The team compares an exclusively local route with one that sends cases requiring more context to the cloud. Both must meet the same quality criterion. Suppose the first route completes 8,000 tasks and the second 9,000. That leaves 2,000 and 1,000 requests respectively unfinished. These are assumptions for the exercise and have no connection to Apple’s actual completion rates.

{{ include_html("snippets/analisis-de-empresas/sp500/apple/coste.html", anim_shell="on") }}

To value the difference, the team assigns €3 of labour cost to each failed task that must be resolved manually. Reviewing and maintaining the local route costs €2,000 a month. The alternative retains that €2,000 and adds €3,600 for integration, service and monitoring of the remote route. The first costs €8,000 in total, including €6,000 of manual work. The second costs €8,600, including €3,000 of manual work. Despite completing a thousand more tasks, the second consumes €600 more.

The result changes if each failure costs €4. The local route rises to €10,000 and the mixed route to €9,600. The latter now saves €400. The break-even point is €3.60 per failure avoided, because the additional €3,600 monthly cost eliminates a thousand manual tasks. The calculation excludes possible retention revenue and the cost of errors that go unnoticed. If those effects are material, they should be measured separately before being included.

## What a test can establish

A test would start by selecting real requests with appropriate permissions and separating short, long and ambiguous tasks. Each input would be evaluated on the available routes using the same language, documents and quality criterion. Independent review would classify responses as complete, correctable or failed. The record would include time to acceptance, corrections and support cost. Requests that never run because of connectivity or availability would also count in the denominator.

{{ include_html("snippets/analisis-de-empresas/sp500/apple/resultado.html", anim_shell="on") }}

The comparison needs to avoid sending only the hardest cases to the cloud route and then concluding that it performs worse because of that selection. A common sample can be assessed on both routes, with the intended allocation policy measured separately. For commercial outcomes, an experiment with comparable groups could show whether access changes usage frequency or upgrades. The test should set the period in advance and control for simultaneous changes in price, promotions and product.

Higher completion accompanied by more human corrections may lose its advantage when measured as cost per accepted task. An economic improvement for long documents may coexist with a worse experience when reception is poor. Results should be reported by task type and access condition. If the advantage depends on a small group of requests, the app can reserve the more expensive route for that group. If the advantage does not recur, the team has grounds to retain the simpler option.

A business test should also distinguish the cost of capacity from the cost of use. A compatible phone may have been bought for other reasons and its cost shared across many apps. To decide whether a feature justifies replacing a device early, the relevant cost is the incremental cost of advancing the purchase and the value of tasks completed during the months gained. If users already have compatible equipment, charging them the full phone price again would exaggerate the cost of adding the feature.

There is a second decision when the user has to correct an answer. Suppose a summary saves four minutes on average across accepted tasks. If one in ten responses requires an additional twenty minutes of review, that work consumes two minutes per request on average. The remaining advantage depends on measuring both times over the same population and on the review capturing serious failures. The average may remain positive while some people lose considerable time. The slow end of the distribution and the type of error are worth recording.

For a paid app, the financial assessment should separate the price received by the developer from Apple’s revenue. An additional app sale may generate a commission or have different commercial terms depending on channel and market. The group accounts aggregate activities well beyond this feature. Without reconciling transactions to contracts, value created for the user and revenue captured by each participant remain different quantities.

One way to check the calculation would be to record each request from arrival to final acceptance. An identifier could link the first response to retries, subject to the organisation’s privacy rules. If a request consumes resources on two routes, both costs belong to the same piece of work. Counting each response as a separate task would inflate the volume and could make an experience that forces repeated steps look cheap. The team should also retain the failure category to distinguish lack of connectivity, incomplete responses and errors in the content.

Maintenance costs deserve another review when the system version changes. An integration that works today may need fresh tests when the model changes or availability expands to another language. The fixed cost in the example would be spread across the tasks actually accepted during the period. If volume halves while spending remains constant, fixed cost per task doubles. That effect can change the decision even when average response quality stays the same.

For device upgrades, it is worth following people through the cycle in which they normally buy. A few weeks of observation can capture initial interest and miss the economic decision. The comparison should account for device age and offers received. If one group upgrades earlier because its phones were already nearing the end of their useful life, attributing the difference to the feature would overstate its contribution. That uncertainty is a reason to publish cohort results with clear criteria.

## Governance, limits and responsibility

Apple publishes documentation to help developers check capabilities and availability. That check is one part of product governance. Another is defining who may authorise the transfer of sensitive content, who reviews responses and what happens when an error is discovered. An organisation handling confidential documents may decide that certain material must remain on the device even if a remote route offers greater capacity. The policy must be reflected in the app’s behaviour and tests.

The distinction between system features and third-party apps also matters. Siri AI has its own availability conditions and ships with system releases. An app using Foundation Models designs its own experience within the permitted capabilities. Siri updates do not automatically establish that an independent app has incorporated the same features. Equally, counting apps that mention AI does not reveal how many use Apple’s models regularly.

Security documentation and financial accounts provide different kinds of evidence. The former explains service commitments and mechanisms. The latter shows the group’s economic results. Between the two, public evidence still lacks a measure connecting usage, quality and commercial outcomes for each feature. A rigorous assessment can acknowledge that limit and formulate a testable hypothesis. The hypothesis would weaken if adoption fell after initial trials, corrections consumed the time saved or eligible users upgraded at the same rate as comparable groups.

It is also worth measuring work that disappears from the screen. If someone has to move a note into another app to finish it, the first product may record a successful session while the task remains open. An observed test could follow the whole journey and establish when a usable result was reached. Event records would need to distinguish abandonment, transfer and completion. This avoids rewarding an interface for producing a quick answer that someone must subsequently redo.

The opportunity cost changes with the time of day. During a meeting, ten seconds of waiting may prevent a suggestion from arriving in time. For a task being prepared for tomorrow, the same wait may be irrelevant. It therefore helps to set an acceptance deadline alongside the quality criterion. The share of correct answers arriving before that deadline allows comparisons across experiences with different objectives. The deadline should reflect the actual work and be recorded before the results are examined.

## What to watch after the demonstration

The next useful evidence would be a series of completed tasks by device and market, showing the shares resolved locally, sent to a server and requiring human intervention. The distribution of response times would reveal slow experiences hidden by an average. Costs should include integration, support and correction alongside remote requests. A second dataset would follow user cohorts through the upgrade cycle, controlling for price and availability.

Apple’s commercial base makes any sustained improvement in device usefulness significant. The company also faces the cost of maintaining a coherent experience across devices, languages and regions. The outcome through 2028 will depend on which tasks recur, how they are resolved and how much verification they require. Current sales establish the size of the business. The decisive test of this thesis would be whether a regularly used feature improves verifiable outcomes and whether that improvement survives the cost of delivering it.

## Sources and scope

[Apple, FY2026 consolidated statements, p. 1](https://images.apple.com/newsroom/pdfs/fy2026q4/FY26_Q4_Consolidated_Financial_Statements.pdf#page=1) · [Apple, FY2026 10-K](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm)

[Apple Developer, Foundation Models](https://developer.apple.com/documentation/foundationmodels) · [Model availability](https://developer.apple.com/documentation/foundationmodels/detecting-available-apple-foundation-models) · [Access to PCC](https://developer.apple.com/documentation/foundationmodels/adding-server-side-intelligence-with-private-cloud-compute)

[Apple Security, Private Cloud Compute](https://security.apple.com/documentation/private-cloud-compute/) · [Apple, 14 December 27.3 update](https://www.apple.com/newsroom/2026/12/apple-expands-siri-ai-to-be-even-more-helpful-with-27-3-software-updates/) · [Apple, September availability](https://www.apple.com/newsroom/2026/09/major-updates-for-apples-software-platforms-are-now-available/)

**Research cutoff** 21 December 2026. The scene and economic simulation are hypothetical. Sales, spending and cash figures cover the group.

[Explore all company analyses](../index.md)
