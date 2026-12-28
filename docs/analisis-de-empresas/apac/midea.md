---
title: Midea · La fábrica que consume menos por unidad
seo_title: Midea · La fábrica que consume menos por unidad
description: En Jingzhou, Midea combinó IA y automatización. ¿Cómo puede bajar un 20 % el consumo por unidad y aumentar el gasto total de recursos?
lang: es
date: '2026-12-23'
date_modified: '2026-12-27'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- En Jingzhou, Midea combinó sensores, automatización flexible e IA.
- El plazo de producción bajó un 25 % y el consumo por unidad cayó un 20 %.
- Para leer el contador de la planta hay que conocer el volumen.
video: midea-video.mp4
video_poster: midea-video.jpg
video_title: Midea · La fábrica que consume menos por unidad
video_summary: En Jingzhou, Midea combinó IA y automatización. ¿Cómo puede bajar un 20 % el consumo por unidad y aumentar el gasto total de recursos?
video_duration: PT132.4S
video_captions: midea-video-visual-text.vtt
video_transcript: midea-video-transcript.html
video_chapters:
- name: "Tres medidas en Jingzhou"
  start: 0
  end: 11.033333
- name: "La factura física de fabricar más"
  start: 11.033333
  end: 22.066667
- name: "Qué se mantiene constante"
  start: 22.066667
  end: 33.1
- name: "Seis lotes en una línea"
  start: 33.1
  end: 44.133333
- name: "El primer pedido de B"
  start: 44.133333
  end: 55.166667
- name: "Dos pruebas en 45 minutos"
  start: 55.166667
  end: 66.2
- name: "Dos fábricas con la misma factura mensual"
  start: 66.2
  end: 77.233333
- name: "Turnos con consumos comparables"
  start: 77.233333
  end: 88.266667
- name: "Las ventas de Midea en 2025"
  start: 88.266667
  end: 99.3
- name: "Inversión digital del grupo"
  start: 99.3
  end: 110.333333
- name: "Inversión en investigación y plan trienal"
  start: 110.333333
  end: 121.366667
- name: "Resultados de los proyectos energéticos"
  start: 121.366667
  end: 132.4
---

# Midea · La fábrica que consume menos por unidad

{{ include_html("snippets/analisis-de-empresas/apac/midea/laboratorio.html", anim_shell="on") }}

¿Puede una fábrica reducir un 20 % el consumo por unidad y terminar el mes con un contador más alto? Sí, si la producción crece más del 25 % y el resto de las condiciones se mantiene. Esa frontera ayuda a interpretar una de las cifras que se publicaron sobre la fábrica de Midea en Jingzhou.

{{ include_html("snippets/analisis-de-empresas/apac/midea/contador.html", anim_shell="on") }}

