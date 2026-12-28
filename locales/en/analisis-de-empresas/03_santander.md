---
title: "How Santander uses AI in banking"
seo_title: "Santander AI strategy: Gravity and banking operations"
description: "How Santander uses AI in banking, where Gravity fits in, and what the bank includes in the value reported for Data & AI."
lang: en
date: 2026-12-03
date_modified: '2026-12-26'
video_date: 2026-12-04
video_takeaways:
  - "The system fills CRM fields from customer calls."
  - "The Brazilian speed figure refers to the claims process."
  - "Measure errors and cases resolved on first contact alongside response time."
---

# How Santander uses AI in banking

{{ include_html("snippets/analisis-de-empresas/santander/laboratorio.html", anim_shell="on") }}

**03 · IBEX 35 and artificial intelligence · Evidence cutoff: 21 December 2026**

A customer discovers a card payment she does not recognize. She files a claim and waits for the bank to investigate. Resolving it requires gathering transaction data, determining what review applies and communicating the outcome. A quick decision can reduce waiting. If the case has to be reopened or fraud goes undetected, the cost appears after the first response.

This example is hypothetical. In June 2026 Santander said it used AI in card-fraud claims in Brazil. It described the process as around 95% faster, with up to 90% automation and less than 1% error. The publication does not define the baseline time, the unit of automation or the error measure. It also provides no sample with which to verify the results. [S1]

**Our interpretation.** The case raises the question of what work is removed and what risk remains. An economic test must follow equivalent cases to resolution, count subsequent reviews and check losses. Figures for one Brazilian operation do not measure the return on AI across the group.

Santander also offers an aggregate measure. In 9M26 it attributed €194m of accumulated value to Data & AI and maintains a target above €1,000m in annual run-rate in 2028 against the 2025 baseline. Value combines incremental revenue, savings and lower loan-loss provisions. Assessing progress requires knowing each case's contribution, which costs are deducted and how double counting is avoided. [S2][S2], [S3][S3]

## From a claim to a banking decision

A card claim involves the payment record, information from the customer, applicable rules and the teams responsible for investigation. Automation can prepare information or propose the next step. The final decision may depend on conditions requiring review. Santander's note does not specify which actions each Brazilian agent performs or which cases are reserved for a person. [S1]

To observe the flow, I would distinguish claim entry, classification, evidence gathering, decision and communication. A case can pass through several systems and reopen when new information arrives. Time to first response offers a service measure. Time to correct resolution also captures waiting and subsequent work.

<figure>
  <img src="/assets/images/santander/boadilla.jpg" width="1280" height="853" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Santander’s financial complex in Boadilla del Monte">
  <figcaption>Santander’s financial complex in Boadilla del Monte. Group metrics and Brazilian dispute figures cover different populations.<br><small><a href="https://commons.wikimedia.org/wiki/File:001037_-_Boadilla_del_Monte_%283578635275%29.jpg">M. Peinado · Wikimedia Commons</a> · 2009-05-09 · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · Resized and recompressed</small></figcaption>
</figure>

A false positive can block a legitimate transaction or trigger unnecessary review. A false negative can leave fraud undetected. In a claim there is also a risk of rejecting a valid request or refunding an improper amount. The importance of each error depends on the amount, applicable rule and whether the customer contacts the bank again.

The expression “95% faster” cannot establish a new duration without the definition of speed used. “Up to 90%” identifies a reported maximum, without clarifying whether tasks or cases are counted. Error below 1% requires a denominator and an error definition. High accuracy in common cases can coexist with material losses in a rare class. [S1]

## A bank with decades of system integration

Santander grew through acquisitions and integration of networks in Europe and the Americas. Its 2010 report describes brand and systems consolidation in the UK and data centers in several countries. In 2015 it reported 16.6m digital users and 6.9m mobile users. Digital accounted for 15% of sales and 58% of eligible monetary transactions, excluding cash and direct debits. [S4][S4], [S5][S5]

Those figures show activity in the channels of the time. An eligible monetary transaction and a sale are different units. Those users also cannot be directly compared with employees who now have access to AI tools. The continuity in the business is the need to coordinate data, systems and processes across markets with different rules.

In 2022 Santander reported that 80% of its IT infrastructure had moved to the cloud. Gravity, its own software, allows workloads to run in parallel on the previous system and in the cloud to test a gradual migration. In June 2025 the bank announced completion of the Spanish core migration. The 9M26 report lists Gravity as deployed in Spain, Mexico and Chile within Retail. [S6][S6], [S7][S7], [S8][S8]

