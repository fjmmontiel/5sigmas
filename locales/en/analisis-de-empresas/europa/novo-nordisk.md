---
title: Novo Nordisk · How it uses AI
seo_title: "Novo Nordisk AI use cases in research and data analysis"
description: A drugmaker that also has to manufacture at scale · Research · From requesting analysis to reviewing an answer
lang: en
date: '2026-12-03'
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
- navigation
video_takeaways:
  - "FounData brings together over 200,000 patient-years of follow-up."
  - "A specialist reviews the assistant’s analyses."
  - "In manufacturing, operators can check image counts against a reference."
---

# Novo Nordisk · How it uses AI

{{ include_html("snippets/analisis-de-empresas/europa/novo-nordisk/laboratorio.html", anim_shell="on") }}

A portfolio manager receives two documents before a meeting. The first answers a research question that, a few years earlier, would have meant coordinating several people's schedules. The second shows the result of a visual check on a box. Both contain a figure. In both cases someone must decide whether it can be trusted. This hypothetical scene captures a specific business decision. How much work remains between receiving an answer and being able to use it?

Novo Nordisk offers two points of reference. Microsoft describes an assistant for exploring questions using historical data, while AWS documents an image-based counting project. The first tool is described as deployed internally and being expanded. The second was a prototype moving towards a production solution. Both stories matter to a company that must decide where to allocate scarce resources and how to maintain quality as it grows. The public documentation explains the mechanism. The decisive questions about cost and results remain open. [Microsoft and Novo Nordisk][ms] · [AWS and Novo Nordisk][aws]

{{ include_html("snippets/analisis-de-empresas/europa/novo-nordisk/recorrido.html", anim_shell="on") }}

A research question can have several useful answers. A discrepancy in a factory image count calls for going back to the sample and locating the error.

## A drugmaker that also has to manufacture at scale

In 2025 Novo Nordisk reported sales of DKK 309.064 billion, operating profit of DKK 127.658 billion and research and development costs of DKK 52.039 billion. Sales of obesity care products reached DKK 82.347 billion. Capital expenditure on property, plant and equipment amounted to DKK 60.1 billion, compared with about DKK 47.2 billion in 2024. The company links this investment to greater capacity and flexibility in its supply chain. [2025 results][fy]

{{ include_html("snippets/analisis-de-empresas/europa/novo-nordisk/capital-publicado.html", anim_shell="on") }}

<figure>
  <img src="/assets/images/novo-nordisk/bagsvaerd.jpg" width="1280" height="828" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Novo Nordisk headquarters in Bagsværd">
  <figcaption>Bagsværd, Denmark. The photograph shows the group headquarters. The two operational cases come from vendor publications.<br><small><a href="https://commons.wikimedia.org/wiki/File:Novo_Nordisk_headquarters_building_Denmark.jpg">News Øresund · Johan Wessman · Wikimedia Commons</a> · 2016-06-08 · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> · Resized and recompressed</small></figcaption>
</figure>

The figures show two commitments of capital within the same company. Research consumes resources before a sale exists. Industrial capacity requires investment that must be sustained even as demand and the product mix change. Neither figure alone tells us what return AI delivers. Sales may rise because of volumes, prices, exchange rates or commercial changes. Higher research spending may reflect the composition of the portfolio and accounting adjustments.

Compare the two sales figures first, then the two operating profit figures. Each pair uses different reporting bases.

{{ include_html("snippets/analisis-de-empresas/europa/novo-nordisk/cuentas.html", anim_shell="on") }}

The report for the first nine months of 2026 gives another reason to distinguish between measures. Novo reported sales of DKK 254.506 billion and adjusted sales of DKK 227.746 billion. Reported operating profit was DKK 109.690 billion and adjusted operating profit DKK 97.967 billion. The reconciliation includes the reversal of provisions under the US 340B programme and significant impairments, among other items. Adjusted sales grew 2% at constant exchange rates. Comparing a reported figure directly with an adjusted measure for another period can tell a misleading story. [Nine-month report, pp. 1, 5 and appendices 6–7][q3]

