---
title: Bradesco · Quince reales, perdón, cincuenta
seo_title: Bradesco · Quince reales, perdón, cincuenta
description: Bradesco usa IA generativa en su plataforma BIA. Cómo probar si una petición de pago corregida por voz conserva el destinatario y el importe final.
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- En el banco brasileño Bradesco, BIA entiende peticiones por voz y texto.
- Bradesco creó su asistente en 2016 para atender consultas.
- En 2025 incorporó modelos generativos en su propia plataforma.
video: bradesco-video.mp4
video_poster: bradesco-video.jpg
video_title: Bradesco · Quince reales, perdón, cincuenta
video_summary: Bradesco usa IA generativa en su plataforma BIA. Cómo probar si una petición de pago corregida por voz conserva el destinatario y el importe final.
video_duration: PT54S
video_captions: bradesco-video-visual-text.vtt
video_transcript: bradesco-video-transcript.html
video_chapters:
- name: Una pausa antes de pagar
  start: 0
  end: 18
- name: De la consulta a la operación
  start: 18
  end: 36
- name: Una prueba sin mover dinero
  start: 36
  end: 54
---

# Bradesco · Quince reales, perdón, cincuenta

**Corte de investigación · 22 de diciembre de 2026**

Pides al asistente del banco que prepare un pago de quince reales. Antes de que termine la frase corriges el importe a cincuenta. El nombre del destinatario sigue siendo el mismo. ¿Qué debería mostrar la pantalla justo antes de pedirte la confirmación?