The 80% reported in 2022 referred to IT infrastructure in the cloud. The later projection of around 80% of the global core had another scope. Deployment of the global app in a country also does not establish completion of its core. The 9M26 report provides no updated global-core share in that passage. [S6][S6], [S7][S7], [S8][S8]

Gravity can make it easier to test a change before replacing a system and reuse common capabilities. Economic value depends on the cost of parallel operation, interface adaptation and local differences. A completed migration can enable new services while leaving the effect of a specific credit or fraud model unproven.

{{ include_html("snippets/analisis-de-empresas/santander/gravity.html", anim_shell="on") }}

## What changes when Data & AI is deployed

Santander created its global Data & AI function in 2025. It described three priorities, embedding AI in experience and operations, making decisions with reliable data, and developing models and business solutions. The organization combines central capabilities and business teams. The bank cites an ecosystem of suppliers and startups. [S9]

In June 2026 the bank reported more than 4,500 people in Data & AI. Between 2025 and April 2026, around 35,000 received more than 125,000 hours of training. It also reported a community of over 42,000 people and more than 600 trained as AI Catalysts. In June it extended access to AI tools to 185,000 employees, having indicated close to 40,000 active users. [S1][S1], [S10][S10]

These figures describe people, training and access. An employee can belong to the community and have completed training. An available licence may go unused. Active users need a measurement window. Adding these populations or treating access as productivity would overstate what the rollout shows.

In August 2025 Santander said over 6,000 developers used AI tools and some tasks gained 20% to 30% in productivity. In June 2026 it reported over 17,000 people working with agentic AI in software in May and 40% of code developed by AI in June. The categories and dates differ. Measuring the full cycle would also require review, testing, deployment, incidents and maintenance. [S1][S1], [S11][S11]

In October the bank reported hundreds of production use cases supported by Maisa. It describes records of information used, steps and results for each execution. That traceability can help review and reuse. The publication does not quantify the share of bank decisions covered or the cost of checking each run. [S12]

## Service, fraud and credit have different outcomes

In Spain, Santander attributed ten million calls analyzed annually and over 100,000 hours freed per year to Speech Analytics. According to the bank, the system fills CRM fields from conversations. In the same 2025 communication it said copilots assisted over 40% of contact-center interactions, without specifying the geography of that proportion. [S11]

Automatic logging can free time after a call. To test it I would measure wrap-up minutes, corrected fields and first-contact resolution. A fast but inaccurate record can produce a second contact. Freed hours can be assigned to other work without lowering staff expenditure. This matters when the bank attributes savings to the initiative.

{{ include_html("snippets/analisis-de-empresas/santander/avisos.html", anim_shell="on") }}

In Brazil, card claims require observing the whole case. High task automation can coexist with lengthy human review in a few complex cases. If the system routes more potential fraud to the team, workload can rise even when each automated step is fast. Outcomes for customers whose claims are rejected or reopened also matter. [S1]

Santander attributes processing of around 100,000 annual anti-money-laundering alerts to Openbank models and says some investigations now take minutes instead of hours. The note does not define error, review coverage or the specific legal entity. In May 2026 Santander Consumer Finance absorbed the historic Open Bank and adopted its name. The commercial name requires care when relating figures from different periods. [S1][S1], [S13][S13]

In Spain the bank describes using machine learning and real-time data during onboarding to assess whether a customer may be eligible for a card from day one. Eligibility, approval, take-up and subsequent loss are different stages. Assessing the commercial outcome would require comparing equivalent customers and observing margin, risk and treatment across groups. The communication does not publish those rates. [S1]

In the UK the bank announced an initial rollout of AI voice for card queries. Its target was to resolve around 240,000 calls by self-service, 40% of the annual volume for that case. This is a target with a different population from the 2025 copilot figure. The outcome requires checking actual resolutions and subsequent contacts. [S1]

## Reported value and the efficiency ratio

In 2025 the Data & AI head reported over €200m of savings from AI initiatives during 2024. The statement does not publish individual items, total cost or a comparison with a world without those initiatives. In 9M26 the financial presentation uses a broader value measure including incremental revenue, cost savings and lower loan-loss provisions. The €194m is the reported year-to-date accumulation through September. [S2][S2], [S11][S11]

