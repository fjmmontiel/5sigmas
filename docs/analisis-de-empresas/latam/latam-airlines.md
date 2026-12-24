---
title: LATAM Airlines · El billete que añade el asistente de IA
seo_title: LATAM Airlines · El billete que añade el asistente de IA
description: Más de 52.000 personas probaron el planificador de LATAM en un mes. El precio al pagar y los billetes adicionales permiten evaluar su valor para la aerolínea.
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- LATAM comunicó más de 52.000 usuarios del planificador en un mes.
- La búsqueda debe actualizar el precio antes del pago.
- ¿Cubre el margen de los billetes adicionales el coste de todas las consultas?
video: latam-airlines-video.mp4
video_poster: latam-airlines-video.jpg
video_title: LATAM Airlines · El billete que añade el asistente de IA
video_summary: Más de 52.000 personas probaron el planificador de LATAM en un mes. El precio al pagar y los billetes adicionales permiten evaluar su valor para la aerolínea.
video_duration: PT54S
video_captions: latam-airlines-video-visual-text.vtt
video_transcript: latam-airlines-video-transcript.html
video_chapters:
- name: Antes de reservar
  start: 0
  end: 18
- name: La plaza disponible
  start: 18
  end: 36
- name: Qué venta se gana
  start: 36
  end: 54
---

# LATAM Airlines · El billete que añade el asistente de IA

Un viajero quiere aterrizar en Lima a tiempo para una reunión. El asistente encuentra un vuelo de 200 dólares. Mientras hablan de la hora de llegada y del equipaje, otra persona compra la última plaza de esa tarifa. Queda sitio en el avión, pero el siguiente billete cuesta 240 dólares.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/tarifa.html", anim_shell="on") }}

