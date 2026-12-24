---
title: GMéxico Transportes · El diésel que cuesta mover una carga
seo_title: GMéxico Transportes · El diésel que cuesta mover una carga
description: GMXT instaló Trip Optimizer en 361 locomotoras en dos años. Cómo separar el efecto de ajustar la potencia del de llenar mejor los vagones.
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Trip Optimizer ajusta la potencia al perfil de la ruta ferroviaria.
- La empresa comunicó la instalación en 361 locomotoras en dos años.
- La comparación de combustible exige igualar carga, recorrido y sentido.
video: gmexico-transportes-video.mp4
video_poster: gmexico-transportes-video.jpg
video_title: GMéxico Transportes · El diésel que cuesta mover una carga
video_summary: GMXT instaló Trip Optimizer en 361 locomotoras en dos años. Cómo separar el efecto de ajustar la potencia del de llenar mejor los vagones.
video_duration: PT54S
video_captions: gmexico-transportes-video-visual-text.vtt
video_transcript: gmexico-transportes-video-transcript.html
video_chapters:
- name: La pendiente del trayecto
  start: 0
  end: 18
- name: El peso de la carga
  start: 18
  end: 36
- name: La comparación
  start: 36
  end: 54
---

# GMéxico Transportes · El diésel que cuesta mover una carga

Un tren consume 200 litros de diésel y otro 300 en el mismo trayecto de cien kilómetros. El segundo transporta el doble de mercancía. ¿Qué maquinista gastó menos por el trabajo realizado? Si el primero llevaba 500 toneladas y el segundo mil, la respuesta cambia en cuanto se divide el combustible entre la carga y la distancia.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/trenes.html", anim_shell="on") }}

En ese ejemplo, el primero consume cuatro litros por mil toneladas-kilómetro y el segundo tres. Una empresa que llene mejor los vagones podría mejorar el indicador aunque todas las locomotoras siguieran funcionando igual. Es el primer efecto que separaría al estudiar la automatización de Grupo México Transportes, GMXT.

Mi tesis para GMXT es que el trabajo más rentable empieza antes de comprar otra locomotora equipada. Buscaría los tramos donde se desactiva el control con frecuencia y preguntaría al maquinista qué condición de la ruta hace que vuelva a intervenir. Una restricción que se comunica tarde o una composición del tren que cambia en el patio pueden limitar el uso de una inversión ya hecha.

## La pendiente que viene después