The company's size explains the interest in small, repeated improvements. It can also conceal a poor project. A tool that is cheap for one decision may become expensive when it requires integration, training and ongoing review. A small saving per task may matter if it is repeated many times while preserving the required outcome. Distinguishing the two situations calls for comparable units of work.

## Research · From requesting analysis to reviewing an answer

The difficulty Microsoft describes begins before the assistant. Novo had spent years harmonising data through FounData. The case published on 19 May 2026 refers to more than 200,000 patient-years of accumulated follow-up. The unit combines people and time. It does not represent the number of unique patients, studies or questions the system can answer. A common foundation reduces some of the preparatory work needed to consult historical information. [Microsoft case study][ms]

Using that foundation, the Azure assistant helps prepare exploratory analyses for specialists to review. The supplier describes a move from weeks to minutes for obtaining initial insights. It also quotes Novo as saying that it previously had capacity to pursue five to ten strong ideas per quarter and can now evaluate more than fifty. These are two distinct claims. One concerns the time taken for a task and the other the capacity to explore ideas. Neither tells us how many were approved, how much work each required or how many were later set aside.

The distinction changes the economic meaning of speed. If an answer appears in minutes and takes two days to check, the relevant clock stops when the analysis is accepted. If the previous work took weeks because a specialist was unavailable, some of the improvement may come from a shorter queue. If the new tool generates many queries that nobody would previously have requested, activity rises and so may the review workload. The same query count can support very different interpretations.

Selection matters too. A straightforward question about well-organised data may be answered quickly. Another requiring interpretation of incomplete information may still take considerable work. If the team uses the assistant mainly for easy questions, comparing its average time with that of all previous requests would exaggerate the advantage. A useful comparison matches questions of similar difficulty and retains the cases that never reached an accepted answer.

Microsoft describes automated tests, evaluation and expert review before deployment. Novo's representatives place the final decision with specialists. This provides evidence about the governance design and intended use. The publication offers no distribution of time to acceptance or controlled comparison of errors. It also does not establish that speed has shortened the development of a medicine. That outcome depends on many subsequent decisions and constraints beyond the tool.

## The cost of the capacity to ask questions

Suppose a team can examine ten proposals in a quarter using its usual process. If initial preparation becomes faster, it might receive fifty. Additional capacity can be valuable when it allows weak options to be set aside early and attention to be concentrated on promising ones. It can also produce a longer list of results awaiting review. The difference becomes apparent when we look at how many decisions are completed and what it costs to reach them.

Portfolio management has several resources to allocate. Specialists need time to review. Business leaders need to understand uncertainty before committing a budget. Data teams must maintain access and traceability. When any one of these functions becomes the constraint, speeding up the first answer can move the backlog to the next desk. The measure should capture the complete work on each proposal and the reasons it stopped.

{{ include_html("snippets/analisis-de-empresas/europa/novo-nordisk/avisos.html", anim_shell="on") }}

A simple economic comparison would separate three outcomes. First, hours released from repetitive tasks. Second, additional capacity to examine proposals previously left out. Third, possible changes in decision quality. The first two can be measured relatively soon if suitable records exist. The third requires observing what happened later and considering other causes. Treating every explored idea as a successful project would inflate the benefit from day one.

It also matters whether released hours turn into money. With a stable workforce, saving time may allow people to work on other decisions without reducing expenditure. That capacity has value if useful work is waiting and the time is actually reassigned. A cash saving would require identifying expenditure that disappears. Finance leaders should be able to distinguish the two before comparing the benefit with infrastructure and oversight costs.

## Manufacturing · From manual counting to an image-based check

The AWS case starts with a bounded task. Novo counted cartridges in a box manually and explored image-based counting with the supplier. The prototyping project took six weeks. AWS describes a system that presents results to the team and allows discrepancies to be reviewed. Its publication also explains that the company had built a more consistent way to manage and monitor models. The specific counting application was still moving towards a production solution. [AWS case study][aws]

