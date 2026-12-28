---
title: "Banco Sabadell y la IA que ayuda a decidir qué transferencia revisar"
description: "Cómo se usa el modelo para seleccionar transferencias y cómo leer los dos recuentos públicos."
lang: es
seo_title: "Banco Sabadell y la IA que ayuda a decidir qué transferencia revisar"
date: 2026-12-03
date_modified: '2026-12-27'
video_date: 2026-12-21
video: 17_sabadell-video.mp4
video_poster: 17_sabadell-video.jpg
video_title: "Banco Sabadell y la IA que ayuda a decidir qué transferencia revisar"
video_summary: "Cómo se usa el modelo para seleccionar transferencias y cómo leer los dos recuentos públicos."
video_duration: PT132.4S
video_captions: 17_sabadell-video-visual-text.vtt
video_transcript: 17_sabadell-video-transcript.html
video_chapters:
- name: "Dos recuentos de transferencias"
  start: 0
  end: 11.033333
- name: "La trampa del redondeo"
  start: 11.033333
  end: 22.066667
- name: "Diez minutos para revisar"
  start: 22.066667
  end: 33.1
- name: "Separar reglas y modelo"
  start: 33.1
  end: 44.133333
- name: "Las señales adicionales"
  start: 44.133333
  end: 55.166667
- name: "Un turno con cien revisiones"
  start: 55.166667
  end: 66.2
- name: "El precio de abrir el filtro"
  start: 66.2
  end: 77.233333
- name: "La venta de TSB"
  start: 77.233333
  end: 88.266667
- name: "El coste de una migración"
  start: 88.266667
  end: 99.3
- name: "Cuatro meses de contribución"
  start: 99.3
  end: 110.333333
- name: "El margen de intereses"
  start: 110.333333
  end: 121.366667
- name: "Seguir cada transferencia"
  start: 121.366667
  end: 132.4
video_takeaways:
  - "La puntuación de riesgo orienta qué pagos revisar."
  - "Las 160 transferencias revisadas y las 365 detecciones tienen bases distintas."
  - "Para medir el valor del modelo hay que saber qué detectaban ya las reglas."
---

# Banco Sabadell y la IA que ayuda a decidir qué transferencia revisar

{{ include_html("snippets/analisis-de-empresas/sabadell/laboratorio.html", anim_shell="on") }}

Corte documental · 21 de diciembre de 2026.

A una analista le queda tiempo para revisar una transferencia antes de que termine el turno. Una regla del banco marca la primera de la cola. Un modelo propone adelantar otra. Si la analista cambia el orden y descubre una estafa, el hallazgo se puede contar. Lo difícil es averiguar qué pasó con la operación que dejó esperando.

Esa escena es hipotética. El dilema económico se puede plantear con dos datos que Sabadell sí publicó. Su equipo revisó 160 transferencias y el banco atribuyó al modelo 55 detecciones en el mismo trimestre. ¿Eran las mismas operaciones? La respuesta cambia tanto la evaluación de la IA como la manera de organizar el trabajo.

