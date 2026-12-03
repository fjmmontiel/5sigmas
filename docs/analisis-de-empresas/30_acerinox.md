---
title: "Acerinox · Ver un defecto antes de acabar la bobina"
description: "Cómo distinguir volumen de inspección de la calidad predictiva y el retrabajo en la planta."
lang: es
seo_title: "Acerinox · Ver un defecto antes de acabar la bobina"
---

# Acerinox · Ver un defecto antes de acabar la bobina

**30 · IBEX 35 e inteligencia artificial · Corte de evidencia: 3 de diciembre de 2026**

Una plancha puede cumplir las especificaciones del acero y quedar fuera del acabado que pidió el cliente. Para el revestimiento del Santiago Bernabéu, Acerinox Europa empezó a fabricar planchas en 2021 y describió controles de brillo y reflectancia según su posición en el edificio. En 2024, el proveedor ISR afirmó que su sistema de visión, instalado en la planta de Acerinox Europa, había inspeccionado unas 6.000 planchas de ese proyecto. El recuento da una escala de uso para ese pedido. Las empresas no publicaron el número de defectos confirmados, cuántas planchas se recuperaron ni cuánto costó la inspección. [Acerinox, informe anual 2021, p. 99][A1] · [ISR, OIT Steel, julio de 2024][A2]

## El negocio que pone precio a un defecto

Acerinox nació en España en 1970. Su expansión incorporó North American Stainless en 1990 y Columbus Stainless en 2002. La compra de VDM Metals en 2020 y la de Haynes en 2024 formaron su división de aleaciones de alto rendimiento. Acerinox Europa, North American Stainless y Columbus son sus tres plantas integrales de inoxidable plano. Un proyecto de calidad de bobina tiene como referencia los requisitos del producto y de esa línea. Una mejora local puede cambiar cuántas toneladas se venden al grado previsto, necesitan reprocesado o se venden por debajo de su valor inicial. Medirlo en una planta permite evaluar el proceso sin arrastrar los resultados de otras divisiones. [Acerinox, resumen ejecutivo 2025, p. 2][A3] · [Acerinox, composición del grupo][A4]

## Inspeccionar una superficie y anticipar un defecto

La visión industrial ya se usaba antes de los programas recientes de IA. Una tesis de 2015 de la Universidad de Málaga, escrita por un participante en la implantación, documenta sistemas de inspección de óxido residual en las líneas AP2 y P4 de Acerinox Europa y AP1 de Columbus Stainless. Describe un problema práctico: cambios de reflectancia, manchas u otras marcas pueden parecer defectos y requerir verificación adicional. La cámara aporta una observación, cuya utilidad depende de distinguir una imperfección de un reflejo o un patrón normal del material. [J. M. Cañero Nieto, Universidad de Málaga, cap. 5 y figs. 9.18–9.20][A5]

ISR describe la estación OIT Steel como un sistema integrado en la línea que captura imágenes continuas de la superficie y busca defectos. Para el proyecto del Bernabéu, Acerinox confirma por separado que también midió el acabado y adaptó sus controles a los requisitos de cada posición. ISR ilustra la ventaja potencial de mirar más cerca del origen de una imperfección: el personal puede revisar la señal y corregir antes, reduciendo el tramo que se sigue produciendo con el mismo problema. El proveedor no identifica el algoritmo entrenado que utilizó para ese pedido ni presenta una comparación bajo la misma iluminación, acabado y ritmo de producción. La intervención del personal en ese ejemplo describe cómo podría usarse la señal, sin acreditar actuaciones concretas en el pedido. [Acerinox, informe anual 2021, p. 99][A1] · [ISR, OIT Steel, julio de 2024][A2] · [ISR, ficha técnica de inspección de acero][A6]

En 2023, Acerinox dijo que había lanzado en todas las fábricas de la división de inoxidable un proyecto de calidad predictiva para reducir defectos superficiales en laminación en frío. La misma página identifica como piloto un proyecto distinto de control estadístico en tiempo real para laminación en caliente, desplegado en Google Cloud. La extensión anunciada del primer proyecto establece un alcance organizativo. El informe no desglosa cuántas líneas lo usaban, qué variables predecían el defecto ni cómo se relacionaba con la estación de ISR. Tampoco da la tasa de defectos por tonelada ni los criterios con que se decide reprocesar, reclasificar o aceptar una bobina. [Acerinox, informe integrado 2023, p. 65][A7]

## Qué mejora el modelo y qué cambia al producir acero

Un estudio de Acerinox Europa y la Universidad de Cádiz comparó redes neuronales y regresión lineal múltiple en muestras de 17 grados de inoxidable laminadas en frío en el laboratorio. Estimó propiedades mecánicas, como resistencia y dureza. En el ensayo para aceros dúplex, la regresión obtuvo menor error cuadrático medio que las cuatro redes evaluadas para el límite elástico convencional y la dureza. Esas pruebas muestran por qué interesa conservar una base sencilla y comparar por propiedad y familia de material. Su variable de resultado no era el defecto superficial de una bobina en planta. [Contreras-Fortes et al., *Materials*, métodos y tabla 3][A8]

En 2025, Acerinox declaró una contribución de 42 millones de euros del programa Beyond Excellence. La calidad predictiva figuraba junto a otras medidas, como la instalación de sistemas de agitación en colada continua, en el eje de cliente valorado conjuntamente en 17 millones. Cambiar la estructura del acero mediante equipos de fabricación y mejorar cuándo se detecta una discontinuidad son acciones diferentes. El grupo no publicó una partida separada para el coste o el retorno de la calidad predictiva. Entre enero y septiembre de 2026 declaró 470 millones de euros de EBITDA, un 46 % más, con 411 millones de inoxidable y 59 millones de aleaciones. En el mismo informe estimó un impacto negativo de 24 millones por costes de energía y transporte asociados al conflicto en Oriente Medio. El volumen y el precio de los pedidos, la mezcla de productos y los costes de producirlos también cambian el resultado. [Acerinox, informe de gestión 2025, pp. 20–21][A9] · [Acerinox ante CNMV, 9M26, p. 6][A10]

{{ include_html("snippets/analisis-de-empresas/acerinox/inspeccion-y-calidad-predictiva.html", anim_shell="on") }}

## Qué medir antes de ampliar el sistema

Sobre el mismo tramo de bobina y con el control de calidad habitual en vigor, compararía la inspección existente y la alerta predictiva en paralelo. Un equipo de calidad comprobaría las señales y revisaría una muestra de tramos sin alerta, sin conocer el resultado de cada método. La comparación mantendría fijo el grado, el acabado, la línea y la velocidad de producción siempre que sea posible. Registraría defectos confirmados, omisiones, falsos avisos, metros desde el primer indicio hasta la intervención y toneladas que se reprocesan o se venden a otro grado.

La cuenta por tonelada entregada incluiría el coste de revisar cada señal, reprocesar acero, degradar su precio y mantener la estación y el software. Si anticipar el defecto sirve para cambiar la decisión, debería quedar una diferencia verificable en el tramo afectado o en la entrega al cliente.

## También en la colección

- [Cómo medir la calidad en un proceso siderúrgico](07_arcelormittal.md)
- [De un instrumento de apoyo a una comprobación en obra](12_acs.md)
- [Qué muestra una cifra de acierto y qué queda por medir](22_puig.md)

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
