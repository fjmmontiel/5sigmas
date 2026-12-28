---
title: "Meta · What an ad and a resolved conversation measure"
seo_title: "Meta · What an ad and a resolved conversation measure"
description: "How Meta retrieves ad candidates and what it takes to resolve a customer inquiry through a business conversation."
lang: en
date: 2026-12-03
video_date: 2026-12-04
date_modified: '2026-12-27'
hide:
  - navigation
video_takeaways:
  - "Andromeda retrieves candidates before ads are ranked."
  - "Meta reported scoring over a billion candidates per second."
  - "Assessing commercial impact requires measuring conversions."
---

# Meta · What an ad and a resolved conversation measure

{{ include_html("snippets/analisis-de-empresas/sp500/meta/laboratorio.html", anim_shell="on") }}

**Research cutoff:** December 21, 2026.

**Our interpretation.** Meta can improve ad selection and business support. Each journey needs its own test of cost, quality and outcome.

## What changes in each journey

A shop prepares an ad for people looking for a gift. The system receives a request to show an ad and has many eligible ads available. It first needs to retrieve promising candidates quickly. A later, more detailed ranking stage decides which ads compete for display. The advertiser pays under its campaign terms and needs to know whether it obtained sales that would otherwise have been lost.

<figure>
  <img src="/assets/images/meta/meta.jpg" width="1080" height="810" style="width:100%;max-width:1050px;display:block;margin:auto;height:auto" loading="lazy" decoding="async" alt="Meta and 1 Hacker Way sign at the entrance to its Menlo Park headquarters">
  <figcaption>Entrance to Meta’s Menlo Park headquarters in 2022. The image provides corporate context for the analysis of ads and customer support.<br><small><a href="https://commons.wikimedia.org/wiki/File:Meta_Headquarters_Sign.jpg">Nokia621 · Wikimedia Commons</a> · 2022-05-12 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and recompressed</small></figcaption>
</figure>

The same shop may then receive a message. Someone asks whether a size is available and when it would arrive. The business must answer correctly or transfer the case to a team member. A quick answer helps when it resolves the need. If the customer returns because the information was wrong, total cost can rise.

{{ include_html("snippets/analisis-de-empresas/sp500/meta/recorrido.html", anim_shell="on") }}

Meta participates in both journeys through different products. Andromeda retrieves ad candidates. Business Agent helps businesses handle conversations in messaging apps. Their results have different denominators. Candidates scored per second are a technical measure. Cases resolved without repeat contact are a service measure.

The advertiser’s economic decision is to compare the margin from additional conversions with the cost of obtaining them. For the shop using an agent, the relevant measure is cost per resolved query at the same quality level. Meta can earn more advertising revenue while a particular campaign is unprofitable. Messaging use can also grow without reducing human work.

Our hypothesis is that more relevant selection and well-supervised support can improve the relationship between cost and outcome. Testing it requires comparable groups, operating costs and quality limits. Consolidated accounts show the scale of the business, while leaving open how much growth comes from any one tool.

The platform brings together three interests. A person wants useful content without excessive interruption. An advertiser wants sales that justify spending. Meta needs to fund the service and cover infrastructure costs. A decision favourable to one party can hurt another if it increases frequency or reduces relevance.

To analyse the economics, follow the journey from an opportunity to show an ad to a purchase the customer keeps. Each step has different decisions and losses. The number of candidates examined can grow without increasing the number of available opportunities. One person can see several ads and make one purchase. The unit of analysis determines which comparison is meaningful.

In messaging, a small business may receive few contacts overnight and a concentration of queries during working hours. Automation can extend coverage without eliminating staff hours. Value may come from shorter waits or more appointments handled. To value that change, the business needs to identify whether more appointments actually take place and what resources the service consumes.

A platform change can also affect service providers managing campaigns for several shops. They need to explain which part of the outcome comes from selection and which from changes in the offer. If they change the ad, budget and audience at the same time, each decision’s effect will be difficult to identify. A small trial with documented variables makes results easier to interpret before expansion.

## From eligible ads to conversion

Meta documented Andromeda in 2024 as the first stage of personalised ad retrieval. The system narrows a large set of eligible ads to candidates for a later, more expensive ranking stage. Eligibility depends, among other things, on campaign rules. The system must operate within a latency budget that allows the application to load on time. [Meta · Andromeda 2024](https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/) [Meta · Andromeda 2024](https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/)

{{ include_html("snippets/analisis-de-empresas/sp500/meta/avisos.html", anim_shell="on") }}

