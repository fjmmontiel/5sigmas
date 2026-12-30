---
title: "Broadcom · From silicon to cost per task"
seo_title: "Broadcom AI chips and the cost of inference per task"
description: "How much does a useful AI response cost? Evaluate Broadcom accelerators and private cloud inference using power, latency and accepted tasks."
lang: en
date: 2026-12-03
video_date: 2026-12-04
date_modified: 2026-12-30
hide:
  - navigation
video_takeaways:
  - "OpenAI and Broadcom introduced Jalapeño for inference."
  - "OpenAI reported a peak of about 1.9 times the GB200 baseline in its test."
  - "Rack utilisation and cost require separate measurements."
---


# Broadcom · From silicon to cost per task

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/laboratorio.html", anim_shell="on") }}

To [compare Broadcom and NVIDIA accelerators](/en/temas/broadcom-vs-nvidia/), hold the task, quality threshold and deadline constant. Divide the total cost by the number of responses that meet both requirements.

## A decision before the rack fills

An infrastructure operator is assessing an installation to answer customer questions. The service must respond quickly when many requests arrive at once. The operator has two capacity quotes and a demand forecast that may still change. This scene is hypothetical. The central decision is how much equipment to buy, how to connect it and what volume of work will justify keeping it running.

<figure>
  <img src="/assets/images/broadcom/broadcom.jpg" width="1440" height="883" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Broadcom headquarters in San Jose">
  <figcaption>Broadcom’s San Jose headquarters in 2019. Corporate context for the analysis of silicon and the AI platform.<br><small><a href="https://commons.wikimedia.org/wiki/File:Broadcom_Headquarters_San_Jose.jpg">Coolcaesar · Wikimedia Commons</a> · 2019-06-01 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

Broadcom participates in semiconductor and network design for large customers. It also sells infrastructure software that technology teams use to manage their own environments. The activities meet when an organisation wants to put a model into production. The first determines part of the available capacity. The second affects the work of preparing, operating and controlling that capacity.

A calculation per chip helps compare components. A calculation per accepted task requires following the whole journey. A rack can produce many tokens and leave requests unresolved if quality is insufficient or the answer arrives too late. Understanding the business means separating supplier revenue, operator cost and the outcome delivered to the user.

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/recorrido.html", anim_shell="on") }}

## The infrastructure Broadcom already sold

Broadcom completed its acquisition of VMware in November 2023. Its business brings together semiconductors and infrastructure software. In October 2025 it reported shipments of the Tomahawk 6 Davisson Ethernet switch. A switch connects equipment and moves traffic between devices. An accelerator performs model calculations. Both can participate in the same installation, with different functions and commercial cycles.

The network matters when work is distributed across devices. Data must reach the equipment that processes it and results must return in time. An improvement in computation can be constrained by data movement. The buyer needs to measure the whole system against its mix of requests, including waiting times and the ability to maintain service during peaks.

VMware software adds another decision. A team already managing virtual machines can consider bringing AI workloads onto a familiar platform. That continuity may reduce some initial work. It also calls for an examination of licences, available skills and platform dependence. An existing installation provides a concrete starting point for comparing the cost of expanding capacity with buying an external service.

## Jalapeño starts with the workload

OpenAI and Broadcom unveiled Jalapeño in June 2026 as an inference accelerator. The companies describe a collaboration in which model requirements inform the design and Broadcom contributes silicon implementation and networking. Celestica participates in system integration. The agreement announced in 2025 targeted 10 GW by the end of 2029. It is a deployment target, subject to construction, supply and commissioning.

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/avisos.html", anim_shell="on") }}

Inference is the work of running a model to produce an answer. A conversational application values latency between steps. A batch process may prioritise the amount of work completed per hour. The same configuration can behave differently in each situation. If a user needs an answer during a call, peak throughput measured without that deadline offers limited information.

For an operator, useful capacity includes a service deadline. If an answer arrives after the conversation ends, the user may abandon the request and repeat it. The first attempt consumes resources even when it produces no usable answer. Planning must include that work and the cost of keeping spare capacity for peaks.

