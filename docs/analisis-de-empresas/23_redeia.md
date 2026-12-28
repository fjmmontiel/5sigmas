---
title: "Redeia: prever cuánta eólica llegará a la red"
description: "Cómo RedEOL incorpora la respuesta al precio y qué evidencia falta para medir su valor en la operación eléctrica."
date: 2026-12-03
date_modified: 2026-12-26
lang: es
seo_title: "Redeia: prever cuánta eólica llegará a la red"
video_date: 2026-12-21
video: 23_redeia-video.mp4
video_poster: 23_redeia-video.jpg
video_title: "Redeia: prever cuánta eólica llegará a la red"
video_summary: "Cómo RedEOL incorpora la respuesta al precio y qué evidencia falta para medir su valor en la operación eléctrica."
video_duration: PT131.166667S
video_captions: 23_redeia-video-visual-text.vtt
video_transcript: 23_redeia-video-transcript.html
video_chapters:
- name: "El viento sopla, pero baja el precio"
  start: 0
  end: 11.033333
- name: "La red que alimenta la previsión"
  start: 11.033333
  end: 22.033333
- name: "Dos evaluaciones del pronóstico"
  start: 22.033333
  end: 33.066667
- name: "Tres previsiones de una misma hora"
  start: 33.066667
  end: 44.1
- name: "Dos errores se anulan en el total"
  start: 44.1
  end: 55.133333
- name: "La misma potencia de partida"
  start: 55.133333
  end: 66.166667
- name: "El ajuste que paga el modelo"
  start: 66.166667
  end: 77.2
- name: "Quién recibe cada importe"
  start: 77.2
  end: 87.033333
- name: "El coste crece más que la energía"
  start: 87.033333
  end: 98.066667
- name: "La inversión hasta septiembre"
  start: 98.066667
  end: 109.1
- name: "Cuatro años de inversión prevista"
  start: 109.1
  end: 120.133333
- name: "Del viento al sol"
  start: 120.133333
  end: 131.166667
video_takeaways:
  - "El viento determina la producción posible."
  - "El precio puede cambiar cuánto entrega cada parque."
  - "Para evaluar la previsión hay que contrastarla con la producción medida."
---

# Redeia: prever cuánta eólica llegará a la red

{{ include_html("snippets/analisis-de-empresas/redeia/laboratorio.html", anim_shell="on") }}

*Corte documental · 21 de diciembre de 2026*

Son las diez de la mañana en una sala de control. Imaginemos dos parques con viento suficiente para entregar 100 megavatios cada uno durante la próxima hora. Sus programas de generación son distintos. Uno espera entregar toda su potencia. El otro ha reducido su programa ante un precio de mercado muy bajo. Si la previsión se limita al viento, los dos parecen aportar 200 megavatios. Si el segundo entrega los 40 que ha programado, faltarán 60 respecto a esa primera estimación. Al operador le interesa saberlo antes de que llegue la hora.

La escena es hipotética. No describe una incidencia registrada ni el resultado de un modelo de Redeia. Ilustra un cambio en la información disponible. Red Eléctrica, la filial que opera el sistema eléctrico español, declara que en agosto de 2026 puso en producción RedEOL para anticipar reducciones de generación eólica asociadas a precios bajos o negativos. El viento sigue siendo una entrada esencial. La previsión incorpora también señales de lo que los productores podrían decidir entregar. [Red Eléctrica, previsión renovable][R1]

El cambio tiene interés para quien sigue el negocio de Redeia. El operador necesita estimaciones útiles para coordinar el sistema. La empresa también invierte en una red física cuya retribución responde a reglas específicas. Para valorar el modelo hay que seguir la información desde la previsión hasta una decisión operativa y, si cambia esa decisión, hasta su coste. Las fuentes públicas permiten describir el primer paso. Los siguientes requieren datos que la empresa aún no ha publicado para RedEOL.

