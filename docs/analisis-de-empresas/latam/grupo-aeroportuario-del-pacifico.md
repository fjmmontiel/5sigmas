---
title: Grupo Aeroportuario del Pacífico · La fila de Tijuana
seo_title: Grupo Aeroportuario del Pacífico · La fila de Tijuana
description: GAP utiliza sensores 3D en Tijuana. Cómo medir si una previsión de espera permite abrir otro puesto a tiempo y qué funciones de IA están documentadas.
lang: es
date: '2026-12-23'
date_modified: '2026-12-24'
hide:
- navigation
video_date: '2026-12-23'
video_takeaways:
- Grupo Aeroportuario del Pacífico usa sensores de Xovis en Tijuana.
- Dos filas igual de largas pueden avanzar a velocidades distintas.
- ¿Cuánto tarda en entrar en servicio el siguiente puesto?
video: grupo-aeroportuario-del-pacifico-video.mp4
video_poster: grupo-aeroportuario-del-pacifico-video.jpg
video_title: Grupo Aeroportuario del Pacífico · La fila de Tijuana
video_summary: GAP utiliza sensores 3D en Tijuana. Cómo medir si una previsión de espera permite abrir otro puesto a tiempo y qué funciones de IA están documentadas.
video_duration: PT54S
video_captions: grupo-aeroportuario-del-pacifico-video-visual-text.vtt
video_transcript: grupo-aeroportuario-del-pacifico-video-transcript.html
video_chapters:
- name: La fila de Tijuana
  start: 0
  end: 18
- name: Treinta personas delante
  start: 18
  end: 36
- name: Abrir otro puesto
  start: 36
  end: 54
---

# Grupo Aeroportuario del Pacífico · La fila de Tijuana

Hay treinta personas delante. Un pasajero que mira la fila quiere saber si tendrá tiempo para llegar a la puerta de embarque. El responsable de la terminal quiere saber si debe abrir otro puesto. La primera pregunta depende de la velocidad de atención. La segunda exige saber también cuánta gente está a punto de llegar.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/ritmo.html", anim_shell="on") }}

