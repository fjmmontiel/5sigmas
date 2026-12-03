---
title: "Redeia: prever cuánta eólica llegará a la red"
description: "Qué cambia al estimar la generación eólica que llega a la red cuando el precio es bajo."
lang: es
seo_title: "Redeia: prever cuánta eólica llegará a la red"
---

# Redeia: prever cuánta eólica llegará a la red

**Borrador de investigación · corte del 3 de diciembre de 2026**

## El viento disponible y la electricidad esperada

**Interpretación propia.** Cuando baja el precio de la electricidad, un parque puede reducir producción aunque siga soplando el viento. Para el operador del sistema cambia la previsión de energía con la que cuenta para equilibrar la red. RedEOL incorpora esa respuesta comercial. El precio mínimo del mercado diario español fue de **−15 €/MWh en 2025**, según OMIE. Es un extremo de mercado. Cada instalación puede responder de forma distinta. [R1] · [R2]

**Declaración de la empresa.** Red Eléctrica de España (REE) sitúa la entrada en producción de RedEOL en **agosto de 2026**, con Elewit y el Instituto de Ingeniería del Conocimiento. Distingue la generación potencial, calculada a partir del recurso meteorológico, de la producción que espera que llegue a la red. Una capa estadística identifica instalaciones sensibles al precio. Un perceptrón multicapa estima su generación con información sobre el potencial, el precio del mercado diario, el programa de generación y la sensibilidad estimada. La disponibilidad de las instalaciones y las restricciones de red también pueden afectar a la generación entregada. REE describe un trabajo equivalente para fotovoltaica, RedSOLAR, todavía en desarrollo. [R1]

**Interpretación propia.** La decisión a la que sirve esta estimación es valorar si, con menos generación eólica de la prevista por el tiempo, el sistema cuenta con suficiente margen de balance. La autoridad para impartir instrucciones operativas y gestionar los servicios de ajuste corresponde a REE como operador del sistema. Una reducción decidida por un productor ante el precio y una reducción instruida por una restricción técnica responden a causas distintas. La documentación de RedEOL describe cómo se elabora la previsión. No publica cuántas decisiones operativas cambiaron, quién revisa cada aviso ni un protocolo de escalado. [R1] · [R3] · [R4]

{{ include_html("snippets/analisis-de-empresas/redeia/prevision-eolica-redeol.html", anim_shell="on") }}

## La infraestructura que ya existía

**Hecho documentado.** En junio de 2006, REE puso en marcha el Centro de Control de Energías Renovables (Cecre) asociado al centro de control eléctrico. En 2019, el programa ESMAP del Banco Mundial describía cómo el centro usaba las medidas de las instalaciones y las previsiones de SIPREOLICO, un sistema eólico con redes neuronales. El equipo ya tenía una forma de medir y anticipar la producción. La documentación actual de REE sitúa la cobertura de las medidas en tiempo real en torno al **98 % de la potencia eólica y al 94 % de la fotovoltaica**, excluido el autoconsumo. Es cobertura de potencia instalada, con independencia del nivel de conexión, y se refiere a instalaciones de más de 1 MW. [R1] · [R5] · [R6]

**Hecho documentado.** Un trabajo firmado por técnicos de REE y Ravenwits, cuyo resumen es público en CIGRE, comunica que en **junio de 2025** empezaron a operar previsiones eólicas basadas en aprendizaje profundo. Sus autores refieren una reducción del error del **1,58 %** en una evaluación de 2022 y una mejora del **3,5 %** en mayo de 2025. El resumen abierto no especifica la métrica de error, los denominadores ni el detalle de los comparadores para reproducir los resultados. Las dos cifras pertenecen al trabajo anterior de previsión y preceden al despliegue de RedEOL. [R7]

**Interpretación propia.** El activo difícil de reproducir es el proceso de operación construido alrededor de los datos. El Cecre ya observaba las instalaciones, usaba pronósticos y llevaba esa información al control eléctrico. La aportación específica de RedEOL es incorporar el comportamiento económico de los parques al cálculo. Queda abierta una explicación más sencilla de su posible mejora. El programa de generación ya contiene información sobre lo que el productor espera entregar. Una regla que ajuste la previsión según ese programa y el precio podría capturar parte del valor. Habría que compararla con el modelo en los mismos episodios. [R1] · [R5] · [R6] · [R7]

## Qué paga el sistema y qué ingresa la empresa

**Hecho documentado.** Redeia es la cabecera del grupo. La Ley del Sector Eléctrico encomienda a REE la operación del sistema y la identifica, con las excepciones previstas en la ley, como transportista único. La misma entidad ejerce funciones diferentes. Como operador coordina el sistema y dicta instrucciones. Como transportista desarrolla y mantiene activos de red conforme a sus obligaciones. El trabajo de previsión encaja en el mandato de operación. [R3] · [R8]