<figure>
  <img src="/assets/images/redeia/enix.jpg" width="1440" height="809" loading="lazy" decoding="async" alt="Aerogeneradores en la cresta del parque eólico de Enix, Almería">
  <figcaption><strong>De la sierra a la red.</strong> Parque eólico de Enix, en Almería. La foto ilustra el recurso eólico. Se desconoce cómo responde este parque al precio y si forma parte del conjunto modelizado por RedEOL.<br><small><a href="https://commons.wikimedia.org/wiki/File:Parque_eolico_enix_4.jpg">MdeVicente · Wikimedia Commons</a> · 2024-11-23 · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Redimensionada y recomprimida</small></figcaption>
</figure>

## Del viento disponible a la energía entregada

Una previsión meteorológica estima el recurso disponible en una zona. La potencia que podría producir un parque depende de ese recurso y de las características de sus máquinas. La energía que finalmente entrega puede variar por disponibilidad, límites de la red o decisiones comerciales. Una turbina parada por mantenimiento y otra que reduce producción ante un precio bajo pueden dejar una diferencia parecida entre potencial y entrega. Para el operador, la causa importa porque cambia lo que cabe esperar en las horas siguientes.

Red Eléctrica distingue dos previsiones. La de potencial estima la generación máxima a partir del recurso eólico o solar. La de producción intenta anticipar la energía que llegará al sistema e incorpora factores externos que limitan la entrega. La empresa reconoce que todavía necesita mejorar la calidad de los datos para separar el efecto de las limitaciones de red, las señales de mercado y la participación en servicios de balance. Esa separación condiciona lo que se puede aprender de las diferencias entre previsión y medida. [Red Eléctrica, previsión renovable][R1]

RedEOL trabaja en dos etapas. Primero analiza el comportamiento de cada instalación para identificar cuáles parecen responder al precio y a partir de qué umbral. Después, una red neuronal de tipo perceptrón multicapa estima la producción esperada de los parques sensibles al precio. Utiliza el potencial renovable, los precios del mercado diario, los programas de mercado y los umbrales identificados. La descripción pública explica las entradas y la finalidad. Quedan sin publicar las reglas exactas de selección, la frecuencia de actualización de los umbrales y el error por parque u horizonte. [Red Eléctrica, descripción de RedEOL][R1]

{{ include_html("snippets/analisis-de-empresas/redeia/prevision-eolica-redeol.html", anim_shell="on") }}

Un umbral observado tampoco revela por sí solo el coste de producir. Los contratos, las obligaciones de una instalación y sus condiciones técnicas pueden alterar su exposición al precio del mercado diario. Dos parques con viento parecido pueden seguir programas distintos. Una asociación histórica entre precio y producción puede cambiar cuando cambia la cartera de contratos o cuando entra un nuevo servicio de ajuste. Para juzgar la previsión interesa observar cómo responde el modelo a esos cambios y cuántas veces confunde una parada técnica con una reducción comercial.

## El precio negativo ya tiene un registro

El mercado ofrece un ejemplo real de la señal que motiva el proyecto. OMIE registra para España un precio mínimo del mercado diario de −15 euros por megavatio hora en mayo de 2025. En ese mes, el precio medio aritmético del mercado diario fue de 16,93 euros por megavatio hora. La tabla mensual permite ver cómo un mínimo negativo puede convivir con una media positiva. El mínimo identifica un extremo de los precios casados. Por sí solo dice poco sobre las horas en que cada parque estuvo expuesto a ese precio. [OMIE, informe mensual de julio de 2025, tabla 5.7, p. 37][R12] · [OMIE, informe anual 2025, tabla 1.5, p. 16 del PDF][R2]

El episodio ocurrió más de un año antes del despliegue anunciado de RedEOL. Sirve para preguntar qué habría previsto cada método si hubiera dispuesto de los datos disponibles antes de la entrega. El registro de OMIE carece de información sobre qué instalaciones redujeron generación por motivos comerciales. Para establecerlo habría que cruzar precios, programas, medidas y disponibilidad de los parques. Tampoco basta con observar que una instalación produjo menos de lo que sugería el viento. La diferencia puede deberse a una avería, a una instrucción del operador o a un error en la estimación del recurso.

