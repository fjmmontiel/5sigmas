---
title: "Ferrovial N.V. y la IA que ajusta un peaje"
description: "Cómo Cintra añade una corrección temporal de peaje a la tarificación dinámica y qué se puede atribuir a los modelos."
date: 2026-12-03
date_modified: '2026-12-25'
lang: es
seo_title: "Ferrovial N.V. y la IA que ajusta un peaje"
video_date: 2026-12-21
video: 09_ferrovial-video.mp4
video_poster: 09_ferrovial-video.jpg
video_title: "Ferrovial N.V. y la IA que ajusta un peaje"
video_summary: "Cómo Cintra añade una corrección temporal de peaje a la tarificación dinámica y qué se puede atribuir a los modelos."
video_duration: PT131.8S
video_captions: 09_ferrovial-video-visual-text.vtt
video_transcript: 09_ferrovial-video-transcript.html
video_chapters:
- name: "Dos rutas sobre el mismo asfalto"
  start: 0
  end: 11.033333
- name: "El ajuste es temporal"
  start: 11.033333
  end: 21.533333
- name: "Mil conductores elegibles"
  start: 21.533333
  end: 32.566667
- name: "Menos viajes y más ingreso unitario"
  start: 32.566667
  end: 43.6
- name: "La escala de LBJ"
  start: 43.6
  end: 54.633333
- name: "Lo que publica la ficha de RTPF"
  start: 54.633333
  end: 65.666667
- name: "El flujo anual necesario"
  start: 65.666667
  end: 76.666667
- name: "El efecto de unos centavos"
  start: 76.666667
  end: 87.7
- name: "Cuándo se recupera la inversión"
  start: 87.7
  end: 98.733333
- name: "La parte del tráfico expuesta"
  start: 98.733333
  end: 109.766667
- name: "Una comparación por intervalo"
  start: 109.766667
  end: 120.766667
- name: "Regresar a los carriles"
  start: 120.766667
  end: 131.8
---

# Ferrovial N.V. y la IA que ajusta un peaje

{{ include_html("snippets/analisis-de-empresas/ferrovial/laboratorio.html", anim_shell="on") }}

_Corte documental · 21 de diciembre de 2026._

## Una decisión antes de entrar al carril

Imaginemos una mañana en Dallas. Una conductora se acerca a un acceso donde puede continuar por los carriles generales o pagar por un trayecto que promete mayor fiabilidad. El precio anunciado cambia con las condiciones del tráfico. Para quien gestiona el carril de pago surge una pregunta difícil. Si los conductores lo eligen menos de lo previsto, ¿conviene bajar el precio, mantenerlo o esperar a que cambie la circulación? Una respuesta equivocada puede dejar capacidad sin utilizar o atraer más vehículos de los que el carril puede absorber. La escena es ilustrativa. No reconstruye una transacción concreta de Cintra.

La decisión tiene una historia tecnológica. Antes de incorporar aprendizaje automático, Cintra ya ajustaba los peajes mediante un algoritmo paramétrico. En 2022 explicó que un segundo sistema, Real-Time Propensity Factor, o RTPF, podía modificar temporalmente el precio ante cambios en la propensión de los conductores a utilizar el carril. El control volvía después al algoritmo base. La pregunta empresarial es cuánto añade esa corrección a una tarificación que ya respondía al tráfico. [Cintra, explicación de RTPF, enero de 2022][cintra] · [Ferrovial, ficha de proyecto][rtpf]

El negocio ofrece cifras recientes para situar la pregunta. En los primeros nueve meses de 2026, LBJ registró 36,1 millones de transacciones y un ingreso medio de 5,8 dólares por transacción. Son datos de la concesión completa. Para conocer el retorno del modelo habría que identificar qué decisiones cambió, qué ingresos o costes produjo esa diferencia y qué habría ocurrido con el algoritmo anterior. [Ferrovial, resultados 9M 2026, diap. 5][results]

{{ include_html("snippets/analisis-de-empresas/ferrovial/peaje.html", anim_shell="on") }}

## La infraestructura decide qué se puede vender

