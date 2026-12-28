---
title: "Amazon · Resolving a purchase and running a workload"
seo_title: "Amazon · Resolving a purchase and running a workload"
description: "How Alexa supports shopping decisions and how the infrastructure behind AWS affects the cost of running an AI workload."
lang: en
date: 2026-12-03
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
  - navigation
video_takeaways:
  - "Alexa for Shopping brings together information to compare products."
  - "On AWS, equipment utilisation affects the cost of running a task."
  - "A completed purchase and a completed workload need different measures."
---

# Amazon · Resolving a purchase and running a workload

{{ include_html("snippets/analisis-de-empresas/sp500/amazon/laboratorio.html", anim_shell="on") }}

**Research cutoff:** December 21, 2026.

**Our interpretation.** Amazon combines a shopping decision in its store with a capacity decision on AWS. Both require measuring useful outcomes after costs and errors.

## What changes in the decision

A shopper wants to buy a coffee machine and asks which one will fit in the kitchen. The catalogue contains hundreds of options, with dimensions, prices and reviews that do not always appear together. The decision may end in a purchase, a different choice or the conclusion that no product fits. For Amazon, helping with that journey can improve the experience and change the likelihood of purchase. Conversation counts alone leave the economic question open.

<figure>
  <img src="/assets/images/amazon/amazon.jpg" width="1440" height="1176" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Black Amazon Echo Dot viewed from above with circular buttons">
  <figcaption>An Amazon Echo Dot from 2018. The device illustrates the Alexa product family and predates the shopping features discussed.<br><small><a href="https://commons.wikimedia.org/wiki/File:Amazon_Echo_Dot_-_June_2018_%281952%29.jpg">Gregory Varnum · Wikimedia Commons</a> · 2018-06-03 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

In parallel, an AWS customer may need to run an artificial intelligence workload. They must choose a model, compute capacity and operating conditions. Their unit of interest is completed work at a specified quality and latency. AWS charges for infrastructure and software services. More capacity use by the customer does not establish that cost per result has fallen.

{{ include_html("snippets/analisis-de-empresas/sp500/amazon/recorrido.html", anim_shell="on") }}

Both processes can use Amazon technology, but they have different owners and accounts. In retail, the company must assess whether a recommendation helps the decision and whether the purchase is kept after delivery. In AWS, the customer compares contracted capacity, integration and results. The business decision is how to fund infrastructure that can serve both businesses while measuring each use case separately.

The group includes retail, seller services, advertising, subscriptions and cloud. Its financial statements aggregate activities that do not share a unit of revenue. A product sale can be recorded gross and a seller commission as a service. Growth in consolidated net sales can reflect mix, prices or volume. Evaluating an AI feature requires identifying which part of the journey changed.

Our hypothesis is that Amazon can improve shopping decisions and offer more efficient compute through shared infrastructure. There is evidence of use, AWS revenue and investment. Connecting those figures to the incremental benefit of a particular tool requires more data. A useful comparison preserves cost, quality and the reference population for each process.