The target above €1,000m is an annual run-rate against the 2025 baseline for 2028. Nine months of accumulated value and a target annual run-rate answer different questions. Measuring progress toward the target would require the exit run-rate, persistence of benefits and calculation rules. A simple proportion cannot turn €194m into a full-year forecast. [S2][S2], [S3][S3]

The institutional presentation shows an efficiency ratio of 45.3% in 2025 and 42.6% in the first nine months of 2026. Management attributes −1.8 percentage points to ONE Transformation, −0.2 to AI, −0.4 to global technology, −0.6 to network businesses and +0.2 to announced acquisitions. Rounded bars sum to −2.8 points while the endpoints differ by −2.7. The slide retains both values. The 2028 target is around 36%. [S3]

{{ include_html("snippets/analisis-de-empresas/santander/eficiencia.html", anim_shell="on") }}

The ratio compares ordinary costs with ordinary revenue. A reduction can come from lower costs, higher revenue or both. In 9M26 ordinary revenue totaled €46,807m, compared with €43,243m in 9M25. Net interest income rose from €31,599m to €34,614m, net fees from €9,462m to €10,349m, while other income moved from €2,182m to €1,844m. Ordinary costs in 9M26 were €19,925m. These figures describe the group as a whole. [S4]

{{ include_html("snippets/analisis-de-empresas/santander/ingresos.html", anim_shell="on") }}

The −0.2 points in the AI bar are management's attribution to the ratio change. They do not represent a 0.2% saving or convert directly into €194m. Process simplification, common technology and business growth can overlap with AI initiatives. Without a published method for separating them, the causal contribution cannot be independently verified.

The 2025 financial report says €1,713m was allocated to digital transformation during the year. The category covers more than AI. The note does not reconcile the allocation with model, integration, oversight or cash costs by case. Dividing €194m by that figure would not produce a valid return. [S5]

{{ include_html("snippets/analisis-de-empresas/santander/capital-publicado.html", anim_shell="on") }}

## The cost of serving a decision

In October 2026 Santander described experiments with NVIDIA and specialized models. For selected cases it reported serving cost moving from around €5 to approximately €0.03 per interaction. In an experimental service case it reported a cost reduction above 50% alongside improved conversation quality. These are experimental claims with no published full process cost. [S14]

Model serving can become cheaper by using a smaller model for a bounded task. Turning the reduction into business value requires checking that the outcome remains correct and errors do not demand more human attention. Data maintenance, integration, evaluation and idle capacity also count. One interaction may be only a step within a case involving several queries.

In risk processes, lower provisions can represent economic value if they reflect genuinely lower expected losses under comparable criteria. Portfolio changes, credit quality and the environment also affect the figure. The bank includes lower provisions in its Data & AI value definition. Attribution would require isolating cohorts and following credit or fraud outcomes over a sufficient period. [S3]

Reassigning hours to new tasks has another consequence. A team can handle more requests with the same staff and reduce queues. Expenditure may remain stable. In Retail, the 9M26 report describes a 17% year-on-year fall in non-sales full-time equivalents per million customers, linked to automation and simplification. The denominator can grow. The ratio alone identifies neither eliminated jobs nor payroll savings attributable to AI. [S8]

## A test per correctly resolved case

**Proposed design.** I would compare Brazilian card claims of similar value, fraud type and complexity. Where feasible, I would randomly assign eligible cases to the usual and assisted workflows. If deployment prevents that, I would match cohorts by period, value, channel and risk profile. I would publish initial differences and keep exclusions visible.

The case would be the unit from entry to confirmed resolution. I would measure total time, staff minutes, repeat contacts, reopenings and errors by type. A reviewed sample of closed cases could reveal errors customers never challenge. False negatives also require a reference for subsequently observed fraud. Follow-up must include delayed losses and refunds.

To compare quality I would use correctly resolved cases over all eligible cases. Automation would have its own definition, for example cases resolved without intervention over all eligible cases. Automated tasks would be counted separately. If the system routes difficult cases to staff, those cases would remain in the original group to capture their full cost.

{{ include_html("snippets/analisis-de-empresas/santander/coste.html", anim_shell="on") }}

