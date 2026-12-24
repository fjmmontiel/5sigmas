---
title: Hitachi · Cómo aprende un laminador a corregir una onda
seo_title: Hitachi · Cómo aprende un laminador a corregir una onda
description: Hitachi aprende de los ajustes de los operarios de laminación. JFE Steel llevó el sistema a sus líneas y hoy ofrece asesoría con Hitachi.
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- La IA relaciona cada corrección con la forma de la chapa.
- JFE Steel instaló el sistema en sus líneas de producción en 2021.
- En 2024 las dos empresas ya lo ofrecían junto con asesoría de JFE.
video: hitachi-video.mp4
video_poster: hitachi-video.jpg
video_title: Hitachi · Cómo aprende un laminador a corregir una onda
video_summary: Hitachi aprende de los ajustes de los operarios de laminación. JFE Steel llevó el sistema a sus líneas y hoy ofrece asesoría con Hitachi.
video_duration: PT54S
video_captions: hitachi-video-visual-text.vtt
video_transcript: hitachi-video-transcript.html
video_chapters:
- name: La onda en el acero
  start: 0
  end: 18
- name: De la chapa al control
  start: 18
  end: 36
- name: La prueba en la línea
  start: 36
  end: 54
---

# Hitachi · Cómo aprende un laminador a corregir una onda

**Corte de investigación · 22 de diciembre de 2026**

Una tira de acero sale de entre dos rodillos. El centro parece plano, pero uno de los bordes ondula. Cuando el operario ve el defecto, los primeros metros ya han pasado. El valor de una corrección depende tanto de acertar con el ajuste como de hacerlo a tiempo.

