---
title: "IAG: quién decide dónde aparca el avión cuando peligra una conexión"
description: "Cómo British Airways usa itinerarios de conexión para asignar puestos y qué habría que medir para comprobar el resultado."
lang: es
seo_title: "IAG: quién decide dónde aparca el avión cuando peligra una conexión"
---

# IAG: quién decide dónde aparca el avión cuando peligra una conexión

_Corte de evidencia: 3 de diciembre de 2026._

## La decisión llega antes que el avión

Un vuelo entra en Heathrow con pasajeros que deben enlazar con otro avión. Dos puestos libres pueden parecer equivalentes en el plano y dejar tiempos de conexión muy distintos. British Airways describe una aplicación que incorpora los itinerarios de continuación de los pasajeros del vuelo entrante al asignar puestos. Ese es el cambio operativo verificable: la información de la reserva llega a una decisión de tierra antes de que el avión se detenga. La aerolínea afirma que la aplicación ha ahorrado 160.000 minutos de retraso. El comunicado no identifica el periodo, la unidad de observación ni cómo estima qué habría pasado con la asignación habitual. [British Airways, mayo de 2025][I1]

British Airways describe por separado una herramienta predictiva que combina datos operativos en tiempo real para identificar rutas con riesgo de retraso y dar tiempo a los equipos para intervenir. El primer caso usa itinerarios para asignar un recurso escaso. El segundo ayuda a anticipar dónde hará falta actuar. La aerolínea agrupa ambas herramientas con previsión y optimización y omite la arquitectura de la aplicación de puestos. Los 160.000 minutos pertenecen a la aplicación de asignación. [British Airways, mayo de 2025][I1]

## Un grupo, varios procesos operativos

British Airways e Iberia constituyeron el grupo mediante su fusión en enero de 2011. IAG incorporó Vueling en 2013 y Aer Lingus en 2015. El grupo también incluye LEVEL, IAG Loyalty e IAG Cargo. IAG reportó 33.213 millones de euros de ingresos y 5.024 millones de resultado de explotación antes de excepcionales en 2025. En una red de conexiones se vende el itinerario completo, mientras aviones, tripulaciones, puestos y franjas horarias tienen restricciones locales. IATA formaliza el intervalo mínimo estándar para transferir pasajero y equipaje entre vuelos. Ese umbral limita qué conexiones pueden programarse. La decisión de tierra responde a lo que sucede ese día. [IAG, historia societaria][I2] · [IAG, perímetro actual][I3] · [IAG, cuentas 2025, destacados financieros][I4] · [IATA, tiempos mínimos de conexión][I5]

La base digital precede a la capa predictiva. British Airways atribuyó parte de la mejora de 2025 a la modernización de sistemas de facturación, planificación de vuelos y control de carga. El comunicado de mayo enmarca las herramientas en una inversión de 100 millones de libras en resiliencia operativa, junto con cambios de prácticas en Heathrow y 600 puestos operativos adicionales. Con menos fallos de sistemas y más capacidad del equipo para actuar, una misma alerta puede tener efectos distintos. [IAG, cuentas 2025, British Airways][I6] · [British Airways, mayo de 2025][I1]

## Qué mide cada mejora de puntualidad

La sección de British Airways de las cuentas del grupo sitúa las salidas dentro de 15 minutos en el 80 % en 2025 frente al 73 % en 2024 para su red. La ficha de prensa de la aerolínea da un 82 % frente al 73 % para su red principal, y en mayo la aerolínea había comunicado un 86 % en Heathrow en el primer trimestre de 2025. Son ventanas y perímetros etiquetados de forma distinta. Ninguno mide el desenlace del pasajero en conexión. En paralelo, EUROCONTROL estimó que la puntualidad de salida del conjunto de Heathrow pasó del 70 % al 79 % y documentó menos regulaciones de flujo por meteorología que en 2024. Heathrow incluye vuelos de British Airways y el contexto aeroportuario no proporciona un control independiente de la aerolínea. Sí muestra que cambió el entorno en el que operaba el sistema. [IAG, cuentas 2025, British Airways][I6] · [British Airways, red principal][I7] · [British Airways, mayo de 2025][I1] · [EUROCONTROL, figura 8 del informe 2025][I8] · [EUROCONTROL, revisión anual 2025][I9]

