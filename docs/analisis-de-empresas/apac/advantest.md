---
title: Advantest · ¿Falla el chip o el equipo de prueba?
seo_title: Advantest · ¿Falla el chip o el equipo de prueba?
description: Advantest vende equipos para probar chips y usa IA para detectar repeticiones anómalas. ¿Cuánto tiempo puede ahorrar una alerta?
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- ¿Ha cambiado el chip o el equipo que lo mide?
- Su sistema ACS usa IA para detectar anomalías en tiempo real.
- Puede avisar cuando se disparan las repeticiones de una prueba.
video: advantest-video.mp4
video_poster: advantest-video.jpg
video_title: Advantest · ¿Falla el chip o el equipo de prueba?
video_summary: Advantest vende equipos para probar chips y usa IA para detectar repeticiones anómalas. ¿Cuánto tiempo puede ahorrar una alerta?
video_duration: PT54S
video_captions: advantest-video-visual-text.vtt
video_transcript: advantest-video-transcript.html
video_chapters:
- name: La segunda prueba
  start: 0
  end: 18
- name: Un aviso en plena producción
  start: 18
  end: 36
- name: Dónde buscar
  start: 36
  end: 54
---

# Advantest · ¿Falla el chip o el equipo de prueba?

**Corte de investigación · 22 de diciembre de 2026**

De cien chips que salen de una estación de prueba, diez tienen que volver. En el lote anterior habían vuelto dos. El responsable de la línea puede abrir una investigación sobre la fabricación de los chips o mandar a alguien a comprobar el puesto. ¿Por dónde empezarías?

Es un ejemplo hipotético de un problema que conoce bien la japonesa Advantest. Cada repetición consume tiempo de máquina. Y si el instrumento está midiendo mal, seguir alimentándolo con piezas nuevas puede convertir un pequeño fallo del equipo en una montaña de trabajo pendiente.

{{ include_html("snippets/analisis-de-empresas/apac/advantest/lote.html", anim_shell="on") }}

## El negocio de poner a prueba los chips