En 2017, Hitachi [presentó un sistema de control en tiempo real](https://www.hitachi.com/en/press/articles/2017/10/1031c/) que aprendía de los ajustes de operarios expertos. En 2021, JFE Steel lo incorporó a sus líneas de producción. En marzo de 2024, [ambas empresas anunciaron](https://www.hitachi.com/en/press/articles/2024/03/0326/) que ya ofrecían el sistema a otras acerías junto con los servicios de asesoría de JFE.

{{ include_html("snippets/analisis-de-empresas/apac/hitachi/tiempo.html", anim_shell="on") }}

## Del equipo industrial al servicio digital

Hitachi trabaja en redes eléctricas, ferrocarriles y sistemas para la industria. Sus [ingresos consolidados](https://www.hitachi.com/content/dam/hitachi/global/en/ir/media/smeet/157/invite/260527-3.pdf#page=7) pasaron de 9,78 a 10,59 billones de yenes en el ejercicio que terminó el 31 de marzo de 2026. La empresa destacó el desempeño de las redes y del negocio ferroviario al explicar el crecimiento.

{{ include_html("snippets/analisis-de-empresas/apac/hitachi/escala.html", anim_shell="on") }}

La compañía agrupa bajo la marca Lumada productos y servicios que aprovechan datos de los equipos y conocimiento industrial. Según el [informe de gestión](https://www.hitachi.com/content/dam/hitachi/global/en/ir/media/smeet/157/invite/260527-3.pdf#page=1), Lumada representaba el 40 % de los ingresos y alcanzaba un margen EBITA ajustado del 16 %. El margen del conjunto de Hitachi fue del 12,4 %. La cifra de Lumada incluye mucho más que la IA de los laminadores.

{{ include_html("snippets/analisis-de-empresas/apac/hitachi/lumada.html", anim_shell="on") }}

## Quién elige las maniobras que vale la pena imitar

[JFE describe su método DL-ASC](https://www.jfe-steel.co.jp/en/products/solution/data-science/04-deep-learning.html) como una selección de actuaciones de operadores que se ajustan a la forma y la calidad requeridas. Esa selección es una decisión de producto con consecuencias comerciales. Si dos especialistas consiguen el mismo acabado y uno necesita reducir la velocidad, elegir solo por forma final puede enseñar al sistema una respuesta cara.

Para auditar los ejemplos dividiría las bobinas por grado, anchura y estado de los rodillos al empezar. Dentro de cada grupo buscaría maniobras con forma final comparable y diferencias de tiempo o material rechazado. Un ingeniero de la instalación explicaría qué restricciones locales justificaron la diferencia. Los datos del operador con mejor media pueden proceder de los lotes más sencillos de toda la semana.

El comprador debería poder distinguir un lote donde el algoritmo ha visto centenares de casos parecidos de otro que se parece poco al historial. En el segundo, valoraría que identifique la falta de precedentes y remita la decisión al equipo local. Contaría esas situaciones al estimar cuántas horas seguirá necesitando al especialista que aportó los primeros ejemplos.

## Lo que sabe hacer el operario

En la laminación en frío, los rodillos comprimen la chapa a temperatura ambiente. Las ondas pueden aparecer en el centro o en los bordes. Una indicación de que hay una onda deja abierta la pregunta que interesa al operario. ¿Qué debe cambiar en la máquina para que el siguiente tramo salga plano?

La [explicación técnica de Hitachi](https://www.hitachi.com/en/press/articles/2017/10/1031c/) describe dos registros que se pueden emparejar. Por un lado está la forma de la chapa. Por otro, las intervenciones de los expertos al observarla. El modelo aprende esa relación y el sistema incorpora la corrección al control del laminador. El resultado de la intervención alimenta el aprendizaje y las reglas de control limitan las salidas anómalas.

{{ include_html("snippets/analisis-de-empresas/apac/hitachi/control.html", anim_shell="on") }}

JFE y Hitachi [comunicaron mejoras en el rendimiento del material y la utilización de equipos](https://www.hitachi.com/en/press/articles/2024/03/0326/), además de una menor carga de trabajo. Su anuncio deja sin cuantificar cuánto mejoró cada indicador. La experiencia de JFE importa aquí porque la instalación exige adaptar el control a la configuración de cada cliente.

## ¿Cuánto vale un segundo?

Imagina una línea que avanza a diez metros por segundo. Si corregir una desviación lleva tres segundos, pasan treinta metros de material. Si el mismo ajuste se completa en un segundo, se exponen diez. Esos veinte metros de diferencia marcan el máximo que podríamos recuperar en este ejemplo.

{{ include_html("snippets/analisis-de-empresas/apac/hitachi/metros.html", anim_shell="on") }}

Para saber cuánto se recupera de verdad compararía bobinas del mismo grado, ancho y velocidad. Mediría el tramo que queda fuera de tolerancia al cambiar de bobina y comprobaría qué parte acaba en producto vendible, cuál se reprocesa y cuál se desecha. Ahí se puede poner precio a la reacción del laminador.

## Qué puede vender Hitachi por segunda vez

El despliegue interno de [Toyota](https://toyotatimes.jp/en/spotlights/1091.html) muestra el atractivo de formar a quienes conocen la línea. En la oferta conjunta de Hitachi y JFE el cliente puede comprar también experiencia siderúrgica. Para saber qué parte del contrato se puede repetir separaría las jornadas dedicadas al software de las que requiere interpretar el comportamiento de cada laminador. El equipo que ajusta una línea antigua puede necesitar más tiempo que el que instala los ordenadores.

## El valor de conservar la primera calidad

Una chapa fuera de tolerancia puede tener salida con descuento. El valor de corregirla es la diferencia entre ambos destinos, descontando el trabajo adicional para recuperar la calidad. Consideremos una acería con comprador para ambas categorías y tonelaje constante.

{{ include_html("snippets/analisis-de-empresas/apac/hitachi/contraste-economico.html", anim_shell="on") }}

Trescientas toneladas pagan el servicio. Con 375 quedan 900.000 yenes. Si el descuento de la segunda categoría se estrecha hasta 8.000 por tonelada, las mismas 375 dejan un déficit de 600.000. La mejora física persiste mientras cambia el mercado que la remunera.

## La bobina que compra el cliente

Calidad marcaría la longitud afectada antes de cortar y conservaría el destino comercial de cada tramo. Una ondulación corta en el centro puede impedir entregar una bobina continua del largo pactado. Por eso comprobaría pedidos servidos enteros además de metros recuperados. Al renovar pagaría por las dos cosas solo cuando correspondan a ventas distintas.

## La mano del especialista

Repetiría la comparación una vez que el equipo de JFE se retire de planta. Si el resultado decae al cambiar el grado de acero, presupuestaría asistencia recurrente para los cambios de campaña y comprobaría qué conocimiento queda en la acería.
