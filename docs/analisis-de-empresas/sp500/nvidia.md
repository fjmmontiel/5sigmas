---
title: "NVIDIA · Vender capacidad que el cliente pueda poner a trabajar"
seo_title: "NVIDIA · Vender capacidad que el cliente pueda poner a trabajar"
description: "Qué cambia al desplegar los sistemas de NVIDIA, cómo se miden y qué falta para demostrar el retorno por carga."
lang: es
date: 2026-12-03
date_modified: 2026-12-03
hide:
  - navigation
video: nvidia-video.mp4
video_date: 2026-12-04
video_poster: nvidia-video.jpg
video_title: NVIDIA y el despliegue de cómputo
video_summary: Qué cambia al desplegar los sistemas de NVIDIA, cómo se miden y qué falta para demostrar el retorno por carga.
video_duration: PT51S
video_captions: nvidia-video-visual-text.vtt
video_transcript: nvidia-video-transcript.html
video_chapters:
- name: Un sistema se vuelve utilizable
  start: 0
  end: 17
- name: Comparar generaciones con SWE-2
  start: 17
  end: 34
- name: Importa la tarea aceptada
  start: 34
  end: 51
---

# NVIDIA · Vender capacidad que el cliente pueda poner a trabajar

**Corte de investigación:** 3 de diciembre de 2026.

**Interpretación propia.** El negocio de NVIDIA se amplía cuando el cliente
compra un sistema que puede poner a trabajar. Además del acelerador, el sistema
requiere red, software, alimentación y refrigeración. La oportunidad de NVIDIA
es asumir parte de la integración y vender más componentes por instalación.
Al operador le interesa saber si la capacidad termina trabajos con la calidad,
la fiabilidad y el coste que necesita. [NVIDIA, 10-K FY2026](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm)

## Lo que dejó preparado la etapa anterior

**Hecho documentado.** NVIDIA empezó con gráficos. Su cronología sitúa CUDA
como plataforma de cómputo paralelo en 2006. En 2016 presentó DGX-1 como un
servidor integrado con aceleradores, software y herramientas de desarrollo.
En abril de 2020 cerró la compra de Mellanox y convirtió su negocio de redes
en una unidad propia. **Interpretación propia.** Esos pasos le dieron trabajo
reutilizable en programación, diseño de sistemas y comunicación entre nodos.
Un cliente puede conservar parte de sus herramientas cuando sustituye un
sistema, como ilustra el caso de CoreWeave. [Cronología de NVIDIA](https://www.nvidia.com/en-us/about-nvidia/corporate-timeline/) ·
[DGX-1](https://nvidianews.nvidia.com/news/nvidia-launches-world-s-first-deep-learning-supercomputer) ·
[Carta sobre el cierre de Mellanox](https://blogs.nvidia.com/blog/building-the-new-NVIDIA-together/)

## Proceso 1 · Pasar una carga de inferencia a una nueva generación

**Declaración de las empresas.** Cognition ya entrenaba y servía inferencia
para Devin en CoreWeave. A principios de septiembre de 2026 los equipos de
ambas empresas montaron un clúster Vera Rubin NVL72. CoreWeave describe el
uso de su modelo operativo y herramientas existentes para las flotas GB200
y GB300. Los ingenieros de Cognition compararon la inferencia de SWE-2 con
un clúster GB200 NVL72. Cognition comunicó **hasta 4,8 veces** el rendimiento
agregado en tokens para esa carga. CoreWeave anunció disponibilidad y uso en
producción por ese cliente el 30 de septiembre. La prueba mide flujo de tokens
con una carga y una referencia definidas. Para trasladar el resultado a un
presupuesto hacen falta precio, utilización, latencia bajo carga y tareas de
programación aceptadas por el usuario. [CoreWeave, comunicado con resultado atribuido a Cognition](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Delivers-NVIDIA-Vera-Rubin-NVL72-Performance-at-Production-Scale-Starting-With-Cognition/default.aspx)

{{ include_html("snippets/analisis-de-empresas/sp500/nvidia/comparacion.html", anim_shell="on") }}

## Proceso 2 · Dar capacidad compartida a equipos industriales

**Declaración de la empresa.** En marzo de 2026 Roche comunicó la incorporación
de 2.176 GPU Blackwell en instalaciones propias de EE. UU. y Europa y más de
3.500 GPU al contar la nube. Entre los usos descritos, ingenieros de fabricación
pueden probar diseños y cambios de proceso con réplicas virtuales de líneas de
producción, usando bibliotecas Omniverse. El cambio observado es la ampliación de
capacidad compartida bajo un esquema híbrido. La publicación de Roche no detalla
qué líneas usaban ya simulación, cómo se reparten las GPU entre equipos ni cómo
se aprueba un cambio en planta. Para comparar con el proceso previo se necesitan
simulaciones completadas y validadas, horas de ingeniería, tiempo de cola y coste
por modelo útil, con el mismo perímetro de líneas. [Roche, anuncio de infraestructura y aplicaciones](https://www.roche.com/media/releases/med-cor-2026-03-16)

## Quién asume el coste y el riesgo

**Hecho documentado.** En el trimestre terminado el 25 de octubre de 2026,
NVIDIA registró 115.844 millones de USD de ingresos. Publicó 107.600 millones
para su plataforma Data Center, aproximadamente el 92,9 % del total según la
cifra redondeada publicada. El gasto en I+D fue de 7.454 millones y los pagos
por compras de inmovilizado e intangibles sumaron 4.422 millones. Son partidas
consolidadas de NVIDIA. La utilización y el coste de sus clientes se miden en
las instalaciones, con su propia financiación, precio de energía y horas de
operación. **Declaración de la empresa.** En noviembre NVIDIA comunicó el inicio de envíos
de Vera Rubin NVL72 y citó racks en funcionamiento en varios socios.
El calendario de una instalación depende también del operador y de sus
proveedores. [NVIDIA, resultados Q3 FY2027](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27pr.htm) ·
[NVIDIA, información financiera suplementaria](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/supplementalfinancialinfor.htm)

**Lectura alternativa.** Más ingresos pueden venir de una oleada de compras y
de más componentes por instalación. Para distinguirlo de una mejora económica
repetible hay que observar renovaciones después de que los clientes midan sus
cargas. AMD y HPE ya anunciaron en diciembre envíos de Helios por parte de HPE,
otra vía de integrar un sistema a escala de rack. La comparación útil exige una
misma carga, calidad y nivel de servicio. NVIDIA excluyó los ingresos de
cómputo Data Center procedentes de China de su previsión para el siguiente
trimestre, un límite geográfico explícito de la previsión. [AMD y HPE, anuncio del 2 de diciembre](https://newsroom.amd.com/news/amd-hpe-accelerate-ai-deployment-enterprise-modernization/) ·
[NVIDIA, previsión Q4 FY2027](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27pr.htm)

**Escenario propio hasta 2028.** La tesis gana fuerza si operadores de distintos
sectores publican renovaciones tras reducir el coste por trabajo aceptado, con
objetivos de calidad y latencia comparables y utilización sostenida. La
debilitarían instalaciones con colas largas por falta de energía, capacidad
infrautilizada o migraciones a otras plataformas que igualen el servicio por
menos. El hito observable es un resultado de operación comparable seguido de
una compra o renovación, con la carga y los precios declarados.

[Ver todos los análisis](../index.md)
