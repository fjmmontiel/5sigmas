---
title: Siemens · How it uses AI
seo_title: "Siemens AI use cases in engineering and defect inspection"
description: Engineering · From draft to validated change · Inspection · Distinguishing defects from normal variation
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "An engineer tests Copilot’s proposed change."
  - "Siemens reports 10% to 20% less scrap from visual inspection, depending on the product."
  - "Defects that reach customers also count."
---

# Siemens · When industrial AI reduces work or waste

{{ include_html("snippets/analisis-de-empresas/europa/siemens/laboratorio.html", anim_shell="on") }}

An engineer receives a change request for a machine due for delivery in two weeks. The customer has changed a project requirement and the code needs reviewing before the new version can be accepted. An assistant prepares a draft in minutes. The review uncovers an exception that requires some of the work to be redone. This hypothetical scene captures a specific question for anyone buying industrial software. How long does it take before the person responsible can approve the change, and what does it cost to get there?

Siemens sells tools designed for precisely this part of the work. Its strategy combines engineering software, automation and services with artificial intelligence applications. It also offers a platform for inspecting products as they move along a line. In that second business, an improvement may be visible in scrap and in defects reaching customers. The two applications have different measures and involve different costs. The available evidence allows both journeys to be followed, while the profitability of each application remains open. [Industrial Copilot and TIA Portal][copilot] · [Inspection with P&G][pg]

{{ include_html("snippets/analisis-de-empresas/europa/siemens/recorrido.html", anim_shell="on") }}

An engineer might accept a code suggestion and reject the first part made after the change. The tests between those decisions determine how much work was saved.

## The business funding the transformation

Siemens closed fiscal 2026 on 30 September with revenue of €83.4 billion, compared with €78.9 billion in the previous year. The company reported €10.9 billion in digital business revenue, up 16%. Digital Industries software reached €7.211 billion, compared with €6.174 billion in 2025. Nominal growth was approximately 17% and comparable growth was 13%. The difference between the two rates reflects the currency and portfolio adjustments the company applies. [2026 results][resultados] · [Annual report, section 3.2][informe]

<figure>
  <img src="/assets/images/siemens/munich.jpg" width="1280" height="853" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Entrance to Siemens headquarters in Munich">
  <figcaption>Siemens headquarters in Munich. The industrial examples in the report concern different plants and customers.<br><small><a href="https://commons.wikimedia.org/wiki/File:Siemens_AG_-_Corporate_Headquarters,_Munich_02.jpg">Álvaro de la Paz Franco · Wikimedia Commons</a> · 2025-06-15 · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a> · Resized and recompressed</small></figcaption>
</figure>

Digital revenue and Digital Industries software revenue cover different, partly overlapping areas. Adding them would double-count activity. Neither figure identifies sales of artificial intelligence separately. Industrial software includes design, simulation and product management tools, among others. A sale may meet engineering needs that existed before a model was added. The annual report also points to large orders in electronic design and product lifecycle management, alongside a cyclical recovery in automation. The Altair and Dotmatics acquisitions also had a positive portfolio effect on software revenue development. [Annual report, section 3.2][informe]

Siemens’ position offers a plausible commercial advantage. A company already using its tools can incorporate new functions into a familiar environment. That proximity reduces some distribution barriers and can make project context easier to access. The purchase decision still depends on the quality of the result, integration costs and the confidence of the teams that must accept the changes.

{{ include_html("snippets/analisis-de-empresas/europa/siemens/software.html", anim_shell="on") }}

Financial growth is worth reading alongside those conditions. A new licence can increase recurring revenue while the customer is still learning to use it. A genuine productivity improvement can benefit the customer without immediately generating additional revenue for the supplier. Understanding AI’s contribution to Siemens’ results would require attributable sales, renewals, development costs and support costs. The accounts reviewed provide no such breakdown. [2026 results][resultados] · [Annual report][informe]

## From demonstration to engineering work

In 2023 Siemens and Schaeffler demonstrated Industrial Copilot on a production machine. Schaeffler presented the collaboration again at the Hannover trade fair in April 2024. That month Siemens announced the assistant’s integration with TIA Portal, its automation engineering environment. The tool could draft code and help users search technical documentation. The demonstration showed how this could work within an environment engineers already used. [Schaeffler demonstration][schaeffler] · [Schaeffler, April 2024][schaf24] · [TIA Portal integration][copilot]