In October 2026 Meta described a production version that brings index matching, scoring and top-result selection onto the same GPU. The company reported more than one billion ads scored per second in the retrieval pipeline and a 2.4% increase in Facebook conversions attributed to Andromeda since 2025. These are different measures and periods. [Meta · Andromeda 2026](https://engineering.fb.com/2026/10/28/ml-applications/meta-andromeda-next-gen-ads-retrieval-gpu-co-design/)

Pipeline throughput describes candidates processed, rather than ads viewed. The source also describes a compute kernel that reaches another throughput figure when measured in isolation. The distinction between the kernel and the full pipeline matters. Better technical performance can allow more candidates to be examined within the same time, but the commercial outcome depends on which are shown and how people respond.

## Which additional sales an advertiser wins

For a gift shop, an ad’s relevance depends on the offer, price and availability. A campaign may get more clicks by showing a popular item that soon sells out. The advertiser should follow retained purchases and contribution after returns. A click alone cannot establish that the purchase was incremental.

An incrementality test can compare an exposed group with an eligible group that does not receive the campaign, where the design allows it. The conversion window, budget, population and treatment of purchases in other channels need to be fixed. If people in the groups influence one another or receive ads by other routes, that contamination needs to be documented.

Meta’s 2.4% figure describes its aggregate attribution to Andromeda since 2025. The publication does not give the cost and margin of a particular campaign. An advertiser needs to measure incremental conversions against its own objective and budget. An average platform improvement can coexist with negative results in individual categories.

Retrieval limits the set that reaches ranking. If it discards a relevant ad too early, a later stage cannot recover it without querying the wider set again. If it retains too many candidates, ranking takes more work. The design must balance coverage, cost and response time for a changing mix of campaigns.

The engineering publication describes an integrated kernel that reduces data movement between components. It also explains the co-location of index lookup, scoring and result selection. These changes can reduce internal traffic. A full comparison needs resource use per request and latency under production conditions alongside peak throughput of the isolated kernel.

An eligible ad can belong to a campaign with a limited budget. Better selection may redistribute conversions between advertisers or bring spending forward. Analysis should therefore observe outcomes over a sufficient window and control for the available budget. The advertiser needs to know whether additional margin remains after spending and returns, even when attributed conversions rise.

Interpreting a conversion improvement requires knowing the event counted. A visit, a purchase and a retained purchase are different outcomes. The advertiser can choose a window that matches its sales cycle. A gift purchase may take time while replenishment is immediate. One window for both categories can hide relevant differences in the timing of the response.

## Eligible candidates and the ranking set

Meta describes a pipeline that applies eligibility rules, scores ads and returns a top-K set. [Its October 2026 technical post](https://engineering.fb.com/2026/10/28/ml-applications/meta-andromeda-next-gen-ads-retrieval-gpu-co-design/) reports over one billion ads per second, a throughput measure. The ranking decision comes next: which candidates move to the next stage.

{{ include_html("snippets/analisis-de-empresas/sp500/meta/umbral-operativo.html", anim_shell="on") }}

For one user and request, retrieval does not directly choose a conversion. It first applies campaign rules and finds eligible candidates. It then scores relevance and retains a bounded set for ranking and delivery. If that set is cut too early, a useful ad may be excluded. If it is too large, compute and delay rise.

The chart assumes a list of one thousand eligible ads. It changes how many candidates move to ranking. Keeping 50 preserves more diversity and increases downstream work. Keeping 20 reduces load without emptying the selection. Keeping 10 saves more but may remove an opportunity for a relevant campaign. These are illustrative counts per request, not Meta settings.

Throughput per second and candidates per request have different denominators. Meta’s billion-per-second figure describes the aggregate system. It does not by itself prove that an ad is more relevant or causes a purchase. Testing that effect would require random assignment at user or campaign level, with the same ad mix, rules and conversion window.

The team should also record eligible requests, candidates sent to ranking, latency, ad coverage and filtering errors. It should check whether changing top-K systematically excludes smaller campaigns or reduces relevance for particular groups. Policy and targeting limits must be applied before comparing commercial outcomes.

A useful decision weighs compute cost against incremental net conversions, not ads scored. If reducing candidates from 50 to 20 keeps conversions stable and lowers latency, that may be a technical improvement. If 10 reduces conversion or coverage, restore headroom. The article confirms Meta’s reported architecture and throughput but does not publish this per-request comparison.

## From an answer to a resolved query

Meta offered WhatsApp Business features such as quick replies and away messages from 2019. It also introduced catalogues so small businesses could present products. These tools helped organise conversations before a generative agent was introduced. The usual process is an important comparator because it can already resolve repetitive questions at low cost. [Meta · WhatsApp Business](https://about.fb.com/news/2019/04/bringing-the-whatsapp-business-app-to-iphone/) [Meta · catálogos](https://about.fb.com/news/2019/11/introducing-catalogs-for-small-businesses/amp/) · [Meta · sequence learning](https://engineering.fb.com/2024/11/19/data-infrastructure/sequence-learning-personalized-ads-recommendations/)

In June 2026 Meta announced Business Agent and said more than one million businesses were already using it on WhatsApp and Messenger. The tool can answer questions, recommend catalogue products and book appointments. The business decides when a person steps in. Meta also announced expansion to Instagram and a platform for enterprises connecting systems such as Shopify and Zendesk. [Meta · Business Agent](https://about.fb.com/news/2026/06/meta-business-agent/)

A hair salon receives a booking enquiry. The agent can present available options if it has access to the correct calendar. When the customer changes the service or needs an exception, staff must be able to review the request. An appointment confirmed with incorrect details can generate additional calls and occupy a slot another person could have used.

The number of businesses using the tool indicates reported adoption. It does not show how many conversations ended well, how much time each business saved or how many appointments were cancelled. A business that activates the agent and receives few messages has a different service economy from one handling thousands of queries.

Evaluation can start with reasons for contact and measure verified closures, repeat contacts for the same need and handoffs. It should include order or booking errors, supervision time and integration costs. A fixed window allows comparison with the previous process. Transferred cases remain part of the cost even when an employee ultimately handles them.

The timing of handover also matters. If the system tries several answers before transferring a complex case, it may consume time without adding value. Early handover can improve the outcome for those categories. The business must retain the ability to correct information and close a conversation when the customer requests it.

The difference between answering and resolving is visible in a booking. An answer can suggest a time and the customer can accept. Resolution requires the booking to be recorded correctly and visible to staff. If the time was occupied or the service was entered incorrectly, the conversation may reopen even if the system marked it complete.

To measure that journey, the business can link the query to the calendar event and observe later changes. It should limit data use to what is needed to verify the result and apply the relevant access rules. Cases that cannot be linked need sample review. Treating them as resolved would introduce favourable bias.

Customer time matters too. A transfer may reduce staff effort while increasing the person’s wait. If handover preserves context, the customer avoids repeating information. Comparing total duration and contact count can reveal that effect. A cost improvement accompanied by more errors or long waits may warrant limiting the tool to simple questions.

The cost of a handover includes time spent reading the history and the customer’s effort in explaining the issue again. Sample review can check whether a summary preserves enough context. If the business changes its calendar or cancellation policy, the team should identify when the agent’s information was updated and review cases near that change.

## Accounts and their denominators

{{ include_html("snippets/analisis-de-empresas/sp500/meta/escala.html", anim_shell="on") }}

In Q3 2026 Meta recorded revenue of &#36;64,601 million against &#36;51,242 million in Q3 2025. Advertising contributed &#36;63,061 million against &#36;50,082 million. The rest includes other Family of Apps revenue and Reality Labs. Advertising represented about 97.6% of group revenue in the quarter, by our calculation. [Meta · 10-Q Q3 2026](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm)

Meta reported a year-on-year increase of 10% in ad impressions and 14% in average price per ad. These are volume and average-price measures across the Family of Apps. Their combination helps explain advertising growth, although the mix of markets, formats and currencies can also influence it. The entire increase cannot be attributed to Andromeda.

Average daily active people across the family reached 3.64 billion in September 2026, up 3% year on year. Meta estimates unique people from accounts across products, with measurement limitations. The September figure and quarterly impressions describe different periods and units.

Operating income was &#36;12,988 million against &#36;20,535 million a year earlier. Expenses included a &#36;9,890 million charge related to a litigation agreement concerning teens and social media. Meta explained that without the charge operating income would have been &#36;22,878 million. The adjustment shows the charge’s weight while the reported result remains the starting point. [Meta · Q3 results](https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx)

Quarterly capex, including finance lease principal, was about &#36;34,910 million. The company put its annual outlook between &#36;135,000 million and &#36;145,000 million. Investment serves several products and teams. Public accounts do not separate the cost of a Business Agent query or the cost per conversion from Andromeda. [Meta · capex and outlook](https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx)

{{ include_html("snippets/analisis-de-empresas/sp500/meta/capital-publicado.html", anim_shell="on") }}

Operating income and investment follow different schedules. A data center can consume cash during construction and deliver capacity months later. Depreciation spreads an asset’s cost over its estimated life. To assess the return on added capacity, one needs to know when it enters service, how much it is used and what work it produces.

The difference between price and volume can be illustrated with a base-100 index. If impressions rise 10% and average price rises 14%, multiplying 1.10 by 1.14 gives 1.254. The indicative result is 25.4% growth. Published percentages are rounded and the sales mix can vary. This calculation helps explain the scale of growth and does not identify a tool’s causal effect.

Q3 2026 advertising revenue was &#36;63,061 million out of &#36;64,601 million. The remaining &#36;1,540 million includes other Family of Apps revenue and Reality Labs. The categories follow their own accounting criteria. Advertising’s share cannot show how much the company spent on each retrieval system.

In a capacity assessment, finance should distinguish cash outlay, depreciation and operating expense. The &#36;9,890 million litigation charge affected the reported quarterly result. Excluding it produces an adjusted operating result of &#36;22,878 million, useful for understanding that item. Legal risks and future payments remain part of the company’s economic position.

Geographic differences can affect the price mix. An increase in the global average price does not mean every advertiser pays more for a comparable ad. The share of impressions in markets with different prices can change. Campaign cost comparisons should use consistent populations, formats and periods, separating currency effects when relevant.

## Two profitability tests

For advertising, suppose a hypothetical campaign spends &#36;1,000. A comparable design estimates 40 incremental conversions with the usual system and 50 with new selection. If each conversion contributes &#36;30 after variable costs, attributable contribution is &#36;1,200 and &#36;1,500 respectively. After ad spending, the balances are &#36;200 and &#36;500. Cost per incremental conversion falls from &#36;25 to &#36;20.

{{ include_html("snippets/analisis-de-empresas/sp500/meta/coste.html", anim_shell="on") }}

If the new selection produces only 30 incremental conversions, contribution is &#36;900 and the balance is −&#36;100. Break-even is about 33.3 conversions, so at least 34 whole conversions are needed to cover spending. These are assumptions, not Meta results. A change in margin per purchase changes the threshold too.

The comparison requires a method for estimating incrementality. Conversions attributed after a click can include purchases that would have happened anyway. Cost per observed conversion can look favourable while cost per incremental conversion is high. A trial should include statistical uncertainty and later returns.

## The cost of resolving an enquiry

For support, suppose there are 1,000 comparable queries a month. The previous process costs &#36;900 and resolves 600 without another contact in the defined window. Cost per resolution is &#36;1.50. The assisted process costs &#36;1,200 and resolves 750, for &#36;1.60 each. More resolutions occur while unit cost worsens.

If the assisted process resolves 800 queries at the same cost, it matches &#36;1.50 per resolution. At 900, cost falls to about &#36;1.33. Cost includes platform, human time, review and repeat contacts. Unresolved cases still consume resources and remain in the numerator. This simulation also does not describe actual Meta results.

To compare, the business needs consistent query reasons, hours and closure criteria. If easy requests go to the agent and difficult ones to staff, comparing raw rates creates a mix difference. The decision should consider the cost of the full journey and the quality the customer receives.

In advertising, contribution needs to include the variable costs of delivering the product and managing returns. A campaign can generate more orders and less margin if it shifts towards costly items. The comparison should fix the definition of a retained purchase and wait through the relevant return period. If the uncertainty interval includes both losses and gains, expanding the sample may be more useful than reaching a firm conclusion.

In support, cost per resolution depends on how licences and staff time are allocated. A fixed licence can be cheap per query at high volume and expensive in quiet months. Supervision may increase for complex cases. To avoid a misleading average, separate contact reasons and combine results with constant weights.

The examples answer different questions. The advertiser compares incremental contribution with ad spending. The business compares costs for a given service quality. A lower cost per resolution can have value without generating additional sales. If it releases hours that cannot be reassigned or avoided, cash savings may be smaller than accounting savings.

In a support experiment, a closure rule might require that an appointment remain valid after a specified period. In advertising, a rule might require a purchase to be kept after the return window. Both avoid counting premature outcomes. Follow-up costs money and can lose cases, so the team should record the share with complete data and check whether missing observations affect one group more.

## What can an agent promise from a product catalogue?

Meta’s case now extends beyond ad ranking. Muse for Small Business connects professional profiles, Pages, ad accounts and tools such as Shopify or QuickBooks to help find customers and manage work. Meta says the agent will not publish, send or spend without the owner’s approval. That boundary matters because an agent connected to campaigns could read metrics and propose changes, while the publish control prevents a recommendation from becoming irreversible spend without review ([Muse for Small Business](https://about.fb.com/news/2026/09/introducing-muse-small-business/)).

Meta presents its enterprise platform as a way to offer models, agents and infrastructure to companies, naming Muse, Business Agent, Muse API and Muse Code as initial components. That statement describes a product bet, not adoption or outcomes. Muse’s architecture uses a separate virtual machine, a security agent that approves internet access and an action log. In the international rollout, users decide which apps to connect and must approve purchases or sensitive emails. These controls reduce the impact of an error, although they add human steps and do not prove recommendation accuracy or advertising returns ([Meta Enterprise Platform](https://about.fb.com/news/2026/09/launching-meta-enterprise-platform/), [Muse design and secure VM](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/), [Muse controls during rollout](https://about.fb.com/news/2026/11/muse-is-rolling-out-to-more-people-around-the-world-muse-does-the-work-you-stay-in-control/)).

The commercial opportunity appears when business context connects to the team’s tools. Muse can read connected professional analytics and ad accounts, while Meta presents its agents as a route to business operations. Meta has not published a controlled comparison isolating the effect of this connection from human support or existing campaigns. Muse Network adds agent-to-agent coordination while letting people choose who can connect and what data can be shared. That governance will matter if a business delegates customer follow-up to more than one agent ([Muse Network agent coordination](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/)).

A Meta-commissioned survey of nearly 4,000 small business owners across nine APAC markets found that 80 percent felt AI helped them compete. That is a perception survey, not proof of Meta Business Agent performance. The counterfactual should use the same catalogue, budget and query volume with and without automation. Teams should record incremental conversion, acquisition cost, repeat contacts, wrong answers, returns and staff hours, while retaining human approval for sensitive commercial actions. Expansion is justified only if the benefit remains after accounting for incentives, campaign changes and compute costs ([productivity survey and need for guidance](https://about.fb.com/news/2026/10/more-than-three-quarters-of-small-business-owners-say-ai-makes-them-more-productive-but-most-need-more-guidance/), [Meta’s 2026 product and agent summary](https://about.fb.com/news/2026/12/meta-2026-highlights-ai-glasses-data-centers-muse-youth-well-being/)).

## Governance and limits of the thesis

In advertising, the platform decides how to retrieve candidates within campaign conditions. The advertiser controls objectives, budget and offer. To assess the result, they need to distinguish system changes from changes in price, availability and audience. An incrementality test should define who was eligible before exposure and how conversions are observed.

{{ include_html("snippets/analisis-de-empresas/sp500/meta/resultado.html", anim_shell="on") }}

Privacy and individual choices affect available signals. Recommendation systems operate on data whose use depends on permissions and applicable rules. An aggregate result can hide differences between markets and groups. Monitoring should include ad quality, complaints and possible effects of excessive frequency.

In support, the business remains responsible for catalogue data, calendars and commercial terms. The agent needs action limits and a handover route. Error review should distinguish outdated information, incorrect interpretation and integration failure. Each cause requires a different intervention and has an operating cost.

A cautious expansion can begin with frequent questions and compare outcomes with the existing process. The business can set limits for repeat contact, booking errors and waiting time. If those limits are breached, a category can return to human staff while the cause is corrected. Maintaining that alternative also costs money.

Our interpretation through 2028 is that Meta can sustain monetisation improvements if selection delivers incremental conversions and business support resolves more useful cases. The thesis gains strength with repeated tests under comparable budgets and complete service costs. It weakens if growth comes mainly from price, conversions move between campaigns or cases return to human staff.

Public figures establish technical scale, reported adoption and group financial results. The economic comparison still depends on data from each advertiser and business. The useful milestone is an improvement after costs and errors, with consistent quality criteria. Defined tests can verify or refute that result.

The expansion decision needs a review date and named owners. An advertiser can set a maximum cost per incremental conversion based on margin. A business can set limits for errors and repeat contacts before expanding the agent. Meta needs to monitor latency and compute cost while maintaining retrieval quality.

A well-defined test retains a comparison group and records changes in campaigns or catalogues. External conditions can vary during the period. If a product price changes or stock runs out, the change affects interpretation. A useful report shows results by category, uncertainty intervals and cases where the tool failed.

Investment allocation can also change across products. Capacity used for advertising can compete with other uses for training and operating resources. Budgets should identify shared costs and available alternatives. If capacity cost rises faster than incremental benefit, the company can limit expansion even as technical activity continues to grow.

Periodic review can compare the distribution of outcomes with that of the initial trial. When businesses of a different size join or the query mix changes, average cost can vary. The team should check whether improvement holds by category before extending its conclusion. A documented rollback policy helps preserve service when errors arise that the trial did not capture.