Un peaje electrónico puede registrar un trayecto sin obligar al conductor a detenerse ante una barrera. La autopista 407 ETR de Ontario ofrece un ejemplo de infraestructura con cobro electrónico y una concesión de larga duración. El acuerdo de 1999 estableció un periodo de 99 años. El operador identifica viajes mediante transpondedores o imágenes de matrícula según las condiciones de facturación. Ese sistema de cobro permite registrar el uso. La decisión sobre cuánto cobrar depende además de las reglas y tarifas aplicables. [Infrastructure Ontario, acuerdo de la 407, p. 157][ontario] · [407 ETR, condiciones de facturación][billing]

<figure>
  <img src="/assets/images/ferrovial/ontario.jpg" width="1440" height="1080" style="width:100%;height:auto" loading="lazy" decoding="async" alt="Autopista 407 ETR en el enlace con la 401 en Ontario">
  <figcaption><strong>407 ETR, Ontario.</strong> La autopista canadiense ilustra la historia del cobro electrónico. Los carriles con RTPF descritos por Cintra están en Texas.<br><small><a href="https://commons.wikimedia.org/wiki/File:Highway_407ETR_at_Highway_401.jpg">Haljackey · Wikimedia Commons</a> · 2013-06-17 · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

En Texas, los carriles gestionados de la red TEXpress ofrecen una elección diferente. Los usuarios pueden permanecer en los carriles generales gratuitos o acceder a carriles de pago. TxDOT describe un objetivo de velocidad de 50 millas por hora para los carriles gestionados. La tarifa variable ayuda a regular cuántos vehículos eligen esa opción. El valor para el conductor depende de las condiciones de ambas alternativas y del precio que ve antes de entrar. [TxDOT, TEXpress y carreteras de peaje de Dallas–Fort Worth][txdot]

El acuerdo de LBJ se firmó en 2009 y la apertura completa del corredor se produjo en septiembre de 2015. La concesión cubre actividades de diseño, financiación, construcción, operación y mantenimiento. Cuando Cintra sitúa en 2019 el trabajo sobre anomalías de elección, ya existía una infraestructura con años de operación. El proyecto de aprendizaje automático se apoyó en esa base de datos y de experiencia. La historia importa para valorar el coste de reproducirlo en otra carretera. [TxDOT, acuerdos LBJ][lbj] · [FHWA, ficha LBJ][fhwa] · [Ferrovial, RTPF][rtpf]

Una concesión de décadas puede acumular información sobre horas punta, composición del tráfico y respuesta a distintos precios. También tiene obligaciones que limitan la decisión comercial. Un precio que maximice ingresos en un intervalo puede atraer demasiados vehículos o incumplir objetivos de servicio. Un precio muy alto puede preservar la velocidad y reducir el número de usuarios. El resultado depende del equilibrio entre capacidad, demanda y condiciones del contrato.

La diferencia entre carreteras limita la comparación. La 407 ETR y los carriles de Texas pueden registrar viajes electrónicamente, pero las alternativas gratuitas, las reglas tarifarias y la estructura de propiedad son distintas. Tampoco hay evidencia en las fuentes revisadas de que la 407 utilice RTPF. Su utilidad aquí consiste en mostrar cuánto puede cambiar el ingreso de una concesión por decisiones tarifarias ajenas al modelo analizado.

## Dos algoritmos y una intervención temporal

El algoritmo base de Cintra ya respondía automáticamente a la velocidad, densidad y flujo. La ficha de Ferrovial describe un cálculo del precio cada cinco minutos. Esa frecuencia permite ajustar la tarifa conforme cambia la circulación. El algoritmo utiliza variables observables y reglas que el operador puede explicar. Para evaluar cualquier mejora posterior, esa capacidad constituye la referencia económica inicial. [Ferrovial, ficha de RTPF][rtpf] · [Cintra, «Introducing RTPF»][cintra]

La dificultad aparece cuando conductores que encuentran precios, ahorros de tiempo y horas parecidos toman decisiones diferentes. Una explicación posible es que las condiciones alrededor del acceso cambien la percepción del viaje. El porcentaje de camiones o la congestión en el punto de decisión pueden aportar información que la velocidad media del corredor recoge de forma imperfecta. Ferrovial describe modelos separados por entrada, capaces de buscar anomalías en la proporción de tráfico que elige el carril. [Ferrovial, «Finding More Efficient Solutions»][rtpf]