El caso de mayo permite plantear una comparación concreta. Tomaría intervalos de precio negativo y otros de precio bajo, junto con horas de precio positivo y viento comparable. Para cada uno guardaría las previsiones tal como estaban disponibles antes de la entrega. Después contrastaría las tres series con la producción medida. Una comparación hecha con el precio definitivo cuando aún no se conocía, o con una medida corregida días después, podría favorecer al modelo por información que el operador no tenía al decidir.

## Tres previsiones para una misma hora

La primera referencia sería la previsión de potencial basada en el recurso. La segunda utilizaría ese potencial y el programa de generación, con una regla sencilla que limitase la entrega prevista cuando el programa fuera menor y se cumpliese una condición de precio fijada de antemano. La tercera sería RedEOL. Las tres deberían usar la misma hora de emisión, horizonte y conjunto de parques. Si falta un dato, conviene registrar la ausencia y aplicar una regla común para mantener comparables las observaciones.

La segunda referencia merece atención porque el programa ya contiene información del productor sobre la entrega esperada. Si una regla sencilla captura casi toda la mejora frente al potencial meteorológico, la red neuronal tendría que justificar su coste con una ganancia adicional. Puede que el modelo aprenda diferencias entre parques que la regla pierde. También puede que la ventaja se concentre en unos pocos días de precios extremos. Ambas posibilidades importan para decidir dónde mantener el modelo y dónde bastaría una estimación más sencilla.

Consideremos una hora hipotética con tres parques. La previsión meteorológica suma 300 MWh. Los programas y la regla de precio dan 245 MWh. RedEOL estima 230 MWh y la medida posterior suma 220 MWh. El error absoluto agregado sería de 80 MWh para el potencial, 25 para la regla y 10 para RedEOL. En esa hora, la mejora del modelo frente a la regla sería de 15 MWh de error absoluto. Son números ilustrativos elegidos para mostrar la cuenta, sin relación con una evaluación publicada por REE.

{{ include_html("snippets/analisis-de-empresas/redeia/hora.html", anim_shell="on") }}

El ejemplo puede esconder errores que se compensan. Si un parque entrega 20 MWh más de lo previsto y otro 20 menos, el error agregado es cero. La suma de errores absolutos por parque asciende a 40 MWh. Publicaría ambas medidas y señalaría el horizonte de previsión. También separaría horas con restricciones técnicas y fallos de disponibilidad. El error agregado ayuda a observar el balance del sistema. El detalle por instalación ayuda a comprobar si una mejora aparente procede de compensaciones entre errores grandes.

{{ include_html("snippets/analisis-de-empresas/redeia/balance.html", anim_shell="on") }}

Dos horas con el mismo viento y precio pueden terminar con entregas muy distintas si cambia el límite de red. Para evaluar RedEOL conservaría la hora a la que se conoció la restricción. Incluir en la previsión una orden posterior le daría una ventaja imposible de repetir en la sala de control.

{{ include_html("snippets/analisis-de-empresas/redeia/contraste.html", anim_shell="on") }}

El momento de la orden también cambia la interpretación económica. Si el operador ya conocía el límite, una previsión de entrega ajustada podría evitar comprar energía de balance con poco margen. Si la orden se emitió después, el mismo desvío mide la exposición a un cambio de red. Publicar ambas series por separado permitiría saber dónde conviene mejorar el pronóstico y dónde ayudaría más acelerar la comunicación de restricciones.

## Lo que sabemos de la generación anterior

RedEOL llega a una operación que llevaba años utilizando previsiones. Red Eléctrica documentó en su informe de 2006 la puesta en marcha del Centro de Control de Energías Renovables, conocido como Cecre. El centro incorporó información de instalaciones renovables al control eléctrico. La documentación actual de REE sitúa la visibilidad mediante telemedidas en torno al 98 % de la potencia eólica y al 94 % de la fotovoltaica, excluido el autoconsumo. La compañía recibe medidas en tiempo real de instalaciones de más de 1 MW con independencia del nivel de tensión al que estén conectadas. [REE, informe anual 2006, sección de operación, p. 19 del PDF][R5] · [Red Eléctrica, previsión renovable][R1]