In October 2024 Siemens and Microsoft reported that more than 100 European and US customers were using Industrial Copilot. The figure of more than 120,000 engineers referred to potential access. Thyssenkrupp Automation Engineering planned a global rollout starting in 2025. The three statements described different stages. The announcement does not establish how many engineers used the product each month or how many changes were approved. [Siemens and Microsoft][microsoft]

Subsequent developments broadened the work Siemens proposed delegating. In April 2026 it made Eigen Engineering Agent generally available, connected to TIA Portal and tested with more than 100 companies in 19 countries. According to Siemens, the agent can perform programming and configuration tasks, check results against project requirements and present the work for assessment. In June it announced new capabilities for connecting electrical designs and generating standards-compliant projects. The engineer retains a distinct role in reviewing and accepting the work. [Eigen launch][eigen] · [June expansion][eigenjun]

{{ include_html("snippets/analisis-de-empresas/europa/siemens/avisos.html", anim_shell="on") }}

In November Siemens announced an extension for projects based on SIMATIC PCS 7. It reported that its global paid licence base had more than tripled between July and October 2026 and that customers were present in more than 30 countries. The announcement gives neither the starting licence count nor actual usage. The initial estimate of 20–60% time savings relates to specific tasks and depends on complexity, existing expertise and standardisation. The figure describes potential across those tasks. [Expansion to process industries][eigennov]

## What happens after the draft

A task can finish quickly on screen and take much longer to become an accepted change. The engineer needs to check that the proposal meets the request, fits the project and passes the relevant tests. They may uncover old documentation, conflicting requirements or exceptions the assistant has left unresolved. Review work varies between a repetitive modification and a project containing legacy components.

Siemens reports that certain Eigen workflows run between two and five times faster than manual alternatives and communicates gains in efficiency and quality. The announcement provides no distribution of results by difficulty or full cost of review. For a buyer, the most useful comparison would be total time per approved change, with a record of rejections and subsequent errors. Speed in producing the first proposal leaves those questions open. [Eigen launch][eigen]

Suppose there are 100 comparable changes. The usual method requires ten hours per approved change, with labour charged at €50 an hour. The baseline costs €50,000. With a new tool, initial work and ordinary validation total eight hours per change. Labour costs fall to €40,000. If licences and integration cost €6,000 over the interval and additional review costs €4,000, the total returns to €50,000.

If 20 changes each require another two hours, the cost rises by €2,000 to €52,000. If those reviews were already included in the eight hours, adding them again would be an error. The example uses our own assumptions and does not estimate Eigen’s performance. It shows why the scope of each cost item matters as much as the announced speed improvement.

{{ include_html("snippets/analisis-de-empresas/europa/siemens/coste.html", anim_shell="on") }}

Break-even also depends on volume. Initial integration can be spread across several projects and prove expensive if the product is used only a few times. Additional review can grow with each change. If engineers remain employed and use the freed time on other projects, the immediate benefit may appear as available capacity. Cash savings would require an actual reduction in spending or hiring. The distinction matters when evaluating a purchase on a limited budget.

A commercially useful trial would assign changes of similar complexity to the usual and assisted methods. It would record hours to approval, number of reviews, subsequent incidents and the cost of licences, connection, training and support. Rejected changes would remain in the count. If cost per correct change does not fall over a sufficiently long period, the savings hypothesis would be weakened, even if the first draft arrived sooner.

## P&G and variation in materials

The second scene takes place on a consumer goods line. Materials stretch, shift or wrinkle as they pass at high speed. A camera captures images and the system must distinguish normal variation from a relevant defect. Flagging too many correct pieces increases waste. Allowing defects through can create costs later, once the product has reached the customer.

In September 2026 Siemens and Procter & Gamble announced a worldwide expansion of Visual Inspection Cockpit. The solution combines P&G’s deep-learning models with Siemens’ Industrial Edge platform and industrial equipment using Nvidia GPUs. Analysis takes place close to the line and can be integrated with alerts or product removal. Plant engineers have a tool to configure, train and update inspection models. [16 September announcement][pg] · [Solution details][pgdetail]

The companies reported scrap reductions of 10–20%, depending on the product. They also said new deployments could be commissioned five to ten times faster than bespoke vision systems. These are separate results. The first concerns scrap during production. The second compares commissioning with a specific alternative. The announcement publishes no full list of lines, initial scrap rate or observation period.