El [Foro Económico Mundial](https://www.weforum.org/press/2022/03/factories-of-the-future-call-for-responsible-scaling-that-prioritizes-the-planet-and-people/) incluyó en 2022 la planta entre sus referencias de transformación industrial. Describió una instalación con tres décadas de historia que se enfrentaba a una gama de productos más compleja. Tras combinar automatización flexible, dispositivos conectados e IA, el caso recoge un aumento del 52 % en productividad laboral, una reducción del 25 % en el plazo de producción y un descenso del 20 % en el consumo de suministros por unidad.

{{ include_html("snippets/analisis-de-empresas/apac/midea/ratios.html", anim_shell="on") }}

Son tres cocientes con bases distintas. El primero relaciona producción y trabajo, el segundo mide cuánto tarda un pedido o lote en recorrer el proceso y el tercero divide suministros entre unidades. La fuente habla de suministros en conjunto. Para convertirlos en kilovatios hora o toneladas de emisiones habría que obtener antes el desglose por recurso y su origen.

## Del centro de operaciones a la orden de fabricación

[Midea describe el centro de operaciones de Jingzhou](https://mbt.midea.com/global/news/six-major-products-of-midea-building-technologies-ranked-on-the-) como una representación de la planta y sus líneas sobre la plataforma iBUILDING. Reúne datos de calidad, estado de los equipos, producción, emisiones, consumo energético y seguridad. Esa combinación permite a un responsable investigar por qué dos turnos que han fabricado la misma cantidad registran consumos diferentes.

Imaginemos que un turno fabrica una sola referencia y el siguiente alterna dos modelos que requieren ajustes entre lotes. La máquina sigue consumiendo durante la preparación, aunque el contador de unidades terminadas se detenga. Un planificador podría agrupar pedidos del mismo modelo para reducir ajustes. El coste sería hacer esperar al primer comprador del siguiente modelo.

{{ include_html("snippets/analisis-de-empresas/apac/midea/turno.html", anim_shell="on") }}

En el ejemplo, agrupar seis lotes de dos referencias reduce de cinco a uno los cambios de modelo. Si cada cambio exige diez minutos, quedan cuarenta minutos disponibles. Antes de aceptar la secuencia comprobaría cuándo vence cada pedido, si cabe el inventario intermedio y si hay espacio en la estación siguiente. La ganancia en la máquina puede convertirse en cola unos metros más allá.

### Cuando coinciden dos pruebas

En su [descripción de Jingzhou de 2023](https://hvac.midea.com/news/653458969518149.shtml), la división de edificios combina la representación digital de la planta con la detección y el diagnóstico de fallos. Pensemos en una alerta de potencia elevada. Puede indicar que un motor empieza a trabajar con demasiada resistencia. También puede indicar que dos operarios han puesto en marcha sendos bancos de ensayo justo después de la pausa. El electricista necesita distinguir los dos casos.

{{ include_html("snippets/analisis-de-empresas/apac/midea/decision.html", anim_shell="on") }}

La secuencia más favorable deja la potencia máxima del ejemplo en 120 kW. Retrasar todavía más la segunda prueba eleva ese máximo a 140 kW porque coincide con el repunte de otra zona. Los tres horarios suman 80 kWh. Si el contrato solo cobrase energía a un precio fijo por kWh, los tres costarían lo mismo. Para que la potencia importe hay que leer la factura.

Supongamos que parte de la factura depende del máximo de potencia media registrado en un cuarto de hora durante el mes. Si otra jornada ya alcanzó 155 kW, pasar de 160 a 120 en esta ventana solo rebaja en cinco kilovatios el máximo mensual, siempre que los demás intervalos queden por debajo. Un programa que valore cuarenta kilovatios de ahorro cada mañana sobreestimará el resultado.

Para recomendar el momento de la prueba conectaría las órdenes de los dos bancos con el contador común. El primero informa de qué aparato espera el cliente y cuándo tiene que salir. El segundo recoge el efecto de las dos pruebas y de todo lo que se encienda alrededor. Solo la combinación permite saber si merece la pena retener una unidad terminada durante quince minutos.

## Lo que puede lograr un motor nuevo

En el [informe ambiental de Midea de 2025](https://www.midea.com/content/dam/midea-aem/id/2025-esg-report.pdf#page=26) aparecen tres intervenciones útiles para interpretar un tablero de consumo. El grupo atribuye a la renovación de tres sistemas de ventilación de una fábrica de lavavajillas un ahorro anual de 100.000 kWh. En Wuhu comunica 600.000 kWh por sustituir quince motores y en Handan otros 140.000 kWh tras cambiar la categoría de eficiencia de los motores.

<figure>
  <img src="/assets/images/midea/contexto.jpg" width="1280" height="853" loading="lazy" decoding="async" alt="Banco instrumentado de NASA Armstrong para ensayar un motor eléctrico de propulsión aeronáutica">
  <figcaption>Banco de ensayos de motores eléctricos de la NASA. Al comparar dos motores, repetir la prueba con la misma carga y velocidad ayuda a aislar qué parte del consumo cambia con el diseño.<br><small><a href="https://commons.wikimedia.org/wiki/File:Electric%20Motor%20Test%20Stand%20Will%20Help%20With%20Future%20X-planes%20(AFRC2016-0100-05).jpg">NASA Armstrong Flight Research Center / Lauren Hughes</a> · <a href="https://creativecommons.org/publicdomain/mark/1.0/">Public domain</a></small></figcaption>
</figure>

Son otros centros y otros proyectos. Importan porque ofrecen una alternativa concreta al presupuesto digital. En una planta candidata pediría al equipo de mantenimiento la curva de consumo de los motores existentes y una oferta de sustitución. Al equipo de software le pediría estimar las horas que puede mantenerlos apagados sin afectar a los pedidos. El precio de cada kWh evitado permitiría ordenar esas dos compras.

Si se aprueban ambas, calcularía el valor de apagar el motor nuevo con su consumo reducido. Usar dos veces el consumo antiguo atribuiría a la programación electricidad que ya se había ahorrado al sustituir el equipo.

### Qué habría pasado si se eliminara la operación

El [informe de 2024](https://www.midea.com/content/dam/midea-aem/id/2024-esg-report.pdf#page=19) ofrece una solución más radical en Hefei. En la planta de lavadoras se sustituyó el pintado de chapa galvanizada por el uso de chapa que ya llegaba con el recubrimiento de color. Al eliminar la línea de pintura, Midea estima una reducción anual superior a 8.200 toneladas de emisiones de carbono. El cambio afectó a compras, ingeniería de proceso y seguridad.

La fábrica puede comprobar enseguida qué equipos dejó de alimentar. Saber cuánto se ahorró en la cadena completa requiere preguntar al proveedor por su horno, el aprovechamiento de la chapa y las distancias de transporte. La pintura viaja ahora con el material. Un arañazo durante el trayecto podría obligar a desechar una superficie que antes se habría pintado después de la descarga.

La inversión digital cambia de objeto en ese momento. Optimizar el encendido del horno pierde interés cuando el horno sale de la planta. Detectar defectos en la chapa al recibirla y vincular cada bobina con el proveedor adquiere más valor. Antes de aprobar un contrato de software de cinco años comprobaría qué operaciones tiene previsto externalizar la división que lo va a utilizar.

## La distancia entre productividad y plantilla

Si una línea parte de cien unidades por cien horas de trabajo, mejorar la productividad un 52 % permitiría fabricar 152 unidades con esas horas bajo los mismos supuestos. Para mantener la producción en cien bastarían unas 65,8 horas. La reducción teórica de horas sería del 34,2 %. Esta cuenta invierte la tasa de productividad. No describe una reducción de empleo en Jingzhou.

{{ include_html("snippets/analisis-de-empresas/apac/midea/horas.html", anim_shell="on") }}

El segundo cálculo supone que las horas se pueden ajustar de forma continua. En una planta con una dotación mínima por turno, el tiempo libre tal vez se dedique a preparar el lote siguiente o a comprobar la calidad. El efecto económico depende de si se evita un turno extra, se reduce el reproceso o se entrega a tiempo un pedido que antes se perdía.

### A quién le llega la alerta

En su [informe semestral de 2025](https://www1.hkexnews.hk/listedco/listconews/sehk/2025/0915/2025091500758.pdf#page=37), Midea describió el uso de Factory Agent en una docena de situaciones en China, entre ellas problemas de proceso, calidad y gestión de la producción. La empresa distingue funciones que van de consultar conocimiento técnico a emitir avisos y gestionar incidentes. El ahorro de trabajo depende de dónde empiece y dónde termine la intervención de la herramienta.

Seguiría a una persona de mantenimiento durante una alerta repetida. Si antes localizaba el manual en ocho minutos y ahora tarda uno, ha ganado siete. Si tiene que recorrer la misma distancia hasta el cuadro eléctrico y esperar a que alguien autorice el acceso, la máquina puede seguir detenida el mismo tiempo. Separaría los minutos de búsqueda del intervalo durante el cual se interrumpió la fabricación.

La medición tendría que incluir las consultas que antes se resolvían preguntando al compañero del turno anterior. Puede que la búsqueda durase un minuto para quien preguntaba y otros cinco para quien interrumpía una reparación. Registraría ambas intervenciones y comprobaría si los nuevos técnicos consiguen resolver el mismo problema sin tener que volver a llamar a la persona que escribió el procedimiento.

## Un veinte por ciento sin tocar la maquinaria

{{ include_html("snippets/analisis-de-empresas/apac/midea/contraste-economico.html", anim_shell="on") }}

Para separar composición y eficiencia elegiría una cesta fija de referencias y conservaría sus pesos durante la comparación. Mediría el consumo de cada familia antes y después y reconstruiría la factura con la cesta inicial. Si la mejora desaparece, el departamento comercial habrá cambiado lo que se vende y la fábrica seguirá necesitando la misma energía para fabricar cada modelo.

El grupo publica otra medida útil para entender el efecto de los precios. En el [apéndice ambiental de 2025](https://www.midea.com/content/dam/midea-aem/id/2025-esg-report.pdf#page=75) aparecen 3.622.857 MWh de consumo total, redondeados, y una intensidad de 0,07876 MWh por cada diez mil de ingresos. Son 78,76 kWh por esa cantidad de ventas. El indicador recoge electricidad, calefacción adquirida y gas bajo factores de conversión comunes.

Con la misma producción y el mismo consumo, una subida de precios del 10 % reduciría esa intensidad a unos 71,6 kWh por diez mil. El director de planta seguiría viendo exactamente las mismas lecturas en sus contadores. Para conciliar los dos informes, valoraría la producción de ambos años a precios del primero y dejaría en otra columna el efecto de los cambios en el catálogo.

## La dimensión de Midea y el límite de la extrapolación

Según [Midea](https://www.midea.com/ph/news/midea-achieves-a-record-high-ranking-of-no--231-on-fortune-global-500), el grupo alcanzó en 2025 ingresos de 458.500 millones de yuanes y un beneficio neto atribuible a los accionistas de 43.950 millones. Los ingresos fuera de su mercado nacional fueron 195.900 millones, alrededor del 42,7 % del total. Son cifras del grupo tres años después de la publicación del caso de fábrica.

{{ include_html("snippets/analisis-de-empresas/apac/midea/mercado.html", anim_shell="on") }}

Aplicar el 20 % a una partida de gasto de todo el grupo exigiría conocer qué centros adoptaron la misma combinación de tecnologías, su volumen comparable y la parte variable de sus contratos de suministro. El precio puede subir aunque baje el consumo. Las cifras de ventas tampoco identifican la inversión de Midea en IA para esa instalación.

### Tres presupuestos que pueden cruzarse

La cifra más próxima a la pregunta sobre IA figura en la [página dedicada a la digitalización del negocio](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0424/2026042400678.pdf#page=73) del informe anual. En 2025 Midea asignó más de 3.000 millones de yuanes conjuntamente a digitalización e inteligencia artificial. También identifica un equipo de más de cuatrocientos profesionales de IA que trabaja en ámbitos tan distintos como electrodomésticos, oficinas y producción industrial. Jingzhou compite por recursos con todos ellos.

En el [capítulo de I+D](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0424/2026042400678.pdf#page=71) aparecen más de 17.800 millones de yuanes de gasto en 2025, un 9,6 % de crecimiento anual. Para los tres años siguientes Midea adelantó un plan de más de 60.000 millones que abarca energía, salud, robótica e IA. La memoria deja sin cuantificar cuánto trabajo de los especialistas digitales se contabilizó también como investigación. Mantendría las dos cifras de 2025 separadas.

{{ include_html("snippets/analisis-de-empresas/apac/midea/capital-publicado.html", anim_shell="on") }}

El tercer presupuesto aparece en los proyectos de ahorro de energía. En 2024 Midea registró 1.741 iniciativas y una inversión superior a 107 millones de yuanes. [En 2025](https://www.midea.com/content/dam/midea-aem/id/2025-esg-report.pdf#page=22), ocho divisiones comunicaron 1.390 proyectos, una inversión superior a 91 millones y ahorros anuales de 156 millones de yuanes. Se puede contar la diferencia de 351 proyectos. Los dos importes de inversión son límites inferiores, de modo que restarlos daría una falsa precisión.

Incluso con esa limitación podemos poner a prueba una propuesta. Dividir 91 entre 156 da siete meses al convertir años en meses. Es el extremo inferior del plazo simple de recuperación si ambas cifras abarcan las mismas actuaciones, el ahorro se mantiene y no hay más costes. Una planta que solicite recuperar una inversión en seis meses necesitaría justificar una ventaja adicional frente al conjunto declarado.

Para decidir cuánto pagar por el planificador, compararía su propuesta con una regla sencilla que evita arrancar dos equipos grandes en el mismo intervalo. Si la regla obtiene el mismo máximo mensual y entrega a tiempo, el valor añadido del software tendrá que aparecer en otro lugar. Buscaría pedidos complejos que exijan cambiar varias líneas y mediría cuántos se pueden aceptar sin ampliar los turnos.

## Por qué Hefei requiere otra cuenta

El [caso de la fábrica de lavadoras de Hefei](https://initiatives.weforum.org/global-lighthouse-network/case-study-details/midea---hefei---sustainability/aJYTG0000000LIz4AM) recoge 24 aplicaciones industriales, una reducción conjunta del 36,4 % en emisiones de alcance 1 y 2 y un aporte solar del 31 % de la energía. Los porcentajes tienen bases distintas. Restarlos para deducir el efecto de la IA mezclaría la composición del suministro con la evolución de las emisiones.

Una orden flexible puede pasar de la noche al mediodía para consumir generación propia en el momento en que está disponible. Si los motores funcionan las mismas horas, el contador de la línea apenas cambiará. Sí pueden caer las compras a la red. Valoraría la electricidad solar por lo que se habría obtenido al exportarla o dedicarla a otra línea y comprobaría si el cambio obliga a prolongar el turno.

### Lo que aporta la cubierta de la nave

El [balance fotovoltaico del grupo](https://www.midea.com/content/dam/midea-aem/id/2025-esg-report.pdf#page=27) permite seguir el ritmo de expansión. La generación pasó de 220 GWh en 2023 a 311 en 2024 y 376 en 2025. En los mismos años la potencia instalada fue de 280, 379 y 412 MW. Dividir la energía anual entre la última potencia publicada puede penalizar un año de muchas instalaciones si las cubiertas nuevas entraron en servicio en diciembre.

Para valorar el programa de producción pediría la curva de generación de la nave concreta. Durante una semana de lluvia el planificador podría retrasar un pedido a la espera de un excedente solar que nunca llega. En el registro de la decisión guardaría la previsión meteorológica disponible entonces. Rehacer el calendario con el sol que efectivamente hizo daría al programa una ventaja inalcanzable en el turno real.

## La prueba que pediría en otra planta

Repetiría la planificación sobre pedidos históricos, usando solo la información disponible al empezar el turno. Compararía la regla habitual con una secuencia propuesta por el modelo y una tercera secuencia que simplemente agrupe referencias. Este último control es barato y permite preguntar cuánto añade la predicción a una mejora elemental de programación.

{{ include_html("snippets/analisis-de-empresas/apac/midea/entrega.html", anim_shell="on") }}

En una segunda fase alternaría las políticas durante semanas de demanda comparable. Mediría el consumo por unidad aceptada y los pedidos entregados a tiempo, manteniendo visible el consumo absoluto. Si agrupar por referencia consigue el mismo ahorro pero deja más pedidos fuera de plazo, la ventaja de la IA estaría en elegir cuándo interrumpir una serie larga para atender un pedido urgente. Ahí buscaría el retorno antes de financiar otra instalación.

### La prueba frente a Haier

En la [fábrica de lavadoras de Tianjin](https://imagegroup1.haier.com/global/csr/W020260121624405644751.pdf#page=16), Haier describe modelos de carga de los equipos y consumo por unidad que sirven para diagnosticar procesos intensivos y elegir cuándo producir. La coincidencia con el problema de Midea es bastante concreta como para pedir a las dos empresas la misma demostración. ¿Qué ocurre si a media mañana se avería una máquina y hay que repartir el trabajo entre las demás?

Haier ya había descrito en [Jiaonan](https://smart-home.haier.com/en/gpxx/esg/P020240430516919834335.pdf#page=41) una torre de refrigeración que alimentaba dos bombas de 15 kW cada una en funcionamiento continuo. Si ambas trabajasen a esa potencia durante un día completo, sumarían 720 kWh. Apagar una hora las máquinas que necesitan refrigeración dejaría intacto el consumo de las bombas si la torre sigue funcionando con el mismo caudal. Preguntaría quién tiene permiso para ajustar ese circuito común.

La ventaja a escala exige además comparar fábricas. El [sistema de Haier para registrar carbono](https://imagegroup1.haier.com/global/csr/W020241008360459962808.pdf#page=50) ya recibía datos de más de cincuenta plantas. Midea explica en su informe semestral que utilizó el proyecto italiano de Clivet para preparar una plantilla industrial europea. Comprobaría si una orden de lavado de prueba incluye en ambos registros el calentamiento del agua, el secado y el tiempo de espera del banco.

## Turnos con consumo y producción emparejados

El WEF atribuye a Midea Jingzhou una caída del 20 % en consumo de servicios por unidad dentro de una transformación conjunta con automatización, IoT e IA. [El comunicado de la red Lighthouse](https://www.weforum.org/media/factories-of-the-future-call-for-responsible-scaling-that-prioritizes-the-planet-and-people) también comunica cambios en productividad y plazo, pero no publica una serie de medidores y producción por turno. Para comprobar un indicador unitario en otra planta, primero hay que asegurarse de que consumo y unidades producidas pertenecen al mismo intervalo y producto.

{{ include_html("snippets/analisis-de-empresas/apac/midea/umbral-operativo.html", anim_shell="on") }}

Una comparación puede parecer favorable si el medidor registra una parada mientras el contador de producción incluye el turno anterior. También puede ocultar un cambio de mezcla: cien motores pequeños y cien unidades de refrigeración no son el mismo denominador energético. La primera puerta de calidad no es atribuir la variación a una tecnología, sino comprobar que la energía o el agua se pueden dividir por una producción comparable y fechada con la misma regla.

El ejercicio hipotético usa cien turnos de una planta y cuenta cuántos tienen lectura de servicios y producción vinculadas al mismo periodo y familia de producto. Con la exportación mensual actual, supongamos que 62 turnos forman una pareja válida y 38 requieren reconstrucción. Si se sincroniza el medidor de línea con el cierre del turno, 83 quedan alineados y 17 siguen con diferencias. Si además se separa la producción por familia y se conserva la versión del contador, 94 turnos son comparables y 6 quedan fuera hasta corregir datos. Los valores no son una serie de Midea ni reproducen el 20 % comunicado.

Si el comité necesita al menos noventa turnos comparables para decidir sobre una expansión, la exportación mensual no supera la puerta: no se debe presentar consumo por unidad como evidencia. La sincronización mejora la cobertura, pero aún deja siete turnos por debajo del mínimo. La tercera política alcanza el umbral y permite estimar una línea base por familia, aunque no prueba causalidad. Una mejora solo sería atribuible al paquete tecnológico con periodos comparables, mismas condiciones de producto y un contrafactual que separe cambios de volumen.

En la siguiente planta pediría identificador y hora del medidor, SKU, cantidad buena, rechazo y minutos de parada por turno. Publicaría unidades y consumo absoluto junto al cociente para que un aumento de producción no convierta una reducción unitaria en una falsa reducción total. También separaría electricidad, gas y agua en vez de agregarlos bajo una etiqueta ambigua de utilities. Si la planta no puede enlazar los datos, el primer trabajo es instrumentación y calidad del registro. Si los enlaza pero el cociente empeora, la expansión necesita una intervención distinta, no una historia optimista basada en el porcentaje de otra instalación.

## El 20 por ciento necesita una línea base por producto

El caso de Jingzhou invita a distinguir una mejora de intensidad energética de una reducción absoluta. Midea comunicó un 20 por ciento menos de energía por unidad y un plazo de producción 25 por ciento menor al combinar sensores, automatización flexible y sistemas digitales. La cifra requiere unidades buenas comparables por turno. Si el volumen crece, el consumo total puede subir aunque cada aparato use menos energía. La decisión operativa no es copiar el porcentaje a todas las plantas, sino comprobar qué componentes del sistema y del mix explican el cambio.

[La página oficial de Midea sobre ECOMASTER](https://www.midea.com/global/news/midea-ai-ecomaster-worldwide-debuts-in-ifa-2024) describe otra intervención distinta, un algoritmo que analiza el entorno, el historial y la previsión meteorológica para ajustar un aparato doméstico cada 30 segundos. La compañía comunicó un ahorro medio del 30 por ciento en electrodomésticos. Esa cifra no demuestra el ahorro de una fábrica. Es útil como contraste porque separa optimización de producto y productividad de producción. [El lanzamiento de soluciones ECOMASTER](https://www.midea.com/global/news/friendly-Innovations-for-homes-midea-ifa-2024) explica que el objetivo declarado es reducir consumo sin sacrificar rendimiento, pero tampoco aporta un ensayo de Jingzhou con línea base independiente.

Una referencia de fabricación más comparable aparece en el negocio internacional. [El encuentro de distribuidores de Midea Asia-Pacífico](https://www.midea.com/nz/news/midea-holds-its-first-ever-dealer-conference-in-the-asia-pacific-market) informó que la fábrica tailandesa redujo un 40,2 por ciento la energía por aire acondicionado y un 68,3 por ciento las emisiones de carbono, además de desplegar controles de calidad y seguridad basados en IA. Son cifras comunicadas por la compañía y de otra instalación. No prueban que la reducción de Jingzhou tenga el mismo mecanismo. Cambian producto, clima, energía y punto de partida.

El ejemplo operativo es una línea que recibe un pedido urgente y desplaza sus arranques a una franja con menor carga. El sistema puede sugerir secuencia, pero el planificador debe conocer el pedido que se retrasaría, la penalización y el margen real de recuperación. [Midea Energy describe su escala industrial](https://energy.midea.com/about.html) con 73 centros de fabricación y ocho fábricas Lighthouse del Foro Económico Mundial. Esa escala hace valiosa la reutilización de datos y recetas, aunque una comparación mal normalizada también puede multiplicar errores entre sitios.

Para comprobar la mejora, mediría por línea y turno kilovatios-hora, gas y agua absolutos, unidades buenas, reproceso, minutos parados, mix de SKU y temperatura ambiente. Compararía semanas de carga parecida y preservaría una línea control sin el nuevo programa. Publicaría tanto energía total como energía por unidad buena, y auditaría que la merma no se difiera al turno siguiente. El producto inteligente tiene además un límite de confort. [La página de ECOMASTER para productos](https://www.midea.com/global/test_wuyue/ai-ecomaster) describe ajuste continuo y control de temperatura cercano a ±0,3 °C. El KPI fabril y la comodidad del consumidor son objetivos distintos. Si el ahorro por unidad depende de menos calidad o más reproceso, la decisión correcta es corregir la causa antes de replicar la automatización.

## Quién responde al recibir un pedido urgente

Dejaría al planificador la decisión de romper la secuencia y le mostraría qué pedido se retrasa, qué penalización tiene y cuándo se puede recuperar. Energía validaría el consumo contra el contador de cabecera y calidad descontaría las piezas que vuelven a pasar por la línea. Si el turno mejora sus cifras dejando el reproceso para la mañana siguiente, el balance semanal lo revelará.

Dejaría al equipo eléctrico la posibilidad de bloquear un horario que acerque la instalación a su límite técnico. Ese límite se mantiene aunque el mes ya haya registrado una punta alta y el incentivo económico para reducirla haya desaparecido. Cada excepción guardaría la versión del programa, el dato que vio el responsable y la alternativa elegida. Así se podría distinguir una previsión imprecisa de una restricción que faltaba en el sistema.

El primer presupuesto de expansión iría a una línea donde coincidan tres condiciones verificables. El pedido admite cierto margen horario, el calendario actual concentra arranques y el contador común confirma que esos arranques explican la punta facturada. En una planta que trabaja sin holgura y con motores antiguos, pediría primero presupuesto para cambiar los motores. Ambas decisiones podrían salir de la misma pantalla de Jingzhou.