Choosing between expanding and replacing a system also depends on the equipment’s remaining life. An installed device may have low incremental cost for the next requests. A new purchase requires financing capacity over a longer period. The operator needs to compare both timetables and separate costs already committed from spending it could avoid by changing course.

OpenAI published InferenceX results for several models in August. At peak throughput for GPT-OSS 120B, with nominal input and output lengths of 8,000 and 1,000 tokens, it reported 85,448 versus 44,960 mixed tokens per second per kW for Jalapeño and GB200. The ratio is about 1.9. Normalisation uses rated chip power of 700 and 1,200 W respectively. The result depends on the model, configuration and operating point.

The measurement supports a hypothesis about efficiency. Assessing an installation also requires power consumption for the rest of the system, cooling, utilisation and acquisition cost. The operator must check whether the peak-throughput point meets the application’s latency target. A peak figure may matter for batch capacity while leaving the economics of an interactive workload open.

## From benchmark to service

The operator could repeat a sample of real requests with appropriate permissions. On each route it would record input and output lengths, time to response, errors and final acceptance. The model and quality criterion should stay constant where possible. If answers or accuracy change, cost per generated token no longer describes the whole difference.

Joint design makes it possible to adapt memory, communication and computation to the characteristics of a model family. That specialisation may improve performance on an expected workload. It also makes it important to know what happens if document lengths or model architecture change. The purchasing team should ask what it costs to adapt the installation and what options remain if the expected workload fails to materialise.

OpenAI’s comparison comes from a participant in the design. Its publication specifies the model and benchmark conditions. A buyer can use it to identify test questions and then reproduce the relevant ones with its own workload mix. Results across models show that the performance ratio varies with the workload. The 1.9 figure refers to a particular GPT-OSS operating point and cannot describe every application.

Utilisation varies throughout the day. An installation sized for peaks may spend hours with spare capacity. Sharing capacity across workloads can improve utilisation where isolation and timing requirements allow it. Fixed equipment costs then spread across more tasks. If every workload peaks at the same time, that option becomes less useful.

An operational test should distinguish installed, available and utilised capacity. Installed equipment may still await acceptance or connection. Available capacity measures what can serve requests at that moment. Utilisation depends on the volume actually arriving. A large gap between these quantities can explain why attractive technical performance takes time to become competitive unit cost.

Demand may also cluster in a few hours. Average monthly utilisation can hide queues at peaks and idle equipment for the rest of the day. The operator should measure rejected or delayed requests and the cost of reserve capacity. Raising average utilisation may harm response times if it removes the headroom needed to absorb variation.

The assessment must locate the bottleneck. If the network limits service, adding accelerators may contribute less than improving communication. If demand is insufficient, cheaper electricity alone cannot recover the capital tied up. A purchase decision needs a volume forecast and an alternative if that forecast proves wrong.

## From engineering sample to accepted task