{{ include_html("snippets/analisis-de-empresas/europa/siemens/merma.html", anim_shell="on") }}

The relative percentage can be represented by an index of 100 before and 80 to 90 afterwards. Converting it into pieces requires volume and the starting rate. If a hypothetical line scraps 20 units per thousand, a 15% relative reduction would leave 17 per thousand. The difference would be three units per thousand. Across one million comparable units, that would mean 3,000 pieces. The starting rate is invented for the example and has no established connection to a P&G line.

The economic value of those pieces depends on what is avoided. A unit scrapped at the end may have consumed more material and labour than one removed earlier. Some units can be recovered and others must be disposed of. A fall in scrap could also reflect a more permissive rejection threshold. Monitoring needs to include defects missed by inspection and subsequent complaints, alongside material, review and system operating costs.

## Separating the model from the upgrade

Deployment can coincide with better cameras, lighting changes, common procedures and line adjustments. Each element may contribute to the result. Reusing a configuration across plants may also explain some of the speed of commissioning. The announcement attributes value to the combined solution and describes its shared architecture. The sources reviewed do not isolate a monetary contribution from P&G’s model alone.

An assessment would compare equivalent products and shifts before and after deployment, recording changes in cameras, speed, raw material and acceptance criteria. Where feasible, a comparable line using the previous system would provide an additional reference. The central measure could be cost per thousand conforming units delivered. Scrap per thousand produced and defects found after dispatch would help explain that cost.

The test needs to track exceptions. A camera may lose sharpness, a new material may resemble a known defect and a packaging change may alter the image. Quality staff would need to review samples of accepted and rejected pieces to identify errors of both kinds. Time spent configuring new products and maintaining inspection conditions should also be counted. A lower scrap rate accompanied by more defects delivered could destroy the apparent value.

Commissioning time deserves its own measure. The comparison should begin when requirements are available and end when the line accepts the solution under equivalent criteria. If a bespoke alternative includes integration work already resolved by the reusable platform, that prior cost belongs in the programme-wide assessment. Savings on each new installation may be substantial and depend on how many later installations actually take place.

## Erlangen as a test bed

Siemens also uses its own factories to develop and test technology. In October 2026, together with Nvidia, it described the Erlangen electronics plant, with around 1,000 employees. According to the announcement, more than 100 AI algorithms were active in production, logistics, quality inspection and maintenance. The company plans to invest €500 million in transforming the site through 2030. That investment covers the site transformation as a whole. [Siemens and Nvidia, October 2026][nvidia]

{{ include_html("snippets/analisis-de-empresas/europa/siemens/inversion.html", anim_shell="on") }}

One application described is production planning. An agent generates scenarios when new orders arrive and presents their effects on defined indicators to planners. Proposals are validated using a digital twin before implementation. Siemens mentions potential savings of up to 20% for agent-based planning. The source does not establish a realised 20% reduction in total factory costs.

The case brings development and operations close together. A team can observe where a proposal is accepted, modified or rejected. It can also measure the time needed to maintain the twin and its underlying data. A favourable virtual scenario may lose some of its advantage when component availability or actual working constraints change. The assessment needs to follow the outcome after the decision and retain the cost of preparing alternatives.

Transferring the approach to a customer presents another difficulty. An electronics factory and a consumer goods plant have different equipment, rhythms and acceptance rules. A common platform can facilitate shared components. Local adaptation requires data, responsibilities and maintenance to be defined. Erlangen provides evidence of activity in a real environment. Each customer’s economics depend on its own conditions.

## Platform, partners and recurring costs

In April 2026 Siemens announced general availability of Industrial AI Suite on Industrial Edge. The company describes functions for deploying and managing models and combining images with production data. The infrastructure brings computing close to equipment and allows it to be integrated into the industrial environment. The P&G case shows a specific division of responsibilities. The deep-learning models come from P&G, while Siemens supplies the platform and part of the infrastructure. Nvidia appears in the hardware described. [Industrial Edge][edge] · [P&G inspection][pg]

The allocation of responsibilities affects cost. A customer may need staff who know the product, engineers able to validate changes and support to maintain the platform. Suppliers provide components with their own update cycles. A software licence has a visible price, while data preparation and review may be spread across plant and engineering budgets.