En el [informe anual de 2025](https://gmxt.mx/wp-content/uploads/2026/04/reporteAnual_GMXT_2025_12_ENG.pdf#page=118), GMXT comunicó que en los dos años anteriores había implantado Trip Optimizer en 361 locomotoras. El sistema regula la potencia según la topografía. [Wabtec, su fabricante](https://www.wabteccorp.com/digital-intelligence/energy-management/trip-optimizer), explica que calcula un perfil de velocidad teniendo en cuenta también la composición del tren, las restricciones de velocidad y las condiciones de operación.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/perfil.html", anim_shell="on") }}

Una ruta con la misma distancia puede presentar pendientes muy diferentes según el sentido de circulación. Además, el tren que sale cargado puede volver vacío. Medir solo el trayecto de ida deja fuera el combustible del regreso. Al comparar dos periodos reconstruiría el viaje completo, incluidos los minutos de espera en patios.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/vuelta.html", anim_shell="on") }}

## Cuánta potencia necesita el convoy

La [ficha técnica de Trip Optimizer](https://www.wabteccorp.com/DE-Trip-Optimizer#page=1) distingue dos actuaciones, regular la tracción y utilizar el freno dinámico. Un perfil de velocidad puede aprovechar la inercia antes de una bajada y evitar que el tren acelere para frenar poco después. Evaluaría el consumo desde antes de entrar en la pendiente hasta recuperar la velocidad prevista a la salida. Cortar la medición en la cumbre podría premiar al tren que llegó arriba más despacio y aún tiene que recuperar el tiempo.

Wabtec describe además [SmartHPT](https://www.wabteccorp.com/digital-intelligence/energy-management/trip-optimizer-smarthpt), una opción que trabaja con un objetivo de potencia por tonelada. Entre sus funciones está dejar al ralentí unidades que aportan más potencia de la necesaria. Es una posibilidad del catálogo del fabricante. Para incluirla en el cálculo de GMXT habría que comprobar licencias, configuración y registros de actuación por locomotora. Usar una mejora atribuida a esa opción para valorar los 361 equipos supondría conocer el detalle que falta.

## El coste de llegar antes a una vía ocupada

Pensemos en dos trayectos que deben pasar por el mismo punto de cruce. Uno ahorra ocho minutos de marcha y espera doce a que pase el tren contrario. El otro ajusta la velocidad y espera cuatro. Ambos salen a la misma hora. Para comparar la estrategia sumaría el diésel de marcha y el consumido durante la detención. Una velocidad media inferior puede convivir con una entrega igualmente puntual.

En una [red de más de 11.000 kilómetros de vía](https://gmxt.mx/es/inicio/), extrapolar ese ejemplo exige identificar dónde se repite la espera. Registraría qué tren tenía autorización de paso, a qué hora se conoció y cuántos minutos separaban entonces a cada uno del cruce. Si el horario cambió cuando el maquinista ya había tomado la decisión, eliminar esa espera del historial de evaluación le concedería al sistema información del futuro.

## Dos tecnologías y dos recuentos

En 2019 [Wi-Tronix anunció una ampliación](https://www2.wi-tronix.com/grupo-mexico-transportes-chooses-wi-tronix-for-fuel-savings-productivity-and-safety-enhancements/) de sus equipos conectados en Ferromex. Proyectaba superar las 525 locomotoras equipadas una vez terminado el despliegue. Su comunicado habla de plataformas de datos y de las capacidades de IA del proveedor. La cifra de 361 identifica otra solución y otro periodo. Una misma locomotora podría llevar los dos sistemas.

Por eso registraría por separado la telemetría que recoge información, el control que ajusta la potencia y la utilización efectiva de cada función. Los documentos acreditan automatización y optimización. Para calcular la inversión específica en IA haría falta el desglose de equipos, licencias y desarrollo asociado a cada componente.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/uso.html", anim_shell="on") }}

## Cómo contar una desconexión

Mantendría en el denominador las rutas asignadas a la tecnología, incluidas las que exigen intervención manual. Después separaría las razones. Una orden de circulación tiene prioridad. Una composición incorrecta en el sistema requiere revisar la comunicación con el patio. Una decisión voluntaria ante una condición inesperada merece contrastar la experiencia de la tripulación con la información que recibió el equipo.

El responsable de seguridad tendría que poder revisar esos episodios sin que el incentivo de ahorro penalizara una desconexión prudente. Presentaría junto al consumo los minutos de retraso en destino y las incidencias de conducción que investiga el operador. Un tramo de alto ahorro con frecuentes intervenciones sin explicar quedaría pendiente antes de extenderlo a otro corredor.

## Cuánto transportó la red

GMXT registró [66.931 millones de toneladas-kilómetro en 2025](https://gmxt.mx/wp-content/uploads/2026/04/reporteAnual_GMXT_2025_12.pdf#page=89), un descenso del 1,4 %. Las ventas aumentaron un 6,6 %, hasta 64.674 millones de pesos mexicanos. Las tarifas, el tipo de mercancía y los servicios incluidos en los ingresos pueden mover ambas series en direcciones distintas. Ninguna ofrece por sí sola el consumo de la flota equipada.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/red.html", anim_shell="on") }}

Pediría pares de viajes del mismo corredor, sentido y rango de carga, con locomotoras comparables. Al ahorro de diésel le restaría el coste del sistema y comprobaría si los trenes mantuvieron la hora de entrega. Una mejora que obliga al cliente a contratar otro transporte para recuperar el retraso difícilmente sobrevivirá a la siguiente negociación de tarifas.

## Más carga y menos ingreso por unidad en 2026

El [informe de los nueve primeros meses de 2026](https://gmxt.mx/wp-content/uploads/2026/10/3TRIM2026_GMXT.pdf#page=2) cambia el contexto. El volumen subió de 49.616 a 52.311 millones de toneladas-kilómetro netas, un 5,4 %. Los ingresos por servicios pasaron de 48.741 a 49.583 millones de pesos, un 1,7 % más. El cociente entre ambos cayó de 0,982 a 0,948 pesos por tonelada-kilómetro. Es una aproximación de conjunto, sensible al tipo de carga y a los servicios incluidos en la facturación.

La empresa identifica 860 millones de pesos de aumento en el coste del diésel. También comunicó que [el precio al 30 de septiembre era un 8,35 % superior](https://gmxt.mx/wp-content/uploads/2026/10/3TRIM2026_GMXT.pdf#page=5) al de un año antes. Un precio de cierre no equivale al coste medio que pagó por litro durante nueve meses. Para aislar la eficiencia reconstruiría la factura con los litros reales de ambas campañas a un precio común y mantendría separado el efecto de los recargos al cliente.

{{ include_html("snippets/analisis-de-empresas/latam/gmexico-transportes/contraste-economico.html", anim_shell="on") }}

## La ruta a la que destinaría el próximo equipo

Si el consumo cae con la misma puntualidad y el ahorro se conserva al incluir los retornos vacíos, priorizaría recorridos de perfil parecido. Si solo se gana en tramos con cruces previsibles, dedicaría recursos a coordinar el despacho antes de equipar nuevas unidades. Si el beneficio desaparece al comparar trenes del mismo peso, revisaría la consolidación de carga. El siguiente peso podría rendir más llenando un vagón que cambiando la forma de conducirlo.