La escena es hipotética. Lima sí estuvo entre los tres destinos más consultados, junto con Santiago y Río de Janeiro, cuando [LATAM presentó su planificador](https://www.latamairlines.com/cl/es/prensa/comunicados/LATAM-estrena-pionera-inteligencia-artificial-para-planificar-viajes) en septiembre de 2025. En el mes previo lo habían utilizado más de 52.000 personas. Podían explorar destinos, organizar actividades y consultar fechas y precios de vuelos.

Mi hipótesis es que el planificador puede tener más valor cuando el pasajero todavía no ha decidido a qué hora viajar. Si la reunión admite dos horarios y la compañía necesita llenar el vuelo de la tarde, hay margen para que ambos salgan ganando. Cuando el pasajero solo puede tomar un vuelo y quedan pocas plazas, una conversación más larga puede reducir la probabilidad de completar la compra.

## Lo que cabe en un avión al 83,7 %

En el [tercer trimestre de 2026](https://ir.latam.com/English/news/press-releases/news-details/2026/LATAM-Reports-US441-Million-in-Net-Income-for-the-Third-Quarter-of-2026-2026-Uw02BdFq6x/default.aspx), LATAM aumentó la capacidad consolidada un 7,7 % interanual y comunicó un factor de ocupación del 83,7 %. Los ingresos de pasajeros alcanzaron unos 4.000 millones de dólares, un 17,8 % más. El asistente ya se había presentado, pero el grupo también ofrecía más capacidad y cambiaban los ingresos por unidad transportada. El dato trimestral por sí solo no permite repartir ese crecimiento entre canales.

La ocupación agrega distancia además de pasajeros. Para verlo, imaginemos dos vuelos de cien plazas. En un tramo de mil kilómetros se ocupan todas y en otro de tres mil se ocupan ochenta. Viajan 180 personas en 200 plazas, pero se venden 340.000 de los 400.000 asientos-kilómetro disponibles. La ocupación ponderada es del 85 % y al primer vuelo le quedan cero plazas. La holgura de red puede estar muy lejos de Lima a la hora que interesa.

## Una recomendación con hora de caducidad

LATAM explicó que tardó tres meses en poner la solución en producción con Gemini, Vertex AI y contenido propio seleccionado. [Google Cloud describe además Cosmos](https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders), la plataforma de LATAM que aplica criterios comunes al despliegue de IA. Esa infraestructura permite compartir trabajo entre proyectos. Para el pasajero la prueba llega cuando abre la pantalla de pago.

Una descripción del centro histórico puede conservar su utilidad durante meses. Una cotización depende del inventario disponible en ese instante. Mediría el tiempo entre la consulta y la comprobación final de la oferta. Guardaría por separado los cambios de precio, los itinerarios que desaparecen y las diferencias de equipaje entre dos tarifas con nombres parecidos.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/vigencia.html", anim_shell="on") }}

El viajero del ejemplo podría preferir salir la tarde anterior por 180 dólares. Si tiene que pagar 90 por la noche de hotel, esa alternativa le cuesta más que el nuevo vuelo. Para responder bien hay que entender qué quiere minimizar y confirmar qué gastos está dispuesto a asumir.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/hotel.html", anim_shell="on") }}

## La prueba del itinerario que cambia

El viajero descubre que la reunión se aplaza. Las [instrucciones de LATAM para modificar un vuelo](https://www.latamairlines.com/mx/es/centro-ayuda/preguntas/cambios/pasajes/cambiar-vuelo-fecha-pasaje) remiten al tramo, la nueva fecha, la tarifa y las condiciones del billete. La empresa [explica dónde consultar el coste del cambio](https://www.latamairlines.com/us/es/centro-ayuda/preguntas/cambios/pasajes/costos-cambios). Son operaciones de gestión de una reserva. El anuncio del planificador no permite asumir que el asistente tenga permiso para ejecutarlas.

En una prueba prepararía dos solicitudes con el mismo destino. La primera busca un viaje nuevo. La segunda ya tiene un billete de ida y vuelta y solo necesita cambiar la ida. Una recomendación de compra nueva podría parecer barata y dejar al viajero con una reserva duplicada. El control decisivo es detectar cuándo dejar de proponer destinos y llevar al usuario a su itinerario existente.

Guardaría la hora y el identificador de cada cotización, el tramo elegido y el motivo por el que se volvió a cotizar. La pantalla de pago conservaría la última palabra sobre precio y condiciones. Si el cliente rechaza una subida, el equipo podría distinguir una tarifa agotada de un error al interpretar qué equipaje quería llevar. La primera exige acortar la consulta y el segundo exige cambiar la pregunta.

## Las ventas que habrían llegado igual

Quien pregunta por un vuelo concreto tiene más intención de comprar que quien busca ideas para sus vacaciones. Comparar a los usuarios del asistente con el resto de visitantes premiaría esa diferencia inicial. Una prueba más limpia asignaría al azar la opción de usarlo antes de la primera búsqueda, por mercado y dispositivo.

Supongamos que diez de cien viajeros con acceso compran, frente a nueve de cien sin acceso. La diferencia es un billete. Con grupos tan pequeños podría explicarse por azar. El ejemplo sirve para calcular cuánto tendría que aportar esa venta adicional si la diferencia se mantuviera a mayor escala.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/billetes.html", anim_shell="on") }}

Si quedan 30 dólares por billete después de costes variables, cien consultas de 20 centavos dejan diez dólares adicionales antes de gastos fijos. A 40 centavos se pierden diez. También habría que descontar devoluciones y el coste de resolver discrepancias de precio. Y en un vuelo lleno importa cuánto habría pagado el siguiente pasajero por esa plaza.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/margen.html", anim_shell="on") }}

## El asiento que otra persona habría comprado

El margen de diez dólares del ejemplo supone que el asiento se habría quedado vacío. Si existía la posibilidad de venderlo más tarde a otra persona con cuarenta dólares de margen, hay que descontar esa oportunidad. Con una probabilidad del 25 %, el coste esperado de desplazar la venta posterior ya consume los diez dólares. La probabilidad es una hipótesis y cambiará con la antelación, la ruta y el resto de plazas disponibles.

{{ include_html("snippets/analisis-de-empresas/latam/latam-airlines/contraste-economico.html", anim_shell="on") }}

Para aproximar ese coste buscaría vuelos donde el asistente estuvo disponible solo para una parte del público, pero mediría el resultado del vuelo entero. Si el viajero tratado compra la última plaza, otra persona del grupo de comparación ya no puede adquirirla. Repetiría la prueba asignando vuelos o mercados completos en semanas alternas, con fechas de salida comparables y una comprobación separada en festivos.

## El coste de atender después de vender

Un itinerario con escala puede producir un billete, dos embarques y varias consultas. Para el análisis conservaría el viaje completo. Restaría del margen el coste de resolver diferencias entre la recomendación y la reserva final. Separaría los cambios que pidió el pasajero de los que inició la aerolínea. En una semana con muchas reprogramaciones, atribuir al planificador todas las llamadas posteriores penalizaría al canal que vendió más viajes afectados.

## La prueba que pediría a LATAM

En [2025 el grupo transportó a 87,4 millones de pasajeros](https://ir.latam.com/English/news/press-releases/news-details/2026/LATAM-Airlines-Group-closes-2025-with-net-income-of-US1-5-billion-and-more-than-87-million-passengers-transported/default.aspx) y obtuvo 14.500 millones de dólares de ingresos operativos. Dividir usuarios de un mes entre pasajeros de un año mezclaría personas que buscan ideas con viajes realizados. Tampoco sabemos cuántos usuarios acabaron reservando en otro canal de la misma compañía.

Seguiría a cada grupo hasta la fecha del vuelo y mediría el margen de los billetes utilizados por cada mil personas a las que se ofreció el servicio. Separaría rutas con plazas libres de las que suelen llenarse. El asistente puede tener su mejor oportunidad en la ruta donde todavía sobran asientos al cerrar la puerta.

## Cuándo cambiaría la oferta

Con margen positivo y plazas libres, probaría ampliar los horarios que el asistente compara. Si las reservas aumentan pero cae la contribución del vuelo, limitaría la sugerencia de alternativas baratas a viajeros que manifiesten flexibilidad. Si suben las consultas por precios que ya no están disponibles, priorizaría recuperar una cotización vigente antes de invertir en más contenido turístico. El resultado que defendería ante el responsable de la ruta es el del avión que salió, incluidos los asientos que nadie llegó a comprar.
