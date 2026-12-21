---
title: "Broadcom · Del silicio al coste por tarea"
seo_title: "Broadcom · Del silicio al coste por tarea"
description: "Cómo influyen los aceleradores de Broadcom y la infraestructura de inferencia privada en el coste por tarea completada."
lang: es
date: 2026-12-03
date_modified: 2026-12-03
hide:
  - navigation
video: broadcom-video.mp4
video_date: 2026-12-04
video_poster: broadcom-video.jpg
video_title: Broadcom y el rendimiento por carga
video_summary: Aceleradores e inferencia privada
video_duration: PT54S
video_captions: broadcom-video-visual-text.vtt
video_transcript: broadcom-video-transcript.html
video_chapters:
- name: El chip empieza por la carga
  start: 0
  end: 18
- name: Una configuración de prueba
  start: 18
  end: 36
- name: El equipo administra dónde corre
  start: 36
  end: 54
---

# Broadcom · Del silicio al coste por tarea

**Corte de investigación:** 3 de diciembre de 2026.

**Interpretación propia.** Broadcom puede cobrar en dos puntos de una decisión de IA. Ayuda a convertir las necesidades de un cliente de gran escala en silicio, red y racks. También ofrece software para que un equipo de TI despliegue modelos en su propia infraestructura. Cada vía tiene su propia unidad económica. En una importan la utilización y el rendimiento por vatio. En la otra también cuentan el coste de administrar la plataforma y el control efectivo del dato. [Broadcom, 10-K FY2025](https://www.sec.gov/Archives/edgar/data/1730168/000173016825000121/avgo-20251102.htm) · [Broadcom, VMware AI Factory](https://investors.broadcom.com/news-releases/news-release-details/broadcom-announces-vmware-ai-factory-enabling-faster-time)

{{ include_html("snippets/analisis-de-empresas/sp500/broadcom/recorrido.html", anim_shell="on") }}

## La capacidad que ya existía

**Hecho documentado.** Broadcom cerró la compra de VMware en noviembre de 2023 para ampliar su negocio de software de infraestructura. En octubre de 2025 comunicó envíos del conmutador Ethernet Tomahawk 6 Davisson, un producto distinto de un acelerador de IA. **Interpretación propia.** La empresa puede reutilizar la experiencia en conectar sistemas al ayudar a diseñar clústeres y ofrecer software a equipos que ya administran máquinas virtuales y contenedores. El primer proceso junta responsabilidades de diseño, de integración y de operación que corresponden a empresas distintas. [Broadcom, 10-K FY2025, «Acquisitions»](https://www.sec.gov/Archives/edgar/data/1730168/000173016825000121/avgo-20251102.htm) · [Broadcom, Tomahawk 6 Davisson](https://www.broadcom.com/company/news/product-releases/63626)

## Proceso 1 · Codiseñar un acelerador y medirlo antes del despliegue

**Declaración de las empresas.** OpenAI traduce los requisitos de sus modelos al diseño. Broadcom aporta implementación de silicio y redes, y Celestica participa en la integración de placas, racks y sistemas. En junio de 2026 ambas presentaron Jalapeño, orientado a inferencia. En agosto OpenAI publicó, con GPT-OSS 120B en InferenceX, un pico de aproximadamente 1,9 veces los tokens mixtos por segundo y kW frente a NVIDIA GB200, normalizado por potencia nominal del chip. El benchmark mide un punto de operación bajo esa configuración. El coste real del rack incluye energía del sistema, utilización, tiempos de espera y capacidad de mantener la calidad del servicio. **Objetivo anunciado.** El acuerdo de 2025 apuntaba a 10 GW hasta finales de 2029. OpenAI situó el comienzo del despliegue de Jalapeño a finales de 2026 y dijo que seguiría utilizando otros aceleradores. [OpenAI y Broadcom, colaboración de 2025](https://openai.com/index/openai-and-broadcom-announce-strategic-collaboration/) · [OpenAI y Broadcom, presentación de junio](https://openai.com/index/openai-broadcom-jalapeno-inference-chip/) · [OpenAI, resultados y apéndice de agosto](https://openai.com/index/jalapeno-first-results/)

## Proceso 2 · Preparar inferencia privada para un equipo editorial

**Declaraciones de las empresas.** Broadcom anunció VMware AI Factory en agosto de 2026 como un entorno que automatiza el aprovisionamiento sobre VMware Cloud Foundation, desde el servidor físico hasta la inferencia. En mayo, un responsable de Sistemas de Malayala Manorama explicó en un comunicado de Broadcom que el diario planeaba reutilizar su instalación de VMware para resumir contenidos, generar titulares y asistir a editores en su nube privada. El punto de partida es una instalación administrada por su equipo. El cambio propuesto añade modelos y controles dentro de ese entorno. El impacto se mediría en tiempo de preparación, respuesta editorial aceptada, costes de licencia y operación, y evidencia de que los permisos y la revisión funcionan. El testimonio documenta el plan y sus motivos. [Broadcom, VMware AI Factory](https://investors.broadcom.com/news-releases/news-release-details/broadcom-announces-vmware-ai-factory-enabling-faster-time) · [Broadcom, VCF 9.1, p. 2 «Customer and Partner Commentary»](https://investors.broadcom.com/node/64326/pdf#page=2)

## Dinero y riesgo de utilización

**Hecho documentado.** En el trimestre fiscal cerrado el 2 de agosto de 2026, Broadcom registró 29.591 millones de USD de ingresos, con 20.839 millones en semiconductores y 8.752 millones en software de infraestructura. La dirección cifró en 16.700 millones los ingresos de semiconductores de IA, dentro del negocio de semiconductores. El 10-Q describe además una garantía vinculada a arrendamientos de racks, con exposición máxima potencial no descontada de unos 29.000 millones de USD si se despliegan todos los racks del acuerdo. El informe indica que no se había pagado nada bajo esa garantía. El cliente de ese apartado no se identifica. [Broadcom, resultados Q3 FY2026](https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-third-quarter-fiscal-year-2026-financial) · [Broadcom, 10-Q, nota 10](https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm)

**Lectura alternativa y escenario propio hasta 2028.** Los ingresos pueden crecer por el calendario de entregas y por vender más componentes por instalación, incluso si al cliente le cuesta llenar la capacidad. La tesis ganaría fuerza con despliegues operativos que mantengan utilización y reduzcan el coste por trabajo aceptado, y con renovaciones de plataformas privadas tras medir el coste total. La debilitarían racks a la espera de energía o demanda, deuda asumida por una utilización insuficiente o migraciones a otras plataformas por coste y flexibilidad.

[Ver todos los análisis](../index.md)
