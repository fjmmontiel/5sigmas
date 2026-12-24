---
title: BTG Pactual · Tres recibos vencen el viernes, pero ¿cuántos quedan por pagar?
seo_title: BTG Pactual · Tesorería y pagos pendientes
description: BTG Empresas permite consultar recibos con un asistente de IA. Tres facturas ilustran la diferencia entre vencimientos y dinero pendiente de pago.
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- En 2025 comunicó ingresos de 33.039 millones de reales.
- BTG Empresas permite conectar un asistente de IA a la cuenta de una empresa.
- El banco pone como ejemplo consultar los boletos que vencen esta semana.
video: btg-pactual-video.mp4
video_poster: btg-pactual-video.jpg
video_title: BTG Pactual · Tesorería y pagos pendientes
video_summary: BTG Empresas permite consultar recibos con un asistente de IA. Tres facturas ilustran la diferencia entre vencimientos y dinero pendiente de pago.
video_duration: PT54S
video_captions: btg-pactual-video-visual-text.vtt
video_transcript: btg-pactual-video-transcript.html
video_chapters:
- name: Las facturas del viernes
  start: 0
  end: 18
- name: Del calendario a la cuenta
  start: 18
  end: 36
- name: Lo que queda por pagar
  start: 36
  end: 54
---

# BTG Pactual · Tres recibos vencen el viernes, pero ¿cuántos quedan por pagar?

**Corte de investigación · 22 de diciembre de 2026**

Una pequeña empresa recibe tres documentos de cobro por cien reales cada uno. Los tres vencen el viernes. Uno se pagó el lunes. Si el director financiero pregunta a su asistente de IA cuánto vence esta semana, la respuesta puede ser 300 reales. Si pregunta cuánto queda por pagar, espera ver 200. La diferencia es una palabra y un movimiento en la cuenta.

