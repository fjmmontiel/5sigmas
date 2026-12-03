---
title: "Enagás: what an alert adds to the maintenance already in place"
description: "What anomaly detection helps review in pump maintenance and how to measure its contribution."
lang: en
seo_title: "Enagás: what an alert adds to the maintenance already in place"
---

# Enagás: what an alert adds to the maintenance already in place

_Evidence cut-off · 3 December 2026._

## A deviation opens a review

The hardest signal to interpret may come when a pump changes operating mode without being faulty. Enagás documents a solution with Keepler and AWS to detect unusual behaviour in cryogenic pumps in liquefied natural gas tanks. Keepler describes a model for each pump that flags readings away from its usual pattern without labelled examples of anomalies. The technical team gets a signal it can investigate. The sources do not publish how many pumps the system covered, what inspections it changed, which anomalies were confirmed or how much early warning it provided. [Enagás, data analytics case][E1] · [Keepler, anomaly detection case][E2]

{{ include_html("snippets/analisis-de-empresas/enagas/alerta-y-revision.html", anim_shell="on") }}

## Better sensors had already changed maintenance

In 2013 Enagás engineers described upgrading vibration monitors and using process variables to assess pump condition. In tests on installed machines under real conditions, they reported better signals after several thousand hours. They also reported an initial 100% extension of mean time between maintenance above the manufacturer’s recommendation. The baseline was the recommendation. That result preceded the later model. It distinguishes two routes to a better decision: gathering a more reliable signal and identifying deviations worth reviewing. [Conde and Lana, Enagás technical paper, pp. 1 and 5][E3]

The machine-learning projects also have different scopes. In a separate study, Enagás and University of Seville authors used six years of records from four secondary cryogenic pumps at a regasification plant to study anomaly detection and fault classification. The abstract describes the historical dataset and proposes a course of action. It does not show that the model was deployed or that it was the same system Keepler describes for tank pumps. Four assets and six years describe a study, not operational coverage. [Liñán García and others, technical abstract, printed p. 105][E4] · [Keepler, anomaly detection case][E2]

## A leak programme and a proposal to predict emissions

Enagás says it runs annual leak detection, quantification and repair campaigns at all its facilities. In 2025 methane represented 20.1% of its Scope 1 and 2 carbon footprint. Of its methane emissions, 80% came from venting and analytical equipment and 20% from continuous uncontrolled leaks, the company reported. In November 2026 it selected MIP in a technology challenge. The proposal combines observations, operating variables and weather to identify and prioritise possible emissions. The release documents selection, without operating coverage or verified reductions. Inspection programmes and physical changes can reduce emissions through their own mechanisms. [Enagás, climate action and methane programme][E5] · [Enagás, Innovation Day 2026][E6]

## Which part of the result depends on operations

Enagás has managed the gas system technically since 2000, according to the company. Monitoring and access management tools already supported that coordination. The CNMC separately sets the remuneration methodology for transport and regasification facilities through a circular that defines costs, facilities and categories of remuneration. In the nine months to September 2026, Enagás said the regulatory framework reduced its regulated revenues by €45.1 million and other income partly offset it. An alert might save an inspection or prevent downtime. Regulated revenue and maintenance cost call for separate measures. [Enagás, 25 years of technical system management][E7] · [CNMC Circular 4/2026, official gazette][E8] · [Enagás, 9M26 results][E9]

## Compare decisions with the same starting information

Compare the existing maintenance programme with the same programme plus the model’s alert. Teams would keep their inspection plan and safety rules. Before selecting alerts, define what counts as a confirmed finding. Then record lead time, alerts without findings per operating hour, visits, staff time and unplanned downtime. Separate normal changes in operating mode from those with confirmed findings and account for instrument upgrades. With few failures, reporting uncertainty and checking against later outcomes can keep a single striking case from driving the conclusion. [Conde and Lana, historical instrumentation][E3] · [Liñán García and others, historical data study][E4]

## Elsewhere in the series

- [From a pump signal to a retrospective test](06_endesa.md)
- [When an alert warrants an inspection](11_naturgy.md)
- [How to compare a model warning with a simple rule](21_acciona.md)

[E1]: https://goodnewenergy.enagas.es/innovadores/el-impacto-del-big-data-en-la-energia-la-tecnologia-que-esta-transformando-el-sector/
[E2]: https://keepler.io/project/case-study-enagas-anomaly-detection/
[E3]: https://s3.amazonaws.com/NARAprodstorage/lz/electronic-records/rg-596/OFCComms/2013-04_Enagas_Actions_to_improve_the_predictive_maintenance_in_cryogenic_pumps_in_Enagas.pdf#page=5
[E4]: https://repositorio.ipv.pt/server/api/core/bitstreams/44320b85-0d40-48d9-8044-71f121e844b4/content#page=123
[E5]: https://www.enagas.es/es/conocenos/sostenibilidad/medioambiente/accion-climatica-eficiencia-energetica/
[E6]: https://www.enagas.es/es/sala-comunicacion/actualidad/notas-prensa/enagas-innovation-day-2026/
[E7]: https://www.enagas.es/es/sala-comunicacion/actualidad/notas-prensa/25-aniversario-gts/
[E8]: https://boe.es/diario_boe/txt.php?id=BOE-A-2026-19425
[E9]: https://www.enagas.es/es/sala-comunicacion/actualidad/notas-prensa/resultados-t3-2026/
