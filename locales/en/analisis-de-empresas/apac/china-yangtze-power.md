---
title: China Yangtze Power · The robot that went down at Xiluodu
seo_title: China Yangtze Power · The robot that went down at Xiluodu
description: At Xiluodu a robot took under twenty days to complete a forty-day inspection. How much can be attributed to AI?
lang: en
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- At Xiluodu, sonar helped complete a forty-day inspection in under twenty days.
- Inspection time alone cannot isolate the effect of AI.
- Checking for missed defects requires inspecting areas the model did not flag.
---

# China Yangtze Power · The robot that went down at Xiluodu

Before the robot arrived, six divers used to take turns over forty days to inspect the plunge pool at Xiluodu hydropower station. [China Yangtze Power](https://www.cypc.com.cn/cypc/zxgg99/xwzx29/ssxw/2025121210405556948/index.html) reports that the new equipment completed the inspection in under twenty days. Water in the pool reached a depth of 46 metres.

The most tempting figure to use for AI is also the easiest to misattribute. The vehicle changed, as did the imaging method and the location of the crew. Isolating a detection algorithm’s contribution would require keeping those improvements in place and comparing two readings of the same pool floor.

{{ include_html("snippets/analisis-de-empresas/apac/china-yangtze-power/dias.html", anim_shell="on") }}

## What depends on the inspection

The company operates six large cascade stations along the main stem of the Yangtze. In its [2025 annual report](https://www.cypc.com.cn/cypc/attachDir/2026/05/2026051815345898336.pdf#page=12) it records total generation of 309.735 TWh, up 3.97% year on year. Revenue grew 2.07% to about 86.242 billion yuan. R&D expenses reached roughly 1.167 billion yuan, up from 891 million in 2024. That line covers multiple types of research and does not identify spending on underwater AI.

{{ include_html("snippets/analisis-de-empresas/apac/china-yangtze-power/escala.html", anim_shell="on") }}

Multiplying inspection days saved by the company’s average daily generation would be a mistake. We would need to know which units were offline, whether another job was running concurrently and how much water could have passed through the turbines. A shorter inspection can reduce crew exposure without returning a turbine to service any earlier.

## From a workboat to a shared fleet

In [an account of the maintenance workshop](https://www.ctg.com.cn/sxjt/xwzx55/zhxw23/2024081107373736858/index.html), the parent company traces the history of its first multipurpose workboat. Work began in 2013 and took five years across design, selection, testing and commissioning. The aim was to serve different installations at Gezhouba and Three Gorges. Sharing machinery across stations predates this generation of robots.

The [2025 description of the network](https://www.ctg.com.cn/sxjt/xwzx55/zhxw23/2025121219323831831/index.html) covers more than 1,800 kilometres. The group also reports inspections of three Xiluodu tailrace tunnels, the longest measuring 1.8 kilometres. Reach inside a tunnel and time spent in the basin answer different needs. In valuing the fleet I would separate attachments that travel between sites from those that have to fit a particular geometry.

## Three machines for different surfaces

[Parent company China Three Gorges](https://www.ctg.com.cn/ctgenglish/news_media/news37/2024080621153481506/index.html) described three systems in November 2019. The submersible could reach 300 metres and carried instruments for observation, measurement and intervention. Another robot clung to the concrete surface of a channel to locate damage. A third used vision and three-dimensional modelling to inspect penstocks, the pipes that carry pressurised water to turbines.

{{ include_html("snippets/analisis-de-empresas/apac/china-yangtze-power/superficie.html", anim_shell="on") }}

The 300 metres describe a capability. For the Xiluodu inspection, the [operator’s December 2025 account](https://www.cypc.com.cn/cypc/zxgg99/xwzx29/ssxw/2025121210405556948/index.html) describes a system launched in 2021 with three-dimensional sonar, 5G communication and the ability to cling to a slope. Former divers moved into remote operation. Someone still has to decide whether a mark warrants another pass from a different angle.

An earlier project provides an unusually useful check. At Xiangjiaba, the company says it compared the first system’s observations with a subsequent inspection after draining the pool. A surface that can later be seen dry offers a way to study which defects the image missed. That comparison at another station does not establish an error rate at Xiluodu.

## When twenty free days buy another job

{{ include_html("snippets/analisis-de-empresas/apac/china-yangtze-power/contraste-economico.html", anim_shell="on") }}

Freed days can go three ways. The operator can bring a repair forward, avoid hiring a second crew or return the equipment to storage until the next window. Only the second lends itself directly to finding an avoided invoice. For the first I would request the repair order and the time the affected asset became available again.

Multiplying twenty days by Xiluodu’s capacity and an average electricity price would assume the entire station was idle for that inspection and could sell the additional energy. That would require unit status, water constraints and actual dispatch. If the units would have run just as well with divers, the benefit of reducing human exposure remains even with zero generation uplift.

## A traceable line of AI research

In May 2025 [China Yangtze Power highlighted its team’s work](https://www.cypc.com.cn/cypc/zxgg99/xwzx29/ssxw/2025052208382294936/index.html) on symbolic regression. The [paper in Nature Communications](https://www.nature.com/articles/s41467-025-59288-y) describes Sym-Q, which uses reinforcement learning to search for mathematical expressions that fit observations. A specialist can intervene as the expression takes shape to incorporate knowledge of the phenomenon.

Consider a signal that increases with machine load. Two formulas might fit observations at half load and make quite different predictions near full load. I would hold back observations from other operating regimes to see which relationship remains physically plausible. The paper documents research into the method. The available sources do not connect Sym-Q to the robot that shortened inspection time.

## Finding the same mark a year later

I would keep the original track separate from the interpreted map. For each annotation I would request the fixed landmark used to locate it and the uncertainty around its position. On a return visit, images of a joint taken at different distances can suggest a change in size even if the concrete is unchanged.

The civil engineering lead would decide when two observations refer to the same point. An unresolved discrepancy would remain open alongside the earlier images. I would assess the map by counting how many old marks a different operator can relocate without calling the pilot from the previous campaign.

## What falls outside the map

In a hypothetical test we divide a wall into forty zones and a model selects ten. Technicians confirm defects in eight of them. We can say 80% of the alerts were correct. We still have to inspect the other thirty zones to find out what proportion of all defects the model caught.

{{ include_html("snippets/analisis-de-empresas/apac/china-yangtze-power/mapa.html", anim_shell="on") }}

If two further defects turn up, the system caught eight out of ten. If eight more appear, it caught eight out of sixteen. An operator checking only the alerts would submit exactly the same report in both scenarios. A correct alert on a superficial scrape is also poor compensation for a missed major crack.

{{ include_html("snippets/analisis-de-empresas/apac/china-yangtze-power/cobertura.html", anim_shell="on") }}

To evaluate operator assistance I would give the same survey runs to two groups blinded to the earlier findings. One would see the proposed map and the other would start with the original images. An independent team would resolve disagreements and check zones both left blank. I would separate defects by severity and distinguish areas with insufficient imagery from those actually inspected.

{{ include_html("snippets/analisis-de-empresas/apac/china-yangtze-power/ruta.html", anim_shell="on") }}

For the next campaign I would track surface area with a verifiable assessment per labour hour, alongside missed serious defects and underwater exposure time. If the robot improves access but automatic mapping worsens detection in turbid water, I would retain remote imaging and remove that filter from review. The two purchases can be evaluated separately.

## What I would buy for the next outage

If most delay comes from moving equipment, I would price a second set of attachments at the destination before a whole new robot. If both sites need the same specialist on the same day, I would compare training another operator with outsourcing the second inspection. The decisive record would be the schedule of jobs that could not go ahead and the resource missing from each.
