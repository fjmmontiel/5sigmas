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

**Research cut-off · 22 December 2026**

On Monday morning the security team finds twenty alerts in its queue. Last week there were a hundred. Before celebrating the hours saved, I would ask the manager to show me the other eighty.

The numbers are illustrative. The question comes from [Grupo Cibest’s annual filing with the SEC, Item 16K](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm). The Colombian financial group says it has used AI to automate cybersecurity investigations, cut false alarms and speed up diagnosis. The company says its analysts now have more time to investigate threats in depth.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/cola.html", anim_shell="on") }}

## Whose alert is it?

Until May 2025 Bancolombia performed two roles. It served banking customers and acted as the parent of the group’s other businesses. Grupo Cibest took over the second role. In announcing the change, Bancolombia described a customer base of more than 33 million across the businesses. [Bancolombia’s announcement, 16 May 2025](https://prensa.bancolombia.com/noticias/resultados-corporativos/grupo-cibest-nueva-matriz-bancolombia).

Imagine a customer temporarily losing access to an account. The customer cares about how long it takes to regain access. The operations team might see several signals for that one episode. A group report might combine them with events at another institution that serves a different population and records alerts differently. Counting people, episodes and alerts produces three different answers even when every record is accurate.

I would start with one institution and one service. Mark the hours when reporting systems were available, then group the signals that belong to a single incident. If the count falls when records are consolidated, the team has removed duplicate work. Whether it has become better at recognising a new problem is a separate question.

## Two shifts in the accounts

The group recorded COP 31.488 trillion in interest and valuation income in 2025, down from COP 32.854 trillion in 2024. These figures cover loans, finance leases and investments. Interest expense fell faster, down 11.88% to COP 12.061 trillion. [Form 20-F, continuing operations](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm).

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/cuentas.html", anim_shell="on") }}

Net interest and valuation income rose 1.35% to COP 19.426 trillion. The margin, however, fell from 6.39% to 6.13%. The former measures money and the latter relates it to earning assets. Amounts in the [filing](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm) are rounded. The denominator we choose also changes how we read the analyst’s queue.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/margen.html", anim_shell="on") }}

## What the public record tells us about the system

[Item 16K of the 2025 filing](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm) places automation at several points in the process. Cibest describes assistants that guide internal users, checks on controls and work on how it rates the importance of assets. It credits AI with helping to reduce false alarms during investigations. It also mentions controls over how these tools are used.

Consider the distance between opening and closing an investigation. A tool could assemble the history of an alert for an analyst. Another could suggest that two alerts belong together. Closing the case would be a third decision. Each removes a different task and changes the cost of a mistake. Cibest places AI in the investigation. It does not specify which data each model consults, the rule for closing a case or who retains each permission. The filter below is a thought experiment.

There is another reason why the queue might change. In the [sections on models and cybersecurity in its September 2026 management report](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000337/cib-20260930xigcibest3q26.htm), the group describes changes in review frequency and how it brings exposure information together. It names Bancolombia, Bancoagrícola, Bam and Nequi. It also describes the introduction of model-specific monitoring thresholds. With wider coverage, a capable team might receive more alerts for several months. Comparing two Mondays alone would confound what the team can now observe with what it has learned to classify.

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

## Who can spot a mistake that vanishes from the queue?

According to the [governance discussion in the annual filing](https://www.sec.gov/Archives/edgar/data/2058897/000205889726000125/cib-20251231.htm), senior management receives monthly cybersecurity reports and the chief information security officer presents indicators to the audit committee twice a year. Those intervals tell us when the information reaches senior leaders. A more immediate question remains. Who can request another look at a category of alerts during the same shift?

In my proposed test, a second team would review cases without seeing the initial verdict. If it found a severe incident among discarded alerts, I would return that class of alert to human review while the team investigated the cause. If errors held steady and important incidents were resolved sooner, I would extend the trial to a second institution. A higher share of genuine incidents in the queue coupled with longer delays on serious cases would lead me to reject expansion.

To measure the real effect, I would review a random sample of discarded alerts each month along with every serious incident discovered through another channel. I would break time to detection down by severity. In which cases would the outcome have changed if the original alert had reached the team?

## The alert that occupies two teams

In Huawei’s account of [Bank of Communications](https://e.huawei.com/au/case-studies/solutions/storage/bank-of-communications), an operator queries storage information. At Cibest an investigation can involve several teams simultaneously. Two analysts avoiding duplicate reading frees time even if closure takes just as long. I would price staff hours and investigation duration separately.

I would retain a budget for independent review when calculating capacity released. Dropping difficult cases produces apparent savings where quality is least known. This model asks solely whether reduced repetition can pay for a second reading.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-cibest/contraste-economico.html", anim_shell="on") }}

At 410 hours 8.8 million pesos remain for training and monitoring. If a hundred were independent checks that must continue, the surplus falls to 800,000. Control staff would classify both kinds of work before allocating budget.

## Who can challenge closure

Risk management would retain closure reasons, later disagreements and resolution times. I would present results alongside reviewed sample size and outstanding cases. Reduced effort would justify expansion only where independent checks retain coverage.