OpenAI and Broadcom announced Jalapeño engineering samples running ML workloads in the lab at target frequency and power. [OpenAI’s announcement](https://openai.com/index/openai-broadcom-jalapeno-inference-chip/) also says final performance was still being measured. The next decision is not to deploy because the chip boots, but to check how many requests meet quality and latency under representative load.

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/umbral-operativo.html", anim_shell="on") }}

An engineering sample proves that silicon can run a selected workload. It does not yet establish how many responses meet a deadline when memory, networking, batches and concurrency approach real use. In inference, a fast but incomplete response is not a successful service. The criterion should specify model, input and output lengths, latency limit and error rate.

The example compares one hundred requests with the number finishing within the agreed threshold. In the first state, 96 pass and the test can expand. In the second, 82 pass and the team should locate queues or errors before adding capacity. In the third, 60 pass, so live deployment would put service at risk. These are fictional results, not a Jalapeño benchmark.

Testing should compare the sample with an available platform using exactly the same workload and measurement. Report completed requests, tokens, p95 latency, whole-rack energy, availability and outputs failing evaluation. Chip-only power can hide networking, memory, cooling and CPU. Repeat the test under concurrency and a mixed request profile.

Cost per useful task includes depreciation, maintenance, software, energy, space and opportunity cost. A fast platform at low utilisation may be expensive per answer. A platform with higher instantaneous power could win if it serves more accepted requests with lower latency and fewer failures. The promised technical report and a production environment are needed to resolve these alternatives.

The platform team should define a release gate: do not send sensitive traffic until a reproducible workload meets quality, latency and continuity thresholds. Then measure a limited pilot and keep a rollback path. The announcement confirms early lab execution and leaves final efficiency open. The values are only an example of an operational criterion.

## A newsroom considers its private cloud

Broadcom presented VMware AI Factory as a way to prepare inference environments on VMware Cloud Foundation. The offering connects infrastructure provisioning and operation with model deployment. In a release about VCF 9.1, a systems lead at Malayala Manorama described the newspaper’s plan to reuse its VMware installation to summarise content, generate headlines and assist editors.

The testimony identifies a starting point and an intention. Establishing the economic outcome would require later data on setup time, articles processed, corrections and operating cost. Editorial review remains part of the work. A quickly generated headline may need changes because it loses a qualification or attributes a claim to the wrong person.

A newsroom can compare the private route with its usual process. It would separate editor time from infrastructure consumption and check who can access material before publication. Data may carry restrictions on use and retention. The team retains responsibility for permissions and approval. A familiar platform may ease deployment, while content quality still requires its own assessment.

Newsroom work makes editorial errors worth measuring. A proposal may contain names, dates and attributions that an editor needs to check. If the tool produces more drafts but increases verification time, accepted pieces per hour may fall. Comparison requires texts of similar difficulty and common publication criteria.

The technology lead can record the cost of adding a source, resolving incidents and maintaining permissions after an update. Some of that work already exists on the platform. The incremental decision is which hours and licences inference adds. When comparing an external service, content-handling contracts and the ability to retrieve data constrain the available options.

## The accounts and the guarantees

In the quarter ended 1 November 2026 Broadcom recorded revenue of $35,442 million. Semiconductors contributed $26,534 million and infrastructure software $8,908 million. Management put AI semiconductor revenue at $22,300 million, up 245% year on year. Full-year revenue was $106,531 million, including $74,897 million from semiconductors and $31,634 million from software.

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/escala.html", anim_shell="on") }}

The AI figure forms part of the semiconductor business. It does not equal Jalapeño revenue or establish how much relates to a particular task. Software revenue includes activities beyond private inference. A growth comparison needs to retain those scopes and distinguish actual results from management forecasts.

The 10-K describes residual-value guarantees linked to rack leases. One agreement with an existing entity has a $29 billion cap and potential exposure of $1.5 billion at year end. The filing says no events had triggered payments. Another agreement has a $43 billion cap and had no racks deployed at year end. The limits are contingent and relate to separate agreements.

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/capital-publicado.html", anim_shell="on") }}

The company also describes a loan commitment of up to $15.7 billion to facilitate a customer’s rack purchases. These financing terms matter to an assessment of utilisation and counterparty risk. Adding limits to revenue or treating them as realised losses would distort the accounts. Useful monitoring follows deployments, payments, triggered guarantees and customers’ ability to use the equipment.

Financing commitments deserve particular attention because equipment sales and operation occur at different times. A supplier may recognise a sale while the buyer is still installing infrastructure. A guarantee may be triggered only under specific contractual conditions. Assessing exposure requires reading those conditions and the deployment timetable. The contractual cap gives an upper bound, while exposure at year end depends on the state of the agreement.

Public information identifies some commitments and their limits. It does not provide a breakdown connecting each guarantee to actual utilisation, customer revenue and cost per task. Nor can every commitment be assigned to a customer named in a partnership announcement. An assessment of risk would follow payments, deployments and changes in obligations over their respective periods.

A capacity contract needs to specify what counts as delivery. Equipment can be physically installed while awaiting connection, acceptance tests or electricity. For the operator, each delay changes the number of months over which fixed costs are spread. A useful comparison records planned and actual service dates and distinguishes who bears the cost of each delay. Chip performance measured in a laboratory cannot resolve those contractual differences.

During periods of low demand, the marginal cost of another request may be small while average cost remains high. The distinction matters when accepting additional workloads and deciding whether to buy another rack. The first decision compares avoidable spending on the new workload. The second needs full cost over the installation’s life, with utilisation scenarios and an estimate of residual value that can be revised.

## A calculation sensitive to utilisation

Suppose two hypothetical installations have monthly fixed costs of $120,000 and $150,000. The first can complete up to 100,000 accepted tasks a month and the second up to 160,000 at the same quality target. For simplicity, variable cost is $0.10 per accepted task in both. These are exercise figures, not Broadcom prices or results.

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/coste.html", anim_shell="on") }}

At 80,000 tasks, the first costs $128,000 and the second $158,000. Unit cost is $1.60 and $1.975 respectively. At demand of 100,000, the first costs $130,000 and the second $160,000. The second still has spare capacity. Its potential advantage appears when demand exceeds the first installation’s limit and an expensive alternative is needed for the excess.

At 140,000 tasks, suppose the first sends 40,000 to an external service at $1 each. Its cost is $120,000 fixed, $10,000 internal variable and $40,000 external, totalling $170,000. The second costs $164,000. Its $6,000 advantage depends on the extra capacity being available and meeting the same criterion. If the external service costs $0.70, the first falls to $158,000 and regains the advantage.

The calculation also changes with the duration of the commitment. If the peak lasts a week, buying external capacity for the excess may be sensible. If it persists for years, expansion may spread fixed costs over more tasks. The relevant period should include installation, energy, operations and financing. A single monthly comparison may omit the cost of equipment arriving before demand.

The editorial comparison also needs a reference process without generation. A journalist can prepare a headline from a template and verified data. If that route takes little time, the new infrastructure has less room to recover its cost. Bringing together facts from several documents may take a substantial part of the day. Separating these types of work reveals where assistance changes the effort involved.

A pilot can allocate a sample of texts across processes and ask editors to record changes before approving each piece. Reasons for rejection and time spent checking sources are worth retaining. Minutes saved drafting may disappear when review grows. Cost per published piece should also include drafts that never reach publication.

## What to measure in VMware

For the newsroom, the calculation starts with the cost of preparing and maintaining the environment. A comparison would include licences, team hours, infrastructure and human review. If the alternative is an external service, its access conditions and the time needed to adapt the editorial workflow would also count. The same set of texts would allow a comparison of quality and corrections.

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/resultado.html", anim_shell="on") }}

A test can separate simple headlines from summaries that require checking several sources. In the first group, an editor may accept a proposal after a brief read. In the second, each decisive claim may need verification. Total time to acceptance is the relevant newsroom measure. Counting generated proposals could favour a configuration that forces people to redo many of them.

Privacy requires checking permissions, logs and retention policies. Hosting a model on private infrastructure does not by itself determine who can access each document. If configuration changes, the team needs to establish that restrictions remain in force. The decision to continue would depend on editorial outcomes and the cost of maintaining those controls.

Energy cost deserves a separate measurement. Rated chip power normalises the published benchmark. A facility meter also records other equipment and auxiliary services. Moving between the two requires measuring energy attributable to the workload and specifying how shared consumption is allocated. A facility with different cooling or utilisation may produce a different ratio from the chip-level result.

The buyer should establish before testing what difference would be material. If the expected saving is small against weekly demand variation, one favourable week provides little assurance. Repeating measurement over representative periods helps distinguish a sustained improvement from a change in the mix of requests. The comparison can end once the observed difference is sufficiently precise for the purchasing decision.

## A test that can disprove the advantage

The accelerator hypothesis would gain support if a comparable workload maintained quality and latency at lower total cost per accepted task. The test should include periods of low and high demand and distinguish chip power from facility consumption. A benchmark advantage can shrink if utilisation is low or the bottleneck moves to the network.

The software hypothesis needs a different observation. A team already using VMware would need to show that preparing and operating private inference saves more than the additional licences and maintenance cost. If the platform speeds up startup but leaves a heavy operating burden, the balance may change after the first month. Contract renewal offers an opportunity to revisit the calculation.

The second installation in the example costs $164,000 at 140,000 tasks and the first $170,000 when each external task costs $1. The difference depends on comparable work being completed by both systems. If some answers from the second require correction, cost per accepted task rises. The operator should count those corrections and verify the external service against the same criterion.

There is also an opportunity cost. Spare capacity can serve another workload if controls and schedules are compatible. That use may improve the larger installation’s calculation. If capacity stays idle, spreading fixed cost over the theoretical maximum would give too favourable a picture. The test should use actual volume and demand scenarios that can be revised with operating data.

There are alternative explanations for Broadcom’s growth. Revenue can rise because of delivery schedules, a different component mix or larger projects. Sales volume does not directly measure subsequent customer utilisation. Connecting the two requires information the public accounts do not break down by installation.

A comparison of contracted capacity also needs a lower-than-expected demand scenario. If the customer reduces orders, the supplier may retain sales already recognised and face future obligations linked to the agreement. The operator needs to identify fixed payments and spending it can reduce. Cost per task rises when volume falls and the installation continues to incur the same financing and maintenance expenses.

The decision can be staged where the contract and installation timetable allow it. Initial capacity helps measure demand and quality. A later expansion may avoid idle capital, though it can leave the operator exposed to longer delivery times. The cost of waiting should be compared with the cost of unused capacity, with a record of what new information would change the decision.

## Broadcom and the cost of each inference task

In August 2026 Broadcom introduced VMware Private AI Cloud, combining inference, agents and traditional virtual machines on a private cloud. The platform brings models to company data and says it addresses hardware cost, operational complexity and token consumption. For someone deciding whether to fill a rack, that makes cost per task an architecture question. Sending everything to public cloud may speed a pilot, but sovereignty rules and data movement can constrain that option. The announcement does not provide savings evidence for a specific installation. [The Private AI Cloud launch](https://investors.broadcom.com/news-releases/news-release-details/broadcom-introduces-vmware-private-ai-cloud-enabling-enterprises) describes the offer and its limits.

The choice is not simply between one GPU vendor and an isolated compute stack. Broadcom says VMware Cloud Foundation validates models from several providers for on-premises use as an internal service. Its August 2026 release names Nemotron 3, Gemma 4, Qwen 3.7-Max and GLM 5.2, alongside heterogeneous infrastructure. That breadth may reduce dependence on one model, though validated compatibility does not guarantee equal performance on every workload. Before sizing a rack, an operator needs to compare latency, memory, power and utilisation against its own traffic. [VCF model validation](https://investors.broadcom.com/news-releases/news-release-details/vmware-cloud-foundation-brings-leading-ai-models-private-ai) describes that ecosystem.

Inference cost also depends on which information an agent must consult. Broadcom proposes turning structured and unstructured data into governed products that agents can find inside the private cloud. The company warns that uncurated data can produce inaccurate outputs, while moving information between clouds can add egress charges. For the operator in this case, a local knowledge layer can avoid sending every query to a remote service, but it requires current, well-maintained data. The release gives no measured accuracy rate or observed cost improvement. [The AI-ready data foundations](https://investors.broadcom.com/news-releases/news-release-details/broadcom-unveils-ai-ready-data-foundations-vmware-tanzu-platform) explain the architecture.

A fast answer is not enough if an agent has more access than it needs. Broadcom introduced AgentMinder to treat each agent as an enterprise identity with a specific mission, approved tools and permitted resources. The release adds runtime enforcement and auditable records. That changes the infrastructure team’s choice: it can grant narrow access to the data used by one task instead of issuing broad credentials. If the boundary is too narrow, the agent cannot finish the workflow. If it is too broad, a faulty instruction can widen the damage. Broadcom publishes no incident or effectiveness data. [The agent identity and observability offer](https://investors.broadcom.com/news-releases/news-release-details/broadcom-delivers-end-end-security-identity-and-observability) describes those controls.

VMware Cloud Foundation 9.1 is intended to run inference on existing servers through memory management, compression and automated operations. Broadcom presents a way to increase workload density without immediately replacing hardware and allows customers to choose AMD or NVIDIA accelerators. For a manager comparing two budgets, reusing servers may defer a purchase, but only if task performance remains acceptable. Public figures do not separate savings attributable to the platform from effects of the workload mix. [The VCF 9.1 announcement](https://investors.broadcom.com/news-releases/news-release-details/broadcom-announces-vmware-cloud-foundation-91-enabling-secure) specifies the production capabilities.

Broadcom cited a 2026 infrastructure survey in which 56 percent of companies surveyed were already running or planning to run AI inference on private cloud. It also reported that 62 percent of IT leaders were very or extremely concerned about infrastructure costs for generative and agentic AI. Those results describe purchasing intentions and stated concern, not measured cost per token or Broadcom customer outcomes. For a rack decision, the useful comparison needs total cost, utilisation and performance on a representative workload. [Private Cloud Outlook 2026](https://investors.broadcom.com/news-releases/news-release-details/broadcoms-private-cloud-outlook-2026-reveals-ai-tipping-point) reports those responses.

For telecom operators, Broadcom announced Telco Cloud Platform 9 with multi-tenant GPU-as-a-Service and logical isolation of customer data. The architecture aims to scale AI capacity without giving every operator a dedicated installation, and it includes live host patching without disrupting virtual machines. The counterfactual is reserving idle accelerators to preserve stronger, more predictable isolation. Sharing can improve utilisation, but teams must measure contention, access boundaries and service quality during peaks. The company announced capabilities, not a customer density benchmark. [The Telco Cloud platform](https://investors.broadcom.com/news-releases/news-release-details/broadcom-announces-vmware-telco-cloud-platform-9-drive-greater) describes the shared-resource approach.

## What to watch in the next deployments

The next useful figure would be the share of installed capacity entering service and sustaining sufficient workload. Energy cost per accepted piece of work and private software renewals after a period of operation also matter. Announced capacity targets can indicate project scale. Delivery and effective operation are needed to verify their achievement.

Broadcom sells components and platforms that can reduce friction at different points in deployment. Customer value depends on the combination. If the network, silicon and operations allow more work to be completed at comparable quality, there is a basis for repeat purchases. If capacity waits for demand or review consumes the time saved, the calculation weakens even when the supplier’s initial revenue has grown.

## Sources and scope

[Broadcom, FY2026 results](https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-fourth-quarter-and-fiscal-year-2026) · [Broadcom, FY2026 10-K, commitments and contingencies](https://www.sec.gov/Archives/edgar/data/1730168/000173016826000094/avgo-20261101.htm)

[OpenAI, Jalapeño unveiling](https://openai.com/index/openai-broadcom-jalapeno-inference-chip/) · [OpenAI, results and benchmark configuration](https://openai.com/index/jalapeno-first-results/) · [OpenAI, 2025 agreement](https://openai.com/index/openai-and-broadcom-announce-strategic-collaboration/)

[Broadcom, VMware AI Factory](https://investors.broadcom.com/news-releases/news-release-details/broadcom-announces-vmware-ai-factory-enabling-faster-time) · [Broadcom, VCF 9.1, p. 2](https://investors.broadcom.com/node/64326/pdf#page=2) · [Broadcom, Tomahawk 6](https://www.broadcom.com/company/news/product-releases/63626)

**Research cutoff** 21 December 2026. The installation and utilisation calculation are hypothetical. Guarantees are contingent and performance results come from a configuration published by OpenAI.

[Explore all company analyses](../index.md)