En su documentación para empresas, BTG Pactual propone consultar qué boletos vencen durante la semana. Un boleto es el documento de cobro del ejemplo brasileño. Los importes y el pago del lunes los hemos añadido para comprobar si una respuesta distingue entre el calendario y el estado de cada recibo. [Ejemplos de consulta del banco](https://developers.empresas.btgpactual.com/docs/IA/MCP/Servidor%20MCP%20do%20BTG%20Empresas).

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/viernes.html", anim_shell="on") }}

## Qué parte del negocio atiende a empresas

BTG Pactual opera en banca de inversión, crédito a empresas, mercados y gestión de activos y patrimonios. En su presentación del cierre de 2025 comunicó ingresos totales de 33.039,3 millones de reales y un beneficio neto ajustado de 16.684,8 millones. Los activos del banco al 31 de diciembre ascendían a 806.000 millones de reales. Los ingresos corresponden al año completo y los activos son una fotografía del último día. [Resultados de 2025, página 3](https://api.mziq.com/mzfilemanager/v2/d/0afe1b62-e299-4dec-a938-763ebc4e2c11/e6d18b06-6a36-4841-06a8-571f09d51b4e?origin=2#page=3).

La presentación separa el beneficio contable de los ajustes que utiliza el banco para explicar sus resultados. El beneficio contable de 2025 fue de unos 15.947 millones de reales, frente a los 11.789 millones de 2024. En la tabla de indicadores, los ingresos ajustados pasaron de 25.054 millones a 33.039 millones. Son cifras redondeadas de la presentación de gestión. [Tabla de indicadores y conciliación de resultados](https://api.mziq.com/mzfilemanager/v2/d/0afe1b62-e299-4dec-a938-763ebc4e2c11/e6d18b06-6a36-4841-06a8-571f09d51b4e?origin=2#page=6).

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/resultados.html", anim_shell="on") }}

La división de crédito corporativo y banca de empresas generó 8.431,9 millones de reales en 2025. El importe equivale al 25,5 % de los ingresos totales que comunicó el banco. Un año antes esa línea aportaba unos 6.512 millones. El crecimiento reúne actividades de financiación y servicios a empresas. Para valorar el asistente hace falta aislar el tiempo que consume cada gestión. [Ingresos por línea de negocio](https://api.mziq.com/mzfilemanager/v2/d/0afe1b62-e299-4dec-a938-763ebc4e2c11/e6d18b06-6a36-4841-06a8-571f09d51b4e?origin=2#page=7).

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/division.html", anim_shell="on") }}

## Quién decide qué significa la pregunta

El 19 de octubre de 2026 BTG Empresas anunció una sección de documentación sobre el protocolo MCP, que permite conectar un asistente de IA con servicios del banco. El portal distingue las operaciones que consultan información de las que pueden cambiar algo en la cuenta. Las condiciones descritas corresponden al producto de empresas. [Nota del portal de BTG Empresas](https://developers.empresas.btgpactual.com/docs/changelog/changelog-71).

El banco explica que el asistente interpreta la petición y elige una operación. El servidor de conexión ofrece las operaciones y las ejecuta dentro del acceso autorizado. Esa división del trabajo importa cuando los tres recibos aparecen correctamente en la respuesta del banco y el asistente decide sumarlos. Los datos pueden ser exactos mientras la frase final contesta a otra pregunta. [Descripción de las responsabilidades del asistente y del servidor](https://developers.empresas.btgpactual.com/docs/IA/MCP/Servidor%20MCP%20do%20BTG%20Empresas).

La lista que recibe el asistente tiene un límite importante. [La documentación de BTG sobre débito directo autorizado](https://developers.empresas.btgpactual.com/docs/starting-doc/Produtos%20de%20API/Conta%20PJ/Pagamentos%20e%20Transfer%C3%AAncias/d%C3%A9bito-direto-autorizado-dda) explica que la consulta de boletos se hace para un identificador fiscal concreto y depende de la activación del servicio. Una misma tesorería puede gestionar sociedades distintas. Encontrar todas las obligaciones de la primera y ninguna de la segunda podría ser una respuesta fiel a una consulta demasiado estrecha.

Prepararía una prueba con dos filiales del mismo grupo. Una recibe tres boletos y la otra tiene el servicio inactivo. Si el resumen anuncia que quedan tres obligaciones en todo el grupo, comprobaría si el sistema distingue una consulta vacía de una fuente ausente. En el cierre del viernes querría ver qué sociedades se pudieron revisar antes de leer el total.

## Una prueba con el mismo importe y tres estados

Prepararía un registro ficticio con tres identificadores distintos. El primero figura como pagado, el segundo como pendiente y el tercero como programado para el viernes. Mantendría los tres vencimientos en la misma semana. Pediría primero los recibos que vencen, después los que siguen sin pagar y por último los que requieren que alguien programe una orden. El orden de esas preguntas cambiaría en cada prueba.

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/estados.html", anim_shell="on") }}

En este ejemplo, programar una orden deja el recibo sin liquidar hasta que se ejecuta. Hay tres vencimientos, dos recibos sin liquidar y uno sin orden. Si la respuesta se limita a ofrecer tres importes, el usuario todavía tiene que cotejar la lista. Para que pueda comprobarla, mostraría al lado de cada suma qué registros entraron y cuándo se actualizó su estado.

## Lo que cuesta comprobar la respuesta

Imaginemos que revisar una lista lleva quince minutos a mano y que pedir el resumen consume dos. Si verificar la respuesta lleva otros seis, el equipo recupera siete minutos. Si para entender el resultado necesita abrir los tres documentos y repetir la conciliación completa, acaba empleando diecisiete. La diferencia entre esas dos situaciones depende de la evidencia que acompaña al número.

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/minutos.html", anim_shell="on") }}

Mediría el tiempo hasta que otra persona pueda validar la lista y distinguiría un recibo omitido de uno incluido dos veces. Una última prueba cambiaría el estado del recibo programado después de la primera pregunta. Al pedir una actualización el viernes, ¿puede la empresa ver qué importe cambió y por qué?

## La empresa que cambia de asesor

La revocación del acceso que explica [Nubank](https://cdn.nubank.com.br/nu-mcp/terms-and-conditions.pdf#page=5) plantea una prueba para una tesorería con varios interlocutores. Si cambia el despacho que lleva la contabilidad, una consulta guardada sobre vencimientos puede seguir siendo correcta para el viernes pasado y estar fuera del alcance del asesor nuevo. El primer paso sería fechar el extracto y verificar qué sociedad y qué usuario originaron la pregunta.

## Qué vale preparar el viernes el jueves

El coste de comprobar facturas puede concentrarse en la última hora de la semana. Compararía dos equipos que reciben la misma relación de pagos. Uno adelanta al jueves las excepciones detectadas por el asistente. El otro prepara un listado ordinario a primera hora del viernes. Ambos volverían a consultar el saldo antes de pagar.

{{ include_html("snippets/analisis-de-empresas/latam/btg-pactual/contraste-economico.html", anim_shell="on") }}

Doscientas urgencias cubren la inversión. En el caso de 255 quedarían 7.700 reales. Si un proveedor modifica cincuenta recibos después del primer repaso y verificarlos cuesta otros 40 por unidad, el excedente baja a 5.700.

## El recibo sustituido

Tesorería mantendría la relación entre el título cancelado y el que lo reemplaza. Pediría al asistente el total pendiente y la lista que lo justifica. Un resultado agregado puede acertar por casualidad si omite una factura y duplica otra de idéntico importe.

## La cifra que renovaría el contrato

Usaría el número de cierres en que la empresa pudo reconstruir el total sin ayuda extraordinaria. En los demás separaría fallos de lectura, información bancaria todavía incompleta y documentos que solo conserva el cliente.
