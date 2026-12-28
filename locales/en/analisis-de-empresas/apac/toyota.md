---
title: Toyota · What does it cost to put AI on the fourth line?
seo_title: Toyota · What does it cost to put AI on the fourth line?
description: Two quality colleagues installed three AI models in Miyoshi. What Toyota’s outside quote reveals and how much work another plant would need to repeat.
lang: en
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- An outside quote for three installations exceeded a hundred million yen.
- Toyota says the team completed all three installations within six months.
- Toyota generated 50.68 trillion yen in the year to March 2026.
---

# Toyota · What does it cost to put AI on the fourth line?

{{ include_html("snippets/analisis-de-empresas/apac/toyota/laboratorio.html", anim_shell="on") }}

**Research cut-off · 22 December 2026**

A quote of more than a hundred million yen to put three AI models on a factory floor. Two colleagues in quality control who decide to try it themselves. And a question for the next Toyota plant. How much of the work can another team reuse?

The story began in 2018 at Miyoshi in Japan. Masaya Furutani and Manabu Okuyama were asked to explore what AI could contribute. According to Toyota’s account published on 3 April 2026, the team reached its goal of three factory deployments within six months. The outside quote exceeded one hundred million yen. The story leaves the cost of the internal work undisclosed. [Toyota Times interview with the project team](https://toyotatimes.jp/en/spotlights/1091.html).

{{ include_html("snippets/analisis-de-empresas/apac/toyota/presupuesto.html", anim_shell="on") }}

That quote invites a quick calculation. Dividing by three gives more than 33 million yen per deployment. If a substantial part of the cost went into setting up a common environment, a fourth installation might be much cheaper than the average. If each station needs different cameras, connections and checks, the advantage narrows.

## The scale of a year at Toyota

Toyota makes and sells vehicles and provides financial services. In the year ended 31 March 2026, consolidated vehicle sales reached 9,595,000 units, up 232,000 from the previous year. Japan accounted for 2,082,000 units and sales outside Japan for 7,513,000. These are the units the group reports in its consolidated results. [Toyota financial summary, units sold and scope](https://global.toyota/pages/global_toyota/ir/financial-results/2026_4q_summary_en.pdf#page=6).

Sales revenue rose 5.5%, from 48.04 trillion to 50.68 trillion yen. Operating income moved in the opposite direction. It fell 21.5%, from 4.80 trillion to 3.77 trillion yen. Dividing operating income by unrounded revenue gives an operating margin of about 10% in the earlier year and 7.4% in the later one. [Consolidated figures for both years](https://global.toyota/pages/global_toyota/ir/financial-results/2026_4q_summary_en.pdf#page=2).

{{ include_html("snippets/analisis-de-empresas/apac/toyota/cuentas.html", anim_shell="on") }}

Automotive operations earned 2.78 trillion yen in operating income, down 29.5% from the previous year. Financial services posted a 24.6% increase to 851.7 billion yen. To assess a change in plant quality control, I would start with the cost of inspection and the parts that need a second check. Movements in financial services are far removed from that decision. [Segment results](https://global.toyota/pages/global_toyota/ir/financial-results/2026_4q_summary_en.pdf#page=7).

{{ include_html("snippets/analisis-de-empresas/apac/toyota/segmentos.html", anim_shell="on") }}

### What the accounts actually show

In its [March 2026 results presentation](https://global.toyota/pages/global_toyota/ir/financial-results/2026_4q_presentation_en.pdf#page=29), Toyota puts capital spending at ¥2.39 trillion, up from ¥2.13 trillion a year earlier. The underlying figures give an increase of ¥255.8 billion. It is easy to imagine a few computers somewhere in that increase. To attribute it to automation, we would need to identify the assets that went into service and the equipment they replaced.

{{ include_html("snippets/analisis-de-empresas/apac/toyota/capital-publicado.html", anim_shell="on") }}

The same table tracks R&D spending, which rose from ¥1.33 trillion to ¥1.52 trillion in a year. Footnote six matters. Toyota tracks spending incurred on research and development activities during the period here. It uses a different basis for R&D costs on the consolidated income statement. Adding the two measures would count some of the work twice.

In its [second-quarter update for the following fiscal year](https://global.toyota/pages/global_toyota/ir/financial-results/2027_2q_presentation_en.pdf#page=37), Toyota projected ¥2.3 trillion in capital spending and ¥1.6 trillion in R&D for the year ending in March 2027. Both forecasts could hold whether spending on machine vision rises or falls. Even a change in how a plant buys cameras and licenses could affect where the cost would appear.

I would start with job records to reconstruct the investment at Miyoshi. How many hours went into choosing sample parts? How many went into getting the signal to the machine on time? A Toyota employee can do both jobs without generating a separate invoice. The cost to the factory includes the quality work the employee had to put off or hand over to others.

## The gap between the computer and the machine

Furutani had more than ten years of production engineering experience before moving to quality control. Okuyama explains why that knowledge mattered. Once they had a visual inspection model, they still had to connect it to equipment already in operation. Between them they could work on wiring, the software connecting the components and the quality criteria. [Furutani and Okuyama’s account in Toyota Times](https://toyotatimes.jp/en/spotlights/1091.html).

<figure>
  <img src="/assets/images/toyota/contexto.jpg" width="1280" height="851" loading="lazy" decoding="async" alt="A metalworking lathe machines a part in a workshop">
  <figcaption>Context photograph. A metalworking lathe machines a part in a workshop. The station shows the physical step where a software alert must be checked.<br><small><a href="https://commons.wikimedia.org/wiki/File:Metalworking%20lathe.jpg">Jakub Rychecký</a> · <a href="https://creativecommons.org/licenses/by/2.0">CC BY 2.0</a></small></figcaption>
</figure>

Imagine a camera checking a mark on metal parts. At the test bench someone can turn each part until the mark is easy to see. On the line, parts arrive at slightly different angles. A reflection from a lamp may obscure the engraving. Before deploying another model I would move the light source and repeat the inspection on the same parts.

{{ include_html("snippets/analisis-de-empresas/apac/toyota/camara.html", anim_shell="on") }}

In this 5Sigmas example a thousand parts pass the camera, twenty of them faulty. The system catches eighteen and sends twelve sound parts for review. An inspector receives thirty parts. If changing the lighting cuts false alarms to four while preserving all eighteen detections, the inspector receives twenty-two. The two faulty parts that slip through remain the most important problem.

### The last few minutes of the shift

A quality team with capacity for thirty checks an hour might reasonably reject a camera that produces exactly thirty alerts an hour. Batch processing is enough to explain why. A basket of freshly treated components might yield ten questionable parts in a minute. While the team checks them, someone has to know where to put the parts and how to keep them from accidentally rejoining the normal flow.

{{ include_html("snippets/analisis-de-empresas/apac/toyota/decision.html", anim_shell="on") }}

An initial batch of fifteen keeps the inspector busy for half an hour. If three more parts arrive every ten minutes after that first batch, the inspector catches up within an hour. Reverse the order of the batches and ten parts carry over to the next shift. That can affect shipping if the customer needs one of those ten parts to complete the day’s order.

My first test would stagger unloading at two machines that share an inspector. This is a cheap option if both can tolerate a short delay. It may be expensive if one has to wait with hot product inside. To design the trial, I would ask production how long each operation can wait and logistics when the last shipment closes.

## What happens after an anomaly is found

In [its production system overview](https://global.toyota/en/company/vision-and-philosophy/production-system/), Toyota connects *jidoka* with stopping on an abnormality and freeing staff from continuously watching machinery. The fourth line raises the question of which tasks the new inspection can take on. Detecting a questionable part, separating it and tracing the cause are different jobs.

For one week I would track the interval from first signal to human confirmation of cause. If earlier detection leaves another team reviewing hundreds of unsorted images, one monitoring task may have turned into another. I would ask for cases solved without the original developer and changes that prevented recurrence.

Lasting improvement can even reduce new training examples. If the root cause disappears, I would keep historical examples for future testing and reconsider maintaining that detector at every station.

[Toyota’s virtual tour of final inspection](https://global.toyota/en/company/plant-tours/inspection-shipping/) describes certified inspectors performing a 1,500-point check. That figure concerns the finished vehicle. I would use it to ask which downstream checks can catch the same issue as a component line model and what it would cost to reach that stage with a faulty part.

Early detection can save disassembly even if the number of defects found before delivery stays constant. I would select a component family, follow its rework orders and group cost by detection stage. If only the timing of the fix changes, I would credit the project with the difference in repair costs. Valuing the benefit at the full vehicle price would overstate it.

### What the sensor can see

At its [Missouri and Tennessee plants](https://pressroom.toyota.com/a-legacy-built-with-care-5-quality-checks-across-toyotas-u-s-manufacturing-plants/), Toyota uses medical-grade CT scanners to inspect cast aluminum components. The three-dimensional image helps the team spot trapped air inside the metal. A perfect surface photo could lead the team to accept a part with that kind of defect. Adding more examples of well-lit surfaces to the training set would leave the problem untouched.

A plant that already has both instruments could test an interesting hypothesis. Pouring temperature, cooling time and surface appearance together might help identify which batches deserve investigation first. The plant would need to preserve the identity of each part through the CT scan. Pooling output from two cavities in the same mold could hide the very relationship the team is trying to find.

I would reserve some scanner time for a random sample of parts the system rates as safe. Letting the recommendation choose every part that gets a thorough examination creates an illusion of improvement. The plant will find more defects per scanner hour while losing the ability to estimate how many it misses. Approving a change to the inspection process requires both numbers.

## What travels from one plant to another

The Miyoshi team created a space for experiments. D-ROOM, the community that grew out of that effort, had 18 physical hubs by the time Toyota published the story. Members share equipment, experience and connection problems. In one example in the article, a technical question drew 79 responses. One useful answer could save another team days of diagnostic work. [D-ROOM’s origins and community activity](https://toyotatimes.jp/en/spotlights/1091.html).

{{ include_html("snippets/analisis-de-empresas/apac/toyota/cuarta.html", anim_shell="on") }}

To find out what transfers to the fourth line I would separate shared development hours from time spent installing and maintaining each station. I would compare missed defects, false alarms and minutes lost during adjustments. The outcome I would look for is a new installation requiring less integration work while meeting the same inspection standard.

The [founders’ account](https://toyotatimes.jp/en/spotlights/1091.html) puts dates on several costs a new plant might avoid. In 2019 they secured part of a meeting room and set up a separate network. Okuyama recalls more than a hundred emails just to get approvals. A connection design that has already gone through a security review may be as valuable to the next plant as access to the trained model.

The engineers recall wondering whether a Raspberry Pi could let them solve the problem for under ¥10,000. That figure captures an early cost ambition. Comparing it with the ¥100 million quote would value the job of commissioning three installations at the price the team hoped to pay for part of the equipment.

An early open chat drew around five hundred people. Toyota’s move to Teams in 2020 gave D-ROOM channels of its own. In 2022 it joined the division responsible for digital transformation. That history suggests who could take on an unglamorous job with real consequences for the fourth line, retiring obsolete instructions.

## The handover pack before copying a model

Toyota Times says the Miyoshi team reached three factory-floor AI implementations in six months after creating its own test environment. [The D-ROOM interview](https://toyotatimes.jp/en/spotlights/1091.html) also explains that integrating a model with existing equipment requires production and quality knowledge. Installation count does not prove another plant can repeat the setup without the authors; that depends on a validation and handover pack.

{{ include_html("snippets/analisis-de-empresas/apac/toyota/umbral-operativo.html", anim_shell="on") }}

The chart poses a specific decision for the next factory asking to copy a visual-inspection setup. Before connecting a camera to a line, the receiving team should have the model version, examples of accepted and rejected parts, current tolerances, calibration instructions and a disconnection test that leaves manual control available. Without these items, an installation can work in a demo and fail under different lighting, suppliers or conveyor speed.

The example assumes ten comparable deployment packs across different plants. In the first state, four include every validation item and six require reconstruction with help from Miyoshi. In the second, seven are complete and three still need assistance. In the third, nine pass a cross-site review and one is blocked because a process condition changed. These are hypothetical counts of handover-ready packs, not actual Toyota deployments.

The operating threshold is at least eight of ten packs passing independent review before a copy is authorised. At four, the company should not buy hardware for a simultaneous rollout; it should document failures and assign version ownership first. At seven, it should limit the work to one supervised shift with a manual exit. At nine, it can plan a second wave while keeping the blocked pack out of production until quality resolves the process change.

This test avoids turning the external quote above ¥100 million into internal savings that the interview does not quantify. To compare alternatives, I would ask for total cost per installation, engineering hours, downtime, inspected parts and escaped defects under the same criteria. I would also check that the dataset contains no images from another supplier or a superseded tolerance. The result that would change the thesis is a receiving plant installing, validating and rolling back the model without its creators, at equivalent quality. If the original team must intervene in every adjustment, the transferable asset is still mostly personal knowledge.

## The fixture missing from the demo

An inspection platform such as AION, described by [Foxconn Industrial Internet](https://panel.fii-foxconn.com/m/xwzx/226.html), provides tools for deploying models. Toyota’s fourth line poses another question. What would it cost to present each part at the same angle? A mechanical guide can reduce variation and simplify the model’s task. Teams seeking quotes should be able to compare the guide alone, the model alone and both together.

Another Toyota plant provides a precedent on an [engine production line](https://toyotatimes.jp/en/spotlights/159.html). A fixture checks that nothing obstructs the crankshaft as it turns. The team puts the cost of conventional equipment at around ¥20 million. A mechanical device known as a *karakuri* performed the check for a fraction of that amount. Toyota gives no savings percentage there that we could apply to Miyoshi.

I would test the economics of the guide by introducing a new part number. How long does it take the workshop to machine a different guide, who signs off on the fit and how many days does procurement need to get the material? A stable product family favors the cheap fixture. Frequent changes in geometry put more weight on adaptation time than on purchase price.

### The BMW that needs a different path

At [BMW’s Regensburg plant](https://newsroom.bmwgroup.com/global/automated-surface-processing-at-bmw-group-plant-regensburg---trio-of-digital-paint-shop-processes/), monitors project black and white stripes onto painted bodies. Cameras pick up changes in the reflected pattern to locate small imperfections. Those coordinates let robots work on different spots on each car. BMW describes up to a thousand vehicles a day in finishing. Even with one color and one model, that could mean a thousand different paths.

The useful comparison for Toyota is to follow a coordinate. On a car body it directs a tool to the spot that needs attention. A small component may only require a mechanism to divert it into a tray. Paying for millimeter accuracy in locating the defect would make sense if the repair shop could use it to recover more parts or finish them faster.

Toyota lists a factory control platform among the capabilities in its [presentation on robotics](https://toyotatimes.jp/en/toyota_news/toyota_technology_day/002.html). To find out what it contributes here, I would ask for a demonstration with a replacement camera. Preserving physical coordinates, part identity and the diversion command could let the workshop switch vendors with fewer hours of validation. Compatibility at this particular station remains to be demonstrated.

## Stopping the fourth line

Suppose the internal tool requires an installation stop and must recover production hours over the year. I value each hour at the cost of replacing it through an extra shift. If the next shift already has spare time, the value falls.

{{ include_html("snippets/analisis-de-empresas/apac/toyota/contraste-economico.html", anim_shell="on") }}

At 52 gross hours the surplus is 1.8 million. Installation taking twelve productive hours would exhaust it. Scheduling the work during planned downtime would change returns without changing a single prediction.

### Which hour is worth ¥150,000?

The production planner can answer that question with work orders. For each stoppage avoided, I would look up the extra shift the plant would have booked, the cancellation date and the deadline for notifying staff. Recovering capacity on Thursday may come too late if workers were already guaranteed Saturday pay on Wednesday. The plant gains room to meet the order and still carries the wage bill.

If only thirty of the 52 hours actually avoid that expense, the direct benefit falls to ¥4.5 million. That leaves a ¥1.5 million gap against the ¥6 million in the example even with installation during planned downtime. The remaining 22 hours could justify the project if they secure an extra order worth more than ¥1.5 million in contribution and the rest of the line has capacity.

I would take one precaution with that last calculation. If the order behind the avoided shift also accounts for the sale attributed to the camera, the right comparison is between two ways to fill it. The sales margin also exists in the case where Toyota pays for Saturday. I would count incremental margin only on an order the plant would otherwise have turned down for lack of capacity.

## Who looks after reference images

Quality would retain acceptable and defective parts from each supplier. After replacing a lamp I would check which images became unrepresentative before commissioning retraining. Maintenance would log the change and its date to explain any jump in alerts.

A disputed part offers a simple governance test. The operator records why it was set aside, the specialist decides whether it meets the current specification and the team training the camera receives the ruling along with the drawing revision. If dimensional tolerance is relaxed tomorrow, the image remains valid. The decision the system is expected to reproduce from that image changes.

Before connecting the automatic diverter, I would simulate a communication failure. I would send through two tagged test parts, one good and one defective, and delay the response for the first. If the machine applies that response to the second, a correct classification releases the wrong part. I would give quality staff authority to restart the process once they have accounted for all parts in transit.

## Keeping supply moving through Motomachi’s renewal

The question for Toyota is whether a plant shutdown can fund a process change without making customers wait for vehicles. The plan to renovate Motomachi’s mass-production lines schedules a production stop in 2029 and a restart in 2033. [Toyota’s renovation announcement](https://global.toyota/en/newsroom/corporate/45103686.html) says supply will be maintained by using other domestic plants during that period. The operating decision accepts construction cost and risk now to change future capacity, while reallocating models and shifts to existing sites. It is not automation already deployed or a measured productivity result.

Toyota proposes that Motomachi become a factory of the future through FA 3.0, combining AI and robotics with TPS and craftspeople’s skills. [The FY2027 second-quarter presentation](https://global.toyota/pages/global_toyota/ir/financial-results/2027_2q_presentation_2_en.pdf#page=26) describes robotics as digitizing the production system and says waste should be eliminated before automation. Adding a robot before stabilizing parts, sequence and defects can speed up an operation that already creates rework. The business case changes if automation removes repetitive movement without losing people’s ability to detect a new abnormality.

Future supply also depends on the industrial footprint. [Toyota’s global operations page](https://global.toyota/en/company/profile/facilities/manufacturing-worldwide/) lists the products made at each Japanese plant. [Its 2026 Form 20-F](https://global.toyota/pages/global_toyota/ir/library/sec/20-F_202603_final.pdf#page=75) records more than 50 overseas manufacturing organizations in 27 countries and regions beyond Japan. The network allows supply to be reassigned, though it does not prove that every plant can absorb any model or volume. Toyota also announced a US$3.6 billion investment for a second line at San Antonio, with expected capacity of about 150,000 vehicles annually from 2030. [The investment release](https://global.toyota/en/newsroom/corporate/44599187.html) shows that an alternative source of capacity also takes years and capital. It is not an instant switch.

The other decision condition is not reducing quality to gain cadence. [Toyota’s 2025 integrated report](https://global.toyota/pages/global_toyota/ir/library/annual/2025_001_integrated_en.pdf#page=153) treats quality as a responsibility across development, purchasing, production and service. An automation pilot should therefore measure production hours actually released, defects per vehicle, rework, model changes, safety stops and on-time delivery. I would compare the new cell with an equivalent station and keep the operator empowered to stop it.

If the project gains productive hours without worsening defects or model mix, I would use the rollout to justify the next renewal phase. If gains appear only on a line with steady demand, I would not transfer the figure to a plant with different cycles. The alternative may be a low-cost TPS improvement, shifting capacity across plants or staging construction. Motomachi makes continuity during construction part of the future-efficiency decision. A plan that improves the robot but leaves orders without a receiving plant does not solve the choice Toyota announced.

## The accumulated value of D-ROOM

I would measure the hours another plant needs to reproduce the setup without flying in its creators. If the fourth plant inherits code, drawings and examples yet still needs the original team for six months, the scarcest knowledge still travels with people.

The decision to expand would depend on what that plant finds. If it can replicate the installation during scheduled maintenance and cancel shifts, I would share the design together with the range of parts tested and the support hours it consumed. If it gains speed but creates a backlog in inspection, I would spend the next budget on the review station before ordering another camera.

A third outcome would deserve to circulate across all eighteen spaces. The trial might reveal that changing the guide and moving a lamp is enough. The next team should be able to retrieve that finding when searching for the camera model. That is one advantage a count of AI deployments would miss. Miyoshi can teach other plants which purchases they can avoid.