A business with several revenue sources can benefit when a tool helps customers find the right product. Contribution varies with who sells, who delivers and who provides support. In a direct sale, product cost enters the merchant’s accounts. In a third-party sale, commissions and associated services have a different structure. Evaluation should follow the type of transaction. [Amazon · AWS Agentic Shopping Assistant](https://www.aboutamazon.com/news/aws/aws-agentic-shopping-assistant-retailers)

There is also an opportunity cost. A customer may buy today something they would have bought tomorrow. A short window could attribute an additional sale to a change in timing. Longer follow-up helps detect that shift, although it increases the chance that other campaigns influence the result. A trial needs to define that horizon before examining the data.

The advantage of combining these services may arise when an internal experience reveals needs that can later be offered to other customers. Amazon announced a shopping assistant for other retailers in May, supported by Bedrock. The offering shows a possible commercial route. Each retailer must supply its catalogue and define how it wants to serve customers. Adoption of the external product cannot be inferred from the number of users of Amazon’s own shopping assistant.

## From search to a purchase decision

Amazon introduced Rufus as a shopping assistant and renamed it Alexa for Shopping in May 2026. The company describes an experience in its app and website that combines catalogue information, reviews and conversational context. It also describes price tracking and automatic purchasing under conditions chosen by the customer. Availability of each feature can depend on the market and product. [Amazon · Alexa for Shopping](https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant)

{{ include_html("snippets/analisis-de-empresas/sp500/amazon/avisos.html", anim_shell="on") }}

In October 2026 Amazon said more than 400 million customers had used Alexa for Shopping over the previous twelve months. Its announcement mentions more than one hundred new actions and growth of over eight times in the number of customers using agentic features since the start of the year. Another quarterly communication puts year-on-year interaction growth at 570%. These measures use different periods. [Amazon · Alexa for Shopping, October](https://www.aboutamazon.com/news/retail/alexa-for-shopping-new-capabilities)

The user figure indicates reported reach. It does not show how many people purchased because of the assistant or how many would have purchased anyway. Interaction growth can come from more users, greater frequency or new features. One person can have several conversations. Estimating incremental effect requires comparable groups and a stable definition of the event being observed.

## What a coffee maker shopper checks

In the illustrative coffee machine case, the assistant can bring together dimensions and explain differences between models. The customer needs to check the available space and delivery terms. An answer that omits an important measurement can lead to a purchase that is later returned. The team should therefore follow the journey through delivery and the return window alongside measuring response speed.

A trial can assign eligible sessions to the usual search experience or one that includes the assistant. Assignment should prevent the same customer from constantly changing groups. Exposure, query, purchase and return need to be recorded over a common window. It also helps to distinguish categories with clear specifications from those where preferences are harder to structure.

Economic results depend on the margin of additional purchases, the cost of serving conversations and returns. A recommendation may shift a purchase between products without increasing total spending. If the chosen product has lower margin or needs more support, the effect can be negative even as conversion rises. Evaluation needs to observe that mix and the later costs.

Availability can change between the question and the purchase. A useful answer requires price and delivery information to remain valid when the customer decides. If the customer compares two models, the interface should allow inspection of relevant specifications and correction of a mistaken interpretation. Catalogue changes and products with incomplete data deserve separate review.

There are two evaluation questions. The first is whether the assistant helps resolve the stated need. Review of answers and follow-up surveys can test it, with the limitation that respondents may differ from people who leave. The second is whether it changes the commercial outcome. That requires retained purchases and incremental contribution. A positive satisfaction result can coexist with a small commercial effect.

An answer about a product can draw on different sources. Reviews reflect individual experiences and can contain contradictions. The team needs to check that a claim about a feature matches the correct product listing. When information is missing, asking for clarification may be more useful than giving a definitive answer. The quality indicator should include these cases and later corrections. A sample of conversations that ended without purchase can reveal whether the assistant helped rule out an unsuitable product or simply failed to answer.

Amazon also attributed nearly &#36;12 billion in incremental sales to its shopping assistant in 2025 and said conversational sessions converted at 3.5 times the rate of keyword search. These are commercial claims. The publication does not detail the comparison design or the margin after returns and service costs. People who open a conversation may have greater purchase intent from the outset. To assess economic contribution, the team would need the methodology, follow-up period and differences between eligible groups before exposure. [Amazon · reported shopping impact](https://www.aboutamazon.com/news/aws/aws-agentic-shopping-assistant-retailers)

## An order counts if it stays

Amazon brings Rufus and Alexa+ together in Alexa for Shopping and says Rufus helped more than 300 million customers research, compare and buy in 2025. Reach does not show how many purchases were incremental or retained. [Amazon, Alexa for Shopping](https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant)

{{ include_html("snippets/analisis-de-empresas/sp500/amazon/umbral-operativo.html", anim_shell="on") }}

A recommendation can lead to an order that is later cancelled or returned. The initial purchase shows activity, not that the answer helped the customer choose well. In a laptop comparison, advice that omits memory, size or compatibility may speed up a click and increase later returns. The retailer’s useful outcome is a retained purchase with margin after serving the customer.

Amazon describes Alexa for Shopping as combining Rufus and Alexa+, with search questions, comparisons, price history, carts and scheduled purchases under customer instructions. The company says Rufus helped more than 300 million customers in 2025 research, compare and buy. That is reported reach, not incremental conversion or the net quality of purchases. [Amazon, Alexa for Shopping](https://www.aboutamazon.com/news/retail/alexa-for-shopping-ai-assistant).

The chart proposes following one hundred eligible sessions that received a recommendation. It holds initiated orders at thirty to isolate cancellations or returns within a thirty-day window. At a hypothetical 10% loss rate, twenty-seven orders remain. At 20%, twenty-four remain. At 30%, only twenty-one do. This example does not reflect Amazon data or a real category’s return rate.

A test should distinguish sessions exposed, recommendations viewed, items added, paid orders, cancellations and returns. One customer may open several conversations or buy again, so the denominator must be defined as a session, shopper or order and held constant in both groups. To estimate incremental impact, eligible customers would be assigned to regular or assistant-supported search, without switching groups during the period.

The decision does not end when the item is kept. Compare margin after discounts, fulfilment, support and inference cost, as well as questions caused by incorrect specifications. Categories involving size, compatibility or a specific use deserve longer review because a recommendation may miss a decisive preference. Orders shifted from tomorrow to today are not necessarily new sales either. A longer window helps detect that calendar effect.

The thesis would strengthen if the assistant increases retained orders per hundred eligible sessions while keeping returns, complaints and cost per order within the limit. If initiated orders rise but the share retained after thirty days falls, the team should improve explanation and comparison quality before expanding purchase automation. Amazon’s reported reach does not settle that question.

## On AWS, capacity that must produce work

AWS offers compute, storage and other services to external customers. Its acceleration options include EC2 Trn3 UltraServers with Trainium3 chips and the Neuron software stack. The documentation describes configurations of up to 144 chips per UltraServer. The maximum configuration does not determine the right capacity for a particular application. [AWS · Trn3 UltraServers](https://aws.amazon.com/ec2/instance-types/trn3/)

A team serving a model must decide which components run the model and which receive requests, store data and record errors. Changing accelerators can require library adaptation and result validation. Integration consumes engineering time even if little of the main code changes. A test should hold model, precision, context length and latency target constant.

Amazon said in October that demand for its custom chips continued to grow and that customers using its silicon had saved over &#36;2 billion in the quarter. The figure comes from the CEO. The comment does not publish the distribution of savings or the full cost of each migration. It cannot be applied to all AWS revenue. [Amazon · Q3 CEO commentary](https://www.aboutamazon.com/news/company-news/amazon-custom-chips-demand-q3-2026-earnings)

Trn3 documentation compares performance with Trn2 using published maxima. Memory and connectivity differences can help some workloads. A hardware maximum cannot establish the saving for an application. To test it, measure how many requests meet the service target and the cost of reserved hours, including hours left idle.

The customer can retain an existing instance, move to another EC2 family or use a managed service such as Bedrock when the model and terms fit. A managed service can reduce operating effort. In return, the customer needs to review usage prices, model availability and configuration limits. The choice depends on demand variability and who owns operations.

A gradual migration makes it possible to compare results before committing all capacity. The team can keep part of the traffic on the previous platform, review differences and record integration errors. The comparison must include the cost of running both systems. If the new platform needs more reserve capacity to meet latency targets at peaks, that cost changes the expected saving.

An integration example would be moving a request-classification service to a different instance. The team retains a reviewed set of cases, measures errors and compares the latency distribution with the previous platform. If the new platform needs to group requests to use hardware efficiently, the wait to form groups can harm urgent cases. The decision might be to retain a fast route and use another for less time-sensitive work.

Service terms matter alongside the hourly price. Reserved capacity may lower unit price in exchange for a usage commitment. On-demand capacity allows consumption to vary, with different availability at periods of high demand. To decide, the team can test a normal working week and a peak period using the same set of requests.

Cost per request also depends on the application architecture. A short query may require few resources while a long one occupies capacity for longer. Comparing only the number of requests can hide changes in the mix. Record duration, processed volume and retries alongside the accepted-job rate. The economic unit should retain the service criterion that matters to the customer. If the share of long requests rises, cost can increase even when each type becomes more efficient.

## Accounts and investment

{{ include_html("snippets/analisis-de-empresas/sp500/amazon/escala.html", anim_shell="on") }}

In the third quarter of 2026 Amazon recorded net sales of &#36;201,944 million, compared with &#36;180,169 million a year earlier. AWS contributed &#36;45,984 million against &#36;33,006 million. AWS operating income was &#36;17,773 million against &#36;11,434 million. The company rounded quarterly AWS sales to &#36;46,000 million and reported growth of 39.3%. [Amazon · Q3 2026 results](https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/default.aspx)

AWS operating margin calculated from those figures rises from about 34.6% to 38.7%. It is a ratio of segment operating income to sales. It does not measure the profitability of Trainium or a specific model. The segment note explains that much of the infrastructure cost is allocated to AWS based on usage. Allocation methods matter when interpreting margins.

In 2025 Amazon recorded sales of &#36;716,924 million and AWS sales of &#36;128,725 million. AWS operating income was &#36;45,606 million. The full year provides a different base from quarterly data. Compare equivalent quarters to describe recent change and use the full year to understand the scale of the business. [Amazon · 2025 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm)

Cash capital expenditures were &#36;75,900 million in Q3 2026 against &#36;34,200 million in Q3 2025. For nine months they reached &#36;172,200 million against &#36;89,900 million. Amazon describes investment in technology infrastructure, mostly to support AWS growth, and in fulfilment capacity. These are group figures. They cannot be attributed entirely to AI or Trainium. [Amazon · Q3 2026 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)

{{ include_html("snippets/analisis-de-empresas/sp500/amazon/capital-publicado.html", anim_shell="on") }}

For the twelve months to September 2026 operating cash flow was &#36;168,300 million. After subtracting &#36;210,657 million of property and equipment purchases net of sales and incentives, free cash flow was negative &#36;42,357 million. A year earlier it was positive &#36;14,788 million. Amazon defines this non-GAAP measure and warns that it does not represent all cash available for discretionary spending. [Amazon · cash flow reconciliation](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)

The balance sheet shows net AWS property and equipment of &#36;313,009 million at the end of September 2026, against &#36;190,055 million in December 2025. This is a carrying amount after depreciation and other movements. It is different from cash spending during the period. Assessing returns on new facilities would require the service-start schedule, utilisation and economic life.

Reading cash flow requires distinguishing investment, expense and assets. Buying equipment creates a cash outflow that can precede availability. Depreciation spreads its accounting cost over estimated useful life. A facility can increase assets before contributing revenue. Quarterly margin and free cash flow can move in different directions without contradiction.

Amazon also reported approximately &#36;578 billion of unfulfilled performance obligations at the end of September 2026 for contracts originally longer than one year, primarily AWS. Their weighted average remaining life was 6.1 years. Recognition depends on usage and contractual performance. The amount does not equal next quarter’s sales and cannot establish equipment utilisation. [Amazon · segment obligations](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)

AWS accounts include more services than AI infrastructure. Growth in databases, storage and other products can affect segment sales. Establishing the contribution of custom chips would require a further breakdown of revenue and costs. Public data allows the segment to be measured while leaving attribution by technology open. The same applies to the retail assistant. North America and International results include many activities, so changes in segment income cannot be assigned to shopping conversations.

## Two economic tests

In retail, suppose there are 1,000 eligible queries in comparable groups. After adjusting for exposure differences, the assistant generates eight additional purchases that customers keep. Each contributes &#36;12 after variable product and delivery costs. Incremental benefit is &#36;96. If serving and reviewing conversations costs an additional &#36;120, the balance is −&#36;24. This example is hypothetical.

{{ include_html("snippets/analisis-de-empresas/sp500/amazon/coste.html", anim_shell="on") }}

Ten additional purchases would cover the &#36;120 cost. With fifteen, contribution totals &#36;180 and the balance is +&#36;60. The threshold depends on actual margin and returns. If the cost of handling difficult queries rises or margin per purchase falls, more retained purchases are needed. The calculation must include the cost of queries that do not end in a purchase.

Attribution requires controlling for promotions, availability and price changes. Comparing people who choose the assistant with those who never open it can confuse prior interest with the tool’s effect. Random assignment among eligible customers and a sufficient observation window can estimate incremental impact. Complaints and information errors also deserve review.

## The cost of moving work to another platform

For AWS, suppose a workload produces 10,000 accepted jobs per month. The usual platform costs &#36;30,000 a month including capacity and operations. The new one costs &#36;24,000 at the same volume, quality and latency. Recurring savings are &#36;6,000. If migration costs &#36;30,000 once, simple payback is five months, without financial discounting.

If the new platform costs &#36;27,000 a month, savings fall to &#36;3,000 and payback extends to ten months. At &#36;32,000, monthly spending rises by &#36;2,000 and operating savings provide no payback. The result depends on usage and integration cost. These are hypothetical figures, not AWS prices or actual customer results.

The test should include idle capacity, transfers, support and validation work. When some jobs fail, their cost remains even though they do not count as accepted outcomes. Payback assumes constant savings and sufficient demand throughout the period. If the project ends before five months, even the first scenario can destroy economic value.

The retail example can be tested across categories. An expensive product may offer greater contribution and also a greater cost when returned. A frequently purchased item may be bought anyway without assistance. If their weights change, an aggregate conversion rate can hide an unfavourable outcome in one category. A comparison with constant weights helps interpret the average.

For the AWS workload, payback can be extended to include an initial exit cost or commitments that remain after migration. If the previous platform cannot be cancelled for three months, effective savings begin later. A monthly schedule of inflows and outflows identifies when the outlay is recovered. Simple payback assumes earlier costs disappear on the expected schedule.

Uncertainty can be represented with a range of utilisation levels and another for the cost of errors. A cautious scenario assumes fewer jobs and more human reviews. Another keeps volume steady and reduces retries. Applying the same rules to both scenarios reveals which variable drives the balance. If a small change reverses the result, expanding the sample may be more valuable than committing capacity immediately. The horizon matters when a contract continues after the project ends.

## Who authorises the move from basket to order?

Alexa for Shopping expands Rufus from answering catalogue questions to executing shopping tasks. Amazon says the assistant can compare options, check up to a year of price history, build a cart and buy when a target price is reached. In October it reported that more than 400 million customers had used it in the prior 12 months and customer interactions were up 570 percent year over year. Those figures show reported reach, not a conversion lift or usage frequency per shopper ([Q3 2026 company preview](https://www.aboutamazon.com/news/company-news/amazon-q3-2026-earnings-preview)).

The product decision is to keep the assistant connected to Amazon inventory, customer history and checkout, then extend it to text. In the messaging experience, Alexa searches products, suggests alternatives, adds items and can complete a purchase with customer approval. It also remembers preferences such as vegan options. That continuity removes steps between intent and cart, but creates an attribution risk. An order increase could come from reminders, discounts, availability or the agent. Amazon says an interaction can continue across messages, the app, website and devices, which makes it important to record the channel that started each task ([shopping by text](https://www.aboutamazon.com/news/retail/alexa-for-shopping-text-to-shop)). On Echo Show, a shopper can return to visual product details, reviews and photos and complete an order by voice or touch, an alternative that preserves explicit product review ([visual shopping on Echo Show](https://www.aboutamazon.com/news/devices/echo-show-alexa-plus-shopping)).

In the [February 2024 Rufus beta](https://www.aboutamazon.com/news/retail/amazon-rufus), shoppers could ask what to look for when choosing a product. Control over the next step has since changed. [Amazon’s account of the architecture](https://www.aboutamazon.com/news/retail/amazon-rufus-ai-assistant-personalized-shopping-features) describes Bedrock and a mix of proprietary and third-party models drawing on catalogue information, reviews and questions. A sound recommendation can still lead to the wrong order if the variant changes on the way to the cart. In the [Instinct integration](https://www.aboutamazon.com/news/retail/amazon-instinct-alexa-for-shopping) shoppers discover items outside the store and return to Amazon to pay. That handoff gives the retailer a place to check where a size went missing or a seller changed.

The commercial counterfactual is current search and recommendations without autonomous purchase. Amazon’s usage guide also describes price alerts and recurring tasks, capabilities that can change repeat purchases even without better answers ([assistant usage guide](https://www.aboutamazon.com/news/retail/how-to-use-amazon-shopping-ai-assistant)). A useful evaluation would compare equivalent cohorts with the assistant enabled and disabled, measuring incremental conversion, returns, cancellations, basket value, margin, unintended purchases and inference cost. Available usage figures do not reveal those net outcomes. If orders rise while margin or satisfaction falls, automating checkout would not be an economic improvement for Amazon or a better decision for the customer.

## Governance and limits of the thesis

In retail, product teams should define when an answer is useful and when clarification is needed. The customer retains control over the purchase and its conditions. Changes in price or availability can invalidate an earlier recommendation. Evaluation should record catalogue errors and requests for help alongside purchases and returns.

{{ include_html("snippets/analisis-de-empresas/sp500/amazon/resultado.html", anim_shell="on") }}

In AWS, the workload owner defines quality and latency. Procurement checks capacity commitments and operations measures use, failures and recovery. Security teams review permissions over data and models. The ability to change platforms has a cost worth quantifying before entering long reservations.

Infrastructure expansion has timing risks. A facility may require power, land and equipment before billing customers for services. Capacity can enter operation after demand has changed. The quarterly report describes future performance obligations, primarily related to AWS, whose recognition depends on usage and contractual performance. They are separate from sales already recognised.

Long-term commitments can improve commercial visibility while leaving future margin uncertain. Utilisation and operating cost determine what remains after service delivery. Depreciation spreads asset cost over its estimated life. Changes in useful life or equipment mix can affect operating income without changing the initial cash outlay.

Our interpretation through 2028 is that Amazon can benefit from its commercial and technology scale if investment becomes utilised services and useful results. The thesis gains strength with incremental retained purchases and workloads that cost less after migration. It weakens if conversations do not change decisions, returns rise or contracted capacity remains idle.

An intermediate scenario combines AWS growth with cash pressure from investment. Revenue can rise while free cash flow falls during construction. Distinguishing productive investment from excess capacity requires observing utilisation and margins over several periods. Shopping users and AWS sales cannot be added into one return measure.

Decisive evidence would be a retail comparison with attribution and returns, alongside cost per accepted job on AWS after all migration costs. Current disclosures show adoption, scale and investment. They support the test and its thresholds while leaving the incremental benefit of each application open.

Risk control requires conditions for stopping expansion. In retail, a rising rate of incorrect answers may justify reviewing categories even if conversion rises. In infrastructure, persistent latency misses may require more reserved capacity or routing some traffic back to the previous platform. Both responses have costs that belong in the evaluation.

Review should retain owners and dates. A product team can review answer quality while another measures cost per query. In AWS, operations observes availability and finance compares spending with utilisation. If the model, price or cost allocation changes during a trial, the change needs to be documented before attributing the difference to silicon or the assistant.

Capacity commitments and capital spending can grow before the outcome is visible. A periodic review should compare service-start dates with actual demand and maintenance costs. If demand is delayed, postponing an expansion may be reasonable. If reservations are used consistently, the team can justify further investment with operating evidence. The review should also retain the cost of an exit or a change in supplier, since a favourable initial price may depend on a long commitment.