[Grupo Aeroportuario del Pacífico, GAP](https://www.linkedin.com/posts/aeropuertosgap_tij-activity-7370861495200649216-7VwY), ha explicado que utiliza el sistema de gestión de flujo de Xovis en el aeropuerto de Tijuana y en el área de procesamiento transfronterizo NEP. Los sensores tridimensionales permiten seguir el movimiento de los pasajeros y estimar tiempos de paso. En Tijuana, una pasarela peatonal conecta el aeropuerto mexicano con una terminal en San Diego.

Mi hipótesis es que la mejor inversión para una terminal puede ser reducir el tiempo que transcurre entre el aviso y la apertura efectiva. Una previsión excelente apenas ayuda si nadie puede abandonar su puesto. Una previsión más modesta puede funcionar cuando el equipo de refuerzo ya sabe quién autoriza el traslado y qué fila debe atender primero.

## Los viajeros que cruzan el puente

[GAP describe Cross Border Xpress](https://www.aeropuertosgap.com.mx/es/tijuana-3/cross-border-xpress.html) como un puente peatonal de 120 metros reservado a pasajeros del aeropuerto de Tijuana. La pasarela introduce una característica importante para el análisis. Dos vuelos de la misma capacidad pueden alimentar el área transfronteriza de manera muy distinta. El destino del avión dice poco sobre qué fracción de viajeros utilizará el puente.

En [noviembre de 2026](https://www.sec.gov/Archives/edgar/data/1347557/000117184326007914/f6k_120426.htm), Tijuana registró 932.000 pasajeros de terminal frente a 1.069.300 un año antes. Los usuarios de CBX pasaron de 353.100 a 330.600. La actividad total bajó un 12,8 % y el uso de la pasarela un 6,4 %. El segundo recuento equivale al 35,5 % del primero en 2026 frente al 33,0 % de 2025. El informe incluye a los viajeros de CBX en el tráfico de Tijuana. Sumarlos otra vez exageraría la demanda.

Para decidir un turno pediría los cruces por sentido en intervalos de cinco minutos. La proporción mensual puede aumentar mientras disminuye la presión sobre el puesto más congestionado. Basta con que parte de las llegadas se reparta entre vuelos que antes aterrizaban juntos.

## Qué sabe el sensor

[Xovis ofrece funciones de IA](https://www.xovis.com/solutions/airport) dentro de su tecnología aeroportuaria. GAP confirma la instalación del sistema de flujo. Para saber qué parte del cálculo concreto de Tijuana utiliza IA haría falta conocer las funciones activadas y cómo transforma el operador los recuentos en previsiones. Dividir treinta personas entre tres atenciones por minuto ya proporciona una primera estimación de diez minutos.

Una prueba útil consistiría en guardar esa división sencilla y la previsión del sistema en el instante en que entra cada grupo. Al salir, se comparan las dos con la espera observada. Daría más peso a los errores que hacen creer al viajero que tiene tiempo de sobra. El promedio puede ocultar un mal resultado justo cuando coinciden las salidas de varios vuelos.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/error.html", anim_shell="on") }}

## Cómo reconocer un recuento equivocado

En la zona donde dos flujos se unen, una persona puede detenerse a esperar al resto de su familia. Otra puede salir y volver a entrar por la misma puerta. Verificaría por separado cuántas personas atraviesan la línea y cuántas permanecen en la zona. Un contador puede registrar correctamente cada paso y sobreestimar cuántos pasajeros distintos esperan atención.

Durante algunos intervalos haría un recuento manual independiente al inicio y al cierre. Restaría del primer recuento las salidas y le añadiría las entradas. Si el resultado empieza a separarse del segundo recuento justo después de mover las cintas que delimitan la fila, revisaría los límites del área antes de atribuir el cambio a una nueva pauta de demanda.

[Xovis describe procesamiento dentro del sensor](https://www.xovis.com/3d-sensors-and-data-privacy). Para evaluar la instalación preguntaría también qué datos recibe la plataforma exterior, cuánto se conservan y qué otros sistemas pueden consultarlos. Para comprobar la fila bastan recuentos por zona e intervalos. No hace falta asociar el recorrido de una persona con su tarjeta de embarque. La descripción comercial del sensor no acredita por sí sola el tratamiento de datos del resto del aeropuerto.

## El puesto que tarda diez minutos en abrir

Supongamos que entran cinco personas por minuto y pasan tres. Si se empieza con treinta, a los diez minutos ya hay cincuenta. Un segundo puesto que atienda a otras tres personas por minuto eleva la capacidad a seis. Con cinco entradas por minuto, la fila se reduce a razón de una persona por minuto. Harán falta veinte minutos más para volver a treinta.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/fila.html", anim_shell="on") }}

El mismo aviso puede tener resultados distintos según dónde esté el personal. Si hay un equipo disponible a dos minutos, la fila alcanza 34 personas. Si hay que trasladarlo desde otra zona, conviene medir qué espera se genera en el puesto que deja atrás. Contaría los minutos acumulados por los pasajeros de ambos espacios.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/traslado.html", anim_shell="on") }}

## El coste de ocho minutos de retraso

Podemos medir la congestión por encima de las treinta personas iniciales. Con el refuerzo a los diez minutos, la fila adicional pasa de cero a veinte. En promedio hay diez personas más durante diez minutos, lo que suma cien minutos de espera acumulada. Al abrir el segundo puesto, la cola adicional tarda veinte minutos en desaparecer. Esa segunda parte suma otros doscientos minutos.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/contraste-economico.html", anim_shell="on") }}

Si el equipo llega al cabo de dos minutos, los mismos cálculos dan cuatro minutos adicionales durante la subida y ocho durante la recuperación. Adelantar la apertura ocho minutos evita 288 minutos de ocupación acumulada por encima de la referencia. La cuenta supone ritmos constantes y capacidad disponible hasta que la fila vuelve a treinta. Ninguna persona concreta gana 288 minutos.

## Quién asume la espera en la otra zona

Si al retirar al empleado se acumulan doce personas adicionales durante veinte minutos de media en otra área, se pierden 240 minutos y quedan 48 de mejora neta. Con un coste incremental de 240 pesos, cada minuto neto evitado cuesta cinco pesos. Si el empleado ya estaba libre, el mismo desembolso dividido entre 288 baja a unos 83 centavos. Las cifras son ilustrativas. La ubicación de la reserva de personal cambia la decisión económica.

## Dos aeropuertos y dos decisiones

Según el [informe de GAP presentado ante la SEC](https://www.sec.gov/Archives/edgar/data/1347557/000119312526161714/pac-20251231.htm), Tijuana y Guadalajara concentraron el 54,6 % de los 57,4 millones de pasajeros de terminal de sus aeropuertos mexicanos en 2025. En una [entrevista sobre los preparativos de Guadalajara para el Mundial](https://www.segurilatam.com/entrevistas/martin-pablo-zazueta-chavez-gap-plan-de-seguridad-y-facilitacion-mundial-de-futbol-2026_20251128.html), un directivo describió planes de ampliar la videovigilancia con análisis de comportamiento. Es otro proyecto, con un fin de seguridad y un alcance previsto que la entrevista por sí sola no acredita como ejecutado.

{{ include_html("snippets/analisis-de-empresas/latam/grupo-aeroportuario-del-pacifico/red.html", anim_shell="on") }}

Para valorar Tijuana pediría el coste por minuto de espera evitado durante las horas punta, con el personal adicional incluido. Publicaría también el tiempo que supera solo uno de cada veinte pasajeros. Es ahí donde una fila de treinta personas puede terminar costando un vuelo.

## Qué decisión debería dejar registrada el supervisor

Conservaría la predicción original, la hora de la llamada, la apertura efectiva y el momento en que se recupera la fila. Si la previsión falla, ajustaría el modelo de llegadas. Si acierta y el puesto abre tarde, cambiaría la distribución de los equipos. Si abre a tiempo y la espera reaparece en el siguiente control, pondría a prueba una reasignación conjunta. Esas tres causas pueden producir la misma fotografía de una terminal llena y reclamar tres inversiones distintas.