**Declaración de la empresa.** En los primeros nueve meses de 2026, Redeia comunicó **1.139 millones de euros** de inversión de grupo, de los que **1.092 millones** correspondieron a la actividad regulada de REE. Su plan para 2026–2029 prevé **6.500 millones de euros** de inversión total, de ellos **6.000 millones** en el negocio regulado de REE. Las cifras describen inversión ejecutada y planificada en negocios de distinto perímetro. Las publicaciones no desglosan el coste de desarrollo, mantenimiento o personal de RedEOL, ni el reparto de responsabilidades técnicas con sus colaboradores. [R8] · [R9]

**Objetivo anunciado.** El mismo plan menciona en torno a **40 millones de euros** de inversión de Elewit, plataforma tecnológica del grupo, en innovación y digitalización, con foco en REE. Es un presupuesto previsto para una cartera más amplia que la previsión eólica. [R9]

**Declaración de la empresa.** En su balance a noviembre de 2026, REE estimó en **4.358 millones de euros** el coste de las restricciones técnicas entre enero y noviembre. En el mismo documento situó en **98,77 millones de euros** su retribución regulada como operador del sistema en esos mismos once meses. La primera cifra es un coste del sistema, que depende de las necesidades de ajuste y los importes ofertados. La segunda es retribución regulada del operador. Los importes públicos no cuantifican un ahorro por RedEOL ni permiten inferir su retorno. [R3] · [R10]

## Qué prueba separaría precisión, ahorro y fiabilidad

**Hecho documentado.** La investigación de ENTSO-E sobre el apagón ibérico del 28 de abril de 2025 atribuyó el incidente a la interacción de varios factores, entre ellos las oscilaciones y deficiencias en el control de tensión y de potencia reactiva. RedEOL entró en producción en agosto de 2026. La previsión del balance de energía y el control de tensión son funciones distintas, con resultados que requieren pruebas propias. [R1] · [R11]

**Escenario propio · próximos doce meses.** Una evaluación de RedEOL podría comparar en paralelo la previsión operativa con otra que use el mismo recurso meteorológico y el mismo programa, pero aplique una regla simple frente a precios bajos o negativos. Mediría el error frente a la producción observada por horizonte y tipo de episodio, con un desglose que permita distinguir reducciones comerciales, indisponibilidad y restricciones técnicas. Una segunda prueba comprobaría si cambian las decisiones de ajuste y su coste neto bajo condiciones comparables. Si la previsión mejora y esas decisiones apenas cambian, la evidencia acreditaría una mejora informativa. Si la regla simple obtiene resultados similares, el valor incremental del modelo quedaría en duda. [R1] · [R3] · [R4] · [R7] · [R10]

## También en la colección

- [Operación de red y contraste de resultados en Iberdrola](02_iberdrola.md)
- [De un aviso técnico a una decisión de mantenimiento en Endesa](06_endesa.md)
- [Qué cambia cuando un modelo orienta en lugar de intervenir](11_naturgy.md)

[R1]: https://www.ree.es/en/operation/renewable-forecasting "Red Eléctrica, Beyond Weather: Renewable Forecasting"
[R2]: https://www.omie.es/sites/default/files/2026-03/informe-anual-2025_2.pdf#page=16 "OMIE, Informe anual 2025, §1.5"
[R3]: https://www.boe.es/eli/es/l/2013/12/26/24/con/20261121#art30 "BOE, Ley 24/2013, arts. 30, 34 y 36"
[R4]: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-5342 "CNMC, P.O. 3.1 y 3.2, marzo de 2025"
[R5]: https://www.ree.es/sites/default/files/downloadable/ree_2006_v5_0.pdf#page=19 "Red Eléctrica, Informe anual 2006, p. 19"
[R6]: https://cekh.ccreee.org/wp-content/uploads/2022/03/Using-Forecasting-Systems-to-Reduce-Cost-and-Improve-Dispatch-of-Variable-Renewable-Energy.pdf#page=16 "World Bank ESMAP, Using Forecasting Systems, 2019, Box 2.2"
[R7]: https://www.e-cigre.org/publications/detail/d2-11642-2026-renewable-energy-forecasting-with-deep-learning-tools.html "CIGRE, Renewable Energy Forecasting with Deep Learning Tools, 2026"
[R8]: https://www.redeia.com/es/sala-de-prensa/actualidad/nota-de-prensa/2026/10/redeia-acelera-un-193-sus-inversiones-para-reforzar-la-redes-electricas-y-facilitar-la-transicion-energetica "Redeia, resultados 9M2026, 28 de octubre de 2026"
[R9]: https://www.redeia.com/es/conocenos/plan-estrategico "Redeia, Plan Estratégico 2026–2029, 26 de febrero de 2026"
[R10]: https://www.ree.es/sites/default/files/2026-12/NP_Mensual%20SSAA_Noviembre.pdf#page=2 "Red Eléctrica, servicios de ajuste a noviembre de 2026, pp. 1–2"
[R11]: https://www.entsoe.eu/publications/blackout/28-april-2025-iberian-blackout/ "ENTSO-E, informe final del apagón ibérico, resumen, 20 de marzo de 2026"
