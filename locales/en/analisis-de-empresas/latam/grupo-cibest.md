---
title: Grupo Cibest · The alert nobody saw
seo_title: Grupo Cibest · The alert nobody saw
description: Grupo Cibest uses AI to investigate cybersecurity alerts. How can we measure the real incidents that could go missing as the queue shrinks?
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Grupo Cibest uses AI in cybersecurity investigations.
- Its 2025 report describes fewer false alarms.
- Who checks a sample of the cases left out?
---

# Grupo Cibest · The alert nobody saw

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/laboratorio.html", anim_shell="on") }}

**Research cut-off · 22 December 2026**

On Monday morning the security team finds twenty alerts in its queue. Last week there were a hundred. Before celebrating the hours saved, I would ask the manager to show me the other eighty.

The numbers are illustrative. The question comes from [Grupo Cibest’s annual filing with the SEC, Item 16K](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm). The Colombian financial group says it has used AI to automate cybersecurity investigations, cut false alarms and speed up diagnosis. The company says its analysts now have more time to investigate threats in depth.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/cola.html", anim_shell="on") }}

## Whose alert is it?

Until May 2025 Bancolombia performed two roles. It served banking customers and acted as the parent of the group’s other businesses. Grupo Cibest took over the second role. In announcing the change, Bancolombia described a customer base of more than 33 million across the businesses. [Bancolombia’s announcement, 16 May 2025](https://prensa.bancolombia.com/noticias/resultados-corporativos/grupo-cibest-nueva-matriz-bancolombia).

Imagine a customer temporarily losing access to an account. The customer cares about how long it takes to regain access. The operations team might see several signals for that one episode. A group report might combine them with events at another institution that serves a different population and records alerts differently. Counting people, episodes and alerts produces three different answers even when every record is accurate.

I would start with one institution and one service. Mark the hours when reporting systems were available, then group the signals that belong to a single incident. If the count falls when records are consolidated, the team has removed duplicate work. Whether it has become better at recognising a new problem is a separate question.

### The comparison starts before the reorganisation

[Bancolombia’s 2024 20-F](https://www.sec.gov/Archives/edgar/data/1071371/000107137125000053/cib-20241231.htm) records four meetings of its technology and cybersecurity committee that year. The committee required at least three board members, including one cybersecurity expert. Service availability and investment performance were among the matters it tracked. That gives us a starting point for assessing what the new parent adds.

The service chosen for the trial could be customer access to the app. I would reconstruct a series of unavailable minutes, people affected and help requests per interruption. Alongside it I would retain the alerts received by the security team. A change in the recording system would be visible in the second series and could leave the first untouched.

When a subsidiary joins, I would separate its first weeks of observation from the bank’s history. Group alert volume might rise because another business is now recorded. I would combine results for the committee only after checking that both entities count an interruption crossing midnight the same way.

## Two shifts in the accounts

The group recorded COP 31.488 trillion in interest and valuation income in 2025, down from COP 32.854 trillion in 2024. These figures cover loans, finance leases and investments. Interest expense fell faster, down 11.88% to COP 12.061 trillion. [Form 20-F, continuing operations](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm).

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/cuentas.html", anim_shell="on") }}

Net interest and valuation income rose 1.35% to COP 19.426 trillion. The margin, however, fell from 6.39% to 6.13%. The former measures money and the latter relates it to earning assets. Amounts in the [filing](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm) are rounded. The denominator we choose also changes how we read the analyst’s queue.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/margen.html", anim_shell="on") }}

### What the group bought with Avista

[Notes 8 and 8.1 to the September 2026 financial statements](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000337/condensedconsolidatedinter.htm) illustrate the issue with real money. On 3 August the acquisition of Avista, a specialist in loans repaid through payroll or pension deductions, closed. Consideration amounted to 175,000 million Colombian pesos. The buyer paid 140,000 million at closing and retained 35,000 million for a scheduled twenty-four months as security.

The valuation recognised 40,031 million in software, 56,971 million in brand and 34,986 million in backlog. Those items add up to 131,988 million. They are values assigned to assets acquired within the transaction. Adding them to the purchase price would inflate expenditure, and treating the software as an AI budget would attribute a purpose the note does not specify.

Between December 2025 and September 2026 group net intangibles excluding goodwill rose from 589,855 million to 769,631 million. The 179,776 million increase includes changes in the consolidation perimeter. Even after subtracting the three Avista items, movements of different kinds would remain. Isolating investment in the assistant would require invoices, development hours and licences allocated to the service.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/capital-publicado.html", anim_shell="on") }}

For management the purchase raises a practical question. Is extending the existing investigation service to the new entity cheaper than keeping two specialist teams? I would request a budget for parallel operation during the transition and a timetable showing when each overlapping contract could be retired without losing local review capacity.

## What the public record tells us about the system

[Item 16K of the 2025 filing](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm) places automation at several points in the process. Cibest describes assistants that guide internal users, checks on controls and work on how it rates the importance of assets. It credits AI with helping to reduce false alarms during investigations. It also mentions controls over how these tools are used.

Consider the distance between opening and closing an investigation. A tool could assemble the history of an alert for an analyst. Another could suggest that two alerts belong together. Closing the case would be a third decision. Each removes a different task and changes the cost of a mistake. Cibest places AI in the investigation. It does not specify which data each model consults, the rule for closing a case or who retains each permission. The filter below is a thought experiment.

There is another reason why the queue might change. In the [sections on models and cybersecurity in its September 2026 management report](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000337/cib-20260930xigcibest3q26.htm), the group describes changes in review frequency and how it brings exposure information together. It names Bancolombia, Bancoagrícola, Bam and Nequi. It also describes the introduction of model-specific monitoring thresholds. With wider coverage, a capable team might receive more alerts for several months. Comparing two Mondays alone would confound what the team can now observe with what it has learned to classify.

I would use the distinction between current and target states in [NIST’s guide to organisational profiles](https://csrc.nist.gov/pubs/sp/1301/final). For each entity I would record who receives an incident, which service they can declare restored and what evidence they need. The first comparison across subsidiaries would list decisions currently requiring different confirmations and the cost of keeping them separate.

An assistant that only organises background information lends itself to a relatively clean economic test. I would give two teams completed files and measure how long they take to reconstruct the timeline and which relevant facts they omit. If they save time without losing information, the bank can use that feature even if a person remains responsible for every closure.

## Testing the same hundred alerts

Suppose an independent review confirms ten incidents among the original hundred alerts. We run those same hundred through a test filter. The twenty it keeps include nine incidents and eleven false alarms. The share of genuine incidents among alerts reaching the analyst rises from 10% to 45%.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/precision.html", anim_shell="on") }}

The tenth incident was missed. If it affected a critical service, its cost could outweigh the time saved by discarding 79 false alarms. In its [cybersecurity section](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm), Cibest describes the improvement in qualitative terms. The rates in this exercise are ours, and that section also leaves open which alerts a machine may close on its own.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/perdida.html", anim_shell="on") }}

[NIST’s 2025 incident response guidance](https://csrc.nist.gov/pubs/sp/800/61/r3/final) integrates response into organisational risk management. To bring that perspective into Cibest’s accounts I would separate the cost of classifying a notification from restoring service and assisting customers. One incident can generate many alerts. Each record might need review, but a branch’s downtime is counted once.

At quarter end I would ask for two sign-offs. Operations would confirm when activity resumed and the alert review team would identify what changed the investigation. Where only the written report arrived earlier I would count analyst hours. I would exclude any reduction in disruption that service owners could not confirm.

## Putting a value on an hour recovered

In the example, the filter retains 90% of the incidents and misses one in ten. In a sample this small, one decision moves that figure by ten percentage points. The next batch could reverse the conclusion. I would set aside several weeks in advance to test it, including busy periods.

Take a second 5Sigmas example. A first review takes six minutes. The original queue requires 600 minutes. The team now checks the twenty visible alerts and samples twenty discarded ones, for a total of 240 minutes. Allow another 90 to maintain the process and settle disagreements. That releases 270 minutes, or four and a half hours, for other investigations. Payroll could stay exactly the same.

At an assumed fully loaded cost of COP 80,000 per hour, the time would be worth at most COP 360,000 per batch at that rate. Deduct incremental software costs, integration work spread across the batches that use it and the consequences of discovering an incident late. A single delay costing COP 3.6 million would consume the gross value of ten batches. These figures illustrate a decision threshold. They are not estimates of Cibest’s budget.

### The cost of finding the one mistake

Return to the eighty dismissed alerts in the trial. We know one contains an incident because the independent team reviewed all one hundred alerts at the outset. That information will be missing in daily use. If we review twenty randomly selected dismissals, the chance of including the incident is one in four.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/decision.html", anim_shell="on") }}

The last option in the graphic changes the economics. Reviewing 76 dismissals and the twenty visible alerts takes 576 minutes at six minutes per case. Keeping the ninety minutes of upkeep brings the process to 666 minutes, 66 more than the original full review. At the illustrative rate that consumes an additional 88,000 pesos of capacity.

The chart’s 95% assumes exactly one incident among eighty files and equal chances of selection. With several incidents, finding any one is easier than finding all of them. If reviews concentrate on one subsidiary, the probabilities in the graphic cease to describe what happens elsewhere.

That leaves another route to saving time. With 96 files reviewed and ninety minutes of upkeep, the average review must take less than 318.75 seconds to improve on the initial ten hours. I would ask the team testing automated summaries to measure that duration and the quality of the timeline handed to the next shift.

## Who can spot a mistake that vanishes from the queue?

According to the [governance discussion in the annual filing](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm), senior management receives monthly cybersecurity reports and the chief information security officer presents indicators to the audit committee twice a year. Those intervals tell us when the information reaches senior leaders. A more immediate question remains. Who can request another look at a category of alerts during the same shift?

In my proposed test, a second team would review cases without seeing the initial verdict. If it found a severe incident among discarded alerts, I would return that class of alert to human review while the team investigated the cause. If errors held steady and important incidents were resolved sooner, I would extend the trial to a second institution. A higher share of genuine incidents in the queue coupled with longer delays on serious cases would lead me to reject expansion.

To measure the real effect, I would review a random sample of discarded alerts each month along with every serious incident discovered through another channel. I would break time to detection down by severity. In which cases would the outcome have changed if the original alert had reached the team?

A regional reference is [Itaú Unibanco, item 16K of the 2025 report](https://www.sec.gov/Archives/edgar/data/1132597/000113259726000132/itub-20251231.htm). Its annual cybersecurity report goes to the risk committee, audit committee and board. I would compare what each body receives when incident counting changes. Meeting frequency alone says little about how quickly a branch regains service.

[NIST’s AI governance playbook](https://airc.nist.gov/airmf-resources/playbook/govern/) describes separating developers from evaluators as a way to limit internal biases. I would apply that idea to the budget. The team reviewing decisions would keep its own allocation of hours even after the product owner declares the trial finished. Depending on leftover project time could allow a cost reduction to sweep away the check.

## The alert that occupies two teams

In Huawei’s account of [Bank of Communications](https://e.huawei.com/au/case-studies/solutions/storage/bank-of-communications), an operator queries storage information. At Cibest an investigation can involve several teams simultaneously. Two analysts avoiding duplicate reading frees time even if closure takes just as long. I would price staff hours and investigation duration separately.

I would retain a budget for independent review when calculating capacity released. Dropping difficult cases produces apparent savings where quality is least known. This model asks solely whether reduced repetition can pay for a second reading.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/contraste-economico.html", anim_shell="on") }}

At 410 hours 8.8 million pesos remain for training and monitoring. If a hundred were independent checks that must continue, the surplus falls to 800,000. Control staff would classify both kinds of work before allocating budget.

To avoid double counting I would prepare a statement per episode. If two analysts from different subsidiaries each spend half an hour checking the same interruption, that is one hour of labour and perhaps only half an hour of downtime. Labour costs can be added. Time without service for an individual customer runs from that person’s loss of access until restoration.

### What happens during a payroll run

Monthly averages also conceal when an hour is regained. In payroll lending an incident during the processing of a payment file can leave several people waiting for an instalment to be applied. The same delay late on Sunday might end before the next batch arrives. This is a hypothetical scenario for Avista.

I would distinguish three clocks. The first measures time until someone identifies the affected service. The second stops when operations resume. The third keeps running while queued payments are applied and outstanding accounts corrected. If a summary saves fifteen minutes on the first stage and the batch has to wait until the afternoon, the customer may receive the same result at the same time.

Suppose those fifteen minutes allow a team to make the noon run on one shift but are lost to a later check on another. I would record the cut-off alongside each episode and compare how many make the next window. That difference helps management choose between buying extra analytical capacity and extending the hours in which operations can clear a backlog.

## Who can challenge closure

Risk management would retain closure reasons, later disagreements and resolution times. I would present results alongside reviewed sample size and outstanding cases. Reduced effort would justify expansion only where independent checks retain coverage.

In an initial expansion I would fund case preparation where it reduces review time while maintaining quality. I would keep alert grouping under observation if it obscures important differences between entities. If saving time requires reviewing fewer files than risk staff deem necessary, I would send the calculation back to the committee with the explicit cost of maintaining coverage.