The word prototype defines what we know. The project showed that the necessary components could be connected to produce and display a count. The account gives no number of lines using that count, no number of boxes checked and no frequency of discrepancies. Nor does it give a cost per box or an annual saving. Six weeks describes the initial project's duration. It does not represent six weeks saved in manufacturing.

An image may be difficult to interpret for reasons unrelated to the actual number of items. The case itself mentions obstructions that the team can review. For a business assessment, the proportion of checks needing further attention matters. A tool that is correct most of the time may be uneconomic if exceptions take a long time or every result still requires a full review. Accuracy alone tells us little about the cost of errors and the frequency of use.

The alternative need not be to retain the original manual process indefinitely. Better presentation, a digital record or a reorganisation of work may reduce some of the effort without introducing a model. The comparison should put available options against one another for the same volume and required quality. If a digital record captures almost all the benefit, the additional investment in vision needs its own justification.

## A hand in the corner of the frame

A hand enters the frame and obscures part of a carton of cartridges. Should someone open the carton, take another image or accept the count? [AWS describes this failure](https://aws.amazon.com/solutions/case-studies/novo-nordisk-case-study/) in its account of a six-week prototype with Novo Nordisk. The image can help explain why two counts differ. Estimating what it costs to settle the discrepancy requires following the carton until a reviewer clears it.

{{ include_html("snippets/analisis-de-empresas/europa/novo-nordisk/umbral-operativo.html", anim_shell="on") }}

Suppose the system and a human counter agree on 95 out of 100 cartons. The other five need a second check. In one, the frame cuts off the final row. A new picture settles the question. Another image shows every cartridge, yet the two counts still differ. The chart gives each exception the same weight even though they take very different amounts of time to resolve.

The 95 matching counts carry another risk. If the person and the system look at the same image, the hand could hide a cartridge from both. An independent check of a sample of cartons, including some cleared on the first attempt, would reveal how many errors remain hidden. Record missed cartridges and double counts separately. They can cancel each other out in the total.

To compare the original and assisted processes, I would follow similar carton formats across comparable shifts. I would count the staff minutes required to clear a hundred verified cartons, including new photographs and the work of resolving discrepancies. I would also measure how long the last group of cartons waits. A queue of exceptions at the end of a shift can delay dispatch even as average time per image falls.

Expansion would depend on reducing the cost per verified carton without increasing errors passed on to the next step. If a second review absorbs the apparent saving, the image may still be useful as an incident record. That benefit needs a separate test, such as the time it takes the team to reconstruct what happened.

## A cost example that changes with exceptions

Consider a hypothetical operation handling 12,000 boxes a year. A manual check takes three minutes per box. With assistance, an ordinary review takes one minute. In 10% of boxes an exception adds five minutes. The assumed labour cost is DKK 35 per hour. The tool costs DKK 14,000 a year, including service, maintenance and the annualised share of the investment. These are editorial assumptions and do not describe a Novo Nordisk site.

{{ include_html("snippets/analisis-de-empresas/europa/novo-nordisk/tiempo.html", anim_shell="on") }}

The manual process takes 36,000 minutes, equivalent to 600 hours. Assisted review takes 12,000 minutes of ordinary work and another 6,000 minutes for the 1,200 exceptions. That is 300 hours in total. The difference is 300 hours, worth DKK 10,500. Against an annual cost of DKK 14,000, the balance is minus DKK 3,500. Even if every released hour could be used at the assumed cost, the calculation would remain negative.

Now suppose exceptions fall to 2% without a deterioration in quality. The 240 exceptions add 1,200 minutes. Total time falls to 13,200 minutes, or 220 hours. Compared with the manual process, 380 hours are released. At DKK 35 an hour that is DKK 13,300, still DKK 700 short of the annual cost. Reducing exceptions improves the balance by DKK 2,800. The project still needs more volume, lower costs or another measurable benefit to break even.

{{ include_html("snippets/analisis-de-empresas/europa/novo-nordisk/coste.html", anim_shell="on") }}

With 10% exceptions, each box saves an average of one and a half minutes. At DKK 35 an hour, that time is worth DKK 0.875 per box. Covering DKK 14,000 requires 16,000 boxes a year. If the fixed cost remained unchanged as volume rose, that would be the example's break-even point. In practice, service, review and maintenance costs might grow with use. A break-even figure is only as sound as its assumptions.

The calculation also excludes the cost of an unnoticed error, possible interruptions and the work of validating changes. These costs may dominate the calculation. The comparison must maintain an equivalent quality standard and stop if the tool fails to meet it. Fewer minutes achieved at the cost of more errors do not represent a comparable saving. Where the main benefit is fewer discrepancies, it is worth measuring that outcome separately and valuing only consequences supported by evidence.

## What would make the result verifiable?

A verifiable test would start by defining a reviewed box and an accepted result. The team would record the total time for each review, including exceptions and subsequent checks. It would also retain a reference count against which to assess discrepancies. The denominator would be the number of boxes included in the comparison, with exclusions disclosed. That would prevent the removal of difficult cases from being presented as an improvement.

The comparison could alternate equivalent periods of usual and assisted review, provided the setting allows quality conditions to be maintained. Changes in volume, staffing and box presentation would need to be accounted for. The primary outcome would be cost per accepted box. Additional measures would include discrepancies per thousand boxes and time spent on exceptions. Independent review of a sample would help establish whether both options meet the same criterion.

The example's economic hypothesis is easy to disprove. If total cost per accepted box does not fall after maintenance is included, the expected saving has not materialised. If it falls but discrepancies rise above the agreed limit, the comparison also fails to demonstrate an acceptable improvement. If a stable reduction is observed at equivalent quality, it remains necessary to establish how much released capacity is used and how much expenditure actually disappears.

The unit changes for the research assistant. The comparison would cover cost and time to an accepted analysis for equivalent questions. The record would include unresolved queries, specialist work, corrections and maintenance of the underlying data. It would also be useful to observe how many proposals reach a decision and how long each spends in a queue. The number of generated answers cannot stand in for the number of decisions supported by reviewed evidence.

## Data governance and confidence in the process

Oversight has a cost, and it is also part of what makes the result usable. An answer can sound convincing while containing an incomplete interpretation. Review requires access to the origin of the information and the limitations of the analysis. For the company, maintaining that traceability entails responsibilities, access controls and specialist time. The economic comparison should include those tasks in both processes.

In April 2026 Novo announced a partnership with OpenAI covering research, manufacturing and corporate operations. The company spoke of pilots and integration planned for the end of the year, with data governance and human oversight. In August it announced a strategic partnership with AWS and mentioned more than 25,000 employees enabled through the collaboration. Being enabled does not mean using a tool every week or having generated a saving. Another collaboration with Anthropic was announced in September. The agreements show a strategy involving several partners, whose specific contribution needs to be assessed case by case. [OpenAI][openai] · [AWS, August][awsdeal] · [Anthropic][anthropic]

The chronology prevents results from being automatically attributed to a single provider. The Microsoft case describes a tool built on a pre-existing data foundation. The AWS announcement in August builds on an earlier relationship. A later partnership may expand capabilities or change infrastructure, but its announcement does not establish that it produced a result disclosed months earlier. For a business reader, the useful questions are which service is used, in which process and with what outcome measure.

In June Novo disclosed a security incident affecting a limited number of internal systems. An information letter said that some pseudonymised information about participants in certain trials had been exposed. According to the company, the additional information needed to identify individuals directly was not part of the exposure. The sources consulted do not link the incident to the Azure assistant or the partnerships with AWS or OpenAI. Its relevance here is that data protection requires an assessment of its own, regardless of claimed productivity gains. [June notice][incident] · [Information letter][letter]

## The budget missing from the published cases

To decide whether to expand, management needs to understand the costs that follow a demonstration. They include integration with existing systems, quality monitoring, reviews, training and support. Some are shared with other projects. Allocating them across initiatives can be reasonable when calculating full cost. For a decision on whether one more initiative should continue, it is also useful to know which expenditure actually changes when it is added.

Opportunity cost deserves attention. A specialist reviewing one answer cannot spend that time on another request. If a tool releases preparation time but doubles review work, the net effect may be small. If the same team can close more questions of comparable quality, there is a capacity gain even if payroll remains unchanged. The assessment should say which interpretation it uses and avoid adding the value of hours to future revenue that has yet to materialise.

There is another plausible explanation. Much of the improvement may come from prior data harmonisation and a clearer workflow. FounData required years of preparation before the assistant. In the vision case, shared model management reduces friction that existed when components were managed separately. An evaluation attributing the entire change to the model would overlook those investments. The most informative comparison keeps the same foundation and asks what assistance adds.

## From a local test to a decision on scale

An initial test can show that a tool works in bounded conditions. A decision to extend it requires knowing whether those conditions recur. In research, the type of question and availability of specialists may vary across teams. In box checking, volume and the frequency of exceptions may differ across lines. A global average can conceal a profitable group and another that generates costs. Expansion should be based on results broken down by relevant conditions.

Management can set a review after a period long enough to observe ordinary exceptions. The report should show volume, total cost, quality and time to acceptance. It should also record system changes and their cost. If the result improves only at first, changes in volume, task mix or support effort may explain the difference. A test that excludes the cost of maintaining the service provides only a partial answer to an investment decision.

The period through 2028 offers a way to frame a question without making a forecast. If Novo expanded these tools, would the share of accepted work per unit of cost rise? The answer would depend on data the company has yet to publish for these cases. A consistent record would allow comparisons across periods and help distinguish the tool's effect from that of a different portfolio. Without that information, expansion and return remain hypotheses worth following.

## Who checks an answer before it is used?

Novo Nordisk has brought research, manufacturing and data analysis into the same discussion about AI. In research, its agreement with Valo expands the use of large human datasets and computational tools to pursue up to 20 cardiometabolic drug programmes [expanded collaboration with Valo Health](https://www.novonordisk.com/news-and-media/news-and-ir-materials/news-details.html?id=915085). The mechanism combines candidate-target discovery with preclinical validation. The business decision is whether to fund more hypotheses before opening a clinical programme. The alternative is to prioritise with conventional evidence, which may miss useful signals but avoids paying for the model’s false positives.

The scale of the business imposes another limit. The 2024 annual report describes investment in AI, technology platforms and trial optimisation [Novo Nordisk 2024 annual report](https://www.novonordisk.com/content/dam/nncorp/global/en/investors/irmaterial/annual_report/2025/novo-nordisk-annual-report-2024.pdf). A manufacturing test must separate an analyst’s time from quality approval time. If a tool summarises a trend in minutes and a specialist then spends an hour checking its sources, generation time is not recovered capacity. The useful unit is total time to a validated answer that changes a batch or protocol decision.

The 2026 internal code allows generative AI for productivity but says it must never be treated as a quality guarantee and leaves accountability with the employee [GxP quality and AI-use rules](https://www.novonordisk.com/content/dam/nncorp/global/en/contact/pdfs/external-support/one-code-principles-for-working-at-novo-nordisk-2026.pdf#page=14). In a regulated setting, an answer without traceable sources can contaminate an operating instruction. Review should check source, date, batch and units. The counterfactual is a manual search through approved procedures. It may take longer, but preserves a known evidence chain and lowers the chance of accepting a plausible but incorrect response.

The company also recruits data scientists to work on production, quality and predictive maintenance [Novo Nordisk data-science rotations](https://www.novonordisk.com/careers/early-career-programmes/graduate/global-data-science.html). That description confirms that factory use cases need experts close to the process. A visual inspection or failure-forecast pilot should include product families, speed, lighting and exceptions. A system can learn marks on a box yet fail when a corner is obscured. Alert precision alone is therefore insufficient. False negatives, rework and held batches also matter.

Supply-chain data architecture requires investment and discipline too. A data-engineering role describes data products for forecasting, inventory and self-service analytics across manufacturing and supply [supply-chain data team and systems](https://www.novonordisk.com/content/nncorp/global/en/careers/find-a-job/job-ad.350253.en_GB.html). An inventory model cannot repair inconsistent coding between sites. Before scaling a recommendation, the team should measure shortages and excess by unit, include supplier lead times and test whether the signal changes a purchasing or production decision. The alternative is material-level planning rules and human review. They may adapt less, but constrain dependence on incomplete data.

The prior annual report presents investment in discovery, trials and technology as a long-term commitment rather than immediate revenue [innovation and therapeutic focus in the annual report](https://annualreport.novonordisk.com/2024/strategic-aspirations/innovation-and-therapeutic-focus.html). A concrete economic case must subtract licences, integration, validation and review from saved labour or material. It must also allocate error ownership. At a factory, a release delay can outweigh inspection savings. If AI reduces queries but not time to product release, its financial effect may be small even when employees find it useful.

The scale decision should compare generated answers, accepted answers and later outcomes under controlled conditions. If human review corrects most outputs, the system is a drafting aid and should be budgeted as one. If it stays accurate on exceptions and shortens decisions without harming compliance, the capacity gain may justify its cost. Corporate publications describe projects and goals, but do not disclose an audited net saving per batch. Without that denominator, productivity stories cannot be added into one company-wide figure.

## What the figures tell us and what remains open

The available evidence establishes that Novo is working with assistants and models in specific business settings. Microsoft provides an internal case of supervised exploratory analysis. AWS documents a bounded prototype and infrastructure for managing models. The 2026 agreements indicate interest in expanding capabilities. The accounts place this activity within a business that commits substantial sums to research and industrial capacity. No source breaks out a financial return attributable to the two cases.

The outstanding test is less striking than an instant answer. It involves following work through to acceptance, counting exceptions and putting a price on time and service. In the box example, reducing exceptions from 10% to 2% improves the balance, although it still falls short of the assumed cost. The conclusion changes with volume, cost or quality. That is precisely why a calculation anyone can check is useful.

For Novo Nordisk, as for any company assessing tools in demanding processes, the final question is how much useful work remains after review. If the answer holds up against comparable data and full costs, management can decide where to expand. If all we know is the speed of the first response or the length of a prototype project, the decision still depends on evidence yet to be provided.

## Sources

- [Novo Nordisk, 2025 results][fy] — results, R&D and capital expenditure.
- [Novo Nordisk, 9M 2026 report][q3] — pp. 1 and 5, appendices 6–7.
- [Microsoft, FounData case study][ms] — 19 May 2026.
- [AWS, vision case study][aws] — sections ‘Opportunity’, ‘Solution’ and ‘Outcome’.
- [Novo Nordisk and OpenAI][openai] — 14 April 2026.
- [Novo Nordisk and AWS][awsdeal] — 10 August 2026.
- [Novo Nordisk and Anthropic][anthropic] — 16 September 2026.
- [Security notice][incident] and [information letter][letter] — 11 June 2026.

[Explore all company analyses](../index.md)

[fy]: https://annualreport.novonordisk.com/2025/strategic-aspirations/financial-performance.html
[q3]: https://www.sec.gov/Archives/edgar/data/353278/000162828026069805/caq32026.htm
[ms]: https://www.microsoft.com/en/customers/story/26569-novo-nordisk-as-azure
[aws]: https://aws.amazon.com/solutions/case-studies/novo-nordisk-case-study/
[openai]: https://www.novonordisk.com/news-and-media/news-and-ir-materials/news-details.html?id=916532
[awsdeal]: https://www.novonordisk.com/news-and-media/news-and-ir-materials/news-details.html?id=916594
[anthropic]: https://www.novonordisk.com/content/nncorp/global/en/news-and-media/news-and-ir-materials/news-details.html?id=916768
[incident]: https://www.novonordisk.com/news-and-media/news-and-ir-materials/news-details.html?id=916571
[letter]: https://www.novonordisk.com/content/dam/nncorp/global/en/media/pdfs/updates/Patient%20Letter.pdf
