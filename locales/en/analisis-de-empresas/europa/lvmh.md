---
title: "LVMH · Preparing a conversation and discovering a product"
seo_title: "LVMH · Preparing a conversation and discovering a product"
description: "How Tiffany and Sephora use customer and product data to prepare for conversations and help shoppers discover products at LVMH."
lang: en
date: 2026-12-03
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
  - navigation
video_takeaways:
  - "Each fashion house keeps its customer data separate."
  - "Sephora’s pilot offered recommendations and left checkout for a later phase."
  - "Returns affect the margin on each sale."
---

# LVMH · Preparing a conversation and discovering a product

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/laboratorio.html", anim_shell="on") }}

A Tiffany adviser has an appointment that afternoon. The customer bought a piece several months ago and may be looking for a gift. Before the meeting, she reviews the available history and considers what else it would make sense to show. An automated suggestion might save time searching. It might also distract her with a piece the customer ruled out in an earlier conversation. This hypothetical scene raises a specific question. How much work remains when the system has made a recommendation?

In another city, someone asks about beauty products in a digital conversation. They may receive options from Sephora, compare alternatives and decide whether to buy. The channel could attract someone who would never have opened the retailer’s app. It could also move a purchase that would have happened elsewhere. For the brand, the value depends on what happens after the recommendation and how much margin remains when the transaction is complete.

LVMH brings both problems together. At Tiffany, a person remains in charge of the conversation and uses data to prepare for it. At Sephora, discovery can begin on an external platform. As at 21 December 2026, there is evidence of both approaches, at different stages of deployment. The economic question is which part of the service improves and what cost each journey adds. [Interview with LVMH’s CIO][cio] · [Sephora pilot][sephora]

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/recorrido.html", anim_shell="on") }}

## The economics of a customer relationship

LVMH recorded €80.807 billion in revenue in 2025 and €17.755 billion in profit from recurring operations. The corresponding margin was 22.0%, compared with 23.1% in 2024. At year-end the group comprised 75 maisons and 6,283 stores. Of those stores, 2,242 were Sephora. These figures describe the commercial group and one particular network. Neither tells us how many stores use an AI assistant. [2025 registration document, key figures and retail network][urd]

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/tiendas.html", anim_shell="on") }}

The scale helps explain the interest in funding a shared technology foundation. Investment in data access, tools and controls can serve several brands. Adapting that foundation to a jewellery conversation may cost a different amount from keeping a beauty catalogue available on an external platform. The common budget is justified only if the combined uses cover both the shared costs and those borne by each brand.

The group margin cannot be applied directly to an additional purchase either. It encompasses different businesses, cost structures and markets. A jewellery sale and a beauty basket have different commercial costs. To decide whether a tool should be retained, the relevant figure is the contribution from the particular transaction after the costs that change with it.

The latest accounts provide context for that distinction. In the first half of 2026 LVMH reported revenue of €38.644 billion and profit from recurring operations of €8.691 billion, with a margin of 22.5%. Revenue for the first nine months reached €57.148 billion, up 2% organically and down 2% on a reported basis. Watches & Jewelry grew 8% organically and Selective Retailing 6%. Both segments contain other brands and channels. Their performance cannot establish sales attributable to the tools described here. [First-half results][h1] · [Nine-month revenue][q3]

## Tiffany · Preparing a recommendation for the conversation

In an interview published in June 2025, Franck Le Moal, LVMH’s chief information officer, dated the construction of the core data platform to 2021 and 2022. He described BigQuery as a central component and explained that the brands kept their data separate. The platform enabled shared services while each maison remained responsible for implementation and support. [Google Cloud interview with Franck Le Moal][cio]

<figure>
  <img src="/assets/images/lvmh/tiffany.jpg" width="1280" height="720" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Tiffany store on Fifth Avenue in New York">
  <figcaption>Tiffany’s store in 2019, before renovation. Appointment preparation takes place before the customer reaches the counter.<br><small><a href="https://commons.wikimedia.org/wiki/File:Tiffany_and_Co_Flagship_(48064047593).jpg">Ajay Suresh · Wikimedia Commons</a> · 2019-06-14 · <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a> · Commons JPEG version</small></figcaption>
</figure>

Tiffany featured as an example of work with agents for advisers. According to Le Moal, the tools can help understand the customer and suggest pieces or offers through the adviser. The person attending the appointment remains responsible for the conversation. The interview describes the approach without quantifying the stores or advisers using it. It also gives no acceptance rate for suggestions or measured effect on sales.

