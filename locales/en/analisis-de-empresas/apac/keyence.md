---
title: Keyence · Who runs the report when its author is away?
seo_title: Keyence · Who runs the report when its author is away?
description: How Phillips Tube Group uses Keyence software to schedule work and which errors can slip through an automated close.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Keyence RK enabled the tube manufacturer to schedule monthly tasks.
- Keyence also offers AI to suggest an initial workflow.
- The customer account does not measure the time that feature saves.
---

# Keyence · Who runs the report when its author is away?

A job that runs on the first day of every month presents an unusual automation problem. There are just twelve opportunities a year to observe it under live conditions. The day the person who knows the job is away may also be the day the file format changes.

In [an interview published by Keyence](https://www.keyence.com/ss/products/software/rk/resources/case-studies/phillipstube.jsp), Phillips Tube Group’s Marty Beyer and Paden Baumer describe how their IT team scheduled recurring work at the US steel tube manufacturer with RK software. Some jobs fell on the first day and others during the first week. Moving the dates and steps into software reduced dependence on individual employees, according to the customer.

{{ include_html("snippets/analisis-de-empresas/apac/keyence/calendario.html", anim_shell="on") }}

The distinction between those deadlines matters. For a job with a week of slack, an alert when someone returns to the office may suffice. If the first shipment of the month depends on the report, I would ask who can reconstruct it before the truck leaves. That is where I would start evaluating RK.

## The vendor’s accounts and the buyer’s budget

For the [year ended 20 March 2026](https://www.keyence.co.jp/pdf/AnnualReport_2026_en.pdf), Keyence reported consolidated sales of 1,169,289 million yen and operating income of 595,759 million. A year earlier the corresponding figures were 1,059,145 million and 549,775 million. Dividing operating income by sales gives a decline in operating margin from 51.9% to 51.0% even as both figures grew.

{{ include_html("snippets/analisis-de-empresas/apac/keyence/escala.html", anim_shell="on") }}

Those accounts cover Keyence as a whole. They cannot tell us how much it spent on AI in RK or earned on this licence. For the customer, part of the value lies in how the product is purchased and maintained. Phillips highlights a floating licence that teams can share and a dedicated Keyence contact who helps develop automations and troubleshoot problems.

Sharing access raises a practical question. Before allocating costs by department I would ask when people use the software. If every team needs the same month-end window, what matters is how many jobs the contract allows to run at once. A user count hides that concentration.

## Two ways to sell the same morning

At [Tokai Kikai](https://www.keyence.com/ss/products/software/rk/resources/case-studies/tokaikikai.jsp), staff interviewed by Keyence say they automated 23 processes within a year. With one creator licence they tried to run jobs early in the day to free the seat for people building the next workflows. The scarce resource was the overlap between a finished input file and someone available to correct it.

[OSG describes a different arrangement](https://www.keyence.com/ss/products/software/rk/resources/case-studies/osg-corporation.jsp). It holds one creator and one runner licence, with departments scheduling jobs on dedicated computers. That offers a clue to how Keyence can expand within an account. A second licence becomes valuable when maintaining the automation catalogue and meeting operating deadlines start competing for the same seat.

Both accounts come through the vendor. To estimate how likely another buyer is to follow that path, I would ask how many customers renewed after their first year-end close, how many added capacity and how many returned to spreadsheets. The published cases leave the denominator out.

## Where AI enters the job

The [RK product description](https://www.keyence.com/ss/products/software/rk/platform/) distinguishes recording steps from generating a draft from a written instruction. Keyence also offers assistance with fragile steps and error diagnosis. Its [FAQ](https://www.keyence.com/ss/products/software/rk/faq/) describes robotic process automation as software carrying out rule-based tasks such as copying data from one application to another.

Scheduling a run, drafting the rules and checking the output are three different jobs. The Phillips account establishes the first and describes the support its team received. It does not identify which workflows were authored with natural language or how many hours that feature saved.

**A shipping example.** A technician asks for a count of tubes dispatched this month. Two warehouse rows show 40 tubes each. Different delivery notes might indicate two valid shipments. Overlapping exports might instead describe a single shipment twice. Removing rows with matching quantities fixes one case and breaks the other.

{{ include_html("snippets/analisis-de-empresas/apac/keyence/albaranes.html", anim_shell="on") }}

Identifiers have limits too. A delivery note can span several lines and a partial return may refer to the original number. I would check a combination of document, line and movement type with the warehouse lead. I would retain rejected records and the reasons for exclusion so a second person could reproduce the total.

## The file that arrives at five past eight

A workflow can finish without errors while reading yesterday’s data. I would have the source system publish a close identifier, row count and unit total once export finishes. The report would carry that identifier through to the outgoing email. If the same close arrives again, the recipient should be able to tell a resend from a correction.

The warehouse lead would sign off the unit total. IT would maintain a read-only account with a separate output folder. I would reserve changes to the distribution list for the report owner. An instruction intended to add a column would then never need permission to change who receives customer pricing.

## The cost of keeping a schedule running

Suppose a monthly report takes 90 minutes of manual work. With software, checking the result takes 15 minutes. Building the first version requires eight hours. Source sheets change twice that year, with two hours of repairs each time. These are 5Sigmas assumptions for a purchasing exercise. Phillips does not publish these timings.

{{ include_html("snippets/analisis-de-empresas/apac/keyence/horas.html", anim_shell="on") }}

Subtracting review time from manual preparation suggests a saving of fifteen hours a year. After development and repairs only three hours remain in year one. At an assumed cost of 40 euros per hour that releases 120 euros of capacity before licence fees. Cash flow improves only if that time avoids a payment or makes room for additional billable work.

To value the AI assistant I would give comparable workflows to two similarly experienced technicians. One would start with a recording and the other with a generated draft. They would switch methods for the next task. I would measure time to pass the same checks for duplicates, returns and missing data, including time spent correcting the draft.

{{ include_html("snippets/analisis-de-empresas/apac/keyence/reparaciones.html", anim_shell="on") }}

If the assistant saves four hours at creation and requires two extra two-hour repairs, the entire advantage disappears. The change log needs to extend beyond launch. Keep the version used at each close and any manual corrections that followed.

## The value of freeing the seat

{{ include_html("snippets/analisis-de-empresas/apac/keyence/contraste-economico.html", anim_shell="on") }}

In this example, buying capacity to cover a fifteen-minute delay would be a poor choice if purchasing can move earlier. That option disappears when the supplier delivers its statement at eight. I would compare actual arrival times over twelve closes with the contracted schedule. A 7:30 average can hide two deliveries after eight, both at quarter-end.

If each delay requires a $300 rush shipment and separating runs prevents two a year, the spending ceiling for that problem is $600 a year. The second computer and its administration come out of that ceiling. These are assumptions, and the calculation changes if one delay stems from a file nobody has received yet.

## A rehearsal before allowing the workflow to send

I would replay the last twelve closes using copies of the data as they stood on each date. I would introduce an empty file, a renamed column and an interruption just after delivery. That last fault tests whether the software knows the message has already gone out when the job resumes.

I would keep a second person responsible for release until they could explain discrepancies between the warehouse and report totals without calling the author. If only the original technician can recover a failed close, the dependency Phillips worried about has moved into software maintenance.

## The handover test

Before renewal I would ask someone outside development to recover a failed close using the available instructions. I would time the interval from the first alert to the warehouse receiving a single valid version, including any call to the author. If the only person who can restart the process is still the one on holiday, automating the schedule has barely changed the risk that prompted the purchase.