La cobertura de potencia ayuda a entender qué parte del sistema observa el operador. No mide la exactitud de una previsión. Una instalación visible puede comunicar una medida con retraso o tener datos incompletos. La potencia instalada tampoco equivale a la energía producida durante un intervalo. Para usar la medida como referencia de evaluación habría que conocer su calidad, el momento de recepción y las correcciones posteriores. Los parques fuera de cobertura necesitan un tratamiento explícito si se pretende extender el resultado al conjunto de la eólica.

Un resumen presentado en CIGRE por técnicos de Red Eléctrica y Ravenwits sitúa en junio de 2025 la entrada en producción de modelos eólicos basados en aprendizaje profundo. Sus autores citan una reducción del error del 1,58 % en una evaluación de 2022 y una mejora del 3,5 % en mayo de 2025. Describen previsiones por instalación y modelos que combinan históricos de producción con campos meteorológicos. El resumen también señala trabajo futuro de validación en línea para parques individuales y fotovoltaica. [CIGRE, Renewable energy forecasting with Deep Learning tools, D2_11642_2026][R7]

El resumen público carece de la fórmula de error, los denominadores y el detalle del comparador. No permite reconstruir si los porcentajes expresan cambios relativos o diferencias entre valores de una métrica expresada en porcentaje. Tampoco identifica esos resultados con RedEOL, cuyo despliegue declarado es posterior. Para seguir la evolución de la precisión pediría una serie con la misma definición de error, horizonte y población de parques. Las cifras históricas muestran que hubo evaluaciones previas. La magnitud de la mejora específica de RedEOL sigue abierta.

## Quién decide cuando cambia la previsión

Una diferencia de previsión puede alterar la imagen del balance futuro. El operador necesita valorar si dispone de recursos suficientes para mantener el equilibrio entre generación y demanda. La Ley del Sector Eléctrico atribuye a Red Eléctrica funciones de operación del sistema y la identifica, con las excepciones legales, como transportista único. Como operador coordina el sistema y aplica los procedimientos correspondientes. Como transportista desarrolla y mantiene la infraestructura de transporte. La estimación eólica sirve al primer conjunto de funciones. [Ley 24/2013, arts. 30, 34 y 36][R3]

El procedimiento concreto depende del horizonte y del problema físico. Una reducción comercial decidida por un productor puede dejar energía por cubrir respecto de un programa anterior. Una restricción técnica puede exigir cambios de generación para respetar condiciones de seguridad de la red. Los procedimientos de operación establecen cómo se examinan programas y restricciones. Los servicios de ajuste incluyen mecanismos de balance y de solución de restricciones con reglas propias. Una alerta de previsión no equivale por sí sola a una orden de subir o bajar producción. [CNMC, procedimientos 3.1 y 3.2, resolución de marzo de 2025][R4] · [REE, servicios de ajuste][R13]

Para observar el uso real de RedEOL habría que registrar qué previsión estaba disponible en cada decisión, qué margen había y qué intervención se eligió. Un cambio de previsión puede no modificar ninguna acción si existe margen suficiente. También puede adelantar una acción que de todos modos habría sido necesaria. En ese caso, el valor podría aparecer en el momento o coste de la intervención. Las fuentes consultadas describen el modelo y el marco operativo. Queda pendiente saber cuántas decisiones cambiaron, quién revisó cada caso y qué alternativas estaban disponibles.

Hay un límite importante para cualquier interpretación de seguridad. La investigación de ENTSO-E sobre el apagón ibérico del 28 de abril de 2025 identificó una combinación de oscilaciones, deficiencias de control de tensión y potencia reactiva, diferencias en las prácticas de regulación y desconexiones de generación. La secuencia ocurrió antes del despliegue de RedEOL. La previsión del balance de energía y el control de tensión responden a problemas físicos diferentes. Atribuir al nuevo pronóstico capacidad para evitar un apagón de ese tipo exigiría una demostración específica que la documentación consultada no ofrece. [ENTSO-E, investigación del apagón ibérico][R11]

## El coste del sistema y los ingresos del operador