The difference between retrieving information and recommending a piece matters when assessing the work. A record may contain an earlier purchase and a recorded preference. A suggestion adds an interpretation of what might interest the customer today. That interpretation can be useful even if the earlier purchase has little to do with the new occasion. The adviser knows the context of the conversation and can reject a suggestion that the history alone cannot fully assess.

An evaluation would need to observe how long the entire preparation takes. If the system cuts the search from twelve minutes to five but requires another four minutes to check suggestions, the effective saving is three minutes. The comparison should give both methods access to the same history and catalogue. Otherwise, an improvement in data quality could be mistaken for the agent’s contribution.

Some appointments have insufficient history. A new customer may arrive with a precise requirement, and a regular customer may be shopping for someone else. In those cases, past purchases may offer little guidance. It is worth recording how many appointments enter the assessment and why some are excluded. Results drawn only from repeat customers with complete records may be useful for that group and offer little guidance on extending the service across the network.

Preparation quality needs a further check. A quicker appointment may end with a poorer selection or more corrections during the conversation. Saved time has value if service quality is maintained. Reviewing a sample of appointments, alongside the reasons for rejecting suggestions, would help distinguish a relevant recommendation from a superficial match with an earlier purchase.

## A shared platform with separate brands

Google Cloud published an update on LVMH’s generative platforms in July 2025. It reported more than 40,000 monthly users and more than 1.5 million queries. Uses included document analysis and translation. The figures cover global platforms and many kinds of work. The publication does not unambiguously define the period covered by the query count. The June interview contains 1.5 million in its final answer, although its automated summary omits the word “million”. [Google Cloud update, LVMH section][usage]

Monthly users and queries count different activities. Dividing one figure by the other would require knowing the period and population for both. Neither identifies how many queries preceded a Tiffany appointment. One person may ask several questions to complete a task, and several queries may end without a useful decision. Assessing service productivity would require counts of completed appointments and preparation time.

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/avisos.html", anim_shell="on") }}

Separation between maisons shapes the economics of sharing infrastructure. A tool can reuse common components without opening one brand’s customer history to another. Managing permissions, updating catalogues and reviewing answers require ongoing work. When a brand changes its catalogue or service policy, the application needs to reflect that change if suggestions are to remain useful.

Platform costs can be allocated in several ways. If the group already maintains the foundation for other reasons, a decision on an additional agent should consider the expense of adding it. A decision about the whole platform must also include shared infrastructure. The same item can be irrelevant to a marginal decision and decisive for the overall investment. Making that distinction explicit avoids charging an agent for unrelated costs or overlooking costs it needs to operate.

The interview presents the Google Cloud collaboration as part of building the platform. A supplier relationship can accelerate deployment and create dependencies in services, formats and internal expertise. To assess total cost, the owner needs to estimate the work of maintaining integrations and reviewing results as systems change. The sources reviewed do not publish those costs by maison.

## Sephora · From discovery to purchase

On 24 March 2026 Sephora announced a US pilot of its app in ChatGPT. It offered product discovery and recommendations within a conversation. Customers could choose to link their Beauty Insider account for suggestions based on profile preferences. The announcement also described programme benefits such as shipping promotions and samples. In-app payment was planned for future updates. [Sephora’s pilot announcement][sephora]

The announcement mentioned more than 80 million active loyalty programme members worldwide. That community is a potential base for personalised services. The figure spans different markets and does not measure how many people linked their accounts to the US pilot. Voluntary linking introduces another selection effect. Those who agree may already have a closer relationship with the brand than people who prefer to browse without identifying themselves.

In October Google announced Universal Cart in the US for Search and Gemini. Sephora was among the merchants offering simplified checkout experiences. Google described both payment through Google Pay and the option of transferring products to the merchant’s cart to complete the purchase there. The seller retains responsibility for confirmation and customer support. This integration is separate from Sephora’s ChatGPT announcement. [Google, Universal Cart, 15 October][cart]

At VivaTech, LVMH had presented Sephora experiences in ChatGPT and Gemini involving recommendations, selection and purchase. Its description does not date payment activation by integration or market. Google’s announcement gives a specific reference point for Universal Cart. The sources reviewed do not establish an equivalent date for in-app payment in ChatGPT. The distinction matters when measuring conversion, since a transfer to the merchant’s site adds a step and can complicate tracking. [LVMH, VivaTech 2026][viva]

## A recommendation should account for every data point