{{ include_html("snippets/analisis-de-empresas/ferrovial/avisos.html", anim_shell="on") }}

RTPF añade una corrección basada en esas señales. Según Cintra, cuando detecta una variación inusual de la propensión, el sistema puede subir o bajar temporalmente el precio y devolver después el control al algoritmo paramétrico. La ficha del proyecto habla de propuestas de ajuste durante la incorporación del flujo a producción. La explicación de 2022 describe una intervención automática. Las dos publicaciones corresponden a momentos y grados de detalle diferentes. [Cintra, «Introducing RTPF» y «Rolling it out»][cintra] · [Ferrovial, RTPF][rtpf]

La compañía declaró en enero de 2022 que utilizaba el sistema en LBJ, NTE y 35W TEXpress. La extensión prevista a otra concesión estadounidense era una intención de aquel momento. La evidencia examinada no permite dar por hecho que todos los activos actuales utilicen el modelo. Tampoco publica una relación de fechas de activación por acceso, versión de software o proporción de transacciones sujetas a una corrección.

Ferrovial identifica a BigML como colaborador de Cintra US desde 2018. La página conjunta describe datos de sensores y vehículos, modelos por pórtico y la posibilidad de que el personal revise los datos y vuelva a ejecutar el flujo. Esa capacidad de revisión es relevante para el coste de mantener el sistema. Quedan sin documentar los umbrales de intervención, las autorizaciones concretas y el procedimiento cuando falla una entrada. La devolución al algoritmo base descrita por Cintra tampoco acredita un retorno manual para cada situación. [Ferrovial y BigML, «Business Problem» y «Key Features»][bigml]

## Cuántos viajes más admite el carril sin perder velocidad