**Interpretación propia.** Cuando un modelo señala una transferencia internacional, hace visible una sospecha para el equipo de fraude. El caso publicado por Banco Sabadell permite seguir esa decisión y comprobar cuántos casos se atribuyó el banco al modelo. Falta saber cuántos habría encontrado con sus reglas habituales y qué coste tuvo revisar las alertas. Esa diferencia determina el valor añadido del sistema. [Banco Sabadell Hub Empresa, caso de fraude, pp. 12–13](https://hubempresa.bancsabadell.com/app/uploads/2024/06/HubEmpresa_IA_Empresa_Regulacion_y_Etica_Julio2024.pdf#page=12)

## De financiar empresas a observar el pago a distancia

**Hecho documentado.** Banco de Sabadell, S.A. nació en 1881 para financiar la industria local. Su memoria histórica fecha en 1968 la informatización contable y administrativa y en 1986 la incorporación del teléfono y del ordenador como canales de banca a distancia. En 2023 creó Sabadell Digital como filial tecnológica. El informe de 2024 registra más de 184.000 altas por el proceso digital, un 54 % de la captación total de la entidad según ese documento. La banca de empresas combina financiación, pagos y tesorería, y la entidad mantiene actividad en México. Un alta digital mide cómo entra un cliente. Una revisión de fraude mide qué hace el banco con una operación una vez que circula por esos canales. [Sabadell, memoria histórica, p. 3 del PDF](https://www.grupbancsabadell.com/es/RSC2007/doc/Perfil_del_Grupo.pdf#page=3) · [Sabadell, informe 2024, «SabadellDigital», p. 52 del PDF](https://www.grupbancsabadell.com/memoria2024/es/pdf/informe-anual.pdf#page=52) · [Sabadell, servicios financieros y México](https://www.grupbancsabadell.com/corp/es/sobre-el-grupo/servicios-financieros.html)

<figure>
  <img src="/assets/images/sabadell/bank.jpg" width="1440" height="1080" loading="lazy" decoding="async" alt="Fachada acristalada del edificio de Banc Sabadell en la plaza de Catalunya de Sabadell">
  <figcaption><strong>Sabadell, 2016.</strong> El nombre sigue en la fachada. En una orden enviada a distancia, la pregunta que antes podía plantearse en la oficina viaja con el pago hasta el equipo que lo revisa.<br><small><a href="https://commons.wikimedia.org/wiki/File:Banc_Sabadell_HQs.jpg">Kippelboy</a> · 2016-10-23 · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0</a> · Tamaño reducido</small></figcaption>
</figure>

## Una puntuación se convierte en una revisión

**Declaración de la empresa.** En julio de 2024 el banco presentó un modelo para detectar transferencias internacionales fraudulentas de clientes particulares. En la referencia de 2019–2020 se identificó como fraudulento el 0,2 % de las transferencias internacionales. El modelo asigna una puntuación de riesgo y proporciona al departamento de fraude información para interpretar el caso concreto. La presentación habla de explicar por qué una transferencia particular se considera sospechosa y de sustituir reglas sencillas de forma progresiva. No detalla qué transacciones pasaban por ambos mecanismos, cuándo debía intervenir un analista ni quién autorizaba un bloqueo. [Banco Sabadell Hub Empresa, caso y conclusiones, pp. 12–13](https://hubempresa.bancsabadell.com/app/uploads/2024/06/HubEmpresa_IA_Empresa_Regulacion_y_Etica_Julio2024.pdf#page=12)

**Declaración de la empresa.** En el cuarto trimestre de 2022 el 34 % de 160 transferencias enviadas y revisadas por el equipo de fraude resultó fraudulento, según la presentación. En el mismo trimestre, el banco comunicó 365 transferencias fraudulentas detectadas, 55 atribuidas al modelo, y €124.000 de sustracción evitada en esa línea de resultados. La cifra monetaria carece de un desglose para las 55 y el informe no identifica cuáles habrían sido detectadas también por las reglas. Un caso separado en abril de 2023 se acompaña de €73.000 de sustracción evitada. La base histórica del 0,2 % corresponde a todas las transferencias de otro periodo. El 34 % corresponde a una selección revisada. Comparar ambos porcentajes como mejora de precisión ocultaría cómo se eligieron las operaciones. [Banco Sabadell Hub Empresa, p. 12](https://hubempresa.bancsabadell.com/app/uploads/2024/06/HubEmpresa_IA_Empresa_Regulacion_y_Etica_Julio2024.pdf#page=12)

{{ include_html("snippets/analisis-de-empresas/sabadell/dos-recuentos-fraude.html", anim_shell="on") }}

**Declaración de la empresa.** El estado de sostenibilidad de 2025 sitúa en el 87 % la prevención de intentos de fraude de la unidad de Fraude Transaccional mediante alertas que abarcan transferencias, pagos y Bizum. El indicador se refiere a un ámbito más amplio que el de transferencias internacionales de particulares. La fuente no facilita la definición de los intentos incluidos, un volumen de operaciones ni el desglose por modelo. [Sabadell, estado de sostenibilidad 2025, p. 53 del PDF](https://www.grupbancsabadell.com/memoria2025/es/pdf/03/einf-is.pdf#page=53)

## La revisión que no llegó a tiempo

Volvamos al último turno. Supongamos que ambas transferencias necesitan diez minutos de revisión. Para la primera todavía se puede intervenir durante media hora. En la segunda solo quedan cinco minutos. Poner la segunda en cabeza mejora el tiempo de respuesta, pero una revisión que tarde diez minutos seguirá llegando tarde. La puntuación y la capacidad de actuar tienen que evaluarse juntas.

{{ include_html("snippets/analisis-de-empresas/sabadell/review-clock.html", anim_shell="on") }}

Esta distinción afecta a la compra de tecnología. Si el cálculo de la puntuación tarda una fracción mínima del proceso y la cola consume casi todo el margen, acelerar el cálculo apenas cambia el desenlace. Si la alerta llega tarde porque el dato se actualiza por lotes, contratar a otra persona para el turno tampoco resolverá el problema. Registrar las horas de entrada, cálculo, apertura, decisión y ejecución permitiría localizar el cuello de botella antes de invertir.

El ejemplo presupone que una intervención solo es posible hasta cierto momento. El documento del banco no publica ese plazo. En una auditoría real distinguiríamos las operaciones que aún admitían una actuación preventiva de las que ya exigían intentar recuperar fondos. Encontrar antes un fraude consumado puede ser útil, pero es distinto de impedir la salida del dinero.

## Por qué 55 y el 34 % parecen encajar

Tomemos dos expedientes imaginarios. En el primero, el equipo confirma 54 fraudes entre 160 operaciones revisadas. En el segundo, confirma 55. El porcentaje del primero es 33,75 % y el del segundo, 34,375 %. Redondeados al entero más próximo, los dos se publicarían como 34 %. Hasta aquí solo hemos cambiado una operación. Ni siquiera conociendo el recuento exacto sabríamos quién generó cada alerta.

La tentación es dividir las 55 detecciones atribuidas al modelo entre las 160 revisiones. Para interpretar esa fracción como precisión habría que demostrar que las 160 eran todas las alertas del modelo que debían evaluarse y que las 55 estaban dentro de ese conjunto, confirmadas con el mismo criterio. La diapositiva no ofrece ese enlace. El dato que resolvería la duda es un identificador común que permita seguir cada operación desde el primer aviso hasta el cierre del expediente.

{{ include_html("snippets/analisis-de-empresas/sabadell/coincidencias.html", anim_shell="on") }}

**Dos resultados compatibles con el titular.** En un extremo, las reglas también habrían señalado las 55 operaciones. El valor del modelo dependería de si adelantó la intervención o ahorró revisiones. En el otro, ninguna regla las habría señalado. Aun así, habría que averiguar qué alertas perdieron su turno para que el equipo pudiera investigar esas 55. Con una cola de trabajo limitada, cada cambio de prioridad afecta a otro cliente.

La pregunta que dejan las 55 detecciones de Sabadell es cuántas habrían llegado igualmente a la mesa del analista. Reproduciría las reglas vigentes en la fecha de cada transferencia, con sus umbrales de entonces. Una coincidencia aún puede ser útil si la señal nueva llegó a tiempo para detener el pago y la anterior habría llegado tarde.

{{ include_html("snippets/analisis-de-empresas/sabadell/contraste.html", anim_shell="on") }}

## Una llamada puede dejar dos rastros distintos

Una clienta recibe una llamada mientras envía dinero desde la aplicación del banco. Más tarde telefonea a atención al cliente para preguntar por la operación. En los dos momentos hay una llamada. La información disponible y la decisión a la que sirve son distintas.

| Momento | Dato descrito por Sabadell | Qué queda por probar |
|---|---|---|
| Envío de dinero desde la aplicación | Con permiso, el banco puede saber si hay una llamada en curso. El anexo excluye el contenido de la conversación | Con qué frecuencia esa señal cambia una intervención y cuántos avisos resultan innecesarios |
| Atención al cliente | Más del 95 % de llamadas analizadas y una reducción superior al 10 % del tiempo de resolución | Volumen, periodo, comparación homogénea, reincidencia y resultado final para el cliente |

El anexo de privacidad de junio de 2026 permite retirar el consentimiento desde el dispositivo. Saber que alguien está hablando por teléfono tampoco identifica al interlocutor ni demuestra que exista un engaño. La señal descrita en 2026 no permite reconstruir los datos utilizados en la prueba de 2022. [Sabadell, anexo de privacidad, §4.6][SBP] · [Resultados 2T26, anexo 10][SBR]

## Infraestructura y control del modelo

**Declaración del proveedor y del banco.** En abril de 2026 IBM comunicó que Sabadell había completado el despliegue de IBM z17. El responsable de servicios tecnológicos del banco lo presentó como infraestructura para avanzar hacia nuevos usos de inferencia en el núcleo bancario. El anuncio acredita el despliegue de la plataforma, con dos centros de datos, y describe su capacidad para ejecutar modelos cerca de los datos. No conecta el modelo presentado en 2024 con esta plataforma ni publica exposiciones, velocidad de detección o pérdidas evitadas después del cambio. [IBM y Banco Sabadell, despliegue z17, 23 de abril de 2026](https://es.newsroom.ibm.com/announcements?item=122909)

**Declaración de la empresa.** En julio de 2026 Sabadell anunció un área transversal de Transformación Corporativa e IA dentro de Estrategia, con entrada en vigor prevista para el 1 de septiembre. Su anexo de resultados incluye validación, monitorización de estabilidad y deriva de datos, supervisión humana y planes de contingencia. El marco de gobierno da criterios para auditar el servicio. Las cifras no demuestran cómo se aplicaron en cada operación. [Sabadell, reorganización, 27 de julio de 2026](https://comunicacion.grupbancsabadell.com/sala-de-prensa/banco-sabadell-reorganiza-su-estructura-para-acelerar-la-transformacion-simplificar-la-gestion-y-reforzar-la-ejecucion-de-su-plan-de-negocio/) · [Sabadell ante CNMV, 2T26, anexo 10, pp. 41–42](https://www.cnmv.es/webservices/verdocumento/ver?t=%7B10d9fb4a-8ae0-4544-aaab-e461b46ba3c9%7D#page=41)

### Qué pediríamos al responsable del servicio

En la primera revisión solicitaríamos una reconstrucción de una alerta corregida por una persona. Conservaríamos la versión del modelo y de las reglas, el momento en que se conocía cada dato y los motivos que veía la analista. Después compararíamos la explicación con los motivos que finalmente sostuvo el expediente. Un motivo convincente puede ayudar a revisar el pago sin explicar correctamente por qué se produjo la puntuación.

Una segunda prueba retiraría del entorno de ensayo una de las fuentes de datos. ¿Puede el equipo distinguir una señal ausente de un nivel bajo de riesgo? La prueba termina cuando se reconcilian las operaciones que quedaron pendientes, incluidas las que llegaron durante la recuperación. Es un control que proponemos. El anuncio de los servidores no permite inferir cómo responde Sabadell a ese fallo.

## El perímetro del banco cambió por otras decisiones

**Hecho documentado.** El 16 de octubre de 2025 la CNMV comunicó el resultado negativo de la oferta de BBVA: las aceptaciones representaban un 25,33 % del capital y un 25,47 % de los derechos de voto tras excluir la autocartera. El 30 de abril de 2026 Sabadell transmitió el 100 % del capital de TSB a Santander UK por £2.863 millones. La operación excluyó la plataforma de Sabadell Digital que daba servicio a TSB. Las cuentas semestrales preveían que la filial tecnológica siguiera prestando ese servicio hasta su migración. En octubre de 2026 BPCE y Sabadell anunciaron una participación equivalente a aproximadamente el 7 % del capital mediante compras e instrumentos financieros y la intención de explorar posibilidades de cooperación. Son cambios distintos en control, cartera y prestación de servicios. [CNMV, resultado de la OPA](https://www.cnmv.es/webservices/verdocumento/ver?t=%7Bcdbb4756-47cb-4b72-b808-4ed9411037e1%7D#page=1) · [Sabadell ante CNMV, cuentas 1S26, p. 28](https://www.cnmv.es/webservices/verdocumento/ver?e=Muv9M9FmQrdtfbFirHdGawelbg%2FFuXyP5lbuHqrsJXv1xVx9TYwe6nqlQTLZolJy#page=28) · [BPCE y Sabadell ante CNMV, 6 de octubre](https://www.cnmv.es/webservices/verdocumento/ver?t=%7Ba0bcce20-30fb-4081-93bb-dfdbba584752%7D#page=2)

{{ include_html("snippets/analisis-de-empresas/sabadell/capital-publicado.html", anim_shell="on") }}

**Hecho documentado e interpretación propia.** La FCA y la PRA impusieron a TSB una multa conjunta de £48,65 millones en 2022 por fallos de gobierno y resiliencia operativa relacionados con su migración informática de 2018. El episodio pertenece a TSB y a esa migración. Muestra el coste que puede sobrevivir a un cambio de plataforma cuando los servicios bancarios sufren interrupciones. En 9M26, Sabadell reportó €2.694 millones de margen de intereses, un 0,6 % menos interanual, y €1.297 millones de beneficio neto sin la aportación neta operativa de TSB. Con los €79 millones que aportó TSB en cuatro meses, el total ascendió a €1.376 millones. El resultado sin aportación de TSB todavía incorpora la plusvalía por la venta. Estos datos económicos tienen un perímetro y unos determinantes distintos de los del modelo antifraude. [FCA y PRA, 20 de diciembre de 2022](https://www.fca.org.uk/news/press-releases/tsb-fined-48m-operational-resilience-failings) · [Sabadell ante CNMV, 9M26, p. 8](https://www.cnmv.es/webservices/verdocumento/ver?t=%7Bc8700906-0265-4809-b902-0b178e3f931e%7D#page=8) · [Sabadell, 3T26, cuenta de resultados y ajustes, p. 14](https://comunicacion.grupbancsabadell.com/wp-content/uploads/Presentacion-resultados-prensa-3T26_Banco-Sabadell.pdf#page=14)

## Cómo separar el valor de las reglas y el valor del modelo

**Escenario propio, 2027–2028.** Primero compararíamos en paralelo qué habría señalado el modelo y qué habrían señalado las reglas sobre las mismas transferencias elegibles, conservando los controles habituales. Revisar una muestra de avisos de ambos sistemas y otra de operaciones sin aviso permitiría estimar los casos adicionales y los casos no detectados. Registraríamos alertas coincidentes, confirmación por el equipo de fraude, demoras para pagos legítimos y pérdidas netas tras recuperaciones. Para decidir si merece escalarlo, compararíamos pérdidas evitadas y coste de revisión, integración y mantenimiento con un mismo presupuesto de analistas. Si la mayoría de los casos señalados por el modelo ya aparecen con las reglas, o si los casos adicionales traen un coste de revisión o demoras superiores a la pérdida evitada, la ventaja económica quedaría debilitada. [Banco Sabadell Hub Empresa, caso de fraude](https://hubempresa.bancsabadell.com/app/uploads/2024/06/HubEmpresa_IA_Empresa_Regulacion_y_Etica_Julio2024.pdf#page=12) · [Sabadell ante CNMV, marco de gobierno, p. 42](https://www.cnmv.es/webservices/verdocumento/ver?t=%7B10d9fb4a-8ae0-4544-aaab-e461b46ba3c9%7D#page=42)

## El coste de acertar más veces

Imaginemos una muestra en la que solo se pueden revisar cien operaciones por turno. Con las reglas se confirman doce fraudes. Al cambiar el orden con el modelo se confirman quince. Aunque el nuevo sistema suma tres aciertos más por cada cien revisiones, aún podría evitar menos pérdidas si deja fuera un caso de mayor importe. Para responder hace falta observar el dinero que se habría perdido y la parte recuperada después.

{{ include_html("snippets/analisis-de-empresas/sabadell/shift.html", anim_shell="on") }}

Sigamos con el mismo turno hipotético. Imaginemos que las dos listas comparten once casos confirmados. Solo las reglas habrían permitido revisar a tiempo una pérdida de 6.000 €. El modelo adelanta en su lugar cuatro casos de 1.000 € cada uno. Supongamos por ahora que la revisión evita toda la pérdida en cada caso y que después no se recupera dinero. El equipo encuentra tres fraudes más y evita 2.000 € menos de pérdidas. Los once casos comunes solo se cancelan en la comparación si el momento de intervención y el resultado se mantienen.

Cambiemos un solo supuesto. Si el banco pudiera recuperar 5.000 € de los 6.000 € incluso después del envío, prevenir esa operación protegería 1.000 € que de otro modo se perderían. Sin recuperación en las cuatro pequeñas, el modelo pasaría a proteger 3.000 € más. Por ese vuelco pediríamos fechas e importes recuperados antes de poner precio a una detección.

Los 124.000 € publicados no rellenan esas casillas. Dividirlos entre 55 atribuiría todo el importe al modelo. Sumar el caso de 73.000 € de abril mezclaría además periodos distintos. Primero conciliaríamos los importes por expediente y después los agregaríamos por trimestre.

La tabla de costes tendría dos lados. Del lado del banco registraríamos el importe neto evitado, el tiempo de revisión, las investigaciones posteriores y el mantenimiento del sistema. Del lado del cliente mediríamos el retraso de pagos legítimos y la necesidad de aportar documentos o repetir contactos. Una hora de retraso en el pago de una señal puede ser decisiva para el cliente aunque la transferencia acabe ejecutándose por el importe correcto.

**El sesgo de las operaciones investigadas.** Los expedientes que la unidad decide abrir suelen generar más información que los pagos que pasan sin revisión. Si entrenamos y evaluamos solo con los expedientes cerrados, corremos el riesgo de premiar un sistema por imitar la selección anterior. Por eso reservaríamos una muestra independiente de cada casilla del gráfico. Al estimar resultados para toda la cartera habría que ponderar cada grupo por su tamaño real y dejar un plazo común para reclamaciones tardías. Un caso sin resolver conservaría esa etiqueta.

## El coste de retener un pago legítimo

La [presentación de Banco Sabadell sobre explicabilidad](https://hubempresa.bancsabadell.com/app/uploads/2024/06/HubEmpresa_IA_Empresa_Regulacion_y_Etica_Julio2024.pdf#page=12) atribuye 55 de 365 transferencias fraudulentas detectadas en el cuarto trimestre de 2022 al modelo y comunica 124.000 euros de sustracción evitada en esa línea. No separa el importe por esas 55 ni informa de pagos legítimos demorados. La siguiente prueba debe valorar ambas consecuencias en la misma población.

{{ include_html("snippets/analisis-de-empresas/sabadell/umbral-operativo.html", anim_shell="on") }}

Una priorización puede adelantar una transferencia que sí era fraudulenta y, al mismo tiempo, colocar un pago legítimo detrás de una revisión. El primer resultado depende de que la analista llegue antes de la ventana en que aún puede detenerse o modificarse la operación. El segundo afecta al cliente aunque el pago termine ejecutándose sin pérdida. Contar detecciones sin registrar demora y resultado deja fuera parte del coste de cambiar el orden de la cola.

La gráfica usa mil transferencias elegibles y tres umbrales hipotéticos de revisión. Cada par muestra fraudes confirmados detenidos antes de ejecutar el pago y pagos legítimos demorados por la revisión, siempre por cada mil operaciones. Al aumentar sensibilidad pueden aparecer más casos de fraude, junto con más pagos legítimos que esperan. Los valores no proceden de Sabadell ni predicen el rendimiento de su modelo. La relación permite ver por qué una tasa de acierto aislada no decide qué umbral conviene.

La etiqueta final debe venir de una revisión independiente y permanecer abierta el tiempo suficiente para captar reclamaciones, devoluciones y recuperaciones. Un pago detenido que después se libera no es un fraude evitado. Una operación marcada que acaba siendo fraudulenta tampoco significa que la pérdida se haya prevenido si la alerta llegó después de la salida de fondos. El registro necesita hora de señal, decisión, ejecución o bloqueo, importe, resultado confirmado y cualquier recuperación posterior.

El denominador sería todas las transferencias que podían entrar en la comparación durante el periodo, no solo las seleccionadas por el modelo. Banco y equipo de fraude compararían el modelo y las reglas sobre la misma población, incluyendo avisos coincidentes y operaciones que ninguno señaló. Además de casos por mil, publicarían importes netos evitados y minutos de demora de pagos legítimos. La métrica por casos no debe sustituir la económica, porque un fraude pequeño y uno grande pesan distinto.

El modelo ganaría apoyo si añade fraudes detenidos a tiempo sin producir demoras legítimas desproporcionadas y si el saldo neto mejora después de costes de revisión y recuperaciones. La tesis se debilitaría si las reglas ya encuentran los mismos casos o si el aumento de pagos retenidos desplaza el daño a clientes sin reducir pérdidas. Los 55 casos publicados dan un punto de partida para investigar, no la comparación incremental que resolvería esa decisión.

## Una compra autorizada también puede ser sospechosa

El caso de detección de fraude y el pago agéntico deben evaluarse como controles distintos. El primero intenta identificar operaciones sospechosas en una población de pagos y decidir qué revisar. El segundo prueba que un agente puede iniciar y ejecutar una compra dentro de límites autorizados. Sabadell informó en octubre de 2026 de una transacción real con tokenización, passkeys y autenticación biométrica. La [prueba de pago agéntico de Sabadell](https://comunicacion.grupbancsabadell.com/sala-de-prensa/banco-sabadell-completa-su-primer-pago-real-con-agent-pay-de-mastercard/) aporta evidencia sobre autorización y ejecución segura, no sobre cuántos fraudes detecta un modelo ni cuántos pagos legítimos bloquea.

Para decidir si ampliar la detección, el banco necesita comparar el modelo y las reglas sobre las mismas operaciones. El denominador debe incluir transacciones sin alerta, señales coincidentes, fraude confirmado, falsos positivos y pérdidas finalmente recuperadas. Además de casos por mil pagos, conviene observar importe neto evitado, demora a clientes legítimos y minutos de revisión. Un sistema puede aumentar detecciones y aun así empeorar el resultado si deriva demasiadas operaciones inocuas o llega después de que el dinero salga.

La alternativa a sustituir reglas es mantener controles deterministas para patrones conocidos y usar el modelo para priorizar combinaciones nuevas, con explicación y revisión humana en decisiones de alto impacto. El anuncio de pago muestra una arquitectura con límites y autenticación, que puede servir de referencia para separar identidad, autorización y detección. No prueba que esas salvaguardas estén conectadas al detector descrito en el artículo. La decisión de expansión necesita resultados por cohorte y un registro de daños evitados y fricción añadida, no una extrapolación entre dos capacidades de IA distintas.

La información publicada sobre el pago agéntico aporta una pista de diseño útil: el cliente establece límites previos y la operación usa tokenización, passkeys y autenticación biométrica. En el control antifraude, cada capa debe dejar un registro auditable de qué señal activó la revisión, quién autorizó la liberación y si la decisión se corrigió después. Así se puede separar una operación legítima autenticada de una señal que el modelo clasificó mal. La adopción de un nuevo canal también puede cambiar el perfil de transacciones y exigir recalibración. Un piloto exitoso de compra segura demuestra que la transacción pudo completarse bajo ese esquema; no estima cómo se comportaría ante miles de casos adversos.

## Tres decisiones para la siguiente revisión

**Ampliar la cobertura.** Tendría sentido si el modelo añade casos confirmados en operaciones que las reglas dejaban pasar y mejora el importe neto evitado con las mismas horas de revisión. Comprobaríamos que la ganancia se mantiene al cambiar de trimestre y que no depende de un único expediente excepcional.

**Mantenerlo como ayuda al equipo.** Si los dos sistemas encuentran las mismas operaciones pero la analista decide antes con una explicación útil, mediríamos los minutos hasta la intervención y la frecuencia de correcciones. El valor estaría en cómo trabaja el equipo. La comparación pertinente sería una buena ficha de revisión con las mismas señales disponibles.

**Conservar una regla.** Si una regla sigue capturando casos que el modelo omite, la retirada progresiva descrita por el banco exige una prueba específica para esa regla. Los promedios de la unidad pueden mejorar mientras una pequeña familia de pagos pierde protección.

Al final del turno, la mejor evidencia sería poder abrir los dos expedientes de la primera escena. En uno veríamos si la analista evitó una pérdida. En el otro, cuánto costó esperar. Sabadell ha publicado resultados de detección. La segunda parte de esa historia es la que permitiría valorar el cambio de prioridad.

[SBP]: https://www.bancsabadell.com/bsnacional/es/anexo-informacion-detallada-proteccion-datos-caracter-particular/
[SBR]: https://www.cnmv.es/webservices/verdocumento/ver?t=%7B10d9fb4a-8ae0-4544-aaab-e461b46ba3c9%7D#page=41
