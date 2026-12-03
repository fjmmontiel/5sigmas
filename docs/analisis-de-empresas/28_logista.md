---
title: "Logista: del código de barras a la ruta de reparto"
description: "Cómo NACEX pasa del registro del paquete al reparto y qué mide la entrega al primer intento."
lang: es
seo_title: "Logista: del código de barras a la ruta de reparto"
---

# Logista: del código de barras a la ruta de reparto

**Borrador de investigación · corte del 3 de diciembre de 2026**

## El problema es cumplir la entrega

**Interpretación propia.** Cuando un cliente pide recibir un paquete en otro lugar o momento, la red de reparto tiene que encajar ese cambio con el resto de la carga. En NACEX, la mensajería urgente de Logista, el historial digital hizo posible saber qué había ocurrido con cada envío. La planificación añade otra pregunta. ¿Cómo repartir recogidas y entregas entre vehículos y ordenarlas dentro de sus franjas? El mercado español de mensajería y paquetería movió **1.335 millones de envíos en 2025**, un **10 %** más que en 2024, según la CNMC. Es contexto sectorial, con operadores y servicios distintos. [L1] · [L3] · [L4] · [L8]

## Registrar el paquete, agrupar las paradas

**Declaración de la empresa.** En 2012, NACEX ya describía terminales móviles con transmisión en línea y confirmaciones de entrega por correo electrónico y SMS. En diciembre de 2014 presentó Smart Delivery. El mensajero podía leer el código de barras del envío con la cámara del teléfono y dejar disponible en tiempo real la prueba de entrega. NACEX también describió perfiles de destinatario con historial y estimación de probabilidad de entrega, sin explicar el método. La captura del evento y la estimación ya figuraban como funciones distintas. [L1]

**Declaración del proveedor.** Scandit describe cómo los franquiciados verificaban el paquete al recibirlo y los repartidores volvían a escanearlo al cargarlo. La integración con Android permitió leer varios códigos juntos y señalar en pantalla los paquetes previstos para la parada. El proveedor comunicó una lectura **aproximadamente dos veces más rápida** que con los dispositivos dedicados anteriores. Es una comparación de escaneo. Su caso comercial no publica la ventana o el protocolo de medición, ni aísla un cambio en entregas puntuales o kilómetros. [L2]

**Declaración de la empresa.** En mayo de 2022, Logista presentó Journey como una aplicación para los mensajeros de NACEX. La herramienta geocodifica direcciones y agrupa recogidas y entregas de forma automática. El repartidor puede llamar al destinatario para concertar otra hora o ubicación. El anuncio menciona aprendizaje automático y realidad aumentada, sin especificar qué algoritmo ejecuta cada tarea ni qué partía de reglas de negocio. La app conserva un punto claro de intervención del mensajero en el cambio acordado con el cliente. [L3]

**Declaración de la empresa.** En agosto de 2023, NACEX describió un proyecto de preparación de rutas con dos componentes. El agrupamiento reúne clientes por ubicación, demanda y preferencias. La optimización de rutas de vehículos con ventanas horarias busca recorridos que tengan en cuenta el tiempo, la distancia, el tráfico, la capacidad y el coste. Paco Ontiveros, de Transformación Digital de NACEX, señala que densidad y dispersión hacen necesario ajustar el método a las agencias y zonas. Su relato describe un proyecto ejecutado. Quedan sin documentar la proporción de rutas cubiertas, si ese motor forma parte de Journey, quién acepta o modifica la ruta y los resultados frente a la forma anterior de planificar. En 2026, Logista vuelve a declarar el uso de IA en rutas, inventario y demanda en su informe de sostenibilidad, con alcance de grupo. Ese mismo informe fecha la aprobación de su política de gobernanza de IA el 30 de septiembre de 2025. [L3] · [L4] · [L5]

{{ include_html("snippets/analisis-de-empresas/logista/primera-entrega-nacex.html", anim_shell="on") }}

## La capacidad de clasificar tiene otra unidad

**Declaración de la empresa.** En octubre de 2025, Logista comunicó que Körber había acabado la implantación del clasificador en el centro de NACEX en Santo Tirso, área de Oporto. El equipo lee códigos de barras por cinco caras y tiene **32 salidas**, con recirculación automática para resolver incidencias de clasificación. La capacidad comunicada era de **6.000 envíos por hora**. La instalación prueba que hay automatización física en un centro concreto. La capacidad nominal no indica cuántos paquetes pasan efectivamente en una hora ni mide el desempeño del método de planificación. [L6]

**Interpretación propia.** Escanear mejor, clasificar más rápido y preparar mejor la ruta pueden reducir problemas distintos. Un escaneo identifica el paquete para una parada. Un clasificador lo dirige a la salida correspondiente. El agrupamiento y la optimización buscan una asignación y un orden de visitas. Para atribuir una mejora al último paso habría que mantener comparables la capacidad del centro, la densidad de paradas y las alternativas de entrega a domicilio o en punto de recogida. Las publicaciones permiten ver las tres intervenciones, sin verificar una integración técnica entre ellas. [L2] · [L3] · [L4] · [L6] · [L9]

