---
title: Inbursa · Who starts the clock on a new account?
seo_title: Inbursa · Who starts the clock on a new account?
description: Apoint reports a 96% cut in Inbursa opening times. What the supplier measured and how long customers need before they can use their account.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Provider Apoint describes a system that reads IDs and utility bills.
- Apoint reports a 96% reduction in account opening time.
- Does this include the wait until the customer can use the account?
---

# Inbursa · Who starts the clock on a new account?

{{ include_html("snippets/analisis-de-empresas/latam/inbursa/laboratorio.html", anim_shell="on") }}

For someone visiting a branch, opening an account may end when they can actually use it. For the person processing documents the job might end when the last field is checked. Hours can pass between those moments. The most striking figure about automation at Inbursa therefore needs two timestamps.

[Apoint México](https://apointmexico.mx/blog-inbursa/), a supplier to Inbursa, reports a 96% reduction in product opening and approval times. It describes a project that began in 2005 with character recognition and data integration. It dates the introduction of AI models for biometric validation and document fraud detection to 2015–2020. Attributing the entire reduction to that later stage would erase a decade of earlier work.

{{ include_html("snippets/analisis-de-empresas/latam/inbursa/reloj.html", anim_shell="on") }}

My hypothesis is that a branch gains most when the employee can correct an issue while the applicant is still there. Discover it at day end and someone has to reach the applicant, check they understood the request and retrieve the file. A modest reduction in return visits could justify more investment than another improvement in reading speed.

## Three generations of the process

I would separate three historical groups. First come applications where staff typed in the fields, then those where optical recognition already populated the form, and finally those with some of Apoint’s subsequent checks. The second group is the relevant benchmark for estimating what the later checks added. The first helps assess the entire project but includes the benefit of ending manual transcription.

Consider a task that falls from a hundred minutes to ten after digitisation and from ten to four after the latest check. The total saving is 96 minutes. The last stage saves six of the remaining ten, a 60% improvement on its own baseline and 6% of the original time. This invented breakdown reproduces the supplier’s headline figure. Many others would do the same.

{{ include_html("snippets/analisis-de-empresas/latam/inbursa/contraste-economico.html", anim_shell="on") }}

### The branch that gets the difficult cases

A second change can affect the result even if the document reader remains exactly as accurate. [InburCuenta offers account opening through Inbursa Móvil](https://www.inbursa.com/sites/gfi/inburcuenta) and requires Mexican nationality and a valid INE card for that route. Some people who previously would have queued can complete the process without sitting down with an employee.

Consider a branch handling eighty five-minute files and twenty half-hour files. It spends one thousand minutes on one hundred people. If sixty of the first group finish on mobile, the branch now spends seven hundred minutes on forty people. Average in-person time rises from ten to seventeen and a half minutes even though the branch has freed five hours.

The calculation still needs the other half. How many people started on a phone and later arrived at a branch with data entry unfinished? In those cases I would assign both attempts to one opening and retain the time spent in each channel. The app average could improve because slower cases end up booked to the branches that receive them.

A Mexican competitor offers a concrete endpoint. [BBVA explains that after digital sign-up](https://www.bbva.mx/personas/productos/cuentas/cuenta-bancaria.html) it emails the account number and interbank CLABE. Customers who need a physical card can collect it at a branch. To compare the two offers I would ask participants to obtain the details needed to receive a first deposit. Collecting a card would be a different task with its own clock.

The bank can make another comparison internally. The reader credited with the saving and the app might share part of their process. If assisted capture already works in both channels, moving the customer to mobile saves the trip and frees the counter. Crediting it again with time saved transcribing fields would count the same benefit twice.

## What a machine can read

Consider proof of address. In its [Cuenta efe requirements](https://apps.inbursa.com/PrInMo/PrInMoCuEf1.html), Inbursa asks for a document no more than three months old. Automated reading can extract an address and a date. Before accepting that date, the process must establish whether it refers to issue, billing period or payment deadline.

<figure>
  <img src="/assets/images/inbursa/contexto.jpg" width="1280" height="1526" loading="lazy" decoding="async" alt="A Fujitsu desktop document scanner with an input tray">
  <figcaption>A Fujitsu desktop scanner photographed in 2005. The time it takes a sheet to travel through the device has a clear start and finish. An Inbursa customer opening an account also waits for corrections and activation.<br><small><a href="https://commons.wikimedia.org/wiki/File:Dokumentenscanner.jpg">Clemens Pfeiffer, Wien</a> · <a href="https://creativecommons.org/licenses/by/1.0/">CC BY 1.0</a></small></figcaption>
</figure>

{{ include_html("snippets/analisis-de-empresas/latam/inbursa/fechas.html", anim_shell="on") }}

The supplier says its system processes more than fifteen ID types and over thirty proof-of-address formats. When a new layout appears, I would measure how often a person takes over and how many cases are corrected without asking customers to return. A second visit often falls outside the first counter’s clock.

To test an update I would use fictional bills with three visible dates. One is the issue date, one describes the billing period and the third is the due date. A reader can copy all three perfectly and still choose the wrong one for the system checking document age. Before inspecting images I would request the product owner’s rule for each type of proof.

I would then move the application date one day either side of the limit and repeat the test across a transition from a thirty-one-day month to a shorter one. That is a cheap way to find out whether two branches interpret three months consistently. A calendar discrepancy belongs in the shared rule and can affect applications that never passed through a model.

An address introduces an editing problem. A bill may abbreviate an avenue name to make it fit. I would keep the reading separate from the version proposed for the contract. If a banker expands an abbreviation, the next reviewer should be able to check what changed without asking the holder for the document again.

## The same document in two products

The [Inburcan account page](https://www.inbursa.com/sites/gfi/cuenta-inburcan) distinguishes address requirements from tasks such as signing the agreement and registering signatures. The [basic payroll account page](https://www.inbursa.com/sites/gfi/cuenta-basica-nomina) describes combinations of identification and supporting evidence. The [basic account brochure for the general public](https://www.inbursa.com/sites/gfi/document/folleto-Cuenta-basica-general.pdf#page=1) includes a mobile phone plan in the applicant’s name among its examples of proof. Each list applies to a particular product. Combining them into one catalogue of recognisable documents would lose the link to the agreement.

I would separately test whether the system read the field correctly and whether the process applied it under the product terms in force at the time. A new product can bring a flood of referrals even when recognition is excellent. Updating product rules and training staff to resolve exceptions might be the work that remains.

### When the signatory represents a company

The [Súper Débito Inbursa brochure](https://www.inbursa.com/sites/gfi/document/folleto-super-debito-inbursa.pdf#page=1) asks for proof of the applicant’s address. The [Cuenta Control de Gastos](https://www.inbursa.com/sites/gfi/document/folleto-control-gastos.pdf#page=1), linked to a business account, also involves legal representatives and authorised signatories. Proof must match the tax address and the brochure specifies whose name may appear. Verification requires relating information from different documents.

A company may have several authorised people. If an expense card belongs to an employee and the contract is signed by a representative, finding two different names can be entirely consistent. Before returning the file I would ask which role each name plays. That information may be in the company record and impossible to infer from a photograph of the bill.

I would compare the cost of adding that product to the reader with retrieving, under permission, company information the bank already verified when opening the main account. The latter might save more work if a business requests twenty cards together. I would first check that signing powers remain current and the tax address is unchanged.

Per-document pricing works differently across those two transactions. Twenty applications sharing a single corporate document may incur twenty processing fees if the file is read again for each opening. I would ask the vendor for simulated invoices for one card and for twenty at the same business. The difference would show which kinds of reuse the contract rewards.

## Who gets a discrepancy

Branch staff need an explanation that allows the process to continue. An unreadable image requires another capture. Uncertainty over acceptable evidence calls for the product owner. An identity review follows the bank’s specialist process. Pooling these times favours the branch that transfers the most cases without resolving them.

I would keep a document reference, applicable rule and check result in the authorised case record. Timing analysis needs only a case identifier, interval and referral reason. A quality team could review sampled acceptances and rejections without distributing photographs or biometric data through management reports.

Branch staff also need to know what they can correct. I would distinguish a misread letter, conflicting documents and uncertainty over signing authority. The first can be settled by inspecting the document. The other two may require confirmation from someone else before the account can be opened.

I would assign a different team to review the fastest approvals. Examining only held applications teaches the bank a great deal about the inconvenience of rejection and little about errors that passed through unnoticed. I would conduct that review inside the institution with access restricted to the task.

## Nine fast applications and one slow one

In a batch of ten applications, nine take four minutes and one takes 44 because it needs an extra check. The median is four minutes and the mean is eight. Anyone planning staffing also needs to know how much of that time was active work and how much was waiting.

{{ include_html("snippets/analisis-de-empresas/latam/inbursa/media.html", anim_shell="on") }}

A branch with a hundred completed applications and twenty abandoned ones can report enviable speed if it times only completions. I would include every application started. I would distinguish legitimate rejections, pending replies and customers who give up after a second request.

{{ include_html("snippets/analisis-de-empresas/latam/inbursa/abandono.html", anim_shell="on") }}

I would publish waiting times for those who wait longest alongside the number of unresolved files when the branch closes. If ten applications are held until morning, the counter can be free immediately while customers spend sixteen hours without an account. Adjusting the review desk’s schedule might help that group more than another improvement in optical recognition.

For files completed after hours I would distinguish approval from the moment the applicant learns about it. If approval comes at six and notification goes out the following day, reading the document two minutes earlier is unlikely to advance first use. The delay lies in communication between the opening system and the holder.

## The cost of resolving a case on the first visit

Suppose a thousand applications start in a month. An improvement prevents forty return visits and each saves twelve minutes at the counter. That frees eight hours. If the bank first needs a three-minute review on a hundred additional applications, it consumes five of those hours. Three remain, scattered across the branches and days when the visits would have occurred.

A branch paying overtime might reduce expenditure if the visits clustered near closing time. One with spare capacity might simply shorten the wait. Customers avoid forty trips in either case. Before converting time to pesos I would ask which shift was no longer needed or how many additional applicants managed to finish.

{{ include_html("snippets/analisis-de-empresas/latam/inbursa/decision.html", anim_shell="on") }}

At 160 checks the review desk uses all the minutes freed at the counters. If the reviewers cost 50% more per hour, financial break-even comes sooner. Each three-minute check costs the equivalent of four and a half counter minutes. At 107 checks the value of the 480 minutes saved has already been exceeded.

The customer calculation can run the other way. Even if the bank spends more time, forty people may avoid a trip that would take a morning. To decide whether to absorb the cost, I would follow the first deposit and account use after three months. I would compare everyone offered the change, including those who gave up.

For example, if the new process costs an extra 4,000 pesos a month and retains ten additional accounts from that cohort after three months, that is 400 pesos per incremental account from the month’s openings. I would request the margin on those accounts after servicing costs. A deposit of 400 pesos belongs to the customer and does not itself cover the cost of acquiring the relationship.

## Testing the supplier’s figure

The [group’s 2025 year-end filing with the Mexican Stock Exchange](https://www.bmv.com.mx/docs-pub/infingps/infingps_1529263_2025-04_1.pdf#page=10) records a loan portfolio of 516,158 million Mexican pesos at the end of 2025 and an operating efficiency ratio of 17.4%. Both cover activities well beyond opening accounts. The 96% comes from Apoint’s published case, which lacks the product-level timing series needed to reproduce the calculation.

{{ include_html("snippets/analisis-de-empresas/latam/inbursa/coste.html", anim_shell="on") }}

I would compare branches handling similar volumes of the same product. Alongside time to first transaction I would include checking costs, accounts corrected in the first month and valid applications rejected in error. Those figures would establish how much of the speed at the counter reaches customers.

### Two sets of software figures

In [Grupo Financiero Inbursa’s note 24](https://www.inbursa.com/sites/gfi/document/gfi_efd2524.pdf#page=107) software licences stood at 875 million pesos in 2025 and accumulated amortisation at 827 million. The difference was 48 million against 93 million a year earlier. The same table includes tax incentives. Treating total net intangibles as software would substantially inflate the estimate.

{{ include_html("snippets/analisis-de-empresas/latam/inbursa/capital-publicado.html", anim_shell="on") }}

Licence amortisation recognised in group earnings was 37 million in 2025 and 36 million in 2024. [Banco Inbursa’s accounts](https://www.inbursa.com/sites/gfi/document/banco_efd2524.pdf#page=95) show 13 million and 24 million respectively. These views overlap. Adding them would count part of the expense twice. Amortisation also spreads costs over time and cannot tell us how much money Apoint received that year.

Separating AI from historical investment would require a bill with four items. The existing reader, new checks, integration into products and remaining human work. I would also ask for the cost of keeping a version unchanged for a year. That would be the economic alternative against which to assess the next update.

## Time falls only when the file is complete

Apoint México attributes a 96% reduction in Inbursa KYC opening and approval time to a broader automation journey. [The supplier’s case](https://apointmexico.mx/blog-inbursa/) places ICR and integration from 2005 and the addition of biometric and document-fraud AI between 2015 and 2020. The figure does not isolate that later component. Renewal should be based on the complete file, not faster document reading alone.

{{ include_html("snippets/analisis-de-empresas/latam/inbursa/umbral-operativo.html", anim_shell="on") }}

Imagine 100 applications with the same documents and the same clock from receipt to decision. The supplier’s figure cannot calculate causal AI savings because it combines several technology phases. This example sets three hypothetical cycle times to decide what evidence to request in the next contract. It does not represent Inbursa. The denominator must include applications approved, declined and returned for missing data.

At 20 hours per file, the bank may see an improvement against a hypothetical 25-hour baseline, but must check that the clock includes capture, verification, watchlist checks and approval. If most time is spent waiting for the customer, OCR will not move the total. The decision is to measure stages and segment by product before expanding scope.

At 10 hours, the cycle is less than half the hypothetical baseline. The owner can extend to similar products only after auditing identity, fraud and reopened files. An application processed quickly but corrected later counts as rework, not resolution. The supplier should explain period, cohorts and how it separated digital channel from automation.

At four hours, the change looks dramatic, but verify whether the clock ends at “approval” or account activation and whether only simple cases are included. The bank must not reward speed with more fraud, false declines or unlogged manual steps. An independent sample by risk and customer type determines whether the figure supports renewal, renegotiation or suspension.

The contract test records timestamps by stage, first-submission completeness, rework, confirmed fraud, false positives, overturned declines and cost per account. Keep product, channel and complexity mix comparable. Apoint also publishes a data-capture error figure but no protocol for the 96%. This is supplier evidence, not an independent evaluation or an AI-only attribution.

The next contract can require an auditable cohort and before/after calculations with stable definitions. If total cycle time falls without more errors or fraud, extend. If OCR speeds up but approval does not, renegotiate scope and price. If no baseline is supplied, do not use 96% to approve savings. Base the decision on cost per correct, active account.

## A faster application still has to produce a correct account

Apoint’s Inbursa case describes a shorter document cycle, but the vendor figure alone does not show how many applications become active accounts. The decision must separate document reading, identity checks, fraud controls, approval and activation. [InburCuenta’s official brochure](https://www.inbursa.com/sites/gfi/seguridad) says the payroll account can be managed through the app and portal, while [Inbursa’s global contract](https://www.inbursa.com/sites/gfi/mtu) says digital banking instructions remain subject to the customer’s express instruction. Extracting fields from an ID does not finish the job.

A practical test would include complete files and deliberately mismatched CURP, name or address records. Measure minutes from first submission to an active account, corrections per file, false declines and confirmed fraud. Keep product, customer and channel mix comparable. If the vendor times only document reading, the 96 percent improvement can coexist with the same review and signature wait.

Risk controls can also interrupt a route that looks smooth. [Inbursa’s MTU guidance](https://www.inbursa.com/sites/gfi/transferencias) explains that customers set limits for digital transfers and certain service payments. [Its transfer guide](https://www.inbursa.com/sites/gfi/document/folleto-inburcuenta.pdf#page=1) describes traceable references and a security wait after registering a new beneficiary. Those controls can add time by design. Removing them to improve a median would transfer risk to the account holder.

[The bank’s security page](https://www.inbursa.com/sites/gfi/document/clausulado-global-pf.pdf#page=1) tells customers to verify that messages and sites are official and not to share sensitive information. For pilot renewal I would require auditable files and a cost measure per correct, active account with no later correction. If total time falls without worsening fraud, reversed declines or repeat contacts, the next product could be added. If OCR improves but approval does not, renegotiate scope to fund the validation desk. I would not treat the vendor percentage as savings until the cohort and exact start and end of the clock are known. I would also require an independent sample before expanding the process across products, branches, service channels and customer groups nationwide, with documented exception handling. The test cohort should include applicants who abandoned the form and customers with valid documents in a different format. Excluding them would inflate average speed and omit the people most likely to need support. A risk reviewer can compare extracted fields with the original document before activation. That double check costs time but creates a measurable baseline for reducing it later. The useful comparison should publish both median and 90th-percentile cycle time because a good average can conceal a long tail of clarification or impersonation cases. It should also report how many applicants switched to a branch or phone channel before their account became active. That is part of the end-to-end customer cost. The flow should also preserve a clear explanation for an applicant when it rejects a field or asks for a correction. A blank field can mean a reading error, an unreadable document, data the customer does not have or a different format. Each cause needs a different action. Review failures by document type and vendor, and make sure the customer can resume without uploading everything again. If recovery does not work, time saved at the start can be lost in a second capture. Scaling depends on resolving the complete file with fraud controls, not processing more pages per hour. A supervisor should retain the original image, extracted value and correction event for a sampled audit.

## What I would change in the next contract

In negotiations I would reserve part of the payment for testing documents redesigned since installation. A bill with identical content and a new logo should help measure adaptation effort. If every change requires paying again for all the configuration work, dependence on the vendor will grow with the number of accepted products and issuers.

I would schedule the contract review after observing month end and an ordinary week. I would compare cost per usable account, time spent by applicants who switched channels and the volume of files requiring correction. Management could see which branches are buying capacity, which improve the experience and which simply move work to another desk.

I would pay for correctly resolved applications, allowing time for subsequent corrections to emerge. If processing speeds up and return visits fall without an increase in incorrect acceptances, I would extend coverage to the next product. If reading alone improves and referrals rise, I would invest in the review desk. If the median falls because difficult applications vanish from the count, I would rebuild tracking from first contact before renewal.