El límite se volvió visible en 2026. A septiembre, la capacidad de IAG en asientos-kilómetro disponibles bajó un 0,2 % interanual, frente al crecimiento inicial previsto de alrededor del 3 %. El grupo citó cancelaciones ligadas al conflicto en Oriente Medio, disponibilidad de aviones por problemas de motores y disrupción del control aéreo. Una herramienta puede ayudar a reasignar un avión o avisar antes. Esas decisiones siguen sujetas a la capacidad de operar el vuelo y a las autorizaciones de la red. [IAG, resultados 9M 2026, capacidad operada][I10]

## Qué se puede compartir con otra aerolínea

El programa IAGi sí deja un rastro de transferencia de aprendizaje. Aer Lingus probó AISmartPlan con restricciones reales de vuelo, disponibilidad de aviones y personal. En mayo de 2026 IAG anunció que se estaba desplegando para planificar mantenimiento tras la prueba y que la aerolínea había firmado un acuerdo comercial plurianual. El responsable de planificación afirmó que tareas diarias que llevaban horas podían hacerse en minutos. La nota no cuantifica la cobertura del despliegue ni publica indisponibilidad evitada. Es una decisión de programación de trabajo. En otro documento IAG describe el Engine Optimisation System desarrollado por IAG.ai, también ligado a Aer Lingus, para el coste del ciclo de vida de motores. Las fuentes presentan productos y decisiones diferentes. [IAG, acuerdo AISmartPlan][I11] · [IAG, presentación de resultados 1S 2025][I12]

## Cómo comprobar que más pasajeros enlazan

La prueba útil empezaría por vuelos entrantes con pasajeros en conexión y más de un puesto operativo factible. En bancos de conexiones comparables, se mantendrían las reglas locales y se alternaría la visualización de la recomendación para el equipo autorizado. Se registrarían las alternativas disponibles en ese momento, la recomendación, la decisión efectiva y las razones para cambiarla. El primer resultado sería la proporción de conexiones perdidas por pasajero elegible, con el equipaje observado aparte. Medir también la espera hasta el puesto y los retrasos trasladados al siguiente vuelo evita premiar una conexión a costa de otra. Agrupar por banco o franja ayuda a capturar esa interferencia.

{{ include_html("snippets/analisis-de-empresas/iag/puesto-conexion.html", anim_shell="on") }}

El caso de negocio restaría el coste de operación e integración del sistema del coste evitado de recolocaciones y del tiempo operativo recuperado, usando importes observados y contabilizados una vez. Habría que publicar también los días con restricciones, los vuelos fuera de muestra y la incertidumbre. Solo entonces se sabría si la mejora acompaña a la decisión de asignar puestos o a una mejora general de la operación. [IATA, tiempos mínimos de conexión][I5] · [EUROCONTROL, figura 8 del informe 2025][I8] · [British Airways, mayo de 2025][I1]

[I1]: https://mediacentre.britishairways.com/pressrelease/details/22785
[I2]: https://www.iairgroup.com/media/4qxgaavc/iag-annual-report-and-accounts-2024.pdf#page=162
[I3]: https://www.iairgroup.com/about-us/
[I4]: https://www.iairgroup.com/media/vdghgv15/iag-annual-report-and-accounts-2025.pdf#page=4
[I5]: https://www.iata.org/en/publications/manuals/station-standard-minimum-connecting-time-mct/
[I6]: https://www.iairgroup.com/media/vdghgv15/iag-annual-report-and-accounts-2025.pdf#page=48
[I7]: https://mediacentre.britishairways.com/factsheet/details/86/25/43
[I8]: https://www.eurocontrol.int/sites/default/files/2026-05/eurocontrol-annual-network-operations-report-2025.pdf#page=16
[I9]: https://www.eurocontrol.int/sites/default/files/2026-01/eurocontrol-european-aviation-overview-20260123-2025-review.pdf#page=8
[I10]: https://www.iairgroup.com/media/u1raahgn/interim-management-statement-for-the-nine-months-to-30-september-2026.pdf#page=7
[I11]: https://www.iairgroup.com/press-releases/2026/international-airlines-group-iag-strengthens-operational-innovation-with-aismartplan-deployment-at-aer-lingus/
[I12]: https://www.iairgroup.com/media/fjhjg0gj/iag-results-presentation-h1-2025-v_final.pdf#page=21