En los nueve primeros meses de 2026 Redeia comunicó inversiones de 1.139 millones de euros en el grupo. Red Eléctrica recibió 1.092 millones. El plan estratégico 2026–2029 prevé 6.500 millones en el conjunto del grupo y 6.000 millones en el operador y transportista nacional. Elewit, la plataforma tecnológica del grupo, contempla unos 40 millones de euros para innovación y digitalización durante el periodo. La cifra abarca una cartera de proyectos. No se publica qué parte corresponde a desarrollar, integrar y mantener RedEOL. [Redeia, resultados 9M26][R8] · [Redeia, plan estratégico 2026–2029][R9]

{{ include_html("snippets/analisis-de-empresas/redeia/capital-publicado.html", anim_shell="on") }}

Otra cifra mide el funcionamiento del sistema en una escala distinta. Según la nota de REE del 1 de diciembre, el coste estimado de las restricciones técnicas entre enero y noviembre de 2026 fue de unos 4.358 millones de euros. La retribución regulada de Red Eléctrica como operador del sistema ascendió a 98,77 millones en esos once meses. La primera cantidad remunera energía ofertada y proporcionada principalmente por generadores. La segunda corresponde al operador y está regulada. Confundir ambas magnitudes distorsionaría cualquier estimación del negocio de Redeia. [REE, servicios de ajuste a noviembre de 2026, pp. 1–2][R10]

{{ include_html("snippets/analisis-de-empresas/redeia/cuentas.html", anim_shell="on") }}

La misma nota informa de un aumento interanual del 21 % en la energía necesaria para resolver restricciones técnicas y del 41,7 % en su coste para la demanda. REE relaciona la diferencia con el precio ofertado por los agentes. El periodo incluye meses anteriores y posteriores a agosto. El importe depende de las condiciones de la red, de la energía que se necesita movilizar y de las ofertas disponibles. Una subida o bajada del coste total después de agosto no aislaría el efecto del pronóstico eólico.

## Una prueba económica que puede salir mal

Para valorar RedEOL propondría dos comprobaciones consecutivas. La primera mediría precisión en paralelo sin cambiar las decisiones reales. Guardaría las previsiones emitidas, la disponibilidad de datos y la producción observada. Compararía el error con la regla sencilla por horizonte, precio y causa de reducción. Separaría los parques identificados como sensibles al precio de los demás. Antes de mirar los resultados fijaría qué diferencia mínima justificaría continuar la evaluación y cómo trataría datos ausentes y cambios en la composición del parque.

La segunda comprobación seguiría las decisiones. En una simulación operativa autorizada, el equipo reconstruiría episodios con las mismas restricciones físicas y las ofertas que estaban disponibles en ese momento. Compararía las acciones elegidas con cada previsión. Habría que comprobar si el cambio de información modifica la cantidad, el momento o el precio de los recursos movilizados. Cuando una acción altera el estado de la red en intervalos posteriores, la simulación tendría que seguir ese efecto para evitar contabilizar dos veces el mismo beneficio.

Un ejemplo hipotético muestra el umbral económico. Supongamos que en un episodio la previsión más precisa permite evitar 10 MWh de ajuste a un coste neto de 80 euros por MWh, calculado después de considerar la alternativa que sustituye. El beneficio bruto sería de 800 euros. Si operar e integrar el modelo costara 500 euros adicionales imputables al episodio, quedarían 300 euros. Si solo se evitasen 4 MWh, el beneficio bruto caería a 320 euros y el saldo sería negativo en 180 euros. Son supuestos de cálculo. La reducción del error de 15 MWh del ejemplo anterior no garantiza que se eviten 10 MWh de ajuste.

{{ include_html("snippets/analisis-de-empresas/redeia/coste.html", anim_shell="on") }}

La cuenta exige distinguir el ahorro para el sistema de los ingresos de la empresa. El coste neto de una acción depende de qué recurso la sustituye, del precio de las ofertas y de posibles efectos posteriores. El coste del modelo incluiría datos, infraestructura, seguimiento y trabajo de los equipos. Para una evaluación anual habría que distribuir esos costes con un criterio explícito y observar suficientes episodios para estimar la incertidumbre. Un gráfico económico podría comparar los dos saldos hipotéticos, 300 y −180 euros, mostrando en ambos casos el coste fijo supuesto de 500 euros.

