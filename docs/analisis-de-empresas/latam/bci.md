---
title: Bci Chile · Qué descuento merece un aviso de Ceres
seo_title: Bci Chile · Qué descuento merece un aviso de Ceres
description: Ceres recomienda beneficios a clientes de tarjetas Bci. Un ejemplo en pesos chilenos muestra cómo los topes de cada campaña cambian la oferta más conveniente.
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- El banco chileno Bci desarrolló un agente de IA llamado Ceres.
- Su tarea es recomendar beneficios a clientes de tarjetas.
- Para medir el efecto del aviso hay que descontar los usos que se habrían producido igualmente.
video: bci-video.mp4
video_poster: bci-video.jpg
video_title: Bci Chile · Qué descuento merece un aviso de Ceres
video_summary: Ceres recomienda beneficios a clientes de tarjetas Bci. Un ejemplo en pesos chilenos muestra cómo los topes de cada campaña cambian la oferta más conveniente.
video_duration: PT54S
video_captions: bci-video-visual-text.vtt
video_transcript: bci-video-transcript.html
video_chapters:
- name: La oferta de la tarjeta
  start: 0
  end: 18
- name: Una promoción hipotética
  start: 18
  end: 36
- name: El efecto del aviso
  start: 36
  end: 54
---

# Bci Chile · Qué descuento merece un aviso de Ceres

Dos comercios ofrecen un descuento. El primero anuncia un 20 % con un máximo de 5.000 pesos chilenos. El segundo ofrece un 12 % sin tope. En una compra de 20.000 pesos gana el primero. Si el cliente va a gastar 50.000, el segundo le deja mil pesos más en el bolsillo. Ordenar las promociones por el porcentaje del cartel falla precisamente cuando aumenta el importe de la compra.

{{ include_html("snippets/analisis-de-empresas/latam/bci/tope.html", anim_shell="on") }}