En el ejercicio que terminó el 31 de marzo de 2026, Advantest facturó 1.128.610 millones de yenes, un 44,7 % más que un año antes. Su beneficio operativo pasó de 228.161 a 499.120 millones. La empresa denomina FY2025 a ese ejercicio. [Resultados consolidados, página 1](https://www.advantest.com/document/en/investors/ir-library/result/E_FR_FY2025_FN.pdf#page=1).

{{ include_html("snippets/analisis-de-empresas/apac/advantest/cuentas.html", anim_shell="on") }}

Los sistemas de prueba aportaron 1.019.400 millones de yenes, algo más de nueve de cada diez yenes de ventas. La compañía atribuye parte del crecimiento a la complejidad de los chips de alto rendimiento que se usan en IA. También vendió más equipos para memorias. Mientras tanto, la demanda de equipos para semiconductores maduros de automoción e industria seguía débil. [Resultados por segmento, página 6](https://www.advantest.com/document/en/investors/ir-library/result/E_FR_FY2025_FN.pdf#page=6).

{{ include_html("snippets/analisis-de-empresas/apac/advantest/segmento.html", anim_shell="on") }}

## El comprador que puede aplazar la siguiente máquina

Un chip de mayor complejidad puede ocupar durante más tiempo la estación de prueba. A igualdad de unidades vendidas por el fabricante, Advantest puede recibir más pedidos de equipos. Su software ofrece a ese mismo cliente recuperar minutos de los que ya tiene instalados. La tensión entre ambos negocios es interesante cuando el comprador decide si abre otra línea.

Supongamos que diez estaciones trabajan al 95 % de su capacidad y el siguiente pedido requiere el equivalente a otra media estación. Basta con ocupar todos los huecos para servirlo sobre el papel. Si las diez esperan el mismo adaptador o solo dos admiten ese encapsulado, la capacidad libre de las demás carece de valor para ese pedido. Pediría la utilización por configuración antes de valorar una compra aplazada.

## Lo que se aprende en la primera oblea

[Adaptive Probe Cleaning](https://www.advantest.com/en/customer-services/solution/apc/) permite concretar una decisión distinta de la alerta inicial. Las agujas que establecen contacto con la oblea se limpian tradicionalmente al alcanzar un número de contactos. La propuesta de Advantest cambia el intervalo a partir de las señales de prueba. Cada limpieza ocupa tiempo y también desgasta la tarjeta de sondas.

En el [anuncio de 2022](https://www.advantest.com/cn/news/2022/20220426.html), Advantest identificó dos instalaciones de STMicroelectronics. Describió un arranque con intervalo fijo en la primera oblea para aprender el patrón de fallos y una pauta adaptable para el resto del lote. Un lote corto deja pocas obleas sobre las que aprovechar ese aprendizaje. Examinaría el resultado según el tamaño de lote antes de trasladarlo a una línea de prototipos.

## Qué puede ver el operario mientras avanza el lote

La IA también trabaja al otro lado de la sonda. Según [la ficha de ACS de Advantest](https://www.advantest.com/en/products/software-solutions/acs/ad/), su plataforma recoge las mediciones de la estación, incorpora información del contexto y las envía a modelos que se ejecutan cerca del equipo. Entre las señales que busca están las repeticiones anómalas. El operario puede recibir una alerta con una explicación y una acción sugerida.

Volvamos a los ocho ensayos adicionales. Si todos proceden del mismo puesto, probaría allí una pieza de referencia y contrastaría la lectura con otra estación. Si se reparten entre equipos distintos y siguen a un único lote, rastrearía qué comparten esas piezas. En ambos casos conviene guardar el resultado de la primera prueba aunque la segunda termine bien.

{{ include_html("snippets/analisis-de-empresas/apac/advantest/origen.html", anim_shell="on") }}

## El coste de esperar a la siguiente medición

[ACS RTDI](https://www.advantest.com/en/products/software-solutions/acs/rtdi/) permite utilizar información durante la misma inserción en cuestión de milisegundos, según el proveedor. En una estación que ya ha retirado la pieza, una recomendación igualmente acertada obliga a localizarla y volver a colocarla. Guardaría tanto el instante en que se produjo la lectura como el último momento en que todavía podía modificarse la secuencia.

{{ include_html("snippets/analisis-de-empresas/apac/advantest/contraste-economico.html", anim_shell="on") }}

En este ejemplo, quitar tres limpiezas libera seis minutos. Doce repeticiones adicionales agotan ese margen. Si la máquina prueba varios componentes a la vez, revisaría los registros de ocupación real. Repetir una sola posición puede retener todas las demás hasta el final del ciclo.

## La oblea que reservaría para el contraste

Reservaría una oblea intermedia para repetir la regla fija. Si los errores se concentran al final de la serie en ambos métodos, comprobaría la evolución física de la tarjeta y la mezcla de piezas. Si aparecen solo con el intervalo variable, ingeniería de prueba decidiría si vuelve a la pauta anterior. Calidad revisaría a ciegas una muestra de componentes aceptados en ambos grupos.

## El precio de interrumpir una línea

Supongamos que repetir cada prueba ocupa 30 segundos. Las ocho repeticiones extra suman cuatro minutos de máquina si se hacen en serie. Una parada de seis minutos para comprobar una falsa alarma costaría más tiempo que ese exceso en un solo lote. Si el mismo problema persistiera durante cinco lotes, la cuenta ascendería a veinte minutos.

{{ include_html("snippets/analisis-de-empresas/apac/advantest/tiempo.html", anim_shell="on") }}

Para evaluar ACS pediría el registro de avisos y de intervenciones, con la hora de cada uno. Compararía minutos de máquina por cada mil piezas buenas con la misma mezcla de productos, y comprobaría cuántos defectos escaparon al control. La [descripción de ACS](https://www.advantest.com/en/products/software-solutions/acs/ad/) explica qué puede detectar el sistema. Queda por medir si el equipo de planta llega a tiempo para ahorrar pruebas sin dejar pasar chips defectuosos.

## El contrato que renovaría

Distinguiría un turno que evita horas extraordinarias de otro que simplemente termina antes y espera el siguiente lote. Al primero le asignaría el coste laboral evitado. Al segundo solo le reconocería una ganancia si la tarjeta dura más o se acepta un pedido adicional. Para Advantest, demostrar esa diferencia ayuda a defender una cuota recurrente incluso cuando se aplaza la siguiente máquina.

También comprobaría quién asume la pérdida si un cliente devuelve un lote aceptado. Imaginemos que las horas libres permiten fabricar por 12.000 euros de contribución extra al año. La cuota y la integración anualizada consumen 7.000. Una sola devolución adicional de 25.000 cada cinco años agotaría los otros 5.000 en promedio. El cálculo ilustra el tamaño del riesgo y deja fuera la variación entre años. Un fabricante que solo pueda absorber pérdidas pequeñas podría rechazar el contrato aunque el promedio mejore.

La evidencia que más cambiaría mi valoración sería una renovación en la que el fabricante extienda la cobertura a otra familia de chips con tarjetas distintas. Publicar el coste de adaptar el modelo y los resultados de aceptación a la salida permitiría distinguir una venta de software repetible de un encargo de ingeniería por cada referencia.