**Hypothetical example.** Each group receives 10,000 cases and ends with 9,800 correctly resolved. The usual flow costs €98,000 in total, or €10 per correct case. The assisted flow costs €73,500 in operations and an additional €29,400 in integration and control. Full cost is €102,900, or €10.50 per correct case. The €24,500 operating saving is outweighed by added cost. These are our assumptions and have no connection to costs published by Santander.

At an added cost of €24,500 the flows would break even. If it fell to €19,600, assisted cost would be €93,100, equivalent to €9.50 per correct case. The result depends on maintaining resolved volume and quality. If fraud losses or repeat contacts rise, those costs must be included before claiming economic improvement.

The calculation would include staff, computing, integration, maintenance, oversight and exception resolution. It would separate common from incremental costs and check what expenditure is actually avoided. For bank return I would add attributable revenue or lower losses without counting them twice as savings and provisions. The benefit to the customer and value retained by the bank can be distributed differently.

## From an unrecognised charge to a closed claim

Santander reports that AI used in Brazilian card-fraud claims makes the process around 95% faster, automates up to 90% and has an error rate below 1%. [The bank’s account of the Brazilian case](https://www.santander.com/en/stories/santander-turns-its-ai-first-strategy-into-measurable-impact-and-extends-ai-access-to-all-185000-employees) does not define those units or provide a cohort for replication. The operational question is whether less time produces more correctly resolved claims, not merely faster closures.

{{ include_html("snippets/analisis-de-empresas/santander/umbral-operativo.html", anim_shell="on") }}

A customer spots a card charge she does not recognise and provides information through the app or a service channel. The bank must gather the payment record, classify the reason, review the evidence and communicate a decision. AI could organise documents or move repetitive tasks forward. The announcement does not specify which step the system automates, who confirms a refund or which fraud classes are included. The 90% therefore cannot be read as the share of claims resolved without human review, and an error rate below 1% is not, on its own, a rate of undetected fraud.

A sound test would assign comparable eligible cases to the assisted and usual workflows, ideally in parallel. The record would start when a claim arrives and include amount, channel, fraud type, complexity, initial decision, human review, reopening and final recognised loss. The quality denominator would be all claims closed in each group. The bank should report both errors per thousand cases and the share reopened within the same observation window. It should also measure staff minutes and time to resolution per claim using the same definitions in both groups. The comparison needs to account for exclusions and changes in case mix.

The chart shows how many errors would occur in a thousand cases under different hypothetical rates. It does not assign Santander a baseline or turn its below-1% figure into an exact observation. If the assisted group closes claims faster but increases errors, reopened claims or undetected losses, the efficiency thesis weakens. If it reduces minutes per correctly resolved claim while maintaining or improving quality across relevant fraud classes, and the cost includes supervision and losses, the economic case becomes stronger. A decision to scale should depend on that combination rather than automation alone.

## Governance and the limits of scale

The 2025 report describes a board-approved data and AI framework, a case inventory, risk classification and three lines of defence. Santander says it does not share customer data externally to train third-party models. These are statements about control design. A specific decision requires data traceability, action limits, review ownership and withdrawal criteria. [S5]

In 2022 the FCA fined Santander UK £107,793,300 for failures in business banking anti-money-laundering controls between 2012 and 2017. The notice describes coordination and qualitative-review deficiencies. This concerns another period and entity relative to the Brazilian case. The precedent shows why fast case completion can coexist with poor controls. It establishes no causal link to current AI. [S15]

In 2024 the bank reported unauthorized access to a database hosted by an external supplier containing information on certain customers and employees. According to Santander, it contained no transactional data or credentials for operating accounts. The statement does not link the incident to Gravity or AI. Evaluating technological dependency involves permissions, the ability to change supplier and the cost of restoring service. [S16]

### Reuse requires measuring adaptation

A fraud solution may share components across countries while needing different rules for identity checks, communicating decisions or handling appeals. The initial cost of integrating a system can be spread across uses if data and interfaces are compatible. Each adaptation adds testing and maintenance. Santander's modular architecture makes that reuse conceivable. Its actual economics depend on how many deployments enter operation and for how long. [S9][S9], [S12][S12]

To compare suppliers I would measure outcomes on the same authorized set of cases, with equal intervention and review limits. I would include the cost of replacing the model, migrating records and repeating control tests. A lower price per interaction can be absorbed by a smaller share of correctly resolved cases. Expansion should depend on cost per valid outcome and subsequent quality.

## What to watch in 2027–2028

**Our scenario — scale with results.** If reused solutions lower cost per correct case while keeping losses and customer treatment under control, the bank could extend them to other markets. Evidence would be comparable process-level series with full costs and subsequent outcomes. Gravity could facilitate integration if adaptation costs allow reuse.

**Our scenario — task productivity.** Copilots may reduce logging or preparation time while reviews and exceptions remain. The signal would be an improvement in task minutes with little change in cost per resolved case. Licences and freed hours would remain activity indicators.

**Our scenario — displaced cost.** Fast automation may move errors into claims, losses or oversight. Full cost per correct outcome and observed losses would reveal that effect. A higher share of generated code would also fail to establish improvement if defects or maintenance increased.

**Conclusion · our interpretation.** Santander publishes cases, adoption indicators and a financial attribution for Data & AI. Group scale creates opportunities for reuse and increases the cost of repeated errors. The decisive test follows each operation to its correct outcome, reconciles costs and losses, and separates incremental value from business changes that would have occurred anyway.

## Also in the collection

- [Inditex: from inventory coordination to the virtual fitting room](01_inditex.md)
- [Iberdrola: grid inspections and renewable forecasting](02_iberdrola.md)
- [CaixaBank and assisted contracting](05_caixabank.md)

## Sources

- [S1] Santander, AI deployment and cases, June 2026.
- [S2] Santander, Investor Day, February 2026.
- [S3] Santander, 9M26 institutional presentation, p. 34, definition and bridge.
- [S4] Santander, 9M26 SEC results, underlying income statement.
- [S5] Santander, 2025 individual annual financial report, pp. 299–300.
- [S6] Santander, Gravity and cloud, May 2022.
- [S7] Santander, Spain migration, June 2025.
- [S8] Santander, 9M26 financial report, p. 33.
- [S9] Santander, creation of Global Data & AI.
- [S10] Santander, AI training, June 2026.
- [S11] Santander, Data & AI strategy, August 2025.
- [S12] Santander, automation with Maisa, October 2026.
- [S13] BOE, deregistration of Open Bank following merger, May 2026.
- [S14] Santander, AI Lab and NVIDIA, October 2026.
- [S15] FCA, Santander UK final notice, December 2022.
- [S16] Santander, security statement, May 2024.

[S1]: https://www.santander.com/en/stories/santander-turns-its-ai-first-strategy-into-measurable-impact-and-extends-ai-access-to-all-185000-employees
[S2]: https://www.santander.com/en/press-room/press-releases/2026/02/2026-santander-investor-day
[S3]: https://www.santander.com/content/dam/santander-com/en/documentos/presentacion-institucional/2026/pi-2026-institutional-presentation-9m26-en.pdf#page=34
[S4]: https://www.sec.gov/Archives/edgar/data/891478/000089147826000095/q32026earningspresentati.htm
[S5]: https://www.santander.com/content/dam/santander-com/en/documentos/informe-financiero-anual/2025/ifa-2025-individual-annual-financial-report-en.pdf#page=310
[S6]: https://www.santander.com/en/press-room/press-releases/2022/05/santander-digitalizes-its-core-banking-with-cloud-technology-to-improve-service-and-efficiency
[S7]: https://www.santander.com/en/press-room/press-releases/2025/06/santander-completes-the-digitalization-of-its-technology-infrastructure-in-spain-with-the-deployment-of-gravity
[S8]: https://www.santander.com/content/dam/santander-com/en/documentos/informacion-privilegiada/2026/10/hr-2026-10-28-third-quarter-2026-results-financial-report-en.pdf#page=33
[S9]: https://www.santander.com/en/stories/driving-our-transformation-with-the-creation-of-the-global-data-ai-function
[S10]: https://www.santander.com/en/stories/ai-at-santander-from-learning-to-practical-use
[S11]: https://www.santander.com/en/stories/santander-data-ai-first-strategy-accelerates-through-openai-collaboration
[S12]: https://www.santander.com/en/stories/santander-scales-ai-powered-process-automation
[S13]: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-11394
[S14]: https://www.santander.com/en/press-room/press-releases/2026/10/santander-builds-ai-capabilities-that-improve-performance-and-lower-costs-using-nvidia-ai-infrastructure
[S15]: https://www.fca.org.uk/publication/final-notices/santander-uk-plc-2022.pdf#page=1
[S16]: https://www.santander.com/en/stories/statement