Las condiciones del ejemplo son ficticias. En su [informe financiero de 2025](https://cdn3.bci.cl/uploads/4200807b-d298-4f7b-98f1-aad069072b31/original/Informe_Financiero_2025.pdf#page=46), Banco de Crédito e Inversiones, Bci, identifica a Ceres como un agente que recomienda beneficios personalizados a clientes de tarjetas. Lo sitúa entre más de veinte iniciativas de IA generativa. Otra, Partner, se dedica a apoyar el asesoramiento en inversiones. Conviene mantener separados los dos usos y sus resultados.

A mi juicio, el activo más difícil de reproducir para otro recomendador es conocer el estado de cada beneficio. Un catálogo de ofertas puede ordenar comercios por descuento. Para explicar por qué ayer convenía una tienda y hoy otra hace falta unir la promoción con el historial de abonos, las compras pendientes y la tarjeta que el cliente va a presentar. Cada dato tiene una hora de actualización distinta.

## El límite que ya se ha gastado

Bci explica en su [página de devoluciones por compras](https://www.bci.cl/personas/tarjetas/cashback-bci) que determinadas campañas pueden fijar máximos por transacción o por mes. Las [condiciones del programa](https://cdn3.bci.cl/uploads/f8bb18a5-2b7a-4fd6-b3df-c8629b1e3c0f/original/Reglamento_Beneficios_Bci_V05-2025_2_.pdf#page=4) también distinguen la acumulación habitual de las campañas específicas. Una recomendación útil tiene que comprobar la tarjeta, el comercio y qué parte del límite sigue disponible en ese momento.

Si el máximo de la primera oferta fuese mensual y el cliente ya hubiera consumido 4.000 pesos, solo quedaría un ahorro posible de 1.000. Incluso para la compra pequeña ganaría la segunda tienda. El dato que decide la comparación está en las operaciones previas del cliente, lejos del texto promocional.

{{ include_html("snippets/analisis-de-empresas/latam/bci/resto.html", anim_shell="on") }}

Por eso separaría el cálculo y la explicación. El sistema que liquida la promoción debería determinar el importe aplicable. El agente puede explicar al cliente por qué cambió la recomendación y hasta cuándo es válida. Si una devolución anterior todavía está pendiente de liquidación, mostraría esa incertidumbre antes de sugerir una cifra cerrada.

## Del precio en pantalla al importe elegible

Una versión de las [condiciones de BciPlus+ de 2025](https://cdn3.bci.cl/uploads/6cc56b59-7b0f-404a-a38a-47a2a6e02d75/original/Reglamento_del_Programa_BciPlus_V01-2025_.pdf#page=3) excluía del cálculo del reembolso el despacho, la garantía extendida y los servicios complementarios. También vinculaba la entrega del dinero a la validación de la compra o al uso de las tarjetas correspondientes. La [versión posterior con instrucciones para MACHBANK](https://cdn3.bci.cl/uploads/ebbe8ffc-0c85-43dc-bd46-c2d785783970/original/Reglamento_Beneficios_Bci_V06-2025_.pdf#page=15) documentaba un recorrido concreto desde el banco al comercio y advertía sobre el cambio de pestaña o aplicación. Las condiciones aplicables dependen de la versión y de la campaña.

Volvamos a los 50.000 pesos. Supongamos que en la segunda tienda 10.000 corresponden al envío y en la primera la entrega está incluida en el precio del producto. Si el envío se excluye, el 12 % se aplica a 40.000 y devuelve 4.800. La primera tienda alcanza el máximo de 5.000 y gana por 200. La misma cesta y el mismo total al pagar han cambiado de orden sin tocar el porcentaje.

{{ include_html("snippets/analisis-de-empresas/latam/bci/contraste-economico.html", anim_shell="on") }}

## El estado que debe conservar el banco

La [guía de acceso desde la aplicación](https://www.bci.cl/hazlo-en-linea/paso-a-paso/acceder-a-beneficios-en-bciplus-app) distingue el importe por validar del total acumulado. Esa distinción importa al evaluar la recomendación. Un cliente puede completar correctamente todos los pasos y seguir viendo la operación pendiente. Si el equipo mide resultados el mismo día, mezclará campañas con plazos de validación diferentes.

Guardaría junto al aviso la versión de la promoción, la parte del límite disponible y la hora a la que se consultó. Al recibir una reclamación, atención al cliente podría reconstruir la promesa sin volver a generar el texto con el saldo actual. La primera pregunta sería si la regla estaba bien aplicada cuando se envió el mensaje. La segunda, qué cambió entre el aviso y la compra.

Dejaría al equipo de beneficios la autoridad para suspender una oferta si la conciliación descubre devoluciones fallidas. El agente podría seguir explicando el estado de compras anteriores, pero dejaría de sugerir esa campaña hasta que el comercio y el banco coincidan en las condiciones. Esa separación preserva una función útil cuando recomendar algo nuevo entraña riesgo.

## Quién habría comprado igualmente

El informe de Bci registra 235.622 clientes que habían usado el programa de beneficios, 2,4 veces el dato de 2024. El recuento cubre el programa. Para atribuir una parte a Ceres habría que identificar qué clientes vieron una recomendación, cuándo la recibieron y si la oferta ya figuraba en su aplicación.

{{ include_html("snippets/analisis-de-empresas/latam/bci/avisos.html", anim_shell="on") }}

Asignaría el aviso al azar entre personas con derecho al mismo beneficio. Si lo utilizan veinte de cien que reciben el mensaje y diecisiete de cien que no lo reciben, la diferencia observada es de tres usos. Repetiría la prueba en varios comercios y meses antes de atribuir ese margen al agente. Excluir las notificaciones que nadie abrió exageraría el efecto de la campaña.

{{ include_html("snippets/analisis-de-empresas/latam/bci/coste.html", anim_shell="on") }}

## El comercio que ganó una venta del mes siguiente

Una campaña de fin de mes puede adelantar tres compras al viernes y restarlas del lunes siguiente. En el ensayo mantendría al mismo cliente en el mismo grupo durante dos ciclos de facturación y observaría el gasto en toda la categoría. Así se podría distinguir una compra adicional de la sustitución de una tienda por otra o del cambio de fecha.

El banco también puede ganar uso de su tarjeta sin que aumente el consumo del hogar. Si una persona pensaba comprar de todas formas con otra tarjeta, la contribución de Bci podría subir y el comercio vender exactamente lo mismo. Pediría al comercio el agregado de ventas por periodo y reservaría los movimientos individuales para conciliar el beneficio. La pregunta comercial puede contestarse con menos detalle que la reclamación de un cliente.

## Quién paga el descuento

El ahorro del cliente y el resultado del banco requieren cuentas diferentes. Si el comercio asume toda la promoción, al banco le quedan los costes de comunicación y servicio. Si Bci financia parte del beneficio, importa también cuánto habría pagado sin enviar nada. Compararía la contribución adicional en tarjetas con ese incremento de coste y con los reclamos por descuentos que finalmente no se aplicaron.

{{ include_html("snippets/analisis-de-empresas/latam/bci/financia.html", anim_shell="on") }}

## Qué cuesta conseguir tres usos nuevos

Tomemos los tres usos adicionales del ejemplo, cada uno con 1.000 pesos de beneficio. Si el banco financia la mitad y gasta otros 900 en comunicaciones, desembolsa 2.400 pesos. Cada uso adicional tiene que generar 800 pesos de contribución para cubrir esa suma. Un único reclamo que cueste 600 en atención eleva el umbral a 1.000. Es un supuesto de trabajo para decidir qué factura mirar, sin estimar las tarifas reales de Bci.

El cálculo supone que los diecisiete compradores que habrían utilizado el beneficio igualmente reciben la misma devolución en ambos grupos. Si el aviso les permite elegir una oferta más cara para el banco, también cambia el coste de esos diecisiete. Esa parte suele quedar oculta al mirar solo a los tres clientes nuevos.

## Cuándo merece la pena enviar otro mensaje

Ampliaría los avisos que dejan un beneficio efectivamente abonado al cliente y una contribución positiva después de reclamos. Si aumenta el uso y también la proporción de ofertas pendientes que terminan rechazadas, priorizaría actualizar la información del comercio. Si se limita a cambiar la fecha de la compra, mantendría la comparación a petición del usuario y probaría retirar la notificación. El ahorro que llega a la cuenta es verificable incluso cuando el banco decide dejar de enviar mensajes.
