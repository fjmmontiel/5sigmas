---
title: TSMC · La IA que trabaja lejos de los chips
seo_title: TSMC · La IA que trabaja lejos de los chips
description: Cómo aplicó TSMC una red neuronal al agua fría de sus fábricas y qué habría que comparar para comprobar los 180 GWh de ahorro anual estimado.
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- En 2025 facturó 122.420 millones de dólares estadounidenses.
- En 2019, TSMC incorporó una red neuronal al control de la refrigeración.
- TSMC estimó un ahorro anual conjunto de 180 GWh de electricidad.
video: tsmc-video.mp4
video_poster: tsmc-video.jpg
video_title: TSMC · La IA que trabaja lejos de los chips
video_summary: Cómo aplicó TSMC una red neuronal al agua fría de sus fábricas y qué habría que comparar para comprobar los 180 GWh de ahorro anual estimado.
video_duration: PT54S
video_captions: tsmc-video-visual-text.vtt
video_transcript: tsmc-video-transcript.html
video_chapters:
- name: El calor de una fábrica de chips
  start: 0
  end: 18
- name: Cómo se regula el agua fría
  start: 18
  end: 36
- name: El efecto de la producción
  start: 36
  end: 54
---

# TSMC · La IA que trabaja lejos de los chips

**Corte de investigación · 22 de diciembre de 2026**

Imagina que en una fábrica de chips se apaga una máquina durante el tiempo que tarda en llegar el siguiente lote de obleas. Su contador eléctrico baja enseguida. En otra sala, el circuito que retira el calor de la fábrica también recibe menos trabajo. Si los responsables de ambas salas presentan su ahorro por separado, ¿cómo averiguamos qué parte se debe a cada cambio?

