---
title: "How Apple applies AI on devices and in the cloud"
seo_title: "How Apple applies AI on devices and in the cloud"
description: "How apps choose where Foundation Models tasks run, what Private Cloud Compute protects and how to measure the impact."
lang: en
date: 2026-12-03
video_date: 2026-12-04
date_modified: 2026-12-03
hide:
  - navigation
---

# How Apple applies AI on devices and in the cloud

**Research cutoff:** December 3, 2026.

**Our interpretation.** Apple aims to make AI features valuable inside tasks
that begin on its devices and apps. Its architecture supports models on-device
and in Private Cloud Compute. The developer framework extends that choice to
third parties. Its Swift interface provides access to Apple's models and works
with other models. An app developer needs to know where a task can be completed,
how long it takes, what data leaves the device and what happens offline.
[Apple Developer, Foundation Models](https://developer.apple.com/foundation-models-framework)

The financial starting point is hardware and services. For the fiscal year
ended September 26, 2026, Apple recorded $478.834 billion in net sales. iPhone
accounted for $254.098 billion, or 53.1%, and Services for $123.301 billion, or
25.8%, by our calculations. The financial categories establish the scale of
each commercial route. Attributing an increase in upgrades or use to AI would
require data by feature and cohort, with controls for price, promotions and
the product cycle.
[Apple consolidated statements, p. 1](https://images.apple.com/newsroom/pdfs/fy2026q4/FY26_Q4_Consolidated_Financial_Statements.pdf#page=1) · [Apple 10‑K](https://www.sec.gov/Archives/edgar/data/320193/000032019326000026/aapl-20260926.htm)

On-device, Apple documents that the local model can work offline. For cloud
execution, its security guide describes software attestation, restrictions on
runtime access and publication of software for independent inspection. These
are Apple's design claims. Assessing actual behavior calls for independent
verification of the mechanisms and an understanding of how often each feature
requires cloud execution. The SDK shows that integration is available.
Sustained use across apps needs separate measurement.
[Apple Developer, on-device use](https://developer.apple.com/foundation-models-framework) · [Private Cloud Compute Security Guide](https://security.apple.com/documentation/private-cloud-compute/)

## An app chooses where the task runs

A short summary with structured output is a candidate for on-device execution.
Apple's developer update describes a 4,096-token context for a session of the
local model covered by that guidance. A task needing more context or more
reasoning may use Private Cloud Compute or another supported provider. The
decision includes when to split the work and how to handle losing connectivity.
A comparison keeps the task, input length, language and quality criterion
constant. The design guarantees Apple documents for its cloud apply to that
execution path.
[Apple Developer, managing context](https://developer.apple.com/documentation/Updates/FoundationModels) · [Apple Developer, Foundation Models reference](https://developer.apple.com/documentation/FoundationModels/)

{{ include_html("snippets/analisis-de-empresas/sp500/apple/donde-se-ejecuta.html", anim_shell="on") }}

**Alternative interpretation.** Cameras, design, price, availability and
services can improve commercial performance alongside AI features. In June
2026 Apple announced developer testing for Siri. In September it reported
starting the Siri AI beta in English and listed limitations by product,
region and language. A comparison should identify the operating system,
device and date on which each feature was usable.
[Apple, June 2026 announcement](https://www.apple.com/newsroom/2026/06/apple-intelligence-brings-powerful-ai-capabilities-into-everyday-experiences/) · [Apple, September availability](https://www.apple.com/newsroom/2026/09/major-updates-for-apples-software-platforms-are-now-available/)

**Our scenario through 2028.** If more apps add recurring tasks that work well
locally while using the cloud when it materially helps, Apple could increase
the value of both the hardware and the developer platform. Low repeat use
after initial trials, frequent corrections or greater reliance on external
services for key tasks would weaken the scenario. The next measures to look
for are completion, local and cloud usage, correction rates and cost per
completed task.

[Explore all company analyses](../index.md)
