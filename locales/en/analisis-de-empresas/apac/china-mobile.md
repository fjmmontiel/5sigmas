---
title: China Mobile · Counting the same fault twice
seo_title: China Mobile · Counting the same fault twice
description: China Mobile links data from shops, call centres and field teams. How to test whether AI prevents a second call about the same broadband fault.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- China Mobile linked data from shops, call centres and home broadband teams.
- In 2025 the company announced ten service commitments.
- By December it reported a 19.2 percentage point rise in overall problem resolution.
---

# China Mobile · Counting the same fault twice

**Research cut-off · 22 December 2026**

The engineer came yesterday, restarted the router and got you back online. This morning the light is red again. When you call, does the agent know you have already tried restarting it? That might save you five minutes. It might also change how many visits China Mobile needs to fix the line.

The scene is hypothetical. The infrastructure to recognise the visit exists. China Mobile says it has integrated data from retail outlets, its hotline and the teams installing and maintaining home broadband. A tool helps telephone agents identify what callers want and brings up information from previous interactions. [2025 sustainability report, customer service](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0423/2026042301523.pdf#page=43).

{{ include_html("snippets/analisis-de-empresas/apac/china-mobile/visita.html", anim_shell="on") }}

## What counts as a customer?

The operator sells mobile communications, broadband connections and services for connected devices. It also offers data centres, cloud computing and business applications. It reported 1,005 million mobile customers in 2025. Its 329 million broadband customers include households, businesses and dedicated lines. A household with mobile and fibre can appear on both sides of the tally. [Definitions and business activity](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0423/2026042300752.pdf#page=18).

Operating revenue rose 0.9% to RMB 1,050.187 billion in 2025 from RMB 1,040.759 billion in 2024. Principal businesses accounted for about RMB 895.5 billion. Much of the balance came from selling handsets and other equipment. That distinction matters when comparing growth in one service with growth across the group. [Income statement](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0423/2026042300752.pdf#page=28) and [revenue breakdown](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0423/2026042300752.pdf#page=29).

{{ include_html("snippets/analisis-de-empresas/apac/china-mobile/escala.html", anim_shell="on") }}

## How much revenue does the assistant earn?

One row stands out in China Mobile’s operating data. Lingxi, its AI assistant, went from about 24 million monthly active customers in 2024 to about 117 million in 2025. The table reports the audience in hundreds of millions, rounded to two decimal places. [Operating data](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0423/2026042300752.pdf#page=24).

The group booked RMB 90.8 billion in AI services revenue, up 5.3% on 2024. Dividing by total operating revenue gives roughly 8.6%. The category covers algorithms, embodied intelligence, cultural services, e-commerce and industry applications. [AI services definition, note 4](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0423/2026042300752.pdf#page=17) and [annual figure](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0423/2026042300752.pdf#page=18).

{{ include_html("snippets/analisis-de-empresas/apac/china-mobile/asistente.html", anim_shell="on") }}

Spreading that money across Lingxi users would assign some of a corporate buyer’s industrial software bill to an individual. Monthly revenue per Lingxi user would require product revenue and average users over the same period. We also do not know whether the tool used by the telephone agent in our example runs on Lingxi.

## What the 19.2 points measure

On 21 July 2025 the company launched ten service commitments. By late December it reported a 19.2 percentage point improvement in problem resolution and a 24.3 point gain in customer satisfaction. A separate paragraph says first-call resolution improved, without quantifying the change. [Programme results](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0423/2026042301523.pdf#page=43).

{{ include_html("snippets/analisis-de-empresas/apac/china-mobile/servicio.html", anim_shell="on") }}

Consider the router again. If the engineer returns tomorrow and replaces a damaged cable, the fault will eventually be resolved. The customer has already made two calls. If the calls received different codes, the second might even appear as a fresh incident. An audit should check how records are linked before comparing teams.

In [its 2024 report](https://www.chinamobileltd.com/sc/ir/reports/sd2024_ashare.pdf#page=34), China Mobile explained that 10080 received complaints about issues left unresolved elsewhere, including 10086 and stores. It also described using semantic recognition on call records to identify possible subscription disputes. The first channel leaves a useful trace of unresolved issues. The second may surface a disagreement before the customer decides to complain.

That distinction changes how to read an increase in complaints. A city adopting early detection might uncover more cases during the first month. I would group cases by first incident date and count how many require the customer to intervene again within thirty days. If detections rise while those interventions fall, curtailing the search on the strength of the first month’s headline figure would be premature.

## A trial on the hotline

Take two groups of a thousand comparable faults, assigned at random. Both teams see the same work orders. One also gets the automated summary. Count lines whose owners call again about the same fault within seven days and check a sample for restored connectivity. That helps distinguish a satisfied customer from someone who has given up trying.

{{ include_html("snippets/analisis-de-empresas/apac/china-mobile/prueba.html", anim_shell="on") }}

Suppose 180 lines generate a second call in one group and 150 in the other. The difference is 30 lines per thousand, or three percentage points. At one additional six-minute call per line, three hours of agent time would be at stake. Spending an extra eleven seconds reviewing each summary during the thousand initial calls would use slightly more than that.

There is still the home visit to consider. Avoiding an unnecessary trip might justify the extra effort. How many duplicate work orders disappear, and how many households get back online sooner?

## The address where two services fail

The leak reports examined by [Sabesp](https://www.sec.gov/Archives/edgar/data/1170858/000129281426002681/sbsform20f_2025.htm) illustrate several callers describing one event. The opposite also happens on a home network. A neighbourhood outage and a damaged router can coincide at one address. Joining both tickets by address and time could conceal an outstanding repair once the first closes.

## The cost of sending an engineer back

I would distinguish three diary states. Cancelling before routing frees a useful slot. Cancelling while the engineer is travelling saves only work at the home. A return trip consumes two journeys. The budget counts only full visits genuinely avoided.

{{ include_html("snippets/analisis-de-empresas/apac/china-mobile/contraste-economico.html", anim_shell="on") }}

Avoiding 340 visits leaves 3,200 yuan. Forty additional trips at the same cost exhaust the gain. I would follow addresses through a billing cycle to find returns even if customers changed channel.

## Who can split two merged tickets

The area lead would keep both original identifiers and the reason for merging them. Support could reopen one without reactivating the entire outage. I would check restoration in a sample of silent households. Customers who stop calling provide the least information to the classifier.

## The coverage decision

In dense neighbourhoods another home on the same street can fill the gap. On rural routes avoided mileage can matter more than minutes. I would choose the next area using cost per resolved order and distance travelled by route type.

I would also keep a separate group for callers routed directly to a person. [In 2023 China Mobile already described this access for older customers on 10086](https://chinamobileltd.com/en/esg/sd/2023/05.pdf#page=4). Expanding direct access could leave the assistant with a simpler mix of enquiries. I would publish both trends alongside the combined result, keeping people who never reached automation in the calculation.
