---
title: Tokio Marine · Two claims with the same photograph
seo_title: Tokio Marine · Two claims with the same photograph
description: Tokio Marine & Nichido screens for reused or altered images in Japan. We examine what it costs to investigate a fire claim alert.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- A repeated photo can document damage affecting several policyholders.
- It looks for reused images and signs of AI manipulation.
- How long do customers with genuine damage wait in the meantime?
---

# Tokio Marine · Two claims with the same photograph

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/laboratorio.html", anim_shell="on") }}

After a building fire, two neighbours send their insurer the same photograph of the roof. One obtained the image from the building manager. The match is exact and the explanation may be legitimate. What should the claims handler do with the alert?

This example tests two capabilities [Shift Technology describes in its work with Tokio Marine & Nichido in Japan](https://www.shift-technology.com/resources/news/tokio-marine-expands-use-of-shift-ai-to-detect-ai-manipulated-images-in-insurance-claims). Since September 2026, according to the supplier, the insurer has looked for signs of AI generation or alteration and compared images against earlier claim information. In fire insurance, an authentic photograph may belong to a different file while a repeated photograph may document shared damage.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/foto.html", anim_shell="on") }}

## What changed from the earlier system

In [June 2022 the insurer](https://www.tokiomarine-nichido.co.jp/company/release/pdf/220615_01.pdf) described its work with Shift to identify potentially improper claims early. The system considered policy information, the reported incident and external data such as weather. The 2026 extension adds visual evidence. Shift explicitly says claims professionals retain responsibility for the outcome.

A team receiving the roof alert could check how the addresses relate, when the incident occurred and where the photograph came from before asking for more information. A match with a file in a different city two years earlier changes the hypothesis. Even then an intermediary could have attached the wrong file during upload.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/ruta.html", anim_shell="on") }}

I would record the technical match, the reason for requesting a second review and the ultimate outcome separately. If every alert becomes a fraud label for training the next version, the system learns to reproduce its predecessor’s suspicions. Cases resolved in the policyholder’s favour are particularly useful in correcting that bias.

### The step between reading a photo and tracing its origin

In [August 2025](https://www.shift-technology.com/resources/news/shift-provides-tokio-marine-nichido-fire-insurance-with-new-generative-ai-capabilities-for-fraud-detection-and-claims-processing-optimization-initiatives), Shift had already announced delivery to Tokio Marine & Nichido of generative capabilities for analysing documents and images in claims intake and fraud detection. The supplier described extracting information from differently structured sources. Reading that an invoice says tiled roof and finding where a photo previously appeared are two different queries on the same file.

The distinction comes through in the [Japanese fire insurance case study](https://www.shift-technology.com/hubfs/260521-TokioMarine-WP-EN-r1.pdf?hsLang=en#page=4). Staff combine policy and claim information with estimates and photographs. One situation described involves a contractor presenting gradual deterioration as accidental damage. A perfectly authentic photo of rotten timber may be central to that investigation.

An assessor needs to separate the prior condition from the cost of repairing fresh damage. If a storm dislodged tiles on an old roof, an estimate might cover both refitting them and replacing a decayed beam. The decisive evidence might sit in two invoice lines or an earlier inspection. The image detector offers a clue about where to look.

The evolution since 2022 also changes the testing budget. For each claim I would retain which clues first emerged from weather data, which appeared on reading the invoice and which required comparing photographs. If the estimate had already triggered a review, the new feature will need to show that it speeds up diagnosis or adds information that changes the adjustment.

## A visual signal needs another proof before settlement

In 2022, Tokio Marine Nichido documented a system combining policy data, damage descriptions and weather information to help detect cases early and support adjusters. The [original release](https://www.tokiomarine-nichido.co.jp/company/release/pdf/220615_01.pdf) describes scoring logic, not autonomous decisions or the performance of a later visual workflow. A photo resembling damage may start a review, but it does not by itself establish date, ownership or cause.

<figure>
  <img src="/assets/images/tokio-marine/contexto.jpg" width="1280" height="960" loading="lazy" decoding="async" alt="Adjoining houses with part of a roof covered after a fire in Newport">
  <figcaption>The Royal Exchange fire in Newport damaged five houses in April 2011. One view of the street can document damage affecting several neighbours. In the Tokio Marine example, a match between photographs warrants checking addresses before merging claims.<br><small><a href="https://commons.wikimedia.org/wiki/File:Newport_Royal_Exchange_houses_after_fire.JPG">Editor5807</a> · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a></small></figcaption>
</figure>

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/umbral-operativo.html", anim_shell="on") }}

The file should link an image to a policy, address, date and incident description. A system may flag a match or repeated image. The adjuster checks history, seeks independent evidence and decides whether the claim needs inspection, more information or valuation. If a photo has no verifiable provenance, keep it as a lead rather than using it to close the case. Settlement remains a human decision under policy rules.

The chart is hypothetical and counts independent sources corroborated and still pending per claim. A recent image with matching address and date may leave only one check outstanding. If a catalogue image or earlier damage appears, the team looks for repair and weather records before distinguishing the event. If sources conflict with the account, the file pauses for an interview or inspection. These are not Tokio Marine results or a fraud rate.

A real test needs eligible claims, images analyzed, confirmed matches, false alerts, inspections, corrections and reviewed payments, with comparable periods and policy types. The 2022 system used reported information and external sources, but does not prove a 2026 image was checked against those same fields. The image’s history must remain separate from the earlier scoring system. A similarity flag does not determine whether damage is new or its value.

A settlement threshold should require enough identity, date and cause evidence for the claim type. If an independent record is missing, request it or inspect the site. If evidence confirms earlier damage, adjust the claim under review and retain the rationale. Evidence that could change the thesis is an audited series comparing accuracy, time, corrections and settlements with and without visual assistance. Until then, historical scoring supports the adjuster but does not establish a measured reduction in fraud or cost.

## What image history can establish

The [C2PA consortium](https://spec.c2pa.org/specifications/specifications/2.3/explainer/_attachments/Explainer.pdf#page=13) explains what origin and editing information can travel with a photograph. A verifiable credential can help reconstruct a chain of changes. Even an intact chain would leave open whether the car is the insured vehicle and whether the damage occurred in the reported incident. A copy can also lose metadata in transit.

For a test I would prepare three versions of one authorised shot. I would keep the original, a copy compressed by the customer’s usual channel and a crop showing the dent. If compression changes the classification, I would measure how many customers use that channel before estimating work for adjusters. This proposed test makes no assumption that Shift uses C2PA.

### A documented match in the United Kingdom

[Allianz UK](https://www.allianz.co.uk/news-and-insight/news/allianz-prevents-29-percent-more-fraud-and-partners-with-clearspeed.html) describes an LV= case involving an alleged crack in a front bumper and a fake repair invoice exceeding a thousand pounds. Investigators found the vehicle image on a social network and identified editing that added the damage. They had an earlier point of comparison and an invoice whose origin could be investigated.

[Zurich UK](https://www.zurich.co.uk/broker/articles/insurance-must-prepare-for-a-rise-in-deepfake-ai-fraud) describes a future in which software screens documents and photographs and people intervene when questions arise. The statement helps compare the direction insurers want to take screening. To compare outcomes we would need to know what share of incoming images can be checked against an earlier source in each portfolio.

The [C2PA consortium](https://c2pa.org/faqs/) explains that techniques such as invisible watermarks or fingerprints may help recover a credential detached from a file. Recovery would allow another look at the available history. If no reference turns up, I would mark origin as unknown. A photo taken for the first time in a private flat may lack references for ordinary reasons.

## Reading the group accounts

In the [year to March 2026](https://www.tokiomarinehd.com/en/ir/event/presentation/2025/f5hrqd0000008l5a-att/4Q_FY2025_Summary_Report_e.pdf#page=7), Tokio Marine Holdings reported net premiums written of 5,566,337 million yen and net claims paid of 2,883,345 million. The preceding year’s figures were 5,305,182 million and 2,765,817 million respectively. The group operates across more lines and markets than the Japanese cover examined here.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/grupo.html", anim_shell="on") }}

A premium written in March may cover damage the following year and a payment made in March may settle an earlier claim. Dividing those figures would compare flows on different calendars. It could hardly identify fraud prevented by a feature that went live after year end. The disclosures leave the detector’s investment and running costs unspecified.

### Group purchases, development and targets

[Note 15 on intangible assets](https://www.tokiomarinehd.com/en/ir/download/Integrated_Report_2026_e_separate_volume_Print.pdf#page=75) records software acquisitions of 26,120 million yen and internal developments of 82,048 million in the year ended March 2026. A year earlier the figures were 26,613 million and 72,780 million. A separate line covers software entering the group through business combinations, with 3,214 million in the latest year.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/capital-publicado.html", anim_shell="on") }}

The first two lines totalled 108,168 million, up from 99,393 million a year earlier. The increase came from internal development, up 9,268 million while acquisitions fell by 493 million. These are additions to software assets across the group. Licence costs expensed in the period may fall outside those additions and the document identifies no portion attributable to the detector.

A [fiscal 2025 investor presentation](https://www.tokiomarinehd.com/en/ir/download/f5hrqd0000005pb7-att/Interim_IR_conference_FY2025_e.pdf#page=23) distinguishes two time horizons in Japan. The group reported a roughly 10% reduction by September 2025 in the cost of answering agent enquiries. For contract-related call centres it envisaged a 30% to 50% reduction by the end of fiscal 2028 from a base of about 8 billion yen a year.

Applying that range to the base gives 2.4 to 4 billion a year if the target is met and scope stays constant. That would be projected call centre savings. For the claims tool I would ask for cost per processed image, the price of retaining a reference and the work of assessors investigating each match.

## Who can hold a settlement

The [2026 integrated report](https://www.tokiomarinehd.com/en/ir/download/Integrated_Report_2026_Print_e.pdf#page=71) sets out five group AI governance principles, including human oversight and final decisions and fair treatment. Individual companies develop their own guidelines. To see that commitment in a claim I would look at what the adjuster receives beyond a score and whether the reasons for disagreeing with a recommendation are recorded.

I would vary reading order in a sample. One adjuster would first see photos, policy and loss report. Another would start with the alert. A third would resolve differences without knowing the order each received. If seeing the alert multiplies document requests with little change in final adjustments, I would show evidence first and reserve the signal for a second reading.

Permission to investigate a match should cover what is needed to resolve it. The assessor for the second floor may only need to know that the property manager sent the photograph for the entire building. Showing that person another neighbour’s file would add personal information of little use in tracing the image.

If the assessor requests a second review I would require them to name the outstanding fact and the evidence that could settle it. For the beam it might be an inspection date. For the bumper, identification of the vehicle. A specific request helps the insured respond and lets staff measure which questions proved necessary.

## The cost of opening a file twice

Suppose ten alerts arrive one morning and each check takes fifteen minutes. That adds up to 150 minutes. If a specialist has only two hours free before the next batch, two files will have to wait. If three claims require another ten-minute check, the backlog doubles to an hour.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/cola.html", anim_shell="on") }}

The queue affects people differently. The first file might be cleared immediately while the last waits until the next shift. I would measure time to payment for customers whose alerts were subsequently dismissed. Emergency payments and households sharing documentation for one building deserve separate review.

### Ten neighbours and a single shared piece of evidence

Back at the building, the owners’ association circulates the roof photo so that each resident can document the cause of the leak. They submit it alongside different photographs of the inside of their homes. The calculation below shows what happens if a tool returns a match for each pair of files with the same exterior image.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/decision.html", anim_shell="on") }}

Moving from five neighbours to ten doubles claims while pairs rise from ten to 45. If an employee spends two minutes opening each pair, the building takes an hour and a half in lookups alone. Confirming the common source once in ten minutes and spending another two per file checking the link brings the work down to half an hour.

With just two neighbours, the same grouped routine would take fourteen minutes against two for direct lookup. At five both take twenty. To decide when to group I would measure typical cluster size after a storm and during a quiet week. The annual average number of alerts hides exactly the day staff might run short.

The comparison covers only shared provenance. The sixth neighbour may have different damage or a policy from another period. Once the roof photograph is explained, each assessor must still check interior images, when water entered and the portion of the estimate attributable to their file.

## The garage in every alert

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/contraste-economico.html", anim_shell="on") }}

A garage may attach the same spare part image to several estimates while sending different photos of each vehicle. Before looking for claimant networks I would separate catalogue pictures, estimates and damage evidence. Linking two people through a part automatically illustrated by the garage software would invent a relationship.

Fixing the source can prevent work across many future files. Identifying the template costs time once. To measure its benefit I would count repeat requests avoided over subsequent months and check that new damage from the same garage still reaches review when appropriate.

I would create a category for images routinely inserted by the repair shop. Before excluding one from comparison I would request sample past estimates and confirmation from the software supplier. The exception would cover the precise illustration and its function within the estimate. Extending it to everything the shop submits would create a blind spot.

I would test the rule with two fictional estimates from the same workshop. Both show the same catalogue part. The second also repeats a photograph of a number plate that should differ. The trial passes only if the illustration stops generating work and staff can still alert the assessor to the vehicle discrepancy.

## The claim the previous process would have caught

Imagine investigators confirm three irregularities among the ten alerts. Existing rules had already flagged two. That leaves one incremental case under this assumption. Measuring money recovered requires knowing how much the investigation changed the payment, whether the change survived appeal and what the team would have done with its previous information.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/adicional.html", anim_shell="on") }}

At an illustrative review cost of 40 euros an hour and three hours in total, a final incremental adjustment of 200 euros leaves 80 before paying for the tool. If only 100 euros stands after the case is reviewed, the balance turns negative. These figures illustrate opportunity cost. The sources do not publish that calculation for Tokio Marine.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/saldo.html", anim_shell="on") }}

I would run the system alongside the previous review and retain a random sample of unflagged files. An independent second reading would expose errors in both directions. I would expand use if additional irregularities were confirmed while legitimate payments remained timely. If the detector merely rediscovers open cases, I would use it to assemble evidence within those files before creating another queue.

### The most a second reading is worth

In the favourable scenario of 200 euros and three hours, the remaining 80 works out at eight euros per alert if there are only ten. When the contract charges per photograph, the denominator changes. If those ten alerts took 2,000 images to generate, the margin allows just four cents per image before any other cost. At 8,000 images it falls to one cent.

During storm season the number of pictures of the same damage can rise sharply while additional adjustments grow much more slowly. I would request a simulated supplier invoice for such a month and compare it with the cost of first identifying exact duplicates within each claim. The original copy would always remain available for examination.

If savings come from organising evidence for the assessor, I would also change the evaluation terms. I would measure time to the first useful document and how many estimates can be resolved without calling the shop again. I would add only released minutes available for another review and avoid counting the same work again in the financial adjustment.

## The alert decides who reviews first

A claims process must distinguish a suspicious image from a false claim. A useful alert prioritizes review and preserves its rationale; it should not deny payment by itself. Tokio Marine documents that several group companies score fraud possibility from policy details, damage, and incident reports. For Tokio Marine Indonesia, the company attributes detection of false claims to nearly 50 times the previous manual process. That is a result from one operation, not evidence of the same increase in every line or country. [scoring and reviewing suspicious claims](https://www.tokiomarinehd.com/en/ir/download/f5hrqd0000005pb7-att/sustainability_web_2025.pdf#page=114)

Tokio Marine & Nichido says its fraud systems cover auto, accident, and fire insurance, but they do not use one model. They combine outside technology with internal development. This matters when one repair shop appears in many alerts. A repeated pattern could indicate a fraud network, legitimate repair practice, or a normal concentration of claims in one area. An investigator needs to compare reports, dates, vehicles, and shops before opening a formal inquiry.

The group has also described a remote workflow for dividing work after a disaster. Its permanent support center digitizes documents, schedules inspections, verifies reports, and performs pre-payment screening to relieve field teams. That structure shows why claim sequence matters: a model can prioritize cases while an adjuster retains judgment over incomplete or conflicting evidence. [support center tasks for inspections and checks](https://www.tokiomarinehd.com/en/news_insights/ni60.html)

In its 2025 integrated report, the group says it is redesigning insurance processes end to end and applying AI to inquiries, pricing, and operations. Its strategy treats AI as support for process change, not proof that a whole process should be replaced. A sound evaluation should record referrals, cases confirmed after inspection, and time to pay a legitimate claim. Lower fraud losses are not enough if innocent customers wait longer. [AI in insurance-process redesign](https://www.tokiomarinehd.com/en/ir/download/o1ckc9000001zive-att/Part3_E.pdf#page=8)

The company also gives examples of results tied to particular operations. In its FY2026 conference presentation, Tokio Marine reports generative-AI draft responses for agent inquiries and risk analysis in different units. These are distinct examples and measures. A fraud trial should not use a customer-service metric as a proxy for correct claim payments. [AI examples by unit and process](https://www.tokiomarinehd.com/en/ir/download/f5hrqd0000006poq-att/IR_conference_FY2026_e.pdf#page=17)

The practical counterfactual is straightforward: run the same claims through the previous and new criteria, keep reviewers blind to the outcome, and compare both findings and legitimate claims delayed. If a correction changes the original report, preserve both versions, the author, and the time. A correction should not erase the trail that explains why the first alert appeared. [digital support and faster claims handling](https://www.tokiomarinehd.com/en/ir/ceoletter/)

A correction should also be treated as a new event in the file, not as a silent replacement. The audit trail needs the initial image, the later image, the reason for the change, and the staff member who approved the correction. That makes it possible to test whether a model responds to evidence of damage or merely to editing artifacts. The same discipline helps claims teams distinguish a workshop that appears often because it handles legitimate volume from a shop whose cases share a suspicious pattern. If a later reviewer reverses the alert, the reversal should count as a model outcome and as a service outcome. A faster queue is not an improvement if it shifts the work into appeals or delays payment to honest policyholders. The review must include correction reversals in the same scorecard. Reviewers should document the reason for reversal.

## What happens after a correction

If a challenge succeeds because the garage established the photo’s origin, I would require the outcome to reach the comparison team too. An old label could still trigger alerts months after payment. Monthly review would include time to remove incorrect associations and files reopened because of them.

The following month I would resubmit the test building claim with new damage on another floor. The assessor should recognise the previously explained shared photograph and focus on the new leak. That repeat test reveals something an alert count never shows, whether the insurer remembers what it learned when the neighbour was right.
