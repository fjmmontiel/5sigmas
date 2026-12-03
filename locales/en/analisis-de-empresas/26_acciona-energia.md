---
title: "ACCIONA Energía · How much wind power can an existing line carry?"
description: "What separates monitoring-only tests, commissioning and electricity delivered to the Chilean grid."
lang: en
seo_title: "ACCIONA Energía · How much wind power can an existing line carry?"
---

# ACCIONA Energía · How much wind power can an existing line carry?

**26 · IBEX 35 and artificial intelligence · Evidence cut-off: 3 December 2026**

When the grid cannot take all the electricity a wind farm could produce, available wind and working turbines cannot guarantee a sale. In August 2026, ACCIONA Energía announced the commissioning of an automated power transfer control scheme for two 220 kV lines between Mulchén, Santa Clara and Charrúa in Chile. The company said the scheme would increase transmission capacity in the area by 60% and allow the grid to take an additional 239 GWh of wind generation. The announcement gives neither the starting limit in MW, the period covered by the 239 GWh, nor metered incremental electricity already delivered. [ACCIONA Energía, transfer control announcement][A1]

## A control centre in place before the listing

Corporación Acciona Energías Renovables, S.A. began trading as ANE in July 2021. Its majority shareholder as of 30 June 2026 was still ACCIONA, S.A. This analysis covers the renewable power company. It generates and sells electricity, and its operations depend on wind or solar resources, plant availability, the grid and the price it can earn. Power purchase agreements can stabilise part of that price, while market exposure still depends on when and where electricity is delivered. [Listing announcement][A2] · [ACCIONA Energía, H1 2026 accounts, p. 13][A3] · [ACCIONA Energía, 2024 information memorandum, p. 35][A4]

In 2017, the company described CECOER, a control centre operating continuously and already resolving remotely more than 60% of the more than half a million incidents it detected each year. It coordinated the remainder with local maintenance teams. The 2021 registration document describes the adoption of the CECOER Cognitive System. According to the company, capacity per technician went from 1,500 to 2,000 MW and average resolution time went from 12 to six minutes compared with SCADA-based operations. SCADA is the existing supervisory control and data acquisition system. The MW measure how much plant capacity a technician can manage. The document groups together diagnostic support, automation and digitalisation, and supplies neither a comparable cohort of incidents nor the marginal contribution of a model. The reported €24.8 million investment was for the 2019–2021 digital plan, which had 139 active initiatives as of the document date. [ACCIONA Energía, CECOER in 2017][A5] · [ACCIONA Energía, registration document, p. 117][A6]

## Chile · from calculating a limit to acting on generation

The technical name is Automatismo de Control de Transferencias (ACT), project number NUP 3598. In its 2023 response to the National Electricity Coordinator, ACCIONA Energía described measuring conductor temperature and using a thermal balance to calculate line capacity. It also explained how the scheme computes the change in power flow from reducing each plant’s output based on the grid’s connections at the time. The system was designed to order reductions or disconnections of generation for specified contingencies, with an independent backup disconnection system. Those documents describe engineering calculations and protective controls. The 2026 announcement calls the overall project AI-based without identifying a trained model, its training data or a test of its separate contribution. [ACCIONA Energía, response to the Coordinator in 2023, pp. 3–6][A7] · [ACCIONA Energía, transfer control announcement][A1]

The Coordinator’s records give a clear observation point. On 19 March 2026, the Tolpan Sur and San Gabriel wind farms completed a first-stage shadow trial. The scheme calculated and monitored, with regulation and disconnection disabled. On 21 April, the Coordinator logged protection setting work for the same project in Santa Clara and Mulchén. ACCIONA Energía announced commissioning in August and named several transmission operators and other generators, including Enel Green Power and WPD. The company credits the University of Santiago de Chile and the Coordinator with validating the scheme through simulations. The March and April records establish two steps before launch. The August release provides neither the activation log nor metered injections since commissioning. [Coordinator, EAF 137/2026, p. 121][A8] · [Coordinator, EAF 182/2026, pp. 115–116][A9] · [ACCIONA Energía, transfer control announcement][A1]

