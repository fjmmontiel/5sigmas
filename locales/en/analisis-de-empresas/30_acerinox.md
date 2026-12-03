---
title: "Acerinox · Spotting a defect before the coil is finished"
description: "How to distinguish inspection volume from predictive quality and plant rework."
lang: en
seo_title: "Acerinox · Spotting a defect before the coil is finished"
---

# Acerinox · Spotting a defect before the coil is finished

**30 · IBEX 35 and artificial intelligence · Evidence cut-off: 3 December 2026**

A stainless steel sheet can meet the material specification and still fall short of the finish the customer ordered. Acerinox Europa began making sheets for the Santiago Bernabéu cladding in 2021 and describes checking gloss and reflectance to suit where each sheet would go on the building. In 2024, supplier ISR said its vision system installed at the Acerinox Europa plant had inspected around 6,000 sheets for that project. The count gives the scale of use on the order. The companies did not disclose the number of confirmed defects, how many sheets were recovered or the cost of inspection. [Acerinox, 2021 annual report, p. 99][A1] · [ISR, OIT Steel, July 2024][A2]

## The cost of getting a finish wrong

Acerinox was founded in Spain in 1970. Its expansion brought in North American Stainless in 1990 and Columbus Stainless in 2002. The purchases of VDM Metals in 2020 and Haynes in 2024 formed its high-performance alloys division. Acerinox Europa, North American Stainless and Columbus are its three integrated flat stainless steel plants. Coil quality work is specific to the product specification and the line. A local improvement can change how many tonnes sell at the planned grade, need reworking or have to be sold at a lower value. Plant-level measurement lets Acerinox test that process without mixing in other divisions’ results. [Acerinox, 2025 executive summary, p. 2][A3] · [Acerinox, group structure][A4]

## Inspecting a surface and anticipating a defect

Industrial vision was in use before the recent AI programmes. A 2015 University of Málaga thesis by a participant in the installation documents inspection systems for residual scale on AP2 and P4 at Acerinox Europa and AP1 at Columbus Stainless. It describes a practical problem: changes in reflectance, stains and other marks can look like defects and need additional checks. A camera provides an observation, but its usefulness depends on being able to distinguish an actual imperfection from a reflection or a normal pattern in the material. [J. M. Cañero Nieto, University of Málaga, chapter 5 and figs. 9.18–9.20][A5]

ISR describes OIT Steel as an inspection station integrated into the line, where it captures continuous images of the surface and looks for defects. For the Bernabéu order, Acerinox separately confirms that it measured the finish and adapted checks to each position’s requirements. ISR illustrates the advantage of looking closer to where a flaw originates: staff can review the signal and make adjustments sooner, reducing the length of material that continues to be produced with the same problem. The supplier does not identify a trained algorithm used for that order or give a comparison at the same lighting, finish and production speed. Its example describes a possible operator response, with no record of interventions on the order. [Acerinox, 2021 annual report, p. 99][A1] · [ISR, OIT Steel, July 2024][A2] · [ISR, steel inspection product description][A6]

In 2023, Acerinox said it had launched a predictive quality project across the factories in the stainless steel division to reduce surface defects in cold rolling. The same page identifies a separate real-time statistical monitoring project for hot rolling as a pilot deployed on Google Cloud. The announced rollout of the first project describes its organisational reach. The report gives no breakdown of active lines, variables used to predict defects or connection to ISR’s installation. It also gives no defect rate per tonne or criteria for reworking, downgrading or accepting a coil. [Acerinox, 2023 integrated report, p. 65][A7]

## Testing what a model adds

A study by Acerinox Europa and the University of Cádiz compared neural networks with multiple linear regression on samples from 17 grades of stainless steel cold-rolled in the laboratory. The study estimated mechanical properties such as strength and hardness. For the duplex group, linear regression had lower mean squared error than all four neural-network configurations for proof stress and hardness. These tests show why a simple baseline is useful and why the comparison needs to account for the material family and property. The experiment measured mechanical properties on lab samples. A surface defect on a production coil calls for a different test. [Contreras-Fortes et al., *Materials*, methods and Table 3][A8]

In 2025, Acerinox reported a €42 million contribution from the Beyond Excellence programme. Predictive quality appeared alongside other measures, including stirring equipment for continuous casting, in the customer category valued in aggregate at €17 million. Changing the steel’s structure with manufacturing equipment and changing when an imperfection is detected are different interventions. The group did not break out the cost or return of predictive quality. For January to September 2026, Acerinox reported EBITDA of €470 million, up 46%, with €411 million from stainless steel and €59 million from alloys. The same filing estimated €24 million in negative impact from energy and transport costs associated with the conflict in the Middle East. Order volumes and prices, product mix and the cost of making the steel can all move the result. [Acerinox, 2025 management report, pp. 20–21][A9] · [Acerinox filing with CNMV, 9M26, p. 6][A10]

{{ include_html("snippets/analisis-de-empresas/acerinox/inspeccion-y-calidad-predictiva.html", anim_shell="on") }}

## What to measure before expanding the system

With existing quality controls in place, run both the current inspection and the predictive alert on the same section of coil. Have a quality team review flagged sections and a sample of sections without an alert, blinded to the results of each method. Match the grade, finish, line and production speed where feasible. Record confirmed defects, misses, false alerts, the distance in metres from the first sign to intervention and tonnes reworked or sold at a different grade.

The cost per tonne delivered should capture signal review, reworking, revenue lost when material is downgraded and the cost of maintaining the station and software. If earlier warning leads to a better decision, the affected length or the steel delivered to the customer should show a measurable change.

## Elsewhere in the series

- [How to measure quality in a steelmaking process](07_arcelormittal.md)
- [From a decision aid to verification on a jobsite](12_acs.md)
- [What a reported accuracy rate leaves open](22_puig.md)

[A1]: https://www.acerinox.com/export/sites/acerinox/es/comunicacion/.galleries/DOCUMENTOS-Memorias/informe-anual-integrado_2021.pdf#page=99
[A2]: https://isr.es/es/oit-steel-linear-inspection-for-steel/
[A3]: https://acerinox.com/export/sites/acerinox/.content/galerias/galeria-descargas/informacion-eco-financiera/memoria-e-informe-anual/Resumen-Ejecutivo-Acerinox.pdf#page=2
[A4]: https://www.acerinox.com/es/acerinox/quienes-somos/
[A5]: https://riuma.uma.es/xmlui/bitstream/handle/10630/11318/TD_Canero_Nieto.pdf?sequence=1
[A6]: https://isr.es/es/soluciones/inspeccion-de-acero/
[A7]: https://www.acerinox.com/export/sites/acerinox/es/accionistas-e-inversores/informacion-economica-financiera/informe-anual-integrado/.galleries/Informacion-Anual/Informe-Anual-Integrado-Grupo-Consolidado-2023.pdf#page=65
[A8]: https://www.mdpi.com/1996-1944/17/1/147
[A9]: https://acerinox.com/export/sites/acerinox/.content/galerias/galeria-descargas/informacion-eco-financiera/memoria-e-informe-anual/2025-Grupo-Acerinox-Informe-de-Gestion-Consolidado.pdf#page=21
[A10]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7B8bab2459-e48e-4137-b2f7-cc7b9204c4b4%7D#page=6