## Qué explica las cifras de negocio

**Hecho documentado.** En el ejercicio de octubre de 2025 a septiembre de 2026, Logista declaró **13.837 millones de euros** de ingresos y **1.840 millones** de ventas económicas. La dirección define ventas económicas como ingresos ordinarios menos aprovisionamientos, su medida de beneficio bruto. El EBIT ajustado subió un **3,3 %**, a **391 millones de euros**, mientras el beneficio de explotación bajó un **0,4 %**, a **317 millones**. El informe reconcilia ambas medidas e incluye, entre otros ajustes, reestructuración y amortización de activos de adquisiciones. [L7]

**Declaración de la empresa.** El área de transporte de Iberia registró **762 millones de euros** de ventas económicas, un **4,2 %** más. Esa cifra incluye más actividades que la mensajería urgente. Logista comunicó crecimiento de dígito sencillo alto de las ventas económicas del negocio *courier*, que atribuyó principalmente al mayor número de expediciones en España. El grupo también informó que en el ejercicio 2026 un **8 %** de los envíos de comercio electrónico de NACEX se realizó a puntos NACEX.shop, otro cambio en el modo de entregar que puede alterar los recorridos y los fallos de entrega. Estas publicaciones no desglosan el gasto recurrente del planificador, su coste de integración o la mejora comercial atribuible a sus rutas. [L5] · [L7] · [L9]

**Declaración de la empresa.** La efectividad en el primer intento de los servicios **premium** de NACEX fue del **94 % en FY2026**, frente al **89 % en FY2025** y a un objetivo del **93 %**. El informe describe un control diario de la hora límite de disponibilidad de la mercancía en plataforma. Esa puntualidad aguas arriba y la mezcla de puntos de entrega pueden influir en el dato de servicio. No se informa de una cohorte de rutas con el planificador ni de un grupo de comparación. [L4] · [L9]

## Qué comparación podría demostrar el valor

**Escenario propio · próximos doce meses.** Una prueba compararía rutas de franquicias equivalentes con el mismo conjunto de envíos y restricciones, usando la planificación habitual y la variante con agrupamiento y optimización. Registraría qué propuestas se aceptan o corrigen, minutos y kilómetros por entrega completada, puntualidad, intentos fallidos y carga de trabajo del repartidor. Mantendría comparables los horarios, la densidad de paradas, el centro de salida y la mezcla de entregas en domicilio y puntos de recogida. Para estimar el efecto neto, incluiría licencias, soporte y tiempo de planificador. Si mejora el tiempo de escaneo o aumenta la capacidad del centro y los indicadores de ruta apenas cambian, esas mejoras pertenecerían a los procesos de captura o clasificación. [L2] · [L3] · [L4] · [L6] · [L9]

## También en la colección

- [Coordinar la operación a partir de sus hitos](08_aena.md)
- [Qué cambia cuando el trabajo de campo empieza con mejores datos](16_cellnex.md)
- [Quién presta el servicio después de registrar una petición](13_amadeus.md)

[L1]: https://blog.nacex.es/2014/nacex-agiliza-las-entregas-con-la-app-smart-delivery/ "NACEX, Smart Delivery, 30 December 2014"
[L2]: https://www.scandit.com/resources/case-studies/nacex/ "Scandit, NACEX case study"
[L3]: https://www.logista.com/es/home/media/press-releases/20220510.html "Logista, NACEX Journey, 10 May 2022"
[L4]: https://marketing.eae.es/prensa/EAE%20AI_potencialidades_desafios.pdf#page=26 "Paco Ontiveros of NACEX in EAE Business School, 2023, p. 26"
[L5]: https://www.logista.com/content/dam/documents/logista-corporate/informe-anual-qrs/es/Informe%20de%20Sostenibilidad%20Logista%202026%20VF%202026-05-11.pdf#page=140 "Logista, FY2026 Sustainability Report, innovation"
[L6]: https://www.logista.com/es/home/media/press-releases/20251021.html "Logista, Santo Tirso sorter, 21 October 2025"
[L7]: https://www.logista.com/content/dam/documents/logista-corporate/economic-financial-information/results-presentations/es/2026/1.%20Informe%20de%20Resultados%20FY26%20VF.pdf#page=3 "Logista, FY2026 results, 6 November 2026"
[L8]: https://www.cnmc.es/prensa/informe-anual-postal-20260805 "CNMC, 2025 postal and parcel sector, 5 August 2026"
[L9]: https://www.logista.com/content/dam/documents/logista-corporate/informe-anual-qrs/es/Informe%20de%20Sostenibilidad%20Logista%202026%20VF%202026-05-11.pdf#page=119 "Logista, FY2026 Sustainability Report, first delivery and NACEX.shop"