Sephora announced a US pilot of its app in ChatGPT to help people discover products through curated recommendations. The [pilot announcement](https://newsroom.sephora.com/sephora-app-in-chatgpt-brings-a-new-personalized-beauty-experience/) describes payments and direct checkout as possible future updates, not features already available. It reports no users, conversions or details about what data each system receives. Before measuring purchases, the workflow must decide whether a recommendation can be supported by current, authorized information.

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/umbral-operativo.html", anim_shell="on") }}

A customer query may combine skin tone, preferences, ingredients and budget. The system should distinguish what the person said from what it inferred, then retrieve current product information. If an ingredient detail is missing or pages conflict, an adviser or official source should intervene. The output may be a recommendation, a clarifying question or an abstention. The human decision also covers which data are retained, for how long and whether they can be reused outside the query.

The chart is hypothetical and compares product-data checks per recommendation before it is shown. The unit is checks, not sessions or purchases. A simple query needs category and availability checks. An ingredient question adds composition confirmation. A request involving an allergy and product may require an official source and human review; if evidence is insufficient, the app should abstain. More checks do not prove better conversion, but they make the cost of a safely supported answer visible.

To evaluate the pilot, Sephora would need eligible queries, recommendations shown, follow-up questions, clicks, retained purchases and returns. Those stages need separate denominators. The retailer should also record fields used, sources retrieved, consent, retention and escalation reasons. The announcement gives no such detail and does not prove that personalization increases sales. Attributing a purchase to the conversation requires a comparable group and a window that accounts for returns and purchases that would have occurred through another channel.

Expansion should depend on product evidence and data controls. If a source is outdated, the recommendation stops and a verifiable alternative is offered. If sensitive data are used without justification or clear consent, the case should not be released even if the commercial funnel improves. Evidence that could change the conclusion would be a cohort test reporting quality, retained purchases, channel cost and data actually shared. The pilot demonstrates a discovery route, not a measured commercial return.

## Tiffany · What earlier preparation is worth

Consider a hypothetical test involving 10,000 appointments a year. Usual preparation takes twelve minutes per appointment. With the tool, the initial search and selection take five minutes and review takes another two. Total time falls to seven minutes. If service quality is maintained, the saving is five minutes per appointment, or about 833 hours a year. At €36 an hour, that time is worth €30,000.

Suppose the agent’s incremental annual cost is €24,000. It includes integration attributable to the case, operation, training and quality monitoring. The difference is €6,000 in favour of the tool. These figures are illustrative. The value of time does not necessarily translate into a reduction in payroll. It can provide capacity for more appointments or better service, provided demand exists and the released time can be used.

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/coste.html", anim_shell="on") }}

Break-even is four minutes saved per appointment. Across 10,000 appointments, each minute is worth approximately €6,000 a year at the assumed rate. If review takes two additional minutes and the actual saving falls to three, the value drops to €18,000 and the balance becomes minus €6,000. This sensitivity explains why measuring only the speed of the first response can give a misleading impression.

Cost also changes with coverage. If only 5,000 appointments have a usable history and retain the five-minute saving, the value falls to €15,000. With the same fixed cost of €24,000, the balance would be negative by €9,000. An assessment of deployment should distinguish fixed from variable costs and check whether record quality improves over time. The global count of AI users cannot answer that question.

To turn hours into commercial value, the team would need to observe what happens to the appointment schedule. An adviser who recovers five minutes scattered between appointments may be unable to offer another slot. If the team uses the time to prepare a better service, the benefit may appear in measures of quality or continuity of the relationship. Attributing additional sales requires a separate comparison and enough time to observe subsequent purchases.

## Sephora · Conversion has a cost by channel

Now suppose there are 10,000 eligible enquiries in a conversational channel. In a comparable group without the new experience, 4% of people buy. With it, 5% buy. The difference is one hundred purchases. If each purchase contributes €18 after variable costs, discounts and expected returns, incremental value is €1,800. With €2,000 of additional cost for that volume, the balance is minus €200.

Break-even requires 112 additional purchases, equivalent to 1.12 percentage points across 10,000 enquiries, rounded up to the next whole order. The calculation assumes the same margin per purchase in both groups. If the channel adds discounts, platform charges or returns, the margin difference can change even at the same conversion rate. If purchases are smaller, the tool could increase order numbers while reducing total contribution.

{{ include_html("snippets/analisis-de-empresas/europa/lvmh/compras.html", anim_shell="on") }}

The comparison needs a stable denominator. An enquiry can contain several messages and one person may start several conversations before buying. Counting every message as an opportunity dilutes the rate and allows an interface change to look like a shift in demand. A test could define the unit as an eligible person within a set window, with rules for removing duplicates and attributing purchases across channels.

Attribution matters especially when a customer starts on a platform and finishes on Sephora’s website. A purchase recorded in the final channel may conceal the contribution of the previous one. The new channel may also receive credit for a purchase already decided upon. To estimate the incremental effect, it helps to compare exposed and unexposed groups, follow observable purchases across channels and disclose the share that cannot be linked.

Returns can alter the conclusion weeks later. A recommendation that leads to more orders and more returns requires time for the returns window to close. Realised margin should account for shipping, fulfilment and returns handling. Platform costs must reflect the actual terms of the agreement, which the announcements reviewed do not detail. The €18 and €2,000 in the example are assumptions, not rates published by Sephora.

## Who retains the customer relationship

Tiffany’s service and Sephora’s discovery experience raise different decisions about the commercial relationship. In the first, the adviser can test a suggestion against what they hear during the appointment. In the second, the platform participates when the customer first expresses a need. The brand needs to know what information it receives, what it may use with permission and how much of the subsequent journey it can observe.

Voluntary Beauty Insider linking adds a customer decision. Personalisation depends on the profile containing useful preferences and on those preferences being available for the consented use. Customers who do not link an account may need general recommendations. A direct comparison between the groups could attribute to personalisation differences that already existed in their relationship with Sephora.

Catalogues and availability also shape the service. A suggestion that cannot be bought in the customer’s market adds steps and may generate a customer service enquiry. Keeping prices, stock and delivery terms current has a cost. To assess the channel, the owner needs to observe how often recommendations require correction and how much time is spent resolving exceptions.

The separation of data by maison described by the CIO offers a reference point for governance. Shared infrastructure can support common development and requires clear access boundaries and responsibilities. Public sources do not detail permissions for each case or the full commercial agreements with platforms. A business assessment must recognise those limits before assuming that data available in one place can be transferred to another.

## A test that could change the decision

For Tiffany, a useful comparison would assign eligible appointments to usual or assisted preparation, keeping access to the same history and catalogue. Records would include preparation time, review of suggestions, corrections during the appointment and a consistent measure of service quality. The analysis would separate customers with sufficient history from new customers. It would also account for adviser experience and differences between stores.

The favourable signal would be a persistent reduction in total time with comparable quality and usable value above incremental cost. If the saving disappears when verification is included or subsequent work increases, the case weakens. A high acceptance rate for suggestions can help identify useful applications, although it alone proves neither satisfaction nor additional margin.

For Sephora, the comparison should follow comparable people or groups from enquiry through purchase and the close of the returns window. The central result would be additional margin per eligible person after channel costs. A phased experiment could help where individual assignment is impractical. Campaigns, promotions, product availability and market differences would need to be controlled to avoid attributing a simultaneous commercial change to the assistant.

Higher conversion within the channel could coexist with unchanged total sales if purchases move from the brand’s own website. In that case the result would depend on differences in cost and service. If the test shows new purchases and positive margin even after returns, the case for incremental growth strengthens. If the difference disappears when other channels are included, redistribution becomes the more plausible explanation.

A test should also define in advance when an appointment or purchase is considered complete. If an adviser reviews the selection again the following day, that time belongs to service preparation. If a purchase is cancelled after it has been attributed to the channel, the observed margin must be corrected. Keeping the same criteria throughout the period prevents a change in recording from appearing as a commercial improvement. The company could publish aggregate results without disclosing individual histories, provided it identified exclusions and the uncertainty of the comparison.

## Who keeps the context between a recommendation and a sale

A luxury recommendation can save search time and also narrow a conversation to what the system already knows. LVMH describes Client Development as giving advisers and store managers information about preferences, alongside analytics, AI and clienteling tools. The commercial decision remains what to use during an appointment and what to leave to the adviser’s judgement. [LVMH’s overview of Data and Client Development](https://www.lvmh.com/en/join-us/discover-our-metiers/digital/) presents this capability as support for the relationship, not as a replacement for store teams.

Shared infrastructure also has to coexist with separate brands. LVMH Tech says its Atom platform adapts to each Maison and that Omni-Retail shares processes, code and implementation tools. That may reduce duplicated work, but it does not make catalogues, service rules or permissions interchangeable. [LVMH’s information-systems technology page](https://www.lvmh.com/en/join-us/discover-our-metiers/information-systems-technologies) identifies these components and its focus on data privacy. A personalisation test should preserve separate consent and data availability for each Maison.

The AI for ALL initiative places deployment across many businesses within a commitment to keep people at the centre. That describes corporate direction, not uniform adoption. Before attributing a sale to a recommendation, a team would need to know which clients were eligible, how many received the suggestion and whether an adviser reviewed it. [The AI for ALL update](https://www.lvmh.com/en/news-lvmh/ai-for-all-lvmh-accelerates-its-transformation-through-artificial-intelligence) is a transformation framework, but it does not publish a commercial effect per recommendation.

At VivaTech 2026, LVMH presented projects from several Maisons. CELIA at CELINE is described as an assistant for product knowledge, client services, performance analysis and internal procedures. Louis Vuitton announced a conversational experience in its app. Sephora presented a discovery-to-purchase journey in conversational environments. These are separate cases with their own users, goals and controls. [The 2026 Maisons x Tech Partners portfolio](https://www.lvmh.com/en/news-lvmh/for-vivatechs-10th-anniversary-lvmh-showcases-how-innovation-drives-every-stage-of-its-value-chain) helps avoid treating every announcement as the same pilot.

The 2025 technology showcase also covers a value chain from digitising an object to deploying product assets and supporting logistics. Some initiatives use scanning, computer vision and item data to guide specific tasks. The mechanism matters because a digital representation is useful only when it remains connected to the physical product and inventory data. [The 2025 project selection](https://www.lvmh.com/en/lvmh-x-vivatech-2025/maisons-x-tech-partners) gives product and operational examples, not an economic comparison between brands.

In 2024, the group described AI tools for in-store advisers and immersive experiences built from 3D models. The date makes this an earlier capability reference, not proof that a current function retains the same design or reach. [The Dream Garden at VivaTech 2024](https://www.lvmh.com/en/news-lvmh/lvmh-takes-viva-technology-2024-visitors-into-its-dream-garden) documents that earlier phase and its stated people-centred approach.

A recent Louis Vuitton Head of Data job description assigns functional teams work on segmentation, scoring, high-potential client identification and activation, while leaving campaign execution and commercial decisions with business teams. That distinction is useful when designing a test. A platform can prioritise while a person retains the decision to make contact. [The Head of Data job description](https://www.lvmh.com/join-us/our-job-offers/TP04045) is a statement of responsibilities, not evidence of results or proof that the role has already deployed every capability.

## What to watch through 2028

The 2026 results show organic growth in Watches & Jewelry and Selective Retailing through September. These are commercial signals from broad segments. Other brands’ stores and sales influence the figures. They provide no measure of the effect of Tiffany’s agents or Sephora’s conversational channels. Assessing the applications requires measures closer to the decisions described.

A useful Tiffany report would show eligible and assisted appointments, total preparation time and observed quality. It would add annual cost and explain how released hours are used. At Sephora, the report would distinguish people making enquiries, people buying, returned orders and realised margin. It would also identify the market and the channel where the purchase was completed. These measures would show where service improves and where only the route changes.

The favourable hypothesis is that better preparation allows the same service with less work or better service for existing demand. In beauty, it is that the new channel helps customers discover purchases they would otherwise not make. The alternative explanation attributes activity to the novelty of the channel, promotions or a customer base already closely connected to the brand. Comparable groups and full costs can test both explanations.

For a business reader, the final decision requires two separate calculations. Tiffany needs to establish the value of time after suggestions have been reviewed. Sephora needs to measure the margin from additional purchases after returns and channel costs. LVMH has described the infrastructure and uses, with global activity figures and integration announcements. The specific return remains open until comparisons connect each use to its economic outcome.

[Explore all company analyses](../index.md)

[urd]: https://urd.lvmh.com/en/2025
[cio]: https://cloud.google.com/transform/lvmh-data-ai-platform-interview-franck-le-moal-luxury-gen-ai-louis-vuitton-sephora-dom-perignon
[usage]: https://cloud.google.com/blog/topics/customers/cool-stuff-google-cloud-customers-built-monthly-round-up-july-2025
[sephora]: https://newsroom.sephora.com/sephora-app-in-chatgpt-brings-a-new-personalized-beauty-experience/
[cart]: https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/
[viva]: https://www.lvmh.com/en/lvmh-x-vivatech-2026/maisons-x-tech-partners-2026
[h1]: https://www.lvmh.com/en/publications/accelerating-growth-in-the-second-quarter---solid-first-half-results
[q3]: https://www.lvmh.com/en/publications/continued-growth-in-the-third-quarter-of-2026
