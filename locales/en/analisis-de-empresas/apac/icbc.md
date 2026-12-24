---
title: ICBC · What it means to do a year’s work for 55,000 people
seo_title: ICBC · What it means to do a year’s work for 55,000 people
description: ICBC measures the work of its AI applications in staff years. A branch enquiry illustrates how the time spent checking answers affects the result.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- It recorded RMB 801.395 billion in operating income in 2025.
- ICBC reported over 500 AI applications across more than 30 business areas.
- It estimates a workload equivalent to a year’s work for 55,000 people.
---

# ICBC · What it means to do a year’s work for 55,000 people

**Research cut-off · 22 December 2026**

A bank employee receives a company’s paperwork. She used to spend several minutes finding the applicable rule and several more checking for missing documents. Now an assistant finds the rule and flags two possible omissions. The employee confirms one, dismisses the other and calls the customer. How much work did AI do and how much time did the branch gain?

Industrial and Commercial Bank of China, ICBC, puts a figure on the first question. In its 2025 annual report it estimates that its digital employees handled a workload equivalent to that of 55,000 people for a year. The same page records the deployment of more than 500 AI applications across more than 30 business areas. [ICBC annual report, printed page 96](https://v.icbc.com.cn/userfiles/resources/icbcltd/download/2026/2025AnnualReport.pdf#page=98).

{{ include_html("snippets/analisis-de-empresas/apac/icbc/personas.html", anim_shell="on") }}

The branch example is fictional. Some of the work the assistant took on may reappear when someone checks its suggestions. Other time may go towards answering an enquiry the same day that previously would have carried over. Converting a workload equivalent into payroll savings would require additional data on hours, costs and staffing changes.

## How a bank of this size earns income

ICBC takes deposits, makes loans and provides services to individuals and companies. Its accounts distinguish what it earns from the difference between interest received and paid from the fees it charges for services and other income. That distinction matters when analysing a tool involved in reviewing applications. The work can improve even when interest rates move in the opposite direction.

In 2025 the group recorded operating income of RMB 801.395 billion, up from RMB 786.126 billion in 2024. Net interest income fell from RMB 637.405 billion to RMB 635.126 billion. Net fee and commission income rose from RMB 109.397 billion to RMB 111.171 billion. Other operating income, calculated as the balance, rose from RMB 39.324 billion to RMB 55.098 billion. [ICBC 2025 results, table 2.1](https://v.icbc.com.cn/userfiles/resources/icbcltd/download/2026/2026032724.pdf#page=2).

{{ include_html("snippets/analisis-de-empresas/apac/icbc/ingresos.html", anim_shell="on") }}

The total increase came to RMB 15.269 billion. Other income contributed RMB 15.774 billion of growth, more than the change in the total because the decline in interest income exceeded the increase in fees. Crediting automation with the entire rise in operating income would overlook that mix and would require identifying how each application changed a specific transaction.

Operating expenses went from RMB 242.155 billion to RMB 246.874 billion and impairment losses on assets from RMB 126.663 billion to RMB 134.860 billion. After both items, operating profit rose from RMB 417.308 billion to RMB 419.661 billion. In the first half of 2026 the bank reported operating income of RMB 446.163 billion and net profit of RMB 176.475 billion, up 9.1% and 4.5% year on year respectively. [Annual results](https://v.icbc.com.cn/userfiles/resources/icbcltd/download/2026/2026032724.pdf#page=2) and [first-half 2026 indicators](https://www.icbc-ltd.com/en/column/1438058343653851143.html).

## The equipment that answers by day and trains at night

The bank calls the technology system described in its report ICBC Zhiyong. One design choice involves sharing computing capacity between two jobs with different schedules. During the day the bank needs resources to answer enquiries. At night the same capacity can train models. ICBC says switching between the two modes takes minutes and that it has integrated more than ten widely used models. [ICBC on Zhiyong’s technical foundations](https://v.icbc.com.cn/userfiles/resources/icbcltd/download/2026/2025AnnualReport.pdf#page=98).

{{ include_html("snippets/analisis-de-empresas/apac/icbc/horas.html", anim_shell="on") }}

The attraction of sharing equipment depends on how predictable demand is. Imagine a month-end close keeps branches and remote services busy for two hours longer than usual. If training has to finish before the next day’s opening, the window shrinks. The question for the systems team is how many nights it can finish the planned work without delaying customer responses.

I would measure that capacity in usable compute hours. I would deduct time spent switching jobs, loading models and checking that the service is ready. I would also log how much work is cancelled when night-time enquiries rise. High average monthly utilisation can coexist with delays on the busiest days.

## Where the assistant finds the rule it cites

ICBC describes a common bank knowledge base, four primary training datasets and multiple specialist repositories from which applications retrieve information before responding. Published uses include help interpreting credit policies, checking quality in centralised operations and answering questions in remote banking. [ICBC on knowledge systems and applications](https://v.icbc.com.cn/userfiles/resources/icbcltd/download/2026/2025AnnualReport.pdf#page=98).

Back at the branch, imagine the bank has just withdrawn a form and one office still has an old copy. The assistant finds a reference to it in an earlier guide and recommends requesting it again. The first reviewer can correct the recommendation. The next will receive the same alert if the old version remains among the sources the system consults.

{{ include_html("snippets/analisis-de-empresas/apac/icbc/norma.html", anim_shell="on") }}

To measure the bank’s ability to correct that mistake I would time the full journey. The branch reports the incident. The team responsible confirms which version applies. Someone updates the source and checks that the affected applications retrieve the right document. Finally, another branch repeats the original question alongside a similar enquiry where the old form was still valid on the date of the application.

That second test matters. Removing every reference to the old document could fix a recent application while spoiling the review of an earlier one. With hundreds of applications sharing information, one improvement they could all use would be for every answer to identify the version it consulted and the dates it covers.

[ICBC already described a joint human and machine service model](https://www.icbc-ltd.com/icbc/en/newsupdates/icbc%20news/IntelligentServicesofICBCOutletsImproveAcrosstheBoard.htm) when discussing branch changes and transfer and remittance services. A historical comparison should start with what staff could do with the tools available at the time. Reconstructing a paper branch to calculate current savings would credit the latest assistant with several projects’ benefits.

For budget allocation I would time finding the rule with the previous search tool and confirming the new system’s proposed answer. If both take equally long on routine questions I would check shifts when the most experienced colleague is absent. Reducing reliance on that person might change a branch’s opening hours while barely moving the bank average.

## From gross time to available hours

**A 5Sigmas example.** Across a thousand applications a month, locating a rule and organising the documents takes six minutes per application. That adds up to a hundred hours. With the assistant, checking the suggestion takes two minutes per application. A hundred cases also need an additional ten-minute correction. Routine review costs about 33 hours and corrections another 17. The team gets back fifty of the original hundred hours.

{{ include_html("snippets/analisis-de-empresas/apac/icbc/ahorro.html", anim_shell="on") }}

If corrections affected three hundred applications, they would consume fifty hours and leave about seventeen available. At four hundred the saving would disappear. The calculation assumes the corrections are incremental and that the tool fully completes the initial task before review. A sample of cases before and after the change would help check those assumptions.

A branch can use fifty available hours to process more applications, reduce delays or spend more time on difficult cases. To distinguish between these explanations I would look at completed applications, customer waiting time and errors that require a transaction to be reopened. All three indicators can change while the branch payroll stays the same.

The 55,000 figure gives a sense of the volume of work ICBC attributes to its systems. To assess the next investment I would ask for a much smaller number. For each hour of document work the assistant takes on, how many minutes remain available after checking the response and resolving the problems it causes?

## What scattered hours can buy

The multiyear budget at [Mizuho](https://library.mizuhogroup.com/asset/7610ffdf-9f7c-4eef-b7a7-ee6d53478648/fg-investors-financial-information-annual_data2603_all.pdf#page=54) suggests reversing the question. I would start with the service the bank wants to offer and the cost of covering it without new tools before converting workload into people. A central pool of specialists can combine spare slots that isolated branches cannot.

## The hour available from a contractor

I would choose one task with invoices for temporary capacity. Both campaigns would use the same cutoff and case complexity. Cash benefit should appear in hours ordered from the contractor. In branches without external support I would study customer waiting separately.

{{ include_html("snippets/analisis-de-empresas/apac/icbc/contraste-economico.html", anim_shell="on") }}

At 1,250 hours the surplus is 62,500 yuan. If a contractual minimum limits cancellations to 800, the result falls to a 50,000 loss. I would review the project when that minimum comes up for negotiation.

## One case in three applications

One application can extract data, another draft the letter and a third check it. If each team claims the full former case time, the bank counts the same hour three times. Finance would keep a single case record and allocate savings after measuring the whole journey.

## The next branch to include

I would choose one branch with irregular demand and another with a permanent queue. Identical hours freed can reduce contractor bills at one and increase capacity at the other. Demanding identical cost cuts would risk discarding a valuable use in the busiest branch.