To compare alternatives, it is useful to request a whole-life cost account. It should include commissioning, equipment, licences, connections to existing systems, training, review and model maintenance. It should also identify which costs recur when a product or line is added. If a model needs updating after frequent changes, recurring costs may exceed an estimate based solely on the first installation.

Commercial dependency raises another question. A customer wishing to change supplier needs to know which data and configurations can be transferred, how much work is required to rebuild integrations and who maintains the models. The corporate sources reviewed describe integration and reuse capabilities. They publish no representative exit costs. Those conditions should be assessed in the contract for each deployment.

## The cost of repeating an installation

A first installation may concentrate the work of defining quality criteria, connecting data and training staff. The second can draw on some of that investment. Savings depend on what can be retained. Two lines producing similar articles may run at different speeds, use different cameras or have operating teams with their own procedures. A reusable configuration needs to be checked under those conditions.

Imagine five lines with a common initial cost of €100,000 and €20,000 of adaptation per line. Total installation cost would be €200,000, or €40,000 per line. If only two lines were deployed, the same common cost would raise the average to €70,000. The comparison assumes the common cost stays fixed and adaptation costs the same for each line. These hypothetical figures show why a promise of rapid deployment depends on the number of actual installations.

The budget should also reserve resources for product changes and periodic reviews. A line that frequently changes material may require more validation than a stable one. To assess the contract, it would be useful to record how many updates took place, who bore the cost and how long the solution was available. Commissioning speed can improve while the cost of maintaining each installation rises.

## What to measure before expanding

The evidence distinguishes three trajectories. Assisted engineering has moved from demonstrations and drafts to agents capable of performing broader tasks within specific environments. Inspection with P&G combines customer models with an industrial platform and reports scrap reductions by product. Erlangen serves as a development and testing site for internal uses. Each trajectory has a different measure of success.

For engineering, the test would be a sustained reduction in cost per accepted change, with comparable subsequent quality. For inspection, it would be a reduction in cost per conforming unit delivered, with control of defects reaching customers. For planning, it would be an improvement in realised outcomes against the usual plan, including the cost of maintaining data and simulation. More algorithms or licences tell us about deployment. Their economic value requires these comparisons.

Through 2028, one possible explanation for commercial growth is that new functions increase the usefulness of Siemens’ installed base. Another is that software and automation benefit mainly from recovering demand and large industrial orders. Both forces can coexist. Estimating AI’s contribution would benefit from specific revenue figures, renewal and expansion rates among customers adopting the functions, and comparison with similar customers who do not yet use them.

The engineer’s question at the outset remains the measure closest to the work itself. If the proposal arrives sooner and is accepted with fewer total hours, without transferring errors to later stages, there will be a verifiable improvement. If it requires more review, cost may remain unchanged or rise. On the P&G line, the answer requires observing conforming pieces and waste over time. Siemens’ opportunity is to offer tools that can sustain such improvements across many installations. The economic test remains with each process that uses them.

## A digital twin can change warehouse design before equipment moves

