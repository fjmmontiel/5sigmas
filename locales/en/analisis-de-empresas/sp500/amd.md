---
title: AMD · How it uses AI
seo_title: "AMD AI use cases in order scheduling and engineering"
description: "How AMD handles questions about order schedules and expands memory capacity for engineering workloads."
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "AMD IT’s assistant checks availability in the ERP system."
  - "The team aimed to cut a 20–30 minute query to under two minutes."
  - "In engineering, AMD IT reported 20% more usable memory with MEXT."
---


# AMD · How it uses AI

{{ include_html("snippets/analisis-de-empresas/sp500/amd/laboratorio.html", anim_shell="on") }}

## Two budgets in one company

A salesperson receives a question about an order date. At the same time, an engineering team requests more memory for its workloads. The first needs an answer supported by availability data. The second needs capacity that maintains application performance. This hypothetical scene brings together two decisions AMD describes in its own operations.

<figure>
  <img src="/assets/images/amd/amd.jpg" width="1280" height="960" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="AMD EPYC 7501 engineering sample processor">
  <figcaption>AMD EPYC 7501 engineering sample in 2018. It illustrates the server product family mentioned in the analysis.<br><small><a href="https://commons.wikimedia.org/wiki/File:EpycProcessor.jpg">Raysonho @ Open Grid Scheduler / Grid Engine · Wikimedia Commons</a> · 2018-11-01 · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a> · Resized and recompressed</small></figcaption>
</figure>

For sales, the cost appears in the minutes a specialist spends looking up information. For engineering, it appears in buying and operating infrastructure. One tool may reduce the first team’s waiting time. Another may change how much physical memory the second buys. The economic unit differs between the decisions.

AMD sells processors and accelerators to customers making decisions of their own. Its internal teams also use company technology. Following both cases allows us to ask what work is saved, which alternative it is measured against and which part of the outcome appears in the accounts.

{{ include_html("snippets/analisis-de-empresas/sp500/amd/recorrido.html", anim_shell="on") }}

## The database came before the assistant

AMD launched AXCENT in January 2023 to bring AMD and Xilinx planning systems together on SAP S/4HANA. The integration provided a basis for looking up orders. The company also described tests of electronic design workloads on its own EPYC servers in 2024. These were precedents for two types of work that later incorporated new tools.

An availability question depends on allocation, inventory and supply data. If those sources are separate or use different identifiers, a specialist spends time bringing them together. An assistant can make the lookup easier, while answer quality still depends on up-to-date records.

The sequence matters for attribution. A later improvement may combine unified data, a new interface and a generative model. To estimate the model’s contribution, the team should compare it with a structured query against the same ERP system. Comparison with the entire previous process measures the combined change and leaves each component’s contribution open.

A change in planning systems can also alter how the baseline is measured. If a specialist once searched two applications and now has a common source, some time disappears without generative AI. It is worth recording when each improvement went live. A measurement taken before data integration could attribute to the assistant minutes already recovered.

Unification creates maintenance work too. Teams need to agree which identifier represents an order and which status is current. A matching error can spread to many queries. For the operations manager, the quality of these records determines how much work can be delegated and which exceptions still need human expertise.

## Orders that need a date

In June 2025 AMD IT described its work with SAP and Deloitte on answering order inquiries. The solution connected SAP Business Technology Platform with S/4HANA and allowed users to enter order numbers. The system uses allocation and availability information to prepare an answer. Access expanded to customer operations and sales.

{{ include_html("snippets/analisis-de-empresas/sp500/amd/avisos.html", anim_shell="on") }}

IT set a target of cutting inquiries from 20–30 minutes to under two and estimated annual savings of 3,000 hours. The hours are a company estimate. The publication does not provide comparable query volumes or the distribution of times and corrections needed to reconstruct the result.

A delivery date can change when an order’s allocation changes. If a record contains several lines, a useful answer must identify the line being queried and the current information. A quick answer for the wrong order generates another inquiry. Relevant time runs until sales can communicate a checked date to the customer.

The user journey may involve follow-up questions. Someone starts with an order number and then asks about a particular line. A conversational interface could make the second query easier. A form could show the available lines and statuses directly. Comparing the routes requires observing the whole sequence through to the answer sent to the customer.

The result must also relate to the time of the query. If availability changes between the first question and approval, an earlier answer may be out of date. The test should record both the query time and the time the answer goes to the customer. It is also worth counting how often an update forces review of an apparently finished response.

A sample of orders with issues can help evaluate exceptions. The system should recognise missing allocation data or conflicting dates. Referring the case to a specialist takes time and may be the right decision. Penalising every referral would encourage apparently complete answers that pass the error to the customer.