La pregunta importa en Taiwan Semiconductor Manufacturing Company. Mientras sus clientes diseñan procesadores para ejecutar modelos de IA, la propia TSMC lleva años usando redes neuronales en una tarea con muy poca visibilidad fuera de la fábrica. En febrero de 2020 explicó que había implantado un sistema de regulación de agua fría en doce fábricas de obleas de doce pulgadas. Le atribuía un ahorro anual de 180 gigavatios hora. [TSMC, explicación del sistema y su despliegue](https://esg.tsmc.com/en-US/articles/136).

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/frio.html", anim_shell="on") }}

El dato contiene dos referencias al número doce. Una cuenta las plantas que utilizaban el sistema en enero de 2020. La otra indica el diámetro de las obleas con las que trabajaban. Para comparar la experiencia con una planta nueva todavía necesitamos saber cuánto calor retiraba cada instalación y bajo qué condiciones.

## El tamaño de una fábrica por encargo

TSMC fabrica semiconductores a partir de diseños de sus clientes. En 2025 la capacidad anual de las instalaciones que gestionaba junto con sus filiales superó los 17 millones de obleas equivalentes de doce pulgadas. La equivalencia permite expresar en una unidad común la capacidad de instalaciones que trabajan con diámetros diferentes. La producción efectiva depende del uso que se haga de esa capacidad. [TSMC, memoria de 2025](https://investor.tsmc.com/static/annualReports/2025/english/index.html).

El grupo registró unos ingresos consolidados de 3.809.050 millones de dólares taiwaneses en 2025, un 31,6 % más que los 2.894.310 millones de 2024. En dólares estadounidenses la compañía comunicó 122.420 millones frente a 90.080 millones, un aumento del 35,9 %. Son las mismas ventas expresadas en monedas distintas. El beneficio neto de 2025 equivalió a 55.210 millones de dólares estadounidenses. [TSMC, información financiera anual](https://investor.tsmc.com/static/annualReports/2025/english/index.html).

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/ventas.html", anim_shell="on") }}

El margen operativo aumentó del 45,7 % al 50,8 % en ese intervalo. Si tomáramos el ahorro de electricidad de 2020 y tratáramos de explicar con él la evolución del margen cinco años después, nos faltarían al menos el precio real de la energía, la continuidad del proyecto, el conjunto de fábricas y la mezcla de productos. Aun disponiendo de esos datos, habría que separar los demás cambios en costes y precios.

La mezcla se mueve deprisa. En el tercer trimestre de 2026, TSMC facturó 1.494.240 millones de dólares taiwaneses y obtuvo un beneficio neto de 763.060 millones. Dentro de los ingresos por obleas, los procesos de 2 nanómetros aportaron el 8 %, los de 3 nanómetros el 33 %, los de 5 nanómetros el 28 % y los de 7 nanómetros el 10 %. Juntos representan el 79 % de los ingresos por obleas. El informe utiliza esa base específica para el desglose tecnológico. [Resultados del tercer trimestre, 15 de octubre de 2026](https://pr.tsmc.com/english/news/3346).

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/nodos.html", anim_shell="on") }}

Una oblea que requiere más etapas de proceso puede pasar por el equipo durante más tiempo. Comparar electricidad por oblea sin conocer la ruta de fabricación podría penalizar una instalación por el tipo de encargo que recibe. Para evaluar el sistema de agua fría empezaría con una unidad más cercana al trabajo que realiza.

## Qué hace una red neuronal en el circuito de agua

En un circuito de refrigeración, el agua recoge calor y vuelve a enfriarse para repetir el recorrido. Conocer la energía eléctrica que consume el sistema solo resuelve la mitad del problema. La otra mitad consiste en medir cuánto calor retira. En nuestro ejemplo registraríamos el caudal de agua y la diferencia de temperatura entre la ida y el retorno, junto con la electricidad utilizada por las enfriadoras y las bombas.

La historia que cuenta TSMC tiene dos etapas. En 2017 desarrolló un programa de control para mejorar el funcionamiento del sistema de agua fría. En 2019 introdujo IA. La compañía explica que utilizó una red neuronal para modelar el consumo y elegir parámetros de operación. Atribuyó al sistema una mejora media de eficiencia de entre el 10 % y el 19 %. [TSMC, cronología y funcionamiento del control](https://esg.tsmc.com/en-US/articles/136).

Aga Chuang, a quien TSMC identifica como responsable de la invención del algoritmo, destacó la dificultad de introducir cambios que pudieran afectar a la estabilidad de las salas limpias y al rendimiento de fabricación. Es una restricción económica importante. Ahorrar electricidad durante una hora puede resultar caro si en la misma hora cae el número de chips que superan las pruebas. [Testimonio publicado por TSMC](https://esg.tsmc.com/en-US/articles/136).

El primer punto de comparación que pediría sería el programa de control que ya existía en 2017. Comparar la nueva configuración con una planta sin ningún control atribuiría a la red neuronal parte de las mejoras que la ingeniería anterior ya permitía conseguir.

## Cuándo mejorar la eficiencia un 10 % ahorra menos del 10 %

**Ejemplo de 5Sigmas.** Supongamos que una sala retira 1.000 kWh de calor con 200 kWh de electricidad. Por cada unidad eléctrica se retiran cinco unidades térmicas. Si esa relación mejora un 10 %, llega a 5,5. Para retirar los mismos 1.000 kWh térmicos ahora hacen falta unos 181,8 kWh eléctricos. La factura energética, a precio constante, baja aproximadamente un 9,1 %.

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/rendimiento.html", anim_shell="on") }}

Hay una segunda manera de expresar una mejora. Si la métrica elegida es la electricidad necesaria por unidad de calor retirada, reducir esa métrica un 10 % llevaría el consumo a 180 kWh. La diferencia entre 180 y 181,8 nace de invertir la fracción. Antes de trasladar el intervalo del 10 % al 19 % a una previsión de gasto pediría a TSMC la definición exacta de eficiencia, los equipos incluidos y la distribución de las horas de prueba.

La estimación de 180 GWh anuales admite otra lectura útil. Dividida entre las doce fábricas del anuncio da una media aritmética de 15 GWh por fábrica y año. Es una forma de dimensionar el proyecto original. Para presupuestar una nueva planta buscaría otra con carga térmica, clima y antigüedad de equipos similares.

## El contraste con la litografía

En septiembre de 2025 TSMC describió otro programa, esta vez para reducir el consumo de los equipos de litografía ultravioleta extrema. La empresa comunicó una reducción del 44 % en la potencia instantánea y estimó a partir de una prueba en fábrica un ahorro anual equivalente al 8 % del consumo del equipo. Proyectó además que el programa acumularía 190 millones de kWh de ahorro hasta 2030. [TSMC, programa de ahorro dinámico en litografía](https://esg.tsmc.com/en-US/articles/371).

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/horizonte.html", anim_shell="on") }}

Los 190 millones de kWh equivalen a 190 GWh. La proximidad a los 180 GWh del agua fría resulta engañosa. Una cifra acumula una previsión hasta 2030 y la otra se comunicó como ahorro de un año. Tampoco sabemos si en las horas en que bajó la potencia de las herramientas cambió la demanda del sistema de refrigeración. Ahí reaparece el problema de los dos contadores del principio.

## La prueba que haría en una fábrica

Compararía horas con temperatura y humedad exteriores similares, una carga térmica equivalente y una mezcla de producción comparable. Separaría los periodos en que se modificó el funcionamiento de los equipos de litografía. Para cada bloque contrastaría el consumo del circuito completo, la estabilidad de la sala limpia y la proporción de producto válido. Si la planta utiliza un contador general y otros por equipo, comprobaría que cada ahorro se registra una sola vez.

Después mediría el efecto económico con las tarifas de esas horas, incluyendo los costes de mantener sensores y revisar el modelo. El resultado que buscaría cabe en una pregunta. ¿Cuánto cuesta retirar la misma cantidad de calor sin reducir la producción válida? Esa cifra permitiría decidir si vale la pena extender el control a la siguiente fábrica.

## Dos fábricas con el mismo contador

El centro de operaciones que presenta [Midea](https://mbt.midea.com/global/news/six-major-products-of-midea-building-technologies-ranked-on-the-) permite relacionar energía, producción y estado de los equipos. En una planta de chips pediría además los cambios de carga térmica de las herramientas. Si una sala reduce actividad durante una actualización, el circuito de agua puede necesitar menos refrigeración incluso con el regulador anterior. Reservaría semanas con calendarios de producción coincidentes.

## Cuánto vale un gigavatio hora adicional

Para presupuestar una nueva planta tomaría únicamente el ahorro incremental frente al mejor control convencional disponible allí. El ejercicio utiliza una tarifa variable hipotética de tres dólares taiwaneses por kWh y deja intactos los cargos fijos. Un GWh equivale a un millón de kWh.

{{ include_html("snippets/analisis-de-empresas/apac/tsmc/contraste-economico.html", anim_shell="on") }}

Ocho GWh dejan seis millones de margen. Si el contrato solo permite evitar dos dólares por kWh, los ocho GWh valen dieciséis millones y faltan dos. Aplicar el precio medio de toda la factura introduciría conceptos que la planta sigue pagando.

## La semana de mayor demanda

Instalaciones comprobaría la estabilidad del servicio y el equipo de proceso revisaría los lotes afectados por cualquier desviación. Mantendría separados el ahorro anual de energía y la potencia máxima contratada. Bajar el consumo de madrugada puede mejorar el primero sin cambiar la necesidad de capacidad en la tarde más exigente.