La hipótesis quedaría debilitada si la regla sencilla lograse una precisión similar, si las decisiones no cambiasen o si el coste de los recursos alternativos absorbiese la ganancia. También podría aparecer una mejora informativa sin ahorro medible en el periodo observado. Publicar ese resultado ayudaría a decidir si mantener la herramienta por su utilidad operativa, ampliar la muestra o revisar el diseño. Para atribuir ahorro haría falta documentar el vínculo entre la previsión, la acción y su coste bajo condiciones comparables.

## Qué está desplegado y qué queda por demostrar

La evidencia disponible sitúa RedEOL en producción desde agosto de 2026 y describe un mecanismo concreto para incorporar la sensibilidad al precio a la previsión eólica. REE trabaja en extender el enfoque a la fotovoltaica con RedSOLAR. La telemedida existente y la experiencia del centro de control ofrecen una base para evaluar ambos procesos. La ampliación cambiaría la población de instalaciones y requeriría su propia comprobación. [Red Eléctrica, previsión renovable][R1]

Para un lector de negocio, la siguiente publicación útil sería una comparación de error con la misma población y los mismos horizontes, acompañada de ejemplos de decisiones que cambiaron. Después vendrían el coste neto para el sistema y los recursos empleados en mantener el modelo. Hasta disponer de esos datos, las inversiones del grupo y los costes de ajuste describen la escala de la operación eléctrica. El rendimiento económico atribuible a RedEOL permanece sin cuantificar.

Volvamos a los dos parques de la sala de control. El operador puede recibir una previsión que ya descuente parte de la generación que el segundo parque esperaba retirar. Si el dato llega a tiempo y cambia una decisión útil, habrá una historia que seguir hasta el coste final. Si la medida posterior muestra que el parque entregó toda su potencia, ese episodio servirá para revisar el umbral y la causa del error. En ambos casos, conservar el programa, la previsión y la medida permite comprobar qué aportó la nueva herramienta.

## También en la colección

- [Operación de red y contraste de resultados en Iberdrola](02_iberdrola.md)
- [De un aviso técnico a una decisión de mantenimiento en Endesa](06_endesa.md)
- [Qué cambia cuando un modelo orienta en lugar de intervenir](11_naturgy.md)

[R1]: https://www.ree.es/es/operacion/prevision-renovable "Red Eléctrica, previsión renovable"
[R2]: https://www.omie.es/sites/default/files/2026-03/informe-anual-2025_2.pdf#page=16 "OMIE, informe anual 2025, tabla 1.5"
[R3]: https://www.boe.es/eli/es/l/2013/12/26/24/con/20261121 "BOE, Ley 24/2013, arts. 30, 34 y 36"
[R4]: https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-5342 "CNMC, procedimientos 3.1 y 3.2"
[R5]: https://www.ree.es/sites/default/files/downloadable/ree_2006_v5_0.pdf#page=19 "Red Eléctrica, informe anual 2006"
[R7]: https://www.e-cigre.org/publications/detail/d2-11642-2026-renewable-energy-forecasting-with-deep-learning-tools.html "CIGRE, D2_11642_2026"
[R8]: https://www.redeia.com/es/sala-de-prensa/actualidad/nota-de-prensa/2026/10/redeia-acelera-un-193-sus-inversiones-para-reforzar-la-redes-electricas-y-facilitar-la-transicion-energetica "Redeia, resultados 9M26"
[R9]: https://www.redeia.com/es/conocenos/plan-estrategico "Redeia, plan estratégico 2026–2029"
[R10]: https://www.ree.es/sites/default/files/2026-12/NP_Mensual%20SSAA_Noviembre.pdf#page=2 "Red Eléctrica, servicios de ajuste a noviembre de 2026"
[R11]: https://www.entsoe.eu/publications/blackout/28-april-2025-iberian-blackout/ "ENTSO-E, investigación del apagón ibérico"
[R12]: https://www.omie.es/sites/default/files/2025-08/informe-mensual_072025_final_2.pdf#page=37 "OMIE, informe mensual julio 2025"
[R13]: https://www.ree.es/es/operacion/garantia-suministro/servicios-ajuste "Red Eléctrica, servicios de ajuste"