El diálogo es una prueba propuesta por 5Sigmas. El contexto procede de Bradesco. El banco brasileño explica que su asistente BIA interpreta solicitudes de texto y voz, y que entre sus funciones están las transferencias por Pix, las consultas de movimientos y el pago de recibos. [Formulario 20-F de 2025, canales digitales](https://www.sec.gov/Archives/edgar/data/1160330/000129281426001753/bbdform20f_2025.htm).

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/importe.html", anim_shell="on") }}

## El negocio detrás de la conversación

Bradesco ofrece cuentas, crédito, medios de pago y seguros. Una forma de entender su escala es separar lo que cobra por prestar dinero e invertirlo de lo que paga para financiarse. En 2025 declaró 267.113 millones de reales de ingresos por intereses y conceptos similares. Los gastos correspondientes ascendieron a 193.844 millones. [Estados consolidados, nota 27](https://www.sec.gov/Archives/edgar/data/1160330/000129281426001753/bbdform20f_2025.htm).

El margen de intereses pasó de unos 67.455 millones de reales en 2024 a 73.270 millones en 2025, un 8,6 % más. El banco también registró 31.074 millones de reales en ingresos por comisiones, un 9,7 % más. Los redondeos se aplican por separado a cada partida. [Comparación anual y nota 28](https://www.sec.gov/Archives/edgar/data/1160330/000129281426001753/bbdform20f_2025.htm).

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/banco.html", anim_shell="on") }}

El coste de repetir una orden entra por otra vía. Si el cliente abandona la pantalla y llama, el banco dedica dos canales a la misma operación. Si el error se detecta antes de confirmar, puede bastar una pregunta de segundos. Para comparar ambas experiencias hay que seguir la orden y el tiempo del cliente a través de los dos canales.

## De las preguntas a las órdenes

BIA nació en 2016 para dar apoyo a la atención al cliente. En 2025, según el banco, su arquitectura empezó a utilizar modelos generativos en una plataforma propia. El informe menciona la aplicación móvil, WhatsApp, el portal corporativo, la respuesta telefónica automatizada y herramientas internas. [Historia y arquitectura de BIA](https://www.sec.gov/Archives/edgar/data/1160330/000129281426001753/bbdform20f_2025.htm).

La [guía de Bradesco para clientes](https://banco.bradesco/bia/index.shtm) describe los servicios disponibles en la aplicación y en WhatsApp. Poder consultar un saldo y preparar una transferencia son dos tareas distintas para el asistente. En la primera devuelve un dato. En la segunda debe conservar al menos el importe y el destinatario mientras el usuario habla, duda o cambia de opinión.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/canal.html", anim_shell="on") }}

## Qué debería cambiar tras una corrección

Volvamos al ejemplo. Hacemos la primera petición con un destinatario ficticio y una cantidad pequeña. Luego cambiamos únicamente la cifra. La comprobación tiene dos partes. El importe anterior debe dejar de aparecer como selección vigente. El nombre que ya habíamos elegido tiene que conservarse. Una respuesta que diga que ha entendido la rectificación puede parecer impecable aunque la pantalla todavía muestre quince.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/cambio.html", anim_shell="on") }}

Probaría primero en una maqueta sin capacidad de enviar dinero. Repetiría las mismas frases por escrito y en voz alta. Para cada caso anotaría el último importe explícito, el destinatario esperado y lo que muestra la pantalla final. Cuando la frase se interrumpa antes de dar la nueva cantidad, mediría si el asistente pide una aclaración.

[Bradesco anuncia el envío del comprobante](https://banco.bradesco/facilita/) en la propia conversación de WhatsApp después de un Pix iniciado por texto o voz. Ahí aparece un punto de control adicional para el ensayo. Con operaciones simuladas compararía cuatro importes independientes. El que la persona quiso enviar, el que apareció en la última pantalla de confirmación, el del movimiento registrado y el del comprobante. Una coincidencia entre los dos últimos puede ocultar un error en los dos primeros.

Un segundo grupo introduciría la misma corrección mediante el teclado. Si el fallo se reproduce al escribir, investigaría cómo se conserva la orden entre turnos antes de financiar otra mejora de reconocimiento de voz. Si solo ocurre en el audio, una lectura detallada de las transcripciones permitiría distinguir un número mal oído de una pausa interpretada como final de la instrucción.

El [documento de experiencia de usuario de Pix del Banco Central do Brasil](https://bcb.gov.br/content/estabilidadefinanceira/pix/Regulamento_Pix/IV_RequisitosMinimosparaExperienciadoUsuario.pdf#page=16) recoge el importe y el identificador de la transacción entre los campos del comprobante. Para probar dos pagos por la misma cantidad usaría ese identificador como referencia. Si el comprobante tarda en aparecer, una segunda consulta puede mostrar la primera operación y dar una falsa impresión de duplicidad. Los dos identificadores permiten resolver esa duda sin interpretar otra vez el audio.

## La respuesta que merece otra pregunta

Tomemos cien órdenes completas y otras diez en las que falta el nuevo importe. Un asistente que pide confirmación adicional exactamente en esos diez casos produce diálogos más largos que otro que da todo por entendido. Para saber cuál ayuda más dividiría las preguntas entre necesarias e innecesarias y contaría las discrepancias que llegan a la pantalla final.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/duda.html", anim_shell="on") }}

La próxima vez que un banco anuncie que ha acortado el diálogo de pago conviene preguntar qué turno ha eliminado. ¿Era la repetición de un dato inequívoco o la oportunidad de corregir una cifra?

## El dato que sobrevive a una rectificación

Las recargas de [ICICI Bank](https://www.icici.bank.in/personal-banking/payments/bill-payments-and-recharges/online-recharge/faqs) muestran el coste de acertar la cantidad y fallar el número. En BIA probaría la corrección inversa. El usuario cambia el importe y mantiene al destinatario. Una segunda versión añade una pausa larga antes de decir «perdón». Una tercera corrige dos veces. El criterio de referencia sería la última orden completa que confirma la persona.

## Lo que vale resolver la duda por voz

El banco puede devolver una operación ambigua al formulario habitual o pedir que se repita solo el importe. Compararía la proporción que acaba necesitando ayuda humana en ambas rutas. Incluiría la atención posterior cuando alguien pregunta si se hicieron dos operaciones.

{{ include_html("snippets/analisis-de-empresas/latam/bradesco/contraste-economico.html", anim_shell="on") }}

Con 640 consultas quedan 4.200 reales. Ciento cuarenta comprobaciones posteriores al mismo coste agotan esa ventaja. Antes de celebrar una conversación más corta contaría cuántos clientes abren el historial varias veces después de terminar.

## Lo que escucha un segundo revisor

Pagos prepararía ejemplos autorizados y dos revisores anotarían la intención final por separado. Una discrepancia entre ellos exigiría pedir confirmación al usuario en la prueba. Forzar una respuesta única cuando ni las personas coinciden premia a un sistema que adivina.

## La siguiente versión de BIA

Repetiría los mismos ejemplos al cambiar el reconocimiento de voz o el sistema que interpreta el texto. Guardar la transcripción intermedia permite distinguir una cantidad mal oída de otra bien transcrita que se aplicó al campo anterior.