Reconstructing an estimate of hours requires the team to know how many queries arrive and what share finish without further intervention. A query resolved in two minutes and one referred to a specialist have different costs. The average must include both. AMD provides an annual hours estimate and a time target, but those two figures alone cannot establish the actual query volume.

Monitoring can start with a weekly sample of answers. A date correct at the time of the query may change after a supply update. Separating information errors from subsequent changes helps identify which work belongs to the assistant and which arises from the normal order process.

[AMD’s annual report](https://ir.amd.com/financial-information/sec-filings/content/0000002488-26-000018/amd-20251227.htm) places availability in its supply chain context. [Oracle’s documentation on reservations](https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/fascp/keep-availability-in-global-order-promising-and-inventory-management-synchronized.html) illustrates a problem that can be tested regardless of software vendor. If two customers enquire about the last batch and one reserves it, when does the other stop seeing the previous date? I would record that interval before valuing time saved per answer.

## A delivery date depends on current inventory

AMD describes a generative assistant connected to SAP to answer questions about order allocation and availability. Its [scheduling case](https://www.amd.com/en/blogs/2025/transforming-order-scheduling-with-generative-ai.html) contrasts a 20–30 minute response with a target below two and estimates 3,000 annual hours saved. It reports no task count, measured usage, errors or cost. A fast answer helps only if inventory has not changed while the promise is being prepared.

{{ include_html("snippets/analisis-de-empresas/sp500/amd/umbral-operativo.html", anim_shell="on") }}

The workflow begins when sales asks for a delivery date. The assistant retrieves the order number, allocation and availability from the connected system, then prepares a sourced response. Before committing, the owner confirms the reserved quantity is still free and the date includes transport and plant constraints. If inventory changed since the query, the draft must be marked stale and checked again. The system does not turn an earlier signal into a dispatch guarantee.

The chart is hypothetical and measures minutes per order to a safe response. The bars add the initial query and final check. With stable inventory, validation adds little time and the date can be confirmed. If part of the batch has been consumed, a person recalculates allocation and offers another date. If two systems disagree, the promise pauses until the record is reconciled. These figures are not AMD observations and do not reproduce its sub-two-minute target.

A real evaluation needs eligible orders, time from query to answer, corrected dates, missed commitments, repeat queries, escalation rate and human time. The comparison should use equivalent orders, not response-time averages alone. The 3,000 hours are an annual estimate from AMD, with no published population or costs. Net savings require subtracting implementation, support, review and work shifted to sales or operations.

Deployment should require that confirmed dates survive the inventory check without more errors or repeat contacts. If the record is stale, query again before replying. If no reliable allocation exists, provide a clearly marked provisional date or escalate. Evidence would improve with a series comparing total time, promise accuracy and cost per order against the previous workflow. A faster answer does not justify a delivery date that later needs correction.

## The alternative is a structured query

Imagine a business receiving 10,000 questions a year. A manual inquiry takes 25 minutes and an assistant reduces average time to four minutes, including review. The saving would be 210,000 minutes, or 3,500 hours. At $35 an hour, the released capacity would be worth $122,500 before operating costs. These are illustrative assumptions.

{{ include_html("snippets/analisis-de-empresas/sp500/amd/coste.html", anim_shell="on") }}

An alternative is a form connected to the ERP system that returns defined fields. Suppose it reduces time to seven minutes and costs $35,000 a year. The assistant costs $75,000. Against the form, three additional minutes saved per inquiry amount to 500 hours, or $17,500. The extra cost is $40,000 and the incremental balance is negative by $22,500.

The result would change if questions were less structured and the form required several iterations. With eight minutes of advantage per inquiry, the assistant would release about 1,333 additional hours, worth around $46,667. After the $40,000 additional cost, approximately $6,667 would remain. The decision depends on question type, volume and actual review time.

The calculation values working capacity. A cash saving would require a reduction in overtime, external contracting or another avoidable expense. A business may use the time to serve more customers without reducing payroll. That outcome has value, but it requires measuring the additional work actually completed.

Operations budgets should distinguish released hours from avoided costs. AMD’s estimated 3,000 hours represent working capacity whose value depends on what the team can do with it. Reducing an infrastructure purchase may have a different cash effect. Comparing them requires compatible periods and full costs.

The break-even point against the form is about 6.86 additional minutes saved per inquiry. At 10,000 inquiries and $35 an hour, recovering $40,000 requires around 1,143 hours. Three minutes of saving fall short. The calculation changes if volume rises or the assistant costs less to maintain.

## Memory for engineering

AMD IT began deploying MEXT in September 2026 on EPYC servers used by engineering. The technology uses NVMe flash storage to extend usable memory. AMD describes a predictive AI component that anticipates which pages the application will need. The case compares the economics with purchasing equivalent DRAM capacity.

{{ include_html("snippets/analisis-de-empresas/sp500/amd/resultado.html", anim_shell="on") }}

The study’s detail identifies 86 hosts and approximately 58 TB of additional capacity. The headline rounds the population to around 90 servers. AMD reports 20% more usable memory and an expansion cost 82% below equivalent DRAM. It estimates savings of $2.78 million for the initial deployment.

The detail page mentions around $3.3 million for DRAM and approximately $601,000 for MEXT. These rounded figures do not reproduce the published saving exactly when subtracted. A buyer should request a detailed budget and comparison period. The percentage concerns the expansion being compared, while the total cost of the servers is a broader measure.

A DRAM purchase may have a different delivery timetable from an expansion based on software and storage. That difference can matter if engineering is waiting for capacity for a project with a fixed deadline. Valuing it would require observing when the server starts work and how much work moves forward. Delay cost should be shown separately from component price.

The form comparison also requires a distinction between setup and recurring expense. A form may need someone to maintain fields and rules when the ERP changes. An assistant additionally needs response review and its connections maintained. The example assumes both annual costs are known. In a real purchase, they should be checked against support hours and invoices for the period.

Difficult cases may cluster in particular teams. A policy that offers the assistant only when the form cannot resolve the query adds a selection step. Its cost belongs in the test. If the second route avoids enough specialist inquiries, it can pay even when total model usage is low.

## Additional memory comes with conditions

An application may need more space and be sensitive to access delays. Physical memory and flash-backed capacity have different characteristics. The usefulness of expansion depends on how often the application accesses data outside faster memory and how the workload changes. A test needs to observe execution time and latency variation alongside available terabytes.

{{ include_html("snippets/analisis-de-empresas/sp500/amd/escala.html", anim_shell="on") }}

The advertised capacity may help when an application needs to keep large datasets available. Two servers with the same additional capacity may show different execution times. An application sensitive to frequent access may consume more engineering time even when its purchase cost is lower.

The comparison needs a period covering demand peaks and changes in applications. If access patterns change after an update, the policy predicting pages may behave differently. The team should retain a reference configuration and repeat measurements when the workload changes. Maintaining that ability to verify is itself an operating cost.

Suppose a team needs to expand ten servers. Buying DRAM costs $400,000 and an alternative using flash and software costs $100,000. If the second adds $40,000 of annual operating cost for three years, total cost reaches $220,000. The advantage is $180,000 before financing and residual value. These figures are hypothetical and refer to the same target capacity.

If workloads run longer and consume extra capacity worth $70,000 a year, total cost rises to $430,000. The advantage disappears and DRAM costs $30,000 less. The example shows why usable capacity needs to be accompanied by a measure of work completed within the same deadline.

In the ten-server example, the $180,000 advantage absorbs up to $60,000 extra per year over three years before disappearing. Assigning $70,000 annually to performance loss puts cost $30,000 above DRAM. The threshold assumes constant costs and excludes residual value. A change in DRAM price would also alter the break-even point.

A comparison with DRAM needs to hold the service delivered to engineering constant. If a run takes longer, the cost may appear as a queue of pending jobs. If the team absorbs the delay without affecting delivery, its economic impact will differ. The analysis should identify projects with tight deadlines and how much extra work moves to other servers.

## What AMD’s sales show

In the quarter ended 26 September 2026 AMD recorded net revenue of $13,377 million. Data Center contributed $8,546 million against $4,341 million a year earlier. Segment operating income was $2,882 million. The company attributed growth mainly to demand for EPYC and Instinct.

Data Center includes several product families. Its revenue reflects external customer demand across activities broader than the two internal initiatives. Time recovered in orders and memory purchases avoided belong to different budgets. No public reconciliation allows those savings to be added to revenue or their contribution to group margin to be calculated.

The MEXT study projects savings above $60 million with 2,000 servers by the end of 2027. The projection depends on deployment volume and the DRAM cost used as a reference. Purchasing conditions may vary. Deployment and prices need verification before the projected amount can be treated as realised savings.

{{ include_html("snippets/analisis-de-empresas/sp500/amd/capital-publicado.html", anim_shell="on") }}

The projection of 2,000 servers is far larger than the initial deployment. Mechanically multiplying savings per host assumes that DRAM prices, additional capacity and workload mix stay constant. Those conditions may change. A useful forecast would separate candidate servers, approved installations and equipment already in service.

The added-memory figure describes capacity in the published case. For engineering outcomes, the question is how many runs finished within the agreed deadline. Unused capacity can be valuable as headroom for peaks, but its cost must be spread over realistic volume. A lightly used installation may cost more per job than one with less memory.

Expansion to more servers should account for when the equipment is due for replacement. A server nearing the end of its life may offer few months to recover additional investment. Comparing a purchase with three years of operation requires specifying whether the equipment will remain available throughout that period.

## Governing two decisions

For orders, the data owner must establish who can consult allocation information and what happens if an answer becomes stale. AMD documented stronger access controls in January 2024. A query may contain sensitive commercial information. Evaluation needs to check that each user sees the orders they are entitled to see and that answers identify their source.

For infrastructure, the team needs to record which applications can use the extension and which performance requirements they must maintain. The deployment decision should consider workloads that cannot tolerate the change and the cost of returning to the earlier configuration. Memory budgets and engineering hours are connected when a slow run delays later work.

The MEXT case compares a particular expansion with equivalent DRAM capacity. Applying it to another centre requires checking configuration, prices and performance needs. The 82% figure does not describe savings across the entire IT budget. It does not establish that every application can move memory to storage equally effectively.

A decision record can retain added capacity, admitted workloads and support cost by server. If a team returns to DRAM because of latency problems, the reversal belongs in the overall calculation. Assessing only installations that continue using the solution would introduce favourable bias. The complete sample shows which share of the fleet obtains the expected benefit.

AMD has also described an internal application review programme and training by function. Governance can help identify recurring uses and owners. The economic effect requires following each case with its own indicator. Counting approved tools informs the programme while leaving open how much work they complete.

## How to check both outcomes

For orders, a test can assign comparable queries to three routes. The first uses the specialist process. The second uses a form on the ERP system. The third adds the assistant. Each inquiry must end with a correct date and a verifiable reference. Times, repeated queries, errors and referrals to specialists should be recorded.

Assignment should account for order complexity. If the assistant receives only simple orders, a raw comparison will favour its average time. A common sample can check quality, while a user test shows the cost of real interaction. Evaluation must include the time needed to resolve exceptions.

In orders, the same discipline requires distinguishing queries received, answers produced and dates confirmed. A repeated query after correction adds work. Cost per accepted response can be the final measure, accompanied by the share of queries requiring intervention. Weekly trends help identify whether an initial improvement persists after access expands.

For memory, the team can run comparable workloads with additional DRAM and with the MEXT configuration. It should hold the performance target constant and measure runtime, failures and available capacity. Cost would include software, storage, energy and administration over the selected period. The DRAM reference price must be dated and correspond to a viable purchase.

Server cost allocation also depends on use. If applications share equipment, allocating cost by user count may favour intensive workloads. A record of runtime and memory used allows another allocation to be tested. For the expansion decision, it also matters how much spending can actually be avoided by removing a workload.

A result that holds across several workloads and periods of use would support expansion. If performance falls on critical applications or administration costs exceed expectations, purchase savings can disappear. The economic test needs to be capable of supporting the decision to retain DRAM on some servers.

A team assessing the order tool can take a sample of queries resolved on the same day and verify the ERP state at the original time. Later review requires retaining the version consulted, with appropriate permissions. Otherwise, a date that changed afterwards may look like an error in the original response. A time-specific criterion makes it possible to distinguish corrections attributable to the system from normal changes in availability.

For memory, the capacity measure needs to sit alongside a workload measure. An expansion of 58 TB may be available and used unevenly across hosts. Applying the result to another installation requires knowing how many servers benefit and what it costs to maintain those needing a different configuration. The host count defines the scope of the published case and leaves its representativeness for the wider fleet open.

A manager can review both cases at one budget meeting while keeping the decisions separate. For orders, the criterion would be incremental cost per correct answer against the form. For memory, it would be full cost per run meeting the deadline. The first comparison should be repeated when ERP data change. The second needs a new reference when DRAM prices or the application mix change. Retaining those starting points allows the decision to be revisited without losing its original rationale.

## AMD allocates memory between capacity and speed

AMD Helios provides a contrast between two internal investments that compete for capacity. Announced in July 2026, the platform integrates Instinct MI455X accelerators, sixth-generation EPYC CPUs, Pensando networking and ROCm software in a rack for large-scale training and inference. For an infrastructure owner, buying an integrated system can reduce component-integration work, but concentrates the bet on a new architecture. The launch release describes the product and is not an independent cost-per-response test. [The Helios launch](https://newsroom.amd.com/news/aai-2026-helios-update/)

The MI455X product page puts the physical scale of that choice in view. AMD lists 432 GB of HBM4 per GPU, twelve stacks and peak bandwidth of 23.3 terabytes per second. Those figures may matter when a model does not fit comfortably in memory or must move many parameters, but they do not tell a buyer how many requests a server completes or the rack’s total energy use. A buyer should compare accepted tokens per watt and per dollar on its own model. [The MI455X specifications](https://www.amd.com/en/products/accelerators/instinct/mi400/mi455x.html) list accelerator capabilities.

There is a lower-capital alternative when the bottleneck does not require more GPU capacity. MEXT uses prediction to move memory pages between DRAM and NVMe drives, allowing software to extend capacity with flash. That mechanism may suit internal engineering workloads with less-active data, while Helios targets large-scale accelerated compute. The access pattern matters because flash and DRAM have different latency. [AMD’s MEXT description](https://www.amd.com/en/products/software/mext.html) presents the architecture, but it does not guarantee identical performance in every application.

AMD says its IT team began deploying MEXT in September 2026 across production compute infrastructure used by engineers. The company describes this as an internal test and compares its cost with purchasing equivalent DRAM. That case is useful because the supplier operates the tool too, although the figures remain company estimates rather than an independent evaluation. A decision to tier memory still needs usable capacity, latency impact and NVMe storage cost in the calculation. [AMD IT’s case study](https://www.amd.com/en/resources/case-studies/amd-it-avoids-dram-expansion-costs-with-mext.html) gives the internal context.

AMD’s annual report places Helios within a rack-scale systems strategy and customer collaboration, following the addition of system-design expertise through ZT Systems. That integration may shorten work to validate power, networking and cooling, while increasing migration and skills costs if a customer changes vendors. For an internal order workflow, a generative response may improve service without justifying a cluster for every task. [The annual report](https://ir.amd.com/financial-information/sec-filings/content/0001193125-26-129106/0001193125-26-129106.pdf#page=5) describes the platform and product plan.

AMD’s earlier MEXT example for content creation reported nearly the same rendering performance with 256 GB DRAM plus 256 GB flash as with 512 GB DRAM, in a company-described test. AMD calculated an almost 40 percent reduction in RAM cost and a 29 percent reduction in total cost of ownership. That outcome depends on one workload and cannot be carried over to model inference without new measurement. [The SIGGRAPH example](https://www.amd.com/en/blogs/2026/open-standards-real-solutions-amd-at-siggraph-2026.html) states that scope.

AMD and HPE explain that MEXT moves less-active pages to NVMe flash and predicts which pages an application will need so they can return to DRAM. The companies say this approach keeps applications unchanged. More physical memory avoids the prediction layer, while tiering assumes access patterns can be anticipated. Highly random or latency-sensitive workloads are a practical limit. [The AMD and HPE collaboration](https://ir.amd.com/news-events/press-releases/detail/1308/amd-and-hpe-accelerate-ai-deployment-and-enterprise-modernization-for-customers) describes the mechanism and intended uses in production.

## What to watch next

The next useful evidence for orders would be a series of accepted queries by type, with corrections and specialist minutes. For memory, the measures are hosts in service, capacity actually used and full cost against the alternative purchase. Both series need their own periods and budget owners.

The thesis would strengthen if inquiries were resolved with less verifiable work and expansion maintained performance at a lower total cost. It would weaken if a conventional form delivered equivalent results or runtime absorbed the memory saving. Group accounts establish commercial scale and leave that internal test open.

A comparison can reserve the assistant for the categories where additional time saved exceeds its cost. A form may work well for a known identifier. Questions combining several lines or explaining changes may need more interactions. The team should also record the time spent choosing the route and resolving incomplete queries.

## Sources and scope

[AMD IT, orders](https://www.amd.com/en/blogs/2025/transforming-order-scheduling-with-generative-ai.html) · [AMD IT, MEXT, pp. 1–2](https://www.amd.com/content/dam/amd/en/documents/resources/case-studies/amd-it-avoids-82-of-dram-expansion-costs.pdf#page=2)

[AMD, Q3 2026 results](https://newsroom.amd.com/news/amd-reports-third-quarter-2026-earnings/) · [AMD, 10-Q](https://ir.amd.com/financial-information/sec-filings/content/0000002488-26-000191/amd-20260926.htm) · [AMD, Customer Zero](https://www.amd.com/en/blogs/2024/-customer-zero--how-amd-is-accelerating-its-own-c.html) · [AMD, governance](https://www.amd.com/en/blogs/2025/transforming-amd-with-ai.html)

**Research cutoff** 21 December 2026. The cost examples are hypothetical. Internal deployment and savings figures come from estimates published by AMD.

[Explore all company analyses](../index.md)
