---
title: Mitsubishi Corporation · Neumáticos antes de la primera nevada
seo_title: Mitsubishi Corporation · Neumáticos antes de la primera nevada
description: MCD3 anticipa la demanda de neumáticos de invierno para Bridgestone. ¿Cuándo compensa trasladar existencias entre dos tiendas?
lang: es
date: '2026-12-23'
date_modified: '2026-12-23'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- La demanda total puede coincidir con la previsión aunque falten neumáticos en una tienda.
- Mitsubishi cita al menos un 80 % de precisión en productos principales.
- Un traslado se justifica por el margen de las ventas que se habrían perdido.
video: mitsubishi-corporation-video.mp4
video_poster: mitsubishi-corporation-video.jpg
video_title: Mitsubishi Corporation · Neumáticos antes de la primera nevada
video_summary: MCD3 anticipa la demanda de neumáticos de invierno para Bridgestone. ¿Cuándo compensa trasladar existencias entre dos tiendas?
video_duration: PT54S
video_captions: mitsubishi-corporation-video-visual-text.vtt
video_transcript: mitsubishi-corporation-video-transcript.html
video_chapters:
- name: La primera nevada
  start: 0
  end: 18
- name: La previsión de MCD3
  start: 18
  end: 36
- name: Antes de que salga el camión
  start: 36
  end: 54
---

# Mitsubishi Corporation · Neumáticos antes de la primera nevada

Un distribuidor tiene cien juegos de neumáticos de invierno cuando llegan cien pedidos. Al terminar el día conserva veinte juegos y ha perdido veinte ventas. Basta con que haya repartido el inventario a partes iguales entre dos tiendas y los clientes hayan pedido setenta juegos en una y treinta en la otra.

Es un ejemplo de 5Sigmas. Supone una única medida de neumático, clientes que no esperan y dos establecimientos que ya no pueden intercambiar mercancía. Permite distinguir dos trabajos de la filial de Mitsubishi Corporation que colabora con Bridgestone. Uno consiste en anticipar cuántos neumáticos se pedirán. El otro es decidir dónde dejarlos mientras aún hay tiempo de moverlos.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/tiendas.html", anim_shell="on") }}

## El alcance de ese 80 %

[Mitsubishi explica en inglés](https://www.mitsubishicorp.com/jp/en/about/project/mcd3/) que MCD3, filial íntegramente suya especializada en IA y ciencia de datos, desarrolló y entregó a Bridgestone un modelo que combina meteorología e históricos de expediciones, entre otros datos. La [ficha japonesa](https://www.mitsubishicorp.com/jp/ja/about/project/mcd3/) acota la precisión comunicada, de al menos el 80 %, a los productos principales. El proyecto trata de neumáticos de invierno. Extenderlo a otros tipos de neumático y a más territorio forma parte del trabajo descrito.

La ficha no define la fórmula de precisión, el horizonte ni el error del método anterior. Un comprador que lea «80 %» podría imaginar que ocho de cada diez tiendas recibieron la cantidad correcta. Otra lectura posible es que el error medio relativo fue del 20 %. Son mediciones distintas y el documento no permite escoger una. Tampoco ofrece una cifra de ahorro realizado. Presenta la reducción de costes y de oportunidades perdidas como beneficios esperados.

En el ejemplo inicial, calcular el error sobre el total da cero. Si sumamos las desviaciones absolutas de las dos tiendas obtenemos cuarenta juegos. Corregir ambas desviaciones solo exige trasladar veinte porque cada juego que sale de una tienda llega a la otra. Confundir el error con la carga del camión duplicaría el presupuesto de transporte por unidad.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/error.html", anim_shell="on") }}

## La filial dentro del grupo

En sus [resultados consolidados a marzo de 2026](https://www.mitsubishicorp.com/jp/en/ir/library/earnings/pdf/202605e.pdf#page=5), Mitsubishi Corporation declaró ingresos de 18.916 miles de millones de yenes, frente a 18.617,6 miles de millones un año antes. El beneficio atribuible a los propietarios de la matriz bajó de 950.700 a 800.500 millones de yenes. El grupo cita entre los factores que movieron los ingresos los precios de mercado y el cambio en la consolidación de Lawson.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/grupo.html", anim_shell="on") }}

Para valorar MCD3 habría que saber cuánto cobra por desplegar el modelo, adaptarlo a cada zona y mantenerlo durante el invierno. Bridgestone puede reducir traslados sin que la remuneración de su proveedor varíe. A la inversa, una implantación rentable para la filial puede dejar poco margen al cliente si necesita reponer mercancía por vía urgente. Las cifras del grupo no desglosan el coste de IA de este contrato.

## Un envío anterior puede ocultar un pedido perdido

Si en la tienda A entraron setenta compradores pero solo había cincuenta juegos, la salida de almacén registra como máximo cincuenta. Entrenar con esa cifra como si fuera toda la demanda perpetuaría el desabastecimiento en la siguiente nevada. Buscaría pedidos rechazados, consultas sin stock y sustituciones por otra marca. Una misma persona puede preguntar varias veces, así que tampoco sumaría todas las consultas como ventas perdidas.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/registro.html", anim_shell="on") }}

El tiempo meteorológico introduce otra trampa. Al repetir un invierno pasado interesa el parte que se conocía cuando se cerró la carga. Usar la nieve observada dos días después daría al modelo información que el responsable de reparto nunca tuvo. Guardaría con cada previsión la hora de emisión del parte, la salida del camión y la última hora a la que todavía se podía modificar su ruta.

## El precio de actuar demasiado pronto

Supongamos que reservar el transporte de veinte juegos cuesta 400 euros y cada venta recuperada aporta 50 euros de margen antes del viaje. Hacen falta ocho ventas adicionales para pagar el camión. Si la tienda de origen pierde tres ventas porque también nieva allí, el destino necesita once para alcanzar ese mismo punto.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/viaje.html", anim_shell="on") }}

Imaginemos ahora que trasladar los juegos da lugar a doce ventas recuperadas con nieve y ninguna sin ella. Si el origen conserva suficiente mercancía, el beneficio con nieve es de 200 euros y la pérdida sin nieve de 400. La probabilidad de ese episodio tendría que superar dos tercios para que la ganancia esperada fuese positiva. Una precisión general del 80 % carece de la información necesaria para tomar esa decisión.

{{ include_html("snippets/analisis-de-empresas/apac/mitsubishi-corporation/clima.html", anim_shell="on") }}

Es una cuenta de un viaje. En una red reservaría parte del inventario para pedidos posteriores y compararía el coste de un traslado preventivo con el de esperar un parte más fiable y pagar una ruta urgente. Esperar tiene valor mientras queden vehículos y tiempo para llegar al taller antes de la cita.

## Cómo decidir una segunda temporada

Compararía zonas atendidas por almacenes independientes durante el mismo invierno, emparejadas por climatología y mezcla de medidas. Mantendría el método habitual en unas y ofrecería la previsión de MCD3 en otras. Si dos rutas comparten existencias las trataría como una sola unidad para evitar que una mejore vaciando a la otra.

Al cierre sumaría el margen de pedidos servidos a tiempo, restaría viajes extraordinarios y descuentos de liquidación, y revisaría aparte los días de nevada intensa. Si el ahorro medio aparece en semanas tranquilas pero se pierden más citas durante el primer temporal, limitaría la previsión a la reposición ordinaria. La utilidad del modelo depende del día en que aún puede cambiar una carga.
