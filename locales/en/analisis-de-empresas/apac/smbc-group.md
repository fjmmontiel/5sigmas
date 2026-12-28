---
title: SMBC · The footnote that can change a bank’s answer
seo_title: SMBC · The footnote that can change a bank’s answer
description: SMBC shows the original page beside its AI answers. What can branch staff verify when searching 1.3 million internal files?
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Japanese bank SMBC shows the original page alongside the answer.
- The team designed a system with 2,000 virtual machines running in parallel.
- The team found hallucinations in roughly 10% of its test cases.
---

# SMBC · The footnote that can change a bank’s answer

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/laboratorio.html", anim_shell="on") }}

**Research cut-off · 22 December 2026**

A table says ten days. A line at the bottom excludes requests received after a certain time. An AI assistant returns the deadline and omits the exception. The branch employee has two ways to check. Open a link to a two-hundred-page manual or look at an image of the table beside the answer.

The deadline is fictional. The second way of checking it is a design choice at Sumitomo Mitsui Banking Corporation. In [March 2026](https://www.smfg.co.jp/english/dx_link/article/0226.html) Yuki Seto explained that some users overlooked reference links. The team chose to show images of the original pages inside SMBC-GAI.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/nota.html", anim_shell="on") }}

## The business behind the query

Sumitomo Mitsui Financial Group combines banking with other financial services. Its [ten-year summary](https://www.smfg.co.jp/english/investor/library/annual/fy2025e_f01_pdf/fy2025e_f01_00.pdf#page=93) puts consolidated gross profit at ¥4.84 trillion for the year ended March 2026, up from ¥4.13 trillion. Within that measure, net interest income rose from ¥2.34 trillion to ¥2.72 trillion.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/margen.html", anim_shell="on") }}

The group’s [financial review](https://www.smfg.co.jp/english/investor/library/annual/fy2025e_f01_pdf/fy2025e_f01_00.pdf#page=95) discusses the effects of balances and rising interest rates. To assess the assistant I would start with a figure directly tied to branch work. How many questions can a branch resolve without sending a query to head office?

### The AI budget within the technology upgrade

Sumitomo Mitsui Financial Group’s [medium-term plan](https://www.smfg.co.jp/english/company/strategy/) envisages one trillion yen in information technology investment over three years. Infrastructure renewal and cloud migration share the programme with building teams to design and develop systems. Some of that work benefits any operation using the infrastructure, even when nobody consults a manual.

In the [technology transformation chapter](https://www.smfg.co.jp/english/investor/library/annual/fy2025e_f01_pdf/fy2025e_f01_00.pdf#page=54), the group gives a figure closer to the question. It plans to invest 100 billion yen in AI over the plan and says about seventy projects had been approved by fiscal 2025. Initiatives include support for business customers’ financial analysis and transaction banking applications. Circular search competes with projects that may generate business directly.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/capital-publicado.html", anim_shell="on") }}

The AI plan is one tenth the size of the technology plan. Adding or allocating the two budgets would require identifying shared items. Dividing the AI plan among seventy projects would also be premature. The count includes earlier approvals and the budget covers work still to be done. A common platform may serve several projects at once.

The [group 20-F](https://www.sec.gov/Archives/edgar/data/1022837/000119312526283871/d118844d20f.htm) records software additions in the year ended March 2026. Internal development accounted for 242,226 million yen and purchased software another 86,490 million. The prior year recorded 176,356 million and 77,450 million respectively. Together the lines rose from 253,806 million to 328,716 million. Of the 74,910 million increase, 65,870 million came from internal development.

The group generally amortises this software over five to ten years. Additions include assets for many functions and leave the search service’s share unidentified. To price an enquiry I would ask separately for initial preparation, recurring manual updates and the time staff spend checking the answer against the original.

## What launched in October 2025

[SMBC’s October 6 release](https://www2.smbc.co.jp/news/pdf/j20251006_01.pdf#page=1) dates the original SMBC-GAI launch to July 2023. The later change adds retrieval across roughly 1.3 million files including manuals, circulars and internal rules. The initial audience announced was bank staff. Expansion to other group companies was under consideration. I would measure adoption against staff with access during each period.

That timeline separates two investments. One funds general drafting. The other organises documents and retrieves passages before answering. To attribute gains to retrieval I would hold drafting constant and vary only how pages are found. A third group would get ranked pages without a summary to measure what better search already delivers.

I would ask for two service commitments. One runs from issuing a circular until it becomes searchable. The other starts at withdrawal and ends when the document ceases to appear as current. A system can meet the first while still presenting an old version beside its replacement.

The [2024 report](https://www.smfg.co.jp/english/gr2024/pdf/2408_ird_e00.pdf#page=70) already described a dedicated environment for SMBC-GAI and placed responsibility for judging answer accuracy on staff. Putting the source on screen changes the cost of meeting that responsibility. Employees can open the right document without leaving the case, provided the relevant part is readable and the right version available.

I would measure the improvement when a new instruction goes out. On day one I would log questions reaching branches and the time the procedure owner takes to answer them. I would repeat the measurement a week and a month later. If most questions arrive in the first few hours, cutting publication time may be worth more than speeding up retrieval of older documents.

## An answer needs a valid source

SMBC-GAI added RAG search across about 1.3 million internal files the bank considered accessible to all employees. [SMFG’s technical interview](https://www.smfg.co.jp/english/dx_link/article/0226.html) explains that preparing documents and permissions was central to the work. The common corpus is not open access to department-restricted information.

<figure>
  <img src="/assets/images/smbc-group/contexto.jpg" width="1280" height="827" loading="lazy" decoding="async" alt="A repository aisle with numbered boxes at the UK National Archives">
  <figcaption>The National Archives at Kew. A reference lets a reader trace a file back to its box. To check a deadline at SMBC, a bank employee needs the digital equivalent of that route down to the page, the version and the footnote that sets out the exception.<br><small><a href="https://commons.wikimedia.org/wiki/File:Documents_stacks_in_a_repository_at_The_National_Archives.jpg">The National Archives (Reino Unido)</a> · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a></small></figcaption>
</figure>

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/umbral-operativo.html", anim_shell="on") }}

A question about a rule requires finding the current version and citing the passage that governs the case. The system retrieves relevant documents and drafts a summary, but the employee must verify the source and their access scope. An answer without a citation or based on a superseded circular cannot support a transaction decision.

The example simulates one hundred enquiries and compares retrieved sources with those the employee validates as relevant and current. In the first option, 90 references are checked and 10 remain pending. In the second, 70 are validated and the enquiry needs further search. In the third, 40 are validated: the issue should not be closed with an automatic answer. These are not SMBC-GAI results.

Useful accuracy requires an answer backed by the correct version, correct permissions and a citation leading to the exact text. Also measure no-result queries, obsolete documents, denied access, corrections and repeat searches. The file-count measures index coverage, not the share of correct answers.

An economic test would record minutes before and after per resolved search, repeat enquiries and validation time. SMFG’s cited questionnaire, which estimated about eight hours a month of potential improvement in head-office departments, gives no sample size or method. That result should not be transferred to all staff or use cases.

At 90 valid references per hundred enquiries, self-service can continue with sample audits. At 70, investigate index or rule-update failures. At 40, stop automatic closure and require specialist-assisted search. A missing citation or insufficient permission triggers handoff regardless of model score.

The interview confirms the reported corpus and controls, not global accuracy or verified savings. Value requires less time to a correct answer without more unauthorised access, rule errors or later clarification. Measuring validated sources per enquiry, rather than files loaded, better connects preparation investment to a safe banking decision.

## Preparing the archive before anyone asks

According to the [engineering team interview](https://www.smfg.co.jp/english/dx_link/article/0226.html), the bank limited the common collection to documents available to all employees. Even with that restriction it gathered some 1.3 million files including regulations, manuals and internal notices. Departmental material had separate access controls.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/archivo.html", anim_shell="on") }}

The team converted presentations, text documents and other formats to PDFs and images. It designed the processing job to run on 2,000 virtual machines in parallel and finish within 48 hours. That window covers preparation of the collection. When querying the system an employee needs an answer based on just a few relevant passages.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/ritmo.html", anim_shell="on") }}

Project history provides a more demanding comparison. In April 2023 [the group announced a trial of SMBC-GPT](https://www.smbc.co.jp/news/pdf/j20230411_01.pdf#page=1) in a dedicated Microsoft Azure environment. Later retrieval of internal information raises a further economic question. What is it worth to display the reference alongside the answer when the employee already has drafting help?

I would run a trial with training manuals and two groups of employees. Both would get the same draft. One would look up the page in an index and the other open the suggested reference directly. One answer would cite the correct document while missing an exception. If the second group works faster but detects fewer exceptions, I would change the preview to show the entire note before extending it.

### The same exception in a branch and on a call

[Mizuho presents Wiz Search](https://www.mizuhogroup.com/digital/aix-generative-ai) as a tool for answering questions about bank operations. In Singapore, [DBS described its customer service assistant](https://www.dbs.com/NewsPrinter.page?locale=en&newsId=lyq3tqw8) as a system that transcribes questions during a call and searches the knowledge base. In the first task someone can pause reading and rephrase a question. In the second someone is waiting at the other end of the line.

I would test the ten-day manual in both settings. In the branch the employee can zoom in and read the footnote. On a call they must keep listening while looking for an exception. The caller may have given the submission time at the beginning and corrected it at the end. To compare tools I would time that correction to coincide with the first answer appearing.

The quality signal would be when the employee reopens the source. If they keep the earlier deadline after hearing the correction, a good initial image has done little. If they realise the exception may apply and check the document without asking for everything again, the branch has preserved speed and the meaning of the conversation.

## What the 10% meant

In the [tests described in March](https://www.smfg.co.jp/english/dx_link/article/0226.html) the team found hallucinations in roughly 10% of cases and saw the rate rise with complexity. That figure belongs to those internal tests at the time. Extrapolating it to more than a million files would be misleading because a query can draw on several pages and one document can inform many answers.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/ensayo.html", anim_shell="on") }}

To test Seto’s design choice I would divide questions with known exceptions between two groups. One would see the link to the manual and the other the page next to the text. I would measure time to a correct answer and the number of missed exceptions. The image earns its screen space if it helps people notice the very line that changes the outcome.

To interpret the trial I would distinguish retrieval from interpretation errors. In a first group the system finds the right page and the employee misses the footnote. In a second it retrieves only the table body. In a third it shows a full page from another document version. All three can produce the same incorrect answer of ten days.

The investment request depends on that breakdown. If conversion loses the footnote I would review the most consulted source files. If the image is correct and nobody reads it I would try a view bringing the exception beside its row. If a date is missing I would ask the circular owner to identify the applicable period before distribution.

### Why a branch can look worse as it learns to use search

Early users often try questions they already know how to answer. If the page appears promptly and agrees with what a manager remembers, that person may then try cases with exceptions. Aggregate accuracy can fall at that point even if performance improves on both simple and difficult questions. The March figure makes difficulty worth retaining in every comparison.

Suppose the first hundred questions contain eighty simple cases and twenty difficult ones. At 95% accuracy on the former and 60% on the latter, 88 answers are correct. Next month forty are simple and sixty difficult. At 100% and 70% respectively the total falls to 82. Both categories improve as the type of case reaching the system changes.

I would retain the first mix as a reference for judging technical improvement. At the new rates the eighty simple questions and twenty difficult ones would have produced 94 correct answers. For support staffing I would instead use the eighteen wrong answers in the second month. Those are the ones someone needs to identify and correct before the customer acts.

A branch that used to call head office about every exception may already be solving many itself. I would check using head office enquiries and files reopened the next day. More difficult questions are good news when they lead to more problems resolved with adequate evidence.

## The clause in force on signing day

Monitoring environmental obligations at [AXIA Energia](https://axia.com.br/w/axia-energia-investe-r-1-8-milh%C3%A3o-em-ia-generativa-para-gerenciar-mais-de-4-mil-condicionantes-ambientais-1) illustrates why lookup date can be insufficient. A branch explaining an old charge needs the terms at that time. A search tool always preferring the latest version could display an authentic page, quote it accurately and still answer incorrectly.

In this example the bank announces in advance that the standard period will fall from ten days to seven. The branch already has the circular when the customer signs in late May. The change takes effect for new contracts a few days later. I would test the same search tool on three contracts on a date when all documents are available.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/decision.html", anim_shell="on") }}

The 27 May contract is the most informative. A search using publication as the effective date will give it seven days. A check of only the latest manual will make the same mistake. To resolve it the employee must locate the clause identifying which contracts the change covers, even if it is in the notice accompanying the manual.

## The value of dating every document

I would compare two improvements on one archive. The first increases capacity to read pages simultaneously. The second keeps effective dates and applicable products for each version. I would measure enquiries avoiding archive investigation after each change.

{{ include_html("snippets/analisis-de-empresas/apac/smbc-group/contraste-economico.html", anim_shell="on") }}

One thousand avoided investigations leave 700,000 yen. If dating new circulars takes 250 hours at 3,000 yen, administration exceeds the surplus by 50,000. I would ask the team issuing each circular to supply these fields once at source.

The branch network needs to avoid eight hundred investigations a month to pay for planned maintenance. Including 750,000 yen in review work raises the threshold to 1,015 whole cases. Reaching a thousand leaves the team close to break-even. At that margin it matters how long each circular’s author takes to record a date they already know.

If central effort falls from 250 to 150 hours, the thousand investigations leave 250,000 yen of headroom. Suppose instead the authors collectively spend another eighty hours filling out fields. At equal hourly cost the actual saving falls to twenty hours and the margin to 10,000 yen. Moving work requires measuring it where it ends up.

I would test two families of circulars. For periodic fee changes the date may already come from an approved calendar. For contractual exceptions a specialist may need to examine several conditions. Sharing a publication screen makes sense, but budgeting equal time per document in both groups can leave the latter short of review capacity.

## The footnote on the next page

I would prepare questions on exceptions beginning at the bottom of one page and ending on the next. The product owner would mark the minimum pages needed to justify a decision. A complete answer would let another employee reconstruct the exception from the supplied pages.

I would add a double-sided printout and a presentation converted to portrait layout. In the first the employee must remember an exception on the reverse. In the second, scaling down may render small print illegible even though it remains in the document. I would ask each participant to point to the exact sentence supporting their answer.

The publication owner would receive a list of documents causing problems in more than one branch. If the same exception is often missed even in the original, rewriting the table could have the widest impact. The benefit would extend to people consulting the PDF directly or receiving a printed training copy.

For traceability I would retain the edition identifier and pages shown to the employee. If a branch corrects an explanation given to a customer, staff must distinguish a subsequent rule change from an earlier misreading. Both may require getting back in touch. Only the latter establishes a defect in the original answer.

## A retrieved answer still needs its effective date

An internal policy can change between the date of a request and the date someone reviews it. A generative search tool may find the right section yet miss its effective date, a footnote, or an applicable exception. SMBC says its internal RAG connected about 1.3 million files of regulations, notices, and manuals to SMBC-GAI. In a staff survey after the trial, teams estimated an efficiency gain of around eight hours per month. That reported result measures perceived efficiency, not policy accuracy or customer decisions. [cross-search across 1.3 million documents](https://www.smfg.co.jp/english/dx_link/article/0117.html)

In August 2025, the group announced AI-CEO, an internal assistant that retrieves the chief executive’s statements and context to support employees. The example makes one limit clear: a response can represent a source without becoming a current instruction. The bank needs to show the date and source, and the user must confirm that the retrieved rule applies to the product and jurisdiction in the case. [AI-CEO and the data used to build it](https://www.smbc.co.jp/news/pdf/j20250805_01.pdf#page=1)

SMFG also appointed a transformation adviser with global experience and announced an AI solutions venture in Singapore. The release places the initiative within a dedicated generative-AI investment budget. It does not show that every project has launched or produces equal value. For a tool that searches policies, the cost includes curating the corpus, removing expired versions, and retesting whether citations and answers remain aligned after each update. [AI adviser and solutions venture announced in July 2025](https://www.smbc.co.jp/news_e/pdf/e20250708_01.pdf#page=1)

The scale problem is organizational as well as technical. In a later article, SMBC says early use focused on individual tasks such as translation and email. Leaders then asked how to connect services and data isolated by business unit. A pilot can avoid a misleading productivity score by measuring search time, the share of citations that reach the current paragraph, and how many clarifications staff still request. [from personal use to connecting data and services](https://www.smfg.co.jp/english/dx_link/article/0250.html)

A customer-facing interface needs a different boundary. In 2026, SMBC announced a generative-AI operator for general Olive questions, available around the clock, while procedures requiring identity checks remained with human agents. That separation shows how to keep an authorization boundary while expanding self-service. [scope and exclusions of the Olive AI operator](https://www.smbc.co.jp/news/pdf/j20260218_01.pdf#page=1)

The group also describes three routes for transformation: changing internal work, creating solutions with clients, and working with startups. The design does not remove fragmented systems or guarantee legal authority for an answer. Each recommendation should point to its source document, state the effective date, and let staff escalate a contradiction. [SMBC’s three routes for AI transformation](https://www.smfg.co.jp/english/dx_link/article/7000.html)

The least expensive control is to retain the document and exact passage that support an answer. If a new version changes a clause, the workflow should invalidate the old summary before an employee uses it to close a request. [the AI-CEO development interview on internal review](https://www.smfg.co.jp/english/dx_link/article/0228.html)

## The cost of seeking clarification

When a date is missing I would test one brief question before opening the archive. I would count correct answers rescued and enquiries abandoned. For the latter I would check whether customers returned by phone and had to start again.

Suppose requesting the date adds fifteen seconds to two hundred ambiguous enquiries. That takes fifty minutes of staff time. If it prevents ten six-minute internal calls the gain is ten minutes. If five other employees leave the screen and need four minutes to locate the circular themselves, the result becomes a ten-minute loss.

Recovering time is only one reason to retain the question. Where the date determines the deadline communicated to a customer, I would obtain it before closing the enquiry even if the conversation takes longer. I would compare the cost of checking with that of correcting a notice sent with a wrong deadline and reviewing the cases that received it.

At the end of the trial I would have another branch reconstruct the answer for the 27 May contract. If it can explain why ten days applied when the seven-day circular was already on the desk, the search service has preserved the part of the history the customer needed.
