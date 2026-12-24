---
title: Jio Platforms · The cell that fills up after the match
seo_title: Jio Platforms · The cell that fills up after the match
description: Jio served 524.4 million customers in March 2026. Fans leaving a stadium illustrate the challenge of using AI to allocate network capacity.
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- In March 2026 Jio’s operator had 524.4 million customers.
- Over the year data traffic rose by about 31%.
- The company also uses JioBrain to allocate capacity on its network.
---

# Jio Platforms · The cell that fills up after the match

**Research cut-off · 22 December 2026**

A match ends and thousands of people leave at once. Some request a ride and others send a video. The cell at the exit receives more requests than it can serve. Two streets away there is spare capacity. A dashboard showing the average load across the area might still be green.

The stadium is a hypothetical example for understanding JioBrain. In its [2026 draft prospectus](https://myjiostatic.cdn.jio.com/cms/assets/iv3/Jio%20Platforms%20Limited%20-%20DRHP.pdf#page=192) Jio Platforms explains how it uses this AI platform to find anomalies in real time and anticipate network problems. The filing lets us follow the decision from national scale down to the load on one cell.

{{ include_html("snippets/analisis-de-empresas/apac/jio-platforms/salida.html", anim_shell="on") }}

## Traffic grows faster than the customer base

Jio Platforms combines connectivity services and digital applications in India. Its licensed operator, Reliance Jio Infocomm, ended March 2026 with 524.4 million customers, up from 488.2 million a year earlier. Over the same financial year Jio Platforms’ [consolidated operating revenue](https://myjiostatic.cdn.jio.com/cms/assets/iv3/Jio%20Platforms%20Limited%20-%20DRHP.pdf#page=119) rose from ₹1.28 trillion to ₹1.47 trillion.

{{ include_html("snippets/analisis-de-empresas/apac/jio-platforms/escala.html", anim_shell="on") }}

The customer base grew by 7.4%. Annual data traffic increased 30.8% from 184.5 billion to 241.4 billion gigabytes. Monthly usage per customer in the final quarter rose from 33.6 to 42.3 GB. The measures cover different windows. The first is a year-end snapshot, the second adds up twelve months and the third uses average customers during the quarter.

{{ include_html("snippets/analisis-de-empresas/apac/jio-platforms/trafico.html", anim_shell="on") }}

The [2025–26 Reliance Industries annual report, PDF page 10](https://www.ril.com/reports/RIL-Integrated-Annual-Report-2025-26.pdf#page=10) expresses Jio network traffic in a different unit. It reports over 241 exabytes and the same 30.8% increase. In decimal units, 241.4 billion gigabytes equal 241.4 exabytes. These are two presentations of the same volume. Reliance is the parent, so adding this traffic to that of its digital operations would also double-count activity in an estimate of the Indian market.

For the engineer covering the stadium, an annual total is still too broad. Two networks moving the same amount of data each year could need very different equipment if customers concentrate their requests into a few minutes. At the final whistle many people turn from the scoreboard to transport apps, messaging and maps at once. I would want to know how many of those requests finish while someone still needs a ride.

## How the load is shared

The company describes two mechanisms in its [network overview](https://myjiostatic.cdn.jio.com/cms/assets/iv3/Jio%20Platforms%20Limited%20-%20DRHP.pdf#page=192). It can adjust antenna tilt remotely to change the area served by each cell. It also uses JioBrain to spot unusual behaviour. The [strategy section](https://myjiostatic.cdn.jio.com/cms/assets/iv3/Jio%20Platforms%20Limited%20-%20DRHP.pdf#page=195) lists capacity allocation and fault prediction among the decisions it automates.

Aayush Bhatnagar, Jio Platforms’ chief innovation officer at the time of the filing, led network technology development and automation through JioBrain. His [profile in the filing](https://myjiostatic.cdn.jio.com/cms/assets/iv3/Jio%20Platforms%20Limited%20-%20DRHP.pdf#page=268) connects the two roles. Interpreting a spike in traffic requires knowing which equipment can absorb it.

{{ include_html("snippets/analisis-de-empresas/apac/jio-platforms/reparto.html", anim_shell="on") }}

## Who decides to move coverage?

Detecting a deviation and changing a network configuration are different decisions. The stadium illustrates why. If a fixture has been on the calendar for months, staff can prepare for the crowds leaving. The value of real-time anomaly detection lies in what departs from that plan. A closed gate, for instance, might divert supporters to a street that usually stays quiet.

To isolate the model’s contribution, I would compare the response with the plan the team would already have prepared for a match of that size. Record when the first sign of congestion appeared, when it reached the network manager and when the configuration changed. The filing identifies monitoring and adjustment capabilities. It does not establish that a specific detection alone authorises an antenna adjustment.

A recommendation arriving after the crowd has left may have diagnosed the problem correctly and been worthless for that match. It could still improve the plan for the next one. I would account for those benefits separately to keep better planning from being presented as an instantaneous intervention.

## The test is one street over

Back at the stadium, imagine two cells with room for a hundred units of load each. The first receives 130 and the second 50. Average utilisation shows 90% even though the first lacks resources for thirty units. If forty can move to the second, both end up at ninety. That calculation assumes coverage and radio conditions allow it.

{{ include_html("snippets/analisis-de-empresas/apac/jio-platforms/vecinos.html", anim_shell="on") }}

[Jio’s map](https://www.jio.com/selfcare/coverage-map/) approximates outdoor coverage. [The operator also explains](https://www.jio.com/help/faq/mobile/jio-true-5g/about-5g/what-happens-if-i-move-from-5g-coverage-area-to-4g-coverage-area/) that a handset can move from 5G to 4G without user intervention. When a phone disappears from 5G connections outside the stadium, several explanations fit. The fan might have crossed the street, finished the video or continued watching on a different access network.

[Jio Cognitive Platform’s product description](https://www.jio.com/platforms/offerings/automation-ai-ml-platforms/jio-cognitive-platform/) discusses analysing subscriber voice and data experience separately. For the match I would request two aggregate series by area and time window. One would track video sessions continuing through the switch. The other would track dropped calls. If the first recovers while the second worsens, the team must decide how much of one service it is willing to trade for the other. The product description alone leaves that decision open.

## When another antenna is still needed

Change just one assumption. The second cell receives 90 units instead of 50. Combined demand rises to 220 against capacity of 200. Even a perfect allocation leaves twenty units unserved at that instant. The system might distribute waiting time more effectively, but it would be premature to remove a capacity upgrade from the budget.

To assess the investment I would distinguish occasional peaks from periods when both cells are full almost every day. In the first case, ask what it costs to prepare for each event, maintain the model and respond to alerts. In the second, compare that recurring expense with the cost of adding capacity. I would count deferred investment only if an actual project with a cost and a date could be postponed while maintaining the agreed service level.

I would compare matches with similar attendance and measure the slower response times on both streets. If fans can order their rides sooner at the cost of slowing down connections for residents, what has the area gained overall?

## Traffic moving with the crowd

The KDDI trial reported by [Samsung Electronics](https://www.samsung.com/global/business/networks/insights/press-release/0629-samsung-and-kddi-successfully-complete-ai-powered-network-optimization-trial-on-commercial-5g-standalone-network-in-japan/) offers another setting for interpreting network averages. After a match some spectators head to the station and others to the car park. A change improving stadium downloads could arrive late on the platform. I would follow the route by zone and minute using aggregate data.

## Savings on match days

A carrier can reinforce cells temporarily or pay for manual tuning. To isolate automatic allocation I would hold physical reinforcement constant. Savings in the chart cover only engineering work billed separately during the season.

{{ include_html("snippets/analisis-de-empresas/apac/jio-platforms/contraste-economico.html", anim_shell="on") }}

With fifteen matches the system needs eight hours saved per game. If just five get busy enough to save work, each would need to free twenty-four hours across teams. Counting matches as equal opportunities would inflate the market.

## The resident who never bought a ticket

Operations would monitor residential connections in donor cells. I would compare interruption duration and the slowest sessions with evenings without matches. If the stadium gains at the neighbourhood’s expense, I would cap transfers and reconsider physical reinforcement.
