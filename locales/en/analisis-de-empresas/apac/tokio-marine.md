---
title: Tokio Marine · Two claims with the same photograph
seo_title: Tokio Marine · Two claims with the same photograph
description: Tokio Marine & Nichido screens for reused or altered images in Japan. We examine what it costs to investigate a fire claim alert.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- A repeated photo can document damage affecting several policyholders.
- It looks for reused images and signs of AI manipulation.
- How long do customers with genuine damage wait in the meantime?
---

# Tokio Marine · Two claims with the same photograph

After a building fire, two neighbours send their insurer the same photograph of the roof. One obtained the image from the building manager. The match is exact and the explanation may be legitimate. What should the claims handler do with the alert?

This example tests two capabilities [Shift Technology describes in its work with Tokio Marine & Nichido in Japan](https://www.shift-technology.com/resources/news/tokio-marine-expands-use-of-shift-ai-to-detect-ai-manipulated-images-in-insurance-claims). Since September 2026, according to the supplier, the insurer has looked for signs of AI generation or alteration and compared images against earlier claim information. In fire insurance, an authentic photograph may belong to a different file while a repeated photograph may document shared damage.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/foto.html", anim_shell="on") }}

## What changed from the earlier system

In [June 2022 the insurer](https://www.tokiomarine-nichido.co.jp/company/release/pdf/220615_01.pdf) described its work with Shift to identify potentially improper claims early. The system considered policy information, the reported incident and external data such as weather. The 2026 extension adds visual evidence. Shift explicitly says claims professionals retain responsibility for the outcome.

A team receiving the roof alert could check how the addresses relate, when the incident occurred and where the photograph came from before asking for more information. A match with a file in a different city two years earlier changes the hypothesis. Even then an intermediary could have attached the wrong file during upload.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/ruta.html", anim_shell="on") }}

I would record the technical match, the reason for requesting a second review and the ultimate outcome separately. If every alert becomes a fraud label for training the next version, the system learns to reproduce its predecessor’s suspicions. Cases resolved in the policyholder’s favour are particularly useful in correcting that bias.

## What image history can establish

The [C2PA consortium](https://spec.c2pa.org/specifications/specifications/2.3/explainer/_attachments/Explainer.pdf#page=13) explains what origin and editing information can travel with a photograph. A verifiable credential can help reconstruct a chain of changes. Even an intact chain would leave open whether the car is the insured vehicle and whether the damage occurred in the reported incident. A copy can also lose metadata in transit.

For a test I would prepare three versions of one authorised shot. I would keep the original, a copy compressed by the customer’s usual channel and a crop showing the dent. If compression changes the classification, I would measure how many customers use that channel before estimating work for adjusters. This proposed test makes no assumption that Shift uses C2PA.

## Reading the group accounts

In the [year to March 2026](https://www.tokiomarinehd.com/en/ir/event/presentation/2025/f5hrqd0000008l5a-att/4Q_FY2025_Summary_Report_e.pdf#page=7), Tokio Marine Holdings reported net premiums written of 5,566,337 million yen and net claims paid of 2,883,345 million. The preceding year’s figures were 5,305,182 million and 2,765,817 million respectively. The group operates across more lines and markets than the Japanese cover examined here.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/grupo.html", anim_shell="on") }}

A premium written in March may cover damage the following year and a payment made in March may settle an earlier claim. Dividing those figures would compare flows on different calendars. It could hardly identify fraud prevented by a feature that went live after year end. The disclosures leave the detector’s investment and running costs unspecified.

## Who can hold a settlement

The [2026 integrated report](https://www.tokiomarinehd.com/en/ir/download/Integrated_Report_2026_Print_e.pdf#page=71) sets out five group AI governance principles, including human oversight and final decisions and fair treatment. Individual companies develop their own guidelines. To see that commitment in a claim I would look at what the adjuster receives beyond a score and whether the reasons for disagreeing with a recommendation are recorded.

I would vary reading order in a sample. One adjuster would first see photos, policy and loss report. Another would start with the alert. A third would resolve differences without knowing the order each received. If seeing the alert multiplies document requests with little change in final adjustments, I would show evidence first and reserve the signal for a second reading.

## The cost of opening a file twice

Suppose ten alerts arrive one morning and each check takes fifteen minutes. That adds up to 150 minutes. If a specialist has only two hours free before the next batch, two files will have to wait. If three claims require another ten-minute check, the backlog doubles to an hour.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/cola.html", anim_shell="on") }}

The queue affects people differently. The first file might be cleared immediately while the last waits until the next shift. I would measure time to payment for customers whose alerts were subsequently dismissed. Emergency payments and households sharing documentation for one building deserve separate review.

## The garage in every alert

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/contraste-economico.html", anim_shell="on") }}

A garage may attach the same spare part image to several estimates while sending different photos of each vehicle. Before looking for claimant networks I would separate catalogue pictures, estimates and damage evidence. Linking two people through a part automatically illustrated by the garage software would invent a relationship.

Fixing the source can prevent work across many future files. Identifying the template costs time once. To measure its benefit I would count repeat requests avoided over subsequent months and check that new damage from the same garage still reaches review when appropriate.

## The claim the previous process would have caught

Imagine investigators confirm three irregularities among the ten alerts. Existing rules had already flagged two. That leaves one incremental case under this assumption. Measuring money recovered requires knowing how much the investigation changed the payment, whether the change survived appeal and what the team would have done with its previous information.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/adicional.html", anim_shell="on") }}

At an illustrative review cost of 40 euros an hour and three hours in total, a final incremental adjustment of 200 euros leaves 80 before paying for the tool. If only 100 euros stands after the case is reviewed, the balance turns negative. These figures illustrate opportunity cost. The sources do not publish that calculation for Tokio Marine.

{{ include_html("snippets/analisis-de-empresas/apac/tokio-marine/saldo.html", anim_shell="on") }}

I would run the system alongside the previous review and retain a random sample of unflagged files. An independent second reading would expose errors in both directions. I would expand use if additional irregularities were confirmed while legitimate payments remained timely. If the detector merely rediscovers open cases, I would use it to assemble evidence within those files before creating another queue.

## What happens after a correction

If a challenge succeeds because the garage established the photo’s origin, I would require the outcome to reach the comparison team too. An old label could still trigger alerts months after payment. Monthly review would include time to remove incorrect associations and files reopened because of them.