{{ include_html("snippets/analisis-de-empresas/acciona-energia/ensayo-y-puesta-en-marcha.html", anim_shell="on") }}

## Grid capacity and the value of the electricity

For January to September 2026, ANE reported 20,746 GWh of total production and 18,558 GWh of consolidated production, up 3.9% on the latter basis. The average captured price fell 8.1% to €57.30/MWh. The company cited curtailment, weather and the commissioning of new plants as reasons for a shortfall against expectations, and linked Chile’s performance to favourable margins on its portfolio of power purchase agreements. The disclosures give no breakdown of the scheme’s MWh or costs within those figures. [ACCIONA Energía, 9M26 trading statement, pp. 5 and 8][A10]

In 2024, WPD had already warned that work on nearby lines could change transmission routes and constrain production at farms connected at Mulchén and Río Malleco. That matters for any comparison. Even when the automated scheme is available, effective capacity changes with grid topology, works and operating limits. Spending on sensors, communications, protection tests and maintenance can pay off if enough wind generation would otherwise have been curtailed and there is a buyer for that electricity. Public disclosures provide no breakdown of those costs or how the benefits are shared between generators and the grid. [WPD, letter to the Coordinator, January 2024, p. 1][A11] · [ACCIONA Energía, transfer control announcement][A1]

## How to measure the electricity actually delivered

Compare operating intervals with wind available and the same grid topology through a supervised replay of three scenarios. Start with the previous limit. Then apply the documented thermal calculation and control logic. Finally, add the function identified as AI, with the same inputs and safety constraints. Compare metered MWh and logged protection actions with the estimates from each replay. Record available generation curtailed and line outages so the comparison uses equivalent operating conditions. If the additional function cannot be identified, the comparison can still estimate the value of the complete scheme.

To estimate the economic value, price the electricity actually recovered in each hour under the applicable market prices or contracts, then subtract the share of implementation spending and ongoing operating and maintenance costs. This would show how much value ACT creates in Chile, who captures that value and whether deploying it on another corridor would pay off.

## Elsewhere in the series

- [How to measure an operating warning in another group company](21_acciona.md)
- [What separates a forecast from a grid operator instruction](23_redeia.md)
- [The difference between validating a signal and using it in operation](06_endesa.md)

[A1]: https://www.acciona-energia.com/es/actualidad/noticias/proyecto-inteligencia-artificial-amplia-capacidad-transmision-electrica-sur-chile
[A2]: https://www.acciona.com/updates/news/acciona-energia-admitted-trading-spanish-stock-exchanges
[A3]: https://www.cnmv.es/webservices/verdocumento/ver?e=AHB2OYVr%2BbGAzPaTwEXCtruKYjeWlFXD4OJE7g86xFH1xVx9TYwe6nqlQTLZolJy#page=13
[A4]: https://www.acciona-energia.com/content/dam/energiacom/media/5trld5s3/acciona-energia-ecp-programme-update-2024-information-memorandum-final.pdf#page=35
[A5]: https://www.acciona-energia.com/es/actualidad/noticias/presidente-ree-visita-cecoer
[A6]: https://www.acciona-energia.com/content/dam/energiacom/media/glifpe0w/registration-document.pdf#page=117
[A7]: https://cartas.coordinador.cl/download_saved_file/641d9eef3563574d8ddf3296#page=3
[A8]: https://www.coordinador.cl/wp-content/uploads/2026/04/EAF-137-2026.pdf#page=121
[A9]: https://www.coordinador.cl/wp-content/uploads/2026/05/EAF-182-2026.pdf#page=115
[A10]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7B54d6923c-aff6-4e40-a936-40003044f0ba%7D#page=8
[A11]: https://cartas.coordinador.cl/download_saved_file/659584a73563571f86128f13#page=1