Siemens and KION place their collaboration in intralogistics, where cameras and sensors collect data to create digital twins of machines, systems and warehouses. The stated purpose is to simulate end-to-end processes and make them more predictable and flexible. [The partnership announcement](https://press.siemens.com/global/en/pressrelease/siemens-and-kion-partner-shape-supply-chains-future) puts AI alongside automation and simulation, rather than treating it as an isolated on-screen recommendation. The available evidence describes the architecture and deployment, but does not report a measured savings percentage or a safety outcome.

The possible economic mechanism is identifying flow conflicts before changing the physical warehouse. A simulation can compare locations, routes and work sequences, allowing configuration changes to be assessed without stopping operations first. The alternative is redesign based on historical data, a limited-zone trial and operator experience. That option may cost less when the warehouse is stable and changes are small. A digital twin needs well-labelled, synchronised data. If cameras miss an obstruction or the model misstates cycle times, simulation may approve a layout that fails on the floor.

The decision should preserve a controlled validation phase. Before expansion, estimated routes can be compared with actual travel, congestion, cycle time, avoided incidents and throughput per shift. The review should also count sensor integration, model maintenance and staff time spent resolving exceptions. A system can find a shorter route yet worsen service if it concentrates traffic in one aisle or raises worker risk.

A useful trial would select one bounded flow and record its baseline before changing it. If the twin predicts accurately and reduces waiting without degrading safety or delivery rates, there is evidence to expand. If benefits disappear after calibration, human intervention and trial downtime are included, conventional redesign may be enough. The release gives no warehouse-level savings metrics, so the technical opportunity does not yet establish a repeatable return.

## From suggested code to a test that stops it

Siemens describes an engineering agent connected to TIA Portal that can adapt automation code and verify it through simulation. Its [portfolio announcement](https://press.siemens.com/global/en/pressrelease/siemens-advances-its-automation-portfolio-toward-ai-powered-autonomous-production) documents that capability, but no specific failed test or autonomous commissioning. The operational question is whether a suggested change can be blocked before reaching physical equipment when a defined fault is injected in simulation.

{{ include_html("snippets/analisis-de-empresas/europa/siemens/umbral-operativo.html", anim_shell="on") }}

The path should keep three states distinct. First, the agent proposes an identified, versioned change. Next, engineering runs the project in a simulator under normal conditions and a defined test anomaly, such as an out-of-range signal. Finally, an authorized person reviews the results and decides whether the change may be prepared for commissioning. The synthetic fault belongs in the test bench, not on a customer machine.

The chart turns a hypothetical pass rate into a control decision. Out of 100 candidate changes, a 20% rate leaves 20 eligible for review. 40% leaves 40. 60% leaves 60. It does not describe Siemens results. A high rate is not automatically good: it may mean tests do not cover relevant interlocks. Pair the metric with critical faults detected, false rejections and changes reaching review with reproducible evidence.

The edge case is an anomaly the simulator does not represent. If the agent changes safety logic or timing, incomplete simulation may accept a dangerous proposal. The responsible engineer should stop it when the trace fails to reproduce expected behavior, a safe condition fails or tests are missing. No suggestion by itself authorizes loading code onto a plant.

To measure benefit, compare assisted and baseline workflows on changes of the same type. Record engineering minutes, iteration count, defects found before installation and later regressions. Siemens publishes neither these rates nor a safety outcome attributable to the agent. If a representative test shows fault detection, zero critical escapes and lower total time under human review, the scale-up thesis gains support. The current announcement establishes a simulation feature, not those results.

## Also in the collection

- [Inditex: from inventory coordination to the virtual fitting room](../01_inditex.md)
- [Iberdrola: AI in the electricity grid](../02_iberdrola.md)
- [Explore all company analyses](../index.md)

[copilot]: https://press.siemens.com/global/en/pressrelease/siemens-xcelerator-scaling-roll-out-generative-ai-siemens-industrial-copilot
[pg]: https://press.siemens.com/global/en/pressrelease/siemens-and-procter-gamble-roll-out-ai-based-quality-inspection-worldwide
[pgdetail]: https://press.siemens.com/global/en/pressrelease/siemens-and-procter-gamble-scale-ai-based-quality-inspection-across-global-production
[resultados]: https://press.siemens.com/global/en/pressrelease/outstanding-fiscal-2026-performance-industrial-ai-drive-future-growth
[informe]: https://assets.new.siemens.com/siemens/assets/api/uuid%3Ad1612b6e-ad6f-4d5c-b047-0799da13cd05/siemens-annual-report-2026.pdf#page=9
[schaeffler]: https://press.siemens.com/global/en/pressrelease/ai-industry-schaeffler-and-siemens-bring-industrial-copilot-shopfloor
[schaf24]: https://www.schaeffler.com/de/investor-relations/veranstaltungen-publikationen/ir-mitteilungen/ir_releases_detail.jsp?id=88019201
[microsoft]: https://press.siemens.com/global/en/pressrelease/siemens-and-microsoft-scale-industrial-ai
[eigen]: https://press.siemens.com/global/en/pressrelease/siemens-launches-eigen-engineering-agent-bringing-purpose-built-ai-industrial
[eigenjun]: https://press.siemens.com/global/en/pressrelease/siemens-takes-ai-physical-world-next-level-two-new-eigen-engineering-agent
[eigennov]: https://press.siemens.com/global/en/pressrelease/siemens-brings-agentic-ai-process-industry-engineering
[nvidia]: https://press.siemens.com/global/en/pressrelease/siemens-partners-nvidia-advance-ai-driven-autonomous-factories
[edge]: https://press.siemens.com/global/en/pressrelease/siemens-industrial-edge-ecosystem-strengthens-data-and-ai-integration