El algoritmo base de Cintra ya cambia el peaje cada cinco minutos y busca conservar al menos 50 millas por hora en los carriles gestionados. RTPF añade una corrección cuando la elección de los conductores se aparta de lo esperado en condiciones comparables. Cintra lo describe como una intervención temporal sobre el algoritmo existente, no como una tarifa independiente. [Cintra explica el RTPF y su relación con el algoritmo base](https://www.ferrovial.com/blog/es/2022/01/aprendizaje-automatico-asignacion-dinamica-de-precios-en-tiempo-real-cintra/).

{{ include_html("snippets/analisis-de-empresas/ferrovial/umbral-operativo.html", anim_shell="on") }}

Para valorar esa capa, el operador tendría que guardar cada intervalo en que intervino, el peaje que aplicó y el que habría propuesto la regla base con la misma velocidad, densidad, hora y ahorro de tiempo. También necesitaría registrar las condiciones externas que explican por qué el comportamiento se consideró anómalo. La unidad de comparación serían viajes elegibles en intervalos equivalentes, no todas las transacciones del corredor.

El gráfico plantea un ejercicio didáctico por cada mil conductores elegibles. La regla base produce 300 viajes completados en los tres estados. Con RTPF, el resultado supuesto sería 260, 300 o 340 viajes según cómo respondiera la demanda al ajuste. Son valores hipotéticos, no datos de LBJ, NTE o 35W. El cambio puede ser favorable si el aumento de captación cabe dentro del límite operativo. Si atrae tráfico que hace caer la velocidad por debajo del objetivo, más viajes no demostrarían una mejora del servicio.

El sistema puede elevar o reducir el precio. Una subida puede conservar la fluidez y perder usuarios que habrían pagado. Una bajada puede atraer viajes y acercar el carril a su capacidad. En ambos casos conviene separar el efecto de RTPF de cambios en clasificación vehicular, incidentes, clima y precio de los carriles generales. El propio relato de Cintra dice que el sistema considera variables ambientales y busca equilibrar captura y desempeño.

Una evaluación útil alternaría periodos comparables con la regla base y con RTPF, mantendría las obligaciones de velocidad y revisaría cada intervención excepcional. El denominador tendría que incluir todos los intervalos elegibles, también aquellos donde la capa no cambió el peaje. Luego se compararían viajes, velocidad y variación de ingresos por intervalo, descontando el coste de operación y revisión. Si la captación mejora sin deteriorar el servicio y el margen cubre esos costes, la tesis gana fuerza. Si el efecto desaparece al igualar condiciones, basta la regla base.

## El precio tiene límites de servicio

TxDOT fija como objetivo de diseño una velocidad de 50 mph en los carriles gestionados. Ferrovial explica que el marco contempla un tope flexible para las tarifas. En determinadas condiciones, el Mandatory Mode obliga a superar ese tope para mantener el nivel mínimo de servicio. La regla importa porque un ingreso medio mayor puede proceder de situaciones en las que las condiciones contractuales fuerzan el precio. [TxDOT, «TEXpress Lanes System»][txdot] · [Ferrovial, resultados 9M 2026, nota 1 de la diap. 5][results]

El modo obligatorio y RTPF responden a preguntas distintas. El primero se relaciona con el cumplimiento de un nivel de servicio bajo restricciones de tráfico. El segundo pretende ajustar la tarifa cuando la elección de los usuarios se desvía de lo esperado. Ambos pueden afectar al precio observado. Una evaluación que atribuya al modelo todos los aumentos de tarifa mezclaría mecanismos diferentes.

También importa el efecto sobre los carriles gratuitos. Si una bajada de precio atrae vehículos que antes viajaban por la vía general, puede mejorar la utilización del carril de pago. El impacto total dependerá de la congestión en ambos y de las entradas disponibles. La mejora de ingresos del operador puede coincidir con una ganancia de tiempo para usuarios o con un precio mayor por un servicio similar. Medir solo el ingreso deja abierta esa diferencia.

Una comparación útil tendría que conservar las restricciones de servicio y de precio en ambos escenarios. Si el algoritmo base se evalúa con un tope que en la práctica se supera por Mandatory Mode, el resultado no representa una alternativa viable. Si se compara una hora de congestión intensa con otra de circulación fluida, la diferencia puede reflejar la demanda. El marco contractual forma parte del cálculo económico.

## Qué dicen las cuentas de LBJ

En enero–septiembre de 2026, LBJ registró 36,1 millones de transacciones frente a 34,8 millones un año antes. El crecimiento publicado fue del 3,9 %. El ingreso medio por transacción pasó de 5,2 a 5,8 dólares. Ferrovial calcula un aumento del 12,0 % con las cifras sin redondear. Los ingresos del activo alcanzaron 211 millones de dólares frente a 181 millones y el EBITDA ajustado 176 millones frente a 152 millones. Son cifras del 100 % del activo. [Ferrovial, resultados 9M 2026, diap. 5][results]

La compañía atribuye parte del aumento del ingreso unitario a una mezcla favorable con más vehículos pesados y a mejoras tecnológicas de 2025 que perfeccionaron su clasificación. La conclusión de una vía de acceso de I-635 favoreció el uso de LBJ durante el tercer trimestre. Los mayores costes de seguros y tecnología afectaron al margen trimestral. El informe ofrece así varias explicaciones para cambios que, a primera vista, podrían parecer una sola historia de precios.

Los otros corredores de Dallas–Fort Worth muestran la importancia de separar volumen y valor unitario. En NTE las transacciones disminuyeron un 2,2 % mientras el ingreso por transacción aumentó un 17,1 %. En NTE 35W las variaciones fueron −0,2 % y +15,6 %. Ferrovial menciona más episodios de Mandatory Mode en ambos y restricciones de capacidad en algunos tramos de 35W. Una tarifa media mayor puede coexistir con menos viajes. [Ferrovial, resultados 9M 2026, diap. 4–6][results]

{{ include_html("snippets/analisis-de-empresas/ferrovial/corredores.html", anim_shell="on") }}

El informe financiero sirve para valorar el negocio de las concesiones. Su denominador incluye todas las transacciones reportadas, con independencia de que RTPF haya intervenido. No identifica los intervalos en que el modelo cambió el precio, la tarifa que habría aplicado el algoritmo base ni el ingreso resultante en ese escenario. Multiplicar la diferencia de ingreso medio por las transacciones actuales atribuiría al modelo efectos de mezcla, clasificación, reglas y tráfico.

La clasificación de vehículos ilustra el problema. Si un vehículo se identifica mejor y paga la tarifa que le corresponde, aumenta el ingreso registrado sin que haya cambiado la predicción de demanda. Esa mejora puede tener valor económico propio. Para estimar RTPF habría que comparar periodos con criterios de clasificación equivalentes o corregir explícitamente el cambio.

## Cuánto tendría que producir el modelo

La ficha de Ferrovial identifica 1,5 millones de dólares de inversión en innovación y un plazo de recuperación de dos a cuatro años. La cabecera sitúa el proyecto en 2019. La empresa no publica en esa ficha el calendario de desembolsos, los flujos netos utilizados para calcular el plazo ni el reparto entre licencias, integración, datos y mantenimiento. El plazo expresa una expectativa de recuperación cuya base no puede reconstruirse con la información disponible. [Ferrovial, cabecera de métricas RTPF][rtpf]

{{ include_html("snippets/analisis-de-empresas/ferrovial/capital-publicado.html", anim_shell="on") }}

{{ include_html("snippets/analisis-de-empresas/ferrovial/limites.html", anim_shell="on") }}

Una cuenta sencilla permite entender el orden de magnitud. Si una inversión de 1,5 millones se recuperase en cuatro años mediante flujos anuales constantes, necesitaría 375.000 dólares netos al año. En dos años necesitaría 750.000. El cálculo divide el desembolso inicial por el plazo y omite descuento, impuestos y variaciones de flujo. Es una condición ilustrativa de recuperación simple. No demuestra que Ferrovial haya generado esos importes ni que la cifra publicada incluya todos los costes.

Supongamos ahora un corredor hipotético con un millón de transacciones anuales expuestas a decisiones en las que RTPF podría intervenir. Tras comparar con el algoritmo base bajo condiciones equivalentes, imaginemos que el sistema añade 0,60 dólares de ingreso por transacción expuesta. El ingreso incremental sería de 600.000 dólares. Si el coste adicional anual de operación, revisión y soporte fuera de 150.000, quedarían 450.000 antes de recuperar la inversión inicial. Con un desembolso de 1,5 millones, la recuperación simple sería de unos 3,3 años.

La hipótesis cambia si solo 0,20 dólares por transacción son atribuibles al modelo. El ingreso adicional sería de 200.000 dólares y quedarían 50.000 tras los mismos costes anuales. La recuperación simple se alargaría a treinta años. Si los ingresos adicionales quedaran por debajo de los costes de operación, no habría recuperación con esos supuestos. Todos los valores de este ejemplo son ilustrativos y carecen de correspondencia con los flujos reales de LBJ.

El volumen expuesto merece tanta atención como el ingreso unitario. Una intervención puede afectar a pocos intervalos y producir un cambio relevante en cada uno. También puede alcanzar muchas transacciones con una diferencia mínima. Para aplicar el ejemplo al proyecto real habría que definir cuándo una transacción está expuesta a una corrección y evitar contar varias veces el mismo viaje. Los 36,1 millones de LBJ no proporcionan ese denominador.

{{ include_html("snippets/analisis-de-empresas/ferrovial/coste.html", anim_shell="on") }}

El coste también cambia al ampliar el sistema. Una plataforma compartida puede repartir parte del desarrollo entre corredores. Cada acceso puede requerir calibración, seguimiento de datos y validación propios. Si el patrón de elección cambia con las obras o con nuevas rutas alternativas, mantener el modelo puede exigir trabajo adicional. La decisión de extenderlo requiere estimar esos costes incrementales por activo y comparar el resultado con una mejora del algoritmo base.

## De la concesión a la cartera

Ferrovial declaró a septiembre de 2026 una participación del 54,60 % en LBJ, con consolidación global. En 407 ETR mantenía el 48,29 %, contabilizado por puesta en equivalencia. La participación en la 407 aumentó desde el 43,23 % en junio de 2025 mediante una compra de 1.990 millones de dólares canadienses. Los datos del activo y los ingresos consolidados del grupo tienen perímetros diferentes. La participación determina también cómo llegan los resultados económicos al accionista de Ferrovial. [Ferrovial, informe integrado 2025, p. 33][annual] · [Ferrovial, resultados 9M 2026][results]

La 407 registró ingresos de 1.790 millones de dólares canadienses en los nueve primeros meses de 2026, un 18,4 % más, mientras los kilómetros recorridos por vehículos cayeron un 1,7 %. Ferrovial señala la subida de tarifas de enero como principal motor del ingreso por peajes. El caso recuerda que precio y volumen pueden moverse en direcciones distintas. No aporta evidencia de una intervención RTPF en Ontario. [Ferrovial, resultados 9M 2026, apartado 407 ETR][results]

En el conjunto del grupo, los ingresos alcanzaron 7.402 millones de euros y el EBITDA ajustado 1.210 millones en el periodo. La segunda magnitud es una medida alternativa de rendimiento, con su definición y conciliación en el informe. Construcción y otras actividades forman parte del total. Los resultados de la cartera permiten apreciar la escala empresarial de Ferrovial. Para medir el retorno de RTPF se necesitan flujos propios del proyecto y su reparto entre socios.

La cartera sigue cambiando. Ferrovial comunicó el cierre comercial de I-24 en Tennessee en septiembre de 2026. Para I-285 East en Georgia, el consorcio liderado por Ferrovial fue seleccionado en octubre. GDOT situaba el cierre comercial en diciembre dentro del calendario previsto. La selección y el cierre comercial representan etapas diferentes. La ficha pública consultada no demuestra cierre financiero ni operación de los nuevos carriles. [Ferrovial, cierre comercial I-24][i24] · [Presentación I-24, diap. 3][i24slides] · [GDOT, I-285 East][i285]

En I-24, Ferrovial cifra en 21.000 millones de dólares el valor presente de los pagos a TDOT. El reparto de ingresos por encima del caso base se añade según las condiciones del acuerdo. Es una cifra de compromisos de la concesión, con un horizonte y una base distintos de la inversión anunciada para RTPF. Compararlas directamente daría una idea equivocada del gasto tecnológico. [Ferrovial, presentación I-24][i24slides]

## Otra aplicación, otra medida de éxito

Sentinel ofrece un contraste dentro de la cartera de innovación. El proyecto de Ferrovial Construcción, Adif, Alstom e Insitu arrancó en julio de 2016 con un presupuesto de 1,44 millones de euros, incluidos 646.000 euros de cofinanciación FEDER. La empresa describe pruebas en dos líneas en 2018 y un prototipo precomercial para crear un inventario georreferenciado de elementos ferroviarios. El personal de mantenimiento podía consultar ese inventario. [Ferrovial, Sentinel, «pruebas de validación»][sentinel]

El resultado documentado pertenece a una fase distinta de la tarificación de carriles. Una prueba de captura e inventario acredita que se pudo obtener información en las condiciones ensayadas. Para valorar el resultado económico haría falta saber cuántas decisiones u órdenes de mantenimiento cambiaron y cuánto costó mantener los datos al día. La ficha no publica esa frecuencia ni un ahorro realizado. Sumar su presupuesto al de RTPF ocultaría las diferencias de objetivo y de madurez.

Los dos casos comparten una pregunta de dirección. ¿Cuándo una información adicional modifica una decisión que ya tenía un procedimiento establecido? En Sentinel habría que seguir el uso del inventario. En RTPF se puede observar el precio aplicado y la elección posterior, siempre que se identifique la intervención. Cada proyecto requiere su propio denominador, sus costes y un resultado verificable.

## Una prueba que pueda cambiar la decisión

Para evaluar una ampliación de RTPF, el primer paso sería definir accesos y ventanas de comparación. En los corredores donde se declaró su uso, podría compararse el algoritmo base con el mismo algoritmo acompañado de RTPF. Si fuera viable, alternar periodos comparables de uso ayudaría a separar el efecto de cambios de tráfico. La comparación tendría que respetar los límites contractuales y mantener los objetivos de servicio.

El registro debería incluir precio ofrecido, tráfico con acceso a ambas opciones, proporción que elige cada una, tipo de vehículo, tiempo de viaje y dispersión de esos tiempos. También obras, incidentes, restricciones de capacidad y episodios Mandatory Mode. Para cada intervención harían falta su duración, el ajuste aplicado y la tarifa que habría propuesto la base. Una simulación puede reconstruir esa tarifa, aunque el comportamiento del conductor ante un precio alternativo requiere evidencia adicional.

La evaluación financiera mediría ingreso incremental y costes adicionales de operación, validación e integración. Después incorporaría inversión, vida útil y condiciones de reparto con socios o administraciones. El resultado del activo al 100 % y el que corresponde a Ferrovial deberían presentarse por separado. Una mejora agregada de la concesión puede tener una incidencia diferente sobre el efectivo distribuible.

La prueba también debe observar al conductor. Un aumento de ingresos con tiempos de viaje y fiabilidad sin cambios podría proceder de una tarifa mayor para quienes habrían usado el carril de todos modos. Si la corrección mejora la fiabilidad o reduce costes sin deteriorar el servicio, existiría una base más sólida para hablar de mejora operativa. Si el efecto desaparece al ajustar por mezcla, capacidad y precio obligatorio, la hipótesis de valor adicional de RTPF perdería fuerza.

Quedan dos escenarios posibles para una expansión. En el primero, el sistema identifica patrones útiles en accesos distintos y el coste por intervención cae al compartir infraestructura. Los resultados se mantienen en periodos posteriores a los usados para ajustar el modelo. En el segundo, cada corredor exige calibración costosa y los cambios de demanda se explican suficientemente con reglas más simples. El operador podría conservar el algoritmo base y concentrar la inversión en los accesos donde la diferencia estuviera demostrada.

La evidencia pública confirma una aplicación declarada de aprendizaje automático sobre una tarificación dinámica preexistente. También identifica el tamaño de la inversión anunciada y ofrece resultados recientes de las concesiones. Sigue pendiente medir qué parte del ingreso o del servicio cambió por RTPF y cuánto costó conseguirla. Esa comparación determinaría dónde merece la pena repetir la intervención y dónde conviene mantener la regla conocida.

## También en la colección

- [La coordinación de una operación aérea](14_iag.md)
- [Cómo observar antes una escala aeroportuaria](08_aena.md)
- [La economía de una decisión con información incompleta](35_solaria.md)

[cintra]: https://www.ferrovial.com/blog/en/2022/01/how-machine-learning-is-leveling-up-cintras-real-time-dynamic-pricing/
[rtpf]: https://www.ferrovial.com/en-ca/business/projects/real-time-propensity-factor/
[bigml]: https://www.ferrovial.com/en/south-summit/bigml/
[results]: https://www.sec.gov/Archives/edgar/data/1468522/000162828026067625/ferrovial-9m2026operatin.htm
[ontario]: https://www.infrastructureontario.ca/contentassets/cb2cf048813141cda82fbb32e1cc091b/amended_restated_services_agreement_hwy407.pdf#page=157
[billing]: https://407etr.com/en/billing-and-payment-terms
[txdot]: https://www.txdot.gov/discover/toll-roads-managed-lanes/txdot-toll-roads/dallas-fort-worth-area-toll-roads.html
[lbj]: https://www.txdot.gov/business/road-bridge-maintenance/alternative-delivery/i635/executed-agreements.html
[fhwa]: https://www.fhwa.dot.gov/ipd/project_profiles/tx_lbj_express.aspx
[annual]: https://static.ferrovial.com/wp-content/uploads/2026/02/25231840/iai-2025-ferrovial.pdf#page=33
[i24]: https://www.sec.gov/Archives/edgar/data/1468522/000146852226000069/a6kclosei-24choicelanesten.htm
[i24slides]: https://www.sec.gov/Archives/edgar/data/1468522/000146852226000077/prslideeng.htm
[i285]: https://www.dot.ga.gov/systems/ProjectDocuments/Projects/0013914/0013914_FactSheet.pdf#page=3
[sentinel]: https://www.ferrovial.com/es-es/negocio/proyectos/sentinel-sistema-inteligente-lineas-ferrocarril/
